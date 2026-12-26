/* ============================================================
   Тема «Состав ядра. Изотопы».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-nucleus-composition",

  theory: [
    { t: "h", text: "Состав ядра" },
    {
      t: "definition",
      term: "Нуклон",
      text: "Общее название протонов и нейтронов, входящих в состав ядра.",
    },
    {
      t: "definition",
      term: "Изотопы",
      text: "Разновидности атомов одного элемента с одинаковым числом протонов, но разным числом нейтронов.",
    },
    {
      t: "law",
      title: "Состав ядра",
      statement: "Ядро состоит из протонов и нейтронов; массовое число равно суммарному числу нуклонов, зарядовое — числу протонов.",
      formula: String.raw`A=Z+N`,
      conditions: "Атомное ядро.",
      meaning: "A — массовое число, Z — зарядовое.",
    },
    {
      t: "formula",
      latex: String.raw`A=Z+N`,
      caption: "Массовое число",
      variables: String.raw`\(Z\) — число протонов, \(N\) — число нейтронов.`,
      conditions: "Ядро.",
      example: String.raw`\(Z=13\), \(N=14\): \(A=27\).`,
    },
    {
      t: "formula",
      latex: String.raw`N=A-Z`,
      caption: "Число нейтронов",
      variables: String.raw`\(A\) — массовое число.`,
      conditions: "Ядро.",
      example: String.raw`\(27-13=14\).`,
    },
    {
      t: "formula",
      latex: String.raw`Z=A-N`,
      caption: "Число протонов",
      variables: String.raw`\(N\) — число нейтронов.`,
      conditions: "Ядро.",
      example: String.raw`\(27-14=13\).`,
    },
    {
      t: "formula",
      latex: String.raw`q=Ze`,
      caption: "Заряд ядра",
      variables: String.raw`\(e\) — элементарный заряд.`,
      conditions: "Ядро.",
      example: String.raw`\(Z=6\): \(q=6e\).`,
    },
    {
      t: "formula",
      latex: String.raw`e=1{,}6\cdot10^{-19}`,
      caption: "Элементарный заряд",
      variables: String.raw`\(e\) — заряд.`,
      conditions: "СИ.",
      example: String.raw`\(e\approx1{,}6\cdot10^{-19}\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`m_p\approx1{,}673\cdot10^{-27}`,
      caption: "Масса протона",
      variables: String.raw`\(m_p\) — масса протона.`,
      conditions: "СИ.",
      example: String.raw`\(m_p\approx1{,}673\cdot10^{-27}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`m_n\approx1{,}675\cdot10^{-27}`,
      caption: "Масса нейтрона",
      variables: String.raw`\(m_n\) — масса нейтрона.`,
      conditions: "СИ.",
      example: String.raw`\(m_n\approx1{,}675\cdot10^{-27}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`m_0\approx1{,}66\cdot10^{-27}`,
      caption: "Атомная единица массы",
      variables: String.raw`\(m_0\) — масса 1 а.е.м.`,
      conditions: "СИ.",
      example: String.raw`\(1\) а.е.м. \(\approx1{,}66\cdot10^{-27}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`Z=N_p`,
      caption: "Зарядовое число",
      variables: String.raw`\(N_p\) — число протонов.`,
      conditions: "Ядро.",
      example: String.raw`\(Z=6\): 6 протонов.`,
    },
    {
      t: "formula",
      latex: String.raw`A=N_p+N_n`,
      caption: "Массовое число",
      variables: String.raw`\(N_n\) — число нейтронов.`,
      conditions: "Ядро.",
      example: String.raw`\(A=N_p+N_n\).`,
    },
    {
      t: "law",
      title: "Изотопы",
      statement: "Изотопы имеют одинаковое число протонов и разное число нейтронов.",
      formula: String.raw`A=Z+N`,
      conditions: "Изотопы.",
      meaning: "Химические свойства определяются зарядом ядра.",
    },
    {
      t: "derivation",
      title: "Число нейтронов",
      open: true,
      blocks: [
        { t: "p", text: "Массовое число равно числу нуклонов." },
        { t: "formula", latex: String.raw`A=Z+N.` },
        { t: "formula", latex: String.raw`N=A-Z.` },
      ],
    },
    {
      t: "theorem",
      title: "Зарядовое и массовое числа",
      statement: String.raw`\(A=Z+N\), \(Z\) — число протонов.`,
      conditions: "Ядро.",
      proof: [
        { t: "p", text: "Нуклоны — протоны и нейтроны." },
        { t: "p", text: "Массовое число — их суммарное число." },
      ],
    },
    {
      t: "svg",
      title: "Строение ядра",
      caption: "Ядро состоит из протонов и нейтронов.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Строение ядра">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="140" r="80"/>
    <circle cx="250" cy="120" r="14"/>
    <circle cx="300" cy="120" r="14"/>
    <circle cx="275" cy="160" r="14"/>
    <circle cx="315" cy="160" r="14"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="255" y="245">ядро</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Ядро атома состоит из протонов и нейтронов. Зарядовое число равно числу протонов, массовое — числу нуклонов.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "В ядре есть протоны и нейтроны. Число протонов задаёт элемент.",
    blocks: [
      {
        t: "p",
        text: "У кислорода Z = 8 — восемь протонов.",
      },
      {
        t: "p",
        text: "Нейтронов N = A − Z.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Массовое число \(27\), зарядовое \(13\). Сколько нейтронов?`,
      steps: [
        {
          text: String.raw`\(N=A-Z\).`,
          why: "Формула нейтронов.",
        },
        {
          text: String.raw`\(N=27-13=14\).`,
          why: "Вычисление.",
        },
      ],
      answer: "14",
    },
    {
      title: "Средний пример",
      statement: String.raw`Атом углерода (\(Z=6\)). Сколько протонов и электронов?`,
      steps: [
        {
          text: String.raw`\(Z=N_p\).`,
          why: "Число протонов.",
        },
        {
          text: "В нейтральном атоме 6 электронов.",
          why: "Заряд равен нулю.",
        },
      ],
      answer: "6 протонов и 6 электронов",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Массовое число \(12\), зарядовое \(6\). Сколько нейтронов?`,
      steps: [
        {
          text: String.raw`\(N=12-6\).`,
          why: "Формула нейтронов.",
        },
        {
          text: String.raw`\(N=6\).`,
          why: "Вычисление.",
        },
      ],
      answer: "6",
    },
  ],

  problems: [
    {
      id: "phnc-1",
      statement: String.raw`Массовое число \(27\), зарядовое \(13\). Сколько нейтронов?`,
      hints: [
        String.raw`\(N=A-Z\).`,
        "Ответ 14.",
      ],
      answer: "14",
      check: ["14"],
      solution: [
        { t: "formula", latex: String.raw`N=14.` },
      ],
    },
    {
      id: "phnc-2",
      statement: String.raw`Атом углерода (\(Z=6\)). Сколько протонов?`,
      hints: [
        String.raw`\(Z=N_p\).`,
        "Ответ 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`N_p=6.` },
      ],
    },
    {
      id: "phnc-3",
      statement: String.raw`Массовое число \(12\), зарядовое \(6\). Сколько нейтронов?`,
      hints: [
        String.raw`\(12-6\).`,
        "Ответ 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`N=6.` },
      ],
    },
    {
      id: "phnc-4",
      statement: String.raw`Атом кислорода (\(Z=8\)). Сколько электронов в нейтральном атоме?`,
      hints: [
        "Число электронов равно числу протонов.",
        "Ответ 8.",
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`N_e=8.` },
      ],
    },
    {
      id: "phnc-5",
      statement: String.raw`Зарядовое число \(26\). Сколько протонов?`,
      hints: [
        String.raw`\(Z=N_p\).`,
        "Ответ 26.",
      ],
      answer: "26",
      check: ["26"],
      solution: [
        { t: "formula", latex: String.raw`N_p=26.` },
      ],
    },
    {
      id: "phnc-6",
      statement: String.raw`Зарядовое число \(11\). Сколько протонов?`,
      hints: [
        String.raw`\(Z=N_p\).`,
        "Ответ 11.",
      ],
      answer: "11",
      check: ["11"],
      solution: [
        { t: "formula", latex: String.raw`N_p=11.` },
      ],
    },
    {
      id: "phnc-7",
      statement: String.raw`Массовое число \(32\), зарядовое \(16\). Сколько нейтронов?`,
      hints: [
        String.raw`\(32-16\).`,
        "Ответ 16.",
      ],
      answer: "16",
      check: ["16"],
      solution: [
        { t: "formula", latex: String.raw`N=16.` },
      ],
    },
    {
      id: "phnc-8",
      statement: String.raw`Массовое число \(40\), зарядовое \(20\). Сколько нейтронов?`,
      hints: [
        String.raw`\(40-20\).`,
        "Ответ 20.",
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`N=20.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают массовое и зарядовое числа.",
    "Считают, что массовое число равно числу протонов.",
    "Считают, что изотопы имеют разный заряд ядра.",
    "Забывают, что число электронов в нейтральном атоме равно числу протонов.",
    "Ошибаются в единицах измерения.",
    "Путают протоны и нейтроны.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Массовое число", String.raw`\(A=Z+N\)`],
      ["Число нейтронов", String.raw`\(N=A-Z\)`],
      ["Число протонов", String.raw`\(Z=A-N\)`],
      ["Заряд ядра", String.raw`\(q=Ze\)`],
      ["Элементарный заряд", String.raw`\(e=1{,}6\cdot10^{-19}\)`],
      ["Масса протона", String.raw`\(m_p\approx1{,}673\cdot10^{-27}\)`],
      ["Масса нейтрона", String.raw`\(m_n\approx1{,}675\cdot10^{-27}\)`],
      ["А.е.м.", String.raw`\(m_0\approx1{,}66\cdot10^{-27}\)`],
    ],
  },

  cards: [
    {
      id: "phnc-card-1",
      front: "Массовое число?",
      back: "A = Z + N.",
    },
    {
      id: "phnc-card-2",
      front: "Число нейтронов?",
      back: "N = A − Z.",
    },
    {
      id: "phnc-card-3",
      front: "Изотопы?",
      back: "Одинаковое Z, разное N.",
    },
  ],

  related: ["phys-atom-bohr", "phys-atom-mass-defect", "phys-atom-decay"],
};
