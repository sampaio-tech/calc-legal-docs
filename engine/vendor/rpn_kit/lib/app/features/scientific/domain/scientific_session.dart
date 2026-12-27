import 'package:flutter_core_modules/flutter_core_modules.dart' show Either;

import '../../calculator/domain/entities/display.dart';
import 'scientific_key.dart';

enum ScientificFailure { engine, restore, save }

typedef ScientificFrame = ({
  Reading reading,
  bool running,
  int delay,
  String memory,
});

abstract interface class ScientificSession {
  Future<Either<ScientificFailure, ScientificFrame>> start();
  String? previewStep();
  Either<ScientificFailure, ScientificFrame> advance([ScientificKey? key]);
  Future<Either<ScientificFailure, void>> save(String memory);
  Future<Either<ScientificFailure, void>> clear();
  void dispose();
}
