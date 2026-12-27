import 'dart:math';

import 'calendar.dart';
import 'time_value.dart';
import 'worksheet.dart';

class AnalysisWorksheets {
  const AnalysisWorksheets(this.book);
  final Workbook book;
  void depreciation() {
    final values = book[Worksheet.depreciation];
    final life = values[1],
        cost = book.roundDisplayed(values[3]),
        salvage = book.roundDisplayed(values[4]),
        year = values[5].round();
    if (salvage > cost) throw const BusinessError(2);
    final method = book.method;
    final start = method == 4 ? BusinessCalendar(book).decode(values[2]) : null;
    final fraction = start == null
        ? (13 - values[2]) / 12
        : (360 - (start.month - 1) * 30 - min(30, start.day - 1)) / 360;
    final basis = cost - salvage;
    double straight(double elapsed) => basis * elapsed / life;
    double sumYears(double elapsed) {
      final whole = elapsed.floor();
      return basis *
          (whole * (2 * life - whole + 1) / 2 +
              (elapsed - whole) * (life - whole)) /
          (life * (life + 1) / 2);
    }

    final result = Iterable.generate(year).fold(
      (balance: cost, expense: 0.0, elapsed: 0.0),
      (previous, index) {
        final remaining = life - previous.elapsed;
        if (remaining <= 0) {
          return (balance: previous.balance, expense: 0.0, elapsed: life);
        }
        final length = min(remaining, index == 0 ? fraction : 1.0);
        final elapsed = previous.elapsed + length;
        final depreciable = book.roundDisplayed(previous.balance - salvage);
        final declining =
            min(depreciable, previous.balance * values[0] / 100 / life) *
            length;
        final linear = (previous.balance - salvage) / remaining * length;
        final depreciation = switch (method) {
          0 || 4 => straight(elapsed) - straight(previous.elapsed),
          1 => sumYears(elapsed) - sumYears(previous.elapsed),
          3 || 5 => max(linear, declining),
          _ => declining,
        };
        final expense = remaining <= length
            ? depreciable
            : min(depreciable, book.roundDisplayed(depreciation));
        return (
          balance: book.roundDisplayed(previous.balance - expense),
          expense: expense,
          elapsed: elapsed,
        );
      },
    );
    values.setAll(6, [
      result.expense,
      result.balance,
      result.balance - salvage,
    ]);
  }

  void statistics(int target) {
    if (book.points == 0) throw const BusinessError(2);
    final values = book[Worksheet.statistics], data = book[Worksheet.data];
    final method = book.regression;
    final logarithmic = method == 1 || method == 3,
        exponential = method == 2 || method == 3;
    double transform(double value, bool enabled) =>
        enabled ? checked(log(value)) : value;
    final pairs = Iterable.generate(book.points, (index) {
      final first = data[2 * index], second = data[2 * index + 1];
      if (method == 4 && (second < 1 || second % 1 != 0)) {
        throw const BusinessError(4);
      }
      return (
        first: first,
        second: second,
        weight: method == 4 ? second : 1.0,
        horizontal: transform(first, logarithmic),
        vertical: transform(second, exponential),
      );
    }).toList(growable: false);
    double sum(
      double Function(
        ({
          double first,
          double second,
          double weight,
          double horizontal,
          double vertical,
        }),
      )
      getValue,
    ) => pairs.fold(0.0, (total, pair) => total + getValue(pair) * pair.weight);
    final count = sum((pair) => 1);
    values[1] = count;
    final first = sum((pair) => pair.first) / count,
        second = sum((pair) => pair.second) / count;
    final firstVariance = sum((pair) => pow(pair.first - first, 2).toDouble()),
        secondVariance = sum((pair) => pow(pair.second - second, 2).toDouble());
    if (count <= 1 && (target == 3 || target == 6)) {
      throw const BusinessError(2);
    }
    values.setAll(2, [
      first,
      sqrt(firstVariance / max(count - 1, 1)),
      sqrt(firstVariance / count),
      second,
      sqrt(secondVariance / max(count - 1, 1)),
      sqrt(secondVariance / count),
    ]);
    values.setAll(13, [
      first * count,
      sum((pair) => pair.first * pair.first),
      second * count,
      sum((pair) => pair.second * pair.second),
      sum((pair) => pair.first * pair.second),
    ]);
    if (target < 8 || target > 12) return;
    final horizontal = sum((pair) => pair.horizontal) / count,
        vertical = sum((pair) => pair.vertical) / count;
    final variance = sum(
      (pair) => pow(pair.horizontal - horizontal, 2).toDouble(),
    );
    final spread = sum((pair) => pow(pair.vertical - vertical, 2).toDouble());
    final covariance = sum(
      (pair) => (pair.horizontal - horizontal) * (pair.vertical - vertical),
    );
    if (variance == 0 || spread == 0) throw const BusinessError(1);
    final slope = covariance / variance,
        intercept = vertical - slope * horizontal;
    final result = switch (target) {
      8 => _restoreScale(intercept, exponential),
      9 => _restoreScale(slope, method == 2),
      10 => covariance / sqrt(variance * spread),
      11 => _restoreScale(
        (transform(values[12], exponential) - intercept) / slope,
        logarithmic,
      ),
      _ => _restoreScale(
        intercept + slope * transform(values[11], logarithmic),
        exponential,
      ),
    };
    values[target] = checked(result);
  }

  double _restoreScale(double value, bool logarithmic) =>
      logarithmic ? exp(value) : value;

  double solve(Worksheet sheet, int target) {
    final values = book[sheet];
    final first = values[0], second = values[1], third = values[2];
    return checked(switch ((sheet, target)) {
      (Worksheet.change, 0) => second / pow(1 + third / 100, values[3]),
      (Worksheet.change, 1) => first * pow(1 + third / 100, values[3]),
      (Worksheet.change, 2) => (pow(second / first, 1 / values[3]) - 1) * 100,
      (Worksheet.change, 3) => log(second / first) / log(1 + third / 100),
      (Worksheet.conversion, 0) =>
        growthChange(second / 100, 1 / third) * 100 * third,
      (Worksheet.conversion, 1) =>
        growthChange(first / (100 * third), third) * 100,
      (Worksheet.profit, 0) => second * (1 - third / 100),
      (Worksheet.profit, 1) => first / (1 - third / 100),
      (Worksheet.profit, 2) => 100 * (second - first) / second,
      (Worksheet.breakEven, 0) => (third - second) * values[4] - values[3],
      (Worksheet.breakEven, 1) => third - (first + values[3]) / values[4],
      (Worksheet.breakEven, 2) => second + (first + values[3]) / values[4],
      (Worksheet.breakEven, 3) => (third - second) * values[4] - first,
      (Worksheet.breakEven, 4) => (first + values[3]) / (third - second),
      _ => throw const BusinessError(2),
    });
  }
}
