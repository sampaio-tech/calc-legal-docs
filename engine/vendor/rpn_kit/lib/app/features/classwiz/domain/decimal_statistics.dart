import 'expression.dart';

final class DecimalStatistics {
  const DecimalStatistics(this.precision);
  final int precision;
  static const operations = {
    'mean',
    'sd',
    'sample',
    'min',
    'max',
    'median',
    'dot',
  };

  Scalar compute(String name, List<Scalar> inputs) {
    final workingDigits = 2 * precision + 6;
    DecimalValue count(int size) =>
        DecimalValue.parse(size.toString(), workingDigits);
    final values = inputs
        .map((input) => input.asDecimal(precision).withPrecision(workingDigits))
        .toList(growable: false);
    if (values.isEmpty) throw MathFailure.syntax;
    Scalar result(DecimalValue value) =>
        Scalar.precise(value.withPrecision(precision));
    DecimalValue add(DecimalValue left, DecimalValue right) => left + right;
    if (name == 'dot') {
      if (values.length != 4 && values.length != 6) throw MathFailure.syntax;
      final size = values.length ~/ 2;
      return result(
        Iterable.generate(
          size,
          (index) => values[index] * values[index + size],
        ).reduce(add),
      );
    }
    if (name == 'min') {
      return result(
        values.reduce((left, right) => (left - right).negative ? left : right),
      );
    }
    if (name == 'max') {
      return result(
        values.reduce((left, right) => (left - right).negative ? right : left),
      );
    }
    if (name == 'median') {
      values.sort((left, right) => (left - right).coefficient.sign);
      return result(
        (values[(values.length - 1) ~/ 2] + values[values.length ~/ 2]) /
            count(2),
      );
    }
    final mean = values.reduce(add) / count(values.length);
    if (name == 'mean') return result(mean);
    final degrees = values.length - (name == 'sample' ? 1 : 0);
    if (degrees == 0) throw MathFailure.domain;
    final variance =
        values.map((value) => (value - mean).power(2)).reduce(add) /
        count(degrees);
    return result(variance.squareRoot());
  }
}
