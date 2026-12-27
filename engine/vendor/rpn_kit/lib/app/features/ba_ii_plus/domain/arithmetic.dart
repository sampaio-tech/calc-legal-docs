import 'dart:math';

import 'worksheet.dart';

enum Operation {
  add(1),
  subtract(1),
  multiply(2),
  divide(2),
  power(3),
  permutations(4),
  combinations(4),
  group(0);

  const Operation(this.priority);
  final int priority;
  double apply(double left, double right) => checked(switch (this) {
    add => left + right,
    subtract => left - right,
    multiply => left * right,
    divide when right == 0 => throw const BusinessError(1),
    divide => left / right,
    power when left < 0 && (1 / right) % 2 == 1 => -pow(-left, right),
    power => pow(left, right),
    permutations || combinations => _arrangements(left, right),
    group => right,
  });
  double _arrangements(double total, double sample) {
    if (total % 1 != 0 || sample % 1 != 0 || sample <= 0 || total < sample) {
      throw const BusinessError(2);
    }
    final length = this == combinations ? min(sample, total - sample) : sample;
    if (length > 1000) throw const BusinessError(1);
    return Iterable.generate(length.toInt()).fold(
      1.0,
      (product, index) => checked(
        product * (total - index) / (this == combinations ? index + 1 : 1),
      ),
    );
  }
}

typedef Operand = ({double left, Operation operation});

class Expression {
  final pending = <Operand>[];
  ({Operation operation, double right, bool relative})? constant;
  bool settingConstant = false;
  void storeConstant(double value, {bool relative = false}) {
    settingConstant = false;
    if (pending.isEmpty) return;
    final operation = pending.last.operation;
    constant = (
      operation: operation,
      right: value,
      relative:
          relative &&
          (operation == Operation.add || operation == Operation.subtract),
    );
  }

  int get depth =>
      pending.where((item) => item.operation == Operation.group).length;
  void clear() {
    pending.clear();
    constant = null;
    settingConstant = false;
  }

  double evaluate(
    double value, {
    Operation? next,
    bool close = false,
    bool advanced = false,
  }) {
    final stop = next == null
        ? 0
        : advanced
        ? next.priority
        : 1;
    final active = pending.reversed.takeWhile(
      (item) =>
          item.operation.priority >= stop &&
          (!(close || next != null) || item.operation != Operation.group),
    );
    final result = active.fold(
      (value: value, count: 0),
      (current, item) => (
        value: item.operation.apply(item.left, current.value),
        count: current.count + 1,
      ),
    );
    if (next != null && pending.length - result.count - depth >= 8) {
      throw const BusinessError(3);
    }
    pending.removeRange(pending.length - result.count, pending.length);
    if (close && pending.isNotEmpty) pending.removeLast();
    if (next != null) pending.add((left: result.value, operation: next));
    return result.value;
  }
}

double trigonometry(
  int function,
  double value, {
  required bool inverse,
  required bool hyperbolic,
  required bool radians,
}) {
  if (hyperbolic) {
    final positive = exp(value), negative = exp(-value);
    return checked(switch ((function, inverse)) {
      (0, false) => (positive - negative) / 2,
      (1, false) => (positive + negative) / 2,
      (_, false) => (positive - negative) / (positive + negative),
      (0, true) => log(value + sqrt(value * value + 1)),
      (1, true) when value >= 1 => log(value + sqrt(value * value - 1)),
      (2, true) when value.abs() < 1 => log((1 + value) / (1 - value)) / 2,
      _ => throw const BusinessError(2),
    });
  }
  final factor = radians ? 1.0 : pi / 180;
  if (inverse) return checked([asin, acos, atan][function](value) / factor);
  if (function == 2 && cos(value * factor).abs() < 1e-14) {
    throw const BusinessError(2);
  }
  return checked([sin, cos, tan][function](value * factor));
}
