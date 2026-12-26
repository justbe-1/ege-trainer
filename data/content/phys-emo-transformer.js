/* ============================================================
   Тема «Трансформатор».
   Раздел: Электромагнитные колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-emo-transformer",

  theory: [
    { t: "h", text: "Трансформатор" },
    {
      t: "definition",
      term: "Трансформатор",
      text: "Устройство для изменения напряжения переменного тока с помощью электромагнитной индукции.",
    },
    {
      t: "law",
      title: "Трансформатор",
      statement: "Отношение напряжений на первичной и вторичной обмотках равно отношению чисел их витков.",
      formula: String.raw`\frac{U_1}{U_2}=\frac{N_1}{N_2}`,
      conditions: "Переменный ток, холостой ход.",
      meaning: "Повышающий трансформатор имеет больше витков во вторичной обмотке.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{U_1}{U_2}=\frac{N_1}{N_2}`,
      caption: "Отношение напряжений",
      variables: String.raw`\(U_i\) — напряжения, \(N_i\) — числа витков.`,
      conditions: "Трансформатор.",
      example: String.raw`\(N_1=200\), \(N_2=100\), \(U_1=220\): \(U_2=110\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`U_2=U_1\frac{N_2}{N_1}`,
      caption: "Вторичное напряжение",
      variables: String.raw`\(U_1\) — первичное напряжение.`,
      conditions: "Трансформатор.",
      example: String.raw`\(220\cdot100/200=110\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`N_2=N_1\frac{U_2}{U_1}`,
      caption: "Число витков вторичной обмотки",
      variables: String.raw`\(N_1\) — число витков первичной обмотки.`,
      conditions: "Трансформатор.",
      example: String.raw`\(200\cdot110/220=100\).`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{N_1}{N_2}`,
      caption: "Коэффициент трансформации",
      variables: String.raw`\(k\) — коэффициент трансформации.`,
      conditions: "Трансформатор.",
      example: String.raw`\(200/100=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{I_1}{I_2}=\frac{N_2}{N_1}`,
      caption: "Отношение токов",
      variables: String.raw`\(I_1,I_2\) — силы тока.`,
      conditions: "Идеальный трансформатор.",
      example: String.raw`Ток вторичной обмотки больше при меньшем числе витков.`,
    },
    {
      t: "formula",
      latex: String.raw`U_1I_1=U_2I_2`,
      caption: "Равенство мощностей",
      variables: String.raw`\(U_i,I_i\) — напряжения и токи.`,
      conditions: "Идеальный трансформатор.",
      example: String.raw`Мощности равны.`,
    },
    {
      t: "formula",
      latex: String.raw`P_1=P_2`,
      caption: "Мощность",
      variables: String.raw`\(P_1,P_2\) — мощности.`,
      conditions: "Идеальный трансформатор.",
      example: String.raw`Энергия сохраняется.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{P_2}{P_1}`,
      caption: "КПД трансформатора",
      variables: String.raw`\(P_2\) — полезная мощность.`,
      conditions: "Реальный трансформатор.",
      example: String.raw`КПД близок к 1.`,
    },
    {
      t: "formula",
      latex: String.raw`I_2=I_1\frac{N_1}{N_2}`,
      caption: "Ток вторичной обмотки",
      variables: String.raw`\(I_1\) — ток первичной обмотки.`,
      conditions: "Идеальный трансформатор.",
      example: String.raw`\(U_1=220\), \(I_1=0{,}5\), \(U_2=110\): \(I_2=1\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{U_1}{U_2}`,
      caption: "Коэффициент через напряжения",
      variables: String.raw`\(U_1,U_2\) — напряжения.`,
      conditions: "Трансформатор.",
      example: String.raw`\(220/110=2\).`,
    },
    {
      t: "law",
      title: "Коэффициент трансформации",
      statement: "Коэффициент трансформации равен отношению числа витков первичной обмотки к числу витков вторичной.",
      formula: String.raw`k=\frac{N_1}{N_2}`,
      conditions: "Трансформатор.",
      meaning: "При k > 1 трансформатор понижающий, при k < 1 — повышающий.",
    },
    {
      t: "derivation",
      title: "Вторичное напряжение",
      open: true,
      blocks: [
        { t: "p", text: "Напряжения пропорциональны числам витков." },
        { t: "formula", latex: String.raw`\frac{U_1}{U_2}=\frac{N_1}{N_2}.` },
        { t: "formula", latex: String.raw`U_2=U_1\frac{N_2}{N_1}.` },
      ],
    },
    {
      t: "theorem",
      title: "Коэффициент трансформации",
      statement: String.raw`\(k=N_1/N_2=U_1/U_2\).`,
      conditions: "Трансформатор.",
      proof: [
        { t: "p", text: "ЭДС индукции пропорциональна числу витков." },
        { t: "p", text: "Поэтому отношение напряжений равно отношению витков." },
      ],
    },
    {
      t: "svg",
      title: "Трансформатор",
      caption: "Первичная и вторичная обмотки на общем сердечнике.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Трансформатор">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="180" y="80" width="200" height="120"/>
    <line x1="180" y1="140" x2="380" y2="140"/>
    <path d="M 220 140 Q 240 100 260 140 Q 280 100 300 140 Q 320 100 340 140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="140" y="70">N₁</text>
    <text x="390" y="70">N₂</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Трансформатор изменяет напряжение переменного тока. Отношение напряжений равно отношению чисел витков, а для идеального трансформатора мощности обмоток равны.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Больше витков — больше напряжение.",
    blocks: [
      {
        t: "p",
        text: "200 витков на 220 В: при 100 витках вторичной обмотки напряжение 220 · 100/200 = 110 В.",
      },
      {
        t: "p",
        text: "Трансформатор работает только на переменном токе.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Первичная обмотка \(200\) витков, вторичная \(100\), первичное напряжение \(220\) В. Найдите вторичное.`,
      steps: [
        {
          text: String.raw`\(U_2=U_1N_2/N_1\).`,
          why: "Формула трансформатора.",
        },
        {
          text: String.raw`\(U_2=220\cdot100/200=110\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "110 В",
    },
    {
      title: "Средний пример",
      statement: String.raw`Первичная обмотка \(100\) витков, вторичная \(200\), напряжение \(110\) В. Найдите вторичное.`,
      steps: [
        {
          text: String.raw`\(U_2=110\cdot200/100\).`,
          why: "Формула трансформатора.",
        },
        {
          text: String.raw`\(U_2=220\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "220 В",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Первичное напряжение \(220\) В, вторичное \(110\) В, первичная обмотка \(200\) витков. Сколько витков во вторичной?`,
      steps: [
        {
          text: String.raw`\(N_2=N_1U_2/U_1\).`,
          why: "Формула трансформатора.",
        },
        {
          text: String.raw`\(N_2=200\cdot110/220=100\).`,
          why: "Вычисление.",
        },
      ],
      answer: "100",
    },
  ],

  problems: [
    {
      id: "phot-1",
      statement: String.raw`Первичная обмотка \(200\) витков, вторичная \(100\), первичное напряжение \(220\) В. Найдите вторичное.`,
      hints: [
        String.raw`\(U_2=U_1N_2/N_1\).`,
        "Ответ 110 В.",
      ],
      answer: "110 В",
      check: ["110", "110В", "110 В"],
      solution: [
        { t: "formula", latex: String.raw`U_2=110.` },
      ],
    },
    {
      id: "phot-2",
      statement: String.raw`Первичная обмотка \(100\) витков, вторичная \(200\), напряжение \(110\) В. Найдите вторичное.`,
      hints: [
        String.raw`\(110\cdot200/100\).`,
        "Ответ 220 В.",
      ],
      answer: "220 В",
      check: ["220", "220В", "220 В"],
      solution: [
        { t: "formula", latex: String.raw`U_2=220.` },
      ],
    },
    {
      id: "phot-3",
      statement: String.raw`Первичное напряжение \(220\) В, вторичное \(110\) В, первичная обмотка \(200\) витков. Сколько витков во вторичной?`,
      hints: [
        String.raw`\(N_2=N_1U_2/U_1\).`,
        "Ответ 100.",
      ],
      answer: "100",
      check: ["100"],
      solution: [
        { t: "formula", latex: String.raw`N_2=100.` },
      ],
    },
    {
      id: "phot-4",
      statement: String.raw`Первичная обмотка \(100\) витков, вторичная \(400\), напряжение \(50\) В. Найдите вторичное.`,
      hints: [
        String.raw`\(50\cdot400/100\).`,
        "Ответ 200 В.",
      ],
      answer: "200 В",
      check: ["200", "200В", "200 В"],
      solution: [
        { t: "formula", latex: String.raw`U_2=200.` },
      ],
    },
    {
      id: "phot-5",
      statement: String.raw`Первичное напряжение \(200\) В, вторичное \(50\) В, первичная обмотка \(400\) витков. Сколько витков во вторичной?`,
      hints: [
        String.raw`\(400\cdot50/200\).`,
        "Ответ 100.",
      ],
      answer: "100",
      check: ["100"],
      solution: [
        { t: "formula", latex: String.raw`N_2=100.` },
      ],
    },
    {
      id: "phot-6",
      statement: String.raw`Первичная обмотка \(200\) витков, вторичная \(100\). Найдите коэффициент трансформации.`,
      hints: [
        String.raw`\(k=N_1/N_2\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`k=2.` },
      ],
    },
    {
      id: "phot-7",
      statement: String.raw`Первичное напряжение \(220\) В, ток первичной обмотки \(0{,}5\) А, вторичное напряжение \(110\) В. Найдите ток вторичной обмотки.`,
      hints: [
        String.raw`\(U_1I_1=U_2I_2\).`,
        String.raw`\(220\cdot0{,}5/110=1\).`,
      ],
      answer: "1 А",
      check: ["1", "1А", "1 А"],
      solution: [
        { t: "formula", latex: String.raw`I_2=1.` },
      ],
    },
    {
      id: "phot-8",
      statement: String.raw`Первичное напряжение \(100\) В, вторичное \(200\) В, первичная обмотка \(100\) витков. Сколько витков во вторичной?`,
      hints: [
        String.raw`\(N_2=N_1U_2/U_1\).`,
        "Ответ 200.",
      ],
      answer: "200",
      check: ["200"],
      solution: [
        { t: "formula", latex: String.raw`N_2=200.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают первичную и вторичную обмотки.",
    "Считают, что трансформатор работает на постоянном токе.",
    "Неверно применяют отношение витков.",
    "Считают, что мощность увеличивается.",
    "Путают коэффициент трансформации и КПД.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Отношение напряжений", String.raw`\(U_1/U_2=N_1/N_2\)`],
      ["Вторичное напряжение", String.raw`\(U_2=U_1N_2/N_1\)`],
      ["Витки вторичной", String.raw`\(N_2=N_1U_2/U_1\)`],
      ["Коэффициент", String.raw`\(k=N_1/N_2\)`],
      ["Отношение токов", String.raw`\(I_1/I_2=N_2/N_1\)`],
      ["Мощности", String.raw`\(U_1I_1=U_2I_2\)`],
      ["КПД", String.raw`\(\eta=P_2/P_1\)`],
      ["Ток вторичной", String.raw`\(I_2=I_1N_1/N_2\)`],
    ],
  },

  cards: [
    {
      id: "phot-card-1",
      front: "Отношение напряжений трансформатора?",
      back: "U₁/U₂ = N₁/N₂.",
    },
    {
      id: "phot-card-2",
      front: "Повышающий трансформатор?",
      back: "Вторичная обмотка имеет больше витков.",
    },
    {
      id: "phot-card-3",
      front: "Коэффициент трансформации?",
      back: "k = N₁/N₂ = U₁/U₂.",
    },
  ],

  related: ["phys-emo-ac", "phys-emi-faraday", "phys-dc-power"],
};
