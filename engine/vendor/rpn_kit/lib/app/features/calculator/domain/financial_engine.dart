import 'package:flutter_core_modules/flutter_core_modules.dart' show Either;

import 'entities/calculator_key.dart';
import 'entities/calculator_session.dart';
import 'entities/display.dart';

typedef Outcome = Either<CalculationError, Display>;

enum KeyHold { step, back, forwardReview, backwardReview, mantissa }

abstract interface class FinancialHistory {
  List<Calculation> get entries;
  void restore(List<Calculation> entries);
}

abstract interface class FinancialEngine {
  Reading get reading;
  FinancialHistory get history;
  CalculatorSession snapshot();
  Reading recall(Calculation calculation);
  bool get running;
  bool get pause;
  KeyHold? holdFor(CalculatorKey key);
  Display preview(KeyHold hold);
  Outcome review(KeyHold hold);
  Outcome release(KeyHold hold);
  Outcome advance();
  Outcome call(CalculatorKey key);
}
