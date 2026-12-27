enum Worksheet {
  standard([]),
  tvm(['N', 'I/Y', 'PV', 'PMT', 'FV']),
  periods(['P/Y', 'C/Y'], [1, 1]),
  timing(['END']),
  amortization(['P1', 'P2', 'BAL', 'PRN', 'INT'], [1, 1]),
  cash([]),
  npv(['I', 'NPV']),
  irr(['IRR']),
  bond(
    ['SDT', 'CPN', 'RDT', 'RV', 'ACT', '2/Y', 'YLD', 'PRI', 'AI'],
    [12.3190, 0, 12.3190, 100],
  ),
  depreciation(
    ['SL', 'LIF', 'M01', 'CST', 'SAL', 'YR', 'DEP', 'RBV', 'RDV'],
    [200, 1, 1, 0, 0, 1],
  ),
  data([]),
  statistics([
    'LIN',
    'n',
    'x̄',
    'Sx',
    'σx',
    'ȳ',
    'Sy',
    'σy',
    'a',
    'b',
    'r',
    "X′",
    "Y′",
    'Σx',
    'Σx²',
    'Σy',
    'Σy²',
    'Σxy',
  ]),
  change(['OLD', 'NEW', '%CH', 'PD'], [0, 0, 0, 1]),
  conversion(['NOM', 'EFF', 'C/Y'], [0, 0, 1]),
  date(['DT1', 'DT2', 'DBD', 'ACT'], [12.3190, 12.3190]),
  profit(['CST', 'SEL', 'MAR']),
  breakEven(['FC', 'VC', 'P', 'PFT', 'Q']),
  memory(['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9']),
  format(['DEC', 'DEG', 'US', 'US', 'Chn'], [2]),
  reset(['RST?']);

  const Worksheet(this.labels, [this.defaults = const []]);
  final List<String> labels;
  final List<double> defaults;
  int get size => switch (this) {
    cash => 49,
    data => 100,
    _ => labels.length,
  };
  List<double> initial() => List.generate(
    size,
    (index) => switch (this) {
      cash when index > 0 && index.isEven => 1.0,
      data when index.isOdd => 1.0,
      _ => index < defaults.length ? defaults[index] : 0.0,
    },
  );
  String label(int index) {
    String suffix(int number) => number.toString().padLeft(2, '0');
    return switch (this) {
      cash when index == 0 => 'CFo',
      cash => (index.isOdd ? 'C' : 'F') + suffix((index + 1) ~/ 2),
      data => (index.isEven ? 'X' : 'Y') + suffix(index ~/ 2 + 1),
      _ => labels[index],
    };
  }
}

final class Workbook {
  final _values = Map.fromEntries(
    Worksheet.values.map((sheet) => MapEntry(sheet, sheet.initial())),
  );
  List<double> operator [](Worksheet sheet) => _values[sheet]!;
  void clear(Worksheet sheet) => _values[sheet] = sheet.initial();
  int points = 0;
  int regression = 0;
  int method = 0;
  int cashCount = 0;
  int seed = 1;
  double answer = 0;
  bool get european => this[Worksheet.format][2] == 1;
  bool get advanced => this[Worksheet.format][4] == 1;
  bool get beginning => this[Worksheet.timing].first == 1;
  int get decimals => this[Worksheet.format].first.toInt();
  double roundDisplayed(double value) =>
      decimals == 9 ? value : roundedAmount(value, decimals);
  static const regressions = ['LIN', 'Ln', 'EXP', 'PWR', '1-V'];
  static const methods = ['SL', 'SYD', 'DB', 'DBX', 'SLF', 'DBF'];
}

final class BusinessError implements Exception {
  const BusinessError(this.code);
  final int code;
}

double checked(num value) {
  if (value.isNaN) throw const BusinessError(2);
  if (!value.isFinite || value.abs() >= 1e100) throw const BusinessError(1);
  return value.abs() < 1e-99 ? 0 : value.toDouble();
}

double roundedAmount(double value, int places) {
  final scale = double.parse('1e$places');
  final scaled = value * scale;
  if (!scaled.isFinite || scaled.abs() >= 1e13) return value;
  return double.parse(scaled.toStringAsPrecision(13)).roundToDouble() / scale;
}
