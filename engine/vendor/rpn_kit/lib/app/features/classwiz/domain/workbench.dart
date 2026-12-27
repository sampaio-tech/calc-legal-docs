import 'dart:math';

import 'package:flutter_core_modules/flutter_core_modules.dart'
    show Either, Left, Right;

import 'algebra.dart';
import 'evaluator.dart';
import 'expression.dart';
import 'linear_algebra.dart';
import 'matrix_evaluator.dart';
import 'matrix_value.dart';

part 'profile_tools.dart';

enum Family {
  es('ES PLUS'),
  ex('ClassWiz EX'),
  cw('ClassWiz CW');

  const Family(this.label);
  final String label;
}

enum Finish { black, ice, rose }

enum Output { decimal, fraction, dms, polar, engineering }

enum Modifier { normal, shift, alpha }

enum Profile {
  la('991LA CW', Family.cw),
  cw('991CW', Family.cw),
  classic('991ES PLUS', Family.es),
  ex('991EX', Family.ex),
  basic('82ES PLUS', Family.es),
  basicLatin('82LA CW', Family.cw),
  latin('82LA X', Family.ex),
  standard('570ES PLUS', Family.es),
  solar('85ES PLUS', Family.es),
  compact('350ES PLUS', Family.es),
  equation('95ES PLUS', Family.es),
  basicA('82ES PLUS A', Family.es),
  advanced('115ES PLUS', Family.es),
  advancedB('115ES PLUS B', Family.es),
  canada('991ES PLUS C', Family.es),
  school('300ES PLUS', Family.es),
  schoolB('300ES PLUS B', Family.es),
  vietnam('570VN PLUS', Family.es),
  indonesia('991ID PLUS', Family.es),
  south('82ZA PLUS II', Family.es),
  southAdvanced('991ZA PLUS II', Family.es),
  africa('9910NG PLUS', Family.es),
  esLatin('350LA PLUS', Family.es),
  esBrazil('82LA PLUS', Family.es),
  standardEx('570EX', Family.ex),
  basicEx('82EX', Family.ex),
  solarEx('85EX', Family.ex),
  compactEx('350EX', Family.ex),
  central('991CE X', Family.ex),
  basicCentral('82CE X', Family.ex),
  solarCentral('85CE X', Family.ex),
  compactCentral('350CE X', Family.ex),
  britain('83GT X', Family.ex),
  britainSolar('85GT X', Family.ex),
  germany('87DE X', Family.ex),
  germanBasic('82DE X', Family.ex),
  germanSolar('85DE X', Family.ex),
  germanAdvanced('991DE X', Family.ex),
  arabic('991AR X', Family.ex),
  standardArabic('570AR X', Family.ex),
  arabicEquation('95AR X', Family.ex),
  arabicBasic('82AR X', Family.ex),
  latinEx('991LA X', Family.ex),
  latinStandard('570LA X', Family.ex),
  latinCompact('350LA X', Family.ex),
  standardCw('570CW', Family.cw),
  basicCw('82CW', Family.cw),
  solarCw('85CW', Family.cw),
  compactCw('350CW', Family.cw),
  latinCw('570LA CW', Family.cw),
  latinSmall('350LA CW', Family.cw),
  britishCw('83GT CW', Family.cw),
  britishSolar('85GT CW', Family.cw),
  malaysia('570MY CW', Family.cw),
  singapore('97SG CW', Family.cw),
  australian('8200 AU', Family.cw),
  australianSecond('8200 AU II', Family.cw),
  extended('9910CW', Family.cw);

  const Profile(this.code, this.family);
  final String code;
  final Family family;
  int get internalDigits => switch (family) {
    Family.es || Family.ex => 15,
    Family.cw => 23,
  };
  NumberFormat get initialFormat => switch (this) {
    south ||
    southAdvanced ||
    britishCw ||
    britishSolar ||
    singapore ||
    australian ||
    australianSecond => const NumberFormat(NumberStyle.norm, 2),
    _ => NumberFormat.standard,
  };
  PowerDomain get powerDomain => supports(ScientificTool.complex)
      ? PowerDomain.explicitComplex
      : PowerDomain.real;
  bool get usesLegacySetup => family != Family.cw;
  bool get previousAnswerIsExtra => !supports(ScientificTool.previousAnswer);
  bool get divisorsAreExtra => !restrictedDivisors;
  bool get matricesAreExtra => !supports(ScientificTool.matrices);
  bool get restrictedDivisors => const {
    advanced,
    advancedB,
    canada,
    school,
    schoolB,
    south,
    southAdvanced,
    vietnam,
    germany,
    germanAdvanced,
    la,
    latinCw,
    basicLatin,
    britishCw,
    britishSolar,
    australian,
    australianSecond,
  }.contains(this);
  String get label => 'fx-$code';
  bool supports(ScientificTool tool) =>
      ScientificTool.forProfile(this).contains(tool);
  bool get hasSolverShortcut =>
      supports(ScientificTool.equations) &&
      this != arabicEquation &&
      this != singapore;
  bool get advancedKeys => supports(ScientificTool.calculus);
}

