/* ============================================================
   Тема «Работа электрического поля».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-work",

  theory: [
    { t: "h", text: "Работа электрического поля" },
    {
      t: "definition",
      term: "Работа электрического поля",
      text: "Работа, совершаемая силами поля при перемещении заряда из одной точки в другую.",
    },
    {
      t: "law",
      title: "Работа электрического поля",
      statement: "Работа поля при перемещении заряда равна произведению заряда на разность потенциалов.",
      formula: String.raw`A=qU`,
      conditions: "Электростатическое поле.",
      meaning: "Работа не зависит от формы траектории.",
    },
    {
      t: "formula",
      latex: String.raw`A=qU`,
      caption: "Работа поля",
      variables: String.raw`\(q\) — заряд, \(U\) — напряжение.`,
      conditions: "Перемещение заряда.",
      example: String.raw`\(q=10^{-6}\), \(U=100\): \(A=10^{-4}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`U=\varphi_1-\varphi_2`,
      caption: "Напряжение",
      variables: String.raw`\(\varphi_1,\varphi_2\) — потенциалы.`,
      conditions: "Две точки поля.",
      example: String.raw`Разность потенциалов.`,
    },
    {
      t: "formula",
      latex: String.raw`A=q(\varphi_1-\varphi_2)`,
      caption: "Через потенциалы",
      variables: String.raw`\(\varphi_1,\varphi_2\) — потенциалы.`,
      conditions: "Перемещение заряда.",
      example: String.raw`Работа через разность потенциалов.`,
    },
    {
      t: "formula",
      latex: String.raw`W=q\varphi`,
      caption: "Потенциальная энергия заряда",
      variables: String.raw`\(W\) — потенциальная энергия.`,
      conditions: "Заряд в поле.",
      example: String.raw`\(q=10^{-6}\), \(\varphi=100\): \(W=10^{-4}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=-\Delta W`,
      caption: "Работа и потенциальная энергия",
      variables: String.raw`\(\Delta W\) — изменение энергии.`,
      conditions: "Электростатическое поле.",
      example: String.raw`Работа равна убыли потенциальной энергии.`,
    },
    {
      t: "formula",
      latex: String.raw`A=qEd`,
      caption: "Работа в однородном поле",
      variables: String.raw`\(E\) — напряжённость, \(d\) — перемещение.`,
      conditions: "Однородное поле.",
      example: String.raw`\(q=10^{-6}\), \(E=5000\), \(d=0{,}02\): \(A=10^{-4}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`U=\frac Aq`,
      caption: "Напряжение через работу",
      variables: String.raw`\(A\) — работа поля.`,
      conditions: "Перемещение заряда.",
      example: String.raw`\(10^{-4}/10^{-6}=100\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\frac Wq`,
      caption: "Потенциал через энергию",
      variables: String.raw`\(W\) — потенциальная энергия.`,
      conditions: "Заряд в поле.",
      example: String.raw`\(10^{-4}/10^{-6}=100\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`A=W_1-W_2`,
      caption: "Через потенциальные энергии",
      variables: String.raw`\(W_1,W_2\) — энергии.`,
      conditions: "Две точки поля.",
      example: String.raw`Работа равна разности энергий.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{J}=1\ \mathrm{C\cdot V}`,
      caption: "Единица работы",
      variables: String.raw`Джоуль — производная единица.`,
      conditions: "СИ.",
      example: String.raw`Работа электрического поля.`,
    },
    {
      t: "law",
      title: "Потенциальная энергия заряда",
      statement: "Потенциальная энергия заряда в поле равна произведению заряда на потенциал точки.",
      formula: String.raw`W=q\varphi`,
      conditions: "Заряд в электростатическом поле.",
      meaning: "Энергия зависит от выбора нуля потенциала.",
    },
    {
      t: "derivation",
      title: "Работа поля",
      open: true,
      blocks: [
        { t: "p", text: "В однородном поле работа силы: A = qEd." },
        { t: "p", text: "Напряжение связано с напряжённостью: U = Ed." },
        { t: "formula", latex: String.raw`A=qU.` },
      ],
    },
    {
      t: "theorem",
      title: "Работа электрического поля",
      statement: String.raw`\(A=qU=q(\varphi_1-\varphi_2)\).`,
      conditions: "Электростатическое поле.",
      proof: [
        { t: "p", text: "Работа равна произведению заряда на напряжение." },
        { t: "p", text: "Напряжение — разность потенциалов." },
      ],
    },
    {
      t: "svg",
      title: "Работа поля",
      caption: "Заряд перемещается между точками с разностью потенциалов U.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Работа поля">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="140" y="70" width="20" height="140"/>
    <rect x="400" y="70" width="20" height="140"/>
    <line x1="180" y1="140" x2="380" y2="140"/>
    <circle cx="280" cy="140" r="12"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="130" y="65">+</text>
    <text x="410" y="65">−</text>
    <text x="270" y="120">q</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Работа электрического поля равна произведению заряда на разность потенциалов. Она не зависит от формы траектории и равна убыли потенциальной энергии заряда.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Поле совершает работу, перемещая заряд между точками с разными потенциалами.",
    blocks: [
      {
        t: "p",
        text: "Заряд 1 мкКл при напряжении 100 В: работа 10⁻⁴ Дж.",
      },
      {
        t: "p",
        text: "Работа не зависит от формы пути.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Заряд \(1\) мкКл перемещается при напряжении \(100\) В. Найдите работу поля.`,
      steps: [
        {
          text: String.raw`\(A=qU\).`,
          why: "Формула работы.",
        },
        {
          text: String.raw`\(A=10^{-6}\cdot100=10^{-4}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "10⁻⁴ Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Заряд \(2\) мкКл перемещается при напряжении \(50\) В. Найдите работу.`,
      steps: [
        {
          text: String.raw`\(A=2\cdot10^{-6}\cdot50\).`,
          why: "Формула работы.",
        },
        {
          text: String.raw`\(A=10^{-4}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "10⁻⁴ Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Работа поля \(10^{-4}\) Дж, заряд \(1\) мкКл. Найдите напряжение.`,
      steps: [
        {
          text: String.raw`\(U=A/q\).`,
          why: "Выражение напряжения.",
        },
        {
          text: String.raw`\(U=100\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "100 В",
    },
  ],

  problems: [
    {
      id: "phelw-1",
      statement: String.raw`Заряд \(1\) мкКл перемещается при напряжении \(100\) В. Найдите работу поля.`,
      hints: [
        String.raw`\(A=qU\).`,
        "Ответ 10⁻⁴ Дж.",
      ],
      answer: "10⁻⁴ Дж",
      check: ["1e-4", "0.0001", "0,0001", "10^-4", "10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`A=10^{-4}.` },
      ],
    },
    {
      id: "phelw-2",
      statement: String.raw`Заряд \(2\) мкКл перемещается при напряжении \(50\) В. Найдите работу.`,
      hints: [
        String.raw`\(A=2\cdot10^{-6}\cdot50\).`,
        "Ответ 10⁻⁴ Дж.",
      ],
      answer: "10⁻⁴ Дж",
      check: ["1e-4", "0.0001", "0,0001", "10^-4", "10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`A=10^{-4}.` },
      ],
    },
    {
      id: "phelw-3",
      statement: String.raw`Работа поля \(10^{-4}\) Дж, заряд \(1\) мкКл. Найдите напряжение.`,
      hints: [
        String.raw`\(U=A/q\).`,
        "Ответ 100 В.",
      ],
      answer: "100 В",
      check: ["100", "100В", "100 В"],
      solution: [
        { t: "formula", latex: String.raw`U=100.` },
      ],
    },
    {
      id: "phelw-4",
      statement: String.raw`Заряд \(2\) мкКл перемещается при напряжении \(200\) В. Найдите работу.`,
      hints: [
        String.raw`\(A=2\cdot10^{-6}\cdot200\).`,
        "Ответ 4·10⁻⁴ Дж.",
      ],
      answer: "4·10⁻⁴ Дж",
      check: ["4e-4", "0.0004", "0,0004", "4*10^-4", "4·10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`A=4\cdot10^{-4}.` },
      ],
    },
    {
      id: "phelw-5",
      statement: String.raw`Работа поля \(2\cdot10^{-4}\) Дж, заряд \(1\) мкКл. Найдите напряжение.`,
      hints: [
        String.raw`\(U=2\cdot10^{-4}/10^{-6}\).`,
        "Ответ 200 В.",
      ],
      answer: "200 В",
      check: ["200", "200В", "200 В"],
      solution: [
        { t: "formula", latex: String.raw`U=200.` },
      ],
    },
    {
      id: "phelw-6",
      statement: String.raw`Заряд \(1\) мкКл, напряжённость \(5000\) В/м, перемещение \(0{,}02\) м. Найдите работу.`,
      hints: [
        String.raw`\(A=qEd\).`,
        String.raw`\(10^{-6}\cdot5000\cdot0{,}02=10^{-4}\).`,
      ],
      answer: "10⁻⁴ Дж",
      check: ["1e-4", "0.0001", "0,0001", "10^-4", "10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`A=10^{-4}.` },
      ],
    },
    {
      id: "phelw-7",
      statement: String.raw`Заряд \(1\) мкКл находится в точке с потенциалом \(100\) В. Найдите потенциальную энергию.`,
      hints: [
        String.raw`\(W=q\varphi\).`,
        "Ответ 10⁻⁴ Дж.",
      ],
      answer: "10⁻⁴ Дж",
      check: ["1e-4", "0.0001", "0,0001", "10^-4", "10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`W=10^{-4}.` },
      ],
    },
    {
      id: "phelw-8",
      statement: String.raw`Заряд \(3\) мкКл перемещается при напряжении \(100\) В. Найдите работу.`,
      hints: [
        String.raw`\(A=3\cdot10^{-6}\cdot100\).`,
        "Ответ 3·10⁻⁴ Дж.",
      ],
      answer: "3·10⁻⁴ Дж",
      check: ["3e-4", "0.0003", "0,0003", "3*10^-4", "3·10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`A=3\cdot10^{-4}.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают работу поля и потенциальную энергию.",
    "Забывают, что работа может быть отрицательной.",
    "Не учитывают знак заряда.",
    "Считают, что работа зависит от траектории.",
    "Путают напряжение и потенциал.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Работа поля", String.raw`\(A=qU\)`],
      ["Напряжение", String.raw`\(U=\varphi_1-\varphi_2\)`],
      ["Через потенциалы", String.raw`\(A=q(\varphi_1-\varphi_2)\)`],
      ["Потенциальная энергия", String.raw`\(W=q\varphi\)`],
      ["Связь с энергией", String.raw`\(A=-\Delta W\)`],
      ["Однородное поле", String.raw`\(A=qEd\)`],
      ["Напряжение", String.raw`\(U=A/q\)`],
      ["Потенциал", String.raw`\(\varphi=W/q\)`],
    ],
  },

  cards: [
    {
      id: "phelw-card-1",
      front: "Работа электрического поля?",
      back: "A = qU.",
    },
    {
      id: "phelw-card-2",
      front: "Потенциальная энергия заряда?",
      back: "W = qφ.",
    },
    {
      id: "phelw-card-3",
      front: "Работа и потенциальная энергия?",
      back: "A = −ΔW.",
    },
  ],

  related: ["phys-el-field", "phys-el-superposition", "phys-el-capacitors"],
};
