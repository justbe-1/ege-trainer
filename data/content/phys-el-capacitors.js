/* ============================================================
   Тема «Конденсаторы».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-capacitors",

  theory: [
    { t: "h", text: "Конденсатор" },
    {
      t: "definition",
      term: "Конденсатор",
      text: "Система из двух проводников, разделённых диэлектриком, предназначенная для накопления заряда.",
    },
    {
      t: "definition",
      term: "Электроёмкость",
      text: "Отношение заряда конденсатора к напряжению между его обкладками.",
    },
    {
      t: "law",
      title: "Электроёмкость",
      statement: "Электроёмкость конденсатора равна отношению заряда к напряжению.",
      formula: String.raw`C=\frac qU`,
      conditions: "Конденсатор.",
      meaning: "Ёмкость показывает, какой заряд накапливается при данном напряжении.",
    },
    {
      t: "formula",
      latex: String.raw`C=\frac qU`,
      caption: "Электроёмкость",
      variables: String.raw`\(q\) — заряд, \(U\) — напряжение.`,
      conditions: "Конденсатор.",
      example: String.raw`\(q=6\) мкКл, \(U=2\) В: \(C=3\) мкФ.`,
    },
    {
      t: "formula",
      latex: String.raw`q=CU`,
      caption: "Заряд",
      variables: String.raw`\(C\) — ёмкость, \(U\) — напряжение.`,
      conditions: "Конденсатор.",
      example: String.raw`\(C=4\) мкФ, \(U=5\) В: \(q=20\) мкКл.`,
    },
    {
      t: "formula",
      latex: String.raw`U=\frac qC`,
      caption: "Напряжение",
      variables: String.raw`\(q\) — заряд, \(C\) — ёмкость.`,
      conditions: "Конденсатор.",
      example: String.raw`\(q=10\) мкКл, \(C=5\) мкФ: \(U=2\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`C=\frac{\varepsilon_0\varepsilon S}{d}`,
      caption: "Плоский конденсатор",
      variables: String.raw`\(S\) — площадь обкладок, \(d\) — расстояние.`,
      conditions: "Плоский конденсатор.",
      example: String.raw`Ёмкость зависит от площади и расстояния.`,
    },
    {
      t: "formula",
      latex: String.raw`C=4\pi\varepsilon_0\varepsilon R`,
      caption: "Сферический конденсатор",
      variables: String.raw`\(R\) — радиус сферы.`,
      conditions: "Уединённая сфера.",
      example: String.raw`Ёмкость сферы.`,
    },
    { t: "h", text: "Соединение конденсаторов" },
    {
      t: "formula",
      latex: String.raw`\frac1C=\frac1{C_1}+\frac1{C_2}`,
      caption: "Последовательное соединение",
      variables: String.raw`\(C_1,C_2\) — ёмкости.`,
      conditions: "Последовательное соединение.",
      example: String.raw`\(2\) мкФ и \(3\) мкФ: \(C=1{,}2\) мкФ.`,
    },
    {
      t: "formula",
      latex: String.raw`C=C_1+C_2`,
      caption: "Параллельное соединение",
      variables: String.raw`\(C_1,C_2\) — ёмкости.`,
      conditions: "Параллельное соединение.",
      example: String.raw`\(2\) мкФ и \(3\) мкФ: \(C=5\) мкФ.`,
    },
    { t: "h", text: "Энергия конденсатора" },
    {
      t: "formula",
      latex: String.raw`W=\frac{CU^2}{2}`,
      caption: "Энергия конденсатора",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Заряженный конденсатор.",
      example: String.raw`\(C=2\) мкФ, \(U=100\) В: \(W=0{,}01\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{qU}{2}`,
      caption: "Через заряд и напряжение",
      variables: String.raw`\(q\) — заряд.`,
      conditions: "Заряженный конденсатор.",
      example: String.raw`\(q=10\) мкКл, \(U=100\) В: \(W=0{,}0005\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{q^2}{2C}`,
      caption: "Через заряд и ёмкость",
      variables: String.raw`\(q\) — заряд.`,
      conditions: "Заряженный конденсатор.",
      example: String.raw`Энергия через заряд.`,
    },
    {
      t: "formula",
      latex: String.raw`C=\frac{\varepsilon_0\varepsilon S}{d}`,
      caption: "Ёмкость",
      variables: String.raw`\(S\) — площадь, \(d\) — расстояние.`,
      conditions: "Плоский конденсатор.",
      example: String.raw`Ёмкость плоского конденсатора.`,
    },
    {
      t: "law",
      title: "Соединение конденсаторов",
      statement: "При последовательном соединении складываются обратные ёмкости, при параллельном — ёмкости.",
      formula: String.raw`\frac1C=\frac1{C_1}+\frac1{C_2}`,
      conditions: "Конденсаторы.",
      meaning: "Последовательное соединение уменьшает ёмкость, параллельное — увеличивает.",
    },
    {
      t: "derivation",
      title: "Ёмкость плоского конденсатора",
      open: true,
      blocks: [
        { t: "p", text: "Заряд на обкладке: q = σS." },
        { t: "p", text: "Поле между обкладками: E = σ/(ε₀ε)." },
        { t: "p", text: "Напряжение: U = Ed." },
        { t: "formula", latex: String.raw`C=\frac qU=\frac{\varepsilon_0\varepsilon S}{d}.` },
      ],
    },
    {
      t: "theorem",
      title: "Ёмкость плоского конденсатора",
      statement: String.raw`\(C=\varepsilon_0\varepsilon S/d\).`,
      conditions: "Плоский конденсатор.",
      proof: [
        { t: "p", text: "Заряд равен σS, поле равно σ/(ε₀ε)." },
        { t: "p", text: "Напряжение равно Ed." },
        { t: "p", text: "Деление q на U даёт формулу." },
      ],
    },
    {
      t: "svg",
      title: "Плоский конденсатор",
      caption: "Конденсатор накапливает заряд на обкладках.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Плоский конденсатор">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="150" y="70" width="20" height="140"/>
    <rect x="390" y="70" width="20" height="140"/>
    <line x1="170" y1="100" x2="390" y2="100"/>
    <line x1="170" y1="140" x2="390" y2="140"/>
    <line x1="170" y1="180" x2="390" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="20">
    <text x="140" y="65">+</text>
    <text x="400" y="65">−</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Ёмкость конденсатора равна заряду, делённому на напряжение. Для плоского конденсатора она зависит от площади обкладок, расстояния между ними и диэлектрика.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Ёмкость — сколько заряда хранит конденсатор при данном напряжении.",
    blocks: [
      {
        t: "p",
        text: "Заряд 6 мкКл при напряжении 2 В — ёмкость 3 мкФ.",
      },
      {
        t: "p",
        text: "Параллельно конденсаторы складываются, последовательно — обратные величины.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Заряд конденсатора \(6\) мкКл, напряжение \(2\) В. Найдите ёмкость.`,
      steps: [
        {
          text: String.raw`\(C=q/U\).`,
          why: "Определение ёмкости.",
        },
        {
          text: String.raw`\(C=6/2=3\) мкФ.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 мкФ",
    },
    {
      title: "Средний пример",
      statement: String.raw`Ёмкость \(4\) мкФ, напряжение \(5\) В. Найдите заряд.`,
      steps: [
        {
          text: String.raw`\(q=CU\).`,
          why: "Формула заряда.",
        },
        {
          text: String.raw`\(q=4\cdot5=20\) мкКл.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 мкКл",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Два конденсатора \(2\) мкФ и \(3\) мкФ соединены последовательно. Найдите ёмкость.`,
      steps: [
        {
          text: String.raw`\(1/C=1/2+1/3\).`,
          why: "Последовательное соединение.",
        },
        {
          text: String.raw`\(C=1{,}2\) мкФ.`,
          why: "Вычисление.",
        },
      ],
      answer: "1,2 мкФ",
    },
  ],

  problems: [
    {
      id: "phelk-1",
      statement: String.raw`Заряд конденсатора \(6\) мкКл, напряжение \(2\) В. Найдите ёмкость.`,
      hints: [
        String.raw`\(C=q/U\).`,
        "Ответ 3 мкФ.",
      ],
      answer: "3 мкФ",
      check: ["3", "3мкФ", "3 мкФ"],
      solution: [
        { t: "formula", latex: String.raw`C=3.` },
      ],
    },
    {
      id: "phelk-2",
      statement: String.raw`Ёмкость конденсатора \(4\) мкФ, напряжение \(5\) В. Найдите заряд.`,
      hints: [
        String.raw`\(q=CU\).`,
        "Ответ 20 мкКл.",
      ],
      answer: "20 мкКл",
      check: ["20", "20мкКл", "20 мкКл"],
      solution: [
        { t: "formula", latex: String.raw`q=20.` },
      ],
    },
    {
      id: "phelk-3",
      statement: String.raw`Заряд \(10\) мкКл, ёмкость \(5\) мкФ. Найдите напряжение.`,
      hints: [
        String.raw`\(U=q/C\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`U=2.` },
      ],
    },
    {
      id: "phelk-4",
      statement: String.raw`Ёмкость \(2\) мкФ, напряжение \(10\) В. Найдите заряд.`,
      hints: [
        String.raw`\(q=2\cdot10\).`,
        "Ответ 20 мкКл.",
      ],
      answer: "20 мкКл",
      check: ["20", "20мкКл", "20 мкКл"],
      solution: [
        { t: "formula", latex: String.raw`q=20.` },
      ],
    },
    {
      id: "phelk-5",
      statement: String.raw`Заряд \(12\) мкКл, напряжение \(4\) В. Найдите ёмкость.`,
      hints: [
        String.raw`\(C=12/4\).`,
        "Ответ 3 мкФ.",
      ],
      answer: "3 мкФ",
      check: ["3", "3мкФ", "3 мкФ"],
      solution: [
        { t: "formula", latex: String.raw`C=3.` },
      ],
    },
    {
      id: "phelk-6",
      statement: String.raw`Два конденсатора \(2\) мкФ и \(2\) мкФ соединены последовательно. Найдите ёмкость.`,
      hints: [
        String.raw`\(1/C=1/2+1/2\).`,
        "Ответ 1 мкФ.",
      ],
      answer: "1 мкФ",
      check: ["1", "1мкФ", "1 мкФ"],
      solution: [
        { t: "formula", latex: String.raw`C=1.` },
      ],
    },
    {
      id: "phelk-7",
      statement: String.raw`Два конденсатора \(2\) мкФ и \(3\) мкФ соединены параллельно. Найдите ёмкость.`,
      hints: [
        String.raw`\(C=2+3\).`,
        "Ответ 5 мкФ.",
      ],
      answer: "5 мкФ",
      check: ["5", "5мкФ", "5 мкФ"],
      solution: [
        { t: "formula", latex: String.raw`C=5.` },
      ],
    },
    {
      id: "phelk-8",
      statement: String.raw`Заряд конденсатора \(8\) мкКл, напряжение \(4\) В. Найдите ёмкость.`,
      hints: [
        String.raw`\(C=8/4\).`,
        "Ответ 2 мкФ.",
      ],
      answer: "2 мкФ",
      check: ["2", "2мкФ", "2 мкФ"],
      solution: [
        { t: "formula", latex: String.raw`C=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают заряд и ёмкость.",
    "Неверно применяют последовательное соединение.",
    "Считают, что при последовательном соединении ёмкости складываются.",
    "Забывают, что ёмкость плоского конденсатора зависит от расстояния.",
    "Путают единицы измерения.",
    "Не учитывают диэлектрик.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Ёмкость", String.raw`\(C=q/U\)`],
      ["Заряд", String.raw`\(q=CU\)`],
      ["Напряжение", String.raw`\(U=q/C\)`],
      ["Плоский конденсатор", String.raw`\(C=\varepsilon_0\varepsilon S/d\)`],
      ["Последовательно", String.raw`\(1/C=1/C_1+1/C_2\)`],
      ["Параллельно", String.raw`\(C=C_1+C_2\)`],
      ["Энергия", String.raw`\(W=CU^2/2\)`],
      ["Энергия", String.raw`\(W=qU/2\)`],
    ],
  },

  cards: [
    {
      id: "phelk-card-1",
      front: "Ёмкость конденсатора?",
      back: "C = q/U.",
    },
    {
      id: "phelk-card-2",
      front: "Энергия конденсатора?",
      back: "W = CU²/2.",
    },
    {
      id: "phelk-card-3",
      front: "Плоский конденсатор?",
      back: "C = ε₀εS/d.",
    },
  ],

  related: ["phys-el-field", "phys-dc-power", "phys-emo-circuit"],
};
