import 'dart:math';

import 'cash_yield.dart';
import 'worksheet.dart';

double solveYield(double Function(double) residual) {
  final samples = Iterable.generate(
    321,
    (index) => exp((index - 160) / 16) - 1,
  );
  ({double rate, double error})? prior;
  final ranges = <({double left, double right})>[];
  void sample(double rate) {
    final error = residual(rate);
    final previous = prior;
    if (error == 0) ranges.add((left: rate, right: rate));
    if (previous != null && previous.error.sign * error.sign < 0) {
      ranges.add((left: previous.rate, right: rate));
    }
    prior = error.isNaN ? null : (rate: rate, error: error);
  }

  samples.forEach(sample);
  if (ranges.isEmpty) throw const BusinessError(5);
  double refine(double left, double right, int remaining) {
    final midpoint = (left + right) / 2;
    final value = residual(midpoint);
    if (value == 0 || remaining == 0 || midpoint == left || midpoint == right) {
      return midpoint;
    }
    return value.sign == residual(left).sign
        ? refine(midpoint, right, remaining - 1)
        : refine(left, midpoint, remaining - 1);
  }

  return ranges
      .map((range) => refine(range.left, range.right, 90))
      .reduce((first, second) => first.abs() < second.abs() ? first : second);
}

double _logGrowth(double rate) {
  final base = 1 + rate;
  return base == 1 ? rate : log(base) * (rate / (base - 1));
}

double growthChange(double rate, double periods) {
  if (rate <= -1) return pow(1 + rate, periods).toDouble() - 1;
  final exponent = periods * _logGrowth(rate);
  if (exponent.abs() > .01) return exp(exponent) - 1;
  final growth = exp(exponent);
  return growth == 1 ? exponent : (growth - 1) * (exponent / log(growth));
}

double annuityDiscount(double rate, double count) =>
    rate == 0 ? count : -growthChange(rate, -count) / rate;

class TimeValue {
  const TimeValue(this.book);
  final Workbook book;
  List<double> get variables => book[Worksheet.tvm];
  double get payments => book[Worksheet.periods][0];
  double get compounds => book[Worksheet.periods][1];
  double get rate {
    final base = 1 + variables[1] / 100 / compounds;
    if (base <= 0) throw const BusinessError(5);
    return compounds == payments
        ? variables[1] / (100 * payments)
        : growthChange(variables[1] / 100 / compounds, compounds / payments);
  }

  double solve(int target) {
    final count = variables[0],
        present = variables[2],
        payment = variables[3],
        future = variables[4];
    double factor(double interest) => book.beginning ? 1 + interest : 1;
    double annuity(double interest) => interest == 0
        ? count
        : factor(interest) * growthChange(interest, count) / interest;
    if (target == 1) {
      final amounts = [present, count * payment, future];
      if (!amounts.any((amount) => amount > 0) ||
          !amounts.any((amount) => amount < 0)) {
        throw const BusinessError(5);
      }
      if (count == 0) throw const BusinessError(5);
      final opening = book.beginning ? present + payment : present;
      final closing = book.beginning ? future : future + payment;
      if (payment == 0 || count == 1) {
        if (opening * closing >= 0) throw const BusinessError(5);
        final change = -(opening + closing) / opening;
        final power = payments / (count * compounds);
        final result = switch (power) {
          1 => change,
          _ when change.abs() < 0.5 => growthChange(change, power),
          _ => pow(-closing / opening, power).toDouble() - 1,
        };
        if (!result.isFinite || result <= -1) throw const BusinessError(5);
        return checked(100 * compounds * result);
      }
      double residual(double interest) {
        if (interest * count > 0) {
          return present +
              payment * factor(interest) * annuityDiscount(interest, count) +
              future * exp(-count * _logGrowth(interest));
        }
        return present * exp(count * _logGrowth(interest)) +
            payment * annuity(interest) +
            future;
      }

      final periodic = _periodicRate(
        residual,
        count,
        opening,
        payment,
        closing,
      );
      return checked(
        100 * compounds * growthChange(periodic, payments / compounds),
      );
    }
    final interest = rate;
    final exponent = count * _logGrowth(interest);
    final discount = exp(-exponent);
    final discountedPayments =
        factor(interest) * annuityDiscount(interest, count);
    final result = switch (target) {
      0 when interest == 0 => -(present + future) / payment,
      0 => _periodCount(present, future, payment, interest),
      2 when interest < 0 => _discountedBalance(
        future,
        payment,
        interest,
        count,
      ),
      2 => -(future * discount + payment * discountedPayments),
      3 when exponent >= 0 =>
        -(future * discount + present) / discountedPayments,
      3 => -(future + present * exp(exponent)) / annuity(interest),
      4 when interest > 0 => _accumulatedBalance(
        present,
        payment,
        interest,
        count,
      ),
      _ => -present * exp(exponent) - payment * annuity(interest),
    };
    if (!result.isFinite) throw const BusinessError(5);
    return checked(result);
  }

