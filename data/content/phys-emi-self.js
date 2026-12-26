/* ============================================================
   Тема «Самоиндукция и индуктивность».
   Раздел: Электромагнитная индукция (физика).
   ============================================================ */

export default {
  id: "phys-emi-self",

  theory: [
    { t: "h", text: "Самоиндукция" },
    {
      t: "definition",
      term: "Самоиндукция",
      text: "Явление возникновения ЭДС индукции в проводнике при изменении силы тока в нём самом.",
    },
    {
      t: "law",
      title: "Самоиндукция",
      statement: "При изменении тока в катушке возникает ЭДС самоиндукции, пропорциональная индуктивности и скорости изменения тока.",
      formula: String.raw`\mathcal{E}_s=-L\frac{\Delta I}{\Delta t}`,
      conditions: "Катушка индуктивности.",
      meaning: "Катушка противодействует изменению тока.",
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}_s=-L\frac{\Delta I}{\Delta t}`,
      caption: "ЭДС самоиндукции",
      variables: String.raw`\(L\) — индуктивность, \(\Delta I\) — изменение тока, \(\Delta t\) — время.`,
      conditions: "Катушка.",
      example: String.raw`\(L=2\), \(\Delta I=3\), \(\Delta t=6\): \(|\mathcal{E}_s|=1\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}_s=L\frac{\Delta I}{\Delta t}`,
      caption: "Модуль ЭДС",
      variables: String.raw`\(L\) — индуктивность.`,
      conditions: "Катушка.",
      example: String.raw`\(2\cdot3/6=1\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\Phi=LI`,
      caption: "Магнитный поток катушки",
      variables: String.raw`\(L\) — индуктивность, \(I\) — сила тока.`,
      conditions: "Катушка.",
      example: String.raw`\(L=2\), \(I=3\): \(\Phi=6\) Вб.`,
    },
    {
      t: "formula",
      latex: String.raw`L=\frac{\Phi}{I}`,
      caption: "Индуктивность",
      variables: String.raw`\(\Phi\) — магнитный поток.`,
      conditions: "Катушка.",
      example: String.raw`\(6/3=2\) Гн.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}_s=-\frac{\Delta\Phi}{\Delta t}`,
      caption: "Через магнитный поток",
      variables: String.raw`\(\Delta\Phi\) — изменение потока.`,
      conditions: "Катушка.",
      example: String.raw`Закон Фарадея.`,
    },
    { t: "h", text: "Индуктивность и энергия" },
    {
      t: "definition",
      term: "Индуктивность",
      text: "Физическая величина, характеризующая способность катушки создавать магнитный поток при прохождении тока.",
    },
    {
      t: "formula",
      latex: String.raw`L=\frac{\Phi}{I}`,
      caption: "Определение индуктивности",
      variables: String.raw`\(\Phi\) — поток, \(I\) — ток.`,
      conditions: "Катушка.",
      example: String.raw`Индуктивность в генри.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{LI^2}{2}`,
      caption: "Энергия магнитного поля",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Катушка с током.",
      example: String.raw`\(L=2\), \(I=3\): \(W=9\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`L=\frac{2W}{I^2}`,
      caption: "Индуктивность через энергию",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Катушка.",
      example: String.raw`\(W=9\), \(I=3\): \(L=2\) Гн.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{H}=1\ \mathrm{Wb/A}`,
      caption: "Единица индуктивности",
      variables: String.raw`Генри — единица индуктивности.`,
      conditions: "СИ.",
      example: String.raw`\(1\) Вб на \(1\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}_s=-L\frac{\mathrm{d}I}{\mathrm{d}t}`,
      caption: "Мгновенная ЭДС",
      variables: String.raw`\(\mathrm{d}I/\mathrm{d}t\) — скорость изменения тока.`,
      conditions: "Катушка.",
      example: String.raw`Мгновенная ЭДС самоиндукции.`,
    },
    {
      t: "formula",
      latex: String.raw`L=\mu_0 n^2 V`,
      caption: "Индуктивность соленоида",
      variables: String.raw`\(n\) — число витков на единицу длины, \(V\) — объём.`,
      conditions: "Длинный соленоид.",
      example: String.raw`Индуктивность зависит от размеров и числа витков.`,
    },
    {
      t: "law",
      title: "Индуктивность",
      statement: "Индуктивность равна отношению магнитного потока к силе тока.",
      formula: String.raw`L=\frac{\Phi}{I}`,
      conditions: "Катушка.",
      meaning: "Индуктивность зависит от формы и числа витков.",
    },
    {
      t: "derivation",
      title: "ЭДС самоиндукции",
      open: true,
      blocks: [
        { t: "p", text: "Поток катушки пропорционален току: Φ = LI." },
        { t: "p", text: "По закону Фарадея: ℰ = −ΔΦ/Δt." },
        { t: "formula", latex: String.raw`\mathcal{E}_s=-L\frac{\Delta I}{\Delta t}.` },
      ],
    },
    {
      t: "theorem",
      title: "ЭДС самоиндукции",
      statement: String.raw`\(\mathcal{E}_s=-L\Delta I/\Delta t\).`,
      conditions: "Катушка.",
      proof: [
        { t: "p", text: "Изменение тока меняет магнитный поток." },
        { t: "p", text: "По закону Фарадея возникает ЭДС." },
      ],
    },
    {
      t: "svg",
      title: "Катушка индуктивности",
      caption: "При изменении тока в катушке возникает ЭДС самоиндукции.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Катушка индуктивности">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <path d="M 160 140 Q 180 90 200 140 Q 220 90 240 140 Q 260 90 280 140 Q 300 90 320 140"/>
    <line x1="120" y1="140" x2="160" y2="140"/>
    <line x1="320" y1="140" x2="380" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="250" y="110">L</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Самоиндукция — частный случай электромагнитной индукции. При изменении тока в катушке возникает ЭДС самоиндукции, пропорциональная индуктивности и скорости изменения тока.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Катушка «не любит» резких изменений тока.",
    blocks: [
      {
        t: "p",
        text: "Катушка 2 Гн, ток изменился на 3 А за 6 с: ЭДС 2 · 3 / 6 = 1 В.",
      },
      {
        t: "p",
        text: "Энергия катушки: W = LI²/2.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Индуктивность \(2\) Гн, ток изменился на \(3\) А за \(6\) с. Найдите модуль ЭДС самоиндукции.`,
      steps: [
        {
          text: String.raw`\(\mathcal{E}_s=L\Delta I/\Delta t\).`,
          why: "Формула ЭДС.",
        },
        {
          text: String.raw`\(\mathcal{E}_s=2\cdot3/6=1\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 В",
    },
    {
      title: "Средний пример",
      statement: String.raw`Индуктивность \(4\) Гн, ток изменился на \(2\) А за \(8\) с. Найдите модуль ЭДС.`,
      steps: [
        {
          text: String.raw`\(\mathcal{E}_s=4\cdot2/8\).`,
          why: "Формула ЭДС.",
        },
        {
          text: String.raw`\(\mathcal{E}_s=1\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 В",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Индуктивность \(2\) Гн, ток изменился на \(4\) А за \(2\) с. Найдите модуль ЭДС.`,
      steps: [
        {
          text: String.raw`\(\mathcal{E}_s=2\cdot4/2\).`,
          why: "Формула ЭДС.",
        },
        {
          text: String.raw`\(\mathcal{E}_s=4\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 В",
    },
  ],

  problems: [
    {
      id: "phis-1",
      statement: String.raw`Индуктивность \(2\) Гн, ток изменился на \(3\) А за \(6\) с. Найдите модуль ЭДС самоиндукции.`,
      hints: [
        String.raw`\(\mathcal{E}_s=L\Delta I/\Delta t\).`,
        "Ответ 1 В.",
      ],
      answer: "1 В",
      check: ["1", "1В", "1 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}_s=1.` },
      ],
    },
    {
      id: "phis-2",
      statement: String.raw`Индуктивность \(4\) Гн, ток изменился на \(2\) А за \(8\) с. Найдите модуль ЭДС.`,
      hints: [
        String.raw`\(4\cdot2/8\).`,
        "Ответ 1 В.",
      ],
      answer: "1 В",
      check: ["1", "1В", "1 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}_s=1.` },
      ],
    },
    {
      id: "phis-3",
      statement: String.raw`Индуктивность \(2\) Гн, ток изменился на \(4\) А за \(2\) с. Найдите модуль ЭДС.`,
      hints: [
        String.raw`\(2\cdot4/2\).`,
        "Ответ 4 В.",
      ],
      answer: "4 В",
      check: ["4", "4В", "4 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}_s=4.` },
      ],
    },
    {
      id: "phis-4",
      statement: String.raw`Индуктивность \(5\) Гн, ток изменился на \(2\) А за \(5\) с. Найдите модуль ЭДС.`,
      hints: [
        String.raw`\(5\cdot2/5\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}_s=2.` },
      ],
    },
    {
      id: "phis-5",
      statement: String.raw`Индуктивность \(3\) Гн, ток изменился на \(6\) А за \(9\) с. Найдите модуль ЭДС.`,
      hints: [
        String.raw`\(3\cdot6/9\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}_s=2.` },
      ],
    },
    {
      id: "phis-6",
      statement: String.raw`Индуктивность \(2\) Гн, сила тока \(3\) А. Найдите энергию магнитного поля.`,
      hints: [
        String.raw`\(W=LI^2/2\).`,
        "Ответ 9 Дж.",
      ],
      answer: "9 Дж",
      check: ["9", "9Дж", "9 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=9.` },
      ],
    },
    {
      id: "phis-7",
      statement: String.raw`Энергия \(9\) Дж, сила тока \(3\) А. Найдите индуктивность.`,
      hints: [
        String.raw`\(L=2W/I^2\).`,
        "Ответ 2 Гн.",
      ],
      answer: "2 Гн",
      check: ["2", "2Гн", "2 Гн"],
      solution: [
        { t: "formula", latex: String.raw`L=2.` },
      ],
    },
    {
      id: "phis-8",
      statement: String.raw`Индуктивность \(4\) Гн, сила тока \(2\) А. Найдите энергию.`,
      hints: [
        String.raw`\(4\cdot4/2\).`,
        "Ответ 8 Дж.",
      ],
      answer: "8 Дж",
      check: ["8", "8Дж", "8 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=8.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают знак минус в ЭДС самоиндукции.",
    "Путают индуктивность и магнитный поток.",
    "Неверно применяют формулу через поток.",
    "Считают, что энергия зависит только от тока.",
    "Путают единицы измерения.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["ЭДС самоиндукции", String.raw`\(\mathcal{E}_s=-L\Delta I/\Delta t\)`],
      ["Модуль", String.raw`\(\mathcal{E}_s=L\Delta I/\Delta t\)`],
      ["Магнитный поток", String.raw`\(\Phi=LI\)`],
      ["Индуктивность", String.raw`\(L=\Phi/I\)`],
      ["Через поток", String.raw`\(\mathcal{E}_s=-\Delta\Phi/\Delta t\)`],
      ["Энергия", String.raw`\(W=LI^2/2\)`],
      ["Индуктивность через энергию", String.raw`\(L=2W/I^2\)`],
      ["Единица", String.raw`\(1\ \mathrm{H}=1\ \mathrm{Wb/A}\)`],
    ],
  },

  cards: [
    {
      id: "phis-card-1",
      front: "ЭДС самоиндукции?",
      back: "ℰs = −LΔI/Δt.",
    },
    {
      id: "phis-card-2",
      front: "Индуктивность?",
      back: "Способность катушки создавать магнитный поток.",
    },
    {
      id: "phis-card-3",
      front: "Энергия катушки?",
      back: "W = LI²/2.",
    },
  ],

  related: ["phys-emi-faraday", "phys-emo-circuit", "phys-dc-emf"],
};
