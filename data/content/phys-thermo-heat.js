/* ============================================================
   Тема «Внутренняя энергия и количество теплоты».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-heat",

  theory: [
    { t: "h", text: "Внутренняя энергия" },
    {
      t: "definition",
      term: "Внутренняя энергия",
      text: "Сумма кинетической энергии теплового движения молекул и потенциальной энергии их взаимодействия.",
    },
    {
      t: "law",
      title: "Внутренняя энергия идеального газа",
      statement: "Внутренняя энергия идеального газа пропорциональна его абсолютной температуре и количеству вещества.",
      formula: String.raw`U=\frac32\nu RT`,
      conditions: "Одноатомный идеальный газ.",
      meaning: "Внутренняя энергия зависит только от температуры.",
    },
    {
      t: "formula",
      latex: String.raw`U=\frac32\nu RT`,
      caption: "Внутренняя энергия",
      variables: String.raw`\(\nu\) — количество вещества, \(R\) — газовая постоянная, \(T\) — температура.`,
      conditions: "Одноатомный идеальный газ.",
      example: String.raw`\(\nu=2\), \(T=300\): \(U\approx7479\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`U=\frac32pV`,
      caption: "Через давление и объём",
      variables: String.raw`\(p\) — давление, \(V\) — объём.`,
      conditions: "Одноатомный идеальный газ.",
      example: String.raw`\(pV=2493\): \(U\approx3740\) Дж.`,
    },
    { t: "h", text: "Количество теплоты" },
    {
      t: "definition",
      term: "Количество теплоты",
      text: "Энергия, переданная телу при теплообмене.",
    },
    {
      t: "law",
      title: "Количество теплоты при нагревании",
      statement: "Количество теплоты, необходимое для нагревания тела, пропорционально массе, удельной теплоёмкости и изменению температуры.",
      formula: String.raw`Q=cm\Delta T`,
      conditions: "Нагревание или охлаждение без фазовых переходов.",
      meaning: "Теплота зависит от вещества, массы и изменения температуры.",
    },
    {
      t: "formula",
      latex: String.raw`Q=cm\Delta T`,
      caption: "Количество теплоты",
      variables: String.raw`\(c\) — удельная теплоёмкость, \(m\) — масса, \(\Delta T\) — изменение температуры.`,
      conditions: "Нагревание.",
      example: String.raw`\(c=4200\), \(m=2\), \(\Delta T=10\): \(Q=84000\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=C\Delta T`,
      caption: "Через теплоёмкость тела",
      variables: String.raw`\(C\) — теплоёмкость тела.`,
      conditions: "Нагревание.",
      example: String.raw`\(C=cm\).`,
    },
    {
      t: "formula",
      latex: String.raw`C=cm`,
      caption: "Теплоёмкость тела",
      variables: String.raw`\(c\) — удельная теплоёмкость.`,
      conditions: "Однородное тело.",
      example: String.raw`Теплоёмкость зависит от массы.`,
    },
    {
      t: "formula",
      latex: String.raw`c=\frac{Q}{m\Delta T}`,
      caption: "Удельная теплоёмкость",
      variables: String.raw`\(Q\) — теплота, \(m\) — масса.`,
      conditions: "Нагревание.",
      example: String.raw`Для воды \(c\approx4200\) Дж/(кг·°C).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta T=\frac{Q}{cm}`,
      caption: "Изменение температуры",
      variables: String.raw`\(Q\) — теплота.`,
      conditions: "Нагревание.",
      example: String.raw`Чем больше масса, тем меньше нагрев.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=cm(t_2-t_1)`,
      caption: "Нагревание",
      variables: String.raw`\(t_1,t_2\) — начальная и конечная температуры.`,
      conditions: String.raw`\(t_2>t_1\).`,
      example: String.raw`\(t_1=20\), \(t_2=30\): \(\Delta T=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q=cm(t_1-t_2)`,
      caption: "Охлаждение",
      variables: String.raw`\(t_1,t_2\) — начальная и конечная температуры.`,
      conditions: String.raw`\(t_1>t_2\).`,
      example: String.raw`Теплота выделяется.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{cal}=4{,}19\ \mathrm{J}`,
      caption: "Внесистемная единица",
      variables: String.raw`Калория — внесистемная единица теплоты.`,
      conditions: "Перевод единиц.",
      example: String.raw`\(1\) кал \(\approx4{,}19\) Дж.`,
    },
    {
      t: "theorem",
      title: "Внутренняя энергия идеального газа",
      statement: String.raw`\(U=\frac32\nu RT\).`,
      conditions: "Одноатомный идеальный газ.",
      proof: [
        { t: "p", text: String.raw`Средняя энергия молекулы \(E=3kT/2\).` },
        { t: "p", text: String.raw`Число молекул \(N=\nu N_A\), а \(kN_A=R\).` },
        { t: "p", text: String.raw`Получаем \(U=3\nu RT/2\).` },
      ],
    },
    {
      t: "derivation",
      title: "Внутренняя энергия газа",
      open: true,
      blocks: [
        { t: "p", text: "Средняя энергия одной молекулы равна 3kT/2." },
        { t: "p", text: "Всего молекул N = νN_A." },
        { t: "formula", latex: String.raw`U=\frac32\nu N_AkT=\frac32\nu RT.` },
      ],
    },
    {
      t: "svg",
      title: "Нагревание воды",
      caption: "Количество теплоты пропорционально массе и изменению температуры.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Нагревание воды">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="150" y="100" width="160" height="120"/>
    <line x1="230" y1="100" x2="230" y2="40"/>
    <path d="M 220 220 L 240 260"/>
    <path d="M 250 220 L 270 260"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="340" y="130">Q = cmΔT</text>
    <text x="180" y="245">нагревание</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Внутренняя энергия идеального газа зависит от температуры. Количество теплоты при нагревании вычисляют по формуле Q = cmΔT, где c — удельная теплоёмкость вещества.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чтобы нагреть больше воды на больше градусов, нужно больше тепла.",
    blocks: [
      {
        t: "p",
        text: "Нагреть 2 кг воды на 10 °C: 4200 · 2 · 10 = 84000 Дж.",
      },
      {
        t: "p",
        text: "Внутренняя энергия газа растёт с температурой.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(2\) кг воды (\(c=4200\) Дж/(кг·°C)) на \(10^\circ\mathrm{C}\)?`,
      steps: [
        {
          text: String.raw`\(Q=cm\Delta T\).`,
          why: "Формула количества теплоты.",
        },
        {
          text: String.raw`\(Q=4200\cdot2\cdot10=84000\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "84000 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Два моля одноатомного идеального газа при температуре \(300\) К. Найдите внутреннюю энергию (\(R=8{,}31\)).`,
      steps: [
        {
          text: String.raw`\(U=\frac32\nu RT\).`,
          why: "Формула внутренней энергии.",
        },
        {
          text: String.raw`\(U\approx7479\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈7479 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(1\) кг воды (\(c=4200\)) на \(5^\circ\mathrm{C}\)?`,
      steps: [
        {
          text: String.raw`\(Q=cm\Delta T\).`,
          why: "Формула.",
        },
        {
          text: String.raw`\(Q=4200\cdot1\cdot5=21000\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "21000 Дж",
    },
  ],

  problems: [
    {
      id: "phtd-1",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(2\) кг воды (\(c=4200\) Дж/(кг·°C)) на \(10^\circ\mathrm{C}\)?`,
      hints: [
        String.raw`\(Q=cm\Delta T\).`,
        "Ответ 84000 Дж.",
      ],
      answer: "84000 Дж",
      check: ["84000", "84000Дж", "84000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=84000.` },
      ],
    },
    {
      id: "phtd-2",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(1\) кг воды (\(c=4200\)) на \(5^\circ\mathrm{C}\)?`,
      hints: [
        String.raw`\(Q=4200\cdot1\cdot5\).`,
        "Ответ 21000 Дж.",
      ],
      answer: "21000 Дж",
      check: ["21000", "21000Дж", "21000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=21000.` },
      ],
    },
    {
      id: "phtd-3",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(0{,}5\) кг воды (\(c=4200\)) на \(10^\circ\mathrm{C}\)?`,
      hints: [
        String.raw`\(Q=4200\cdot0{,}5\cdot10\).`,
        "Ответ 21000 Дж.",
      ],
      answer: "21000 Дж",
      check: ["21000", "21000Дж", "21000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=21000.` },
      ],
    },
    {
      id: "phtd-4",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(2\) кг воды (\(c=4200\)) на \(1^\circ\mathrm{C}\)?`,
      hints: [
        String.raw`\(Q=4200\cdot2\cdot1\).`,
        "Ответ 8400 Дж.",
      ],
      answer: "8400 Дж",
      check: ["8400", "8400Дж", "8400 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=8400.` },
      ],
    },
    {
      id: "phtd-5",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(3\) кг воды (\(c=4200\)) на \(10^\circ\mathrm{C}\)?`,
      hints: [
        String.raw`\(Q=4200\cdot3\cdot10\).`,
        "Ответ 126000 Дж.",
      ],
      answer: "126000 Дж",
      check: ["126000", "126000Дж", "126000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=126000.` },
      ],
    },
    {
      id: "phtd-6",
      statement: String.raw`Два моля одноатомного идеального газа при температуре \(300\) К. Найдите внутреннюю энергию (\(R=8{,}31\)).`,
      hints: [
        String.raw`\(U=\frac32\nu RT\).`,
        "Ответ ≈7479 Дж.",
      ],
      answer: "≈7479 Дж",
      check: ["7479", "7479Дж", "7479 Дж"],
      solution: [
        { t: "formula", latex: String.raw`U\approx7479.` },
      ],
    },
    {
      id: "phtd-7",
      statement: String.raw`Один моль одноатомного идеального газа при температуре \(300\) К. Найдите внутреннюю энергию (\(R=8{,}31\)).`,
      hints: [
        String.raw`\(U=\frac32\nu RT\).`,
        "Ответ ≈3740 Дж.",
      ],
      answer: "≈3740 Дж",
      check: ["3740", "3740Дж", "3740 Дж", "3739.5"],
      solution: [
        { t: "formula", latex: String.raw`U\approx3740.` },
      ],
    },
    {
      id: "phtd-8",
      statement: String.raw`Сколько теплоты нужно, чтобы нагреть \(3\) кг воды (\(c=4200\)) на \(10^\circ\mathrm{C}\)?`,
      hints: [
        String.raw`\(Q=4200\cdot3\cdot10\).`,
        "Ответ 126000 Дж.",
      ],
      answer: "126000 Дж",
      check: ["126000", "126000Дж", "126000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=126000.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают внутреннюю энергию и количество теплоты.",
    "Забывают, что внутренняя энергия идеального газа зависит от температуры.",
    "Неверно переводят единицы теплоты.",
    "Путают удельную теплоёмкость и теплоёмкость тела.",
    "Забывают, что при нагревании ΔT положительно.",
    "Считают, что внутренняя энергия зависит от давления.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Внутренняя энергия", String.raw`\(U=\frac32\nu RT\)`],
      ["Через pV", String.raw`\(U=\frac32pV\)`],
      ["Количество теплоты", String.raw`\(Q=cm\Delta T\)`],
      ["Теплоёмкость тела", String.raw`\(C=cm\)`],
      ["Удельная теплоёмкость", String.raw`\(c=Q/(m\Delta T)\)`],
      ["Изменение температуры", String.raw`\(\Delta T=Q/(cm)\)`],
      ["Нагревание", String.raw`\(Q=cm(t_2-t_1)\)`],
      ["Калория", String.raw`\(1\ \mathrm{cal}=4{,}19\ \mathrm{J}\)`],
    ],
  },

  cards: [
    {
      id: "phtd-card-1",
      front: "Количество теплоты при нагревании?",
      back: "Q = cmΔT.",
    },
    {
      id: "phtd-card-2",
      front: "Удельная теплоёмкость воды?",
      back: "4200 Дж/(кг·°C).",
    },
    {
      id: "phtd-card-3",
      front: "Внутренняя энергия идеального газа?",
      back: "U = 3νRT/2.",
    },
  ],

  related: ["phys-thermo-first-law", "phys-thermo-transitions", "phys-mol-ideal-gas"],
};
