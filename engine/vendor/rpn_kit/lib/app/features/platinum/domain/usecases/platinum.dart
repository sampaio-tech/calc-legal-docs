part of 'platinum_engine.dart';

final class PlatinumOperations {
  PlatinumOperations(this.machine);
  final PlatinumEngine machine;
  PlatinumSession? undo;

  List<String> get indicators => [
    switch (machine.mode) {
      ReversePolish() => 'RPN',
      Algebraic() => 'ALG',
    },
    if (machine.mode case Algebraic(
      groups: final groups,
    ) when groups.isNotEmpty)
      '( )',
    if (undo != null) '↶',
  ];

  Outcome execute(String prefix, CalculatorKey key) {
    final previous = undo;
    undo = null;
    switch ((prefix, key)) {
      case ('f', CalculatorKey.exponent || CalculatorKey.sign):
        machine.mode = key == CalculatorKey.exponent
            ? const Algebraic()
            : const ReversePolish();
        machine._entry = '';
        machine.stack.lift = true;
        return machine._success();
      case ('g', CalculatorKey.divide):
        if (previous != null) SessionMemory(machine).restoreRegisters(previous);
        return machine._success();
      case ('g', CalculatorKey.subtract):
        undo = SessionMemory(machine).capture(forUndo: true);
        return _backspace();
      case ('', CalculatorKey.clear):
        undo = SessionMemory(machine).capture(forUndo: true);
        if (machine.mode case Algebraic(
          :final pending,
          :final groups,
          :final cleared,
        )) {
          machine.mode = cleared
              ? const Algebraic()
              : Algebraic(pending: pending, groups: groups, cleared: true);
        }
        return machine._standard(prefix, key);
      case (
        'f',
        CalculatorKey.clear || CalculatorKey.step || CalculatorKey.swap,
      ):
        undo = SessionMemory(machine).capture(forUndo: true);
        if (machine.mode is Algebraic) machine.mode = const Algebraic();
        return machine._standard(prefix, key);
      case ('g', CalculatorKey.multiply):
        machine._entry = '';
        final value = machine.stack.x;
        final result = machine._result(
          CalculatorNumber.multiply(value, value),
          saveLast: machine.mode is ReversePolish,
        );
        if (result case Right(value: Reading(:final number))) {
          machine.history.add(
            '(${machine.history.formatOperand(value)})²',
            machine.stack.x,
            number,
          );
        }
        return result;
      case ('g', CalculatorKey.add):
        machine._entry = '';
        final stack = machine.stack;
        if (machine.mode is Algebraic) {
          final last = stack.last;
          stack.last = stack.x;
          stack.x = last;
        } else {
          stack.push(stack.last);
        }
        machine._canStore = true;
        return machine._success();
      case ('g', CalculatorKey.enter):
        return switch (machine.mode) {
          Algebraic mode => _evaluate(mode),
          ReversePolish() => machine._success(),
        };
    }
    return switch (machine.mode) {
      ReversePolish() => machine._standard(prefix, key),
      Algebraic mode => _algebraic(mode, prefix, key),
    };
  }

  Outcome _backspace() {
    final entry = machine._entry;
    if (entry.isEmpty) return machine._standard('', CalculatorKey.clear);
    final shortened = switch (entry.split('E')) {
      [final mantissa, final exponent]
          when machine._exponentDigits == ExponentDigits.two =>
        '${mantissa}E${exponent.startsWith('-') ? '-' : ''}0${exponent[exponent.length - 2]}',
      [final mantissa, _] => mantissa,
      _ => entry.substring(0, entry.length - 1),
    };
    machine._entry = shortened == '-' ? '' : shortened;
    machine.stack.x = double.tryParse(machine._entry) ?? 0;
    machine.stack.lift = machine._entry.isNotEmpty;
    machine._exponentDigits = shortened.contains('E')
        ? ExponentDigits.one
        : ExponentDigits.none;
    return machine._success();
  }

