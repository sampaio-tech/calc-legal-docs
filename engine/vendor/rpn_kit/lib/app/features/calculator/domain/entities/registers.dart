import 'dart:math';

import 'compound_factor.dart';

class Stack {
  double x = 0, y = 0, z = 0, t = 0, last = 0;
  bool lift = false;
  void push(double value) {
    if (lift) {
      t = z;
      z = y;
      y = x;
    }
    x = value;
    lift = true;
  }

  void result(double value, {bool drop = false, bool saveLast = true}) {
    if (saveLast) last = x;
    x = value;
    if (drop) {
      y = z;
      z = t;
    }
    lift = true;
  }
}

class CashFlow {
  const CashFlow(this.amount, this.repetitions);
  final double amount;
  final int repetitions;
  double _combine(double first, double second) {
    final sum = first + second;
    final tolerance = 4e-16 * max(first.abs(), second.abs());
    return sum.isFinite && sum.abs() <= tolerance ? 0 : sum;
  }

  double discounted(double total, double rate) {
    if (repetitions == 1) {
      if (rate < 0 && amount == (total - amount) * rate) return total;
      return _combine(amount, total / (1 + rate));
    }
    if (rate.abs() < 1e-14) return _combine(total, amount * repetitions);
    final discount = 1 / (1 + rate);
    if (rate < 0) {
      final firstChange = amount.sign == total.sign || total == 0
          ? amount - total * rate / (1 + rate)
          : (amount - (total - amount) * rate) / (1 + rate);
      if (firstChange == 0) return total;
      return _combine(
        total,
        firstChange * CompoundFactor.series(discount, repetitions),
      );
    }
    final factor = pow(discount, repetitions);
    return _combine(
      total * factor,
      amount * CompoundFactor.series(discount, repetitions),
    );
  }
}

class Registers {
  double periods = 0, interest = 0, present = 0, payment = 0, future = 0;
  bool beginning = false;
  bool compoundStub = false;
  double get rate => interest / 100;

  double stubFactor(double rate) {
    final fraction = periods - periods.truncateToDouble();
    return compoundStub
        ? pow(1 + rate, fraction).toDouble()
        : 1 + fraction * rate;
  }

  double discount(double rate) =>
      pow(1 + rate, -periods.truncateToDouble()).toDouble();
  double annuity(double rate) {
    if (rate == 0) return periods.truncateToDouble();
    if (rate.abs() < 1e-5) {
      return -CompoundFactor.change(rate, -periods.truncateToDouble()) /
          rate *
          (beginning ? 1 + rate : 1);
    }
    return (1 - discount(rate)) / rate * (beginning ? 1 + rate : 1);
  }

  double growth(double rate) =>
      pow(1 + rate, periods.truncateToDouble()).toDouble();

  double accumulatedPayments(double rate) =>
      CompoundFactor.change(rate, periods.truncateToDouble()) /
      rate *
      (beginning ? 1 + rate : 1);

  double balance(double rate) {
    final initial = present * stubFactor(rate);
    if (rate < 0) {
      return initial * growth(rate) +
          payment * accumulatedPayments(rate) +
          future;
    }
    return initial + payment * annuity(rate) + future * discount(rate);
  }
}
