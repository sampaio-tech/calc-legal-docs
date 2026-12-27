import 'dart:math';

import 'package:flutter_core_modules/flutter_core_modules.dart'
    show Left, Right;

import '../entities/calculator_key.dart';
import '../entities/calculator_session.dart';
import '../entities/display.dart';
import '../entities/program_instruction.dart';
import '../entities/registers.dart';
import '../financial_engine.dart';
import 'calculation_history.dart';
import 'calculator_number.dart';
import 'calendar.dart';
import 'finance.dart';
import 'internal_rate.dart';
import 'statistics.dart';

export '../financial_engine.dart' show KeyHold, Outcome;

part 'cash_flows.dart';
part 'program.dart';
part 'session_memory.dart';
part 'shifted_operations.dart';

class PressKey implements FinancialEngine {
  PressKey();
  factory PressKey.restore(CalculatorSession session) =>
      SessionMemory(PressKey()).restore(session);
  @override
  CalculatorSession snapshot() => SessionMemory(this).capture();
  @override
  final CalculationHistory history = CalculationHistory();

  @override
  Reading recall(Calculation calculation) {
    _recording = false;
    _running = false;
    pause = false;
    _failed = false;
    _entry = _prefix = _message = '';
    stack.push(calculation.result);
    _canStore = true;
    return reading;
  }

  late final _programmer = Program(this);
  late final _shifted = ShiftedOperations(this);
  @override
  Outcome advance() => _programmer.advance();
  final stack = Stack();
  final calendar = FinancialCalendar();
  late final _cashFlows = CashFlows(this);
  int get storageCount => _programmer.storageCount;
  int get programCapacity => _programmer.capacity;
  final memory = List<double>.filled(20, 0);
  var registers = FinancialRegisters();
  var precision = 2;
  var _scientific = false;
  var _entry = '', _prefix = '', _message = '';
  var _canStore = true, _failed = false;
  var _recording = false, _running = false;
  @override
  bool pause = false;
  @override
  bool get running => _running;

  String _effectivePrefix(CalculatorKey key) {
    if (key == CalculatorKey.menu || _prefix.startsWith('GTO')) return _prefix;
    final accepted = switch (_prefix) {
      'f' =>
        key.isDigit || key == CalculatorKey.decimal || key.upper.isNotEmpty,
      'g' => key.lower.isNotEmpty,
      'RCL g' =>
        key.isFinancial && key != CalculatorKey.present ||
            key == CalculatorKey.run,
      'STO' =>
        key.isDigit ||
            key.isFinancial ||
            key == CalculatorKey.decimal ||
            key == CalculatorKey.exponent ||
            key.index >= CalculatorKey.divide.index,
      'RCL' => key.isDigit || key.isFinancial || key == CalculatorKey.decimal,
      'STO.' || 'RCL.' => key.isDigit,
      _ => key.isDigit || key == CalculatorKey.decimal,
    };
    return accepted ? _prefix : '';
  }

  @override
  KeyHold? holdFor(CalculatorKey key) {
    if (_failed || _running) return null;
    return switch ((_effectivePrefix(key), key, _recording)) {
      ('', CalculatorKey.step, false) => KeyHold.step,
      ('g', CalculatorKey.step, false) => KeyHold.back,
      ('', CalculatorKey.step, true) => KeyHold.forwardReview,
      ('g', CalculatorKey.step, true) => KeyHold.backwardReview,
      ('f', CalculatorKey.enter, false) => KeyHold.mantissa,
      _ => null,
    };
  }

  @override
  Display preview(KeyHold hold) => switch (hold) {
    KeyHold.step ||
    KeyHold.back => _programmer.preview(backward: hold == KeyHold.back),
    KeyHold.mantissa => Reading(_mantissa),
    KeyHold.forwardReview ||
    KeyHold.backwardReview => _programmer._lineAt(_programmer._line),
  };
  String get _mantissa => stack.x
      .abs()
      .toStringAsExponential(9)
      .split('e')
      .first
      .replaceAll('.', '');

  @override
  Outcome release(KeyHold hold) {
    _message = _prefix = '';
    switch (hold) {
      case KeyHold.step:
        return advance();
      case KeyHold.back:
        _entry = '';
        _programmer.previous();
        return _success();
      case KeyHold.mantissa:
        _entry = '';
        return _success();
      case KeyHold.forwardReview || KeyHold.backwardReview:
        return _programmer._showLine();
    }
  }

  @override
  Outcome review(KeyHold hold) {
    _prefix = '';
    return hold == KeyHold.backwardReview
        ? _programmer.previous()
        : _programmer._record(CalculatorKey.step);
  }

  String _format(double number) =>
      CalculatorNumber.format(number, precision, _scientific);

  @override
  Reading get reading => Reading(
    _message.isNotEmpty
        ? _message
        : _entry.isEmpty
        ? _format(stack.x)
        : _entry,
    prefix: _prefix,
    indicators: [
      if (registers.beginning) 'BEGIN',
      if (registers.compoundStub) 'C',
      if (calendar.dayFirst) 'D.MY',
      if (_running) 'RUN',
    ].join('   '),
  );

