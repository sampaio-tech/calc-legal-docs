import 'dart:math';

import '../../../calculator/domain/entities/calculator_key.dart';
import 'calculator_number.dart';

class Statistics {
  const Statistics(this.memory);
  final List<double> memory;
  bool accumulate(double first, double second, int direction) {
    final increments = [
      1.0,
      first,
      first * first,
      second,
      second * second,
      first * second,
    ];
    final values = increments.indexed
        .map((entry) => memory[entry.$1 + 1] + entry.$2 * direction)
        .toList(growable: false);
    if (values.any(CalculatorNumber.overflows)) return false;
    memory.setRange(1, 7, values);
    return true;
  }

  (double, double?) statistics(CalculatorKey key, double input) {
    final count = memory[1];
    final first = memory[2], second = memory[4];
    if (key == CalculatorKey.six) return (memory[6] / first, null);
    if (count < 1) return (double.nan, null);
    final firstVariance = memory[3] - first * first / count;
    final secondVariance = memory[5] - second * second / count;
    final covariance = memory[6] - first * second / count;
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
