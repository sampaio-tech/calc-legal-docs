import 'package:flutter_core_modules/flutter_core_modules.dart' show Either;

import '../entities/calculator_session.dart';
import '../repositories/session_repository.dart';

class ManageSession {
  ManageSession(this._repository);
  final SessionRepository _repository;
  CalculatorSession? _pending;
  Future<Either<SessionFailure, void>>? _writing;

  Either<SessionFailure, CalculatorSession?> load() => _repository.load();

  Future<Either<SessionFailure, void>> save(CalculatorSession session) {
    _pending = session;
    return _writing ??= _flush();
  }

  Future<Either<SessionFailure, void>> _flush() async {
    final session = _pending!;
    _pending = null;
    final result = await _repository.save(session);
    if (_pending != null) return _flush();
    _writing = null;
    return result;
  }
}
