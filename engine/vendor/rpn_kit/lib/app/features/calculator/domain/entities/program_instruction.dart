import 'calculator_key.dart';

sealed class ProgramInstruction {
  const ProgramInstruction();
  String get code;
}

final class Branch extends ProgramInstruction {
  const Branch(this.target);
  final int target;
  @override
  String get code => '43,33 ${target.toString().padLeft(2, '0')}';
}

final class KeyInstruction extends ProgramInstruction {
  const KeyInstruction(this.prefix, this.key);
  final String prefix;
  final CalculatorKey key;
  static const _codes = <CalculatorKey, int>{
    CalculatorKey.periods: 11,
    CalculatorKey.interest: 12,
    CalculatorKey.present: 13,
    CalculatorKey.payment: 14,
    CalculatorKey.future: 15,
    CalculatorKey.sign: 16,
    CalculatorKey.divide: 10,
    CalculatorKey.power: 21,
    CalculatorKey.reciprocal: 22,
    CalculatorKey.share: 23,
    CalculatorKey.change: 24,
    CalculatorKey.percent: 25,
    CalculatorKey.exponent: 26,
    CalculatorKey.multiply: 20,
    CalculatorKey.run: 31,
    CalculatorKey.step: 32,
    CalculatorKey.roll: 33,
    CalculatorKey.swap: 34,
    CalculatorKey.clear: 35,
    CalculatorKey.enter: 36,
    CalculatorKey.subtract: 30,
    CalculatorKey.gold: 42,
    CalculatorKey.blue: 43,
    CalculatorKey.store: 44,
    CalculatorKey.recall: 45,
    CalculatorKey.decimal: 48,
    CalculatorKey.sum: 49,
    CalculatorKey.add: 40,
  };
  static bool supports(String prefix) => _prefixes.containsKey(prefix);
  static const _prefixes = {
    '': '',
    'f': '42',
    'g': '43',
    'STO': '44',
    'RCL': '45',
    'STO.': '44 48',
    'RCL.': '45 48',
    'STO+': '44 40',
    'STO−': '44 30',
    'STO×': '44 20',
    'STO÷': '44 10',
    'RCL g': '45 43',
  };
  @override
  String get code => [
    _prefixes[prefix],
    (key.isDigit ? key.index : _codes[key])?.toString(),
  ].nonNulls.where((part) => part.isNotEmpty).join(' ');
}
