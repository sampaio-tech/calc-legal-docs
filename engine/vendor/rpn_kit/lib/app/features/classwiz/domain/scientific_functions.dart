part of 'expression.dart';

final class ScientificFunctions {
  const ScientificFunctions(this.precision, this.angle);
  final int precision;
  final Angle angle;
  static const _workingDigits = 52;
  static final _zero = _integer(0), _one = _integer(1), _two = _integer(2);
  static final _circle = DecimalValue.parse(
    '3.141592653589793238462643383279502884197169399375106',
    _workingDigits,
  );
  static final _logTen = DecimalValue.parse(
    '2.302585092994045684017991454684364207601101488628773',
    _workingDigits,
  );
  static DecimalValue _integer(int number) =>
      DecimalValue._(BigInt.from(number), 0, _workingDigits);

  DecimalValue _input(Scalar scalar) {
    return scalar.asDecimal(precision).withPrecision(_workingDigits);
  }

  Scalar _result(DecimalValue value) =>
      Scalar.precise(value.withPrecision(precision));

  Scalar? unary(String name, Scalar scalar) {
    if (scalar.imaginary != 0 || !names.contains(name)) return null;
    final number = _input(scalar);
    return _result(switch (name) {
      'sin' || 'cos' || 'tan' => _circular(name, number),
      'asin' || 'acos' || 'atan' => _inverse(name, number),
      'asinh' || 'acosh' || 'atanh' => _inverseHyperbolic(name, number),
      'sinh' || 'cosh' || 'tanh' => _hyperbolic(name, number),
      'ln' => _log(number),
      'log' => _log(number) / _logTen,
      'exp' => _exp(number),
      'abs' => number.absolute,
      '%' => number / _integer(100),
      'cbrt' => _root(_integer(3), number),
      _ => throw MathFailure.unsupported,
    });
  }

  static const names = {
    'sin',
    'cos',
    'tan',
    'asin',
    'acos',
    'atan',
    'asinh',
    'acosh',
    'atanh',
    'sinh',
    'cosh',
    'tanh',
    'ln',
    'log',
    'exp',
    'abs',
    '%',
    'cbrt',
  };

  Scalar logarithm(Scalar base, Scalar value) =>
      _result(_log(_input(value)) / _log(_input(base)));
  Scalar root(Scalar degree, Scalar value) =>
      _result(_root(_input(degree), _input(value)));
  Scalar power(Scalar base, Scalar exponent) =>
      _result(_exp(_log(_input(base)) * _input(exponent)));

  DecimalValue _root(DecimalValue degree, DecimalValue number) {
    if (degree.isZero) throw MathFailure.domain;
    if (number.isZero) {
      if (degree.negative) throw MathFailure.domain;
      return _zero;
    }
    if (number.negative && degree.value % 2 != 1) throw MathFailure.domain;
    final result = _exp(_log(number.absolute) / degree);
    return number.negative ? -result : result;
  }

  DecimalValue _log(DecimalValue number) {
    if (number.negative || number.isZero) throw MathFailure.domain;
    final order = number.order;
    final scaled = DecimalValue._(
      number.coefficient,
      number.exponent - order,
      _workingDigits,
    );
    final reduced = scaled.squareRoot().squareRoot().squareRoot().squareRoot();
    final ratio = (reduced - _one) / (reduced + _one);
    return _integer(order) * _logTen +
        _integer(32) * _oddSeries(ratio, alternate: false);
  }

  DecimalValue _oddSeries(DecimalValue argument, {required bool alternate}) {
    final square = argument * argument;
    final factor = alternate ? -square : square;
    DecimalValue accumulate(int index, DecimalValue term, DecimalValue sum) {
      if (index > 100) throw MathFailure.limit;
      final next = term * factor;
      if (next.isZero || next.order < -_workingDigits) return sum;
      return accumulate(index + 2, next, sum + next / _integer(index));
    }

    return accumulate(3, argument, argument);
  }

