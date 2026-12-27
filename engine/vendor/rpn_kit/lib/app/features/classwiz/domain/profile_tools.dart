part of 'workbench.dart';

enum ScientificTool {
  general,
  equations,
  inequalities,
  calculus,
  summation,
  product,
  previousAnswer,
  matrices,
  vectors,
  complex,
  bases,
  distributions,
  quartics,
  extras;

  static const _basic = {general};
  static const _equation = {..._basic, equations, inequalities};
  static const _standardEs = {
    ..._basic,
    equations,
    calculus,
    summation,
    matrices,
    vectors,
    complex,
    bases,
  };
  static const _standard = {..._standardEs, product};
  static const _extended = {..._standard, inequalities, distributions};
  static const _standardEx = {
    ..._standardEs,
    inequalities,
    distributions,
    quartics,
  };
  static const _modern = {..._standardEx, product};

  static Set<ScientificTool> forProfile(Profile profile) => switch (profile) {
    Profile.classic || Profile.standard || Profile.africa => _standardEs,
    Profile.school ||
    Profile.schoolB ||
    Profile.basicLatin => const {..._basic, previousAnswer},
    Profile.south => const {..._basic, previousAnswer, bases},
    Profile.southAdvanced => const {
      ..._standardEs,
      previousAnswer,
      inequalities,
      distributions,
    },
    Profile.advanced ||
    Profile.advancedB ||
    Profile.canada ||
    Profile.vietnam => const {..._extended, previousAnswer},
    Profile.indonesia => _extended,
    Profile.equation => _equation,
    Profile.arabicEquation => const {..._equation, quartics},
    Profile.singapore => const {..._basic, equations, bases, quartics},
    Profile.australian || Profile.australianSecond => const {
      ..._basic,
      distributions,
      complex,
      product,
      summation,
      previousAnswer,
      vectors,
    },
    Profile.germany => const {
      ..._basic,
      distributions,
      bases,
      summation,
      product,
    },
    Profile.ex ||
    Profile.standardEx ||
    Profile.central ||
    Profile.arabic ||
    Profile.standardArabic ||
    Profile.latinEx ||
    Profile.latinStandard ||
    Profile.cw ||
    Profile.standardCw ||
    Profile.malaysia ||
    Profile.extended => _standardEx,
    Profile.germanAdvanced => _modern,
    Profile.la || Profile.latinCw => const {..._standardEx, previousAnswer},
    Profile.basic ||
    Profile.latin ||
    Profile.solar ||
    Profile.compact ||
    Profile.basicA ||
    Profile.esLatin ||
    Profile.esBrazil ||
    Profile.basicEx ||
    Profile.solarEx ||
    Profile.compactEx ||
    Profile.basicCentral ||
    Profile.solarCentral ||
    Profile.compactCentral ||
    Profile.britain ||
    Profile.britainSolar ||
    Profile.germanBasic ||
    Profile.germanSolar ||
    Profile.arabicBasic ||
    Profile.latinCompact ||
    Profile.basicCw ||
    Profile.solarCw ||
    Profile.compactCw ||
    Profile.latinSmall ||
    Profile.britishCw ||
    Profile.britishSolar => _basic,
  };
}
