import '../entities/calculator_key.dart';
import '../entities/calculator_session.dart';
import '../entities/registers.dart';
import '../financial_engine.dart';
import 'finance.dart';

class CalculationHistory implements FinancialHistory {
  List<Calculation> _entries = const [];
  @override
  List<Calculation> get entries => _entries;

  @override
  void restore(List<Calculation> entries) {
    _entries = List.unmodifiable(entries.take(CalculatorSession.historyLimit));
  }

  void add(String expression, double result, String displayed) {
    restore([
      (expression: expression, result: result, displayed: displayed),
      ..._entries,
    ]);
  }

  String _number(double value) {
    final text = value.toString();
    return text.endsWith('.0') ? text.substring(0, text.length - 2) : text;
  }

  String? describe(
    String prefix,
    CalculatorKey key,
    Stack stack,
    FinancialRegisters registers, {
    required bool storing,
  }) {
    if (prefix.isEmpty && key.isFinancial && !storing) {
      final parameters = CalculatorKey.values
          .where((item) => item.isFinancial && item != key)
          .map((item) {
            final value = registers.read(item);
            return '${item.label}=${_number(value)}';
          })
          .join('  ');
      return '${key.label} · ${registers.beginning ? 'BEG' : 'END'} · $parameters';
    }
    String first() => _number(stack.y);
    String second() => _number(stack.x);
    return switch ((prefix, key)) {
      (
        '',
        CalculatorKey.add ||
            CalculatorKey.subtract ||
            CalculatorKey.multiply ||
            CalculatorKey.divide ||
            CalculatorKey.percent ||
            CalculatorKey.change ||
            CalculatorKey.share,
      ) =>
        '${first()} ${key.label} ${second()}',
      ('', CalculatorKey.power) => '${first()} ^ ${second()}',
      ('', CalculatorKey.reciprocal) => '1 ÷ ${second()}',
      ('f', CalculatorKey.present) =>
        'NPV · i=${_number(registers.interest)}% · n=${_number(registers.periods)}',
      ('f', CalculatorKey.future) ||
      ('RCL g', CalculatorKey.run) => 'IRR · n=${_number(registers.periods)}',
      ('f', CalculatorKey.interest) =>
        'INT · PV=${_number(registers.present)} · i=${_number(registers.interest)}% · n=${_number(registers.periods)}',
      ('f', CalculatorKey.power || CalculatorKey.reciprocal) =>
        '${key.upper} · ${first()} → ${second()}',
      (
        'f',
        CalculatorKey.periods ||
            CalculatorKey.payment ||
            CalculatorKey.share ||
            CalculatorKey.change ||
            CalculatorKey.percent,
      ) =>
        '${key.upper} · ${second()}',
      ('g', CalculatorKey.sign || CalculatorKey.exponent) =>
        '${key.lower} · ${first()} · ${second()}',
      (
        'g',
        CalculatorKey.power ||
            CalculatorKey.reciprocal ||
            CalculatorKey.share ||
            CalculatorKey.change ||
            CalculatorKey.percent ||
            CalculatorKey.three ||
            CalculatorKey.one ||
            CalculatorKey.two ||
            CalculatorKey.periods ||
            CalculatorKey.interest,
      ) =>
        '${key.lower} · ${second()}',
      ('g', CalculatorKey.zero || CalculatorKey.decimal || CalculatorKey.six) =>
        key.lower,
      _ => null,
    };
  }
}