sealed class Outcome {
  const Outcome();
}

final class Editing extends Outcome {
  const Editing();
}

final class Rejected extends Outcome {
  const Rejected(this.failure);
  final MathFailure failure;
}

final class Result extends Outcome {
  const Result(this.tex, [this.value]) : matrix = false;
  const Result.matrix(this.tex) : matrix = true, value = null;
  final bool matrix;
  final String tex;
  final Scalar? value;
  String display(
    Output output,
    Angle angle, [
    NumberFormat format = NumberFormat.standard,
  ]) {
    final scalar = value;
    if (scalar == null) return tex;
    final real = scalar.real, imaginary = scalar.imaginary;
    if (output == Output.polar) {
      return '${decimal(scalar.magnitude)}\\angle ${decimal(atan2(imaginary, real) / angle.scale)}';
    }
    if (imaginary != 0) {
      return '${real == 0 ? '' : decimal(real)}${imaginary < 0
          ? '-'
          : real == 0
          ? ''
          : '+'}${imaginary.abs() == 1 ? '' : decimal(imaginary.abs())}i';
    }
    if (output == Output.fraction) {
      final fraction = scalar.decimal?.fractionTex();
      if (fraction != null) return fraction;
      final exact = radical(real, scalar.decimal);
      return exact == decimal(real) ? format.display(scalar) : exact;
    }
    if (output == Output.dms && real.abs() <= 9999999 + 3599 / 3600) {
      final seconds = (real.abs() * 360000).round();
      return "${real < 0 ? '-' : ''}${seconds ~/ 360000}^{\\circ}${seconds ~/ 6000 % 60}'${decimal(seconds % 6000 / 100)}''";
    }
    if (output == Output.engineering && real != 0) {
      final exponent = int.parse(real.toStringAsExponential().split('e').last);
      final power = exponent - exponent % 3;
      if (power >= -321) {
        return '${decimal(real / pow(10, power))}\\times10^{$power}';
      }
    }
    return format.display(scalar);
  }
}

final class Workbench {
  Workbench(this.profile) : _format = profile.initialFormat;
  final Profile profile;
  Finish finish = Finish.black;
  Angle angle = Angle.degrees;
  Output output = Output.decimal;
  NumberFormat _format;
  NumberFormat get format => _format;
  set format(NumberFormat value) {
    _format = value;
    if (outcome case Result(matrix: true)) {
      final matrix = matrices[MatrixRegister.answer]!;
      outcome = Result.matrix(
        MatrixEvaluator(evaluator, matrices).algebra.display(matrix),
      );
    }
  }

  Modifier modifier = Modifier.normal;
  String input = '';
  int cursor = 0;
  Scalar answer = const Scalar(0),
      previous = const Scalar(0),
      memory = const Scalar(0);
  Outcome outcome = const Editing();
  Map<MatrixRegister, MatrixValue> matrices = const {};
  Iterable<MatrixRegister> get writableRegisters =>
      MatrixRegister.values.take(evaluator.maximumSize);

  Either<MathFailure, MatrixValue> storeMatrix(
    MatrixRegister register,
    int rows,
    int columns,
    List<String> cells,
  ) {
    try {
      if (!writableRegisters.contains(register)) throw MathFailure.unsupported;
      final context = MatrixEvaluator(evaluator, matrices);
      final values = cells
          .map((cell) => context.scalar.evaluate(ExpressionReader(cell).read()))
          .toList();
      final matrix = context.algebra.normalize(
        context.algebra.create(rows, columns, values),
      );
      matrices = Map.unmodifiable({...matrices, register: matrix});
      return Right(matrix);
    } on MathFailure catch (failure) {
      return Left(failure);
    }
  }

  List<String> history = const [];
  Evaluator get evaluator => Evaluator(
    powerDomain: profile.powerDomain,
    restrictSeriesArguments:
        profile.family == Family.es && profile.advancedKeys,
    precision: profile.internalDigits,
    maximumSize: profile.family == Family.es ? 3 : 4,
    restrictedDivisors: profile.restrictedDivisors,
    format: format,
    angle: angle,
    answer: answer,
    previous: previous,
    memory: memory,
  );
  void updateMemory(String command) {
    if (outcome is Editing && input.isNotEmpty) calculate();
    if (outcome case Result(value: final value?)) {
      try {
        memory = switch (command) {
          'add' => (memory + value).checked(),
          'subtract' => (memory - value).checked(),
          'store' => value,
          _ => throw MathFailure.unsupported,
        };
      } on MathFailure catch (failure) {
        outcome = Rejected(failure);
      }
    }
  }

