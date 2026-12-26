/* ============================================================
   Тема «Вес тела. Невесомость. Перегрузки».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-weight",

  theory: [
    { t: "h", text: "Вес тела" },
    {
      t: "definition",
      term: "Вес тела",
      text: "Сила, с которой тело действует на опору или подвес вследствие притяжения к планете.",
    },
    {
      t: "law",
      title: "Вес при равномерном движении",
      statement: "Если тело покоится или движется равномерно и прямолинейно, его вес равен силе тяжести.",
      formula: String.raw`P=mg`,
      conditions: "Горизонтальная опора или вертикальный подвес, нет ускорения.",
      meaning: "Вес — сила на опору, а не сила тяжести, действующая на тело.",
    },
    {
      t: "formula",
      latex: String.raw`P=mg`,
      caption: "Вес в покое",
      variables: String.raw`\(m\) — масса, \(g\approx10\ \mathrm{m/s^2}\).`,
      conditions: "Нет ускорения.",
      example: String.raw`\(m=50\) кг: \(P=500\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`N=P`,
      caption: "Реакция опоры",
      variables: String.raw`\(N\) — сила реакции опоры.`,
      conditions: "Тело покоится на горизонтальной опоре.",
      example: String.raw`Опора действует на тело с силой 500 Н.`,
    },
    { t: "h", text: "Движение в лифте" },
    {
      t: "formula",
      latex: String.raw`P=m(g+a)`,
      caption: "Ускорение вверх",
      variables: String.raw`\(a\) — ускорение лифта.`,
      conditions: "Лифт ускоряется вверх.",
      example: String.raw`\(m=50\), \(a=2\): \(P=600\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`P=m(g-a)`,
      caption: "Ускорение вниз",
      variables: String.raw`\(a\) — ускорение лифта.`,
      conditions: "Лифт ускоряется вниз.",
      example: String.raw`\(m=50\), \(a=2\): \(P=400\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac Pm-g`,
      caption: "Ускорение через вес",
      variables: String.raw`\(P\) — вес тела.`,
      conditions: "Ускорение направлено вверх.",
      example: String.raw`По весу можно найти ускорение.`,
    },
    { t: "h", text: "Невесомость" },
    {
      t: "law",
      title: "Невесомость",
      statement: "В состоянии свободного падения тело не действует на опору: его вес равен нулю.",
      formula: String.raw`P=0`,
      conditions: "Свободное падение, орбитальный полёт.",
      meaning: "Тело и опора падают с одинаковым ускорением g.",
    },
    {
      t: "formula",
      latex: String.raw`P=0`,
      caption: "Невесомость",
      variables: String.raw`\(P\) — вес тела.`,
      conditions: "Свободное падение.",
      example: String.raw`Космонавт на орбите не давит на опору.`,
    },
    {
      t: "formula",
      latex: String.raw`a=g`,
      caption: "Условие невесомости",
      variables: String.raw`\(g\) — ускорение свободного падения.`,
      conditions: "Свободное падение.",
      example: String.raw`Лифт свободно падает: \(P=0\).`,
    },
    { t: "h", text: "Перегрузки" },
    {
      t: "definition",
      term: "Перегрузка",
      text: "Состояние, при котором вес тела превышает силу тяжести.",
    },
    {
      t: "formula",
      latex: String.raw`n=\frac{P}{mg}`,
      caption: "Коэффициент перегрузки",
      variables: String.raw`\(n\) — перегрузка в долях g.`,
      conditions: String.raw`\(g\ne0\).`,
      example: String.raw`\(P=600\) Н, \(mg=500\) Н: \(n=1{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`n=1+\frac ag`,
      caption: "Перегрузка при ускорении вверх",
      variables: String.raw`\(a\) — ускорение.`,
      conditions: "Ускорение направлено вверх.",
      example: String.raw`\(a=2\), \(g=10\): \(n=1{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`n=1-\frac ag`,
      caption: "Вес при ускорении вниз",
      variables: String.raw`\(a\) — ускорение.`,
      conditions: "Ускорение направлено вниз.",
      example: String.raw`\(a=2\), \(g=10\): \(n=0{,}8\).`,
    },
    { t: "h", text: "Вывод формул для лифта" },
    {
      t: "derivation",
      title: "Вес при ускорении вверх",
      open: true,
      blocks: [
        { t: "p", text: "На тело в лифте действуют сила тяжести mg вниз и реакция опоры N вверх." },
        { t: "p", text: "При ускорении a вверх по второму закону:" },
        { t: "formula", latex: String.raw`N-mg=ma.` },
        { t: "formula", latex: String.raw`N=m(g+a).` },
        { t: "p", text: "Вес равен реакции опоры по модулю: P = m(g + a)." },
      ],
    },
    {
      t: "theorem",
      title: "Вес в лифте",
      statement: String.raw`При ускорении лифта вверх \(P=m(g+a)\), при ускорении вниз \(P=m(g-a)\).`,
      conditions: "Тело находится в лифте.",
      proof: [
        { t: "p", text: "Записывают второй закон Ньютона в проекциях на вертикальную ось." },
        { t: "p", text: "Находят реакцию опоры, равную весу по модулю." },
      ],
    },
    {
      t: "svg",
      title: "Вес тела в лифте",
      caption: "При ускорении вверх вес больше силы тяжести, при ускорении вниз — меньше.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Вес тела в лифте">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="180" y="50" width="200" height="220"/>
    <rect x="250" y="140" width="60" height="70"/>
    <line x1="280" y1="140" x2="280" y2="80"/>
    <line x1="280" y1="210" x2="280" y2="270"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="80">N</text>
    <text x="290" y="285">mg</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Вес тела зависит от ускорения опоры. При ускорении вверх возникает перегрузка, при ускорении вниз вес уменьшается, а в свободном падении становится равным нулю.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Вес — это сила, с которой тело давит на опору. В лифте она может быть больше или меньше обычной.",
    blocks: [
      {
        t: "p",
        text: "В покое тело массой 50 кг весит 500 Н.",
      },
      {
        t: "p",
        text: "Если лифт ускоряется вверх с a = 2 м/с², вес становится 50 · 12 = 600 Н.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело массой \(50\) кг покоится. Найдите его вес (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(P=mg\).`,
          why: "Вес в покое.",
        },
        {
          text: String.raw`\(P=50\cdot10=500\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "500 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело массой \(50\) кг находится в лифте, ускоряющемся вверх с \(2\ \mathrm{m/s^2}\). Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(P=m(g+a)\).`,
          why: "Формула для ускорения вверх.",
        },
        {
          text: String.raw`\(P=50(10+2)=600\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "600 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тело массой \(50\) кг находится в лифте, ускоряющемся вниз с \(2\ \mathrm{m/s^2}\). Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(P=m(g-a)\).`,
          why: "Формула для ускорения вниз.",
        },
        {
          text: String.raw`\(P=50(10-2)=400\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "400 Н",
    },
  ],

  problems: [
    {
      id: "phdw-1",
      statement: String.raw`Тело массой \(60\) кг покоится. Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(P=mg\).`,
        "Ответ 600 Н.",
      ],
      answer: "600 Н",
      check: ["600", "600Н", "600 Н"],
      solution: [
        { t: "formula", latex: String.raw`P=60\cdot10=600.` },
      ],
    },
    {
      id: "phdw-2",
      statement: String.raw`Тело массой \(50\) кг находится в лифте, ускоряющемся вверх с \(2\ \mathrm{m/s^2}\). Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(P=m(g+a)\).`,
        "Ответ 600 Н.",
      ],
      answer: "600 Н",
      check: ["600", "600Н", "600 Н"],
      solution: [
        { t: "formula", latex: String.raw`P=50(10+2)=600.` },
      ],
    },
    {
      id: "phdw-3",
      statement: String.raw`Тело массой \(50\) кг находится в лифте, ускоряющемся вниз с \(2\ \mathrm{m/s^2}\). Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(P=m(g-a)\).`,
        "Ответ 400 Н.",
      ],
      answer: "400 Н",
      check: ["400", "400Н", "400 Н"],
      solution: [
        { t: "formula", latex: String.raw`P=50(10-2)=400.` },
      ],
    },
    {
      id: "phdw-4",
      statement: String.raw`Тело массой \(70\) кг находится в лифте, ускоряющемся вверх с \(3\ \mathrm{m/s^2}\). Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(P=m(g+a)\).`,
        "Ответ 910 Н.",
      ],
      answer: "910 Н",
      check: ["910", "910Н", "910 Н"],
      solution: [
        { t: "formula", latex: String.raw`P=70(10+3)=910.` },
      ],
    },
    {
      id: "phdw-5",
      statement: String.raw`Тело массой \(70\) кг находится в лифте, ускоряющемся вниз с \(3\ \mathrm{m/s^2}\). Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(P=m(g-a)\).`,
        "Ответ 490 Н.",
      ],
      answer: "490 Н",
      check: ["490", "490Н", "490 Н"],
      solution: [
        { t: "formula", latex: String.raw`P=70(10-3)=490.` },
      ],
    },
    {
      id: "phdw-6",
      statement: String.raw`Найдите коэффициент перегрузки при ускорении вверх \(2\ \mathrm{m/s^2}\), если \(g=10\ \mathrm{m/s^2}\).`,
      hints: [
        String.raw`\(n=1+a/g\).`,
        String.raw`\(1+0{,}2=1{,}2\).`,
      ],
      answer: "1,2",
      check: ["1.2", "1,2", "1.20", "1,20"],
      solution: [
        { t: "formula", latex: String.raw`n=1{,}2.` },
      ],
    },
    {
      id: "phdw-7",
      statement: "Чему равен вес тела в состоянии свободного падения?",
      hints: [
        "Невесомость.",
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0", "ноль"],
      solution: [
        { t: "p", text: "Вес равен нулю." },
      ],
    },
    {
      id: "phdw-8",
      statement: String.raw`Тело массой \(60\) кг находится в лифте, ускоряющемся вверх с \(1{,}5\ \mathrm{m/s^2}\). Найдите вес (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(P=m(g+a)\).`,
        String.raw`\(60\cdot11{,}5=690\).`,
      ],
      answer: "690 Н",
      check: ["690", "690Н", "690 Н"],
      solution: [
        { t: "formula", latex: String.raw`P=690.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что вес и сила тяжести — всегда одно и то же.",
    "Путают направление ускорения лифта.",
    "Считают, что в невесомости сила тяжести исчезает.",
    "Забывают, что вес — сила на опору, а не на тело.",
    "Неверно вычисляют коэффициент перегрузки.",
    "Считают, что при свободном падении масса тела равна нулю.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Ситуация", "Формула"],
    rows: [
      ["В покое", String.raw`\(P=mg\)`],
      ["Ускорение вверх", String.raw`\(P=m(g+a)\)`],
      ["Ускорение вниз", String.raw`\(P=m(g-a)\)`],
      ["Свободное падение", String.raw`\(P=0\)`],
      ["Перегрузка", String.raw`\(n=P/(mg)\)`],
      ["Ускорение вверх", String.raw`\(n=1+a/g\)`],
      ["Ускорение вниз", String.raw`\(n=1-a/g\)`],
      ["Реакция опоры", String.raw`\(N=P\)`],
    ],
  },

  cards: [
    {
      id: "phdw-card-1",
      front: "Вес в покое?",
      back: "P = mg.",
    },
    {
      id: "phdw-card-2",
      front: "Вес при ускорении лифта вверх?",
      back: "P = m(g + a).",
    },
    {
      id: "phdw-card-3",
      front: "Когда возникает невесомость?",
      back: "При свободном падении, когда P = 0.",
    },
  ],

  related: ["phys-dyn-satellites", "phys-dyn-newton", "phys-dyn-forces"],
};