  Outcome _error(int code) {
    _failed = true;
    _running = false;
    _prefix = '';
    return Left(CalculationError(code));
  }

  Outcome _success() => Right(reading);

  @override
  Outcome call(CalculatorKey key) {
    _message = '';
    if (_failed) {
      _canStore = true;
      _failed = false;
      stack.lift = false;
      _entry = '';
      return _success();
    }
    if (_running) {
      pause = false;
      _running = false;
      return _success();
    }
    if (key == CalculatorKey.gold || key == CalculatorKey.blue) {
      _prefix = _prefix == 'RCL' && key == CalculatorKey.blue
          ? 'RCL g'
          : key.label;
      return _success();
    }
    _prefix = _effectivePrefix(key);
    if (_prefix == 'f' && key == CalculatorKey.run) {
      _entry = '';
      _recording = !_recording;
      if (!_recording) _programmer.rewind();
      _prefix = '';
      return _recording ? _programmer._showLine() : _success();
    }
    if (const {'STO+', 'STO−', 'STO×', 'STO÷'}.contains(_prefix) &&
        key.index > 4) {
      return _error(4);
    }
    if (_recording) return _programmer._record(key);
    if (_prefix.startsWith('GTO')) {
      return _programmer._jump(key);
    }
    if (_prefix == 'g' && key == CalculatorKey.step) {
      return release(KeyHold.back);
    }
    if (_prefix == 'g' && key == CalculatorKey.roll) {
      _prefix = 'GTO';
      return _success();
    }
    if (_prefix.isEmpty &&
        (key == CalculatorKey.run || key == CalculatorKey.step)) {
      _running = key == CalculatorKey.run;
      if (_running) _entry = '';
      return advance();
    }
    final prefix = _prefix;
    _prefix = '';
    return _execute(prefix, key);
  }

  Outcome _execute(String prefix, CalculatorKey key) {
    final expression = history.describe(
      prefix,
      key,
      stack,
      registers,
      storing: _canStore || _entry.isNotEmpty,
    );
    final result = _apply(prefix, key);
    if ((expression, result) case (
      final String expression,
      Right(value: Reading(:final number)),
    )) {
      history.add(expression, stack.x, number);
    }
    return result;
  }

  Outcome _apply(String prefix, CalculatorKey key) {
    if (prefix.isEmpty &&
        (key.isDigit ||
            key == CalculatorKey.decimal ||
            key == CalculatorKey.exponent ||
            key == CalculatorKey.sign && _entry.isNotEmpty)) {
      return _type(key);
    }
    if (prefix.isEmpty &&
        (key == CalculatorKey.store || key == CalculatorKey.recall)) {
      _prefix = key.label;
      return _success();
    }
    final store = _canStore || _entry.isNotEmpty;
    _entry = '';
    _canStore = switch ((prefix, key)) {
      ('g', CalculatorKey.seven || CalculatorKey.eight) => store,
      _ => true,
    };
    if (prefix == 'f') return _shifted._gold(key);
    if (prefix == 'g') return _shifted._blue(key);
    if (prefix.isNotEmpty) return _memory(prefix, key);
    if (key.isFinancial) {
      final value = store ? stack.x : registers.solve(key);
      if (!value.isFinite || value.abs() >= 1e100) return _error(5);
      registers.store(key, value);
      if (!store) stack.x = value;
      stack.lift = !store;
      _canStore = false;
      return _success();
    }
    final Stack(:x, :y, :z, :t) = stack;
    switch (key) {
      case CalculatorKey.enter:
        stack.lift = true;
        stack.push(x);
        stack.lift = false;
        _canStore = true;
      case CalculatorKey.clear:
        stack.x = 0;
        stack.lift = false;
      case CalculatorKey.roll:
        stack
          ..x = y
          ..y = z
          ..z = t
          ..t = x;
        stack.lift = true;
      case CalculatorKey.swap:
        stack
          ..x = y
          ..y = x;
        stack.lift = true;
      case CalculatorKey.sum:
        return _shifted._accumulate(1);
      case CalculatorKey.percent:
        return _result(CalculatorNumber.multiply(y, x) / 100);
      case CalculatorKey.share:
        return y == 0 ? _error(0) : _result(x / y * 100);
      case CalculatorKey.change:
        return y == 0
            ? _error(0)
            : _result(CalculatorNumber.add(x, -y) / y * 100);
      case CalculatorKey.reciprocal:
        return x == 0 ? _error(0) : _result(1 / x);
      case CalculatorKey.sign:
        return _result(-x, saveLast: false);
      case CalculatorKey.add ||
          CalculatorKey.subtract ||
          CalculatorKey.multiply ||
          CalculatorKey.divide ||
          CalculatorKey.power:
        return _result(_arithmetic(y, x, key.label), drop: true);
      default:
        return _error(4);
    }
    return _success();
  }

