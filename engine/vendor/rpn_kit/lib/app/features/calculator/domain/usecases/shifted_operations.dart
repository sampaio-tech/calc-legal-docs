part of 'press_key.dart';

class ShiftedOperations {
  const ShiftedOperations(this.machine);
  final PressKey machine;
  Outcome _gold(CalculatorKey key) {
    final Stack(:x, :y) = machine.stack;
    if (key.isDigit || key == CalculatorKey.decimal) {
      machine._scientific = !key.isDigit;
      if (key.isDigit) machine.precision = key.index;
      return machine._success();
    }
    switch (key) {
      case CalculatorKey.clear:
        machine.memory.fillRange(0, 20, 0);
        machine._cashFlows.reset();
        machine.registers = FinancialRegisters()
          ..beginning = machine.registers.beginning
          ..compoundStub = machine.registers.compoundStub;
        machine.stack.x = machine.stack.y = machine.stack.z = machine.stack.t =
            machine.stack.last = 0;
        machine.stack.lift = false;
      case CalculatorKey.swap:
        machine.registers = FinancialRegisters()
          ..beginning = machine.registers.beginning
          ..compoundStub = machine.registers.compoundStub;
      case CalculatorKey.step:
        machine.memory.fillRange(1, 7, 0);
        machine.stack.x = machine.stack.y = machine.stack.z = machine.stack.t =
            0;
        machine.stack.lift = false;
      case CalculatorKey.roll:
        machine._programmer.rewind();
      case CalculatorKey.enter:
        machine._message = machine._mantissa;
      case CalculatorKey.payment:
        if (machine._scientific || x.abs() >= 1e10) return machine._result(x);
        return machine._result(
          double.parse(CalculatorNumber.fixed(x, machine.precision)),
        );
      case CalculatorKey.interest:
        final principal = -machine.registers.present;
        final interest =
            principal *
            machine.registers.periods *
            machine.registers.interest /
            100;

        if (!interest.isFinite || CalculatorNumber.overflows(interest / 360)) {
          return machine._error(5);
        }
        machine.stack.t = x;
        machine.stack.z = interest / 365;
        return machine._result(
          interest / 360,
          second: principal,
          saveLast: false,
        );
      case CalculatorKey.periods:
        final values = machine.registers.amortize(x, machine.precision);
        if (values == null) return machine._error(5);
        return machine._financialResult(values.$1, values.$2);
      case CalculatorKey.present || CalculatorKey.future:
        return machine._cashFlows.calculate(
          internalRate: key == CalculatorKey.future,
        );
      case CalculatorKey.change || CalculatorKey.share || CalculatorKey.percent:
        final values = machine.registers.depreciation(key, x);
        if (values == null) return machine._error(5);
        return machine._financialResult(values.$1, values.$2);
      case CalculatorKey.power || CalculatorKey.reciprocal:
        return _bond(key, y, x);
      default:
        return machine._error(4);
    }
    return machine._success();
  }

  Outcome _bond(CalculatorKey key, double settlement, double redemption) {
    final purchase = machine.calendar.decode(settlement);
    final maturity = machine.calendar.decode(redemption);
    if (purchase == null || maturity == null) return machine._error(8);
    final schedule = machine.calendar.schedule(purchase, maturity);
    if (schedule == null) return machine._error(8);
    final registers = machine.registers;
    final coupon = registers.payment;
    final solvingYield = key == CalculatorKey.reciprocal;
    if (solvingYield && registers.present <= 0) {
      registers
        ..periods = schedule.remainingPeriods
        ..future = 1 - schedule.periodRegister;
      return machine._error(5);
    }
    if (!solvingYield && registers.interest <= -200) {
      registers
        ..periods = schedule.remainingPeriods
        ..future = 100 + coupon / 2
        ..interest = registers.interest / 2
        ..payment = coupon / 2;
      return machine._error(5);
    }
    void storeSchedule() {
      registers
        ..periods = schedule.periodRegister
        ..future = 100 + coupon / 2;
    }

    if (solvingYield) {
      if (schedule.count == 1 &&
          registers.present + schedule.accruedInterest(coupon) == 0) {
        return machine._error(0);
      }
      final yieldRate = schedule.count == 1
          ? schedule.finalCouponYield(coupon, registers.present)
          : 2 *
                solveRate(
                  (rate) =>
                      schedule.price(coupon, rate * 200).$1 - registers.present,
                );
      if (!yieldRate.isFinite) return machine._error(5);
      storeSchedule();
      registers.interest = CalculatorNumber.normalize(yieldRate);
      machine.stack.lift = true;
      machine.stack.push(registers.interest);
      return machine._success();
    }
    final (price, accrued) = schedule.price(coupon, registers.interest);
    if (price.isNaN) return machine._error(5);
    storeSchedule();
    registers.present = CalculatorNumber.normalize(price);
    return machine._financialResult(registers.present, accrued);
  }

