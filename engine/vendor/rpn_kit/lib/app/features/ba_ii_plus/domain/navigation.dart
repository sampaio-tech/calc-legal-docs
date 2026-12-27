part of 'business_engine.dart';

final class Navigation {
  const Navigation(this.engine);
  final BusinessEngine engine;
  Workbook get book => engine.book;
  Worksheet get sheet => engine.sheet;
  int get field => engine.field;
  List<double> get values => book[sheet];
  List<String> get indicators {
    final editable = switch ((sheet, field)) {
      (Worksheet.cash, _) => field > 0 && field <= book.cashCount * 2,
      (Worksheet.data, _) => field < book.points * 2,
      _ => false,
    };
    final canCompute = switch ((sheet, field)) {
      (Worksheet.amortization, 0) ||
      (Worksheet.depreciation, 5) ||
      (Worksheet.bond, 6 || 7) ||
      (Worksheet.npv, 1) ||
      (Worksheet.statistics, 11 || 12) ||
      (Worksheet.conversion, 0 || 1) ||
      (
        Worksheet.irr ||
            Worksheet.change ||
            Worksheet.profit ||
            Worksheet.breakEven,
        _,
      ) => true,
      (Worksheet.date, _) => field == 2 || field < 2 && values[3] == 0,
      _ => false,
    };
    final canEnter = switch ((sheet, field)) {
      (Worksheet.reset, _) => true,
      (Worksheet.irr, _) || (Worksheet.npv, 1) || (Worksheet.bond, 8) => false,
      (Worksheet.amortization, _) => field < 2,
      (Worksheet.depreciation, _) => field == 0 ? declining : field < 6,
      (Worksheet.statistics, _) => field == 11 || field == 12,
      _ => setting == null,
    };
    return [
      if (canEnter) 'ENTER',
      if (canCompute) 'COMPUTE',
      if (setting != null && sheet != Worksheet.reset) 'SET',
      if (sheet.size > 1) '↑↓',
      if (editable) 'DEL',
      if (editable &&
          (sheet == Worksheet.cash ? book.cashCount < 24 : book.points < 50))
        'INS',
    ];
  }

  bool get dateField => switch ((sheet, field)) {
    (Worksheet.date, 0 || 1) || (Worksheet.bond, 0 || 2) => true,
    (Worksheet.depreciation, 2) => book.method == 4,
    _ => false,
  };
  String? get setting => switch ((sheet, field)) {
    (Worksheet.timing, 0) => book.beginning ? 'BGN' : 'END',
    (Worksheet.date, 3) ||
    (Worksheet.bond, 4) => values[field] == 0 ? 'ACT' : '360',
    (Worksheet.bond, 5) => values[field] == 0 ? '2/Y' : '1/Y',
    (Worksheet.depreciation, 0) => Workbook.methods[book.method],
    (Worksheet.statistics, 0) => Workbook.regressions[book.regression],
    (Worksheet.format, 1) => values[1] == 0 ? 'DEG' : 'RAD',
    (Worksheet.format, 2) => book.european ? 'Eur' : 'US',
    (Worksheet.format, 3) => values[3] == 0 ? 'US' : 'Eur',
    (Worksheet.format, 4) => book.advanced ? 'AOS' : 'Chn',
    (Worksheet.reset, 0) => 'RST?',
    _ => null,
  };
  bool get declining => [2, 3, 5].contains(book.method);
  String get label =>
      setting ??
      (sheet == Worksheet.depreciation && dateField
          ? 'DT1'
          : sheet.label(field));
  String get formatted {
    if (setting != null && !(sheet == Worksheet.depreciation && declining)) {
      return '';
    }
    if (dateField) {
      final date = BusinessCalendar(book).decode(values[field]);
      final first = book.european ? date.day : date.month,
          second = book.european ? date.month : date.day;
      return '$first-${second.toString().padLeft(2, "0")}-${date.year}';
    }
    return engine.format(values[field]);
  }

