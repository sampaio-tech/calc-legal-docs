import 'algebra.dart';
import 'evaluator.dart';
import 'expression.dart';

final class PlotCurve {
  PlotCurve(this.source, this.evaluator)
    : formula = ExpressionReader(source).read().residual {
    if (formula.expensive || source.length > 140) throw MathFailure.limit;
  }
  final String source;
  final Evaluator evaluator;
  final Formula formula;
  double? value(double point) {
    try {
      return evaluator.evaluate(formula, point).number;
    } on MathFailure {
      return null;
    }
  }

  double? derivative(double point) {
    if (value(point) == null) return null;
    try {
      return finite(
        slope(
          (input) => evaluator.evaluate(formula, input).number,
          point,
          periodic: formula.usesTrigonometry,
        ),
      );
    } on MathFailure {
      return null;
    }
  }

  List<double> get roots {
    try {
      return Polynomial.parse(formula, evaluator).roots;
    } on MathFailure {
      return [];
    }
  }

  List<double> intersections(PlotCurve other) {
    try {
      return Polynomial.parse(
        Formula('-', [formula, other.formula]),
        evaluator,
      ).roots;
    } on MathFailure {
      return [];
    }
  }
}

final class PlotSamples {
  PlotSamples(this.curves, this.extent);
  final List<PlotCurve> curves;
  final double extent;
  static const tableIntervals = 20;
  static const samplesPerInterval = 20;
  static const _radius = tableIntervals * samplesPerInterval ~/ 2;

  double _argument(int index) => (index - _radius) * extent / _radius;

  ({double argument, Iterable<double?> values}) tableRow(int index) {
    final argument = _argument(index * samplesPerInterval);
    return (
      argument: argument,
      values: curves.map((curve) => curve.value(argument)),
    );
  }

  late final arguments = List.generate(2 * _radius + 1, _argument);
  late final data = curves
      .map((curve) => arguments.map(curve.value).toList())
      .toList();
  late final zeros = curves.indexed.map((entry) {
    final known = entry.$2.roots;
    return known.isNotEmpty
        ? known
        : _crossings(data[entry.$1], entry.$2.value);
  }).toList();
  late final intersections = _intersections();

  List<double> _intersections() {
    if (curves.length != 2) return [];
    final known = curves.first.intersections(curves.last);
    if (known.isNotEmpty) return known;
    double? difference(double? left, double? right) =>
        left == null || right == null ? null : left - right;
    return _crossings(
      List.generate(
        arguments.length,
        (index) => difference(data.first[index], data.last[index]),
      ),
      (point) =>
          difference(curves.first.value(point), curves.last.value(point)),
    );
  }

  List<double> _crossings(
    List<double?> values,
    double? Function(double) value,
  ) {
    double? refine(double left, double right, double sign, int depth) {
      final middle = (left + right) / 2;
      final result = value(middle);
      if (result == null) return null;
      if (result.abs() < 1e-11) return middle;
      if (depth == 0) return null;
      return result.sign == sign
          ? refine(middle, right, sign, depth - 1)
          : refine(left, middle, sign, depth - 1);
    }

    double? crossing(int index) {
      final left = values[index], right = values[index + 1];
      if (left == null ||
          right == null ||
          left.sign == right.sign ||
          right == 0) {
        return null;
      }
      if (left == 0) return arguments[index];
      return refine(arguments[index], arguments[index + 1], left.sign, 48);
    }

    return Iterable.generate(
      values.length - 1,
      crossing,
    ).whereType<double>().take(12).toList();
  }

  late final turningPoints = data.map((values) {
    double? turningPoint(int index) {
      final left = values[index],
          center = values[index + 1],
          right = values[index + 2];
      if (left == null ||
          center == null ||
          right == null ||
          (center - left) * (right - center) >= 0) {
        return null;
      }
      final offset = (left - right) / (2 * (left - 2 * center + right));
      return arguments[index + 1] + offset * extent / _radius;
    }

    return Iterable.generate(
      values.length - 2,
      turningPoint,
    ).whereType<double>().take(12).toList();
  }).toList();
}
