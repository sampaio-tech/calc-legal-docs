import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';

import 'vendor/rpn_kit/lib/app/features/calculator/domain/entities/calculator_key.dart';
import 'vendor/rpn_kit/lib/app/features/calculator/domain/entities/display.dart';
import 'vendor/rpn_kit/lib/app/features/calculator/domain/financial_engine.dart';
import 'vendor/rpn_kit/lib/app/features/calculator/domain/usecases/press_key.dart';
import 'vendor/rpn_kit/lib/app/features/platinum/domain/usecases/platinum_engine.dart';
import 'vendor/rpn_kit/lib/app/features/scientific/domain/scientific_key.dart';
import 'vendor/rpn_kit/lib/app/features/ba_ii_plus/domain/business_engine.dart';
import 'vendor/rpn_kit/lib/app/features/ba_ii_plus/domain/business_key.dart';
import 'vendor/rpn_kit/lib/app/features/classwiz/domain/expression.dart';
import 'vendor/rpn_kit/lib/app/features/classwiz/domain/keyboard.dart';
import 'vendor/rpn_kit/lib/app/features/classwiz/domain/workbench.dart'
    as scientific;

@JS('globalThis')
external JSObject get browser;

final class KeyDescription {
  const KeyDescription(this.command, this.label, [this.upper = '', this.lower = '']);
  final String command;
  final String label;
  final String upper;
  final String lower;

  Map<String, String> get json => {
    'command': command,
    'label': label,
    'upper': upper,
    'lower': lower,
  };
}

final class WebFrame {
  const WebFrame(
    this.value, {
    this.indicators = '',
    this.expression = '',
    this.running = false,
    this.delay = 60,
    this.rejected = false,
  });

  final String value;
  final String indicators;
  final String expression;
  final bool running;
  final int delay;
  final bool rejected;

  JSString encode() => jsonEncode({
    'value': value,
    'indicators': indicators,
    'expression': expression,
    'running': running,
    'delay': delay,
    'rejected': rejected,
  }).toJS;
}

abstract interface class BrowserEngine {
  WebFrame press(String command);
}

final class FinancialPreview implements BrowserEngine {
  FinancialPreview(this.machine) : display = machine.reading;
  final FinancialEngine machine;
  Display display;

  @override
  WebFrame press(String command) {
    if (command.isNotEmpty) {
      display = (command == 'tick'
          ? machine.advance()
          : machine.call(CalculatorKey.values.byName(command)))
          .fold<Display>((failure) => failure, (value) => value);
    }
    final (value, indicators, rejected) = switch (display) {
      Reading(:final number, :final prefix, :final indicators) =>
        (number, '$prefix $indicators', false),
      CalculationError(:final code) => ('Error $code', '', true),
      ProgramLine(:final line, :final instruction) =>
        ('$line-$instruction', 'PRGM', false),
    };
    return WebFrame(value,
        indicators: indicators.trim(),
        running: machine.running,
        delay: machine.pause ? 1000 : 60,
        rejected: rejected);
  }
}

final class BusinessPreview implements BrowserEngine {
  final BusinessEngine machine = BusinessEngine();

  @override
  WebFrame press(String command) {
    if (command.isNotEmpty) {
      machine.press(BusinessKey.values.byName(command));
    }
    final frame = machine.display;
    return WebFrame(frame.number,
        expression: frame.label,
        indicators: frame.indicators,
        rejected: machine.failure != null);
  }
}

const financialKeys = [
  CalculatorKey.periods, CalculatorKey.interest, CalculatorKey.present,
  CalculatorKey.payment, CalculatorKey.future, CalculatorKey.power,
  CalculatorKey.reciprocal, CalculatorKey.share, CalculatorKey.change,
  CalculatorKey.percent, CalculatorKey.store, CalculatorKey.recall,
  CalculatorKey.roll, CalculatorKey.swap, CalculatorKey.step,
  CalculatorKey.enter, CalculatorKey.sign, CalculatorKey.exponent,
  CalculatorKey.clear, CalculatorKey.gold, CalculatorKey.seven,
  CalculatorKey.eight, CalculatorKey.nine, CalculatorKey.divide,
  CalculatorKey.blue, CalculatorKey.four, CalculatorKey.five,
  CalculatorKey.six, CalculatorKey.multiply, CalculatorKey.run,
  CalculatorKey.one, CalculatorKey.two, CalculatorKey.three,
  CalculatorKey.subtract, CalculatorKey.zero, CalculatorKey.decimal,
  CalculatorKey.sum, CalculatorKey.add,
];

List<KeyDescription> financialDescriptions(bool platinum) => financialKeys.map((key) {
  final upper = platinum
      ? switch (key) {
          CalculatorKey.sign => 'RPN',
          CalculatorKey.exponent => 'ALG',
          _ => key.upper,
        }
      : key.upper;
  return KeyDescription(key.name, key.label, upper, key.lower);
}).toList(growable: false);

const omittedScientificCommands = {
  'catalog', 'hyper', 'conv', 'const', 'copy', 'paste', 'det(',
};