  DecimalValue _exp(DecimalValue number) {
    if (number.value > 231) throw MathFailure.overflow;
    if (number.value < -231) return _zero;
    final magnitude = (number.value / ln10).round();
    final fraction = number - _integer(magnitude) * _logTen;
    DecimalValue accumulate(int index, DecimalValue term, DecimalValue sum) {
      if (index > 80) throw MathFailure.limit;
      final next = term * fraction / _integer(index);
      if (next.isZero || next.order < -_workingDigits) return sum;
      return accumulate(index + 1, next, sum + next);
    }

    final result = accumulate(1, _one, _one);
    return DecimalValue._(
      result.coefficient,
      result.exponent + magnitude,
      _workingDigits,
    );
  }

  DecimalValue _inverseHyperbolic(String name, DecimalValue number) {
    final magnitude = number.absolute;
    final limit = name == 'atanh' ? '0.9999999999' : '4.999999999E99';
    if ((DecimalValue.parse(limit, _workingDigits) - magnitude).negative) {
      throw MathFailure.domain;
    }
    if (name == 'acosh') {
      if ((number - _one).negative) throw MathFailure.domain;
      return _log(number + (number * number - _one).squareRoot());
    }
    if (number.order < -14) return number;
    if (name == 'atanh') return _log((_one + number) / (_one - number)) / _two;
    final result = _log(
      magnitude + (magnitude * magnitude + _one).squareRoot(),
    );
    return number.negative ? -result : result;
  }

  DecimalValue _hyperbolic(String name, DecimalValue number) {
    if (name == 'tanh' && number.order >= 2) {
      return number.negative ? -_one : _one;
    }
    if (number.value.abs() > 230.2585092) throw MathFailure.overflow;
    if (number.order < -14) return name == 'cosh' ? _one : number;
    final positive = _exp(number), negative = _exp(-number);
    return switch (name) {
      'sinh' => (positive - negative) / _two,
      'cosh' => (positive + negative) / _two,
      _ => (positive - negative) / (positive + negative),
    };
  }

  DecimalValue get _quarter => switch (angle) {
    Angle.degrees => _integer(90),
    Angle.gradians => _integer(100),
    Angle.radians => _circle / _two,
  };

  DecimalValue _circular(String name, DecimalValue number) {
    final limit = switch (angle) {
      Angle.degrees => _integer(9000000000),
      Angle.gradians => _integer(10000000000),
      Angle.radians => DecimalValue.parse('157079632.7', _workingDigits),
    };
    if (!(number.absolute - limit).negative) throw MathFailure.domain;
    final quarter = _quarter;
    final turns = (number.value / quarter.value).round();
    final axis = quarter * _integer(turns);
    final delta = (number - axis.roundTo(precision)).isZero
        ? _zero
        : number - axis;
    final radians = angle == Angle.radians
        ? delta
        : delta * _circle / (_two * quarter);
    final factor = -(radians * radians);
    DecimalValue series(int index, DecimalValue term, DecimalValue sum) {
      if (index > 80) throw MathFailure.limit;
      final next = term * factor / _integer(index * (index - 1));
      if (next.isZero || next.order < -_workingDigits) return sum;
      return series(index + 2, next, sum + next);
    }

    final sine = series(3, radians, radians), cosine = series(2, _one, _one);
    final (vertical, horizontal) = switch (turns % 4) {
      0 => (sine, cosine),
      1 => (cosine, -sine),
      2 => (-sine, -cosine),
      _ => (-cosine, sine),
    };
    return switch (name) {
      'sin' => vertical,
      'cos' => horizontal,
      _ => vertical / horizontal,
    };
  }

  DecimalValue _atan(DecimalValue number) {
    if (number.negative) return -_atan(-number);
    if (!(number - _one).negative) {
      if ((number - _one).isZero) return _circle / _integer(4);
      return _circle / _two - _atan(_one / number);
    }
    DecimalValue half(DecimalValue value) =>
        value / (_one + (_one + value * value).squareRoot());
    return _integer(8) * _oddSeries(half(half(half(number))), alternate: true);
  }

  DecimalValue _inverse(String name, DecimalValue number) {
    if (name == 'atan') return _atan(number) * _two * _quarter / _circle;
    final complement = _one - number * number;
    if (complement.negative) throw MathFailure.domain;
    final arcsine = complement.isZero
        ? (number.negative ? -_quarter : _quarter)
        : _atan(number / complement.squareRoot()) * _two * _quarter / _circle;
    return name == 'asin' ? arcsine : _quarter - arcsine;
  }
}
