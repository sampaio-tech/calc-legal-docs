import 'dart:math';

import 'decimal_statistics.dart';
import 'expression.dart';
import 'integer_functions.dart';
import 'linear_algebra.dart';
import 'quadrature.dart';

enum PowerDomain { real, explicitComplex, automatic }

final class Evaluator {
  const Evaluator({
    this.precision = 23,
    this.maximumSize = 4,
    this.powerDomain = PowerDomain.automatic,
    this.restrictSeriesArguments = false,
    this.restrictedDivisors = false,
    this.format = NumberFormat.standard,
    this.angle = Angle.degrees,
    this.answer = const Scalar(0),
    this.previous = const Scalar(0),
    this.memory = const Scalar(0),
  });
  final Angle angle;
  final bool restrictedDivisors, restrictSeriesArguments;
  final PowerDomain powerDomain;
  bool _requiresRealPower(Formula base) => switch (powerDomain) {
    PowerDomain.real => true,
    PowerDomain.explicitComplex => !base.explicitComplex,
    PowerDomain.automatic => false,
  };
  final int precision, maximumSize;
  final NumberFormat format;
  final Scalar answer, previous, memory;

  IntegerFunctions get integers =>
      IntegerFunctions(precision, restrictedDivisors);

  Scalar evaluate(Formula formula, [double? point]) =>
      _evaluate(formula, point).checked();

  Scalar _evaluate(Formula formula, double? point, [Scalar? argument]) {
    Scalar childValue(Formula child) =>
        _evaluate(child, point, argument).checked();
    final name = formula.name;
    final children = formula.children;
    if (children.isEmpty) {
      return switch (name) {
        'π' when point == null => Scalar.precise(
          DecimalValue.parse('3.141592653589793238462643', precision),
        ),
        'e' when point == null => Scalar.precise(
          DecimalValue.parse('2.718281828459045235360287', precision),
        ),
        'π' => const Scalar(pi),
        'e' => const Scalar(e),
        'i' => const Scalar(0, 1),
        'Ans' => answer,
        'PreAns' => previous,
        'M' => memory,
        'x' => argument ?? Scalar(point ?? (throw MathFailure.syntax)),
        _ when point == null => Scalar.precise(
          DecimalValue.parse(name, precision),
        ),
        _ => Scalar(double.tryParse(name) ?? (throw MathFailure.syntax)),
      };
    }
    if (const {
      'diff',
      'integral',
      'sum',
      'product',
      'at',
      'limit',
      'solve',
    }.contains(name)) {
      final series = name == 'sum' || name == 'product';
      if (series &&
          restrictSeriesArguments &&
          children.any((child) => child.containsAnalysis)) {
        throw MathFailure.syntax;
      }
      if (children.first.expensive) throw MathFailure.limit;
      if (name == 'at' && point == null && children.length == 2) {
        final input = childValue(children.last);
        if (input.imaginary != 0) throw MathFailure.domain;
        final result = _evaluate(children.first, null, input);
        if (result.imaginary != 0) throw MathFailure.domain;
        return result;
      }
      double function(double sample) => evaluate(children.first, sample).number;
      if (series) {
        if (children.length != 3) throw MathFailure.syntax;
        int bound(Formula input) => integers.integer(childValue(input));
        return Scalar(
          finite(
            _series(name, function, bound(children[1]), bound(children[2])),
          ),
        );
      }
      final bounds = children
          .skip(1)
          .map((child) => childValue(child).number)
          .toList();
      return Scalar(
        finite(switch ((name, bounds)) {
          ('diff', [final center]) => slope(
            function,
            center,
            periodic: children.first.usesTrigonometry,
          ),
          ('integral', [final start, final end]) => Quadrature(
            function,
          ).integrate(start, end),
          ('limit', [final center]) => _limit(function, center),
          ('solve', [final center]) => _newton(function, center, 80),
          ('at', [final center]) => function(center),
          _ => throw MathFailure.syntax,
        }),
      );
    }
    final values = children.map(childValue).toList();
    final integerResult = integers.evaluate(name, values);
    if (integerResult != null) return integerResult;
    if (name == 'det') {
      return LinearAlgebra(precision, maximumSize).determinant(values);
    }
    if (DecimalStatistics.operations.contains(name)) {
      return DecimalStatistics(precision).compute(name, values);
    }
    final first = values.first, last = values.last;
    final functions = ScientificFunctions(precision, angle);
    if (values.length == 1 &&
        (point == null || const {'asinh', 'acosh', 'atanh'}.contains(name))) {
      final precise = functions.unary(name, first);
      if (precise != null) return precise;
    }
    if (values.length == 2) {
      switch (name) {
        case '+':
          return first + last;
        case '-':
          return first - last;
        case '*' || 'implicit':
          return first * last;
        case '/':
          return first / last;
        case 'log' when point == null:
          return functions.logarithm(first, last);
        case 'root' when point == null:
          return functions.root(first, last);
        case '^':
          if (point == null &&
              first.imaginary == 0 &&
              first.real > 0 &&
              (last.number % 1 != 0 || last.number.abs() > 100)) {
            return functions.power(first, last);
          }
          if (first.imaginary == 0 && first.real < 0 && last.number % 1 != 0) {
            final sign = _realPowerSign(children.last);
            if (sign != null) {
              return Scalar(sign * pow(-first.real, last.number));
            }
            if (_requiresRealPower(children.first)) throw MathFailure.domain;
          }
          return first.power(last.number);
        case 'polar':
          return Scalar(
            first.number * _trigonometric('cos', last.number),
            first.number * _trigonometric('sin', last.number),
          );
      }
    }
    if (values.length == 1) {
      switch (name) {
        case 'Rnd' || 'rnd':
          return Scalar.precise(format.round(first.asDecimal(precision)));
        case 'group':
          return first;
        case 'neg':
          return const Scalar(0) - first;
        case 'sqrt':
          if (first.imaginary == 0 &&
              first.real < 0 &&
              _requiresRealPower(children.first)) {
            throw MathFailure.domain;
          }
          return first.power(.5);
        case 'abs':
          return Scalar(first.magnitude);
        case 'conj':
          return Scalar(first.real, -first.imaginary);
        case 'arg':
          return Scalar(atan2(first.imaginary, first.real) / angle.scale);
        case 'real':
          return Scalar(first.real);
        case 'imag':
          return Scalar(first.imaginary);
      }
    }
    return Scalar(
      finite(_function(name, values.map((value) => value.number).toList())),
    );
  }

