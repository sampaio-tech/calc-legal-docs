import 'key_legend.dart';

enum CalculatorKey implements KeyLegend {
  zero('0', '', 'x̄'),
  one('1', '', 'x̂,r'),
  two('2', '', 'ŷ,r'),
  three('3', '', 'n!'),
  four('4', '', 'D.MY'),
  five('5', '', 'M.DY'),
  six('6', '', 'x̄w'),
  seven('7', '', 'BEG'),
  eight('8', '', 'END'),
  nine('9', '', 'MEM'),
  periods('n', 'AMORT', '12×'),
  interest('i', 'INT', '12÷'),
  present('PV', 'NPV', 'CF₀'),
  payment('PMT', 'RND', 'CFⱼ'),
  future('FV', 'IRR', 'Nⱼ'),
  power('yˣ', 'PRICE', '√x'),
  reciprocal('1/x', 'YTM', 'eˣ'),
  share('%T', 'SL', 'LN'),
  change('Δ%', 'SOYD', 'FRAC'),
  percent('%', 'DB', 'INTG'),
  store('STO'),
  recall('RCL'),
  roll('R↓', 'PRGM', 'GTO'),
  swap('x⇄y', 'FIN', 'x≤y'),
  step('SST', 'Σ', 'BST'),
  enter('ENTER', 'PREFIX', 'LSTx'),
  sign('CHS', '', 'DATE'),
  exponent('EEX', '', 'ΔDYS'),
  clear('CLx', 'REG', 'x=0'),
  gold('f'),
  blue('g'),
  run('R/S', 'P/R', 'PSE'),
  menu('MENU'),
  decimal('•', '', 's'),
  sum('Σ+', '', 'Σ−'),
  divide('÷'),
  multiply('×'),
  subtract('−'),
  add('+');

  const CalculatorKey(this.label, [this.upper = '', this.lower = '']);
  @override
  final String label, upper, lower;
  @override
  bool get isDigit => index < 10;
  bool get isFinancial => index >= periods.index && index <= future.index;
}
