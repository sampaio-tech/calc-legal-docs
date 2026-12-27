import 'dart:math';

import 'worksheet.dart';

typedef CashTerm = ({int period, double amount});

final class CashYield {
  const CashYield(this.groups);
  final List<({int frequency, double amount})> groups;

  double closest() {
    final first = groups.indexWhere((group) => group.amount != 0);
    final last = groups.lastIndexWhere((group) => group.amount != 0);
    if (first > 0 || last >= 0 && last < groups.length - 1) {
      return CashYield(groups.sublist(first, last + 1)).closest();
    }
    final total = groups.fold(
      0.0,
      (balance, group) => balance + group.frequency * group.amount,
    );
    if (total == 0) return 0;
    final periods = groups.fold(<int>[
      0,
    ], (starts, group) => starts..add(starts.last + group.frequency));
    final compressed = groups.any((group) => group.frequency > 1);
    final terms = Iterable.generate(periods.length, (index) {
      final amount = index < groups.length ? groups[index].amount : 0.0;
      final prior = index > 0 && compressed ? groups[index - 1].amount : 0.0;
      return (period: periods[index], amount: amount - prior);
    }).where((term) => term.amount != 0).toList();
    final rates = _roots(
      terms,
      grouped: compressed,
    ).map((root) => _exponentialChange(-root));
    if (rates.isEmpty) throw const BusinessError(7);
    return checked(
      100 *
          rates.reduce(
            (first, second) => first.abs() < second.abs() ? first : second,
          ),
    );
  }

  double _exponentialChange(double exponent) {
    if (exponent.abs() > 0.0001) return exp(exponent) - 1;
    return exponent *
        (1 + exponent * (0.5 + exponent * (1 / 6 + exponent / 24)));
  }

  double _groupedResidual(double argument) {
    final exponent = -argument.abs();
    final ordered = argument > 0 ? groups : groups.reversed;
    final result = ordered.fold((value: 0.0, magnitude: 0.0), (sum, group) {
      final power = exponent * group.frequency;
      final discount = exp(power);
      final series = exponent == 0
          ? group.frequency.toDouble()
          : _exponentialChange(power) / _exponentialChange(exponent);
      final amount = group.amount * series;
      return (
        value: sum.value * discount + amount,
        magnitude: sum.magnitude * discount + amount.abs(),
      );
    });
    return result.value / result.magnitude;
  }

  List<double> _roots(List<CashTerm> terms, {bool grouped = false}) {
    if (terms.length < 2) return const [];
    final start = terms.first.period;
    final derivative = terms
        .skip(1)
        .map(
          (term) => (
            period: term.period - start,
            amount: term.amount * (term.period - start),
          ),
        )
        .toList();
    final boundaries = [-232.0, ..._roots(derivative), if (grouped) 0.0, 462.0]
      ..sort();
    double residual(double argument) {
      if (grouped) return _groupedResidual(argument);
      final pivot = argument > 0 ? terms.last.period : start;
      final sums = terms.fold((value: 0.0, magnitude: 0.0), (sum, term) {
        final part = term.amount * exp((term.period - pivot) * argument);
        return (value: sum.value + part, magnitude: sum.magnitude + part.abs());
      });
      return sums.value / sums.magnitude;
    }

    double bisect(double lower, double upper, double sign, int remaining) {
      final middle = (lower + upper) / 2;
      final value = residual(middle);
      if (value == 0 || remaining == 0 || middle == lower || middle == upper) {
        return middle;
      }
      return value.sign == sign
          ? bisect(middle, upper, sign, remaining - 1)
          : bisect(lower, middle, sign, remaining - 1);
    }

    final errors = boundaries.map(residual).toList();
    return Iterable.generate(boundaries.length - 1).expand<double>((index) {
      final lower = boundaries[index], upper = boundaries[index + 1];
      final left = errors[index], right = errors[index + 1];
      if (left.abs() < 1e-14) return [lower];
      if (right.abs() < 1e-14 || left.sign == right.sign) return const [];
      return [bisect(lower, upper, left.sign, 80)];
    }).toList();
  }
}
