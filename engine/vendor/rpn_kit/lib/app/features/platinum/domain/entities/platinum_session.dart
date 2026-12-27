import '../../../calculator/domain/entities/calculator_key.dart';
import '../../../calculator/domain/entities/calculator_session.dart';

final class PlatinumSession extends CalculatorSession {
  const PlatinumSession({
    required this.mode,
    required this.exponentDigits,
    required this.programOffset,
    required super.stack,
    required super.finance,
    required super.input,
    required super.memory,
    required super.repetitions,
    required super.program,
    required super.history,
  });
  final EntryMode mode;
  final int programOffset;
  final ExponentDigits exponentDigits;
  static const flowLimit = 80;
  static const addressWidth = 3;
  static const programLimit = 400;
  static const initialLines = 8;
  static const linesPerBlock = 7;

  static int allocatedBlocks(int lines) {
    if (lines <= initialLines) return 0;
    return (lines - initialLines + linesPerBlock - 1) ~/ linesPerBlock;
  }

  static int programCapacity(int lines) =>
      initialLines + linesPerBlock * allocatedBlocks(lines);

  static int availableFlows(int lines) => flowLimit - allocatedBlocks(lines);
}

enum ExponentDigits {
  none,
  one,
  two;

  ExponentDigits get appended => switch (this) {
    none => one,
    one || two => two,
  };
}

typedef PendingOperation = ({double left, CalculatorKey operator});

sealed class EntryMode {
  const EntryMode();
}

final class ReversePolish extends EntryMode {
  const ReversePolish();
}

final class Algebraic extends EntryMode {
  const Algebraic({this.pending, this.groups = const [], this.cleared = false});
  final PendingOperation? pending;
  final List<PendingOperation?> groups;
  final bool cleared;
  static const maximumDepth = 13;
  static const operators = {
    CalculatorKey.add,
    CalculatorKey.subtract,
    CalculatorKey.multiply,
    CalculatorKey.divide,
    CalculatorKey.power,
  };
}
