/* ============================================================
   Тема «Десятичные и натуральные логарифмы».
   Раздел: Логарифмы (математика).
   ============================================================ */

export default {
  id: "math-log-decimal-natural",

  theory: [
    { t: "h", text: "Десятичный логарифм" },
    {
      t: "definition",
      term: "Десятичный логарифм",
      text: String.raw`Логарифм по основанию 10. Обозначается \(\lg x\): \(\lg x=\log_{10}x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lg x=\log_{10}x`,
      caption: "Определение десятичного логарифма",
      variables: String.raw`\(x>0\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\(\lg 1000=3\), так как \(10^3=1000\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lg 10^n=n`,
      caption: "Логарифм степени десяти",
      variables: String.raw`\(n\in\mathbb{R}\).`,
      conditions: "Основание равно 10.",
      example: String.raw`\(\lg 10^{-2}=-2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lg 1=0,\qquad \lg 10=1`,
      caption: "Базовые значения lg",
      variables: "—",
      conditions: "10⁰ = 1, 10¹ = 10.",
      example: String.raw`\(\lg 1=0\), \(\lg 10=1\).`,
    },
    { t: "h", text: "Натуральный логарифм и число e" },
    {
      t: "definition",
      term: "Натуральный логарифм",
      text: String.raw`Логарифм по основанию \(e\), где \(e\) — иррациональное число, приближённо равное \(2{,}71828\). Обозначается \(\ln x\): \(\ln x=\log_e x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\ln x=\log_e x`,
      caption: "Определение натурального логарифма",
      variables: String.raw`\(x>0\).`,
      conditions: String.raw`\(x>0\), \(e\approx2{,}71828\).`,
      example: String.raw`\(\ln e=1\), так как \(e^1=e\).`,
    },
    {
      t: "definition",
      term: "Число e",
      text: String.raw`Иррациональное число, являющееся основанием натуральных логарифмов: \(e\approx2{,}718281828\ldots\).`,
    },
    {
      t: "formula",
      latex: String.raw`e\approx2{,}71828`,
      caption: "Приближённое значение числа e",
      variables: "—",
      conditions: "e — иррациональное число.",
      example: String.raw`\(\ln e\approx\ln2{,}71828\approx1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\ln e^n=n`,
      caption: "Логарифм степени e",
      variables: String.raw`\(n\in\mathbb{R}\).`,
      conditions: "Основание равно e.",
      example: String.raw`\(\ln e^4=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\ln 1=0,\qquad \ln e=1`,
      caption: "Базовые значения ln",
      variables: "—",
      conditions: String.raw`\(e^0=1\), \(e^1=e\).`,
      example: String.raw`\(\ln 1=0\), \(\ln e=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lg 2\approx0{,}3010,\quad \lg 3\approx0{,}4771,\quad \ln 2\approx0{,}6931,\quad \ln 10\approx2{,}3026`,
      caption: "Часто используемые приближённые значения",
      variables: "—",
      conditions: "Значения округлены до четырёх знаков после запятой.",
      example: String.raw`\(\lg 2\approx0{,}3010\).`,
    },
    { t: "h", text: "Свойства десятичных и натуральных логарифмов" },
    {
      t: "formula",
      latex: String.raw`\lg(xy)=\lg x+\lg y`,
      caption: "Логарифм произведения (lg)",
      variables: String.raw`\(x>0\), \(y>0\).`,
      conditions: "Основание 10.",
      example: String.raw`\(\lg 2+\lg 5=\lg 10=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\ln(xy)=\ln x+\ln y`,
      caption: "Логарифм произведения (ln)",
      variables: String.raw`\(x>0\), \(y>0\).`,
      conditions: "Основание e.",
      example: String.raw`\(\ln 2+\ln 3=\ln 6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lg\frac xy=\lg x-\lg y`,
      caption: "Логарифм частного (lg)",
      variables: String.raw`\(x>0\), \(y>0\).`,
      conditions: "Основание 10.",
      example: String.raw`\(\lg\frac{100}{4}=\lg 100-\lg 4=2-\lg 4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\ln\frac xy=\ln x-\ln y`,
      caption: "Логарифм частного (ln)",
      variables: String.raw`\(x>0\), \(y>0\).`,
      conditions: "Основание e.",
      example: String.raw`\(\ln\frac e2=\ln e-\ln 2=1-\ln 2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lg x^p=p\lg x`,
      caption: "Логарифм степени (lg)",
      variables: String.raw`\(x>0\), \(p\in\mathbb{R}\).`,
      conditions: "Основание 10.",
      example: String.raw`\(\lg 100^2=2\lg 100=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\ln x^p=p\ln x`,
      caption: "Логарифм степени (ln)",
      variables: String.raw`\(x>0\), \(p\in\mathbb{R}\).`,
      conditions: "Основание e.",
      example: String.raw`\(\ln e^3=3\ln e=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`10^{\lg x}=x`,
      caption: "Обратное действие для lg",
      variables: String.raw`\(x>0\).`,
      conditions: "Основное логарифмическое тождество при основании 10.",
      example: String.raw`\(10^{\lg 7}=7\).`,
    },
    {
      t: "formula",
      latex: String.raw`e^{\ln x}=x`,
      caption: "Обратное действие для ln",
      variables: String.raw`\(x>0\).`,
      conditions: "Основное логарифмическое тождество при основании e.",
      example: String.raw`\(e^{\ln 7}=7\).`,
    },
    {
      t: "theorem",
      title: "Логарифм степени основания",
      statement: String.raw`Для любого действительного \(n\): \(\lg 10^n=n\) и \(\ln e^n=n\).`,
      conditions: String.raw`\(n\in\mathbb{R}\).`,
      proof: [
        { t: "p", text: String.raw`По определению \(10^n\) — это число, в которое нужно возвести 10, чтобы получить \(10^n\); показатель равен n. Аналогично для e.` },
      ],
    },
    {
      t: "theorem",
      title: "Обратные действия для lg и ln",
      statement: String.raw`Для \(x>0\): \(10^{\lg x}=x\) и \(e^{\ln x}=x\).`,
      conditions: String.raw`\(x>0\).`,
      proof: [
        { t: "p", text: String.raw`Это основное логарифмическое тождество \(a^{\log_a x}=x\) при \(a=10\) и \(a=e\).` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Число e не равно 3 и не является рациональным: \(e\approx2{,}71828\). Логарифмы \(\lg 0\) и \(\ln 0\) не определены.`,
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=\lg x\) и \(y=\ln x\)`,
      options: {
        data: [
          { fn: "log(x)/log(10)" },
          { fn: "log(x)" },
        ],
        xDomain: [0.1, 10],
        yDomain: [-2, 3],
      },
    },
    {
      t: "p",
      text: "Десятичные логарифмы удобны для чисел вида 10ⁿ, натуральные — в физике, технике и математическом анализе. Оба вида логарифмов подчиняются общим свойствам логарифмов.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "lg — это логарифм по основанию 10, а ln — по основанию e.",
    blocks: [
      {
        t: "p",
        text: "Логарифм по основанию 10 спрашивает: в какую степень возвести 10? Поэтому lg 1000 = 3.",
      },
      {
        t: "p",
        text: "Число e ≈ 2,718 — особая константа. ln x — тот же вопрос, но про основание e.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\lg 1000\).`,
      steps: [
        {
          text: "1000 = 10³.",
          why: "Записали число степенью десяти.",
        },
        {
          text: String.raw`\(\lg 1000=\lg 10^3=3\).`,
          why: "Логарифм степени десяти равен показателю.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\lg 20+\lg 5\).`,
      steps: [
        {
          text: String.raw`\(\lg 20+\lg 5=\lg(20\cdot5)=\lg 100\).`,
          why: "Сумма логарифмов с одинаковым основанием.",
        },
        {
          text: String.raw`\(\lg 100=2\).`,
          why: "10² = 100.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\lg 0{,}01+\ln e^4\).`,
      steps: [
        {
          text: String.raw`\(\lg 0{,}01=\lg 10^{-2}=-2\).`,
          why: "Степень десяти.",
        },
        {
          text: String.raw`\(\ln e^4=4\).`,
          why: "Логарифм степени e.",
        },
        {
          text: "−2 + 4 = 2.",
          why: "Сложили значения.",
        },
      ],
      answer: "2",
    },
  ],

  problems: [
    {
      id: "lg-1",
      statement: String.raw`Вычислите \(\lg 1000\).`,
      hints: [
        String.raw`\(1000=10^3\).`,
        "Логарифм степени десяти равен показателю.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\lg 1000=3.` },
      ],
    },
    {
      id: "lg-2",
      statement: String.raw`Вычислите \(\lg 1\).`,
      hints: [
        "10 в нулевой степени равно 1.",
        String.raw`\(\lg 1=0\).`,
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`\lg 1=0.` },
      ],
    },
    {
      id: "lg-3",
      statement: String.raw`Вычислите \(\ln e\).`,
      hints: [
        "Логарифм по основанию e от самого e.",
        String.raw`\(\ln e=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\ln e=1.` },
      ],
    },
    {
      id: "lg-4",
      statement: String.raw`Вычислите \(\ln 1\).`,
      hints: [
        "Любое ненулевое число в нулевой степени равно 1.",
        String.raw`\(\ln 1=0\).`,
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`\ln 1=0.` },
      ],
    },
    {
      id: "lg-5",
      statement: String.raw`Вычислите \(\lg 0{,}01\).`,
      hints: [
        String.raw`\(0{,}01=10^{-2}\).`,
        "Логарифм степени десяти равен показателю.",
      ],
      answer: "−2",
      check: ["-2", "−2"],
      solution: [
        { t: "formula", latex: String.raw`\lg 0{,}01=\lg 10^{-2}=-2.` },
      ],
    },
    {
      id: "lg-6",
      statement: String.raw`Вычислите \(\lg 20+\lg 5\).`,
      hints: [
        "Сумма логарифмов — логарифм произведения.",
        String.raw`\(\lg(20\cdot5)=\lg 100\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\lg 20+\lg 5=\lg 100=2.` },
      ],
    },
    {
      id: "lg-7",
      statement: String.raw`Вычислите \(\ln e^4-\lg 100\).`,
      hints: [
        String.raw`\(\ln e^4=4\), \(\lg 100=2\).`,
        "Выполните вычитание.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\ln e^4-\lg 100=4-2=2.` },
      ],
    },
    {
      id: "lg-8",
      statement: String.raw`Вычислите \(\lg 50-\lg 5+\ln e^4\).`,
      hints: [
        "Разность логарифмов: lg(50/5) = lg 10.",
        String.raw`\(\lg 10=1\), а \(\ln e^4=4\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`\lg 50-\lg 5=\lg 10=1,\qquad 1+\ln e^4=1+4=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают lg и ln: lg — логарифм по основанию 10, ln — по основанию e.",
    "Считают, что lg 0 или ln 0 определены. Логарифм нуля не существует.",
    String.raw`Считают \(e=3\) или рациональным числом. На самом деле \(e\approx2{,}71828\), и это иррациональное число.`,
    String.raw`Применяют \(\lg(x+y)=\lg x+\lg y\). Свойство относится к произведению.`,
    String.raw`Путают \(\lg 1=0\) и \(\lg 10=1\).`,
    String.raw`Забывают, что \(\lg 10^n=n\) и \(\ln e^n=n\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Понятие или правило", "Запись"],
    rows: [
      ["Десятичный логарифм", String.raw`\(\lg x=\log_{10}x\)`],
      ["Натуральный логарифм", String.raw`\(\ln x=\log_e x\), \(e\approx2{,}71828\)`],
      ["Логарифм степени 10", String.raw`\(\lg 10^n=n\)`],
      ["Логарифм степени e", String.raw`\(\ln e^n=n\)`],
      ["Базовые значения", String.raw`\(\lg 1=0,\ \lg 10=1,\ \ln 1=0,\ \ln e=1\)`],
      ["Произведение", String.raw`\(\lg(xy)=\lg x+\lg y\), \(\ln(xy)=\ln x+\ln y\)`],
      ["Частное", String.raw`\(\lg\frac xy=\lg x-\lg y\), \(\ln\frac xy=\ln x-\ln y\)`],
      ["Степень", String.raw`\(\lg x^p=p\lg x\), \(\ln x^p=p\ln x\)`],
      ["Обратное действие", String.raw`\(10^{\lg x}=x\), \(e^{\ln x}=x\)`],
    ],
  },

  cards: [
    {
      id: "lg-card-1",
      front: "Что такое lg x?",
      back: "Логарифм x по основанию 10.",
    },
    {
      id: "lg-card-2",
      front: "Что такое ln x?",
      back: "Логарифм x по основанию e, где e ≈ 2,71828.",
    },
    {
      id: "lg-card-3",
      front: "Чему равно lg 1000?",
      back: "3, так как 10³ = 1000.",
    },
  ],

  related: ["math-log-def", "math-log-new-base", "math-pow-properties"],
};
