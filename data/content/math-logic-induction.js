/* ============================================================
   Тема «Метод математической индукции».
   Раздел: Логика и множества (математика).
   ============================================================ */

export default {
  id: "math-logic-induction",

  theory: [
    { t: "h", text: "Принцип математической индукции" },
    {
      t: "definition",
      term: "База индукции",
      text: String.raw`Проверка утверждения для начального значения \(n_0\).`,
    },
    {
      t: "definition",
      term: "Шаг индукции",
      text: String.raw`Доказательство перехода от утверждения для k к утверждению для k + 1.`,
    },
    {
      t: "definition",
      term: "Индукционное предположение",
      text: String.raw`Предположение о том, что утверждение верно для k.`,
    },
    {
      t: "formula",
      latex: String.raw`P(n_0)`,
      caption: "База индукции",
      variables: String.raw`\(n_0\) — начальное значение.`,
      conditions: "Утверждение проверено для n₀.",
      example: String.raw`Для суммы 1+…+n: \(n_0=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(k)\Rightarrow P(k+1)`,
      caption: "Шаг индукции",
      variables: String.raw`\(k\ge n_0\).`,
      conditions: "Из предположения для k следует утверждение для k + 1.",
      example: String.raw`Переход от k к k + 1.`,
    },
    {
      t: "formula",
      latex: String.raw`\forall n\ge n_0`,
      caption: "Вывод",
      variables: String.raw`\(n\) — натуральное.`,
      conditions: "Утверждение верно для всех n начиная с n₀.",
      example: String.raw`После базы и шага — для всех n.`,
    },
    {
      t: "formula",
      latex: String.raw`1+2+\ldots+n=\frac{n(n+1)}2`,
      caption: "Сумма первых n натуральных чисел",
      variables: String.raw`\(n\ge1\).`,
      conditions: "Доказывается индукцией.",
      example: String.raw`\(n=10\): сумма 55.`,
    },
    {
      t: "formula",
      latex: String.raw`1^2+2^2+\ldots+n^2=\frac{n(n+1)(2n+1)}6`,
      caption: "Сумма квадратов",
      variables: String.raw`\(n\ge1\).`,
      conditions: "Доказывается индукцией.",
      example: String.raw`\(n=5\): сумма 55.`,
    },
    {
      t: "formula",
      latex: String.raw`1+3+\ldots+(2n-1)=n^2`,
      caption: "Сумма первых n нечётных чисел",
      variables: String.raw`\(n\ge1\).`,
      conditions: "Доказывается индукцией.",
      example: String.raw`\(n=6\): сумма 36.`,
    },
    {
      t: "formula",
      latex: String.raw`1+q+q^2+\ldots+q^n=\frac{q^{n+1}-1}{q-1}`,
      caption: "Сумма геометрической прогрессии",
      variables: String.raw`\(q\ne1\).`,
      conditions: "Доказывается индукцией.",
      example: String.raw`\(q=2\): сумма 1+2+…+2^n.`,
    },
    {
      t: "formula",
      latex: String.raw`1^3+2^3+\ldots+n^3=\left(\frac{n(n+1)}2\right)^2`,
      caption: "Сумма кубов",
      variables: String.raw`\(n\ge1\).`,
      conditions: "Доказывается индукцией.",
      example: String.raw`\(n=3\): 36.`,
    },
    {
      t: "formula",
      latex: String.raw`2^n>n`,
      caption: "Неравенство для степеней двойки",
      variables: String.raw`\(n\ge2\).`,
      conditions: "Доказывается индукцией.",
      example: String.raw`\(n=2\): \(4>2\).`,
    },
    {
      t: "formula",
      latex: String.raw`n!>2^n`,
      caption: "Неравенство для факториала",
      variables: String.raw`\(n\ge4\).`,
      conditions: "Доказывается индукцией.",
      example: String.raw`\(n=4\): \(24>16\).`,
    },
    {
      t: "theorem",
      title: "Принцип математической индукции",
      statement: String.raw`Если \(P(n_0)\) истинно и для всех \(k\ge n_0\) из \(P(k)\) следует \(P(k+1)\), то \(P(n)\) истинно для всех \(n\ge n_0\).`,
      conditions: "n — натуральное.",
      proof: [
        { t: "p", text: "База даёт истинность для n₀." },
        { t: "p", text: "Шаг последовательно даёт истинность для n₀ + 1, n₀ + 2 и далее." },
      ],
    },
    {
      t: "theorem",
      title: "Сумма первых n чисел",
      statement: String.raw`\(1+2+\ldots+n=n(n+1)/2\).`,
      conditions: String.raw`\(n\ge1\).`,
      proof: [
        { t: "p", text: "База: при n = 1 обе части равны 1." },
        { t: "p", text: "Шаг: прибавляют k + 1 к сумме для k и приводят к виду (k+1)(k+2)/2." },
      ],
    },
    {
      t: "theorem",
      title: "Неравенство 2ⁿ > n",
      statement: String.raw`\(2^n>n\) при \(n\ge2\).`,
      conditions: "Натуральные n.",
      proof: [
        { t: "p", text: "База: при n = 2: 4 > 2." },
        { t: "p", text: String.raw`Шаг: \(2^{k+1}=2\cdot2^k>2k>k+1\) при k ≥ 2.` },
      ],
    },
    {
      t: "svg",
      title: "Схема индукции",
      caption: "База и шаг индукции дают утверждение для всех n.",
      svg: String.raw`<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема индукции">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="30" y="80" width="150" height="60" rx="10"/>
    <rect x="210" y="80" width="180" height="60" rx="10"/>
    <rect x="420" y="80" width="110" height="60" rx="10"/>
    <line x1="180" y1="110" x2="210" y2="110"/>
    <line x1="390" y1="110" x2="420" y2="110"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="105" y="115">База P(n₀)</text>
    <text x="300" y="115">Шаг P(k) ⇒ P(k+1)</text>
    <text x="475" y="115">Все n</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Метод математической индукции применяется для доказательства формул сумм, неравенств и утверждений о делимости. Нужно проверить базу и корректно выполнить шаг.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Если утверждение верно для первого числа и из каждого следующего следует следующее за ним, то оно верно для всех.",
    blocks: [
      {
        t: "p",
        text: "Проверяем базу n = 1, затем доказываем переход от k к k + 1.",
      },
      {
        t: "p",
        text: "Так формула суммы 1 + 2 + … + n доказывается для всех натуральных n.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Докажите индукцией, что \(1+2+\ldots+n=\frac{n(n+1)}2\).`,
      steps: [
        {
          text: "База: при n = 1: 1 = 1·2/2.",
          why: "Проверка.",
        },
        {
          text: "Шаг: если верно для k, то сумма для k + 1 равна k(k+1)/2 + (k+1) = (k+1)(k+2)/2.",
          why: "Индукционный переход.",
        },
      ],
      answer: "Доказано",
    },
    {
      title: "Средний пример",
      statement: String.raw`Докажите индукцией, что \(1+3+\ldots+(2n-1)=n^2\).`,
      steps: [
        {
          text: "База: при n = 1: 1 = 1².",
          why: "Проверка.",
        },
        {
          text: "Шаг: n² + (2n+1) = (n+1)².",
          why: "Индукционный переход.",
        },
      ],
      answer: "Доказано",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Докажите, что \(2^n>n\) при \(n\ge2\).`,
      steps: [
        {
          text: "База: n = 2: 4 > 2.",
          why: "Проверка.",
        },
        {
          text: String.raw`Шаг: \(2^{k+1}=2\cdot2^k>2k>k+1\) при k ≥ 2.`,
          why: "Индукционный переход.",
        },
      ],
      answer: "Доказано",
    },
  ],

  problems: [
    {
      id: "induct-1",
      statement: String.raw`Чему равна база индукции для формулы \(1+2+\ldots+n=\frac{n(n+1)}2\) при n = 1?`,
      hints: [
        "Подставьте n = 1.",
        "1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "p", text: "Обе части равны 1." },
      ],
    },
    {
      id: "induct-2",
      statement: "Какое утверждение предполагают на шаге индукции?",
      hints: [
        "Утверждение для k.",
        "P(k).",
      ],
      answer: "P(k)",
      check: ["p(k)", "P(k)", "утверждение для k"],
      solution: [
        { t: "p", text: "Предполагают P(k)." },
      ],
    },
    {
      id: "induct-3",
      statement: "Что доказывают на шаге индукции?",
      hints: [
        "Утверждение для k + 1.",
        "P(k+1).",
      ],
      answer: "P(k+1)",
      check: ["p(k+1)", "P(k+1)", "утверждение для k+1"],
      solution: [
        { t: "p", text: "Доказывают P(k+1)." },
      ],
    },
    {
      id: "induct-4",
      statement: String.raw`Чему равна база индукции для формулы \(1+3+\ldots+(2n-1)=n^2\) при n = 1?`,
      hints: [
        "Подставьте n = 1.",
        "1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "p", text: "Обе части равны 1." },
      ],
    },
    {
      id: "induct-5",
      statement: String.raw`Проверьте базу индукции для \(2^n>n\) при n = 2.`,
      hints: [
        "Вычислите 2².",
        "4 > 2.",
      ],
      answer: "4 > 2",
      check: ["4>2", "4 > 2", "да"],
      solution: [
        { t: "p", text: "4 > 2." },
      ],
    },
    {
      id: "induct-6",
      statement: "Найдите сумму 1 + 2 + … + 10.",
      hints: [
        "Формула n(n+1)/2.",
        "55.",
      ],
      answer: "55",
      check: ["55"],
      solution: [
        { t: "formula", latex: String.raw`55.` },
      ],
    },
    {
      id: "induct-7",
      statement: "Найдите сумму 1² + 2² + … + 5².",
      hints: [
        "Формула суммы квадратов.",
        "55.",
      ],
      answer: "55",
      check: ["55"],
      solution: [
        { t: "formula", latex: String.raw`55.` },
      ],
    },
    {
      id: "induct-8",
      statement: "Найдите сумму первых 6 нечётных чисел.",
      hints: [
        "Сумма первых n нечётных равна n².",
        "36.",
      ],
      answer: "36",
      check: ["36"],
      solution: [
        { t: "formula", latex: String.raw`6^2=36.` },
      ],
    },
  ],

  commonMistakes: [
    "Не проверяют базу индукции.",
    "Не используют индукционное предположение.",
    "Доказывают только шаг без базы.",
    "Путают n и k в шаге.",
    "Считают, что индукция доказывает только частные случаи.",
    "Ошибаются в алгебраических преобразованиях на шаге.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["База", String.raw`\(P(n_0)\)`],
      ["Шаг", String.raw`\(P(k)\Rightarrow P(k+1)\)`],
      ["Вывод", String.raw`\(\forall n\ge n_0\)`],
      ["Сумма", String.raw`\(1+\ldots+n=\frac{n(n+1)}2\)`],
      ["Квадраты", String.raw`\(\frac{n(n+1)(2n+1)}6\)`],
      ["Нечётные", String.raw`\(1+3+\ldots+(2n-1)=n^2\)`],
      ["Геометрическая", String.raw`\(\frac{q^{n+1}-1}{q-1}\)`],
      ["Кубы", String.raw`\(\left(\frac{n(n+1)}2\right)^2\)`],
    ],
  },

  cards: [
    {
      id: "induct-card-1",
      front: "Что такое база индукции?",
      back: "Проверка утверждения для начального n₀.",
    },
    {
      id: "induct-card-2",
      front: "Что такое шаг индукции?",
      back: "Доказательство перехода от k к k + 1.",
    },
    {
      id: "induct-card-3",
      front: "Формула суммы первых n чисел?",
      back: "n(n+1)/2.",
    },
  ],

  related: ["math-num-properties-proofs", "math-logic-contradiction", "math-num-sequences"],
};
