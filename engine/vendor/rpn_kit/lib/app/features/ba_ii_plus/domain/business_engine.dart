import 'dart:math';

import 'package:flutter_core_modules/flutter_core_modules.dart'
    show Either, Left, Right;

import 'analysis_worksheets.dart';
import 'arithmetic.dart';
import 'business_key.dart';
import 'calendar.dart';
import 'time_value.dart';
import 'worksheet.dart';

part 'navigation.dart';

enum Prefix { none, compute, store, recall }

typedef BusinessDisplay = ({
  String label,
  String number,
  String indicators,
  bool second,
});

class BusinessEngine {
  BusinessEngine([Workbook? initial]) : book = initial ?? Workbook();
  Workbook book;
  final expression = Expression();
  late final _navigation = Navigation(this);
  Worksheet sheet = Worksheet.standard;
  int field = 0;
  double value = 0;
  String entry = '', caption = '';
  bool shifted = false, inverse = false, hyperbolic = false, computed = false;
  Prefix prefix = Prefix.none;
  Operation? memoryOperation;
  BusinessError? failure;
  bool get editing => entry.isNotEmpty;
  bool get prompted => sheet != Worksheet.standard;
  String format(double number) {
    final precision = book.decimals;
    if (number.abs() >= 1e10 - 0.5 || number != 0 && number.abs() < 1e-9) {
      return number.toStringAsExponential(6).toUpperCase();
    }
    if (precision == 9) {
      return double.parse(
        number.toStringAsPrecision(10),
      ).toString().replaceFirst(RegExp(r'\.0$'), '');
    }
    int places(double value) =>
        min(precision, 10 - value.abs().truncate().toString().length);
    final rounded = roundedAmount(number, places(number));
    return rounded.toStringAsFixed(places(rounded));
  }

  BusinessDisplay get display {
    final input = editing || !prompted || caption.isNotEmpty;
    final label = editing
        ? ''
        : prompted && caption.isEmpty
        ? _navigation.label
        : caption;
    final result = editing
        ? entry
        : !input
        ? _navigation.formatted
        : format(value);
    return (
      label: failure == null ? label : '',
      number: failure == null ? result : 'Error ${failure?.code}',
      second: shifted,
      indicators: [
        if (shifted) '2ND',
        if (inverse) 'INV',
        if (hyperbolic) 'HYP',
        if (prefix != Prefix.none)
          const ['', 'CPT', 'STO', 'RCL'][prefix.index],
        if (expression.constant != null || expression.settingConstant) 'K',
        if (computed && sheet == Worksheet.date && field < 2)
          const [
            'MON',
            'TUE',
            'WED',
            'THU',
            'FRI',
            'SAT',
            'SUN',
          ][BusinessCalendar(book).decode(value).weekday - 1],
        if (book.beginning) 'BGN',
        if (book[Worksheet.format][1] == 1) 'RAD',
        if (expression.depth > 0) '( )',
        if (prompted) ..._navigation.indicators,
        if (computed) '✱',
      ].join('  '),
    );
  }

  Either<BusinessError, BusinessDisplay> press(BusinessKey key) {
    try {
      if (failure != null) {
        failure = null;
        entry = '';
        expression.clear();
        _clearPrefix();
        _show(prompted ? book[sheet][field] : 0);
        if (key == BusinessKey.clear) return Right(display);
      }
      computed = false;
      _press(key);
      return Right(display);
    } on BusinessError catch (error) {
      failure = error;
      _clearPrefix();
      return Left(error);
    }
  }

  void _clearPrefix() {
    shifted = inverse = hyperbolic = false;
    prefix = Prefix.none;
    memoryOperation = null;
  }

  void _show(num number, {String label = '', bool answer = false}) {
    value = checked(number);
    entry = '';
    caption = label;
    if (answer) book.answer = value;
  }

  void _type(String character) {
    if (character == '.' && entry.contains('.')) return;
    if (character != '.' && entry.replaceAll(RegExp(r'\D'), '').length >= 10) {
      return;
    }
    final start = entry == '0' && character != '.' ? '' : entry;
    entry = start.isEmpty && character == '.' ? '0.' : start + character;
    value = double.parse(entry);
    caption = '';
  }

