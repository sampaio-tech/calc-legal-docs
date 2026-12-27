import 'expression.dart';
import 'matrix_value.dart';

final class LinearAlgebra {
  const LinearAlgebra(
    this.precision,
    this.maximumSize, [
    this.format = NumberFormat.standard,
  ]);
  final NumberFormat format;
  final int precision, maximumSize;

  List<DecimalValue> _entries(List<Scalar> values) => values
      .map(
        (value) => value.asDecimal(precision).withPrecision(4 * precision + 4),
      )
      .toList(growable: false);

  Scalar determinant(List<Scalar> entries) =>
      Scalar.precise(_determinant(_entries(entries)).withPrecision(precision));

  DecimalValue _determinant(List<DecimalValue> entries) {
    if (entries.length == 1) return entries.single;
    final size = switch (entries.length) {
      4 => 2,
      9 => 3,
      16 when maximumSize >= 4 => 4,
      _ => throw MathFailure.syntax,
    };
    if (size == 2) return entries[0] * entries[3] - entries[1] * entries[2];
    DecimalValue term(int column) {
      final minor = entries.indexed
          .where((cell) => cell.$1 >= size && cell.$1 % size != column)
          .map((cell) => cell.$2)
          .toList();
      final product = entries[column] * _determinant(minor);
      return column.isEven ? product : -product;
    }

    return Iterable.generate(size, term).reduce((left, right) => left + right);
  }

  String system(List<Scalar> values) {
    final entries = _entries(values);
    final size = switch (entries.length) {
      6 => 2,
      12 => 3,
      20 when maximumSize >= 4 => 4,
      _ => throw MathFailure.syntax,
    };
    List<DecimalValue> matrix(int column) => List.generate(
      size * size,
      (index) =>
          entries[index ~/ size * (size + 1) +
              (index % size == column ? size : index % size)],
    );
    final divisor = _determinant(matrix(-1));
    return Iterable.generate(size, (column) {
      final solution = _determinant(matrix(column)) / divisor;
      return "${'xyzt'[column]}=${_display(solution)}";
    }).join(r',\quad ');
  }

  String _display(DecimalValue number) {
    final value = Scalar.precise(number.withPrecision(precision)).checked();
    if (format.style != NumberStyle.norm) return format.display(value);
    final rounded = value.asDecimal(precision);
    return rounded.fractionTex() ?? format.display(value);
  }

  String cross(List<Scalar> values) {
    final entries = _entries(values);
    if (entries.length != 6) throw MathFailure.syntax;
    DecimalValue component(int index) {
      final next = (index + 1) % 3, last = (index + 2) % 3;
      return entries[next] * entries[3 + last] -
          entries[last] * entries[3 + next];
    }

    return _matrix(List.generate(3, component), 3);
  }

  MatrixValue create(int rows, int columns, List<Scalar> values) {
    final result = MatrixValue(rows, columns, _entries(values));
    result.validate(maximumSize);
    return result;
  }

  MatrixValue normalize(MatrixValue matrix) => matrix.convert((number) {
    final rounded = number.withPrecision(precision);
    final checked = Scalar.precise(rounded).checked();
    return checked.asDecimal(precision);
  });

  Scalar matrixDeterminant(MatrixValue matrix) {
    if (matrix.rows != matrix.columns) throw MathFailure.dimension;
    return Scalar.precise(
      _determinant(matrix.entries).withPrecision(precision),
    ).checked();
  }

  MatrixValue inverse(MatrixValue matrix) {
    final size = matrix.rows;
    if (size != matrix.columns) throw MathFailure.dimension;
    final divisor = _determinant(matrix.entries);
    if (divisor.isZero) throw MathFailure.domain;
    DecimalValue component(int index) {
      if (size == 1) return divisor.power(-1);
      final row = index ~/ size, column = index % size;
      final minor = matrix.entries.indexed
          .where((pair) => pair.$1 ~/ size != column && pair.$1 % size != row)
          .map((pair) => pair.$2)
          .toList();
      final cofactor = _determinant(minor);
      return ((row + column).isEven ? cofactor : -cofactor) / divisor;
    }

    return MatrixValue(size, size, Iterable.generate(size * size, component));
  }

  String display(MatrixValue matrix) => _matrix(matrix.entries, matrix.columns);

  String _matrix(List<DecimalValue> entries, int columns) {
    final rows = Iterable.generate(
      entries.length ~/ columns,
      (index) =>
          entries.skip(index * columns).take(columns).map(_display).join('&'),
    );
    return '\\begin{bmatrix}${rows.join(r'\\')}\\end{bmatrix}';
  }
}
