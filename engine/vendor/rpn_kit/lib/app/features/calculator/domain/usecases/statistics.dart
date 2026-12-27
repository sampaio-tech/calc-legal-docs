import 'dart:math';

import '../entities/calculator_key.dart';
import 'calculator_number.dart';

class Statistics {
  const Statistics(this.memory);
  final List<double> memory;
  void accumulate(double first, double second, int direction) {
    final increments = [
      1.0,
      first,
      CalculatorNumber.multiply(first, first),
      second,
      CalculatorNumber.multiply(second, second),
      CalculatorNumber.multiply(first, second),
    ];
    final values = increments.indexed
        .map(
          (entry) =>
              CalculatorNumber.add(memory[entry.$1 + 1], entry.$2 * direction),
        )
        .map(CalculatorNumber.registerValue)
        .toList(growable: false);
    memory.setRange(1, 7, values);
  }

  (double, double?) statistics(CalculatorKey key, double input) {
    final count = memory[1];
    final first = memory[2], second = memory[4];
    if (key == CalculatorKey.six) return (memory[6] / first, null);
    if (count == 0) return (double.nan, null);
    double centered(double total, double left, double right) =>
        CalculatorNumber.add(
          CalculatorNumber.multiply(total, count),
          -CalculatorNumber.multiply(left, right),
        ) /
        count;
    final firstVariance = centered(memory[3], first, first);
    final secondVariance = centered(memory[5], second, second);
    final covariance = centered(memory[6], first, second);
    final correlation = covariance / sqrt(firstVariance * secondVariance);
    return switch (key) {
      CalculatorKey.zero => (first / count, second / count),
      CalculatorKey.decimal => (
        sqrt(firstVariance / (count - 1)),
        sqrt(secondVariance / (count - 1)),
      ),
      CalculatorKey.one => (
        first / count + firstVariance / covariance * (input - second / count),
        correlation,
      ),
      CalculatorKey.two => (
        second / count + covariance / firstVariance * (input - first / count),
        correlation,
      ),
      _ => (double.nan, null),
    };
  }
}
