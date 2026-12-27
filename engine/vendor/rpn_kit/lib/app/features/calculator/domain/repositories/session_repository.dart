import 'package:flutter_core_modules/flutter_core_modules.dart' show Either;

import '../entities/calculator_session.dart';

enum SessionFailure { invalid, unavailable }

abstract interface class SessionRepository {
  Either<SessionFailure, CalculatorSession?> load();
  Future<Either<SessionFailure, void>> save(CalculatorSession session);
}
