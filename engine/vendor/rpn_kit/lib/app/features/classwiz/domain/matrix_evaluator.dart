import 'dart:math';

import 'evaluator.dart';
import 'expression.dart';
import 'linear_algebra.dart';
import 'matrix_value.dart';

final class MatrixEvaluator {
  MatrixEvaluator(this.scalar, this.registers)
    : algebra = LinearAlgebra(
        scalar.precision,
        scalar.maximumSize,
        scalar.format,
      );
  final Evaluator scalar;
  final LinearAlgebra algebra;
  final Map<MatrixRegister, MatrixValue> registers;
  int get workingDigits => 4 * scalar.precision + 4;

  int _size(Scalar value) {
    final size = scalar.integers.integer(value);
    if (size < 1 || size > scalar.maximumSize) throw MathFailure.dimension;
    return size;
  }

  MatrixOperand evaluate(Formula formula) {
    final result = _evaluate(formula);
    if (result is! MatrixValue) return result;
    return algebra
        .normalize(result)
        .convert((entry) => entry.withPrecision(workingDigits));
  }

  MatrixOperand _evaluate(Formula formula) {
    if (!formula.usesMatrix) return MatrixScalar(scalar.evaluate(formula));
    final register = MatrixRegister.named[formula.name];
    if (register != null) {
      if (formula.children.isNotEmpty) throw MathFailure.syntax;
      final stored = registers[register] ?? (throw MathFailure.undefinedMatrix);
      return stored.convert((entry) => entry.withPrecision(workingDigits));
    }
    final arguments = formula.children.map(evaluate).toList();
    if (arguments.every((argument) => argument is MatrixScalar)) {
      final values = arguments
          .cast<MatrixScalar>()
          .map((argument) => argument.value)
          .toList();
      return _scalarArguments(formula.name, values);
    }
    return switch ((formula.name, arguments)) {
      ('group', [MatrixValue value]) => value,
      ('neg', [MatrixValue value]) => value.convert((entry) => -entry),
      ('det', [MatrixValue value]) => MatrixScalar(
        algebra.matrixDeterminant(value),
      ),
      ('abs', [MatrixValue value]) => value.convert((entry) => entry.absolute),
      ('transpose', [MatrixValue value]) => value.transpose(),
      ('inverse', [MatrixValue value]) => algebra.inverse(value),
      ('+' || '-', [MatrixValue left, MatrixValue right]) => left.combine(
        right,
        subtract: formula.name == '-',
      ),
      (
        '*' || 'implicit' || 'multiply',
        [MatrixValue left, MatrixValue right],
      ) =>
        left.multiply(right),
      ('*' || 'implicit', [MatrixScalar factor, MatrixValue value]) => _scale(
        value,
        factor.value,
      ),
      ('*' || 'implicit', [MatrixValue value, MatrixScalar factor]) => _scale(
        value,
        factor.value,
      ),
      ('/', [MatrixValue value, MatrixScalar divisor]) => _scale(
        value,
        const Scalar(1) / divisor.value,
      ),
      ('^', [MatrixValue value, MatrixScalar power]) => _power(
        value,
        scalar.integers.integer(power.value),
      ),
      _ => throw MathFailure.unsupported,
    };
  }

  MatrixOperand _scalarArguments(String operation, List<Scalar> values) {
    if (operation == 'matrix') {
      if (values.length < 3) throw MathFailure.dimension;
      return algebra.create(
        _size(values.first),
        _size(values[1]),
        values.sublist(2),
      );
    }
    if (operation == 'identity' && values.length == 1) {
      final size = _size(values.single);
      return algebra.create(
        size,
        size,
        List.generate(
          size * size,
          (index) => Scalar(index % (size + 1) == 0 ? 1 : 0),
        ),
      );
    }
    if (const {'inverse', 'transpose', 'multiply'}.contains(operation)) {
      final count = operation == 'multiply'
          ? values.length ~/ 2
          : values.length;
      final size = sqrt(count).toInt();
      final left = algebra.create(size, size, values.sublist(0, count));
      return switch (operation) {
        'transpose' => left.transpose(),
        'inverse' => algebra.inverse(left),
        _ => left.multiply(algebra.create(size, size, values.sublist(count))),
      };
    }
    final arguments = values
        .map((value) => Formula(value.asDecimal(scalar.precision).encoded))
        .toList();
    return MatrixScalar(scalar.evaluate(Formula(operation, arguments)));
  }

  MatrixValue _scale(MatrixValue value, Scalar scalarValue) {
    final factor = scalarValue
        .asDecimal(scalar.precision)
        .withPrecision(workingDigits);
    return value.convert((entry) => entry * factor);
  }

  MatrixValue _power(MatrixValue value, int exponent) => switch (exponent) {
    -1 => algebra.inverse(value),
    2 => value.multiply(value),
    3 => value.multiply(value).multiply(value),
    _ => throw MathFailure.unsupported,
  };
}
