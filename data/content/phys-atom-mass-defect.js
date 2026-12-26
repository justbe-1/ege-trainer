/* ============================================================
   Тема «Дефект массы».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-mass-defect",

  theory: [
    { t: "h", text: "Дефект массы" },
    {
      t: "definition",
      term: "Дефект массы",
      text: "Разность между суммой масс свободных нуклонов и массой ядра.",
    },
    {
      t: "law",
      title: "Дефект массы",
      statement: "Дефект массы равен разности суммы масс протонов и нейтронов и массы ядра.",
      formula: String.raw`\Delta m=Zm_p+Nm_n-M_{\mathrm{nuc}}`,
      conditions: "Атомное ядро.",
      meaning: "Дефект массы связан с энергией связи.",
    },
    {
      t: "formula",
      latex: String.raw`\Delta m=Zm_p+Nm_n-M_{\mathrm{nuc}}`,
      caption: "Дефект массы",
      variables: String.raw`\(Z\) — число протонов, \(N\) — число нейтронов, \(M_{\mathrm{nuc}}\) — масса ядра.`,
      conditions: "Ядро.",
      example: String.raw`\(0{,}1\) а.е.м.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta mc^2`,
      caption: "Энергия связи",
      variables: String.raw`\(\Delta m\) — дефект массы, \(c\) — скорость света.`,
      conditions: "Ядро.",
      example: String.raw`\(E=\Delta mc^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta m\cdot931{,}5`,
      caption: "Энергия в мегаэлектрон-вольтах",
      variables: String.raw`\(\Delta m\) — в а.е.м.`,
      conditions: "Ядро.",
      example: String.raw`\(0{,}1\cdot931{,}5=93{,}15\) МэВ.`,
    },
    {
      t: "formula",
      latex: String.raw`E_{\mathrm{sp}}=\frac EA`,
      caption: "Удельная энергия связи",
      variables: String.raw`\(A\) — массовое число.`,
      conditions: "Ядро.",
      example: String.raw`\(E_{\mathrm{sp}}=E/A\).`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{a.e.m.}=931{,}5\ \mathrm{MeV}`,
      caption: "Энергетический эквивалент",
      variables: String.raw`\(1\) а.е.м. — единица массы.`,
      conditions: "Ядро.",
      example: String.raw`\(1\) а.е.м. \(\approx931{,}5\) МэВ.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{a.e.m.}\approx1{,}66\cdot10^{-27}`,
      caption: "Масса в килограммах",
      variables: String.raw`\(1\) а.е.м. — единица массы.`,
      conditions: "СИ.",
      example: String.raw`\(1\) а.е.м. \(\approx1{,}66\cdot10^{-27}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Z+N`,
      caption: "Массовое число",
      variables: String.raw`\(Z\) — протоны, \(N\) — нейтроны.`,
      conditions: "Ядро.",
      example: String.raw`\(A=Z+N\).`,
    },
    {
      t: "formula",
      latex: String.raw`M_{\mathrm{nuc}}=M_{\mathrm{at}}-Zm_e`,
      caption: "Масса ядра",
      variables: String.raw`\(M_{\mathrm{at}}\) — масса атома, \(m_e\) — масса электрона.`,
      conditions: "Атом.",
      example: String.raw`Масса ядра меньше массы атома.`,
    },
    {
      t: "formula",
      latex: String.raw`E=A E_{\mathrm{sp}}`,
      caption: "Энергия связи",
      variables: String.raw`\(E_{\mathrm{sp}}\) — удельная энергия.`,
      conditions: "Ядро.",
      example: String.raw`\(E=A E_{\mathrm{sp}}\).`,
    },
    {
      t: "law",
      title: "Энергия связи",
      statement: "Энергия связи ядра равна произведению дефекта массы на квадрат скорости света.",
      formula: String.raw`E=\Delta mc^2`,
      conditions: "Ядро.",
      meaning: "Энергия выделяется при образовании ядра.",
    },
    {
      t: "derivation",
      title: "Энергия связи",
      open: true,
      blocks: [
        { t: "p", text: "Масса ядра меньше суммы масс нуклонов." },
        { t: "formula", latex: String.raw`\Delta m=Zm_p+Nm_n-M_{\mathrm{nuc}}.` },
        { t: "formula", latex: String.raw`E=\Delta mc^2.` },
      ],
    },
    {
      t: "theorem",
      title: "Энергия связи",
      statement: String.raw`\(E=\Delta mc^2\).`,
      conditions: "Ядро.",
      proof: [
        { t: "p", text: "Дефект массы — разность масс нуклонов и ядра." },
        { t: "p", text: "По Эйнштейну эта масса соответствует энергии связи." },
      ],
    },
    {
      t: "svg",
      title: "Дефект массы",
      caption: "Разность масс нуклонов и ядра превращается в энергию связи.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Дефект массы">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="100" width="120" height="60"/>
    <rect x="340" y="100" width="120" height="60"/>
    <line x1="220" y1="130" x2="340" y2="130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="115" y="90">нуклоны</text>
    <text x="360" y="90">ядро</text>
    <text x="245" y="115">Δm</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Дефект массы возникает из-за того, что ядро имеет меньшую массу, чем сумма его нуклонов. Разность масс соответствует энергии связи.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Масса ядра меньше суммы масс нуклонов — разница превращается в энергию связи.",
    blocks: [
      {
        t: "p",
        text: "Дефект массы 0,1 а.е.м. даёт энергию 0,1 · 931,5 = 93,15 МэВ.",
      },
      {
        t: "p",
        text: "1 а.е.м. соответствует 931,5 МэВ.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Дефект массы \(0{,}1\) а.е.м. Найдите энергию связи.`,
      steps: [
        {
          text: String.raw`\(E=\Delta m\cdot931{,}5\).`,
          why: "Перевод в МэВ.",
        },
        {
          text: String.raw`\(E=93{,}15\) МэВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "93,15 МэВ",
    },
    {
      title: "Средний пример",
      statement: String.raw`Дефект массы \(0{,}2\) а.е.м. Найдите энергию связи.`,
      steps: [
        {
          text: String.raw`\(0{,}2\cdot931{,}5\).`,
          why: "Перевод в МэВ.",
        },
        {
          text: String.raw`\(E=186{,}3\) МэВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "186,3 МэВ",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Дефект массы \(0{,}5\) а.е.м. Найдите энергию связи.`,
      steps: [
        {
          text: String.raw`\(0{,}5\cdot931{,}5\).`,
          why: "Перевод в МэВ.",
        },
        {
          text: String.raw`\(E=465{,}75\) МэВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "465,75 МэВ",
    },
  ],

  problems: [
    {
      id: "pham-1",
      statement: String.raw`Дефект массы \(0{,}1\) а.е.м. Найдите энергию связи.`,
      hints: [
        String.raw`\(E=\Delta m\cdot931{,}5\).`,
        "Ответ 93,15 МэВ.",
      ],
      answer: "93,15 МэВ",
      check: ["93.15", "93,15", "93,15МэВ", "93,15 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=93{,}15.` },
      ],
    },
    {
      id: "pham-2",
      statement: String.raw`Дефект массы \(0{,}2\) а.е.м. Найдите энергию связи.`,
      hints: [
        String.raw`\(0{,}2\cdot931{,}5\).`,
        "Ответ 186,3 МэВ.",
      ],
      answer: "186,3 МэВ",
      check: ["186.3", "186,3", "186,3МэВ", "186,3 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=186{,}3.` },
      ],
    },
    {
      id: "pham-3",
      statement: String.raw`Дефект массы \(0{,}5\) а.е.м. Найдите энергию связи.`,
      hints: [
        String.raw`\(0{,}5\cdot931{,}5\).`,
        "Ответ 465,75 МэВ.",
      ],
      answer: "465,75 МэВ",
      check: ["465.75", "465,75", "465,75МэВ", "465,75 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=465{,}75.` },
      ],
    },
    {
      id: "pham-4",
      statement: String.raw`Дефект массы \(1\) а.е.м. Найдите энергию связи.`,
      hints: [
        String.raw`\(1\cdot931{,}5\).`,
        "Ответ 931,5 МэВ.",
      ],
      answer: "931,5 МэВ",
      check: ["931.5", "931,5", "931,5МэВ", "931,5 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=931{,}5.` },
      ],
    },
    {
      id: "pham-5",
      statement: String.raw`Дефект массы \(0{,}4\) а.е.м. Найдите энергию связи.`,
      hints: [
        String.raw`\(0{,}4\cdot931{,}5\).`,
        "Ответ 372,6 МэВ.",
      ],
      answer: "372,6 МэВ",
      check: ["372.6", "372,6", "372,6МэВ", "372,6 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=372{,}6.` },
      ],
    },
    {
      id: "pham-6",
      statement: String.raw`Энергия связи \(93{,}15\) МэВ. Найдите дефект массы (в а.е.м.).`,
      hints: [
        String.raw`\(\Delta m=E/931{,}5\).`,
        "Ответ 0,1.",
      ],
      answer: "0,1 а.е.м.",
      check: ["0.1", "0,1", "0.1а.е.м.", "0,1 а.е.м."],
      solution: [
        { t: "formula", latex: String.raw`\Delta m=0{,}1.` },
      ],
    },
    {
      id: "pham-7",
      statement: String.raw`Энергия связи \(279{,}45\) МэВ. Найдите дефект массы (в а.е.м.).`,
      hints: [
        String.raw`\(279{,}45/931{,}5\).`,
        "Ответ 0,3.",
      ],
      answer: "0,3 а.е.м.",
      check: ["0.3", "0,3", "0.3а.е.м.", "0,3 а.е.м."],
      solution: [
        { t: "formula", latex: String.raw`\Delta m=0{,}3.` },
      ],
    },
    {
      id: "pham-8",
      statement: String.raw`Дефект массы \(0{,}8\) а.е.м. Найдите энергию связи.`,
      hints: [
        String.raw`\(0{,}8\cdot931{,}5\).`,
        "Ответ 745,2 МэВ.",
      ],
      answer: "745,2 МэВ",
      check: ["745.2", "745,2", "745,2МэВ", "745,2 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=745{,}2.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают дефект массы и массу ядра.",
    "Забывают перевести а.е.м. в МэВ.",
    "Считают, что масса ядра больше суммы масс нуклонов.",
    "Неверно применяют формулу E = Δmc².",
    "Путают энергию связи и удельную энергию.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Дефект массы", String.raw`\(\Delta m=Zm_p+Nm_n-M_{\mathrm{nuc}}\)`],
      ["Энергия связи", String.raw`\(E=\Delta mc^2\)`],
      ["В МэВ", String.raw`\(E=\Delta m\cdot931{,}5\)`],
      ["Удельная энергия", String.raw`\(E_{\mathrm{sp}}=E/A\)`],
      ["Эквивалент", String.raw`\(1\) а.е.м. \(=931{,}5\) МэВ`],
      ["Масса", String.raw`\(1\) а.е.м. \(\approx1{,}66\cdot10^{-27}\) кг`],
      ["Скорость света", String.raw`\(c=3\cdot10^8\)`],
      ["Энергия связи", String.raw`\(E=A E_{\mathrm{sp}}\)`],
    ],
  },

  cards: [
    {
      id: "pham-card-1",
      front: "Энергия связи?",
      back: "E = Δmc².",
    },
    {
      id: "pham-card-2",
      front: "1 а.е.м. = ?",
      back: "931,5 МэВ.",
    },
    {
      id: "pham-card-3",
      front: "Дефект массы?",
      back: "Δm = Zmp + Nmn − Mя.",
    },
  ],

  related: ["phys-atom-nucleus-composition", "phys-atom-reactions", "phys-srt-energy"],
};