  double _arithmetic(double first, double second, String operation) =>
      switch (operation) {
        '+' => CalculatorNumber.add(first, second),
        '−' => CalculatorNumber.add(first, -second),
        '×' => CalculatorNumber.multiply(first, second),
        '÷' => CalculatorNumber.divide(first, second),
        'yˣ' when first == 0 && second <= 0 => double.nan,
        'yˣ' => pow(first, second).toDouble(),
        _ => double.nan,
      };

  Outcome _result(
    double value, {
    bool drop = false,
    double? second,
    int error = 0,
    bool saveLast = true,
  }) {
    if (value.isNaN || second?.isFinite == false) return _error(error);
    if (CalculatorNumber.overflows(value)) {
      if (error != 0) return _error(error);
      _running = false;
    }
    stack.result(
      CalculatorNumber.normalize(value),
      drop: drop,
      saveLast: saveLast,
    );
    if (second != null) stack.y = CalculatorNumber.normalize(second);
    _canStore = true;
    return _success();
  }

  Outcome _financialResult(double value, double second) {
    final Stack(:x, :y) = stack;
    if (!value.isFinite ||
        !second.isFinite ||
        CalculatorNumber.overflows(value) ||
        CalculatorNumber.overflows(second)) {
      return _error(5);
    }
    stack.t = y;
    stack.z = x;
    return _result(value, second: second, error: 5, saveLast: false);
  }

  Outcome _type(CalculatorKey key) {
    if (_entry.isEmpty) {
      stack.push(key == CalculatorKey.exponent ? 1 : 0);
      _entry = key == CalculatorKey.exponent ? '1' : '';
    }
    final parts = _entry.split('E');
    final exponent = parts.length == 2;
    switch (key) {
      case CalculatorKey.sign:
        final current = parts.last;
        parts.last = current.startsWith('-')
            ? current.substring(1)
            : '-$current';
      case CalculatorKey.exponent:
        if (!exponent) parts.add('00');
      case CalculatorKey.decimal:
        if (!exponent && !parts.first.contains('.')) {
          parts.first = parts.first.isEmpty ? '0.' : '${parts.first}.';
        }
      default:
        if (exponent) {
          parts.last = parts.last.replaceRange(
            parts.last.length - 2,
            null,
            '${parts.last[parts.last.length - 1]}${key.index}',
          );
        } else if (parts.first.replaceAll('-', '').replaceAll('.', '').length <
            10) {
          parts.first =
              (switch (parts.first) {
                '0' => '',
                '-0' => '-',
                final value => value,
              }) +
              key.label;
        }
    }
    final candidate = parts.join('E');
    final number = double.tryParse(candidate);
    if (number == null || !number.isFinite || number.abs() >= 1e100) {
      return _error(0);
    }
    _entry = candidate;
    stack.x = number;
    _canStore = true;
    return _success();
  }

  Outcome _memory(String prefix, CalculatorKey key) {
    if (prefix == 'RCL g') {
      if (key == CalculatorKey.periods || key == CalculatorKey.interest) {
        final value = key == CalculatorKey.periods
            ? CalculatorNumber.divide(registers.periods, 12)
            : CalculatorNumber.multiply(registers.interest, 12);
        stack.push(CalculatorNumber.normalize(value));
        _canStore = true;
        return _success();
      }
      return _cashFlows.review(key);
    }
    if (prefix == 'STO' && key == CalculatorKey.exponent) {
      registers.compoundStub = !registers.compoundStub;
      return _success();
    }
    final recall = prefix.startsWith('RCL');
    if (key.isFinancial && (prefix == 'STO' || prefix == 'RCL')) {
      if (recall) {
        stack.push(registers.read(key));
        _canStore = true;
      } else {
        registers.store(key, stack.x);
        stack.lift = false;
        _canStore = false;
      }
      return _success();
    }
    if (key == CalculatorKey.decimal && !prefix.endsWith('.')) {
      _prefix = '$prefix.';
      return _success();
    }
    if (prefix == 'STO' && key.index >= CalculatorKey.divide.index) {
      _prefix = prefix + key.label;
      return _success();
    }
    if (!key.isDigit) return _error(4);
    final index = key.index + (prefix.endsWith('.') ? 10 : 0);
    if (index >= storageCount) return _error(6);
    if (recall) {
      stack.push(memory[index]);
      _canStore = true;
      return _success();
    }
    final operation = prefix.substring(3).replaceAll('.', '');
    if (operation.isNotEmpty && index > 4) return _error(4);
    final value = operation.isEmpty
        ? stack.x
        : _arithmetic(memory[index], stack.x, operation);
    if (value.isNaN) return _error(0);
    if (CalculatorNumber.overflows(value)) return _error(1);
    memory[index] = CalculatorNumber.normalize(value);
    stack.lift = true;
    return _success();
  }
}
