part of 'press_key.dart';

class Program {
  Program(this.machine);
  final PressKey machine;
  final _instructions = <ProgramInstruction>[];
  int _line = 0;
  int get storageCount => 20 - max(0, (_instructions.length - 8 + 6) ~/ 7);
  int get capacity => 8 + 7 * (20 - storageCount);
  void rewind() => _line = 0;
  int get _executionLine => _line == 0 ? 1 : _line;
  int get _previousLine => _line == 0 ? capacity : _line - 1;

  void _move(int target) {
    _line = target % (capacity + 1);
    if (_line != 0 || machine.pause) return;
    if (machine._running) machine._entry = '';
    machine._running = false;
  }

  Outcome previous() {
    _line = _previousLine;
    return _showLine();
  }

  ProgramLine preview({required bool backward}) {
    return _lineAt(backward ? _previousLine : _executionLine);
  }

  Outcome _showLine() => Right(_lineAt(_line));
  ProgramLine _lineAt(int position) {
    final instruction = switch (position) {
      0 => '',
      final line when line > _instructions.length => const Branch(0).code,
      final line => _instructions[line - 1].code,
    };
    return ProgramLine(position, instruction);
  }

  Outcome _jump(CalculatorKey key) {
    final prefix = machine._prefix;
    if (key == CalculatorKey.decimal && prefix == 'GTO') {
      machine._prefix = 'GTO.';
      return machine._success();
    }
    if (!key.isDigit) return machine._error(4);
    if (prefix == 'GTO' || prefix == 'GTO.') {
      machine._prefix = '$prefix ${key.index}';
      return machine._success();
    }
    final target = int.parse(prefix.split(' ').last) * 10 + key.index;
    machine._prefix = '';
    if (machine._recording && !prefix.startsWith('GTO.')) {
      return _insert(Branch(target));
    }
    if (target > capacity) return machine._error(4);
    _line = target;
    machine._entry = '';
    return machine._recording ? _showLine() : machine._success();
  }

  Outcome _insert(ProgramInstruction instruction) {
    if (_line >= 99) return machine._error(4);
    final previousCount = storageCount;
    if (_line >= _instructions.length) {
      _instructions.addAll(
        List.filled(_line - _instructions.length, const Branch(0)),
      );
      _instructions.add(instruction);
    } else {
      _instructions[_line] = instruction;
    }
    if (storageCount < previousCount) machine.memory[storageCount] = 0;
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
        machine.registers.compoundStub = !machine.registers.compoundStub;
        return _showLine();
      default:
        return _insert(KeyInstruction(prefix, key));
    }
  }

  Outcome advance() {
    final finishingPause = machine.pause && _line == 0;
    machine.pause = false;
    machine._message = '';
    if (finishingPause) {
      machine._running = false;
      return machine._success();
    }
    final continuous = machine.running;
    _line = _executionLine;
    if (_line > _instructions.length) {
      machine._entry = '';
      _move(0);
      return machine._success();
    }
    switch (_instructions[_line - 1]) {
      case Branch(:final target):
        machine._entry = '';
        if (target > capacity && !(continuous && target == capacity + 1)) {
          if (!continuous) _move(_line + 1);
          return machine._error(4);
        }
        _move(target);
      case KeyInstruction(prefix: '', key: CalculatorKey.run):
        machine._entry = '';
        machine._running = false;
        _move(_line + 1);
      case KeyInstruction(prefix: 'g', :final key)
          when key == CalculatorKey.swap || key == CalculatorKey.clear:
        machine._entry = '';
        final matches = key == CalculatorKey.swap
            ? machine.stack.x <= machine.stack.y
            : machine.stack.x == 0;
        _move(_line + (matches ? 1 : 2));
      case KeyInstruction(:final prefix, :final key):
        final outcome = machine._execute(prefix, key);
        if (continuous && !machine.running) return outcome;
        _move(_line + 1);
        if (outcome is Left) return outcome;
    }
    return machine._success();
  }
}