  void replace(String text) {
    if (text.length > 300) {
      outcome = const Rejected(MathFailure.limit);
      return;
    }
    input = text;
    cursor = input.length;
    modifier = Modifier.normal;
    outcome = const Editing();
  }

  void insert(String text) {
    if (outcome case Result(:final matrix)) {
      replace(
        const {
              '+',
              '−',
              '×',
              '÷',
              '^',
              '²',
              '³',
              '!',
              '%',
              '⁻¹',
              'E',
              '/',
            }.contains(text)
            ? (matrix ? 'MatAns' : 'Ans')
            : '',
      );
    }
    final insertion = switch (text) {
      'E' when cursor == 0 => '1E',
      'E' when !RegExp(r'[0-9.]').hasMatch(input[cursor - 1]) => '×1E',
      _ => text,
    };
    if (input.length + insertion.length > 300) {
      outcome = const Rejected(MathFailure.limit);
      return;
    }
    input = input.replaceRange(cursor, cursor, insertion);
    cursor += insertion.length;
    outcome = const Editing();
  }

  void move(int direction) {
    cursor = (cursor + direction).clamp(0, input.length);
    if (cursor > 0 && input.startsWith('⁻¹', cursor - 1)) {
      cursor += direction.sign;
    }
    outcome = const Editing();
  }

  void delete() {
    if (cursor > 0) {
      final end = cursor;
      move(-1);
      input = input.replaceRange(cursor, end, '');
    }
    outcome = const Editing();
  }

  Either<MathFailure, Result> calculate({bool solve = false}) {
    try {
      final missing =
          '('.allMatches(input).length - ')'.allMatches(input).length;
      if (missing > 0 && missing <= 20) {
        input += ')' * missing;
        cursor = input.length;
      }
      final formula = ExpressionReader(input).read();
      final result = _compute(formula, solve);
      if (result.value case final Scalar value) {
        finite(value.real);
        finite(value.imaginary);
        finite(value.magnitude);
        previous = answer;
        answer = value;
      }
      outcome = result;
      history = [input, ...history.where((text) => text != input).take(29)];
      return Right(result);
    } on MathFailure catch (failure) {
      outcome = Rejected(failure);
      return Left(failure);
    }
  }

  Result _compute(Formula formula, bool solve) {
    final context = evaluator;
    if (formula.usesMatrix) {
      final engine = MatrixEvaluator(context, matrices);
      final computed = engine.evaluate(formula);
      switch (computed) {
        case MatrixScalar(:final value):
          return Result('', value);
        case MatrixValue matrix:
          final answerMatrix = engine.algebra.normalize(matrix);
          final result = Result.matrix(engine.algebra.display(answerMatrix));
          matrices = Map.unmodifiable({
            ...matrices,
            MatrixRegister.answer: answerMatrix,
          });
          return result;
      }
    }
    if (const {'cross', 'system'}.contains(formula.name)) {
      final entries = formula.children
          .map((child) => context.evaluate(child))
          .toList();
      final algebra = LinearAlgebra(
        context.precision,
        context.maximumSize,
        context.format,
      );
      return Result(
        formula.name == 'system'
            ? algebra.system(entries)
            : algebra.cross(entries),
      );
    }
    if (formula.name == 'bin' ||
        formula.name == 'hex' ||
        formula.name == 'oct') {
      if (formula.children.length != 1) throw MathFailure.syntax;
      final value = context.evaluate(formula.children.first);
      final (radix, bits, width) = switch (formula.name) {
        'bin' when profile.family == Family.es => (2, 16, 16),
        'bin' => (2, 32, 32),
        'oct' => (8, 32, 11),
        _ => (16, 32, 8),
      };
      final number = value.asDecimal(profile.internalDigits).integralPart();
      if (number.toSigned(bits) != number) throw MathFailure.overflow;
      final digits = number.toUnsigned(bits).toRadixString(radix).toUpperCase();
      return Result('\\mathrm{${digits.padLeft(width, '0')}}_{$radix}');
    }
    if (formula.relation || solve) {
      return Result(
        Polynomial.parse(
          formula.residual,
          context,
        ).solve(formula.relation ? formula.name : '='),
      );
    }
    if (formula.variable && !formula.expensive && formula.name != 'at') {
      try {
        return Result(Polynomial.parse(formula, context).tex);
      } on MathFailure catch (error) {
        if (error != MathFailure.unsupported) rethrow;
        return Result(formula.tex);
      }
    }
    final value = context.evaluate(formula);
    return Result('', value);
  }
}

abstract interface class WorkbenchRepository {
  Profile get selected;
  Either<MathFailure, Workbench> load(Profile profile);
  Future<bool> save(Workbench workbench);
  Future<bool> select(Profile profile);
}
