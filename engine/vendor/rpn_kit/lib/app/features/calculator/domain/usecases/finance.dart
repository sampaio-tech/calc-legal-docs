import 'dart:math';

import '../entities/calculator_key.dart';
import '../entities/compound_factor.dart';
import '../entities/registers.dart';
import 'calculator_number.dart';
import 'internal_rate.dart';

bool hasOppositeSigns(Iterable<double> amounts) =>
    amounts.any((amount) => amount > 0) && amounts.any((amount) => amount < 0);

double solveRate(double Function(double) equation) {
  const bounds = [
    -0.999999,
    -0.9,
    -0.5,
    -0.1,
    0.0,
    0.01,
    0.05,
    0.1,
    0.2,
    0.5,
    1.0,
    2.0,
    10.0,
    100.0,
    10000.0,
    1e9,
  ];
  return bounds.indexed
          .skip(1)
          .map((entry) => _bisect(equation, bounds[entry.$1 - 1], entry.$2))
          .where((rate) => rate.isFinite)
          .firstOrNull ??
      double.nan;
}

double _bisect(double Function(double) equation, double lower, double upper) {
  final left = equation(lower), right = equation(upper);
  if (right == 0) return upper * 100;
  if (left.sign * right.sign != -1) return double.nan;
  if (upper - lower < 1e-13) return (lower + upper) * 50;
  final middle = (lower + upper) / 2;
  if (middle == lower || middle == upper) return middle * 100;
  final value = equation(middle);
  if (value == 0) return middle * 100;
  return value.sign == left.sign
      ? _bisect(equation, middle, upper)
      : _bisect(equation, lower, middle);
}

class FinancialRegisters extends Registers {
  double read(CalculatorKey key) => switch (key) {
    CalculatorKey.periods => periods,
    CalculatorKey.interest => interest,
    CalculatorKey.present => present,
    CalculatorKey.payment => payment,
    CalculatorKey.future => future,
    _ => double.nan,
  };
  void store(CalculatorKey key, double value) {
    switch (key) {
      case CalculatorKey.periods:
        periods = value;
      case CalculatorKey.interest:
        interest = value;
      case CalculatorKey.present:
        present = value;
      case CalculatorKey.payment:
        payment = value;
      case CalculatorKey.future:
        future = value;
      default:
        return;
    }
  }

  double get _opening =>
      beginning ? CalculatorNumber.add(present, payment) : present;
  double get _closing =>
      beginning ? future : CalculatorNumber.add(future, payment);

  double _endpointInterest() {
    final opening = _opening, closing = _closing;
    if (opening * closing >= 0) return double.nan;
    final change = -CalculatorNumber.add(opening, closing) / opening;
    final interest = switch (periods) {
      1 => change,
      _ when change.abs() < 0.5 => CompoundFactor.change(change, 1 / periods),
      _ => pow(-closing / opening, 1 / periods).toDouble() - 1,
    };
    return CalculatorNumber.normalize(interest * 100);
  }

  double _periodCount() {
    if (rate == 0) return -(present + future) / payment;
    final adjustedPayment = CalculatorNumber.multiply(
      payment,
      beginning ? 1 + rate : 1,
    );
    final denominator =
        adjustedPayment + CalculatorNumber.multiply(present, rate);
    final change = -rate * CalculatorNumber.add(present, future) / denominator;
    final logarithm = change.abs() < 0.5
        ? CompoundFactor.logarithm(change)
        : log(
            (adjustedPayment - CalculatorNumber.multiply(future, rate)) /
                denominator,
          );
    return logarithm / CompoundFactor.logarithm(rate);
  }