KeyFace browserFace(KeyFace face) => KeyFace(
  face.label,
  face.primary,
  omittedScientificCommands.contains(face.shift) ? '' : face.shift,
  omittedScientificCommands.contains(face.alpha) ? '' : face.alpha,
);

List<KeyFace> scientificFaces(scientific.Profile profile) => [
  ...KeyFace.scientific(profile),
  ...KeyFace.numeric(profile),
].where((face) => !omittedScientificCommands.contains(face.normal))
    .map(browserFace).toList(growable: false);

scientific.Profile chooseProfile(String name) =>
    scientific.Profile.values.firstWhere(
      (profile) => profile.name == name,
      orElse: () => scientific.Profile.la,
    );

class ScientificPreview implements BrowserEngine {
  ScientificPreview(scientific.Profile profile) : session = scientific.Workbench(profile);
  final scientific.Workbench session;

  @override
  WebFrame press(String command) {
    if (command.startsWith('text:')) {
      session.replace(command.substring(5));
    } else if (command.isNotEmpty) {
      final face = scientificFaces(session.profile).firstWhere(
        (face) => face.label == command,
        orElse: () => KeyFace(command),
      );
      final action = face.command(session.modifier);
      if (action == 'SHIFT' || action == 'ALPHA') {
        final target = action == 'SHIFT'
            ? scientific.Modifier.shift : scientific.Modifier.alpha;
        session.modifier = session.modifier == target
            ? scientific.Modifier.normal : target;
      } else {
        execute(action);
      }
    }
    final outcome = session.outcome;
    final (value, rejected) = switch (outcome) {
      scientific.Result result =>
        (result.display(session.output, session.angle, session.format), false),
      scientific.Rejected(:final failure) => ('Error: ${failure.name}', true),
      _ => ('', false),
    };
    return WebFrame(value.isEmpty && session.input.isEmpty ? '0' : value,
      expression: session.input,
      indicators: [
        session.angle.label,
        if (session.modifier != scientific.Modifier.normal)
          session.modifier.name.toUpperCase(),
      ].join('  '),
      rejected: rejected);
  }

  void execute(String command) {
    session.modifier = scientific.Modifier.normal;
    switch (command) {
      case 'left':
        session.move(-1);
      case 'right':
        session.move(1);
      case 'DEL':
        session.delete();
      case 'AC':
        session.replace('');
      case 'angle':
        session.angle = Angle.values[(session.angle.index + 1) % Angle.values.length];
        session.outcome = const scientific.Editing();
      case 'evaluate' || 'solve':
        session.calculate(solve: command == 'solve');
      case 'dms' || 'eng' || 'fraction' || 'format':
        if (session.outcome is scientific.Editing && session.input.isNotEmpty) {
          session.calculate();
        }
        session.output = switch (command) {
          'dms' => scientific.Output.dms,
          'eng' => scientific.Output.engineering,
          'fraction' => scientific.Output.fraction,
          _ => session.output == scientific.Output.decimal
              ? scientific.Output.fraction : scientific.Output.decimal,
        };
      case 'add' || 'subtract' || 'store':
        session.updateMemory(command);
      default:
        session.insert(command);
    }
  }
}

List<KeyDescription> descriptions(String model, String profile) => switch (model) {
  'hp12c' => financialDescriptions(false),
  'hp12c-platinum' => financialDescriptions(true),
  'hp15c' => ScientificKey.portrait.nonNulls
      .where((key) => key != ScientificKey.menu)
      .map((key) => KeyDescription(key.command, key.label, key.upper, key.lower))
      .toList(growable: false),
  'ba-ii-plus' => BusinessKey.values.where((key) => key != BusinessKey.menu)
      .map((key) => KeyDescription(key.name, key.label, key.upper))
      .toList(growable: false),
  'scientific-991' => scientificFaces(chooseProfile(profile))
      .map((face) => KeyDescription(face.label, face.label, face.shift, face.alpha))
      .toList(growable: false),
  _ => throw ArgumentError.value(model),
};

JSFunction createEngine(JSString model, JSString profile) {
  final BrowserEngine engine = switch (model.toDart) {
    'hp12c' => FinancialPreview(PressKey()),
    'hp12c-platinum' => FinancialPreview(PlatinumEngine()),
    'ba-ii-plus' => BusinessPreview(),
    'scientific-991' => ScientificPreview(chooseProfile(profile.toDart)),
    _ => throw ArgumentError.value(model.toDart),
  };
  return ((JSString command) => engine.press(command.toDart).encode()).toJS;
}

JSString keys(JSString model, JSString profile) =>
    jsonEncode(descriptions(model.toDart, profile.toDart).map((key) => key.json).toList()).toJS;

JSString profiles() => jsonEncode(scientific.Profile.values
    .map((profile) => {'value': profile.name, 'label': profile.code}).toList()).toJS;

void main() {
  browser.setProperty('rpnKitCreateEngine'.toJS, createEngine.toJS);
  browser.setProperty('rpnKitKeys'.toJS, keys.toJS);
  browser.setProperty('rpnKitProfiles'.toJS, profiles.toJS);
}
