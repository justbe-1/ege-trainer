/* ============================================================
   Тема «Деление и синтез ядер».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-fission-fusion",

  theory: [
    { t: "h", text: "Деление ядер" },
    {
      t: "definition",
      term: "Деление ядра",
      text: "Распад тяжёлого ядра на два более лёгких ядра с выделением энергии и нейтронов.",
    },
    {
      t: "law",
      title: "Деление ядер",
      statement: "При делении тяжёлого ядра выделяется энергия, равная произведению дефекта массы на квадрат скорости света.",
      formula: String.raw`E=\Delta mc^2`,
      conditions: "Деление ядра.",
      meaning: "Энергия выделяется за счёт уменьшения массы.",
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta mc^2`,
      caption: "Энергия деления",
      variables: String.raw`\(\Delta m\) — дефект массы, \(c\) — скорость света.`,
      conditions: "Деление ядра.",
      example: String.raw`\(\Delta m=0{,}1\) а.е.м.: \(E=93{,}15\) МэВ.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta m\cdot931{,}5`,
      caption: "Энергия в МэВ",
      variables: String.raw`\(\Delta m\) — в а.е.м.`,
      conditions: "Деление ядра.",
      example: String.raw`\(0{,}1\cdot931{,}5=93{,}15\) МэВ.`,
    },
    { t: "h", text: "Синтез ядер" },
    {
      t: "definition",
      term: "Синтез ядер",
      text: "Соединение лёгких ядер в более тяжёлое с выделением энергии.",
    },
    {
      t: "law",
      title: "Синтез ядер",
      statement: "При синтезе лёгких ядер выделяется энергия, так как удельная энергия связи продукта больше.",
      formula: String.raw`E=\Delta mc^2`,
      conditions: "Синтез ядра.",
      meaning: "Синтез — источник энергии звёзд.",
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
      latex: String.raw`N=A-Z`,
      caption: "Число нейтронов",
      variables: String.raw`\(A\) — массовое число.`,
      conditions: "Ядро.",
      example: String.raw`\(N=A-Z\).`,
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
      t: "formula",
      latex: String.raw`1\ \mathrm{a.e.m.}=931{,}5\ \mathrm{MeV}`,
      caption: "Энергетический эквивалент",
      variables: String.raw`\(1\) а.е.м. — единица массы.`,
      conditions: "Ядро.",
      example: String.raw`\(1\) а.е.м. \(\approx931{,}5\) МэВ.`,
    },
    {
      t: "formula",
      latex: String.raw`M_{\mathrm{nuc}}=M_{\mathrm{at}}-Zm_e`,
      caption: "Масса ядра",
      variables: String.raw`\(M_{\mathrm{at}}\) — масса атома.`,
      conditions: "Атом.",
      example: String.raw`Масса ядра меньше массы атома.`,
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
      t: "formula",
      latex: String.raw`k=1`,
      caption: "Критический режим",
      variables: String.raw`\(k\) — коэффициент размножения нейтронов.`,
      conditions: "Цепная реакция.",
      example: String.raw`\(k=1\) — стационарная реакция.`,
    },
    {
      t: "law",
      title: "Цепная реакция",
      statement: "Цепная реакция деления идёт, если каждый акт деления освобождает нейтроны, вызывающие новые деления.",
      formula: String.raw`k=1`,
      conditions: "Цепная реакция.",
      meaning: "При k > 1 реакция развивается лавинообразно.",
    },
    {
      t: "derivation",
      title: "Энергия деления",
      open: true,
      blocks: [
        { t: "p", text: "Суммарная масса осколков меньше массы исходного ядра." },
        { t: "formula", latex: String.raw`\Delta m=m_{\mathrm{init}}-m_{\mathrm{prod}}.` },
        { t: "formula", latex: String.raw`E=\Delta mc^2.` },
      ],
    },
    {
      t: "theorem",
      title: "Энергия деления и синтеза",
      statement: "В обеих реакциях энергия равна произведению дефекта массы на квадрат скорости света.",
      conditions: "Ядерные реакции.",
      proof: [
        { t: "p", text: "Масса продуктов меньше массы исходных частиц." },
        { t: "p", text: "Разность масс переходит в энергию." },
      ],
    },
    {
      t: "svg",
      title: "Деление и синтез ядер",
      caption: "Деление тяжёлого ядра и синтез лёгких ядер выделяют энергию.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Деление и синтез ядер">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="160" cy="140" r="40"/>
    <circle cx="300" cy="100" r="24"/>
    <circle cx="300" cy="180" r="24"/>
    <line x1="200" y1="140" x2="276" y2="110"/>
    <line x1="200" y1="140" x2="276" y2="170"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="110" y="95">деление</text>
    <text x="345" y="145">осколки</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Деление тяжёлых ядер и синтез лёгких ядер выделяют энергию за счёт дефекта массы. Цепная реакция используется в ядерной энергетике.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Тяжёлое ядро делится, лёгкие — сливаются, и при этом выделяется энергия.",
    blocks: [
      {
        t: "p",
        text: "При делении урана освобождаются нейтроны и энергия.",
      },
      {
        t: "p",
        text: "Синтез водорода в гелий — источник энергии Солнца.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Дефект массы \(0{,}1\) а.е.м. Найдите энергию реакции.`,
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
      statement: String.raw`Дефект массы \(0{,}2\) а.е.м. Найдите энергию реакции.`,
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
      statement: String.raw`Дефект массы \(0{,}5\) а.е.м. Найдите энергию реакции.`,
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
      id: "phff-1",
      statement: String.raw`Дефект массы \(0{,}1\) а.е.м. Найдите энергию реакции.`,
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
      id: "phff-2",
      statement: String.raw`Дефект массы \(0{,}2\) а.е.м. Найдите энергию реакции.`,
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
      id: "phff-3",
      statement: String.raw`Дефект массы \(0{,}5\) а.е.м. Найдите энергию реакции.`,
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
      id: "phff-4",
      statement: String.raw`Дефект массы \(1\) а.е.м. Найдите энергию реакции.`,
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
      id: "phff-5",
      statement: String.raw`Дефект массы \(0{,}4\) а.е.м. Найдите энергию реакции.`,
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
      id: "phff-6",
      statement: String.raw`Энергия реакции \(93{,}15\) МэВ. Найдите дефект массы (в а.е.м.).`,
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
      id: "phff-7",
      statement: String.raw`Энергия реакции \(186{,}3\) МэВ. Найдите дефект массы (в а.е.м.).`,
      hints: [
        String.raw`\(186{,}3/931{,}5\).`,
        "Ответ 0,2.",
      ],
      answer: "0,2 а.е.м.",
      check: ["0.2", "0,2", "0.2а.е.м.", "0,2 а.е.м."],
      solution: [
        { t: "formula", latex: String.raw`\Delta m=0{,}2.` },
      ],
    },
    {
      id: "phff-8",
      statement: String.raw`Коэффициент размножения нейтронов равен \(1\). Какой режим цепной реакции?`,
      hints: [
        String.raw`\(k=1\).`,
        "Ответ стационарный.",
      ],
      answer: "стационарный",
      check: ["стационарный", "критический", "k=1"],
      solution: [
        { t: "p", text: "При k = 1 реакция стационарна." },
      ],
    },
  ],

  commonMistakes: [
    "Путают деление и синтез.",
    "Считают, что при делении масса увеличивается.",
    "Забывают перевести а.е.м. в МэВ.",
    "Неверно определяют коэффициент размножения.",
    "Считают, что синтез требует низких температур.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия реакции", String.raw`\(E=\Delta mc^2\)`],
      ["В МэВ", String.raw`\(E=\Delta m\cdot931{,}5\)`],
      ["Массовое число", String.raw`\(A=Z+N\)`],
      ["Число нейтронов", String.raw`\(N=A-Z\)`],
      ["Энергия связи", String.raw`\(E=A E_{\mathrm{sp}}\)`],
      ["Эквивалент", String.raw`\(1\) а.е.м. \(=931{,}5\) МэВ`],
      ["Масса ядра", String.raw`\(M_{\mathrm{nuc}}=M_{\mathrm{at}}-Zm_e\)`],
      ["Критический режим", String.raw`\(k=1\)`],
    ],
  },

  cards: [
    {
      id: "phff-card-1",
      front: "Деление ядра?",
      back: "Распад тяжёлого ядра на лёгкие с выделением энергии.",
    },
    {
      id: "phff-card-2",
      front: "Синтез ядер?",
      back: "Соединение лёгких ядер в тяжёлое.",
    },
    {
      id: "phff-card-3",
      front: "Критический режим цепной реакции?",
      back: "k = 1.",
    },
  ],

  related: ["phys-atom-reactions", "phys-atom-nuclear-binding", "phys-srt-energy"],
};
