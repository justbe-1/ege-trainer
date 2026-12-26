/* ============================================================
   Тема «Элементарные частицы».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-particles",

  theory: [
    { t: "h", text: "Элементарные частицы" },
    {
      t: "definition",
      term: "Элементарные частицы",
      text: "Частицы, которые не удаётся разделить на более мелкие составляющие.",
    },
    {
      t: "definition",
      term: "Кварки",
      text: "Фундаментальные частицы, из которых состоят протоны, нейтроны и другие адроны.",
    },
    {
      t: "law",
      title: "Элементарные частицы",
      statement: "Частицы делятся на лептоны, адроны и переносчики взаимодействий.",
      formula: String.raw`q_u=+\frac23e`,
      conditions: "Кварки.",
      meaning: "Дробные заряды кварков складываются в целые заряды адронов.",
    },
    {
      t: "formula",
      latex: String.raw`q_u=+\frac23e`,
      caption: "Заряд u-кварка",
      variables: String.raw`\(e\) — элементарный заряд.`,
      conditions: "Кварки.",
      example: String.raw`Заряд \(+\frac23e\).`,
    },
    {
      t: "formula",
      latex: String.raw`q_d=-\frac13e`,
      caption: "Заряд d-кварка",
      variables: String.raw`\(e\) — элементарный заряд.`,
      conditions: "Кварки.",
      example: String.raw`Заряд \(-\frac13e\).`,
    },
    {
      t: "formula",
      latex: String.raw`q_p=+e`,
      caption: "Заряд протона",
      variables: String.raw`\(uud\) — состав протона.`,
      conditions: "Адроны.",
      example: String.raw`\(\frac23+\frac23-\frac13=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`q_n=0`,
      caption: "Заряд нейтрона",
      variables: String.raw`\(udd\) — состав нейтрона.`,
      conditions: "Адроны.",
      example: String.raw`\(\frac23-\frac13-\frac13=0\).`,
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
      latex: String.raw`E=mc^2`,
      caption: "Связь массы и энергии",
      variables: String.raw`\(m\) — масса.`,
      conditions: "СТО.",
      example: String.raw`\(E=mc^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta mc^2`,
      caption: "Энергия реакции",
      variables: String.raw`\(\Delta m\) — дефект массы.`,
      conditions: "Ядерные реакции.",
      example: String.raw`\(E=\Delta mc^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=h\nu`,
      caption: "Энергия фотона",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Фотон.",
      example: String.raw`\(E=h\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac h\lambda`,
      caption: "Импульс фотона",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Фотон.",
      example: String.raw`\(p=h/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=pc`,
      caption: "Энергия через импульс",
      variables: String.raw`\(p\) — импульс.`,
      conditions: "Безмассовая частица.",
      example: String.raw`\(E=pc\).`,
    },
    {
      t: "law",
      title: "Кварки",
      statement: "Протон состоит из двух u-кварков и одного d-кварка, нейтрон — из одного u-кварка и двух d-кварков.",
      formula: String.raw`q_p=+e`,
      conditions: "Адроны.",
      meaning: "Дробные заряды кварков дают целые заряды адронов.",
    },
    {
      t: "derivation",
      title: "Заряд протона",
      open: true,
      blocks: [
        { t: "formula", latex: String.raw`q_p=q_u+q_u+q_d.` },
        { t: "formula", latex: String.raw`q_p=\frac23e+\frac23e-\frac13e=e.` },
        { t: "p", text: "Заряд протона равен элементарному заряду." },
      ],
    },
    {
      t: "theorem",
      title: "Фундаментальные взаимодействия",
      statement: "Известны четыре фундаментальных взаимодействия: сильное, электромагнитное, слабое и гравитационное.",
      conditions: "Физика микромира.",
      proof: [
        { t: "p", text: "Сильное удерживает кварки в адронах." },
        { t: "p", text: "Остальные взаимодействия проявляются на разных масштабах." },
      ],
    },
    {
      t: "svg",
      title: "Строение адрона",
      caption: "Протон состоит из трёх кварков.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Строение адрона">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="140" r="70"/>
    <circle cx="250" cy="120" r="16"/>
    <circle cx="310" cy="120" r="16"/>
    <circle cx="280" cy="170" r="16"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="242" y="125">u</text>
    <text x="303" y="125">u</text>
    <text x="273" y="175">d</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Элементарные частицы изучает физика микромира. Кварки входят в состав адронов и имеют дробные заряды.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Протоны и нейтроны состоят из кварков.",
    blocks: [
      {
        t: "p",
        text: "u-кварк имеет заряд +2/3, d-кварк — −1/3.",
      },
      {
        t: "p",
        text: "Протон — uud, нейтрон — udd.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Заряд u-кварка (в единицах \(e\))?`,
      steps: [
        {
          text: String.raw`\(q_u=+\frac23e\).`,
          why: "Заряд кварка.",
        },
        {
          text: "Ответ +2/3.",
          why: "В единицах e.",
        },
      ],
      answer: "+2/3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Заряд d-кварка (в единицах \(e\))?`,
      steps: [
        {
          text: String.raw`\(q_d=-\frac13e\).`,
          why: "Заряд кварка.",
        },
        {
          text: "Ответ −1/3.",
          why: "В единицах e.",
        },
      ],
      answer: "−1/3",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Заряд протона (в единицах e)?",
      steps: [
        {
          text: "Протон — uud.",
          why: "Состав протона.",
        },
        {
          text: "2/3 + 2/3 − 1/3 = 1.",
          why: "Сумма зарядов.",
        },
      ],
      answer: "1",
    },
  ],

  problems: [
    {
      id: "phpart-1",
      statement: String.raw`Заряд u-кварка (в единицах \(e\))?`,
      hints: [
        String.raw`\(q_u=+\frac23e\).`,
        "Ответ +2/3.",
      ],
      answer: "+2/3",
      check: ["+2/3", "2/3", "0.67", "0,67"],
      solution: [
        { t: "formula", latex: String.raw`q_u=+\frac23e.` },
      ],
    },
    {
      id: "phpart-2",
      statement: String.raw`Заряд d-кварка (в единицах \(e\))?`,
      hints: [
        String.raw`\(q_d=-\frac13e\).`,
        "Ответ −1/3.",
      ],
      answer: "−1/3",
      check: ["-1/3", "−1/3", "-0.33", "−0,33"],
      solution: [
        { t: "formula", latex: String.raw`q_d=-\frac13e.` },
      ],
    },
    {
      id: "phpart-3",
      statement: "Заряд протона (в единицах e)?",
      hints: [
        "Протон — uud.",
        "Ответ 1.",
      ],
      answer: "1",
      check: ["1", "1e"],
      solution: [
        { t: "formula", latex: String.raw`q_p=1.` },
      ],
    },
    {
      id: "phpart-4",
      statement: "Заряд нейтрона (в единицах e)?",
      hints: [
        "Нейтрон — udd.",
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`q_n=0.` },
      ],
    },
    {
      id: "phpart-5",
      statement: String.raw`Заряд ядра \(Z=4\) в единицах \(e\)?`,
      hints: [
        String.raw`\(q=Ze\).`,
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`q=4e.` },
      ],
    },
    {
      id: "phpart-6",
      statement: String.raw`Заряд ядра \(Z=1\) в единицах \(e\)?`,
      hints: [
        String.raw`\(q=Ze\).`,
        "Ответ 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`q=e.` },
      ],
    },
    {
      id: "phpart-7",
      statement: String.raw`Сколько кварков в протоне?`,
      hints: [
        "Протон — uud.",
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "p", text: "Протон состоит из трёх кварков." },
      ],
    },
    {
      id: "phpart-8",
      statement: String.raw`Сколько кварков в нейтроне?`,
      hints: [
        "Нейтрон — udd.",
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "p", text: "Нейтрон состоит из трёх кварков." },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что кварки имеют целые заряды.",
    "Путают состав протона и нейтрона.",
    "Считают, что электрон состоит из кварков.",
    "Забывают, что заряд протона равен +e.",
    "Путают лептоны и адроны.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Заряд u-кварка", String.raw`\(q_u=+\frac23e\)`],
      ["Заряд d-кварка", String.raw`\(q_d=-\frac13e\)`],
      ["Заряд протона", String.raw`\(q_p=+e\)`],
      ["Заряд нейтрона", String.raw`\(q_n=0\)`],
      ["Элементарный заряд", String.raw`\(e=1{,}6\cdot10^{-19}\)`],
      ["Связь массы и энергии", String.raw`\(E=mc^2\)`],
      ["Энергия реакции", String.raw`\(E=\Delta mc^2\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
    ],
  },

  cards: [
    {
      id: "phpart-card-1",
      front: "Заряд u-кварка?",
      back: "+2/3 e.",
    },
    {
      id: "phpart-card-2",
      front: "Заряд d-кварка?",
      back: "−1/3 e.",
    },
    {
      id: "phpart-card-3",
      front: "Состав протона?",
      back: "uud.",
    },
  ],

  related: ["phys-quant-photon", "phys-atom-reactions", "phys-srt-energy"],
};
