/* ============================================================
   Тема «Работа и мощность тока».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-power",

  theory: [
    { t: "h", text: "Работа тока" },
    {
      t: "definition",
      term: "Работа тока",
      text: "Работа электрического поля по перемещению зарядов на участке цепи.",
    },
    {
      t: "law",
      title: "Работа тока",
      statement: "Работа тока равна произведению напряжения, силы тока и времени.",
      formula: String.raw`A=UIt`,
      conditions: "Постоянный ток.",
      meaning: "Работа показывает, сколько энергии передано участку цепи.",
    },
    {
      t: "formula",
      latex: String.raw`A=UIt`,
      caption: "Работа тока",
      variables: String.raw`\(U\) — напряжение, \(I\) — сила тока, \(t\) — время.`,
      conditions: "Постоянный ток.",
      example: String.raw`\(U=10\), \(I=2\), \(t=5\): \(A=100\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Pt`,
      caption: "Через мощность",
      variables: String.raw`\(P\) — мощность.`,
      conditions: "Постоянная мощность.",
      example: String.raw`\(P=100\), \(t=60\): \(A=6000\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{J}=1\ \mathrm{W\cdot s}`,
      caption: "Единица работы",
      variables: String.raw`Джоуль — единица работы.`,
      conditions: "СИ.",
      example: String.raw`\(1\) Вт за \(1\) с.`,
    },
    { t: "h", text: "Мощность тока" },
    {
      t: "definition",
      term: "Мощность тока",
      text: "Работа тока, совершаемая за единицу времени.",
    },
    {
      t: "law",
      title: "Мощность тока",
      statement: "Мощность тока равна произведению напряжения на силу тока.",
      formula: String.raw`P=UI`,
      conditions: "Постоянный ток.",
      meaning: "Мощность показывает быстроту совершения работы.",
    },
    {
      t: "formula",
      latex: String.raw`P=UI`,
      caption: "Мощность тока",
      variables: String.raw`\(U\) — напряжение, \(I\) — сила тока.`,
      conditions: "Участок цепи.",
      example: String.raw`\(U=10\), \(I=2\): \(P=20\) Вт.`,
    },
    {
      t: "formula",
      latex: String.raw`P=\frac{U^2}{R}`,
      caption: "Через напряжение и сопротивление",
      variables: String.raw`\(R\) — сопротивление.`,
      conditions: "Участок цепи.",
      example: String.raw`\(U=12\), \(R=4\): \(P=36\) Вт.`,
    },
    {
      t: "formula",
      latex: String.raw`P=I^2R`,
      caption: "Через силу тока и сопротивление",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Участок цепи.",
      example: String.raw`\(I=2\), \(R=5\): \(P=20\) Вт.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{W}=1\ \mathrm{V\cdot A}`,
      caption: "Единица мощности",
      variables: String.raw`Ватт — единица мощности.`,
      conditions: "СИ.",
      example: String.raw`\(1\) В на \(1\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=I^2Rt`,
      caption: "Теплота тока",
      variables: String.raw`\(Q\) — выделившаяся теплота.`,
      conditions: "Закон Джоуля–Ленца.",
      example: String.raw`\(I=2\), \(R=5\), \(t=10\): \(Q=200\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{U}{\mathcal{E}}`,
      caption: "КПД источника",
      variables: String.raw`\(\mathcal{E}\) — ЭДС источника.`,
      conditions: "Полная цепь.",
      example: String.raw`\(U=10\), \(\mathcal{E}=12\): \(\eta\approx0{,}833\).`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{R}{R+r}`,
      caption: "КПД через сопротивления",
      variables: String.raw`\(R\) — внешнее, \(r\) — внутреннее сопротивление.`,
      conditions: "Полная цепь.",
      example: String.raw`\(R=5\), \(r=1\): \(\eta\approx0{,}833\).`,
    },
    {
      t: "derivation",
      title: "Мощность тока",
      open: true,
      blocks: [
        { t: "p", text: "Работа тока за время t: A = UIt." },
        { t: "p", text: "Мощность — работа за единицу времени." },
        { t: "formula", latex: String.raw`P=\frac At=UI.` },
      ],
    },
    {
      t: "theorem",
      title: "Мощность тока",
      statement: String.raw`\(P=UI=U^2/R=I^2R\).`,
      conditions: "Участок цепи.",
      proof: [
        { t: "p", text: "P = A/t = UI." },
        { t: "p", text: "По закону Ома U = IR." },
      ],
    },
    {
      t: "svg",
      title: "Мощность тока",
      caption: "Мощность равна произведению напряжения на силу тока.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Мощность тока">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="80" width="360" height="120"/>
    <circle cx="280" cy="200" r="20"/>
    <line x1="240" y1="80" x2="240" y2="40"/>
    <line x1="320" y1="80" x2="320" y2="40"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="230" y="30">P = UI</text>
    <text x="265" y="255">лампа</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Работа тока равна произведению напряжения, силы тока и времени. Мощность — работа в единицу времени. Для участка цепи P = UI = U²/R = I²R.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Мощность — сколько энергии в секунду потребляет прибор.",
    blocks: [
      {
        t: "p",
        text: "При 10 В и токе 2 А мощность 20 Вт.",
      },
      {
        t: "p",
        text: "Работа тока A = UIt.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Напряжение \(10\) В, сила тока \(2\) А. Найдите мощность.`,
      steps: [
        {
          text: String.raw`\(P=UI\).`,
          why: "Формула мощности.",
        },
        {
          text: String.raw`\(P=10\cdot2=20\) Вт.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 Вт",
    },
    {
      title: "Средний пример",
      statement: String.raw`Напряжение \(20\) В, сила тока \(3\) А. Найдите мощность.`,
      steps: [
        {
          text: String.raw`\(P=20\cdot3\).`,
          why: "Формула мощности.",
        },
        {
          text: String.raw`\(P=60\) Вт.`,
          why: "Вычисление.",
        },
      ],
      answer: "60 Вт",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Мощность \(100\) Вт, напряжение \(10\) В. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=P/U\).`,
          why: "Выражение силы тока.",
        },
        {
          text: String.raw`\(I=10\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 А",
    },
  ],

  problems: [
    {
      id: "phpw-1",
      statement: String.raw`Напряжение \(10\) В, сила тока \(2\) А. Найдите мощность.`,
      hints: [
        String.raw`\(P=UI\).`,
        "Ответ 20 Вт.",
      ],
      answer: "20 Вт",
      check: ["20", "20Вт", "20 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=20.` },
      ],
    },
    {
      id: "phpw-2",
      statement: String.raw`Напряжение \(20\) В, сила тока \(3\) А. Найдите мощность.`,
      hints: [
        String.raw`\(P=20\cdot3\).`,
        "Ответ 60 Вт.",
      ],
      answer: "60 Вт",
      check: ["60", "60Вт", "60 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=60.` },
      ],
    },
    {
      id: "phpw-3",
      statement: String.raw`Напряжение \(5\) В, сила тока \(4\) А. Найдите мощность.`,
      hints: [
        String.raw`\(P=5\cdot4\).`,
        "Ответ 20 Вт.",
      ],
      answer: "20 Вт",
      check: ["20", "20Вт", "20 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=20.` },
      ],
    },
    {
      id: "phpw-4",
      statement: String.raw`Мощность \(100\) Вт, напряжение \(10\) В. Найдите силу тока.`,
      hints: [
        String.raw`\(I=P/U\).`,
        "Ответ 10 А.",
      ],
      answer: "10 А",
      check: ["10", "10А", "10 А"],
      solution: [
        { t: "formula", latex: String.raw`I=10.` },
      ],
    },
    {
      id: "phpw-5",
      statement: String.raw`Напряжение \(12\) В, сила тока \(2\) А. Найдите мощность.`,
      hints: [
        String.raw`\(P=12\cdot2\).`,
        "Ответ 24 Вт.",
      ],
      answer: "24 Вт",
      check: ["24", "24Вт", "24 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=24.` },
      ],
    },
    {
      id: "phpw-6",
      statement: String.raw`Напряжение \(10\) В, сила тока \(2\) А, время \(5\) с. Найдите работу тока.`,
      hints: [
        String.raw`\(A=UIt\).`,
        "Ответ 100 Дж.",
      ],
      answer: "100 Дж",
      check: ["100", "100Дж", "100 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=100.` },
      ],
    },
    {
      id: "phpw-7",
      statement: String.raw`Напряжение \(12\) В, сопротивление \(4\) Ом. Найдите мощность.`,
      hints: [
        String.raw`\(P=U^2/R\).`,
        "Ответ 36 Вт.",
      ],
      answer: "36 Вт",
      check: ["36", "36Вт", "36 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=36.` },
      ],
    },
    {
      id: "phpw-8",
      statement: String.raw`Сила тока \(2\) А, сопротивление \(5\) Ом. Найдите мощность.`,
      hints: [
        String.raw`\(P=I^2R\).`,
        "Ответ 20 Вт.",
      ],
      answer: "20 Вт",
      check: ["20", "20Вт", "20 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=20.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают работу и мощность.",
    "Забывают, что мощность зависит от времени только через работу.",
    "Неверно применяют формулы P = U²/R и P = I²R.",
    "Путают единицы измерения.",
    "Считают, что мощность не зависит от напряжения.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Работа тока", String.raw`\(A=UIt\)`],
      ["Через мощность", String.raw`\(A=Pt\)`],
      ["Мощность", String.raw`\(P=UI\)`],
      ["Через напряжение", String.raw`\(P=U^2/R\)`],
      ["Через ток", String.raw`\(P=I^2R\)`],
      ["Теплота", String.raw`\(Q=I^2Rt\)`],
      ["КПД источника", String.raw`\(\eta=U/\mathcal{E}\)`],
      ["КПД через R", String.raw`\(\eta=R/(R+r)\)`],
    ],
  },

  cards: [
    {
      id: "phpw-card-1",
      front: "Мощность тока?",
      back: "P = UI.",
    },
    {
      id: "phpw-card-2",
      front: "Работа тока?",
      back: "A = UIt.",
    },
    {
      id: "phpw-card-3",
      front: "Мощность через сопротивление?",
      back: "P = U²/R = I²R.",
    },
  ],

  related: ["phys-dc-ohm", "phys-con-work-energy", "phys-thermo-cycles"],
};
