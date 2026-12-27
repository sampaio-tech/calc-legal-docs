part of 'platinum_engine.dart';

enum _CashEntry { initial, payment, repetitions }

class CashFlows {
  CashFlows(this.machine);
  final PlatinumEngine machine;
  late final _repetitions = List<int>.filled(PlatinumSession.flowLimit + 1, 1);
  void reset() => _repetitions.fillRange(0, _repetitions.length, 1);
  int? get _cursor {
    final value = machine.registers.periods;
    if (value < 0 || value > machine.cashCapacity || value % 1 != 0) {
      return null;
    }
    return value.toInt();
  }

  void releaseSlot(int index) {
    _repetitions[index] = 1;
    if (index < PlatinumSession.flowLimit) machine.memory[index] = 0;
  }

  double _amount(int index) => index == PlatinumSession.flowLimit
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
        if (cursor == null || cursor >= machine.cashCapacity) {
          return machine._error(6);
        }
        final next = cursor + 1;
        if (next == PlatinumSession.flowLimit) {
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
    double valueAt(double rate) =>
        flows.fold<double>(0, (total, flow) => flow.discounted(total, rate));
    if (internalRate && !hasOppositeSigns(flows.map((flow) => flow.amount))) {
      return machine._error(7);
    }
    if (!internalRate && machine.registers.rate <= -1) return machine._error(5);
    final result = internalRate
        ? const InternalRate()(flows, guess: guess)
        : valueAt(machine.registers.rate);
    if (!result.isFinite || CalculatorNumber.overflows(result)) {
      return machine._error(internalRate ? 3 : 5);
    }
    final value = CalculatorNumber.normalize(
      double.parse(result.toStringAsPrecision(10)),
    );
    if (internalRate && value <= -100) return machine._error(3);
    if (internalRate) {
      machine.registers.interest = value;
    } else {
      machine.registers.present = value;
    }
    machine.stack.x = value;
    machine.stack.lift = true;
    return machine._success();
  }
}
