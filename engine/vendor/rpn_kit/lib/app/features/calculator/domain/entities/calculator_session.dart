import 'program_instruction.dart';

typedef StackSnapshot = ({
  double x,
  double y,
  double z,
  double t,
  double last,
  bool lift,
});
typedef FinanceSnapshot = ({
  double periods,
  double interest,
  double present,
  double payment,
  double future,
  bool beginning,
  bool compoundStub,
});
typedef InputSnapshot = ({
  String entry,
  bool canStore,
  int precision,
  bool scientific,
  bool dayFirst,
});
typedef Calculation = ({String expression, double result, String displayed});

base class CalculatorSession {
  const CalculatorSession({
    required this.stack,
    required this.finance,
    required this.input,
    required this.memory,
    required this.repetitions,
    required this.program,
    required this.history,
  });
  final StackSnapshot stack;
  final FinanceSnapshot finance;
  final InputSnapshot input;
  final List<double> memory;
  final List<int> repetitions;
  final List<ProgramInstruction> program;
  final List<Calculation> history;
  static const historyLimit = 20;
}
