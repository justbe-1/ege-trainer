/* ============================================================
   Тема «ЭДС и закон Ома для полной цепи».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-emf",

  theory: [
    { t: "h", text: "ЭДС источника" },
    {
      t: "definition",
      term: "ЭДС",
      text: "Электродвижущая сила — работа сторонних сил по перемещению единичного положительного заряда внутри источника.",
    },
    {
      t: "law",
      title: "ЭДС",
      statement: "ЭДС равна работе сторонних сил на единицу заряда.",
      formula: String.raw`\mathcal{E}=\frac{A_{\mathrm{st}}}{q}`,
      conditions: "Источник тока.",
      meaning: "ЭДС измеряется в вольтах.",
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=\frac{A_{\mathrm{st}}}{q}`,
      caption: "ЭДС",
      variables: String.raw`\(A_{\mathrm{st}}\) — работа сторонних сил, \(q\) — заряд.`,
      conditions: "Источник тока.",
      example: String.raw`ЭДС источника.`,
    },
    {
      t: "definition",
      term: "Внутреннее сопротивление",
      text: "Сопротивление источника тока, на котором часть энергии теряется.",
    },
    { t: "h", text: "Закон Ома для полной цепи" },
    {
      t: "law",
      title: "Закон Ома для полной цепи",
      statement: "Сила тока в полной цепи равна отношению ЭДС к сумме внешнего и внутреннего сопротивлений.",
      formula: String.raw`I=\frac{\mathcal{E}}{R+r}`,
      conditions: "Полная цепь.",
      meaning: "Ток зависит от нагрузки и внутреннего сопротивления источника.",
    },
    {
      t: "formula",
      latex: String.raw`I=\frac{\mathcal{E}}{R+r}`,
      caption: "Закон Ома для полной цепи",
      variables: String.raw`\(R\) — внешнее сопротивление, \(r\) — внутреннее.`,
      conditions: "Полная цепь.",
      example: String.raw`\(\mathcal{E}=12\), \(R=5\), \(r=1\): \(I=2\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=I(R+r)`,
      caption: "ЭДС",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Полная цепь.",
      example: String.raw`\(\mathcal{E}=I(R+r)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=U+Ir`,
      caption: "Через напряжение",
      variables: String.raw`\(U\) — напряжение на внешнем участке.`,
      conditions: "Полная цепь.",
      example: String.raw`ЭДС равна напряжению плюс падение на внутреннем сопротивлении.`,
    },
    {
      t: "formula",
      latex: String.raw`U=\mathcal{E}-Ir`,
      caption: "Напряжение на внешнем участке",
      variables: String.raw`\(U\) — напряжение.`,
      conditions: "Полная цепь.",
      example: String.raw`\(\mathcal{E}=12\), \(I=2\), \(r=1\): \(U=10\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`U=IR`,
      caption: "Напряжение на нагрузке",
      variables: String.raw`\(R\) — внешнее сопротивление.`,
      conditions: "Полная цепь.",
      example: String.raw`\(U=IR\).`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac{\mathcal{E}}{r}`,
      caption: "Короткое замыкание",
      variables: String.raw`\(r\) — внутреннее сопротивление.`,
      conditions: "R = 0.",
      example: String.raw`Ток короткого замыкания.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{R}{R+r}`,
      caption: "КПД источника",
      variables: String.raw`\(R\) — внешнее, \(r\) — внутреннее сопротивление.`,
      conditions: "Полная цепь.",
      example: String.raw`\(R=5\), \(r=1\): \(\eta\approx0{,}833\).`,
    },
    {
      t: "formula",
      latex: String.raw`P=I\mathcal{E}`,
      caption: "Полная мощность",
      variables: String.raw`\(P\) — полная мощность.`,
      conditions: "Источник тока.",
      example: String.raw`\(P=I\mathcal{E}\).`,
    },
    {
      t: "formula",
      latex: String.raw`P_{\mathrm{useful}}=I^2R`,
      caption: "Полезная мощность",
      variables: String.raw`\(P_{\mathrm{useful}}\) — полезная мощность.`,
      conditions: "Внешний участок.",
      example: String.raw`\(P_{\mathrm{useful}}=I^2R\).`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac{\mathcal{E}-U}{r}`,
      caption: "Через напряжение",
      variables: String.raw`\(U\) — напряжение на внешнем участке.`,
      conditions: "Полная цепь.",
      example: String.raw`Ток через ЭДС и напряжение.`,
    },
    {
      t: "derivation",
      title: "Закон Ома для полной цепи",
      open: true,
      blocks: [
        { t: "p", text: "ЭДС источника равна работе сторонних сил на единицу заряда." },
        { t: "p", text: "Часть работы идёт на внешний участок, часть — на внутреннее сопротивление." },
        { t: "formula", latex: String.raw`\mathcal{E}=IR+Ir.` },
        { t: "formula", latex: String.raw`I=\frac{\mathcal{E}}{R+r}.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон Ома для полной цепи",
      statement: String.raw`\(I=\mathcal{E}/(R+r)\).`,
      conditions: "Полная цепь.",
      proof: [
        { t: "p", text: "ЭДС равна сумме падений напряжений на внешнем и внутреннем участках." },
        { t: "p", text: "E = IR + Ir." },
      ],
    },
    {
      t: "svg",
      title: "Полная цепь",
      caption: "Источник имеет ЭДС и внутреннее сопротивление r.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Полная цепь">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="80" width="360" height="120"/>
    <circle cx="280" cy="200" r="20"/>
    <line x1="230" y1="80" x2="230" y2="40"/>
    <line x1="330" y1="80" x2="330" y2="40"/>
    <rect x="210" y="30" width="80" height="30"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="240" y="50">ℰ, r</text>
    <text x="265" y="255">R</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "ЭДС характеризует источник тока. Закон Ома для полной цепи учитывает внутреннее сопротивление: I = ℰ/(R + r).",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Ток зависит и от внешней нагрузки, и от внутреннего сопротивления источника.",
    blocks: [
      {
        t: "p",
        text: "ЭДС 12 В, R = 5 Ом, r = 1 Ом: ток 12/6 = 2 А.",
      },
      {
        t: "p",
        text: "Внутреннее сопротивление уменьшает напряжение на нагрузке.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`ЭДС источника \(12\) В, внешнее сопротивление \(5\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=\mathcal{E}/(R+r)\).`,
          why: "Закон Ома для полной цепи.",
        },
        {
          text: String.raw`\(I=12/6=2\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 А",
    },
    {
      title: "Средний пример",
      statement: String.raw`ЭДС \(10\) В, внешнее сопротивление \(4\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=10/(4+1)\).`,
          why: "Закон Ома для полной цепи.",
        },
        {
          text: String.raw`\(I=2\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 А",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`ЭДС \(20\) В, внешнее сопротивление \(9\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=20/(9+1)\).`,
          why: "Закон Ома для полной цепи.",
        },
        {
          text: String.raw`\(I=2\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 А",
    },
  ],

  problems: [
    {
      id: "phem-1",
      statement: String.raw`ЭДС источника \(12\) В, внешнее сопротивление \(5\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=\mathcal{E}/(R+r)\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
    {
      id: "phem-2",
      statement: String.raw`ЭДС \(10\) В, внешнее сопротивление \(4\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=10/5\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
    {
      id: "phem-3",
      statement: String.raw`ЭДС \(20\) В, внешнее сопротивление \(9\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=20/10\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
    {
      id: "phem-4",
      statement: String.raw`ЭДС \(6\) В, внешнее сопротивление \(2\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=6/3\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
    {
      id: "phem-5",
      statement: String.raw`ЭДС \(15\) В, внешнее сопротивление \(4\) Ом, внутреннее \(1\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=15/5\).`,
        "Ответ 3 А.",
      ],
      answer: "3 А",
      check: ["3", "3А", "3 А"],
      solution: [
        { t: "formula", latex: String.raw`I=3.` },
      ],
    },
    {
      id: "phem-6",
      statement: String.raw`Сила тока \(2\) А, внешнее сопротивление \(5\) Ом, внутреннее \(1\) Ом. Найдите ЭДС.`,
      hints: [
        String.raw`\(\mathcal{E}=I(R+r)\).`,
        "Ответ 12 В.",
      ],
      answer: "12 В",
      check: ["12", "12В", "12 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=12.` },
      ],
    },
    {
      id: "phem-7",
      statement: String.raw`ЭДС \(12\) В, сила тока \(2\) А, внутреннее сопротивление \(1\) Ом. Найдите напряжение на внешнем участке.`,
      hints: [
        String.raw`\(U=\mathcal{E}-Ir\).`,
        "Ответ 10 В.",
      ],
      answer: "10 В",
      check: ["10", "10В", "10 В"],
      solution: [
        { t: "formula", latex: String.raw`U=10.` },
      ],
    },
    {
      id: "phem-8",
      statement: String.raw`ЭДС \(24\) В, внешнее сопротивление \(10\) Ом, внутреннее \(2\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=24/12\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают внутреннее сопротивление источника.",
    "Путают ЭДС и напряжение.",
    "Считают, что ток не зависит от сопротивления нагрузки.",
    "Неверно применяют формулу для короткого замыкания.",
    "Путают полную и полезную мощность.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Ома для полной цепи", String.raw`\(I=\mathcal{E}/(R+r)\)`],
      ["ЭДС", String.raw`\(\mathcal{E}=I(R+r)\)`],
      ["Через напряжение", String.raw`\(\mathcal{E}=U+Ir\)`],
      ["Напряжение", String.raw`\(U=\mathcal{E}-Ir\)`],
      ["Нагрузка", String.raw`\(U=IR\)`],
      ["Короткое замыкание", String.raw`\(I=\mathcal{E}/r\)`],
      ["КПД", String.raw`\(\eta=R/(R+r)\)`],
      ["Полная мощность", String.raw`\(P=I\mathcal{E}\)`],
    ],
  },

  cards: [
    {
      id: "phem-card-1",
      front: "Закон Ома для полной цепи?",
      back: "I = ℰ/(R + r).",
    },
    {
      id: "phem-card-2",
      front: "ЭДС источника?",
      back: "Работа сторонних сил на единицу заряда.",
    },
    {
      id: "phem-card-3",
      front: "Напряжение на нагрузке?",
      back: "U = ℰ − Ir.",
    },
  ],

  related: ["phys-dc-ohm", "phys-dc-connections", "phys-emo-circuit"],
};
