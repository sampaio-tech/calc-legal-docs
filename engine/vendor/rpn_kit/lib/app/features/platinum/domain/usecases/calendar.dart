import 'dart:math';

import '../entities/compound_factor.dart';

typedef BondQuote = ({
  double price,
  double accrued,
  double fraction,
  double redemption,
});

class FinancialCalendar {
  bool dayFirst = false;
  static final _firstDate = DateTime.utc(1582, 10, 15);
  static final _lastDate = DateTime.utc(4046, 11, 25);
  bool supports(DateTime date) =>
      !date.isBefore(_firstDate) && !date.isAfter(_lastDate);

  bool validBond(DateTime purchase, DateTime maturity) {
    if (!purchase.isBefore(maturity)) return false;
    final cutoff = DateTime.utc(
      purchase.year + 500,
      purchase.month,
      purchase.day,
    );
    return !maturity.isAfter(cutoff) &&
        DateTime.utc(maturity.year, maturity.month - 6, maturity.day).day ==
            maturity.day;
  }

  DateTime? decode(double number) {
    if (number <= 0 || number >= 32) return null;
    final digits = (number * 1000000).round();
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
    return first + second / 100 + date.year / 1000000;
  }

  int commercialDays(DateTime start, DateTime end) {
    final first = min(start.day, 30);
    final last = first == 30 ? min(end.day, 30) : end.day;
    return (end.year - start.year) * 360 +
        (end.month - start.month) * 30 +
        last -
        first;
  }

  BondQuote? bond(
    DateTime purchase,
    DateTime maturity,
    double coupon,
    double yieldRate,
  ) {
    if (!validBond(purchase, maturity) || yieldRate <= -200 || coupon < 0) {
      return null;
    }
    DateTime couponDate(int offset) {
      final month = maturity.month - 6 * offset;
      final last = DateTime.utc(maturity.year, month + 1, 0).day;
      return DateTime.utc(maturity.year, month, min(last, maturity.day));
    }

    final months =
        (maturity.year - purchase.year) * 12 + maturity.month - purchase.month;
    final elapsed = months ~/ 6;
    final count = elapsed + (couponDate(elapsed).isAfter(purchase) ? 1 : 0);
    final previous = couponDate(count);
    final next = couponDate(count - 1);
    final fraction =
        next.difference(purchase).inDays / next.difference(previous).inDays;
    final accrued = coupon / 2 * (1 - fraction);
    final rate = yieldRate / 200;
    BondQuote quote(double price) => (
      price: price,
      accrued: accrued,
      fraction: fraction,
      redemption: 100 + coupon / 2,
    );
    if (count == 1) {
      return quote((100 + coupon / 2) / (1 + rate * fraction) - accrued);
    }
    final payments = count - 1;
    final discount = pow(1 + rate, -payments).toDouble();
    final annuity = rate == 0
        ? payments.toDouble()
        : -CompoundFactor.change(rate, -payments.toDouble()) / rate;
    final value = 100 * discount + coupon / 2 * annuity;
    return quote((value + coupon / 2) / pow(1 + rate, fraction) - accrued);
  }
}