  Outcome _blue(CalculatorKey key) {
    final Stack(:x, :y) = machine.stack;
    switch (key) {
      case CalculatorKey.seven || CalculatorKey.eight:
        machine.registers.beginning = key == CalculatorKey.seven;
      case CalculatorKey.four || CalculatorKey.five:
        machine.calendar.dayFirst = key == CalculatorKey.four;
      case CalculatorKey.nine:
        machine._message =
            'P-${machine.programCapacity.toString().padLeft(2, "0")}   r-${machine.storageCount.toString().padLeft(2, "0")}';
      case CalculatorKey.enter:
        machine.stack.push(machine.stack.last);
        machine._canStore = true;
      case CalculatorKey.power:
        return machine._result(sqrt(x));
      case CalculatorKey.reciprocal:
        return machine._result(exp(x));
      case CalculatorKey.share:
        return x <= 0 ? machine._error(0) : machine._result(log(x));
      case CalculatorKey.percent:
        return machine._result(x.truncateToDouble());
      case CalculatorKey.change:
        return machine._result(CalculatorNumber.add(x, -x.truncateToDouble()));
      case CalculatorKey.three:
        if (x < 0 || x > 69 || x % 1 != 0) return machine._error(0);
        final value = Iterable<int>.generate(
          x.toInt(),
        ).fold(1.0, (double product, index) => product * (index + 1));
        return machine._result(value);
      case CalculatorKey.periods:
        if (CalculatorNumber.overflows(x * 12)) return machine._error(1);
        machine.registers.periods = x * 12;
        machine.stack.x = machine.registers.periods;
        machine.stack.lift = false;
        machine._canStore = false;
      case CalculatorKey.interest:
        machine.registers.interest = CalculatorNumber.normalize(x / 12);
        machine.stack.x = machine.registers.interest;
        machine.stack.lift = false;
        machine._canStore = false;
      case CalculatorKey.present:
        return machine._cashFlows._enter(_CashEntry.initial);
      case CalculatorKey.payment:
        return machine._cashFlows._enter(_CashEntry.payment);
      case CalculatorKey.future:
        return machine._cashFlows._enter(_CashEntry.repetitions);
      case CalculatorKey.sign || CalculatorKey.exponent:
        final start = machine.calendar.decode(y);
        if (start == null) return machine._error(8);
        if (key == CalculatorKey.exponent) {
          final end = machine.calendar.decode(x);
          if (end == null) return machine._error(8);
          return machine._result(
            end.difference(start).inDays.toDouble(),
            second: machine.calendar.commercialDays(start, end).toDouble(),
          );
        }
        if (x % 1 != 0 || x.abs() > 1000000) return machine._error(8);
        final date = start.add(Duration(days: x.truncate()));
        if (!machine.calendar.supports(date)) return machine._error(8);
        final number = machine.calendar.encode(date);
        if (machine.running) machine.pause = true;
        final digits = number.toStringAsFixed(6);
        machine._message =
            '${digits.substring(0, digits.length - 4)}.${date.year}  ${date.weekday}';
        return machine._result(number, drop: true);
      case CalculatorKey.sum:
        return _accumulate(-1);
      case CalculatorKey.zero ||
          CalculatorKey.one ||
          CalculatorKey.two ||
          CalculatorKey.six ||
          CalculatorKey.decimal:
        final values = Statistics(machine.memory).statistics(key, x);
        final estimate = key == CalculatorKey.one || key == CalculatorKey.two;
        if (!values.$1.isFinite || values.$2?.isFinite == false) {
          return machine._error(2);
        }
        if (estimate) {
          machine.stack.t = machine.stack.z;
          machine.stack.z = y;
        }
        return machine._result(
          values.$1,
          second: values.$2,
          error: 2,
          saveLast: estimate,
        );
      case CalculatorKey.swap || CalculatorKey.clear:
        final match = key == CalculatorKey.swap ? x <= y : x == 0;
        machine._message = match ? '1' : '0';
      case CalculatorKey.run:
        machine.pause = machine.running;
      default:
        return machine._error(4);
    }
    return machine._success();
  }

  Outcome _accumulate(int direction) {
    Statistics(
      machine.memory,
    ).accumulate(machine.stack.x, machine.stack.y, direction);
    machine.stack.last = machine.stack.x;
    machine.stack.x = machine.memory[1];
    machine.stack.lift = false;
    return machine._success();
  }
}