  void _binary(Operation operation) {
    if (prefix == Prefix.store || prefix == Prefix.recall) {
      memoryOperation = operation;
      return;
    }
    _show(
      expression.evaluate(value, next: operation, advanced: book.advanced),
      label: prompted ? ' ' : '',
    );
  }

  void _finish() {
    if (expression.settingConstant) expression.storeConstant(value);
    final constant = expression.constant;
    final result = expression.pending.isEmpty && constant != null
        ? constant.operation.apply(
            value,
            constant.right * (constant.relative ? value : 1),
          )
        : expression.evaluate(value);
    _show(result, answer: true, label: prompted ? ' ' : '');
  }

  void _press(BusinessKey key) {
    if (key == BusinessKey.menu) return;
    if (expression.constant != null &&
        key.digit == null &&
        key != BusinessKey.decimal &&
        key != BusinessKey.equals) {
      expression.constant = null;
    }
    if (key == BusinessKey.second) {
      shifted = !shifted;
      return;
    }
    final secondary = shifted;
    shifted = false;
    if (secondary && key.upper.isNotEmpty) {
      _secondary(key);
      return;
    }
    if (key == BusinessKey.inverse) {
      inverse = !inverse;
      return;
    }
    if ((inverse || hyperbolic) &&
        const {
          BusinessKey.open,
          BusinessKey.close,
          BusinessKey.power,
        }.contains(key)) {
      _trig(key);
      return;
    }
    if (key.digit case final int number) {
      if (prefix == Prefix.store || prefix == Prefix.recall) {
        final memory = book[Worksheet.memory];
        if (prefix == Prefix.store) {
          memory[number] =
              memoryOperation?.apply(memory[number], value) ?? value;
          entry = '';
        } else {
          _show(
            memoryOperation?.apply(value, memory[number]) ?? memory[number],
            label: prompted ? ' ' : '',
          );
        }
        _clearPrefix();
        return;
      }
      _type(key.label);
      return;
    }
    if (key.tvm case final int index) {
      final values = book[Worksheet.tvm];
      final compute = prefix == Prefix.compute;
      if (compute) {
        values[index] = TimeValue(book).solve(index);
      } else if (prefix != Prefix.recall) {
        if (expression.pending.isNotEmpty) _finish();
        values[index] = value;
      }
      _clearPrefix();
      _show(values[index], label: prompted ? ' ' : key.label, answer: compute);
      computed = compute;
      return;
    }
    switch (key) {
      case BusinessKey.compute:
        if (prompted) {
          _navigation.compute();
        } else {
          prefix = Prefix.compute;
        }
      case BusinessKey.enter:
        if (prompted) _navigation.enter();
      case BusinessKey.up || BusinessKey.down:
        if (prompted) _navigation.move(key == BusinessKey.up ? -1 : 1);
      case BusinessKey.cash:
        _navigation.open(Worksheet.cash);
      case BusinessKey.presentValue:
        _navigation.open(Worksheet.npv);
      case BusinessKey.returnRate:
        _navigation.open(Worksheet.irr);
      case BusinessKey.store:
        prefix = Prefix.store;
      case BusinessKey.recall:
        prefix = Prefix.recall;
      case BusinessKey.clear:
        if (sheet == Worksheet.reset) {
          _navigation.open(Worksheet.standard);
          return;
        }
        if (!editing) expression.clear();
        _clearPrefix();
        _show(prompted ? book[sheet][field] : 0);
      case BusinessKey.decimal:
        _type('.');
      case BusinessKey.sign:
        if (editing) {
          entry = entry.startsWith('-') ? entry.substring(1) : '-$entry';
          value = -value;
        } else {
          _show(-value, label: prompted ? ' ' : '');
        }
      case BusinessKey.backspace:
        if (!editing) return;
        entry = entry.substring(0, entry.length - 1);
        if (entry == '-') entry = '';
        value = double.tryParse(entry) ?? 0;
      case BusinessKey.add:
        _binary(Operation.add);
      case BusinessKey.subtract:
        _binary(Operation.subtract);
      case BusinessKey.multiply:
        _binary(Operation.multiply);
      case BusinessKey.divide:
        _binary(Operation.divide);
      case BusinessKey.power:
        _binary(Operation.power);
      case BusinessKey.open:
        if (expression.depth >= 15) throw const BusinessError(3);
        expression.pending.add((left: 0, operation: Operation.group));
        _show(0);
      case BusinessKey.close:
        _show(expression.evaluate(value, close: true));
      case BusinessKey.equals:
        _finish();
      case BusinessKey.percent:
        final base = switch (expression.pending.lastOrNull) {
          (left: final left, operation: Operation.add || Operation.subtract) =>
            left,
          _ => 1.0,
        };
        if (expression.settingConstant) {
          expression.storeConstant(value / 100, relative: true);
        }
        _unary(base * value / 100);
      case BusinessKey.logarithm:
        if (value <= 0) throw const BusinessError(2);
        _unary(log(value));
      case BusinessKey.root:
        _unary(sqrt(value));
      case BusinessKey.square:
        _unary(value * value);
      case BusinessKey.reciprocal:
        _unary(1 / value);
      default:
        break;
    }
  }

