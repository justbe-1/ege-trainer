/* ============================================================
   Тема «Энергия связи».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-nuclear-binding",

  theory: [
    { t: "h", text: "Энергия связи" },
    {
      t: "definition",
      term: "Энергия связи",
      text: "Минимальная энергия, необходимая для полного разделения ядра на составляющие его нуклоны.",
    },
    {
      t: "law",
      title: "Энергия связи",
      statement: "Энергия связи ядра равна произведению дефекта массы на квадрат скорости света.",
      formula: String.raw`E=\Delta mc^2`,
      conditions: "Атомное ядро.",
      meaning: "Энергия выделяется при образовании ядра.",
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta mc^2`,
      caption: "Энергия связи",
      variables: String.raw`\(\Delta m\) — дефект массы, \(c\) — скорость света.`,
      conditions: "Ядро.",
      example: String.raw`\(\Delta m=0{,}1\) а.е.м.: \(E=93{,}15\) МэВ.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta m=Zm_p+Nm_n-M_{\mathrm{nuc}}`,
      caption: "Дефект массы",
      variables: String.raw`\(Z\) — протоны, \(N\) — нейтроны, \(M_{\mathrm{nuc}}\) — масса ядра.`,
      conditions: "Ядро.",
      example: String.raw`\(\Delta m\) в а.е.м.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta m\cdot931{,}5`,
      caption: "Энергия в МэВ",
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
      example: String.raw`\(E_{\mathrm{sp}}\) показывает устойчивость ядра.`,
    },
    {
      t: "formula",
      latex: String.raw`E=A E_{\mathrm{sp}}`,
      caption: "Энергия через удельную",
      variables: String.raw`\(E_{\mathrm{sp}}\) — удельная энергия.`,
      conditions: "Ядро.",
      example: String.raw`\(E=A E_{\mathrm{sp}}\).`,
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
      latex: String.raw`1\ \mathrm{a.e.m.}=931{,}5\ \mathrm{MeV}`,
      caption: "Энергетический эквивалент",
      variables: String.raw`\(1\) а.е.м. — единица массы.`,
      conditions: "Ядро.",
      example: String.raw`\(1\) а.е.м. \(\approx931{,}5\) МэВ.`,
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
      latex: String.raw`E=mc^2`,
      caption: "Связь массы и энергии",
      variables: String.raw`\(m\) — масса.`,
      conditions: "СТО.",
      example: String.raw`\(E=mc^2\).`,
    },
    {
      t: "law",
      title: "Удельная энергия связи",
      statement: "Удельная энергия связи равна энергии связи, приходящейся на один нуклон.",
      formula: String.raw`E_{\mathrm{sp}}=\frac EA`,
      conditions: "Ядро.",
      meaning: "По ней судят об устойчивости ядра.",
    },
    {
      t: "derivation",
      title: "Энергия связи",
      open: true,
      blocks: [
        { t: "p", text: "Ядро имеет меньшую массу, чем сумма масс нуклонов." },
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
      title: "Энергия связи",
      caption: "Удельная энергия связи максимальна для средних ядер.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Энергия связи">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="220" x2="480" y2="220"/>
    <line x1="80" y1="220" x2="80" y2="60"/>
    <path d="M 100 200 Q 200 70 300 80 Q 400 90 460 130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="485" y="225">A</text>
    <text x="50" y="60">E/A</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Энергия связи характеризует устойчивость ядра. Она равна энергии, которая выделяется при образовании ядра из нуклонов.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Ядро «склеено» энергией связи.",
    blocks: [
      {
        t: "p",
        text: "Дефект массы 0,1 а.е.м. даёт энергию 93,15 МэВ.",
      },
      {
        t: "p",
        text: "Удельная энергия — энергия на один нуклон.",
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
      statement: String.raw`Энергия связи \(93{,}15\) МэВ, массовое число \(27\). Найдите удельную энергию.`,
      steps: [
        {
          text: String.raw`\(E_{\mathrm{sp}}=E/A\).`,
          why: "Формула удельной энергии.",
        },
        {
          text: String.raw`\(E_{\mathrm{sp}}=93{,}15/27\approx3{,}45\) МэВ/нуклон.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈3,45 МэВ/нуклон",
    },
  ],

  problems: [
    {
      id: "phnb-1",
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
      id: "phnb-2",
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
      id: "phnb-3",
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
      id: "phnb-4",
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
      id: "phnb-5",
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
      id: "phnb-6",
      statement: String.raw`Энергия связи \(93{,}15\) МэВ, массовое число \(27\). Найдите удельную энергию.`,
      hints: [
        String.raw`\(E_{\mathrm{sp}}=E/A\).`,
        "Ответ ≈3,45 МэВ/нуклон.",
      ],
      answer: "≈3,45 МэВ/нуклон",
      check: ["3.45", "3,45", "3.45МэВ", "3,45 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E_{\mathrm{sp}}\approx3{,}45.` },
      ],
    },
    {
      id: "phnb-7",
      statement: String.raw`Энергия связи \(372{,}6\) МэВ. Найдите дефект массы (в а.е.м.).`,
      hints: [
        String.raw`\(\Delta m=E/931{,}5\).`,
        "Ответ 0,4.",
      ],
      answer: "0,4 а.е.м.",
      check: ["0.4", "0,4", "0.4а.е.м.", "0,4 а.е.м."],
      solution: [
        { t: "formula", latex: String.raw`\Delta m=0{,}4.` },
      ],
    },
    {
      id: "phnb-8",
      statement: String.raw`Удельная энергия связи \(3\) МэВ/нуклон, массовое число \(20\). Найдите энергию связи.`,
      hints: [
        String.raw`\(E=A E_{\mathrm{sp}}\).`,
        "Ответ 60 МэВ.",
      ],
      answer: "60 МэВ",
      check: ["60", "60МэВ", "60 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=60.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают энергию связи и удельную энергию.",
    "Забывают перевести а.е.м. в МэВ.",
    "Считают, что энергия связи отрицательна.",
    "Неверно применяют формулу E = Δmc².",
    "Путают массовое число и число нуклонов.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия связи", String.raw`\(E=\Delta mc^2\)`],
      ["Дефект массы", String.raw`\(\Delta m=Zm_p+Nm_n-M_{\mathrm{nuc}}\)`],
      ["В МэВ", String.raw`\(E=\Delta m\cdot931{,}5\)`],
      ["Удельная энергия", String.raw`\(E_{\mathrm{sp}}=E/A\)`],
      ["Энергия через удельную", String.raw`\(E=A E_{\mathrm{sp}}\)`],
      ["Массовое число", String.raw`\(A=Z+N\)`],
      ["Масса ядра", String.raw`\(M_{\mathrm{nuc}}=M_{\mathrm{at}}-Zm_e\)`],
      ["Эквивалент", String.raw`\(1\) а.е.м. \(=931{,}5\) МэВ`],
    ],
  },

  cards: [
    {
      id: "phnb-card-1",
      front: "Энергия связи?",
      back: "E = Δmc².",
    },
    {
      id: "phnb-card-2",
      front: "Удельная энергия?",
      back: "Esp = E/A.",
    },
    {
      id: "phnb-card-3",
      front: "1 а.е.м. = ?",
      back: "931,5 МэВ.",
    },
  ],

  related: ["phys-atom-mass-defect", "phys-atom-reactions", "phys-atom-fission-fusion"],
};
