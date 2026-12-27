part of 'platinum_engine.dart';

class Program {
  Program(this.machine);
  final PlatinumEngine machine;
  final _instructions = <ProgramInstruction>[];
  int _line = 0;
  int get cashCapacity => PlatinumSession.availableFlows(_instructions.length);
  int get storageCount => min(20, cashCapacity);
  int get capacity => PlatinumSession.programCapacity(_instructions.length);
  int get resumeOffset => _line == capacity ? 0 : _line;
  void interrupt() {
    _line = resumeOffset;
    machine.pause = false;
    machine._running = false;
  }

  void rewind() => _line = 0;
  void skip() => _line = min(_line + 1, capacity);
  Outcome previous() {
    _line = (_line + capacity) % (capacity + 1);
    return _showLine();
  }

  ProgramLine preview({required bool backward}) {
    final target = backward
        ? (_line + capacity) % (capacity + 1)
        : (_line + 1) % (capacity + 1);
    return _lineAt(target);
  }

  Outcome _showLine() => Right(_lineAt(_line));
  ProgramLine _lineAt(int position) {
    if (position == 0) return const ProgramLine(0, '');
    final instruction = position > _instructions.length
        ? const Branch(0)
        : _instructions[position - 1];
    return ProgramLine(position, switch (instruction) {
      Branch(:final target) =>
        '43,33 ${target.toString().padLeft(PlatinumSession.addressWidth, "0")}',
      KeyInstruction(:final code) => code,
    });
  }

  Outcome _jump(CalculatorKey key) {
    final prefix = machine._prefix;
    if (key == CalculatorKey.decimal && prefix == 'GTO') {
      machine._prefix = 'GTO.';
      return machine._success();
    }
    if (!key.isDigit) return machine._error(4);
    final address = prefix.split(' ');
    final digits = (address.length == 1 ? '' : address.last) + key.label;
    if (digits.length < PlatinumSession.addressWidth) {
      machine._prefix = '${address.first} $digits';
      return machine._success();
    }
    final target = int.parse(digits);
    if (target > PlatinumSession.programLimit) return machine._error(4);
    machine._prefix = '';
    if (machine._recording && !prefix.startsWith('GTO.')) {
      return _insert(Branch(target));
    }
    if (target > capacity) return machine._error(4);
    machine._entry = '';
    _line = machine._recording ? target : max(0, target - 1);
    return machine._recording ? _showLine() : machine._success();
  }

  Outcome _insert(ProgramInstruction instruction) {
    if (_line >= PlatinumSession.programLimit) return machine._error(4);
    final previousCount = cashCapacity;
    if (_line >= _instructions.length) {
      _instructions.addAll(
        List.filled(_line - _instructions.length, const Branch(0)),
      );
      _instructions.add(instruction);
    } else {
      _instructions[_line] = instruction;
    }
    if (cashCapacity < previousCount) {
      machine._cashFlows.releaseSlot(previousCount);
    }
    _line++;
    return _showLine();
  }

  Outcome _record(CalculatorKey key) {
    if (machine._prefix.startsWith('GTO')) return _jump(key);
    final prefix = machine._prefix;
    machine._prefix = '';
    switch ((prefix, key)) {
      case ('g', CalculatorKey.roll):
        machine._prefix = 'GTO';
        return machine._success();
      case ('f', CalculatorKey.clear || CalculatorKey.enter):
        return _showLine();
      case ('f', CalculatorKey.roll):
        _instructions.clear();
        rewind();
        return _showLine();
      case ('g', CalculatorKey.nine):
        return machine._shifted._blue(key);
      case ('g', CalculatorKey.step):
        return previous();
      case ('', CalculatorKey.step):
        _line = (_line + 1) % (capacity + 1);
        return _showLine();
      case ('', CalculatorKey.store || CalculatorKey.recall):
        machine._prefix = key.label;
        return machine._success();
      case ('STO' || 'RCL', CalculatorKey.decimal):
        machine._prefix = '$prefix.';
        return machine._success();
      case (
        'STO',
        CalculatorKey.add ||
            CalculatorKey.subtract ||
            CalculatorKey.multiply ||
            CalculatorKey.divide,
      ):
        machine._prefix = prefix + key.label;
        return machine._success();
      case ('STO', CalculatorKey.exponent):
        return machine._error(4);
      default:
        return _insert(KeyInstruction(prefix, key));
    }
  }

  Outcome _haltAtOrigin() {
    machine._entry = '';
    rewind();
    machine._running = false;
    return machine._success();
  }

  Outcome _afterInstruction(Outcome result) {
    if (result is Left || machine.pause || _line != capacity) return result;
    return _haltAtOrigin();
  }

  void _endEntry() {
    machine._platinum.undo = null;
    machine._entry = '';
  }

  Outcome advance() {
    machine.pause = false;
    machine._message = '';
    if (_line >= _instructions.length) {
      machine._platinum.undo = null;
      return _haltAtOrigin();
    }
    switch (_instructions[_line++]) {
      case Branch(:final target):
        _endEntry();
        if (target > capacity) return machine._error(4);
        _line = max(0, target - 1);
        if (target == 0) machine._running = false;
        return machine._success();
      case KeyInstruction(prefix: '', key: CalculatorKey.run):
        _endEntry();
        interrupt();
        return machine._success();
      case KeyInstruction(prefix: 'g', :final key)
          when key == CalculatorKey.swap || key == CalculatorKey.clear:
        _endEntry();
        final matches = key == CalculatorKey.swap
            ? machine.stack.x <= machine.stack.y
            : machine.stack.x == 0;
        if (!matches) skip();
        return _afterInstruction(machine._success());
      case KeyInstruction(:final prefix, :final key):
        return _afterInstruction(machine._execute(prefix, key));
    }
  }
}
