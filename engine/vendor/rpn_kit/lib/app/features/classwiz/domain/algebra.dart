import 'dart:math';

import 'evaluator.dart';
import 'expression.dart';

String decimal(double value) {
  finite(value);
  if (value == 0) return '0';
  final normalized = double.parse(value.toStringAsPrecision(12));
  return normalized.toString().replaceFirst(RegExp(r'\.0$'), '');
}

String fraction(double value) {
  if (value.abs() > 1e10 || value % 1 == 0 || value.abs() < 1e-10) {
    return decimal(value);
  }
  final denominator = Iterable.generate(1000, (index) => index + 1)
      .where(
        (factor) => (value * factor - (value * factor).round()).abs() < 1e-9,
      )
      .firstOrNull;
  if (denominator == null || denominator == 1) return decimal(value);
  return '${value < 0 ? '-' : ''}\\frac{${(value.abs() * denominator).round()}}{$denominator}';
}

String radical(double value, DecimalValue? precise) {
  final rational = precise == null ? fraction(value) : decimal(value);
  bool matches(
    int offset,
    int square,
    bool negative, {
    bool reciprocal = false,
  }) {
    if (square <= 0) return false;
    if (precise == null) return true;
    DecimalValue integer(int number) =>
        DecimalValue.parse(number.toString(), precise.precision + 6);
    final root = integer(square).squareRoot();
    final magnitude = reciprocal ? integer(1) / root : root;
    final reconstructed = integer(offset) + (negative ? -magnitude : magnitude);
    final difference = reconstructed - precise;
    return difference.isZero ||
        difference.order <= precise.order - precise.precision + 1;
  }

  if (!rational.contains('.') || value.abs() > 1e5 || value.abs() < .0001) {
    return rational;
  }
  final whole = value.truncate();
  final part = (value - whole).abs();
  final inverse = 1 / (part * part);
  if (inverse < 1000 &&
      (inverse - inverse.round()).abs() < 1e-8 &&
      matches(whole, inverse.round(), value < 0, reciprocal: true)) {
    return '${whole == 0 ? '' : whole}${value < 0
        ? '-'
        : whole == 0
        ? ''
        : '+'}\\frac{1}{\\sqrt{${inverse.round()}}}';
  }
  final square = value * value;
  if ((square - square.round()).abs() > 1e-8) {
    final offset = Iterable.generate(101, (index) => index - 50).where((
      integer,
    ) {
      final remainder = value - integer;
      final squared = remainder * remainder;
      return squared > 1 &&
          squared < 10000 &&
          (squared - squared.round()).abs() < 1e-10 &&
          matches(integer, squared.round(), remainder < 0);
    }).firstOrNull;
    if (offset == null) return rational;
    final remainder = value - offset;
    return '$offset${remainder < 0 ? '-' : '+'}${squareRoot((remainder * remainder).round())}';
  }
  if (!matches(0, square.round(), value < 0)) return rational;
  return '${value < 0 ? '-' : ''}${squareRoot(square.round())}';
}

String squareRoot(int square) {
  if (square == 0) return '0';
  final divisor = Iterable.generate(
    min(1000, sqrt(square).floor()),
    (index) => index + 1,
  ).where((candidate) => square % (candidate * candidate) == 0).last;
  final remaining = square ~/ (divisor * divisor);
  if (remaining == 1) return divisor.toString();
  return '${divisor == 1 ? '' : divisor}\\sqrt{$remaining}';
}

final class Polynomial {
  Polynomial(List<double> values)
    : coefficients = values.reversed
          .skipWhile((value) => value == 0)
          .toList()
          .reversed
          .map(finite)
          .toList();
  final List<double> coefficients;
  int get degree => coefficients.length - 1;
  double at(int index) => index < coefficients.length ? coefficients[index] : 0;
  double evaluate(double point) =>
      coefficients.reversed.fold(0.0, (total, value) => total * point + value);
  Polynomial combine(Polynomial other, double sign) => Polynomial(
    List.generate(
      max(degree, other.degree) + 1,
      (index) => at(index) + sign * other.at(index),
    ),
  );
  Polynomial multiply(Polynomial other) {
    if (degree < 0 || other.degree < 0) return Polynomial([]);
    if (degree + other.degree > 4) throw MathFailure.unsupported;
    return Polynomial(
      List.generate(
        degree + other.degree + 1,
        (power) => Iterable<int>.generate(power + 1, (index) => index).fold(
          0.0,
          (total, index) => total + at(index) * other.at(power - index),
        ),
      ),
    );
  }

  static Polynomial parse(Formula formula, Evaluator evaluator) {
    if (!formula.variable) {
      return Polynomial([evaluator.evaluate(formula).number]);
    }
    if (formula.name == 'x') return Polynomial([0, 1]);
    final left = parse(formula.children.first, evaluator);
    if (formula.name == 'group') return left;
    if (formula.name == 'neg') return left.multiply(Polynomial([-1]));
    final right = parse(formula.children.last, evaluator);
    return switch (formula.name) {
      '+' => left.combine(right, 1),
      '-' => left.combine(right, -1),
      '*' || 'implicit' => left.multiply(right),
      '/' when right.degree == 0 => left.multiply(
        Polynomial([1 / right.at(0)]),
      ),
      '^'
          when right.degree <= 0 &&
              right.at(0) % 1 == 0 &&
              right.at(0) >= 0 &&
              right.at(0) <= 4 =>
        Iterable.generate(
          right.at(0).toInt(),
        ).fold(Polynomial([1]), (result, _) => result.multiply(left)),
      _ => throw MathFailure.unsupported,
    };
  }

