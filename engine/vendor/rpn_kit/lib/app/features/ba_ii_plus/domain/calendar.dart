import 'dart:math';

import 'time_value.dart';
import 'worksheet.dart';

class BusinessCalendar {
  const BusinessCalendar(this.book);
  final Workbook book;
  DateTime decode(double input) {
    if (input < 1 || input >= 32) throw const BusinessError(6);
    final packed = (input * 10000).round();
    final first = packed ~/ 10000,
        second = packed ~/ 100 % 100,
        short = packed % 100;
    final month = book.european ? second : first,
        day = book.european ? first : second;
    final date = DateTime.utc(short + (short >= 80 ? 1900 : 2000), month, day);
    if (date.month != month ||
        date.day != day ||
        (packed - input * 10000).abs() > 1e-6) {
      throw const BusinessError(6);
    }
    return date;
  }

  double encode(DateTime date) {
    if (date.year < 1980 || date.year > 2079) throw const BusinessError(4);
    final first = book.european ? date.day : date.month,
        second = book.european ? date.month : date.day;
    return (first * 10000 + second * 100 + date.year % 100) / 10000;
  }

  int days(DateTime start, DateTime end, bool commercial) {
    if (!commercial) return end.difference(start).inDays;
    final first = min(start.day, 30);
    final last = first == 30 ? min(30, end.day) : end.day;
    return 360 * (end.year - start.year) +
        30 * (end.month - start.month) +
        last -
        first;
  }

  double date(int target) {
    final values = book[Worksheet.date];
    if (target == 2) {
      return days(
        decode(values[0]),
        decode(values[1]),
        values[3] == 1,
      ).toDouble();
    }
    if (values[3] == 1 || values[2].abs() > 36600) throw const BusinessError(4);
    return encode(
      decode(
        values[1 - target],
      ).add(Duration(days: values[2].round() * (target == 0 ? -1 : 1))),
    );
  }

  void bond(int target) {
    final values = book[Worksheet.bond];
    final settlement = decode(values[0]), maturity = decode(values[2]);
    if (!maturity.isAfter(settlement)) throw const BusinessError(6);
    final frequency = values[5] == 0 ? 2 : 1, commercial = values[4] == 1;
    final coupon = values[1] / frequency, redemption = values[3];
    DateTime offset(int distance) {
      final month = maturity.month - distance * (12 ~/ frequency);
      final last = DateTime.utc(maturity.year, month + 1, 0).day;
      return DateTime.utc(maturity.year, month, min(last, maturity.day));
    }

    final months =
        (maturity.year - settlement.year) * 12 +
        maturity.month -
        settlement.month;
    final intervals = months ~/ (12 ~/ frequency);
    final count = intervals + (offset(intervals).isAfter(settlement) ? 1 : 0);
    final prior = offset(count), next = offset(count - 1);
    final span = commercial ? 360 ~/ frequency : days(prior, next, false);
    final accrued = coupon * days(prior, settlement, commercial) / span;
    final fraction = days(settlement, next, commercial) / span;
    double price(double rate) {
      final factor = 1 + rate;
      final stream = annuityDiscount(rate, count.toDouble());
      return (coupon * stream + redemption * pow(factor, -count)) *
              pow(factor, 1 - fraction) -
          accrued;
    }

    values[8] = checked(accrued);
    if (target == 8) return;
    if (target == 6) {
      if (values[7] <= 0) throw const BusinessError(4);
      if (count == 1) {
        if (fraction == 0) throw const BusinessError(1);
        final grossPrice = values[7] + accrued;
        final difference = (redemption - values[7]) + (coupon - accrued);
        values[6] = checked(
          100 * frequency * difference / grossPrice / fraction,
        );
        return;
      }
      values[6] = checked(
        solveYield((rate) => price(rate) - values[7]) * 100 * frequency,
      );
      return;
    }
    final rate = values[6] / 100 / frequency;
    if (count == 1) {
      final denominator = 1 + fraction * rate;
      if (denominator == 0) throw const BusinessError(1);
      values[7] = checked((redemption + coupon) / denominator - accrued);
      return;
    }
    if (rate <= -1) throw const BusinessError(5);
    values[7] = checked(price(rate));
  }
}
