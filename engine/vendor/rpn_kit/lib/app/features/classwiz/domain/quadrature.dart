import 'dart:math';

import 'expression.dart';

final class Quadrature {
  const Quadrature(this.function);
  final double Function(double) function;

  static const _weights = [
    (.9914553711208126, .022935322010529225, 0.0),
    (.9491079123427585, .06309209262997855, .1294849661688697),
    (.8648644233597691, .10479001032225018, 0.0),
    (.7415311855993945, .14065325971552592, .27970539148927667),
    (.5860872354676911, .1690047266392679, 0.0),
    (.4058451513773972, .1903505780647854, .38183005050511894),
    (.20778495500789847, .20443294007529889, 0.0),
  ];

  double integrate(double start, double end) {
    if (start == end) return 0;
    return _refine(start, end, 0, 1023).value;
  }

  ({double value, int remaining}) _refine(
    double start,
    double end,
    int depth,
    int remaining,
  ) {
    if (remaining <= 0 || depth > 80) throw MathFailure.limit;
    final middle = (start + end) / 2;
    final radius = (end - start) / 2;
    if (middle == start || middle == end) throw MathFailure.limit;
    final center = function(middle);
    final estimates = _weights.fold(
      (gauss: center * .4179591836734694, kronrod: center * .20948214108472782),
      (sum, weights) {
        final (node, kronrod, gauss) = weights;
        final offset = radius * node;
        final pair = function(middle - offset) + function(middle + offset);
        return (
          gauss: sum.gauss + gauss * pair,
          kronrod: sum.kronrod + kronrod * pair,
        );
      },
    );
    final value = finite(radius * estimates.kronrod);
    final difference = (value - radius * estimates.gauss).abs();
    if (difference <= max(1e-13, 1e-11 * value.abs())) {
      return (value: value, remaining: remaining - 1);
    }
    final left = _refine(start, middle, depth + 1, remaining - 1);
    final right = _refine(middle, end, depth + 1, left.remaining);
    return (value: left.value + right.value, remaining: right.remaining);
  }
}
