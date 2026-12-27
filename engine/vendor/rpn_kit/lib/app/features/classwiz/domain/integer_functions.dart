import 'dart:math';

import 'expression.dart';

final class IntegerFunctions {
  const IntegerFunctions(this.precision, this.restrictedDivisors);
  final int precision;
  final bool restrictedDivisors;
  static final _upperBound = BigInt.from(10).pow(100);

  Scalar _result(BigInt value) =>
      Scalar.precise(DecimalValue.parse(value.toString(), precision));

  int integer(Scalar value) {
    final decimal = value.asDecimal(precision);
    if (decimal.order > 15) throw MathFailure.domain;
    final number = decimal.integralPart();
    if (number.abs() > BigInt.from(1000000000000000)) throw MathFailure.domain;
    return number.toInt();
  }

  Scalar? evaluate(String name, List<Scalar> operands) =>
      switch ((name, operands)) {
        ('floor' || 'ceil', [final value]) => _result(
          value.asDecimal(precision).integralPart(roundUp: name == 'ceil'),
        ),
        ('binomial', [final total, final selected, final probability]) =>
          _binomial(integer(total), integer(selected), probability),
        ('!', [final value]) => _factorial(integer(value)),
        ('nPr' || 'nCr', [final total, final selected]) => _arrange(
          integer(total),
          integer(selected),
          name == 'nCr',
        ),
        ('gcd' || 'lcm', [final left, final right]) => _divisors(
          name,
          integer(left),
          integer(right),
        ),
        _ => null,
      };

  Scalar _divisors(String name, int left, int right) {
    if (restrictedDivisors &&
        (left.abs() >= 10000000000 ||
            right.abs() >= 10000000000 ||
            (name == 'lcm' && min(left, right) < 0))) {
      throw MathFailure.domain;
    }
    final divisor = BigInt.from(left.gcd(right));
    if (name == 'gcd') return _result(divisor);
    if (divisor == BigInt.zero) throw MathFailure.domain;
    return _result((BigInt.from(left) ~/ divisor * BigInt.from(right)).abs());
  }

  Scalar _factorial(int value) {
    if (value > 69) throw MathFailure.overflow;
    return _arrange(value, value, false);
  }

  void _validate(int total, int selected) {
    if (total >= 10000000000 || selected < 0 || total < selected) {
      throw MathFailure.domain;
    }
  }

  BigInt _fallingProduct(int total, int length) => Iterable.generate(
    length,
    (index) => BigInt.from(total - index),
  ).fold(BigInt.one, (result, factor) => result * factor);

  Scalar _arrange(int total, int selected, bool combination) {
    _validate(total, selected);
    final length = combination ? min(selected, total - selected) : selected;
    if (length > 69) throw MathFailure.overflow;
    final product = _fallingProduct(total, length);
    if (product >= _upperBound) throw MathFailure.overflow;
    return _result(
      combination ? product ~/ _fallingProduct(length, length) : product,
    );
  }

  Scalar _binomial(int total, int selected, Scalar probability) {
    _validate(total, selected);
    final length = min(selected, total - selected);
    if (length > 1024) throw MathFailure.limit;
    final workingDigits = precision + 20;
    final one = DecimalValue.parse('1', workingDigits);
    final success = probability
        .asDecimal(precision)
        .withPrecision(workingDigits);
    final failure = one - success;
    if (success.negative || failure.negative) throw MathFailure.domain;
    DecimalValue power(DecimalValue base, int exponent) {
      if (exponent == 0) return one;
      final half = power(base, exponent ~/ 2);
      final square = half * half;
      return exponent.isEven ? square : square * base;
    }

    final combinations =
        _fallingProduct(total, length) ~/ _fallingProduct(length, length);
    final coefficient = DecimalValue.parse(
      combinations.toString(),
      workingDigits,
    );
    final result =
        coefficient *
        power(success, selected) *
        power(failure, total - selected);
    if (result.order < -99) return const Scalar(0);
    return Scalar.precise(result.withPrecision(precision));
  }
}
