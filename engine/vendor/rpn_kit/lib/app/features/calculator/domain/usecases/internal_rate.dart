import 'dart:math';

import '../entities/compound_factor.dart';
import '../entities/registers.dart';
import 'calculator_number.dart';

typedef _Term = ({int power, double coefficient});

class InternalRate {
  const InternalRate();
  int? automaticError(List<CashFlow> flows) {
    final amounts = flows
        .where((flow) => flow.amount != 0)
        .map(
          (flow) => CalculatorNumber.multiply(
            flow.amount,
            flow.repetitions.toDouble(),
          ),
        )
        .toList(growable: false);
    if (amounts.isEmpty) return 7;
    final direction = amounts.first.sign;

    double balance(double total, double amount) =>
        CalculatorNumber.add(total, amount);
    final total = amounts.fold(0.0, balance);
    if (total == 0) {
      final firstChange = amounts.skipWhile(
        (amount) => amount.sign == direction,
      );
      return firstChange.any((amount) => amount.sign == direction) ? 3 : null;
    }
    int crossings(Iterable<double> ordered) {
      return ordered.fold((sum: 0.0, sign: 0.0, changes: 0), (state, amount) {
        final sum = balance(state.sum, amount);
        if (sum == 0) {
          return (sum: sum, sign: state.sign, changes: state.changes);
        }
        final changed = state.sign * sum.sign < 0;
        return (
          sum: sum,
          sign: sum.sign,
          changes: state.changes + (changed ? 1 : 0),
        );
      }).changes;
    }

    final positive = crossings(amounts.reversed);
    if (positive == 1) return null;
    if (positive > 1) return 3;
    return switch (crossings(amounts)) {
      0 => 7,
      1 => null,
      _ => 3,
    };
  }

  double call(
    List<CashFlow> latestFirst, {
    double? guess,
    bool preferPositive = false,
  }) {
    final flows = latestFirst
        .skipWhile((flow) => flow.amount == 0)
        .toList()
        .reversed
        .skipWhile((flow) => flow.amount == 0)
        .toList();
    if (flows.length < 2) return double.nan;
    if (flows.length == 2 && flows.every((flow) => flow.repetitions == 1)) {
      final initial = flows.first.amount;
      final finalPayment = flows.last.amount;
      if (initial.sign == finalPayment.sign) return double.nan;
      return -100 * CalculatorNumber.add(initial, finalPayment) / initial;
    }
    final net = flows.fold(
      0.0,
      (total, flow) => CalculatorNumber.add(
        total,
        CalculatorNumber.multiply(flow.amount, flow.repetitions.toDouble()),
      ),
    );
    final rates = <double>[
      if (net == 0) 0,
      ..._factors(flows).map((factor) => (1 / factor - 1) * 100),
      ..._factors(flows.reversed.toList()).map((factor) => (factor - 1) * 100),
    ].where((rate) => rate.isFinite && rate > -100);
    if (preferPositive) {
      final positive = rates.where((rate) => rate > 0).firstOrNull;
      if (positive != null) return positive;
    }
    final target = guess ?? 0;
    return rates.fold<double?>(
          null,
          (best, rate) =>
              best == null || (rate - target).abs() < (best - target).abs()
              ? rate
              : best,
        ) ??
        double.nan;
  }

  Iterable<double> _factors(List<CashFlow> flows) {
    Iterable<_Term> changes(int index, int power, double previous) sync* {
      if (index == flows.length) {
        yield (power: power, coefficient: -previous);
        return;
      }
      final flow = flows[index];
      if (flow.amount != previous) {
        yield (power: power, coefficient: flow.amount - previous);
      }
      yield* changes(index + 1, power + flow.repetitions, flow.amount);
    }

    double residual(double factor) {
      final result = flows.reversed.fold((value: 0.0, scale: 0.0), (sum, flow) {
        final discount = pow(factor, flow.repetitions).toDouble();
        final amount =
            flow.amount * CompoundFactor.series(factor, flow.repetitions);
        return (
          value: sum.value * discount + amount,
          scale: sum.scale * discount + amount.abs(),
        );
      });
      return result.value.abs() <= result.scale * 1e-14 ? 0 : result.value;
    }

    return _Polynomial(
      changes(0, 0, 0).toList(growable: false),
    ).interiorRoots(residual);
  }
}

class _Polynomial {
  const _Polynomial(this.terms);
  final List<_Term> terms;
  double _value(double factor) {
    final result = terms.fold((value: 0.0, scale: 0.0), (sum, term) {
      final value = term.coefficient * pow(factor, term.power);
      return (value: sum.value + value, scale: sum.scale + value.abs());
    });
    return result.value.abs() <= result.scale * 1e-14 ? 0 : result.value;
  }

  List<double> interiorRoots([double Function(double)? evaluate]) {
    if (terms.length < 2) return const [];
    final firstPower = terms[1].power;
    final derivative = terms
        .skip(1)
        .map(
          (term) => (
            power: term.power - firstPower,
            coefficient: term.coefficient * term.power,
          ),
        )
        .toList(growable: false);
    final boundaries = [0.0, ..._Polynomial(derivative).interiorRoots(), 1.0];
    final equation = evaluate ?? _value;
    final values = boundaries.map(equation).toList(growable: false);
    double? crossing(int index) {
      final left = values[index];
      final right = values[index + 1];
      if (left == 0) return boundaries[index];
      if (right == 0 || left.sign == right.sign) return null;
      return _bisect(
        equation,
        boundaries[index],
        boundaries[index + 1],
        left.sign,
        400,
      );
    }

    return Iterable.generate(boundaries.length - 1, crossing).nonNulls
        .where((factor) => factor > 0 && factor < 1)
        .toList(growable: false);
  }

  double _bisect(
    double Function(double) equation,
    double lower,
    double upper,
    double sign,
    int remaining,
  ) {
    final middle = (lower + upper) / 2;
    if (middle == lower || middle == upper) return middle;
    if (remaining == 0) return double.nan;
    final value = equation(middle);
    if (value == 0) return middle;
    return value.sign == sign
        ? _bisect(equation, middle, upper, sign, remaining - 1)
        : _bisect(equation, lower, middle, sign, remaining - 1);
  }
}
