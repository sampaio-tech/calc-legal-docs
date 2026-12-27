import 'dart:math';

part 'decimal_value.dart';
part 'scientific_functions.dart';

enum MathFailure implements Exception {
  syntax,
  dimension,
  undefinedMatrix,
  domain,
  overflow,
  limit,
  unsupported,
  storage,
}

enum Angle {
  degrees('DEG', pi / 180),
  radians('RAD', 1),
  gradians('GRA', pi / 200);

  const Angle(this.label, this.scale);
  final String label;
  final double scale;
}

double finite(num value) {
  if (!value.isFinite) throw MathFailure.domain;
  return value.toDouble();
}

final class Scalar {
  const Scalar(this.real, [this.imaginary = 0]) : decimal = null;
  Scalar.precise(DecimalValue number)
    : decimal = number,
      real = number.value,
      imaginary = 0;
  final DecimalValue? decimal;

  DecimalValue asDecimal(int precision) =>
      decimal ?? DecimalValue.parse(number.toString(), precision);

  int? _precision(Scalar other) => imaginary == 0 && other.imaginary == 0
      ? decimal?.precision ?? other.decimal?.precision
      : null;

  final double real, imaginary;
  double get number {
    if (imaginary != 0) throw MathFailure.domain;
    return finite(real);
  }

  double get magnitude {
    final largest = max(real.abs(), imaginary.abs());
    if (largest == 0) return 0;
    return largest *
        sqrt(1 + pow(min(real.abs(), imaginary.abs()) / largest, 2));
  }

  Scalar operator +(Scalar other) {
    final precision = _precision(other);
    if (precision == null) {
      return Scalar(real + other.real, imaginary + other.imaginary);
    }
    return Scalar.precise(asDecimal(precision) + other.asDecimal(precision));
  }

  Scalar operator -(Scalar other) {
    final precision = _precision(other);
    if (precision == null) {
      return Scalar(real - other.real, imaginary - other.imaginary);
    }
    return Scalar.precise(asDecimal(precision) + -other.asDecimal(precision));
  }

  Scalar operator *(Scalar other) {
    final precision = _precision(other);
    if (precision != null) {
      return Scalar.precise(asDecimal(precision) * other.asDecimal(precision));
    }
    return Scalar(
      real * other.real - imaginary * other.imaginary,
      real * other.imaginary + imaginary * other.real,
    );
  }

  Scalar operator /(Scalar other) {
    final precision = _precision(other);
    if (precision != null) {
      return Scalar.precise(asDecimal(precision) / other.asDecimal(precision));
    }
    if (imaginary == 0 && other.imaginary == 0) {
      return Scalar(finite(real / other.real));
    }
    final denominator =
        other.real * other.real + other.imaginary * other.imaginary;
    return Scalar(
      finite((real * other.real + imaginary * other.imaginary) / denominator),
      finite((imaginary * other.real - real * other.imaginary) / denominator),
    );
  }

  Scalar checked() {
    if (decimal case final precise?) {
      if (precise.exceedsMaximum) throw MathFailure.overflow;
      if (precise.order < -99) return const Scalar(0);
      return this;
    }

    double component(double value) {
      if (value.isNaN) throw MathFailure.domain;
      if (value.abs() > 9.999999999e99) throw MathFailure.overflow;
      return value.abs() < 1e-99 ? 0 : value;
    }

    final checkedReal = component(real);
    final checkedImaginary = component(imaginary);
    if (checkedReal == real && checkedImaginary == imaginary) return this;
    return Scalar(checkedReal, checkedImaginary);
  }

  Scalar power(double exponent) {
    if (real == 0 && imaginary == 0 && exponent <= 0) throw MathFailure.domain;
    if (decimal case final radicand? when exponent == .5 && real >= 0) {
      return Scalar.precise(radicand.squareRoot());
    }
    if (decimal case final base?
        when exponent % 1 == 0 && exponent.abs() <= 100) {
      return Scalar.precise(base.power(exponent.toInt()));
    }
    if (imaginary == 0 && (real >= 0 || exponent % 1 == 0)) {
      return Scalar(pow(real, exponent).toDouble());
    }
    final argument = atan2(imaginary, real) * exponent;
    final radius = finite(pow(magnitude, exponent));
    double clean(double value) => value.abs() < 1e-14 ? 0 : value;
    return Scalar(radius * clean(cos(argument)), radius * clean(sin(argument)));
  }
}

