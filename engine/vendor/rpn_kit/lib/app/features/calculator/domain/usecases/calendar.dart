import 'dart:math';

import '../entities/compound_factor.dart';

class FinancialCalendar {
  bool dayFirst = false;
  static final _firstDate = DateTime.utc(1582, 10, 15);
  static final _lastDate = DateTime.utc(4046, 11, 25);
  bool supports(DateTime date) =>
      !date.isBefore(_firstDate) && !date.isAfter(_lastDate);

  DateTime? decode(double number) {
    if (number <= 0 || number >= 32) return null;
    final digits = (number * 1000000).round();
    if (digits / 1000000 != double.parse(number.toStringAsPrecision(10))) {
      return null;
    }
    final first = digits ~/ 1000000;
    final second = digits ~/ 10000 % 100;
    final year = digits % 10000;
    final (day, month) = dayFirst ? (first, second) : (second, first);
    if (year < 1582 || year > 4046) return null;
    final date = DateTime.utc(year, month, day);
    if (!supports(date) || date.day != day || date.month != month) return null;
    return date;
  }

  double encode(DateTime date) {
    final (first, second) = dayFirst
        ? (date.day, date.month)
        : (date.month, date.day);
    return (first * 1000000 + second * 10000 + date.year) / 1000000;
  }

  int commercialDays(DateTime start, DateTime end) {
    final first = min(start.day, 30);
    final last = first == 30 ? min(end.day, 30) : end.day;
    return (end.year - start.year) * 360 +
        (end.month - start.month) * 30 +
        last -
        first;
  }

  BondSchedule? schedule(DateTime purchase, DateTime maturity) {
    if (!purchase.isBefore(maturity)) return null;
    DateTime? couponDate(int offset) {
      final date = DateTime.utc(
        maturity.year,
        maturity.month - 6 * offset,
        maturity.day,
      );
      return date.day == maturity.day ? date : null;
    }

    if (couponDate(1) == null) return null;
    final months =
        (maturity.year - purchase.year) * 12 + maturity.month - purchase.month;
    final offset = months ~/ 6;
    final candidate = couponDate(offset);
    if (candidate == null) return null;
    final count = candidate.isAfter(purchase) ? offset + 1 : offset;
    if (count > 999 || count == 999 && candidate == purchase) return null;
    if (candidate == purchase) {
      if (couponDate(offset + 1) == null) return null;
      return BondSchedule(count, 1);
    }
    final previous = couponDate(count);
    final next = couponDate(count - 1);
    if (previous == null || next == null) return null;
    final fraction =
        next.difference(purchase).inDays / next.difference(previous).inDays;
    return BondSchedule(count, fraction);
  }
}

final class BondSchedule {
  const BondSchedule(this.count, this.fraction);
  final int count;
  final double fraction;

  double get remainingPeriods => count - 1 + fraction;
  double get periodRegister => fraction == 1 ? 0 : fraction;

  double accruedInterest(double coupon) => coupon / 2 * (1 - fraction);

  double finalCouponYield(double coupon, double price) {
    final grossPrice = price + accruedInterest(coupon);
    final difference = 100 - price + coupon / 2 * fraction;
    return max(-200.0, 200 * difference / grossPrice / fraction);
  }

  (double, double) price(double coupon, double yieldRate) {
    final accrued = accruedInterest(coupon);
    final rate = yieldRate / 200;
    if (count == 1) {
      return ((100 + coupon / 2) / (1 + rate * fraction) - accrued, accrued);
    }
    final payments = count - 1;
    final discount = pow(1 + rate, -payments).toDouble();
    final annuity = rate == 0
        ? payments.toDouble()
        : -CompoundFactor.change(rate, -payments.toDouble()) / rate;
    final value = coupon == 0
        ? 100 * discount
        : 100 * discount + coupon / 2 * annuity;
    return ((value + coupon / 2) / pow(1 + rate, fraction) - accrued, accrued);
  }
}