  double _function(String name, List<double> values) {
    final first = values.first, last = values.last;
    if (values.length == 3 && name == 'normal') {
      if (last <= 0) throw MathFailure.domain;
      return exp(-pow((first - values[1]) / last, 2) / 2) /
          (last * sqrt(2 * pi));
    }
    if (values.length == 2) {
      return switch (name) {
        'log' when first <= 0 || first == 1 || last <= 0 =>
          throw MathFailure.domain,
        'log' => log(last) / log(first),
        'mod' => first % last,
        'root' when first == 0 => throw MathFailure.domain,
        'root' =>
          last < 0 && first % 2 == 1
              ? -pow(-last, 1 / first).toDouble()
              : pow(last, 1 / first).toDouble(),
        _ => throw MathFailure.syntax,
      };
    }
    if (values.length != 1) throw MathFailure.syntax;
    if ((name == 'sinh' || name == 'cosh') && first.abs() > 230.2585092) {
      throw MathFailure.overflow;
    }
    if (const {'sin', 'cos', 'tan'}.contains(name)) {
      return _trigonometric(name, first);
    }
    return switch (name) {
      '%' => first / 100,
      'log' => log(first) / ln10,
      'ln' => log(first),
      'exp' => exp(first),
      'cbrt' => first.sign * pow(first.abs(), 1 / 3),
      'asin' => asin(first) / angle.scale,
      'acos' => acos(first) / angle.scale,
      'atan' => atan(first) / angle.scale,
      'sinh' when first.abs() < .001 => first * (1 + first * first / 6),
      'tanh' when first.abs() < .001 => first * (1 - first * first / 3),
      'sinh' => (exp(first) - exp(-first)) / 2,
      'cosh' => (exp(first) + exp(-first)) / 2,
      'tanh' =>
        first.sign * (1 - exp(-2 * first.abs())) / (1 + exp(-2 * first.abs())),
      'kmmi' => first / 1.609344,
      'mikm' => first * 1.609344,
      'ctof' => first * 1.8 + 32,
      'ftoc' => (first - 32) / 1.8,
      _ => throw MathFailure.unsupported,
    };
  }

  Formula _unsigned(Formula formula) => switch (formula.name) {
    'group' || 'neg' => _unsigned(formula.children.single),
    _ => formula,
  };

  double? _realPowerSign(Formula exponent) {
    final fraction = _unsigned(exponent);
    if (fraction.name != '/') return null;
    final numerator = int.tryParse(_unsigned(fraction.children.first).name);
    final denominator = int.tryParse(_unsigned(fraction.children.last).name);
    if (numerator == null || denominator == null || denominator == 0) {
      return null;
    }
    final divisor = numerator.gcd(denominator);
    if ((denominator ~/ divisor).isEven) return null;
    return (numerator ~/ divisor).isOdd ? -1 : 1;
  }

  double _trigonometric(String name, double value) {
    final (limit, quarterTurn) = switch (angle) {
      Angle.degrees => (9e9, 90.0),
      Angle.gradians => (1e10, 100.0),
      Angle.radians => (157079632.7, pi / 2),
    };
    if (value.abs() >= limit) throw MathFailure.domain;
    final turns = (value / quarterTurn).round();
    final roundedAxis =
        angle == Angle.radians &&
        precision == 15 &&
        value == double.parse((turns * quarterTurn).toStringAsPrecision(15));
    if (value == turns * quarterTurn || roundedAxis) {
      final quadrant = turns % 4;
      return switch (name) {
        'sin' => const [0.0, 1.0, 0.0, -1.0][quadrant],
        'cos' => const [1.0, 0.0, -1.0, 0.0][quadrant],
        _ when quadrant.isOdd => throw MathFailure.domain,
        _ => 0,
      };
    }
    final radians = angle == Angle.radians
        ? value
        : value.remainder(4 * quarterTurn) * angle.scale;
    return switch (name) {
      'sin' => sin(radians),
      'cos' => cos(radians),
      _ => tan(radians),
    };
  }