  void open(Worksheet target) {
    engine.sheet = target;
    engine.field = 0;
    engine.expression.clear();
    engine._clearPrefix();
    engine._show(target == Worksheet.standard ? 0 : values.first);
  }

  void clear() {
    if (sheet == Worksheet.standard) return;
    if (sheet == Worksheet.format && book.european) {
      engine.field = 2;
      toggle();
    }
    final previous = values;
    book.clear(sheet);
    if (book.european && (sheet == Worksheet.date || sheet == Worksheet.bond)) {
      values[0] = values[sheet == Worksheet.date ? 1 : 2] = 31.1290;
    }
    switch (sheet) {
      case Worksheet.data:
        book.points = 0;
        book.clear(Worksheet.statistics);
      case Worksheet.cash:
        book.cashCount = 0;
      case Worksheet.statistics:
        book.regression = 0;
      case Worksheet.depreciation:
        values[0] = previous[0];
        values[2] = previous[2];
      case Worksheet.date:
        values[3] = previous[3];
      case Worksheet.conversion:
        values[2] = previous[2];
      default:
        break;
    }
    open(sheet);
  }

  void toggle() {
    if (setting == null) return;
    if (sheet == Worksheet.statistics) {
      book.regression = (book.regression + 1) % Workbook.regressions.length;
    } else if (sheet == Worksheet.depreciation) {
      final available = book.european || book[Worksheet.format][3] == 1 ? 6 : 4;
      book.method = (book.method + 1) % available;
      values[2] = book.method == 4 ? (book.european ? 31.1290 : 12.3190) : 1;
    } else if (sheet == Worksheet.format && field == 2) {
      final calendar = BusinessCalendar(book);
      final dates = [
        (Worksheet.date, 0),
        (Worksheet.date, 1),
        (Worksheet.bond, 0),
        (Worksheet.bond, 2),
        if (book.method == 4) (Worksheet.depreciation, 2),
      ];
      final decoded = dates
          .map((item) => calendar.decode(book[item.$1][item.$2]))
          .toList();
      values[field] = 1 - values[field];
      void update((int, (Worksheet, int)) item) {
        book[item.$2.$1][item.$2.$2] = calendar.encode(decoded[item.$1]);
      }

      dates.indexed.forEach(update);
    } else if (sheet != Worksheet.reset) {
      values[field] = 1 - values[field];
    }
    engine._show(values[field]);
  }

  void move(int step) {
    final indices = sheet == Worksheet.statistics && book.regression == 4
        ? const [0, 1, 2, 3, 4, 13, 14]
        : null;
    engine.field = sheet == Worksheet.depreciation && field == 8 && step == 1
        ? 5
        : indices == null
        ? (field + step) % sheet.size
        : indices[(indices.indexOf(field) + step) % indices.length];
    engine.expression.clear();
    engine._clearPrefix();
    engine._show(values[field]);
    switch (sheet) {
      case Worksheet.amortization when field >= 2:
        TimeValue(book).amortize();
      case Worksheet.depreciation when field >= 6:
        AnalysisWorksheets(book).depreciation();
      case Worksheet.bond when field == 8:
        BusinessCalendar(book).bond(field);
      case Worksheet.statistics when field > 0 && field != 11 && field != 12:
        AnalysisWorksheets(book).statistics(field);
      default:
        return;
    }
    engine._show(values[field], answer: true);
  }

  void edit({required bool insert}) {
    final cash = sheet == Worksheet.cash;
    if (!cash && sheet != Worksheet.data) return;
    if (cash && field == 0) return;
    final limit = cash ? 24 : 50;
    final count = cash ? book.cashCount : book.points;
    final position = (field - (cash ? 1 : 0)) ~/ 2;
    if (position >= count) return;
    if (insert && count == limit) throw const BusinessError(4);
    final start = position * 2 + (cash ? 1 : 0);
    if (insert) {
      values.setRange(start + 2, values.length, values, start);
    } else {
      values.setRange(start, values.length - 2, values, start + 2);
    }
    values.setAll(insert ? start : values.length - 2, [0.0, 1.0]);
    final updated = count + (insert ? 1 : -1);
    if (cash) {
      book.cashCount = updated;
    } else {
      book.points = updated;
    }
    engine.field = start;
    engine._show(values[field]);
  }

