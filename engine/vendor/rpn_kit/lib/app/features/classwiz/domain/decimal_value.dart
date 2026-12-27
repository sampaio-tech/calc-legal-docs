part of 'expression.dart';

final class DecimalValue {
  const DecimalValue._(this.coefficient, this.exponent, this.precision);
  final BigInt coefficient;
  final int exponent;
  final int precision;
  static final _ten = BigInt.from(10);
  static final _literal = RegExp(
    r'^([+-]?)(\d*\.?\d+|\d+\.)(?:[Ee]([+-]?\d+))?$',
  );

  factory DecimalValue.parse(String source, int precision) {
    final match = _literal.firstMatch(source);
    if (match == null) throw MathFailure.syntax;
    final mantissa = match[2]!;
    final separator = mantissa.indexOf('.');
    final places = separator < 0 ? 0 : mantissa.length - separator - 1;
    final scale = int.tryParse(match[3] ?? '0');
    if (scale == null || scale.abs() > 1000) throw MathFailure.overflow;
    final digits = BigInt.parse(mantissa.replaceAll('.', ''), radix: 10);
    return DecimalValue._(
      match[1] == '-' ? -digits : digits,
      scale - places,
      precision,
    ).roundTo(precision);
  }

  String get encoded => '${coefficient}E$exponent';
  double get value => double.parse(encoded);
  int get order => coefficient == BigInt.zero
      ? 0
      : coefficient.abs().toString().length + exponent - 1;

  bool get exceedsMaximum {
    if (order != 99) return order > 99;
    final digits = coefficient.abs().toString();
    return digits.length > 10 &&
        digits.startsWith('9999999999') &&
        digits.substring(10).contains(RegExp('[1-9]'));
  }

  DecimalValue withPrecision(int digits) =>
      DecimalValue._(coefficient, exponent, digits).roundTo(digits);

  DecimalValue roundTo(int digits) => roundAt(order - digits + 1);

  DecimalValue roundAt(int position) {
    if (coefficient == BigInt.zero) {
      return DecimalValue._(BigInt.zero, 0, precision);
    }
    if (position <= exponent) return this;
    final divisor = _ten.pow(position - exponent);
    final rounded = (coefficient.abs() + (divisor >> 1)) ~/ divisor;
    return DecimalValue._(
      coefficient.isNegative ? -rounded : rounded,
      position,
      precision,
    );
  }

  bool get isZero => coefficient == BigInt.zero;
  bool get negative => coefficient.isNegative;
  DecimalValue get absolute => negative ? -this : this;
  DecimalValue operator -(DecimalValue other) => this + -other;

  DecimalValue operator -() =>
      DecimalValue._(-coefficient, exponent, precision);

  DecimalValue operator +(DecimalValue other) {
    final common = min(exponent, other.exponent);
    BigInt align(DecimalValue operand) =>
        operand.coefficient * _ten.pow(operand.exponent - common);
    return DecimalValue._(
      align(this) + align(other),
      common,
      precision,
    ).roundTo(precision);
  }

  DecimalValue operator *(DecimalValue other) => DecimalValue._(
    coefficient * other.coefficient,
    exponent + other.exponent,
    precision,
  ).roundTo(precision);

  DecimalValue operator /(DecimalValue other) {
    if (other.coefficient == BigInt.zero) throw MathFailure.domain;
    final shift = precision + other.coefficient.abs().toString().length + 1;
    return DecimalValue._(
      coefficient * _ten.pow(shift) ~/ other.coefficient,
      exponent - other.exponent - shift,
      precision,
    ).roundTo(precision);
  }

  String? fractionTex() {
    final fraction = simpleFraction();
    if (fraction == null) return null;
    return "${negative ? '-' : ''}\\frac{${fraction.numerator}}{${fraction.denominator}}";
  }