final class Formula {
  Formula(this.name, [this.children = const []]);
  final String name;
  final List<Formula> children;
  late final bool variable =
      name == 'x' || children.any((element) => element.variable);
  late final bool usesTrigonometry =
      const {'sin', 'cos', 'tan'}.contains(name) ||
      children.any((child) => child.usesTrigonometry);
  static const analysisOperations = {'integral', 'diff', 'sum', 'product'};
  late final bool containsAnalysis =
      analysisOperations.contains(name) ||
      children.any((child) => child.containsAnalysis);
  late final bool expensive =
      const {...analysisOperations, 'limit', 'solve'}.contains(name) ||
      children.any((element) => element.expensive);
  late final bool explicitComplex =
      name == 'i' ||
      name == 'polar' ||
      children.any((child) => child.explicitComplex);
  late final bool usesMatrix =
      name.startsWith('Mat') ||
      const {
        'matrix',
        'transpose',
        'inverse',
        'multiply',
        'identity',
      }.contains(name) ||
      children.any((child) => child.usesMatrix);
  bool get relation => comparisons.contains(name);
  static const comparisons = {'=', '<', '>', '≤', '≥'};
  Formula get residual => relation ? Formula('-', children) : this;
  String get tex {
    final parts = children.map((element) => element.tex).toList();
    if (parts.isEmpty) {
      if (name.contains('E')) {
        final components = name.split('E');
        return '${components.first}\\times10^{${components.last}}';
      }
      return switch (name) {
        'π' => r'\pi ',
        'Ans' || 'PreAns' => '\\mathrm{$name}',
        _ => name,
      };
    }
    final first = parts.first, last = parts.last;
    return switch (name) {
      'group' => '($first)',
      'neg' => '-$first',
      '!' => '$first!',
      '%' => '$first\\%',
      'sqrt' => '\\sqrt{$first}',
      'cbrt' => '\\sqrt[3]{$first}',
      'root' when parts.length == 2 => '\\sqrt[$first]{$last}',
      '^' => '{$first}^{$last}',
      '/' => '\\frac{$first}{$last}',
      '*' => '$first\\times $last',
      'implicit' => '$first\\,$last',
      '+' || '-' || '=' || '<' || '>' => '$first$name$last',
      '≥' => '$first\\geq $last',
      '≤' => '$first\\leq $last',
      'integral' when parts.length == 3 =>
        '\\int_{${parts[1]}}^{$last} $first\\,dx',
      'diff' when parts.length == 2 => '\\frac{d}{dx}($first)\\big|_{x=$last}',
      'abs' => '|$first|',
      'log' when parts.length == 2 => '\\log_{$first}($last)',
      _ => '\\mathrm{$name}(${parts.join(',')})',
    };
  }
}

final class ExpressionReader {
  ExpressionReader(String source) : tokens = _tokens(source);
  final List<String> tokens;
  int position = 0;
  static final pattern = RegExp(
    r'(?:\d+\.?\d*|\.\d+)(?:E[+-]?\d+)?|[a-zA-Z]+(?=\()|⁻¹|²|³|MatAns|Mat[A-D]|PreAns|Ans|[a-zA-Zπ]|[()+*/^%,!<>=≤≥-]',
  );
  static List<String> _tokens(String source) {
    if (source.length > 300) throw MathFailure.limit;
    final normalized = source
        .replaceAll(RegExp(r'\s+'), '')
        .replaceAll('×', '*')
        .replaceAll('÷', '/')
        .replaceAll('−', '-')
        .replaceAll('√', 'sqrt')
        .replaceAll('∛', 'cbrt')
        .replaceAll('>=', '≥')
        .replaceAll('<=', '≤')
        .replaceAll('**', '^');
    final result = pattern
        .allMatches(normalized)
        .map((match) => match[0]!)
        .toList();
    if (result.isEmpty || result.join() != normalized) throw MathFailure.syntax;
    if (result.length > 150) throw MathFailure.limit;
    return result;
  }

  String get current => position < tokens.length ? tokens[position] : '';
  bool accept(String token) {
    if (current != token) return false;
    position++;
    return true;
  }

  Formula read() {
    final left = _expression(0);
    final relation = current;
    final result = Formula.comparisons.contains(relation) && accept(relation)
        ? Formula(relation, [left, _expression(0)])
        : left;
    if (current.isNotEmpty) throw MathFailure.syntax;
    return result;
  }

  Formula _expression(int minimum) => _continue(_primary(), minimum);
  Formula _continue(Formula left, int minimum) {
    final operation = current;
    final priority = switch (operation) {
      '' || ')' || ',' || '=' || '>' || '<' || '≤' || '≥' => -1,
      '+' || '-' => 1,
      '*' || '/' => 2,
      '^' => 5,
      '!' || '%' || '²' || '³' || '⁻¹' => 6,
      _ => 3,
    };
    if (priority < minimum) return left;
    if (priority == 3) {
      if (double.tryParse(operation) != null &&
          double.tryParse(left.name) != null) {
        throw MathFailure.syntax;
      }
      return _continue(
        Formula('implicit', [left, _expression(priority + 1)]),
        minimum,
      );
    }
    position++;
    final result = switch (operation) {
      '!' || '%' => Formula(operation, [left]),
      '²' => _power(left, Formula('2')),
      '³' => _power(left, Formula('3')),
      '⁻¹' => _power(left, Formula('neg', [Formula('1')])),
      '^' => _power(left, _expression(priority)),
      _ => Formula(operation, [left, _expression(priority + 1)]),
    };
    return _continue(result, minimum);
  }

  Formula _power(Formula base, Formula exponent) => Formula('^', [
    base.name == '^' || base.name.contains('E')
        ? Formula('group', [base])
        : base,
    exponent,
  ]);

  Formula _primary() {
    final token = current;
    if (token.isEmpty) throw MathFailure.syntax;
    position++;
    if (token == '-') return Formula('neg', [_expression(4)]);
    if (token == '+') return _expression(4);
    if (token == '(') {
      final inside = _expression(0);
      if (!accept(')')) throw MathFailure.syntax;
      return Formula('group', [inside]);
    }
    if (RegExp(r'^Mat(?:Ans|[A-D])$').hasMatch(token) ||
        double.tryParse(token) != null ||
        const {'x', 'π', 'e', 'i', 'M', 'Ans', 'PreAns'}.contains(token)) {
      return Formula(token);
    }
    if (!RegExp(r'^[A-Za-z]+$').hasMatch(token) || !accept('(')) {
      throw MathFailure.syntax;
    }
    final arguments = _arguments();
    if (!accept(')')) throw MathFailure.syntax;
    final operation = switch (token) {
      'Det' => 'det',
      'Trn' => 'transpose',
      'Identity' => 'identity',
      'Abs' => 'abs',
      _ => token,
    };
    return Formula(operation, arguments);
  }

  List<Formula> _arguments() {
    final item = _expression(0);
    return [item, if (accept(',')) ..._arguments()];
  }
}
