import 'expression.dart';

enum MatrixRegister {
  first('MatA'),
  second('MatB'),
  third('MatC'),
  fourth('MatD'),
  answer('MatAns');

  const MatrixRegister(this.label);
  final String label;
  static final named = Map<String, MatrixRegister>.unmodifiable(
    Map.fromEntries(
      values.map((register) => MapEntry(register.label, register)),
    ),
  );
}

sealed class MatrixOperand {
  const MatrixOperand();
}

final class MatrixScalar extends MatrixOperand {
  const MatrixScalar(this.value);
  final Scalar value;
}

final class MatrixValue extends MatrixOperand {
  MatrixValue(this.rows, this.columns, Iterable<DecimalValue> values)
    : entries = List.unmodifiable(values) {
    if (rows < 1 ||
        columns < 1 ||
        rows > 4 ||
        columns > 4 ||
        entries.length != rows * columns) {
      throw MathFailure.dimension;
    }
  }
  final int rows, columns;
  final List<DecimalValue> entries;
  DecimalValue at(int row, int column) => entries[row * columns + column];
  String get size => '$rows × $columns';
  void validate(int maximum) {
    if (rows > maximum || columns > maximum) throw MathFailure.dimension;
  }

  MatrixValue convert(DecimalValue Function(DecimalValue value) transform) =>
      MatrixValue(rows, columns, entries.map(transform));
  MatrixValue transpose() => MatrixValue(
    columns,
    rows,
    Iterable.generate(
      entries.length,
      (index) => at(index % rows, index ~/ rows),
    ),
  );
  MatrixValue combine(MatrixValue other, {required bool subtract}) {
    if (rows != other.rows || columns != other.columns) {
      throw MathFailure.dimension;
    }
    return MatrixValue(
      rows,
      columns,
      entries.indexed.map(
        (pair) => subtract
            ? pair.$2 - other.entries[pair.$1]
            : pair.$2 + other.entries[pair.$1],
      ),
    );
  }

  MatrixValue multiply(MatrixValue other) {
    if (columns != other.rows) throw MathFailure.dimension;
    DecimalValue component(int index) {
      final row = index ~/ other.columns, column = index % other.columns;
      return Iterable.generate(
        columns,
        (position) => at(row, position) * other.at(position, column),
      ).reduce((left, right) => left + right);
    }

    return MatrixValue(
      rows,
      other.columns,
      Iterable.generate(rows * other.columns, component),
    );
  }
}
