sealed class Display {
  const Display();
}

final class Reading extends Display {
  const Reading(this.number, {this.prefix = '', this.indicators = ''});
  final String number, prefix, indicators;
}

final class CalculationError extends Display {
  const CalculationError(this.code);
  final int code;
}

final class ProgramLine extends Display {
  const ProgramLine(this.line, this.instruction);
  final int line;
  final String instruction;
}
