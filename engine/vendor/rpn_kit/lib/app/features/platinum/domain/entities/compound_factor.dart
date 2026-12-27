import 'dart:math';

abstract final class CompoundFactor {
  static double logarithm(double rate) {
    final growth = 1 + rate;
    if (growth == 1) return rate;
    return log(growth) * (rate / (growth - 1));
  }

  static double change(double rate, double periods) {
    final exponent = periods * logarithm(rate);
    if (exponent.abs() > 0.0001) return exp(exponent) - 1;
    return exponent *
        (1 + exponent * (0.5 + exponent * (1 / 6 + exponent / 24)));
  }

  static double series(double factor, int count) {
    if (count == 1) return 1;
    if (factor == 1) return count.toDouble();
    if ((factor - 1).abs() < 0.0001) {
      return change(factor - 1, count.toDouble()) / (factor - 1);
    }
    return (1 - pow(factor, count)) / (1 - factor);
  }
}