  double solve(CalculatorKey key) {
    if (key == CalculatorKey.interest) {
      if (periods <= 0 ||
          periods >= 1e10 ||
          !hasOppositeSigns([present, payment, future])) {
        return double.nan;
      }
      if (periods == 1 || payment == 0 && (periods % 1 == 0 || compoundStub)) {
        return _endpointInterest();
      }
      if (periods >= 2 && _opening.sign == _closing.sign && _opening != 0) {
        return double.nan;
      }
      final estimate = solveRate(balance);
      if (estimate.isFinite || periods % 1 != 0) {
        return estimate;
      }
      return const InternalRate()([
        CashFlow(_closing, 1),
        CashFlow(payment, periods.toInt() - 1),
        CashFlow(_opening, 1),
      ]);
    }
    if (rate <= -1) return double.nan;
    if (key == CalculatorKey.periods) {
      final count = _periodCount();
      if (!count.isFinite || count < 0) return double.nan;
      final whole = count.floorToDouble();
      return count - whole < 0.005 - 1e-10 ? whole : whole + 1;
    }
    if (periods < 0 || periods == 0 && key == CalculatorKey.payment) {
      return double.nan;
    }
    final initialFactor = stubFactor(rate);
    final initial = present * initialFactor;
    final adjustedPayment = CalculatorNumber.multiply(
      payment,
      beginning ? 1 + rate : 1,
    );
    if (rate < 0) {
      return switch (key) {
        CalculatorKey.present => _presentAtNegativeRate(
          initialFactor,
          adjustedPayment,
        ),
        CalculatorKey.payment =>
          -(initial * growth(rate) + future) / accumulatedPayments(rate),
        CalculatorKey.future =>
          -(initial * growth(rate) + payment * accumulatedPayments(rate)),
        _ => double.nan,
      };
    }
    final factor = discount(rate);
    final payments = annuity(rate);
    return switch (key) {
      CalculatorKey.present =>
        (-payment * payments - future * factor) / initialFactor,
      CalculatorKey.payment => -(initial + future * factor) / payments,
      CalculatorKey.future => _futureAtNonnegativeRate(
        initial,
        adjustedPayment,
      ),
      _ => double.nan,
    };
  }

  double _presentAtNegativeRate(double initialFactor, double adjustedPayment) {
    final change = CalculatorNumber.multiply(future, rate) - adjustedPayment;
    if (change == 0) return -future / initialFactor;
    final series =
        -CompoundFactor.change(rate, -periods.truncateToDouble()) / rate;
    return (change * series - future) / initialFactor;
  }

  double _futureAtNonnegativeRate(double initial, double adjustedPayment) {
    final change = CalculatorNumber.multiply(initial, rate) + adjustedPayment;
    if (change == 0) return -initial;
    final count = periods.truncateToDouble();
    final series = rate == 0
        ? count
        : CompoundFactor.change(rate, count) / rate;
    return -(initial + change * series);
  }

  (double, double)? amortize(double count, int precision) {
    if (count < 1 || count > 9999 || count % 1 != 0) {
      return null;
    }
    double rounded(double value) =>
        double.parse(CalculatorNumber.fixed(value, precision));
    final installment = rounded(payment);
    final (balance, totalInterest) = Iterable<int>.generate(count.toInt()).fold(
      (rounded(present), 0.0),
      (totals, index) {
        final (balance, interest) = totals;
        final charge = beginning && periods + index == 0
            ? 0.0
            : rounded((balance * rate).abs()) * payment.sign;
        return (rounded(balance + installment - charge), interest + charge);
      },
    );
    final principal = rounded(installment * count - totalInterest);
    if ([
      balance,
      totalInterest,
      principal,
    ].any((number) => !number.isFinite || CalculatorNumber.overflows(number))) {
      return null;
    }
    present = rounded(balance);
    periods += count;
    return (rounded(totalInterest), principal);
  }

  (double, double)? depreciation(CalculatorKey method, double year) {
    if (year % 1 != 0 || year < 1 || periods <= 0 || periods > 1e10) {
      return null;
    }
    final basis = present - future;
    final whole = periods.truncateToDouble();
    final sum = (whole + 1) * (whole + 2 * (periods - whole)) / 2;
    final elapsed = year - 1;
    final (expense, remaining) = switch (method) {
      CalculatorKey.share => (basis / periods, basis * (1 - year / periods)),
      CalculatorKey.change => (
        basis * (periods - elapsed) / sum,
        basis * (1 - year * (2 * periods - elapsed) / (2 * sum)),
      ),
      CalculatorKey.percent => (
        present * pow(1 - rate / periods, elapsed) * rate / periods,
        present * pow(1 - rate / periods, year) - future,
      ),
      _ => (double.nan, double.nan),
    };
    if (!expense.isFinite || !remaining.isFinite) return null;
    return (expense, remaining);
  }
}
