part of 'press_key.dart';

class SessionMemory {
  const SessionMemory(this.machine);
  final PressKey machine;
  CalculatorSession capture() {
    final stack = machine.stack;
    final finance = machine.registers;
    return CalculatorSession(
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
      program: List.unmodifiable(machine._programmer._instructions),
      history: machine.history.entries,
    );
  }

  PressKey restore(CalculatorSession session) {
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
    machine._programmer._instructions.addAll(session.program);
    machine.history.restore(session.history);
    return machine;
  }
}