  ({BigInt numerator, BigInt denominator})? simpleFraction() {
    if (exponent >= 0 || isZero || order >= 10) return null;
    final limit = BigInt.from(1000);
    ({BigInt numerator, BigInt denominator})? refine(
      BigInt dividend,
      BigInt divisor,
      BigInt previousNumerator,
      BigInt numerator,
      BigInt previousDenominator,
      BigInt denominator,
    ) {
      final quotient = dividend ~/ divisor;
      final nextDenominator = quotient * denominator + previousDenominator;
      if (nextDenominator > limit) return null;
      final nextNumerator = quotient * numerator + previousNumerator;
      final candidate =
          DecimalValue._(nextNumerator, 0, precision) /
          DecimalValue._(nextDenominator, 0, precision);
      if ((candidate - absolute).isZero) {
        return nextDenominator == BigInt.one
            ? null
            : (numerator: nextNumerator, denominator: nextDenominator);
      }
      final remainder = dividend % divisor;
      if (remainder == BigInt.zero) return null;
      return refine(
        divisor,
        remainder,
        numerator,
        nextNumerator,
        denominator,
        nextDenominator,
      );
    }

    return refine(
      coefficient.abs(),
      _ten.pow(-exponent),
      BigInt.zero,
      BigInt.one,
      BigInt.one,
      BigInt.zero,
    );
  }

  BigInt integralPart({bool? roundUp}) {
    if (exponent >= 0) return coefficient * _ten.pow(exponent);
    final divisor = _ten.pow(-exponent);
    final truncated = coefficient ~/ divisor;
    if (coefficient % divisor == BigInt.zero) return truncated;
    if (roundUp == null) throw MathFailure.domain;
    if (roundUp == negative) return truncated;
    return negative ? truncated - BigInt.one : truncated + BigInt.one;
  }

  DecimalValue squareRoot() {
    if (coefficient == BigInt.zero) return this;
    final shift = precision * 2 + exponent % 2;
    final radicand = coefficient * _ten.pow(shift);
    BigInt refine(BigInt candidate) {
      final next = (candidate + radicand ~/ candidate) >> 1;
      return next >= candidate ? candidate : refine(next);
    }

    final upper = BigInt.one << ((radicand.bitLength + 1) ~/ 2);
    return DecimalValue._(
      refine(upper),
      (exponent - shift) ~/ 2,
      precision,
    ).roundTo(precision);
  }

  DecimalValue power(int degree) {
    if (degree <= 0 && coefficient == BigInt.zero) throw MathFailure.domain;
    final powered = DecimalValue._(
      coefficient.pow(degree.abs()),
      exponent * degree.abs(),
      precision,
    );
    if (degree < 0) return DecimalValue._(BigInt.one, 0, precision) / powered;
    return powered.roundTo(precision);
  }

  String plain({int? places, int shift = 0}) {
    final digits = coefficient.abs().toString();
    final split = digits.length + exponent - shift;
    final whole = split <= 0
        ? '0'
        : digits.padRight(split, '0').substring(0, split);
    final fraction = split >= digits.length
        ? ''
        : split <= 0
        ? '0' * -split + digits
        : digits.substring(split);
    final suffix = places == null
        ? fraction.replaceFirst(RegExp(r'0+$'), '')
        : fraction.padRight(places, '0').substring(0, places);
    return "${coefficient.isNegative ? '-' : ''}$whole${suffix.isEmpty ? '' : '.$suffix'}";
  }
}

enum NumberStyle { norm, fix, sci }

final class NumberFormat {
  const NumberFormat(this.style, this.digits);
  static const standard = NumberFormat(NumberStyle.norm, 1);
  static final choices = List<NumberFormat>.unmodifiable([
    standard,
    const NumberFormat(NumberStyle.norm, 2),
    ...Iterable.generate(10, (index) => NumberFormat(NumberStyle.fix, index)),
    ...Iterable.generate(
      10,
      (index) => NumberFormat(NumberStyle.sci, index + 1),
    ),
  ]);
  final NumberStyle style;
  final int digits;
  String get label => '${style.name.toUpperCase()} $digits';

  DecimalValue round(DecimalValue number) => switch (style) {
    NumberStyle.norm => number.roundTo(10),
    NumberStyle.fix => number.roundAt(max(number.order - 9, -digits)),
    NumberStyle.sci => number.roundTo(digits),
  };

  String display(Scalar scalar) {
    final number = round(
      scalar.decimal ?? DecimalValue.parse(scalar.real.toString(), 23),
    );
    final order = number.order;
    if (style == NumberStyle.sci ||
        order >= 10 ||
        (style == NumberStyle.norm && order < (digits == 1 ? -2 : -9))) {
      final places = style == NumberStyle.sci ? digits - 1 : null;
      return '${number.plain(places: places, shift: order)}\\times10^{$order}';
    }
    return number.plain(
      places: style == NumberStyle.fix ? min(digits, 9 - max(0, order)) : null,
    );
  }
}
