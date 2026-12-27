import 'workbench.dart';

final class KeyFace {
  const KeyFace(
    this.label, [
    this.primary = '',
    this.shift = '',
    this.alpha = '',
  ]);
  final String label, primary, shift, alpha;
  String get normal => primary.isEmpty ? label : primary;
  String command(Modifier modifier) => switch (modifier) {
    Modifier.shift when shift.isNotEmpty => shift,
    Modifier.alpha when alpha.isNotEmpty => alpha,
    _ => normal,
  };
  static const numbers = [
    KeyFace('7', '', 'const'),
    KeyFace('8', '', 'conv'),
    KeyFace('9', '', 'limit('),
    KeyFace('DEL', '', 'copy'),
    KeyFace('AC', '', 'paste'),
    KeyFace('4', '', 'det('),
    KeyFace('5', '', 'dot('),
    KeyFace('6', '', 'system('),
    KeyFace('×', '', 'nPr(', 'gcd('),
    KeyFace('÷', '', 'nCr(', 'lcm('),
    KeyFace('1', '', 'mean('),
    KeyFace('2', '', 'i'),
    KeyFace('3', '', 'sd('),
    KeyFace('+', '', 'polar(', 'ceil('),
    KeyFace('−', '', 'arg(', 'floor('),
    KeyFace('0', '', '<', '≤'),
    KeyFace('.', '', '>', '≥'),
    KeyFace('×10ˣ', 'E', 'π', 'e'),
    KeyFace('Ans', '', 'PreAns'),
    KeyFace('=', 'evaluate', 'solve', '='),
  ];
  static List<KeyFace> numeric(Profile profile) => numbers
      .map((face) {
        if (profile.divisorsAreExtra &&
            (face.alpha == 'gcd(' || face.alpha == 'lcm(')) {
          return KeyFace(face.label, face.primary, face.shift);
        }
        if (profile.previousAnswerIsExtra && face.label == 'Ans') {
          return const KeyFace('Ans');
        }
        if (face.label == '=' && !profile.supports(ScientificTool.equations)) {
          return const KeyFace('=', 'evaluate');
        }
        final replacement = switch (face.shift) {
          'det(' when !profile.supports(ScientificTool.matrices) => 'median(',
          'dot(' when !profile.supports(ScientificTool.vectors) => 'sample(',
          'system(' when !profile.supports(ScientificTool.equations) => 'Rnd(',
          'i' when !profile.supports(ScientificTool.complex) => 'abs(',
          'arg(' when !profile.supports(ScientificTool.complex) => 'max(',
          'polar(' when !profile.supports(ScientificTool.complex) => 'min(',
          'solve' when !profile.hasSolverShortcut => 'Rnd(',
          'limit(' => 'log(',
          _ => face.shift,
        };
        if (!profile.supports(ScientificTool.inequalities) &&
            (face.label == '0' || face.label == '.')) {
          return KeyFace(
            face.label,
            face.primary,
            face.label == '0' ? 'floor(' : 'ceil(',
          );
        }
        return replacement == face.shift
            ? face
            : KeyFace(face.label, face.primary, replacement, face.alpha);
      })
      .toList(growable: false);

  static const angles = [
    KeyFace('(−)', '−', 'abs('),
    KeyFace('° ′ ″', 'dms', '!'),
    KeyFace('hyp', 'hyper', '%'),
    KeyFace('sin', 'sin(', 'asin(', 'sinh('),
    KeyFace('cos', 'cos(', 'acos(', 'cosh('),
    KeyFace('tan', 'tan(', 'atan(', 'tanh('),
  ];
  static const powers = [
    KeyFace('a/b', '/', 'mod('),
    KeyFace('√', 'sqrt(', 'cbrt('),
    KeyFace('x²', '²', '³'),
    KeyFace('xʸ', '^', 'root('),
    KeyFace('log', 'log(', '10^'),
    KeyFace('ln', 'ln(', 'exp('),
  ];
  static const memory = [
    KeyFace('RCL', 'M', 'store'),
    KeyFace('ENG', 'eng', 'i'),
    KeyFace('(', '(', '%'),
    KeyFace(')', ')', ',', 'x'),
    KeyFace('S⇔D', 'format', 'fraction'),
    KeyFace('M+', 'add', 'subtract', 'M'),
  ];
  static List<KeyFace> scientific(Profile profile) {
    final modern = profile.family == Family.cw;
    final navigation = [
      const KeyFace('SHIFT'),
      const KeyFace('ALPHA'),
      const KeyFace('◀', 'left'),
      const KeyFace('▶', 'right'),
      KeyFace(switch (profile.family) {
        Family.cw => 'HOME',
        Family.es => 'MODE',
        Family.ex => 'MENU',
      }, 'catalog'),
      const KeyFace('DRG', 'angle'),
    ];
    final tools = [
      KeyFace(
        profile.advancedKeys ? 'CALC' : 'Abs',
        profile.advancedKeys ? 'at(' : 'abs(',
        profile.hasSolverShortcut ? 'solve' : 'Rnd(',
        profile.supports(ScientificTool.equations) ? '=' : '',
      ),
      KeyFace(
        profile.advancedKeys ? '∫dx' : 'x³',
        profile.advancedKeys ? 'integral(' : '³',
        profile.advancedKeys ? 'diff(' : 'cbrt(',
      ),
      KeyFace(
        'x',
        '',
        profile.supports(ScientificTool.summation) ? 'sum(' : '',
      ),
      KeyFace(
        'π',
        '',
        profile.supports(ScientificTool.product) ? 'product(' : '',
      ),
      const KeyFace('x⁻¹', '⁻¹', '!'),
      const KeyFace('logₐ', 'log(', ','),
    ];
    final registers = profile.supports(ScientificTool.complex)
        ? memory
        : memory.map(
            (face) =>
                face.label == 'ENG' ? const KeyFace('ENG', 'eng', '%') : face,
          );
    return [
      ...navigation,
      if (!modern) ...tools,
      ...powers,
      if (modern) ...tools,
      if (profile.family == Family.ex) ...registers,
      ...angles,
      if (profile.family != Family.ex) ...registers,
    ];
  }
}
