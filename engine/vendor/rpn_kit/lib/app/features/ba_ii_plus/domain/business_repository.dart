import 'package:flutter_core_modules/flutter_core_modules.dart' show Either;

import 'business_engine.dart';

enum BusinessStorageFailure { invalid, unavailable }

abstract interface class BusinessRepository {
  Either<BusinessStorageFailure, BusinessEngine> load();
  Future<Either<BusinessStorageFailure, void>> save(BusinessEngine engine);
}