  Outcome _algebraic(Algebraic mode, String prefix, CalculatorKey key) {
    final stack = machine.stack;
    if (mode.cleared) {
      machine.mode = Algebraic(pending: mode.pending, groups: mode.groups);
    }
    if (prefix == 'g' && key == CalculatorKey.store) {
      if (mode.groups.length >= Algebraic.maximumDepth) {
        return machine._error(4);
      }
      machine.mode = Algebraic(
        groups: List.unmodifiable([...mode.groups, mode.pending]),
      );
      machine._entry = '';
      stack.lift = false;
      return machine._success();
    }
    if (prefix == 'g' && key == CalculatorKey.recall) {
      if (mode.groups.isEmpty) return machine._success();
      return _evaluate(mode, closeGroup: true);
    }
    if (prefix.isEmpty &&
        (Algebraic.operators.contains(key) || key == CalculatorKey.enter)) {
      return _evaluate(mode, next: key == CalculatorKey.enter ? null : key);
    }
    if (prefix.isEmpty && key == CalculatorKey.percent) {
      final base = switch (mode.pending) {
        (
          left: final left,
          operator: CalculatorKey.add || CalculatorKey.subtract,
        ) =>
          left,
        _ => 1.0,
      };
      machine._entry = '';
      final percentage = stack.x;
      final result = machine._result(
        CalculatorNumber.multiply(base, percentage) / 100,
        saveLast: false,
      );
      if (result case Right(value: Reading(:final number))) {
        machine.history.add('$base × $percentage%', stack.x, number);
      }
      return result;
    }
    final typing =
        prefix.isEmpty &&
        (key.isDigit ||
            key == CalculatorKey.decimal ||
            key == CalculatorKey.exponent);
    if (typing && machine._entry.isEmpty) {
      if (mode.pending == null && mode.groups.isEmpty) {
        stack.last = stack.x;
      } else {
        stack.lift = false;
      }
    }
    final last = stack.last;
    final result = machine._standard(prefix, key);
    stack.last = last;
    return result;
  }

  Outcome _evaluate(
    Algebraic mode, {
    CalculatorKey? next,
    bool closeGroup = false,
  }) {
    final stack = machine.stack;
    final finish = next == null && !closeGroup;
    final operations = [
      mode.pending,
      if (finish) ...mode.groups.reversed,
    ].nonNulls;
    final result = operations.fold(
      (value: stack.x, expression: machine.history.formatOperand(stack.x)),
      (current, operation) {
        if (current.value.isNaN || CalculatorNumber.overflows(current.value)) {
          return current;
        }
        final left = machine.history.formatOperand(operation.left);
        final value = machine._arithmetic(
          operation.left,
          current.value,
          operation.operator.label,
        );
        return (
          value: value.abs() < CalculatorNumber.minimum ? 0.0 : value,
          expression:
              '($left ${operation.operator.label} ${current.expression})',
        );
      },
    );
    if (result.value.isNaN) return machine._error(0);
    machine._entry = '';
    if (CalculatorNumber.overflows(result.value)) {
      machine.mode = const Algebraic();
      final outcome = machine._result(result.value, saveLast: false);
      machine.history.add(result.expression, stack.x, machine.reading.number);
      return outcome;
    }
    machine._canStore = true;
    stack.x = CalculatorNumber.normalize(result.value);
    stack.lift = finish;
    machine.mode = switch (next) {
      final CalculatorKey operator => Algebraic(
        pending: (left: stack.x, operator: operator),
        groups: mode.groups,
      ),
      null when closeGroup => Algebraic(
        pending: mode.groups.last,
        groups: List.unmodifiable(mode.groups.take(mode.groups.length - 1)),
      ),
      null => const Algebraic(),
    };
    if (operations.isNotEmpty) {
      machine.history.add(result.expression, stack.x, machine.reading.number);
    }
    return machine._success();
  }
}