  double _periodicRate(
    double Function(double) residual,
    double count,
    double opening,
    double payment,
    double closing,
  ) {
    try {
      return solveYield(residual);
    } on BusinessError {
      if (count < 2 || count % 1 != 0 || count >= 9007199254740992) rethrow;
    }
    try {
      return CashYield([
            (frequency: 1, amount: opening),
            (frequency: count.toInt() - 1, amount: payment),
            (frequency: 1, amount: closing),
          ]).closest() /
          100;
    } on BusinessError {
      throw const BusinessError(5);
    }
  }

  double _periodCount(
    double present,
    double future,
    double payment,
    double interest,
  ) {
    final denominator = _netChange(present, payment, interest);
    final change = -(present + future) * interest / denominator;
    final logarithm = change.abs() < 0.5
        ? _logGrowth(change)
        : log(_netChange(-future, payment, interest) / denominator);
    return logarithm / _logGrowth(interest);
  }

  double _netChange(double balance, double payment, double interest) {
    final charge = balance * interest;
    final adjusted = book.beginning ? payment * (1 + interest) : payment;
    if (charge.sign == adjusted.sign || charge == 0 || adjusted == 0) {
      return charge + adjusted;
    }
    if (compounds == payments) {
      return _nominalChange(balance, payment);
    }
    final difference = charge + adjusted;
    final roundingLimit = 4e-16 * max(charge.abs(), adjusted.abs());
    return difference.abs() <= roundingLimit ? 0 : difference;
  }

  double _nominalChange(double balance, double payment) {
    final amounts = [balance, payment, variables[1], payments];
    final components = amounts.map((amount) {
      final parts = amount.toStringAsExponential().split('e');
      final digits = parts.first.split('.');
      final places =
          (digits.length == 1 ? 0 : digits.last.length) - int.parse(parts.last);
      return (coefficient: BigInt.parse(digits.join()), places: places);
    }).toList();
    final precision = components.map((amount) => amount.places).fold(0, max);
    final scale = BigInt.from(10).pow(precision);
    final [principal, installment, nominal, frequency] = components
        .map(
          (amount) =>
              amount.coefficient *
              BigInt.from(10).pow(precision - amount.places),
        )
        .toList();
    final divisor = BigInt.from(100) * frequency;
    final opening = book.beginning ? principal + installment : principal;
    return (opening * nominal + installment * divisor) / (scale * divisor);
  }

  double _discountedBalance(
    double future,
    double payment,
    double interest,
    double count,
  ) {
    final change = _netChange(future, -payment, interest);
    if (change == 0) return -future;
    return change * annuityDiscount(interest, count) - future;
  }

  double _accumulatedBalance(
    double present,
    double payment,
    double interest,
    double count,
  ) {
    final change = _netChange(present, payment, interest);
    if (change == 0) return -present;
    return -(present + change * (growthChange(interest, count) / interest));
  }

  void amortize() {
    final values = book[Worksheet.amortization];
    final first = values[0].round(), last = values[1].round();
    if (last < first) throw const BusinessError(2);
    final rounded = book.roundDisplayed;
    final payment = rounded(variables[3]), interest = rate;
    final totals = Iterable.generate(last, (index) => index + 1).fold(
      (balance: rounded(variables[2]), principal: 0.0, interest: 0.0),
      (summary, period) {
        final charge = period == 1 && book.beginning
            ? 0.0
            : rounded(-summary.balance * interest);
        final principal = payment - charge;
        return (
          balance: checked(rounded(summary.balance + principal)),
          principal: summary.principal + (period >= first ? principal : 0),
          interest: summary.interest + (period >= first ? charge : 0),
        );
      },
    );
    values.setAll(2, [totals.balance, totals.principal, totals.interest]);
  }

  double discounted(double interest) {
    if (interest <= -1) throw const BusinessError(5);
    final flows = book[Worksheet.cash];
    final indices = Iterable.generate(
      book.cashCount,
      (offset) => book.cashCount - offset,
    );
    if (interest < 0) {
      final firstPayment = indices.fold<double>(0, (balance, index) {
        final payment = flows[2 * index - 1];
        final repetitions = flows[2 * index];
        if (repetitions == 1) return payment + balance / (1 + interest);
        final difference = payment - (balance - payment) * interest;
        if (difference == 0) return balance;
        return balance + difference * annuityDiscount(interest, repetitions);
      });
      return flows.first + firstPayment / (1 + interest);
    }
    return flows.first +
        indices.fold<double>(0, (total, index) {
          final repetitions = flows[2 * index];
          final discount = exp(-repetitions * _logGrowth(interest));
          final factor = annuityDiscount(interest, repetitions);
          return total * discount + flows[2 * index - 1] * factor;
        });
  }

  double internalRate() {
    final flows = book[Worksheet.cash];
    final amounts = [
      flows.first,
      ...Iterable.generate(book.cashCount, (index) => flows[2 * index + 1]),
    ];
    if (!amounts.any((value) => value < 0) ||
        !amounts.any((value) => value > 0)) {
      throw const BusinessError(5);
    }
    return CashYield(
      amounts.indexed
          .map(
            (item) => (
              amount: item.$2,
              frequency: item.$1 == 0 ? 1 : flows[item.$1 * 2].toInt(),
            ),
          )
          .toList(),
    ).closest();
  }
}
