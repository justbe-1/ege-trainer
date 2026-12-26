/* ============================================================
   Тема «Замечательные пределы».
   Раздел: Пределы и непрерывность (математика).
   ============================================================ */

export default {
  id: "math-limits-remarkable",

  theory: [
    { t: "h", text: "Первый замечательный предел" },
    {
      t: "definition",
      term: "Замечательные пределы",
      text: "Два базовых предела, которые используются при вычислении пределов и производных: предел sin x / x при x → 0 и предел (1 + 1/x)^x при x → ∞.",
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{\sin x}{x}=1`,
      caption: "Первый замечательный предел",
      variables: String.raw`\(x\) — радианная мера угла.`,
      conditions: "Углы измеряются в радианах.",
      example: String.raw`\(\lim_{x\to0}\frac{\sin3x}{x}=3\).`,
    },
    {
      t: "theorem",
      title: "Первый замечательный предел",
      statement: String.raw`\(\lim_{x\to0}\frac{\sin x}{x}=1\).`,
      conditions: "x измеряется в радианах.",
      proof: [
        { t: "p", text: String.raw`Для \(0<x<\frac\pi2\) из геометрических соображений: \(\sin x<x<\tan x\).` },
        { t: "p", text: String.raw`Делим на \(\sin x>0\): \(1<\frac{x}{\sin x}<\frac1{\cos x}\), то есть \(\cos x<\frac{\sin x}{x}<1\).` },
        { t: "p", text: String.raw`При \(x\to0^+\) \(\cos x\to1\); по теореме о сжатой функции предел равен 1.` },
        { t: "p", text: "Функция sin x / x чётна, поэтому предел слева также равен 1." },
      ],
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{x}{\sin x}=1`,
      caption: "Обратная форма",
      variables: String.raw`\(x\to0\), \(x\ne0\).`,
      conditions: "Следует из первого замечательного предела.",
      example: String.raw`\(\lim_{x\to0}\frac{x}{\sin2x}=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{\tan x}{x}=1`,
      caption: "Тангенс",
      variables: String.raw`\(x\to0\).`,
      conditions: "tan x / x = (sin x / x)·(1/cos x).",
      example: String.raw`\(\lim_{x\to0}\frac{\tan5x}{x}=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{\arcsin x}{x}=1`,
      caption: "Арксинус",
      variables: String.raw`\(x\to0\).`,
      conditions: "Следствие замены x = sin t.",
      example: String.raw`\(\lim_{x\to0}\frac{\arcsin x}{x}=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{\operatorname{arctg} x}{x}=1`,
      caption: "Арктангенс",
      variables: String.raw`\(x\to0\).`,
      conditions: "Следствие замены x = tan t.",
      example: String.raw`\(\lim_{x\to0}\frac{\operatorname{arctg}2x}{x}=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12`,
      caption: "Косинус",
      variables: String.raw`\(x\to0\).`,
      conditions: "Используют 1 − cos x = 2 sin²(x/2).",
      example: String.raw`\(\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12\).`,
    },
    { t: "h", text: "Второй замечательный предел" },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to\infty}\left(1+\frac1x\right)^x=e`,
      caption: "Второй замечательный предел",
      variables: String.raw`\(e\) — основание натурального логарифма.`,
      conditions: "Предел также записывают при x → −∞.",
      example: String.raw`\(\lim_{x\to\infty}\left(1+\frac2x\right)^x=e^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}(1+x)^{1/x}=e`,
      caption: "Второй замечательный предел в другой форме",
      variables: String.raw`\(x\to0\).`,
      conditions: "Замена x = 1/t.",
      example: String.raw`\(\lim_{x\to0}(1+3x)^{1/x}=e^3\).`,
    },
    {
      t: "theorem",
      title: "Второй замечательный предел",
      statement: String.raw`\(\lim_{x\to\infty}\left(1+\frac1x\right)^x=e\).`,
      conditions: String.raw`\(x\to\infty\); \(e\) — число Эйлера.`,
      proof: [
        { t: "p", text: String.raw`Для натуральных n последовательность \((1+1/n)^n\) возрастает и ограничена сверху, поэтому имеет предел; его обозначают \(e\).` },
        { t: "p", text: "Для действительных x переход к пределу обосновывается оценками сверху и снизу; результат тот же." },
      ],
    },
    { t: "h", text: "Следствия" },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{e^x-1}{x}=1`,
      caption: "Экспонента",
      variables: String.raw`\(x\to0\).`,
      conditions: "Следствие второго замечательного предела.",
      example: String.raw`\(\lim_{x\to0}\frac{e^{2x}-1}{x}=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{\ln(1+x)}{x}=1`,
      caption: "Натуральный логарифм",
      variables: String.raw`\(x\to0\).`,
      conditions: "Следствие второго замечательного предела.",
      example: String.raw`\(\lim_{x\to0}\frac{\ln(1+3x)}{x}=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to0}\frac{a^x-1}{x}=\ln a,\quad a>0`,
      caption: "Показательная функция",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Следствие второго замечательного предела.",
      example: String.raw`\(\lim_{x\to0}\frac{2^x-1}{x}=\ln2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to\infty}\left(1+\frac{k}{x}\right)^x=e^k`,
      caption: "Второй предел с коэффициентом",
      variables: String.raw`\(k\in\mathbb{R}\).`,
      conditions: String.raw`\(x\to\infty\).`,
      example: String.raw`\(\lim_{x\to\infty}(1+3/x)^x=e^3\).`,
    },
    {
      t: "theorem",
      title: "Следствие для логарифма",
      statement: String.raw`\(\lim_{x\to0}\frac{\ln(1+x)}{x}=1\).`,
      conditions: String.raw`\(x>0\) при x → 0⁺; для x < 0 учитывают модуль.`,
      proof: [
        { t: "formula", latex: String.raw`\ln(1+x)^{1/x}\to\ln e=1.` },
        { t: "p", text: "Использовали непрерывность логарифма и второй замечательный предел." },
      ],
    },
    {
      t: "graph",
      title: String.raw`График \(y=\frac{\sin x}{x}\)`,
      options: {
        data: [{ fn: "sin(x)/x" }],
        xDomain: [-6.28, 6.28],
        yDomain: [-0.2, 1.2],
      },
    },
    {
      t: "p",
      text: "Замечательные пределы применяются при вычислении пределов с тригонометрическими и показательными функциями, при доказательстве формул производных и в задачах на асимптотическое поведение. Важно помнить, что x в первом пределе измеряется в радианах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Замечательные пределы — это два эталона, по которым сравнивают другие пределы.",
    blocks: [
      {
        t: "p",
        text: "Если x мало (в радианах), то sin x ≈ x, поэтому sin x / x → 1. Этот предел лежит в основе производных тригонометрических функций.",
      },
      {
        t: "p",
        text: "Второй предел: то, что выглядит как 1 в бесконечной степени, может давать число e. К этому числу стремятся выражения (1 + 1/x)^x.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\sin3x}{x}\).`,
      steps: [
        {
          text: String.raw`\(\frac{\sin3x}{x}=3\cdot\frac{\sin3x}{3x}\).`,
          why: "Умножили и разделили на 3.",
        },
        {
          text: String.raw`\(\frac{\sin3x}{3x}\to1\).`,
          why: "Первый замечательный предел.",
        },
        {
          text: String.raw`\(3\cdot1=3\).`,
          why: "Предел.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{1-\cos2x}{x^2}\).`,
      steps: [
        {
          text: String.raw`\(1-\cos2x=2\sin^2x\).`,
          why: "Формула половинного угла.",
        },
        {
          text: String.raw`\(\frac{2\sin^2x}{x^2}=2\left(\frac{\sin x}{x}\right)^2\).`,
          why: "Выделили первый замечательный предел.",
        },
        {
          text: String.raw`\(2\cdot1^2=2\).`,
          why: "Предел.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{e^{2x}-1}{x}\).`,
      steps: [
        {
          text: String.raw`\(\frac{e^{2x}-1}{x}=2\cdot\frac{e^{2x}-1}{2x}\).`,
          why: "Умножили и разделили на 2.",
        },
        {
          text: String.raw`\(\frac{e^{2x}-1}{2x}\to1\).`,
          why: "Следствие второго замечательного предела.",
        },
        {
          text: String.raw`\(2\cdot1=2\).`,
          why: "Предел.",
        },
      ],
      answer: "2",
    },
  ],

  problems: [
    {
      id: "limrem-1",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\sin5x}{x}\).`,
      hints: [
        "Умножьте и разделите на 5.",
        String.raw`\(5\cdot\frac{\sin5x}{5x}\to5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{\sin5x}{x}=5.` },
      ],
    },
    {
      id: "limrem-2",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\tan2x}{x}\).`,
      hints: [
        String.raw`\(\frac{\tan2x}{x}=2\frac{\tan2x}{2x}\).`,
        String.raw`\(\frac{\tan t}{t}\to1\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{\tan2x}{x}=2.` },
      ],
    },
    {
      id: "limrem-3",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{1-\cos x}{x^2}\).`,
      hints: [
        String.raw`\(1-\cos x=2\sin^2\frac x2\).`,
        "Первый замечательный предел.",
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{1-\cos x}{x^2}=\frac12.` },
      ],
    },
    {
      id: "limrem-4",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\arcsin x}{x}\).`,
      hints: [
        "Это следствие первого замечательного предела.",
        String.raw`\(\frac{\arcsin x}{x}\to1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{\arcsin x}{x}=1.` },
      ],
    },
    {
      id: "limrem-5",
      statement: String.raw`Вычислите \(\lim_{x\to\infty}\left(1+\frac1x\right)^x\).`,
      hints: [
        "Второй замечательный предел.",
        "Ответ — число e.",
      ],
      answer: "e",
      check: ["e", "е"],
      solution: [
        { t: "formula", latex: String.raw`\lim\left(1+\frac1x\right)^x=e.` },
      ],
    },
    {
      id: "limrem-6",
      statement: String.raw`Вычислите \(\lim_{x\to0}(1+2x)^{1/x}\).`,
      hints: [
        "Второй замечательный предел.",
        String.raw`\((1+t)^{1/t}\to e\), \(t=2x\).`,
      ],
      answer: String.raw`\(e^2\)`,
      check: ["e^2", "e²"],
      solution: [
        { t: "formula", latex: String.raw`\lim(1+2x)^{1/x}=e^2.` },
      ],
    },
    {
      id: "limrem-7",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{e^{3x}-1}{x}\).`,
      hints: [
        String.raw`\(\frac{e^{3x}-1}{x}=3\frac{e^{3x}-1}{3x}\).`,
        String.raw`\(\frac{e^t-1}{t}\to1\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{e^{3x}-1}{x}=3.` },
      ],
    },
    {
      id: "limrem-8",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\ln(1+4x)}{x}\).`,
      hints: [
        String.raw`\(\frac{\ln(1+4x)}{x}=4\frac{\ln(1+4x)}{4x}\).`,
        String.raw`\(\frac{\ln(1+t)}{t}\to1\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{\ln(1+4x)}{x}=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Используют первый замечательный предел, когда угол измерен в градусах, а не в радианах.",
    "Забывают множитель при переходе от sin(kx)/x к sin(kx)/(kx).",
    String.raw`Считают, что \(\lim(1+x)^{1/x}=1\), путая основание и показатель.`,
    String.raw`Применяют второй замечательный предел при \(x\to0\) без приведения к форме \((1+t)^{1/t}\).`,
    "Не проверяют, что аргумент стремится к нулю.",
    "Путают следствия для e^x, ln(1+x) и a^x.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Предел", "Значение"],
    rows: [
      ["Первый", String.raw`\(\lim_{x\to0}\frac{\sin x}{x}=1\)`],
      ["Обратный", String.raw`\(\lim_{x\to0}\frac{x}{\sin x}=1\)`],
      ["Тангенс", String.raw`\(\lim_{x\to0}\frac{\tan x}{x}=1\)`],
      ["Косинус", String.raw`\(\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12\)`],
      ["Арксинус", String.raw`\(\lim_{x\to0}\frac{\arcsin x}{x}=1\)`],
      ["Второй", String.raw`\(\lim_{x\to\infty}(1+\frac1x)^x=e\)`],
      ["Экспонента", String.raw`\(\lim_{x\to0}\frac{e^x-1}{x}=1\)`],
      ["Логарифм", String.raw`\(\lim_{x\to0}\frac{\ln(1+x)}{x}=1\)`],
    ],
  },

  cards: [
    {
      id: "limrem-card-1",
      front: "Чему равен первый замечательный предел?",
      back: "lim sin x / x = 1 при x → 0.",
    },
    {
      id: "limrem-card-2",
      front: "Чему равен второй замечательный предел?",
      back: "lim (1 + 1/x)^x = e при x → ∞.",
    },
    {
      id: "limrem-card-3",
      front: "Чему равен lim (e^x − 1)/x при x → 0?",
      back: "1.",
    },
  ],

  related: ["math-limits-function", "math-limits-indeterminacies", "math-eq-exponential"],
};
