import 'dart:math';

abstract final class CalculatorNumber {
  static const _largestSafeInteger = 9007199254740991;
  static const _registerDigits = 10;
  static const _cashAccumulatorDigits = 13;
  static const maximum = 9.999999999e99;
  static const minimum = 1e-99;
  static bool overflows(double value) => value.abs() > maximum;
  static double normalize(double value) =>
      value.abs() < minimum ? 0 : value.clamp(-maximum, maximum).toDouble();

  static double multiply(double first, double second) {
    final product = first * second;
    if (product == 0 ||
        !product.isFinite ||
        product.abs() <= _largestSafeInteger &&
            first % 1 == 0 &&
            second % 1 == 0) {
      return product;
    }
    final left = _parts(first);
    final right = _parts(second);
    final decimal = double.parse(
      '${left.digits * right.digits}e${left.exponent + right.exponent}',
    );
    return _nearInteger(decimal);
  }

  static double divide(double first, double second) {
    if (second == 0) return double.nan;
    final ratio = first / second;
    return _nearInteger(ratio);
  }

  static double _nearInteger(double value) {
    if (!value.isFinite || value.abs() >= 1e10) return value;
    final nearest = value.roundToDouble();
    return nearest != 0 && (value - nearest).abs() <= value.abs() * 2.3e-16
        ? nearest
        : value;
  }

  static double registerValue(double value) {
    if (value.isNaN) return value;
    if (!value.isFinite || value == 0) return normalize(value);
    final parts = _parts(value);
    final excess = parts.digits.abs().toString().length - _registerDigits;
    if (excess <= 0) return normalize(value);
    final divisor = BigInt.from(10).pow(excess);
    final rounded = (parts.digits.abs() + (divisor >> 1)) ~/ divisor;
    final magnitude = double.parse('${rounded}e${parts.exponent + excess}');
    return normalize(value.sign * magnitude);
  }

  static double addCashGroup(double total, double group) {
    final sum = add(total, group);
    final parts = _parts(sum);
    final excess =
        parts.digits.abs().toString().length - _cashAccumulatorDigits;
    if (excess <= 0) return sum;
    final truncated = parts.digits ~/ BigInt.from(10).pow(excess);
    return double.parse('${truncated}e${parts.exponent + excess}');
  }

  static double add(double first, double second) {
    final sum = first + second;
    if (sum == 0 || first == 0 || second == 0 || !sum.isFinite) return sum;
    if (first.abs() < 1e14 &&
        second.abs() < 1e14 &&
        first % 1 == 0 &&
        second % 1 == 0) {
      return sum;
    }
    final left = _parts(first);
    final right = _parts(second);
    final exponent = min(left.exponent, right.exponent);
    BigInt align(({BigInt digits, int exponent}) value) =>
        value.digits * BigInt.from(10).pow(value.exponent - exponent);
    return double.parse('${align(left) + align(right)}e$exponent');
  }

  static ({BigInt digits, int exponent}) _parts(double number) {
    final parts = number.toStringAsExponential().split('e');
    final fraction = parts.first.split('.');
    return (
      digits: BigInt.parse(fraction.join()),
      exponent:
          int.parse(parts.last) -
          (fraction.length == 1 ? 0 : fraction.last.length),
    );
  }

  static String fixed(double value, int precision) {
    final digits = value.abs().toString().split('.');
    if (digits.length != 2 ||
        digits.last.length != precision + 1 ||
        !digits.last.endsWith('5') ||
        digits.last.contains('e')) {
      return value.toStringAsFixed(precision);
    }
    final magnitude =
        BigInt.parse(digits.first + digits.last.substring(0, precision)) +
        BigInt.one;
    final rounded = magnitude.toString().padLeft(precision + 1, '0');
    final sign = value < 0 ? '-' : '';
    if (precision == 0) return '$sign$rounded';
    final point = rounded.length - precision;
    return '$sign${rounded.substring(0, point)}.${rounded.substring(point)}';
  }

  static String format(double value, int precision, bool scientific) {
    final magnitude = value.abs();
    if (scientific || magnitude >= 1e10 || (value != 0 && magnitude < 5e-10)) {
      final parts = value.toStringAsExponential(9).split('e');
      final mantissa = parts.first.substring(0, value < 0 ? 9 : 8);
      final exponent = int.parse(parts.last);
      final sign = exponent < 0 ? '-' : '';
      return '${mantissa}E$sign${exponent.abs().toString().padLeft(2, '0')}';
    }
    final available = 10 - magnitude.truncate().toString().length;
    final minimumPlaces = magnitude == 0 || magnitude >= .5
        ? 0
        : Iterable.generate(
            10,
          ).firstWhere((places) => magnitude >= pow(10, -places) / 2);
    final rounded = fixed(
      value == 0 ? 0 : value,
      min(max(precision, minimumPlaces), available),
    );
    if (rounded.length -
            (value < 0 ? 1 : 0) -
            (rounded.contains('.') ? 1 : 0) <=
        10) {
      return rounded;
    }
    return fixed(value, max(0, available - 1));
  }
}