  double _series(
    String name,
    double Function(double) function,
    int start,
    int end,
  ) {
    if (start <= -10000000000 || end >= 10000000000 || start > end) {
      throw MathFailure.domain;
    }
    final count = end - start + 1;
    if (count > 10000) throw MathFailure.limit;
    return Iterable.generate(
      count,
      (index) => function((start + index).toDouble()),
    ).reduce((total, term) => name == 'sum' ? total + term : total * term);
  }

  double _limit(double Function(double) function, double center) {
    double extrapolate(double step) {
      final far = function(center + step);
      final middle = function(center + step / 2);
      final near = function(center + step / 4);
      return (far - 6 * middle + 8 * near) / 3;
    }

    double refine(
      double step,
      double? previous,
      double previousMagnitude,
      int remaining,
    ) {
      if (remaining == 0 ||
          center + step / 4 == center ||
          center - step / 4 == center) {
        throw MathFailure.domain;
      }
      final left = extrapolate(-step);
      final right = extrapolate(step);
      final estimate = (left + right) / 2;
      final magnitude = max(left.abs(), right.abs());
      final tolerance = magnitude * 1e-9;
      if (previous != null &&
          magnitude < 1e-13 &&
          magnitude < previousMagnitude / 2) {
        return 0;
      }
      if (previous != null &&
          (left - right).abs() <= tolerance &&
          (estimate - previous).abs() <= tolerance) {
        return estimate;
      }
      return refine(step / 2, estimate, magnitude, remaining - 1);
    }

    return refine(max(1, center.abs()) / 16, null, 0, 36);
  }

  double _solverSlope(
    double Function(double) function,
    double center,
    double value,
  ) {
    final step = (center == 0 ? 1.0 : center.abs()) * 1e-5;
    double? sample(double offset) {
      try {
        return function(center + offset);
      } on MathFailure catch (failure) {
        if (failure != MathFailure.domain) rethrow;
        return null;
      }
    }

    final derivative = switch ((sample(-step), sample(step))) {
      (final left?, final right?) => (right - left) / (2 * step),
      (null, final right?) => (right - value) / step,
      (final left?, null) => (value - left) / step,
      _ => throw MathFailure.domain,
    };
    if (derivative == 0 && center.abs() < 1) return slope(function, center);
    return derivative;
  }

  double _newton(
    double Function(double) function,
    double center,
    int remaining, [
    double? initialResidual,
  ]) {
    final value = function(center);
    if (value == 0) return center;
    if (remaining == 0) {
      if (center.abs() < 1e-15 && function(0) == 0) return 0;
      throw MathFailure.limit;
    }
    final reference = initialResidual ?? value.abs();
    final derivative = _solverSlope(function, center, value);
    if (derivative == 0) throw MathFailure.domain;
    final correction = finite(value / derivative);
    final atResolution = correction.abs() <= 4e-16 * center.abs();
    if (atResolution ||
        (correction.abs() <= 1e-12 * center.abs() &&
            value.abs() <= reference * 1e-10)) {
      return center;
    }
    final next = finite(center - correction);
    if (next == center) throw MathFailure.limit;
    return _newton(function, next, remaining - 1, reference);
  }
}

double slope(
  double Function(double) function,
  double center, {
  bool periodic = false,
}) {
  final value = function(center);
  double estimate(double step, int remaining) {
    if (remaining == 0 || center + step == center || center - step == center) {
      throw MathFailure.domain;
    }
    double difference(double offset) => function(center + offset) - value;
    try {
      final left = difference(-step);
      final right = difference(step);
      final farLeft = difference(-2 * step);
      final farRight = difference(2 * step);
      final inner = right - left;
      final outer = farRight - farLeft;
      if (inner == 0 && outer == 0 && farRight.abs() > 2.0001 * right.abs()) {
        return 0;
      }
      final error = (4 * (left + right) - (farLeft + farRight)).abs();
      final tolerance =
          1e-6 * max(inner.abs(), outer.abs()) + 1e-14 * value.abs();
      if (error <= tolerance) return (8 * inner - outer) / (12 * step);
    } on MathFailure catch (failure) {
      if (failure != MathFailure.domain) rethrow;
    }
    return estimate(step / 4, remaining - 1);
  }

  final relativeStep = (center == 0 ? 1.0 : center.abs()) * .0001;
  final target = periodic ? min(relativeStep, 1 / 1024) : relativeStep;
  final step = pow(2.0, (log(target) / ln2).floor()).toDouble();
  final result = estimate(step, 18);
  if (result == 0 && value != 0 && step < .0001) {
    return estimate(.0001, 18);
  }
  return result;
}