  String get tex {
    String term(int index) {
      final value = at(index);
      final sign = value < 0
          ? '-'
          : index == degree
          ? ''
          : '+';
      final multiplier = index > 0 && value.abs() == 1
          ? ''
          : fraction(value.abs());
      final variable = switch (index) {
        0 => '',
        1 => 'x',
        _ => 'x^{$index}',
      };
      return '$sign$multiplier$variable';
    }

    if (degree < 0) return '0';
    return Iterable.generate(
      degree + 1,
      (index) => degree - index,
    ).where((index) => at(index) != 0).map(term).join();
  }

  double get discriminant => at(1) * at(1) - 4 * at(2) * at(0);
  List<double> get roots {
    if (degree < 1) return [];
    if (degree == 1) return [-at(0) / at(1)];
    if (degree == 2) {
      if (discriminant < 0) return [];
      if (discriminant == 0) return [-at(1) / (2 * at(2))];
      final factor = -.5 * (at(1) + (at(1) < 0 ? -1 : 1) * sqrt(discriminant));
      return [factor / at(2), at(0) / factor]..sort();
    }
    if (at(degree) != 1) {
      return Polynomial(
        coefficients.map((value) => value / at(degree)).toList(),
      ).roots;
    }
    final derivative = Polynomial(
      List.generate(degree, (index) => (index + 1) * at(index + 1)),
    );
    final bound =
        1 +
        coefficients
            .take(degree)
            .map((value) => (value / at(degree)).abs())
            .reduce(max);
    final boundaries = [
      -bound,
      ...derivative.roots.where((value) => value.abs() < bound),
      bound,
    ];
    double refine(double left, double right, int remaining) {
      final middle = (left + right) / 2;
      if (remaining == 0 || evaluate(middle) == 0) return middle;
      return evaluate(left).sign == evaluate(middle).sign
          ? refine(middle, right, remaining - 1)
          : refine(left, middle, remaining - 1);
    }

    bool isRoot(double point) {
      final magnitude = coefficients.reversed.fold(
        0.0,
        (total, coefficient) => total * point.abs() + coefficient.abs(),
      );
      return evaluate(point).abs() <= magnitude * 2e-15;
    }

    return Iterable.generate(boundaries.length - 1).expand<double>((index) {
      final left = boundaries[index], right = boundaries[index + 1];
      if (isRoot(left)) return [left];
      if (isRoot(right) || evaluate(left).sign == evaluate(right).sign) {
        return [];
      }
      if (left < 0 && right > 0 && at(0) == 0) return [0.0];
      return [refine(left, right, 80)];
    }).toList();
  }

  String solve(String comparison) {
    final solutions = roots;
    if (comparison == '=') {
      if (degree < 0) return r'x\in\mathbb{R}';
      if (degree == 2 &&
          (discriminant < 0 ||
              discriminant % 1 == 0 && sqrt(discriminant) % 1 != 0) &&
          discriminant.abs() < 1e9) {
        final center = -at(1) / (2 * at(2));
        final divisor = 2 * at(2).abs();
        final ratio = discriminant.abs() / (divisor * divisor);
        final offset = ratio % 1 == 0
            ? squareRoot(ratio.toInt())
            : '\\frac{${discriminant.abs() % 1 == 0 ? squareRoot(discriminant.abs().toInt()) : decimal(sqrt(discriminant.abs()))}}{${decimal(divisor)}}';
        return 'x=${center == 0 ? '' : fraction(center)}\\pm $offset${discriminant < 0 ? 'i' : ''}';
      }
      if (solutions.isEmpty) return r'\varnothing';
      return solutions.map((root) => 'x=${fraction(root)}').join(r',\quad ');
    }
    final inclusive = comparison == '≥' || comparison == '≤';
    bool matches(double value) => switch (comparison) {
      '>' => value > 0,
      '<' => value < 0,
      '≥' => value >= 0,
      _ => value <= 0,
    };
    if (solutions.isEmpty) {
      return matches(at(0)) ? r'x\in\mathbb{R}' : r'\varnothing';
    }
    final bounds = [double.negativeInfinity, ...solutions, double.infinity];
    final selected = List.generate(bounds.length - 1, (index) {
      final left = bounds[index], right = bounds[index + 1];
      return matches(
        evaluate(
          left.isInfinite
              ? right - 1
              : right.isInfinite
              ? left + 1
              : (left + right) / 2,
        ),
      );
    });
    final pieces = selected.indexed
        .expand<String>((item) {
          final index = item.$1,
              left = bounds[index],
              right = bounds[index + 1];
          if (!item.$2) {
            if (inclusive && index > 0 && !selected[index - 1]) {
              return ['\\{${fraction(left)}\\}'];
            }
            return [];
          }
          final lower = left.isInfinite
              ? r'(-\infty'
              : '${inclusive ? '[' : '('}${fraction(left)}';
          final upper = right.isInfinite
              ? r'\infty)'
              : '${fraction(right)}${inclusive ? ']' : ')'}';
          return ['$lower,$upper'];
        })
        .join(r'\cup ');
    return pieces.isEmpty ? r'\varnothing' : 'x\\in $pieces';
  }
}
