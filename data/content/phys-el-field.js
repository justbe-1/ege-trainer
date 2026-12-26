/* ============================================================
   Тема «Напряжённость и потенциал поля».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-field",

  theory: [
    { t: "h", text: "Напряжённость электрического поля" },
    {
      t: "definition",
      term: "Напряжённость",
      text: "Силовая характеристика электрического поля, равная отношению силы, действующей на пробный заряд, к величине этого заряда.",
    },
    {
      t: "law",
      title: "Напряжённость электрического поля",
      statement: "Напряжённость равна силе, действующей на единичный положительный заряд.",
      formula: String.raw`E=\frac Fq`,
      conditions: "Пробный заряд.",
      meaning: "Напряжённость — вектор, направленный от положительного заряда к отрицательному.",
    },
    {
      t: "formula",
      latex: String.raw`E=\frac Fq`,
      caption: "Напряжённость",
      variables: String.raw`\(F\) — сила, \(q\) — заряд.`,
      conditions: "Электрическое поле.",
      example: String.raw`\(F=10^{-3}\), \(q=10^{-6}\): \(E=1000\) В/м.`,
    },
    {
      t: "formula",
      latex: String.raw`F=qE`,
      caption: "Сила в поле",
      variables: String.raw`\(q\) — заряд, \(E\) — напряжённость.`,
      conditions: "Заряд в поле.",
      example: String.raw`\(q=10^{-6}\), \(E=5000\): \(F=0{,}005\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`E=k\frac{q}{\varepsilon r^2}`,
      caption: "Поле точечного заряда",
      variables: String.raw`\(q\) — заряд, \(r\) — расстояние.`,
      conditions: "Точечный заряд в среде.",
      example: String.raw`Поле точечного заряда.`,
    },
    {
      t: "formula",
      latex: String.raw`E=k\frac{q}{r^2}`,
      caption: "Поле в вакууме",
      variables: String.raw`\(q\) — заряд, \(r\) — расстояние.`,
      conditions: "Вакуум.",
      example: String.raw`Поле точечного заряда в вакууме.`,
    },
    { t: "h", text: "Потенциал и напряжение" },
    {
      t: "definition",
      term: "Потенциал",
      text: "Энергетическая характеристика поля, равная отношению потенциальной энергии заряда к его величине.",
    },
    {
      t: "formula",
      latex: String.raw`\varphi=k\frac{q}{\varepsilon r}`,
      caption: "Потенциал точечного заряда",
      variables: String.raw`\(q\) — заряд, \(r\) — расстояние.`,
      conditions: "Точечный заряд.",
      example: String.raw`Потенциал поля точечного заряда.`,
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
      latex: String.raw`E=\frac Ud`,
      caption: "Однородное поле",
      variables: String.raw`\(U\) — напряжение, \(d\) — расстояние.`,
      conditions: "Однородное поле.",
      example: String.raw`\(U=100\), \(d=0{,}02\): \(E=5000\) В/м.`,
    },
    {
      t: "formula",
      latex: String.raw`U=Ed`,
      caption: "Напряжение в однородном поле",
      variables: String.raw`\(E\) — напряжённость.`,
      conditions: "Однородное поле.",
      example: String.raw`\(E=200\), \(d=0{,}5\): \(U=100\) В.`,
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
      latex: String.raw`U=\frac Aq`,
      caption: "Напряжение через работу",
      variables: String.raw`\(A\) — работа поля.`,
      conditions: "Перемещение заряда.",
      example: String.raw`Работа на единицу заряда.`,
    },
    {
      t: "law",
      title: "Потенциал",
      statement: "Работа электрического поля при перемещении заряда равна произведению заряда на разность потенциалов.",
      formula: String.raw`A=qU`,
      conditions: "Электростатическое поле.",
      meaning: "Поле совершает работу независимо от формы траектории.",
    },
    {
      t: "derivation",
      title: "Связь напряжённости и напряжения",
      open: true,
      blocks: [
        { t: "p", text: "Работа поля: A = qU." },
        { t: "p", text: "Она же равна A = Fd = qEd." },
        { t: "formula", latex: String.raw`qU=qEd.` },
        { t: "formula", latex: String.raw`E=\frac Ud.` },
      ],
    },
    {
      t: "theorem",
      title: "Связь напряжённости и потенциала",
      statement: String.raw`В однородном поле \(E=U/d\).`,
      conditions: "Однородное поле.",
      proof: [
        { t: "p", text: "Работа поля равна qU." },
        { t: "p", text: "Она же равна qEd." },
        { t: "p", text: "Отсюда E = U/d." },
      ],
    },
    {
      t: "svg",
      title: "Однородное поле",
      caption: "Между пластинами поле однородно, напряжённость направлена от плюса к минусу.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Однородное поле">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="140" y="70" width="20" height="140"/>
    <rect x="400" y="70" width="20" height="140"/>
    <line x1="160" y1="90" x2="400" y2="90"/>
    <line x1="160" y1="140" x2="400" y2="140"/>
    <line x1="160" y1="190" x2="400" y2="190"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="20">
    <text x="130" y="65">+</text>
    <text x="410" y="65">−</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Напряжённость — силовая характеристика поля, потенциал — энергетическая. В однородном поле напряжённость равна напряжению, делённому на расстояние.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Напряжённость — насколько сильное поле. Напряжение — разность потенциалов.",
    blocks: [
      {
        t: "p",
        text: "Напряжение 100 В на расстоянии 0,02 м даёт напряжённость 5000 В/м.",
      },
      {
        t: "p",
        text: "Чем больше напряжение, тем сильнее поле.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Напряжение между пластинами \(100\) В, расстояние \(0{,}02\) м. Найдите напряжённость.`,
      steps: [
        {
          text: String.raw`\(E=U/d\).`,
          why: "Связь напряжённости и напряжения.",
        },
        {
          text: String.raw`\(E=100/0{,}02=5000\) В/м.`,
          why: "Вычисление.",
        },
      ],
      answer: "5000 В/м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Напряжение \(50\) В, расстояние \(0{,}1\) м. Найдите напряжённость.`,
      steps: [
        {
          text: String.raw`\(E=50/0{,}1\).`,
          why: "Связь напряжённости и напряжения.",
        },
        {
          text: String.raw`\(E=500\) В/м.`,
          why: "Вычисление.",
        },
      ],
      answer: "500 В/м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Напряжённость поля \(200\) В/м, расстояние \(0{,}5\) м. Найдите напряжение.`,
      steps: [
        {
          text: String.raw`\(U=Ed\).`,
          why: "Связь напряжения и напряжённости.",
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
      id: "phelf-1",
      statement: String.raw`Напряжение между пластинами \(100\) В, расстояние \(0{,}02\) м. Найдите напряжённость поля.`,
      hints: [
        String.raw`\(E=U/d\).`,
        "Ответ 5000 В/м.",
      ],
      answer: "5000 В/м",
      check: ["5000", "5000В/м", "5000 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=5000.` },
      ],
    },
    {
      id: "phelf-2",
      statement: String.raw`Напряжение \(50\) В, расстояние \(0{,}1\) м. Найдите напряжённость.`,
      hints: [
        String.raw`\(E=50/0{,}1\).`,
        "Ответ 500 В/м.",
      ],
      answer: "500 В/м",
      check: ["500", "500В/м", "500 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=500.` },
      ],
    },
    {
      id: "phelf-3",
      statement: String.raw`Напряжённость поля \(200\) В/м, расстояние \(0{,}5\) м. Найдите напряжение.`,
      hints: [
        String.raw`\(U=Ed\).`,
        "Ответ 100 В.",
      ],
      answer: "100 В",
      check: ["100", "100В", "100 В"],
      solution: [
        { t: "formula", latex: String.raw`U=100.` },
      ],
    },
    {
      id: "phelf-4",
      statement: String.raw`Напряжение \(200\) В, расстояние \(0{,}04\) м. Найдите напряжённость.`,
      hints: [
        String.raw`\(E=200/0{,}04\).`,
        "Ответ 5000 В/м.",
      ],
      answer: "5000 В/м",
      check: ["5000", "5000В/м", "5000 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=5000.` },
      ],
    },
    {
      id: "phelf-5",
      statement: String.raw`Напряжённость \(100\) В/м, расстояние \(2\) м. Найдите напряжение.`,
      hints: [
        String.raw`\(U=100\cdot2\).`,
        "Ответ 200 В.",
      ],
      answer: "200 В",
      check: ["200", "200В", "200 В"],
      solution: [
        { t: "formula", latex: String.raw`U=200.` },
      ],
    },
    {
      id: "phelf-6",
      statement: String.raw`Заряд \(1\) мкКл находится в поле с напряжённостью \(5000\) В/м. Найдите силу.`,
      hints: [
        String.raw`\(F=qE\).`,
        "Ответ 0,005 Н.",
      ],
      answer: "0,005 Н",
      check: ["0.005", "0,005", "0.005Н", "0,005 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}005.` },
      ],
    },
    {
      id: "phelf-7",
      statement: String.raw`Заряд \(1\) мкКл перемещается между точками с напряжением \(100\) В. Найдите работу поля.`,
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
      id: "phelf-8",
      statement: String.raw`Напряжённость \(300\) В/м, расстояние \(0{,}2\) м. Найдите напряжение.`,
      hints: [
        String.raw`\(U=300\cdot0{,}2\).`,
        "Ответ 60 В.",
      ],
      answer: "60 В",
      check: ["60", "60В", "60 В"],
      solution: [
        { t: "formula", latex: String.raw`U=60.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают напряжённость и напряжение.",
    "Считают, что поле точечного заряда не зависит от расстояния.",
    "Забывают перевести сантиметры в метры.",
    "Путают потенциал и разность потенциалов.",
    "Не учитывают знак заряда.",
    "Ошибаются в единицах напряжённости.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Напряжённость", String.raw`\(E=F/q\)`],
      ["Сила", String.raw`\(F=qE\)`],
      ["Поле точечного заряда", String.raw`\(E=kq/(\varepsilon r^2)\)`],
      ["Потенциал", String.raw`\(\varphi=kq/(\varepsilon r)\)`],
      ["Напряжение", String.raw`\(U=\varphi_1-\varphi_2\)`],
      ["Однородное поле", String.raw`\(E=U/d\)`],
      ["Напряжение", String.raw`\(U=Ed\)`],
      ["Работа", String.raw`\(A=qU\)`],
    ],
  },

  cards: [
    {
      id: "phelf-card-1",
      front: "Напряжённость однородного поля?",
      back: "E = U/d.",
    },
    {
      id: "phelf-card-2",
      front: "Напряжение через E и d?",
      back: "U = Ed.",
    },
    {
      id: "phelf-card-3",
      front: "Работа поля?",
      back: "A = qU.",
    },
  ],

  related: ["phys-el-coulomb", "phys-el-capacitors", "phys-dc-ohm"],
};
