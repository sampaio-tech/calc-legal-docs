part of 'platinum_engine.dart';

class SessionMemory {
  const SessionMemory(this.machine);
  final PlatinumEngine machine;
  PlatinumSession capture({bool forUndo = false}) {
    final stack = machine.stack;
    final finance = machine.registers;
    return PlatinumSession(
      mode: machine.mode,
      programOffset: forUndo || machine._recording
          ? 0
          : machine._programmer.resumeOffset,
      exponentDigits: !machine._failed && machine._entry.contains('E')
          ? machine._exponentDigits
          : ExponentDigits.none,
      stack: (
        x: stack.x,
        y: stack.y,
        z: stack.z,
        t: stack.t,
        last: stack.last,
        lift: stack.lift,
      ),
      finance: (
        periods: finance.periods,
        interest: finance.interest,
        present: finance.present,
        payment: finance.payment,
        future: finance.future,
        beginning: finance.beginning,
        compoundStub: finance.compoundStub,
      ),
      input: (
        entry: machine._failed ? '' : machine._entry,
        canStore: machine._canStore && !machine._failed,
        precision: machine.precision,
        scientific: machine._scientific,
        dayFirst: machine.calendar.dayFirst,
      ),
      memory: List.unmodifiable(machine.memory),
      repetitions: List.unmodifiable(machine._cashFlows._repetitions),
      program: forUndo
          ? const []
          : List.unmodifiable(machine._programmer._instructions),
      history: forUndo ? const [] : machine.history.entries,
    );
  }

  void restoreRegisters(PlatinumSession session) {
    machine.mode = session.mode;
    machine._exponentDigits = session.exponentDigits;
    final stack = session.stack;
    machine.stack
      ..x = stack.x
      ..y = stack.y
      ..z = stack.z
      ..t = stack.t
      ..last = stack.last
      ..lift = stack.lift;
    final finance = session.finance;
    machine.registers
      ..periods = finance.periods
      ..interest = finance.interest
      ..present = finance.present
      ..payment = finance.payment
      ..future = finance.future
      ..beginning = finance.beginning
      ..compoundStub = finance.compoundStub;
    machine
      .._entry = session.input.entry
      .._canStore = session.input.canStore
      ..precision = session.input.precision
      .._scientific = session.input.scientific;
    machine.calendar.dayFirst = session.input.dayFirst;
    machine.memory.setAll(0, session.memory);
    machine._cashFlows._repetitions.setAll(0, session.repetitions);
  }

  PlatinumEngine restore(PlatinumSession session) {
    restoreRegisters(session);
    machine._programmer._line = session.programOffset;
    machine._programmer._instructions
      ..clear()
      ..addAll(session.program);
    machine.history.restore(session.history);
    return machine;
  }
}
