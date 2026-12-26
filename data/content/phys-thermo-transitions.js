/* ============================================================
   Тема «Фазовые переходы».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-transitions",

  theory: [
    { t: "h", text: "Плавление и кристаллизация" },
    {
      t: "definition",
      term: "Плавление",
      text: "Переход вещества из твёрдого состояния в жидкое при постоянной температуре плавления.",
    },
    {
      t: "law",
      title: "Теплота плавления",
      statement: "Количество теплоты, необходимое для плавления, равно произведению удельной теплоты плавления на массу вещества.",
      formula: String.raw`Q=\lambda m`,
      conditions: "Плавление при температуре плавления.",
      meaning: "Теплота идёт на разрушение кристаллической решётки.",
    },
    {
      t: "formula",
      latex: String.raw`Q=\lambda m`,
      caption: "Теплота плавления",
      variables: String.raw`\(\lambda\) — удельная теплота плавления, \(m\) — масса.`,
      conditions: "Плавление.",
      example: String.raw`\(m=2\), \(\lambda=330\) кДж/кг: \(Q=660\) кДж.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac Qm`,
      caption: "Удельная теплота плавления",
      variables: String.raw`\(Q\) — теплота, \(m\) — масса.`,
      conditions: "Плавление.",
      example: String.raw`Для льда \(\lambda\approx330\) кДж/кг.`,
    },
    {
      t: "formula",
      latex: String.raw`m=\frac Q\lambda`,
      caption: "Масса",
      variables: String.raw`\(\lambda\) — удельная теплота плавления.`,
      conditions: "Плавление.",
      example: String.raw`Чем больше \(\lambda\), тем меньше масса.`,
    },
    { t: "h", text: "Парообразование и конденсация" },
    {
      t: "definition",
      term: "Парообразование",
      text: "Переход вещества из жидкого состояния в газообразное при температуре кипения.",
    },
    {
      t: "law",
      title: "Теплота парообразования",
      statement: "Количество теплоты, необходимое для парообразования, равно произведению удельной теплоты парообразования на массу вещества.",
      formula: String.raw`Q=Lm`,
      conditions: "Кипение или испарение при постоянной температуре.",
      meaning: "Теплота идёт на разрыв связей между молекулами.",
    },
    {
      t: "formula",
      latex: String.raw`Q=Lm`,
      caption: "Теплота парообразования",
      variables: String.raw`\(L\) — удельная теплота парообразования, \(m\) — масса.`,
      conditions: "Парообразование.",
      example: String.raw`\(m=0{,}5\), \(L=2300\) кДж/кг: \(Q=1150\) кДж.`,
    },
    {
      t: "formula",
      latex: String.raw`L=\frac Qm`,
      caption: "Удельная теплота парообразования",
      variables: String.raw`\(Q\) — теплота, \(m\) — масса.`,
      conditions: "Парообразование.",
      example: String.raw`Для воды \(L\approx2300\) кДж/кг.`,
    },
    {
      t: "formula",
      latex: String.raw`m=\frac QL`,
      caption: "Масса",
      variables: String.raw`\(L\) — удельная теплота парообразования.`,
      conditions: "Парообразование.",
      example: String.raw`Масса испарившейся жидкости.`,
    },
    { t: "h", text: "Нагревание и фазовый переход" },
    {
      t: "formula",
      latex: String.raw`Q=cm\Delta T`,
      caption: "Нагревание",
      variables: String.raw`\(c\) — удельная теплоёмкость.`,
      conditions: "Без фазового перехода.",
      example: String.raw`Нагревание воды.`,
    },
    {
      t: "formula",
      latex: String.raw`Q_{\mathrm{total}}=cm\Delta T+\lambda m`,
      caption: "Нагревание и плавление",
      variables: String.raw`\(c\) — удельная теплоёмкость.`,
      conditions: "Нагревание до плавления и плавление.",
      example: String.raw`Лёд нагревают и плавят.`,
    },
    {
      t: "formula",
      latex: String.raw`Q_{\mathrm{total}}=cm\Delta T+Lm`,
      caption: "Нагревание и парообразование",
      variables: String.raw`\(c\) — удельная теплоёмкость.`,
      conditions: "Нагревание до кипения и парообразование.",
      example: String.raw`Воду нагревают и испаряют.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=qm`,
      caption: "Теплота сгорания топлива",
      variables: String.raw`\(q\) — удельная теплота сгорания.`,
      conditions: "Сгорание топлива.",
      example: String.raw`Теплота при сгорании топлива.`,
    },
    {
      t: "theorem",
      title: "Теплота фазового перехода",
      statement: String.raw`\(Q=\lambda m\) при плавлении и \(Q=Lm\) при парообразовании.`,
      conditions: "Температура постоянна.",
      proof: [
        { t: "p", text: "При фазовом переходе температура не меняется." },
        { t: "p", text: "Теплота пропорциональна массе вещества." },
      ],
    },
    {
      t: "derivation",
      title: "Нагревание и плавление",
      open: true,
      blocks: [
        { t: "p", text: "Сначала вещество нагревается: Q₁ = cmΔT." },
        { t: "p", text: "Затем плавится: Q₂ = λm." },
        { t: "formula", latex: String.raw`Q_{\mathrm{total}}=cm\Delta T+\lambda m.` },
      ],
    },
    {
      t: "svg",
      title: "Кривая нагревания",
      caption: "На участках плавления и кипения температура не меняется.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Кривая нагревания">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="230" x2="500" y2="230"/>
    <line x1="80" y1="230" x2="80" y2="50"/>
    <path d="M 100 210 L 170 130 L 220 130 L 300 70 L 360 70 L 440 40"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="235">Q</text>
    <text x="50" y="50">T</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При плавлении и парообразовании температура вещества не меняется. Теплота фазового перехода вычисляется по формулам Q = λm и Q = Lm.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чтобы расплавить или испарить вещество, нужно тепло. Температура при этом не меняется.",
    blocks: [
      {
        t: "p",
        text: "Расплавить 2 кг льда: 330 · 2 = 660 кДж.",
      },
      {
        t: "p",
        text: "Испарить 1 кг воды: 2300 кДж.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сколько теплоты нужно, чтобы расплавить \(2\) кг льда (\(\lambda=330\) кДж/кг)?`,
      steps: [
        {
          text: String.raw`\(Q=\lambda m\).`,
          why: "Формула плавления.",
        },
        {
          text: String.raw`\(Q=330\cdot2=660\) кДж.`,
          why: "Вычисление.",
        },
      ],
      answer: "660 кДж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Сколько теплоты нужно, чтобы испарить \(0{,}5\) кг воды (\(L=2300\) кДж/кг)?`,
      steps: [
        {
          text: String.raw`\(Q=Lm\).`,
          why: "Формула парообразования.",
        },
        {
          text: String.raw`\(Q=2300\cdot0{,}5=1150\) кДж.`,
          why: "Вычисление.",
        },
      ],
      answer: "1150 кДж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Лёд массой \(1\) кг при температуре \(-10^\circ\mathrm{C}\) нагрели до \(0^\circ\mathrm{C}\) и расплавили (\(c=2100\) Дж/(кг·°C), \(\lambda=330\) кДж/кг). Найдите теплоту.`,
      steps: [
        {
          text: String.raw`\(Q_1=cm\Delta T=2100\cdot1\cdot10=21000\) Дж.`,
          why: "Нагревание.",
        },
        {
          text: String.raw`\(Q_2=\lambda m=330000\) Дж, \(Q=351000\) Дж.`,
          why: "Плавление.",
        },
      ],
      answer: "351000 Дж",
    },
  ],

  problems: [
    {
      id: "phtt-1",
      statement: String.raw`Сколько теплоты нужно, чтобы расплавить \(2\) кг льда (\(\lambda=330\) кДж/кг)?`,
      hints: [
        String.raw`\(Q=\lambda m\).`,
        "Ответ 660 кДж.",
      ],
      answer: "660 кДж",
      check: ["660", "660кДж", "660 кДж"],
      solution: [
        { t: "formula", latex: String.raw`Q=660.` },
      ],
    },
    {
      id: "phtt-2",
      statement: String.raw`Сколько теплоты нужно, чтобы расплавить \(0{,}5\) кг льда (\(\lambda=330\) кДж/кг)?`,
      hints: [
        String.raw`\(Q=330\cdot0{,}5\).`,
        "Ответ 165 кДж.",
      ],
      answer: "165 кДж",
      check: ["165", "165кДж", "165 кДж"],
      solution: [
        { t: "formula", latex: String.raw`Q=165.` },
      ],
    },
    {
      id: "phtt-3",
      statement: String.raw`Сколько теплоты нужно, чтобы испарить \(1\) кг воды (\(L=2300\) кДж/кг)?`,
      hints: [
        String.raw`\(Q=Lm\).`,
        "Ответ 2300 кДж.",
      ],
      answer: "2300 кДж",
      check: ["2300", "2300кДж", "2300 кДж"],
      solution: [
        { t: "formula", latex: String.raw`Q=2300.` },
      ],
    },
    {
      id: "phtt-4",
      statement: String.raw`Сколько теплоты нужно, чтобы расплавить \(1\) кг льда (\(\lambda=330\) кДж/кг)?`,
      hints: [
        String.raw`\(Q=330\cdot1\).`,
        "Ответ 330 кДж.",
      ],
      answer: "330 кДж",
      check: ["330", "330кДж", "330 кДж"],
      solution: [
        { t: "formula", latex: String.raw`Q=330.` },
      ],
    },
    {
      id: "phtt-5",
      statement: String.raw`Сколько теплоты нужно, чтобы испарить \(0{,}5\) кг воды (\(L=2300\) кДж/кг)?`,
      hints: [
        String.raw`\(Q=2300\cdot0{,}5\).`,
        "Ответ 1150 кДж.",
      ],
      answer: "1150 кДж",
      check: ["1150", "1150кДж", "1150 кДж"],
      solution: [
        { t: "formula", latex: String.raw`Q=1150.` },
      ],
    },
    {
      id: "phtt-6",
      statement: String.raw`Лёд массой \(1\) кг при температуре \(-10^\circ\mathrm{C}\) нагрели до \(0^\circ\mathrm{C}\) и расплавили (\(c=2100\) Дж/(кг·°C), \(\lambda=330\) кДж/кг). Найдите теплоту.`,
      hints: [
        String.raw`\(Q_1=cm\Delta T\), \(Q_2=\lambda m\).`,
        "Ответ 351000 Дж.",
      ],
      answer: "351000 Дж",
      check: ["351000", "351000Дж", "351000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=351000.` },
      ],
    },
    {
      id: "phtt-7",
      statement: String.raw`Сколько теплоты нужно, чтобы испарить \(2\) кг воды (\(L=2300\) кДж/кг)?`,
      hints: [
        String.raw`\(Q=2300\cdot2\).`,
        "Ответ 4600 кДж.",
      ],
      answer: "4600 кДж",
      check: ["4600", "4600кДж", "4600 кДж"],
      solution: [
        { t: "formula", latex: String.raw`Q=4600.` },
      ],
    },
    {
      id: "phtt-8",
      statement: String.raw`Сколько теплоты нужно, чтобы испарить \(1\) кг воды (\(L=2300\) кДж/кг)?`,
      hints: [
        String.raw`\(Q=2300\cdot1\).`,
        "Ответ 2300 кДж.",
      ],
      answer: "2300 кДж",
      check: ["2300", "2300кДж", "2300 кДж"],
      solution: [
        { t: "formula", latex: String.raw`Q=2300.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что при плавлении температура растёт.",
    "Путают удельную теплоту плавления и парообразования.",
    "Забывают, что теплота пропорциональна массе.",
    "Не учитывают нагревание перед плавлением.",
    "Путают единицы измерения теплоты.",
    "Считают, что при кристаллизации теплота поглощается.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Процесс", "Формула"],
    rows: [
      ["Плавление", String.raw`\(Q=\lambda m\)`],
      ["Кристаллизация", String.raw`\(Q=\lambda m\)`],
      ["Парообразование", String.raw`\(Q=Lm\)`],
      ["Конденсация", String.raw`\(Q=Lm\)`],
      ["Нагревание", String.raw`\(Q=cm\Delta T\)`],
      ["Нагревание и плавление", String.raw`\(Q=cm\Delta T+\lambda m\)`],
      ["Нагревание и кипение", String.raw`\(Q=cm\Delta T+Lm\)`],
      ["Сгорание топлива", String.raw`\(Q=qm\)`],
    ],
  },

  cards: [
    {
      id: "phtt-card-1",
      front: "Теплота плавления?",
      back: "Q = λm.",
    },
    {
      id: "phtt-card-2",
      front: "Теплота парообразования?",
      back: "Q = Lm.",
    },
    {
      id: "phtt-card-3",
      front: "Температура при плавлении?",
      back: "Не меняется.",
    },
  ],

  related: ["phys-thermo-heat", "phys-mol-vapor", "phys-mol-mkt"],
};
