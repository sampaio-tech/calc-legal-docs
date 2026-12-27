part of 'press_key.dart';

enum _CashEntry { initial, payment, repetitions }

class CashFlows {
  CashFlows(this.machine);
  final PressKey machine;
  final _repetitions = List<int>.filled(21, 1);
  void reset() => _repetitions.fillRange(0, _repetitions.length, 1);
  int? get _cursor {
    final value = machine.registers.periods;
    if (value < 0 || value > machine.storageCount || value % 1 != 0) {
      return null;
    }
    return value.toInt();
  }

  double _amount(int index) => index == machine.storageCount
      ? machine.registers.future
      : machine.memory[index];

  Outcome _enter(_CashEntry key) {
    final amount = machine.stack.x;
    final cursor = _cursor;
    switch (key) {
      case _CashEntry.initial:
        machine.memory[0] = amount;
        machine.registers.periods = 0;
        _repetitions[0] = 1;
      case _CashEntry.payment:
        if (cursor == null || cursor >= machine.storageCount) {
          return machine._error(6);
        }
        final next = cursor + 1;
        if (next == machine.storageCount) {
          machine.registers.future = amount;
        } else {
          machine.memory[next] = amount;
        }
        _repetitions[next] = 1;
        machine.registers.periods = next.toDouble();
      case _CashEntry.repetitions:
        if (cursor == null || amount < 0 || amount > 99 || amount % 1 != 0) {
          return machine._error(6);
        }
        _repetitions[cursor] = amount.toInt();
    }
    machine.stack.lift = true;
    return machine._success();
  }

  Outcome review(CalculatorKey key) {
    if (key == CalculatorKey.run) {
      return calculate(internalRate: true, guess: machine.stack.x);
    }
    final cursor = _cursor;
    if (cursor == null) return machine._error(6);
    switch (key) {
      case CalculatorKey.payment:
        machine.stack.push(_amount(cursor));
        machine.registers.periods--;
      case CalculatorKey.future:
        machine.stack.push(_repetitions[cursor].toDouble());
      default:
        return machine._error(4);
    }
    machine._canStore = true;
    return machine._success();
  }

  Outcome calculate({required bool internalRate, double? guess}) {
    final cursor = _cursor;
    if (cursor == null) return machine._error(6);
    final flows = Iterable<CashFlow>.generate(cursor + 1, (offset) {
      final index = cursor - offset;
      return CashFlow(_amount(index), _repetitions[index]);
    }).where((flow) => flow.repetitions > 0).toList(growable: false);
    double valueAt(double rate) {
      final value = flows.fold<double>(
        0,
        (total, flow) => rate == 0
            ? CalculatorNumber.addCashGroup(
                total,
                CalculatorNumber.multiply(
                  flow.amount,
                  flow.repetitions.toDouble(),
                ),
              )
            : flow.discounted(total, rate),
      );
      return CalculatorNumber.registerValue(value);
    }

    if (internalRate &&
        guess != null &&
        !hasOppositeSigns(flows.map((flow) => flow.amount))) {
      return machine._error(7);
    }
    const solver = InternalRate();
    if (internalRate && guess == null) {
      final error = solver.automaticError(flows);
      if (error != null) return machine._error(error);
    }
    if (!internalRate && machine.registers.rate <= -1) return machine._error(5);
    final value = internalRate
        ? solver(flows, guess: guess, preferPositive: guess == null)
        : valueAt(machine.registers.rate);
    if (value.isNaN) {
      return machine._error(internalRate ? 3 : 5);
    }
    final result = CalculatorNumber.normalize(value);
    if (internalRate) {
      machine.registers.interest = result;
    } else {
      machine.registers.present = result;
    }
    machine.stack.x = result;
    machine.stack.lift = true;
    return machine._success();
  }
}
