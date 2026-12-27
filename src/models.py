from dataclasses import dataclass


@dataclass(frozen=True)
class CalculatorModel:
    key: str
    name: str
    image: str
    icon: str
    accent: str
    label: tuple[str, str]
    description: tuple[str, str]
    capabilities: tuple[tuple[str, ...], tuple[str, ...]]
    sequence: str
    result: str
    demonstration: tuple[str, str]


MODELS = (
    CalculatorModel(
        "hp12c", "HP 12C", "classic.webp", "classic-icon.webp", "#d9bd6a",
        ("Financeira · RPN", "Financial · RPN"),
        ("Calcule juros, pagamentos e investimentos com a lógica RPN clássica e registros financeiros separados.",
         "Calculate interest, payments and investments using classic RPN and dedicated financial registers."),
        (("Valor presente e futuro, taxa, prazo e prestação (TVM)", "Fluxo de caixa, VPL e TIR", "Amortização, títulos, depreciação e datas", "Estatística, memória e programas"),
         ("Time value of money: present and future value, rate, term and payment", "Cash flows, NPV and IRR", "Amortization, bonds, depreciation and dates", "Statistics, memory and programs")),
        "200 ENTER 15 % −", "170.00",
        ("Retire 15% de um valor inicial de 200.", "Subtract 15% from an initial value of 200."),
    ),
    CalculatorModel(
        "hp12c-platinum", "HP 12C Platinum", "platinum.webp", "platinum-icon.webp", "#d6d8da",
        ("Financeira · RPN e ALG", "Financial · RPN and ALG"),
        ("Explore as funções financeiras e alterne entre notação RPN e entrada algébrica.",
         "Explore financial functions and switch between RPN and algebraic entry."),
        (("Modos RPN e ALG", "TVM, fluxo de caixa, VPL e TIR", "Amortização, títulos e depreciação", "Estatística e memória de programas"),
         ("RPN and algebraic modes", "TVM, cash flows, NPV and IRR", "Amortization, bonds and depreciation", "Statistics and program memory")),
        "f EEX 8 ÷ 2 ENTER", "4.00",
        ("Ative ALG e divida oito por dois.", "Enable ALG and divide eight by two."),
    ),
    CalculatorModel(
        "hp15c", "HP 15C", "scientific.webp", "scientific-icon.webp", "#9ebbcf",
        ("Científica · RPN", "Scientific · RPN"),
        ("Uma calculadora científica em RPN para matemática, engenharia e programação de operações.",
         "An RPN scientific calculator for mathematics, engineering and programmable operations."),
        (("Potências, raízes, trigonometria e logaritmos", "Números complexos e matrizes", "SOLVE e integração numérica", "Estatística e programas"),
         ("Powers, roots, trigonometry and logarithms", "Complex numbers and matrices", "SOLVE and numerical integration", "Statistics and programs")),
        "9 √x", "3.0000",
        ("Calcule a raiz quadrada de nove.", "Find the square root of nine."),
    ),
    CalculatorModel(
        "ba-ii-plus", "BA II Plus", "business.webp", "business-icon.webp", "#c6ad55",
        ("Financeira · CPT", "Financial · CPT"),
        ("Use planilhas financeiras para analisar pagamentos, fluxo de caixa e outras decisões de negócio.",
         "Use financial worksheets to analyze payments, cash flows and business calculations."),
        (("TVM, amortização e fluxo de caixa", "VPL, TIR, títulos e depreciação", "Conversão de juros e ponto de equilíbrio", "Regressão e estatística"),
         ("TVM, amortization and cash flows", "NPV, IRR, bonds and depreciation", "Interest conversion and break-even", "Regression and statistics")),
        "498 + 7 % =", "532.86",
        ("Aplique um acréscimo de 7% a 498.", "Apply a 7% increase to 498."),
    ),
    CalculatorModel(
        "scientific-991", "Scientific 991", "profiles.webp", "profiles-icon.webp", "#b9a9d6",
        ("Científica · Expressões", "Scientific · Expressions"),
        ("Veja expressões matemáticas, escolha perfis de teclado e use ferramentas científicas para estudar.",
         "Work with mathematical expressions, keyboard profiles and scientific tools for learning."),
        (("Perfis ES Plus, EX e CW disponíveis no app", "Frações, equações, inequações, derivadas e integrais", "Matrizes, vetores e números complexos", "Probabilidade, funções, tabelas e gráficos"),
         ("ES Plus, EX and CW profiles in the app", "Fractions, equations, inequalities, derivatives and integrals", "Matrices, vectors and complex numbers", "Probability, functions, tables and graphs")),
        "sin(30)", "0.5",
        ("Em graus (DEG), calcule o seno de 30 graus.", "In degree mode (DEG), evaluate sine of 30 degrees."),
    ),
)


def localized(value: tuple[str, str], language: str) -> str:
    return value[0 if language == "pt-BR" else 1]