  void _unary(double result) =>
      _show(result, label: prompted ? ' ' : '', answer: true);
  void _trig(BusinessKey key) {
    final result = trigonometry(
      key.index - BusinessKey.open.index,
      value,
      inverse: inverse,
      hyperbolic: hyperbolic,
      radians: book[Worksheet.format][1] == 1,
    );
    _clearPrefix();
    _unary(result);
  }

  void _secondary(BusinessKey key) {
    final target = switch (key) {
      BusinessKey.compute => Worksheet.standard,
      BusinessKey.interest => Worksheet.periods,
      BusinessKey.present => Worksheet.amortization,
      BusinessKey.payment => Worksheet.timing,
      BusinessKey.seven => Worksheet.data,
      BusinessKey.eight => Worksheet.statistics,
      BusinessKey.nine => Worksheet.bond,
      BusinessKey.four => Worksheet.depreciation,
      BusinessKey.five => Worksheet.change,
      BusinessKey.six => Worksheet.breakEven,
      BusinessKey.one => Worksheet.date,
      BusinessKey.two => Worksheet.conversion,
      BusinessKey.three => Worksheet.profit,
      BusinessKey.zero => Worksheet.memory,
      BusinessKey.decimal => Worksheet.format,
      BusinessKey.sign => Worksheet.reset,
      _ => null,
    };
    if (target != null) {
      _navigation.open(target);
      return;
    }
    switch (key) {
      case BusinessKey.enter:
        _navigation.toggle();
      case BusinessKey.up || BusinessKey.down:
        _navigation.edit(insert: key == BusinessKey.down);
      case BusinessKey.clear:
        _navigation.clear();
      case BusinessKey.future:
        book.clear(Worksheet.tvm);
        _navigation.open(Worksheet.standard);
      case BusinessKey.periods:
        _unary(value * TimeValue(book).payments);
      case BusinessKey.equals:
        _show(book.answer, label: prompted ? ' ' : '');
      case BusinessKey.inverse:
        hyperbolic = !hyperbolic;
      case BusinessKey.open || BusinessKey.close || BusinessKey.power:
        _trig(key);
      case BusinessKey.logarithm:
        _unary(exp(value));
      case BusinessKey.store:
        _unary(double.parse(format(value)));
      case BusinessKey.multiply:
        if (value < 0 || value > 69 || value % 1 != 0) {
          throw const BusinessError(2);
        }
        _unary(
          Iterable.generate(
            value.toInt(),
          ).fold(1.0, (product, index) => product * (index + 1)),
        );
      case BusinessKey.subtract:
        _binary(Operation.permutations);
      case BusinessKey.add:
        _binary(Operation.combinations);
      case BusinessKey.divide:
        if (prefix == Prefix.store) {
          book.seed = max(1, value.abs().round() % 2147483647);
          _clearPrefix();
          return;
        }
        book.seed = book.seed * 48271 % 2147483647;
        _unary(book.seed / 2147483647);
      case BusinessKey.percent:
        expression.settingConstant = expression.pending.isNotEmpty;
      default:
        break;
    }
  }
}