  void enter() {
    if (sheet == Worksheet.reset) {
      engine.book = Workbook();
      open(Worksheet.standard);
      return;
    }
    if (engine.expression.pending.isNotEmpty) engine._finish();
    final input = engine.value;
    if (setting != null && !(sheet == Worksheet.depreciation && declining)) {
      return;
    }
    if (dateField) BusinessCalendar(book).decode(input);
    final valid = switch ((sheet, field)) {
      (Worksheet.format, 0) => input >= 0 && input <= 9 && input % 1 == 0,
      (Worksheet.amortization, 0 || 1) =>
        input >= 1 && input <= 9999 && input % 1 == 0,
      (Worksheet.amortization, _) ||
      (Worksheet.irr, _) ||
      (Worksheet.npv, 1) ||
      (Worksheet.bond, 8) => false,
      (Worksheet.periods, _) ||
      (Worksheet.conversion, 2) => input > 0 && input <= 9999,
      (Worksheet.cash, final position) when position > 0 && position.isEven =>
        input >= .5 && input <= 9999,
      (Worksheet.statistics, _) => field == 11 || field == 12,
      (Worksheet.bond, 1 || 3 || 7) => input > 0,
      (Worksheet.depreciation, 0 || 1) =>
        input > 0 &&
            (field == 0 ||
                book.method == 0 ||
                book.method == 4 ||
                input % 1 == 0),
      (Worksheet.depreciation, 2) => dateField || input >= 1 && input < 13,
      (Worksheet.depreciation, 3 || 4) => input >= 0,
      (Worksheet.depreciation, 5) =>
        input >= 1 && input <= 9999 && input % 1 == 0,
      (Worksheet.depreciation, _) => false,
      _ => true,
    };
    if (!valid) throw const BusinessError(4);
    values[field] = sheet == Worksheet.cash && field > 0 && field.isEven
        ? input.roundToDouble()
        : input;
    if (sheet == Worksheet.cash) {
      book.cashCount = max(book.cashCount, (field + 1) ~/ 2);
    }
    if (sheet == Worksheet.data) book.points = max(book.points, field ~/ 2 + 1);
    if (sheet == Worksheet.periods && field == 0) values[1] = input;
    engine._show(values[field], answer: true);
  }

  void compute() {
    final time = TimeValue(book);
    switch (sheet) {
      case Worksheet.depreciation when field == 5:
        if (values[5] >= 9999) throw const BusinessError(4);
        values[5]++;
      case Worksheet.amortization when field == 0:
        final length = values[1] - values[0] + 1;
        if (length < 1 || values[1] + length > 9999) {
          throw const BusinessError(4);
        }
        values[0] += length;
        values[1] += length;
      case Worksheet.npv when field == 1:
        values[1] = checked(time.discounted(values[0] / 100));
      case Worksheet.irr:
        values[0] = time.internalRate();
      case Worksheet.date when field < 3:
        values[field] = BusinessCalendar(book).date(field);
      case Worksheet.bond when field == 6 || field == 7:
        BusinessCalendar(book).bond(field);
      case Worksheet.statistics when field == 11 || field == 12:
        AnalysisWorksheets(book).statistics(field);
      case Worksheet.change ||
          Worksheet.conversion ||
          Worksheet.profit ||
          Worksheet.breakEven:
        values[field] = AnalysisWorksheets(book).solve(sheet, field);
      default:
        return;
    }
    engine._show(values[field], answer: true);
    engine.computed = true;
  }
}
