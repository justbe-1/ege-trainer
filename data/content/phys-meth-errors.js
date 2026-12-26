/* ============================================================
   Тема «Погрешности измерений».
   Раздел: Методы научного познания (физика).
   ============================================================ */

export default {
  id: "phys-meth-errors",

  theory: [
    { t: "h", text: "Погрешности измерений" },
    {
      t: "definition",
      term: "Абсолютная погрешность",
      text: "Отклонение результата измерения от истинного значения величины.",
    },
    {
      t: "definition",
      term: "Относительная погрешность",
      text: "Отношение абсолютной погрешности к значению величины.",
    },
    {
      t: "law",
      title: "Погрешности",
      statement: "Результат измерения записывают с указанием абсолютной погрешности.",
      formula: String.raw`\Delta x=|x-x_0|`,
      conditions: "Измерение.",
      meaning: "Погрешность показывает точность измерения.",
    },
    {
      t: "law",
      title: "Оценка погрешностей",
      statement: "Относительная погрешность показывает долю ошибки в измеренном значении.",
      formula: String.raw`\varepsilon=\frac{\Delta x}{x}`,
      conditions: "Измерение.",
      meaning: "Чем меньше ε, тем точнее измерение.",
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=|x-x_0|`,
      caption: "Абсолютная погрешность",
      variables: String.raw`\(x\) — измеренное значение, \(x_0\) — истинное.`,
      conditions: "Измерение.",
      example: String.raw`\(x=10\), \(x_0=9{,}5\): \(\Delta x=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=x-x_0`,
      caption: "Алгебраическая погрешность",
      variables: String.raw`\(x\) — измерение.`,
      conditions: "Измерение.",
      example: String.raw`\(\Delta x=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\frac{\Delta x}{x}`,
      caption: "Относительная погрешность",
      variables: String.raw`\(\varepsilon\) — относительная погрешность.`,
      conditions: "Измерение.",
      example: String.raw`\(x=10\), \(\Delta x=0{,}5\): \(\varepsilon=0{,}05\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\frac{\Delta x}{x}\cdot100\%`,
      caption: "В процентах",
      variables: String.raw`\(\varepsilon\) — погрешность в процентах.`,
      conditions: "Измерение.",
      example: String.raw`\(x=10\), \(\Delta x=0{,}5\): \(\varepsilon=5\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`x=x_{\mathrm{cp}}\pm\Delta x`,
      caption: "Результат измерения",
      variables: String.raw`\(x_{\mathrm{cp}}\) — среднее значение.`,
      conditions: "Измерение.",
      example: String.raw`\(10\pm0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_{\mathrm{cp}}=\frac{x_1+\cdots+x_n}{n}`,
      caption: "Среднее значение",
      variables: String.raw`\(x_i\) — результаты измерений.`,
      conditions: "Несколько измерений.",
      example: String.raw`Среднее арифметическое.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=\Delta a+\Delta b`,
      caption: "Сумма погрешностей",
      variables: String.raw`\(\Delta a,\Delta b\) — погрешности слагаемых.`,
      conditions: "Сумма величин.",
      example: String.raw`Погрешности складываются.`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\varepsilon_a+\varepsilon_b`,
      caption: "Погрешность произведения",
      variables: String.raw`\(\varepsilon_a,\varepsilon_b\) — относительные погрешности.`,
      conditions: "Произведение величин.",
      example: String.raw`Относительные погрешности складываются.`,
    },
    {
      t: "formula",
      latex: String.raw`x_0=x-\Delta x`,
      caption: "Истинное значение",
      variables: String.raw`\(x\) — измеренное значение.`,
      conditions: "Измерение.",
      example: String.raw`\(x=10\), \(\Delta x=0{,}5\): \(x_0=9{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=\varepsilon x`,
      caption: "Абсолютная погрешность",
      variables: String.raw`\(\varepsilon\) — относительная погрешность.`,
      conditions: "Измерение.",
      example: String.raw`\(\varepsilon=5\%\), \(x=10\): \(\Delta x=0{,}5\).`,
    },
    {
      t: "derivation",
      title: "Относительная погрешность",
      open: true,
      blocks: [
        { t: "p", text: "Абсолютная погрешность равна Δx." },
        { t: "p", text: "Относительная — это доля от измеренного значения." },
        { t: "formula", latex: String.raw`\varepsilon=\frac{\Delta x}{x}.` },
      ],
    },
    {
      t: "theorem",
      title: "Относительная погрешность",
      statement: String.raw`\(\varepsilon=\Delta x/x\).`,
      conditions: "Измерение.",
      proof: [
        { t: "p", text: "Погрешность можно выразить в долях единицы." },
        { t: "p", text: "Отношение Δx/x даёт относительную погрешность." },
      ],
    },
    {
      t: "svg",
      title: "Интервал погрешности",
      caption: "Результат измерения показывают с интервалом погрешности.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Интервал погрешности">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="480" y2="140"/>
    <line x1="240" y1="100" x2="240" y2="180"/>
    <line x1="320" y1="100" x2="320" y2="180"/>
    <line x1="240" y1="100" x2="320" y2="100"/>
    <line x1="240" y1="180" x2="320" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="265" y="225">±Δx</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Погрешности измерений позволяют оценить точность результата. Абсолютную погрешность выражают в единицах величины, относительную — в долях или процентах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Любое измерение имеет ошибку.",
    blocks: [
      {
        t: "p",
        text: "Абсолютная погрешность — это ошибка в единицах величины.",
      },
      {
        t: "p",
        text: "Относительная — это ошибка в долях или процентах.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`\(x=10\), \(\Delta x=0{,}5\). Найдите относительную погрешность в процентах.`,
      steps: [
        {
          text: String.raw`\(\varepsilon=\Delta x/x\cdot100\%\).`,
          why: "Формула погрешности.",
        },
        {
          text: String.raw`\(\varepsilon=5\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "5%",
    },
    {
      title: "Средний пример",
      statement: String.raw`\(x=20\), \(\Delta x=1\). Найдите относительную погрешность.`,
      steps: [
        {
          text: String.raw`\(\varepsilon=1/20\).`,
          why: "Доля.",
        },
        {
          text: String.raw`\(\varepsilon=5\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "5%",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`\(x=50\), \(\Delta x=2\). Найдите относительную погрешность.`,
      steps: [
        {
          text: String.raw`\(\varepsilon=2/50\).`,
          why: "Доля.",
        },
        {
          text: String.raw`\(\varepsilon=4\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "4%",
    },
  ],

  problems: [
    {
      id: "pherr-1",
      statement: String.raw`\(x=10\), \(\Delta x=0{,}5\). Найдите относительную погрешность в процентах.`,
      hints: [
        String.raw`\(\Delta x/x\cdot100\%\).`,
        "Ответ 5%.",
      ],
      answer: "5%",
      check: ["5", "5%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=5\%.` },
      ],
    },
    {
      id: "pherr-2",
      statement: String.raw`\(x=20\), \(\Delta x=1\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(1/20\).`,
        "Ответ 5%.",
      ],
      answer: "5%",
      check: ["5", "5%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=5\%.` },
      ],
    },
    {
      id: "pherr-3",
      statement: String.raw`\(x=50\), \(\Delta x=2\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(2/50\).`,
        "Ответ 4%.",
      ],
      answer: "4%",
      check: ["4", "4%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=4\%.` },
      ],
    },
    {
      id: "pherr-4",
      statement: String.raw`\(x=100\), \(\Delta x=2\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(2/100\).`,
        "Ответ 2%.",
      ],
      answer: "2%",
      check: ["2", "2%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=2\%.` },
      ],
    },
    {
      id: "pherr-5",
      statement: String.raw`\(x=100\), \(\Delta x=1\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(1/100\).`,
        "Ответ 1%.",
      ],
      answer: "1%",
      check: ["1", "1%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=1\%.` },
      ],
    },
    {
      id: "pherr-6",
      statement: String.raw`\(x=5\), \(\Delta x=0{,}5\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(0{,}5/5\).`,
        "Ответ 10%.",
      ],
      answer: "10%",
      check: ["10", "10%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=10\%.` },
      ],
    },
    {
      id: "pherr-7",
      statement: String.raw`\(x=20\), относительная погрешность \(2{,}5\%\). Найдите абсолютную погрешность.`,
      hints: [
        String.raw`\(\Delta x=\varepsilon x\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\Delta x=0{,}5.` },
      ],
    },
    {
      id: "pherr-8",
      statement: String.raw`\(x=10\), \(\Delta x=0{,}2\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(0{,}2/10\).`,
        "Ответ 2%.",
      ],
      answer: "2%",
      check: ["2", "2%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=2\%.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают абсолютную и относительную погрешности.",
    "Забывают перевести долю в проценты.",
    "Неверно складывают погрешности.",
    "Не учитывают единицы измерения.",
    "Считают, что погрешность всегда отрицательна.",
    "Ошибаются в среднем значении.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Абсолютная погрешность", String.raw`\(\Delta x=|x-x_0|\)`],
      ["Относительная", String.raw`\(\varepsilon=\Delta x/x\)`],
      ["В процентах", String.raw`\(\varepsilon=\Delta x/x\cdot100\%\)`],
      ["Результат", String.raw`\(x=x_{\mathrm{cp}}\pm\Delta x\)`],
      ["Среднее", String.raw`\(x_{\mathrm{cp}}=(x_1+\cdots+x_n)/n\)`],
      ["Сумма", String.raw`\(\Delta x=\Delta a+\Delta b\)`],
      ["Произведение", String.raw`\(\varepsilon=\varepsilon_a+\varepsilon_b\)`],
      ["Абсолютная", String.raw`\(\Delta x=\varepsilon x\)`],
    ],
  },

  cards: [
    {
      id: "pherr-card-1",
      front: "Абсолютная погрешность?",
      back: "Δx = |x − x₀|.",
    },
    {
      id: "pherr-card-2",
      front: "Относительная погрешность?",
      back: "ε = Δx/x.",
    },
    {
      id: "pherr-card-3",
      front: "Результат измерения?",
      back: "x = xср ± Δx.",
    },
  ],

  related: ["phys-meth-graphs", "phys-meth-indirect", "phys-meth-units"],
};
