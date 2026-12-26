/* ============================================================
   Тема «Колебательный контур и формула Томсона».
   Раздел: Электромагнитные колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-emo-circuit",

  theory: [
    { t: "h", text: "Колебательный контур" },
    {
      t: "definition",
      term: "Колебательный контур",
      text: "Цепь из катушки индуктивности и конденсатора, в которой происходят электромагнитные колебания.",
    },
    {
      t: "law",
      title: "Формула Томсона",
      statement: "Период электромагнитных колебаний в контуре равен двум пи, умноженным на корень из произведения индуктивности и ёмкости.",
      formula: String.raw`T=2\pi\sqrt{LC}`,
      conditions: "Идеальный колебательный контур.",
      meaning: "Период зависит от индуктивности и ёмкости.",
    },
    {
      t: "formula",
      latex: String.raw`T=2\pi\sqrt{LC}`,
      caption: "Формула Томсона",
      variables: String.raw`\(L\) — индуктивность, \(C\) — ёмкость.`,
      conditions: "Колебательный контур.",
      example: String.raw`\(L=0{,}01\), \(C=10^{-6}\): \(T\approx6{,}28\cdot10^{-4}\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{1}{2\pi\sqrt{LC}}`,
      caption: "Частота колебаний",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Колебательный контур.",
      example: String.raw`\(L=0{,}01\), \(C=10^{-6}\): \(\nu\approx1592\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=\frac{1}{\sqrt{LC}}`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Колебательный контур.",
      example: String.raw`\(L=1\), \(C=1\): \(\omega=1\) рад/с.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период и частота",
      variables: String.raw`\(T\) — период.`,
      conditions: "Колебания.",
      example: String.raw`\(\nu=50\): \(T=0{,}02\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=2\pi\nu`,
      caption: "Циклическая частота",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Колебания.",
      example: String.raw`Связь частот.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{LI^2}{2}`,
      caption: "Энергия магнитного поля",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Катушка.",
      example: String.raw`Максимальная энергия катушки.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{CU^2}{2}`,
      caption: "Энергия электрического поля",
      variables: String.raw`\(U\) — напряжение.`,
      conditions: "Конденсатор.",
      example: String.raw`Максимальная энергия конденсатора.`,
    },
    {
      t: "formula",
      latex: String.raw`q=q_{\max}\cos(\omega t)`,
      caption: "Заряд конденсатора",
      variables: String.raw`\(q_{\max}\) — амплитуда заряда.`,
      conditions: "Колебательный контур.",
      example: String.raw`Заряд меняется по косинусу.`,
    },
    {
      t: "formula",
      latex: String.raw`I=q_{\max}\omega\sin(\omega t)`,
      caption: "Сила тока",
      variables: String.raw`\(q_{\max}\) — амплитуда заряда.`,
      conditions: "Колебательный контур.",
      example: String.raw`Ток меняется по синусу.`,
    },
    {
      t: "formula",
      latex: String.raw`I_{\max}=q_{\max}\omega`,
      caption: "Амплитуда тока",
      variables: String.raw`\(q_{\max}\) — амплитуда заряда.`,
      conditions: "Колебательный контур.",
      example: String.raw`\(I_{\max}=q_{\max}\omega\).`,
    },
    {
      t: "law",
      title: "Колебательный контур",
      statement: "В идеальном колебательном контуре энергия электрического поля конденсатора периодически переходит в энергию магнитного поля катушки и обратно.",
      formula: String.raw`W=\frac{CU^2}{2}=\frac{LI^2}{2}`,
      conditions: "Нет потерь.",
      meaning: "Полная энергия сохраняется.",
    },
    {
      t: "derivation",
      title: "Формула Томсона",
      open: true,
      blocks: [
        { t: "p", text: "Циклическая частота контура равна ω = 1/√(LC)." },
        { t: "p", text: "Период связан с циклической частотой: T = 2π/ω." },
        { t: "formula", latex: String.raw`T=2\pi\sqrt{LC}.` },
      ],
    },
    {
      t: "theorem",
      title: "Формула Томсона",
      statement: String.raw`\(T=2\pi\sqrt{LC}\).`,
      conditions: "Идеальный контур.",
      proof: [
        { t: "p", text: "ω = 1/√(LC)." },
        { t: "p", text: "T = 2π/ω." },
      ],
    },
    {
      t: "svg",
      title: "Колебательный контур",
      caption: "Катушка и конденсатор образуют колебательный контур.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Колебательный контур">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="100" width="320" height="80"/>
    <path d="M 220 140 Q 240 90 260 140 Q 280 90 300 140 Q 320 90 340 140"/>
    <line x1="160" y1="100" x2="160" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="110">L</text>
    <text x="150" y="195">C</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Колебательный контур — электрический аналог маятника. Период колебаний определяется формулой Томсона T = 2π√(LC).",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Контур «качается» как маятник, только электрический.",
    blocks: [
      {
        t: "p",
        text: "Период и частота связаны формулой T = 1/ν.",
      },
      {
        t: "p",
        text: "Формула Томсона: T = 2π√(LC).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Индуктивность \(0{,}01\) Гн, ёмкость \(10^{-6}\) Ф. Найдите период колебаний.`,
      steps: [
        {
          text: String.raw`\(T=2\pi\sqrt{LC}\).`,
          why: "Формула Томсона.",
        },
        {
          text: String.raw`\(T\approx6{,}28\cdot10^{-4}\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈6,28·10⁻⁴ с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Индуктивность \(0{,}01\) Гн, ёмкость \(10^{-6}\) Ф. Найдите частоту.`,
      steps: [
        {
          text: String.raw`\(\nu=1/(2\pi\sqrt{LC})\).`,
          why: "Формула частоты.",
        },
        {
          text: String.raw`\(\nu\approx1592\) Гц.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1592 Гц",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Индуктивность \(1\) Гн, ёмкость \(1\) Ф. Найдите период.`,
      steps: [
        {
          text: String.raw`\(T=2\pi\sqrt{1}\).`,
          why: "Формула Томсона.",
        },
        {
          text: String.raw`\(T\approx6{,}28\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈6,28 с",
    },
  ],

  problems: [
    {
      id: "phoc-1",
      statement: String.raw`Индуктивность \(1\) Гн, ёмкость \(1\) Ф. Найдите период колебаний.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{LC}\).`,
        "Ответ ≈6,28 с.",
      ],
      answer: "≈6,28 с",
      check: ["6.28", "6,28", "6.28с", "6,28 с"],
      solution: [
        { t: "formula", latex: String.raw`T\approx6{,}28.` },
      ],
    },
    {
      id: "phoc-2",
      statement: String.raw`Индуктивность \(0{,}01\) Гн, ёмкость \(10^{-6}\) Ф. Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{LC}\).`,
        "Ответ ≈6,28·10⁻⁴ с.",
      ],
      answer: "≈6,28·10⁻⁴ с",
      check: ["0.000628", "0,000628", "6.28e-4", "6,28·10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`T\approx6{,}28\cdot10^{-4}.` },
      ],
    },
    {
      id: "phoc-3",
      statement: String.raw`Индуктивность \(0{,}01\) Гн, ёмкость \(10^{-6}\) Ф. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=1/(2\pi\sqrt{LC})\).`,
        "Ответ ≈1592 Гц.",
      ],
      answer: "≈1592 Гц",
      check: ["1592", "1592Гц", "1592 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu\approx1592.` },
      ],
    },
    {
      id: "phoc-4",
      statement: String.raw`Индуктивность \(0{,}04\) Гн, ёмкость \(10^{-6}\) Ф. Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{0{,}04\cdot10^{-6}}\).`,
        "Ответ ≈0,001256 с.",
      ],
      answer: "≈0,001256 с",
      check: ["0.001256", "0,001256", "1.256e-3", "1,256·10⁻³"],
      solution: [
        { t: "formula", latex: String.raw`T\approx0{,}001256.` },
      ],
    },
    {
      id: "phoc-5",
      statement: String.raw`Индуктивность \(0{,}1\) Гн, ёмкость \(10^{-5}\) Ф. Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{0{,}1\cdot10^{-5}}\).`,
        "Ответ ≈0,00628 с.",
      ],
      answer: "≈0,00628 с",
      check: ["0.00628", "0,00628", "0.00628с", "0,00628 с"],
      solution: [
        { t: "formula", latex: String.raw`T\approx0{,}00628.` },
      ],
    },
    {
      id: "phoc-6",
      statement: String.raw`Индуктивность \(1\) Гн, ёмкость \(1\) Ф. Найдите циклическую частоту.`,
      hints: [
        String.raw`\(\omega=1/\sqrt{LC}\).`,
        "Ответ 1 рад/с.",
      ],
      answer: "1 рад/с",
      check: ["1", "1рад/с", "1 рад/с"],
      solution: [
        { t: "formula", latex: String.raw`\omega=1.` },
      ],
    },
    {
      id: "phoc-7",
      statement: String.raw`Индуктивность \(2\) Гн, сила тока \(3\) А. Найдите максимальную энергию магнитного поля.`,
      hints: [
        String.raw`\(W=LI^2/2\).`,
        "Ответ 9 Дж.",
      ],
      answer: "9 Дж",
      check: ["9", "9Дж", "9 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=9.` },
      ],
    },
    {
      id: "phoc-8",
      statement: String.raw`Индуктивность \(0{,}02\) Гн, ёмкость \(10^{-6}\) Ф. Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{0{,}02\cdot10^{-6}}\).`,
        "Ответ ≈8,89·10⁻⁴ с.",
      ],
      answer: "≈8,89·10⁻⁴ с",
      check: ["0.000889", "0,000889", "8.89e-4", "8,89·10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`T\approx8{,}89\cdot10^{-4}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают умножить на 2π.",
    "Путают индуктивность и ёмкость.",
    "Неверно переводят единицы измерения.",
    "Считают, что период зависит от заряда конденсатора.",
    "Путают частоту и циклическую частоту.",
    "Ошибаются в извлечении корня.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Период", String.raw`\(T=2\pi\sqrt{LC}\)`],
      ["Частота", String.raw`\(\nu=1/(2\pi\sqrt{LC})\)`],
      ["Циклическая частота", String.raw`\(\omega=1/\sqrt{LC}\)`],
      ["Период и частота", String.raw`\(T=1/\nu\)`],
      ["Циклическая частота", String.raw`\(\omega=2\pi\nu\)`],
      ["Энергия катушки", String.raw`\(W=LI^2/2\)`],
      ["Энергия конденсатора", String.raw`\(W=CU^2/2\)`],
      ["Амплитуда тока", String.raw`\(I_{\max}=q_{\max}\omega\)`],
    ],
  },

  cards: [
    {
      id: "phoc-card-1",
      front: "Формула Томсона?",
      back: "T = 2π√(LC).",
    },
    {
      id: "phoc-card-2",
      front: "Частота через период?",
      back: "ν = 1/T.",
    },
    {
      id: "phoc-card-3",
      front: "Циклическая частота контура?",
      back: "ω = 1/√(LC).",
    },
  ],

  related: ["phys-osc-harmonic", "phys-el-capacitors", "phys-emi-self"],
};
