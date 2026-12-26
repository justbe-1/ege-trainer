/* ============================================================
   Тема «Соединения проводников».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-connections",

  theory: [
    { t: "h", text: "Последовательное соединение" },
    {
      t: "definition",
      term: "Последовательное соединение",
      text: "Соединение, при котором проводники идут друг за другом, и через них проходит один и тот же ток.",
    },
    {
      t: "law",
      title: "Последовательное соединение",
      statement: "При последовательном соединении сопротивления складываются, сила тока одинакова, а напряжения складываются.",
      formula: String.raw`R=R_1+R_2+\cdots`,
      conditions: "Последовательное соединение.",
      meaning: "Общее сопротивление больше каждого из сопротивлений.",
    },
    {
      t: "formula",
      latex: String.raw`R=R_1+R_2+\cdots`,
      caption: "Общее сопротивление",
      variables: String.raw`\(R_i\) — сопротивления.`,
      conditions: "Последовательное соединение.",
      example: String.raw`\(3\) Ом и \(3\) Ом: \(R=6\) Ом.`,
    },
    {
      t: "formula",
      latex: String.raw`I=I_1=I_2`,
      caption: "Сила тока",
      variables: String.raw`\(I\) — общая сила тока.`,
      conditions: "Последовательное соединение.",
      example: String.raw`Ток одинаков во всех участках.`,
    },
    {
      t: "formula",
      latex: String.raw`U=U_1+U_2`,
      caption: "Напряжение",
      variables: String.raw`\(U_i\) — напряжения на участках.`,
      conditions: "Последовательное соединение.",
      example: String.raw`Напряжения складываются.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{U_1}{U_2}=\frac{R_1}{R_2}`,
      caption: "Распределение напряжения",
      variables: String.raw`\(U_i\) — напряжения, \(R_i\) — сопротивления.`,
      conditions: "Последовательное соединение.",
      example: String.raw`Напряжение пропорционально сопротивлению.`,
    },
    { t: "h", text: "Параллельное соединение" },
    {
      t: "definition",
      term: "Параллельное соединение",
      text: "Соединение, при котором проводники присоединены к одним и тем же узлам.",
    },
    {
      t: "law",
      title: "Параллельное соединение",
      statement: "При параллельном соединении напряжение одинаково, а сила тока равна сумме токов в ветвях; обратные сопротивления складываются.",
      formula: String.raw`\frac1R=\frac1{R_1}+\frac1{R_2}`,
      conditions: "Параллельное соединение.",
      meaning: "Общее сопротивление меньше каждого из сопротивлений.",
    },
    {
      t: "formula",
      latex: String.raw`\frac1R=\frac1{R_1}+\frac1{R_2}`,
      caption: "Общее сопротивление",
      variables: String.raw`\(R_i\) — сопротивления.`,
      conditions: "Параллельное соединение.",
      example: String.raw`\(4\) Ом и \(4\) Ом: \(R=2\) Ом.`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac{R_1R_2}{R_1+R_2}`,
      caption: "Два резистора",
      variables: String.raw`\(R_1,R_2\) — сопротивления.`,
      conditions: "Параллельное соединение.",
      example: String.raw`\(6\) Ом и \(3\) Ом: \(R=2\) Ом.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac1R=\frac1{R_1}+\frac1{R_2}+\frac1{R_3}`,
      caption: "Три резистора",
      variables: String.raw`\(R_i\) — сопротивления.`,
      conditions: "Параллельное соединение.",
      example: String.raw`Для трёх ветвей.`,
    },
    {
      t: "formula",
      latex: String.raw`U=U_1=U_2`,
      caption: "Напряжение",
      variables: String.raw`\(U\) — общее напряжение.`,
      conditions: "Параллельное соединение.",
      example: String.raw`Напряжение одинаково.`,
    },
    {
      t: "formula",
      latex: String.raw`I=I_1+I_2`,
      caption: "Сила тока",
      variables: String.raw`\(I_i\) — токи в ветвях.`,
      conditions: "Параллельное соединение.",
      example: String.raw`Токи складываются.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{I_1}{I_2}=\frac{R_2}{R_1}`,
      caption: "Распределение тока",
      variables: String.raw`\(I_i\) — токи, \(R_i\) — сопротивления.`,
      conditions: "Параллельное соединение.",
      example: String.raw`Ток обратно пропорционален сопротивлению.`,
    },
    {
      t: "derivation",
      title: "Параллельное соединение",
      open: true,
      blocks: [
        { t: "p", text: "Напряжение одинаково: U = U₁ = U₂." },
        { t: "p", text: "Токи складываются: I = I₁ + I₂." },
        { t: "p", text: "По закону Ома: I = U/R, I₁ = U/R₁, I₂ = U/R₂." },
        { t: "formula", latex: String.raw`\frac1R=\frac1{R_1}+\frac1{R_2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Общее сопротивление",
      statement: String.raw`При последовательном \(R=R_1+R_2\), при параллельном \(1/R=1/R_1+1/R_2\).`,
      conditions: "Соединение проводников.",
      proof: [
        { t: "p", text: "Последовательно: ток одинаков, напряжения складываются." },
        { t: "p", text: "Параллельно: напряжение одинаково, токи складываются." },
      ],
    },
    {
      t: "svg",
      title: "Соединения проводников",
      caption: "Последовательно сопротивления складываются, параллельно — уменьшают общее сопротивление.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Соединения проводников">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="80" x2="240" y2="80"/>
    <rect x="100" y="60" width="40" height="40"/>
    <rect x="160" y="60" width="40" height="40"/>
    <line x1="60" y1="200" x2="240" y2="200"/>
    <rect x="100" y="180" width="40" height="40"/>
    <rect x="160" y="180" width="40" height="40"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="90" y="45">последовательно</text>
    <text x="100" y="255">параллельно</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При последовательном соединении сопротивления складываются, при параллельном складываются обратные величины. Напряжение и ток распределяются пропорционально сопротивлениям.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Последовательно — больше, параллельно — меньше.",
    blocks: [
      {
        t: "p",
        text: "Два резистора по 4 Ом параллельно дают 4/2 = 2 Ом.",
      },
      {
        t: "p",
        text: "Последовательно 3 Ом и 3 Ом дают 6 Ом.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Два резистора по \(3\) Ом соединены последовательно. Найдите общее сопротивление.`,
      steps: [
        {
          text: String.raw`\(R=R_1+R_2\).`,
          why: "Последовательное соединение.",
        },
        {
          text: String.raw`\(R=3+3=6\) Ом.`,
          why: "Вычисление.",
        },
      ],
      answer: "6 Ом",
    },
    {
      title: "Средний пример",
      statement: String.raw`Два резистора по \(4\) Ом соединены параллельно. Найдите общее сопротивление.`,
      steps: [
        {
          text: String.raw`\(R=4\cdot4/(4+4)\).`,
          why: "Параллельное соединение.",
        },
        {
          text: String.raw`\(R=2\) Ом.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 Ом",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Резисторы \(2\) Ом и \(3\) Ом соединены последовательно. Найдите общее сопротивление.`,
      steps: [
        {
          text: String.raw`\(R=2+3\).`,
          why: "Последовательное соединение.",
        },
        {
          text: String.raw`\(R=5\) Ом.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 Ом",
    },
  ],

  problems: [
    {
      id: "phco-1",
      statement: String.raw`Два резистора по \(3\) Ом соединены последовательно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=3+3\).`,
        "Ответ 6 Ом.",
      ],
      answer: "6 Ом",
      check: ["6", "6Ом", "6 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=6.` },
      ],
    },
    {
      id: "phco-2",
      statement: String.raw`Два резистора по \(4\) Ом соединены параллельно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=4\cdot4/(4+4)\).`,
        "Ответ 2 Ом.",
      ],
      answer: "2 Ом",
      check: ["2", "2Ом", "2 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=2.` },
      ],
    },
    {
      id: "phco-3",
      statement: String.raw`Резисторы \(2\) Ом и \(3\) Ом соединены последовательно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=2+3\).`,
        "Ответ 5 Ом.",
      ],
      answer: "5 Ом",
      check: ["5", "5Ом", "5 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=5.` },
      ],
    },
    {
      id: "phco-4",
      statement: String.raw`Резисторы \(6\) Ом и \(3\) Ом соединены параллельно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=6\cdot3/(6+3)\).`,
        "Ответ 2 Ом.",
      ],
      answer: "2 Ом",
      check: ["2", "2Ом", "2 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=2.` },
      ],
    },
    {
      id: "phco-5",
      statement: String.raw`Резисторы \(2\) Ом и \(6\) Ом соединены параллельно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=2\cdot6/(2+6)\).`,
        "Ответ 1,5 Ом.",
      ],
      answer: "1,5 Ом",
      check: ["1.5", "1,5", "1.5Ом", "1,5 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=1{,}5.` },
      ],
    },
    {
      id: "phco-6",
      statement: String.raw`Резисторы \(4\) Ом и \(4\) Ом соединены параллельно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=4\cdot4/8\).`,
        "Ответ 2 Ом.",
      ],
      answer: "2 Ом",
      check: ["2", "2Ом", "2 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=2.` },
      ],
    },
    {
      id: "phco-7",
      statement: String.raw`Резисторы \(3\) Ом и \(6\) Ом соединены параллельно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=3\cdot6/9\).`,
        "Ответ 2 Ом.",
      ],
      answer: "2 Ом",
      check: ["2", "2Ом", "2 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=2.` },
      ],
    },
    {
      id: "phco-8",
      statement: String.raw`Резисторы \(2\) Ом, \(4\) Ом и \(6\) Ом соединены последовательно. Найдите общее сопротивление.`,
      hints: [
        String.raw`\(R=2+4+6\).`,
        "Ответ 12 Ом.",
      ],
      answer: "12 Ом",
      check: ["12", "12Ом", "12 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=12.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают последовательное и параллельное соединение.",
    "Складывают сопротивления при параллельном соединении.",
    "Считают, что ток одинаков при параллельном соединении.",
    "Забывают, что напряжение одинаково при параллельном соединении.",
    "Ошибаются в формуле двух параллельных резисторов.",
    "Не учитывают распределение тока и напряжения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Соединение", "Формула"],
    rows: [
      ["Последовательно: R", String.raw`\(R=R_1+R_2+\cdots\)`],
      ["Последовательно: I", String.raw`\(I=I_1=I_2\)`],
      ["Последовательно: U", String.raw`\(U=U_1+U_2\)`],
      ["Параллельно: R", String.raw`\(1/R=1/R_1+1/R_2\)`],
      ["Два резистора", String.raw`\(R=R_1R_2/(R_1+R_2)\)`],
      ["Параллельно: U", String.raw`\(U=U_1=U_2\)`],
      ["Параллельно: I", String.raw`\(I=I_1+I_2\)`],
      ["Распределение", String.raw`\(U_1/U_2=R_1/R_2\)`],
    ],
  },

  cards: [
    {
      id: "phco-card-1",
      front: "Последовательное соединение?",
      back: "R = R₁ + R₂ + …",
    },
    {
      id: "phco-card-2",
      front: "Параллельное соединение?",
      back: "1/R = 1/R₁ + 1/R₂.",
    },
    {
      id: "phco-card-3",
      front: "Два резистора параллельно?",
      back: "R = R₁R₂/(R₁ + R₂).",
    },
  ],

  related: ["phys-dc-ohm", "phys-dc-emf", "phys-el-capacitors"],
};
