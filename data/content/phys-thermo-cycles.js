/* ============================================================
   Тема «Тепловые машины и КПД».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-cycles",

  theory: [
    { t: "h", text: "Тепловая машина" },
    {
      t: "definition",
      term: "Тепловая машина",
      text: "Устройство, которое превращает часть теплоты, полученной от нагревателя, в механическую работу.",
    },
    {
      t: "law",
      title: "Тепловая машина",
      statement: "Работа тепловой машины равна разности теплоты, полученной от нагревателя, и теплоты, отданной холодильнику.",
      formula: String.raw`A=Q_1-Q_2`,
      conditions: "Циклический процесс.",
      meaning: "Часть теплоты неизбежно передаётся холодильнику.",
    },
    {
      t: "formula",
      latex: String.raw`A=Q_1-Q_2`,
      caption: "Работа за цикл",
      variables: String.raw`\(Q_1\) — теплота нагревателя, \(Q_2\) — теплота холодильника.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(Q_1=500\), \(Q_2=400\): \(A=100\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{A}{Q_1}`,
      caption: "КПД",
      variables: String.raw`\(A\) — работа, \(Q_1\) — полученная теплота.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(A=30\), \(Q_1=100\): \(\eta=0{,}3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{Q_1-Q_2}{Q_1}`,
      caption: "КПД через теплоты",
      variables: String.raw`\(Q_1,Q_2\) — теплоты.`,
      conditions: "Тепловая машина.",
      example: String.raw`\((500-400)/500=0{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=1-\frac{Q_2}{Q_1}`,
      caption: "КПД через отношение теплот",
      variables: String.raw`\(Q_2/Q_1\) — доля потерянной теплоты.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(1-400/500=0{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{A}{Q_1}\cdot100\%`,
      caption: "КПД в процентах",
      variables: String.raw`\(\eta\) — КПД.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(0{,}3=30\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=\eta Q_1`,
      caption: "Работа через КПД",
      variables: String.raw`\(\eta\) — КПД в долях.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(0{,}4\cdot100=40\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q_1=A+Q_2`,
      caption: "Теплота нагревателя",
      variables: String.raw`\(Q_1\) — полученная теплота.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(40+60=100\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q_2=Q_1-A`,
      caption: "Теплота холодильника",
      variables: String.raw`\(Q_2\) — отданная теплота.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(100-40=60\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q_1=\frac{A}{\eta}`,
      caption: "Теплота через КПД",
      variables: String.raw`\(\eta\) — КПД в долях.`,
      conditions: "Тепловая машина.",
      example: String.raw`\(40/0{,}4=100\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta<1`,
      caption: "Реальная машина",
      variables: String.raw`\(\eta\) — КПД.`,
      conditions: "Тепловая машина.",
      example: String.raw`КПД всегда меньше 100%.`,
    },
    {
      t: "law",
      title: "КПД тепловой машины",
      statement: "КПД тепловой машины равен отношению полезной работы к теплоте, полученной от нагревателя.",
      formula: String.raw`\eta=\frac{A}{Q_1}`,
      conditions: "Циклический процесс.",
      meaning: "Часть теплоты всегда отдаётся холодильнику.",
    },
    {
      t: "derivation",
      title: "КПД тепловой машины",
      open: true,
      blocks: [
        { t: "p", text: "Работа за цикл равна A = Q₁ − Q₂." },
        { t: "formula", latex: String.raw`\eta=\frac{A}{Q_1}=\frac{Q_1-Q_2}{Q_1}=1-\frac{Q_2}{Q_1}.` },
      ],
    },
    {
      t: "theorem",
      title: "КПД тепловой машины",
      statement: String.raw`\(\eta=1-Q_2/Q_1<1\).`,
      conditions: "Тепловая машина.",
      proof: [
        { t: "p", text: "Работа равна разности полученной и отданной теплоты." },
        { t: "p", text: "Часть теплоты обязательно отдаётся холодильнику." },
      ],
    },
    {
      t: "svg",
      title: "Тепловая машина",
      caption: "Нагреватель отдаёт теплоту, часть её превращается в работу, остаток уходит холодильнику.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Тепловая машина">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="80" y="100" width="120" height="80"/>
    <rect x="360" y="100" width="120" height="80"/>
    <rect x="240" y="60" width="80" height="60"/>
    <line x1="200" y1="140" x2="240" y2="110"/>
    <line x1="320" y1="90" x2="360" y2="120"/>
    <line x1="320" y1="130" x2="360" y2="150"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="90" y="145">Q₁</text>
    <text x="265" y="95">A</text>
    <text x="375" y="145">Q₂</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Тепловая машина получает теплоту от нагревателя, часть её превращает в работу, а остаток отдаёт холодильнику. КПД равен отношению работы к полученной теплоте.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "КПД — какая часть полученного тепла превратилась в работу.",
    blocks: [
      {
        t: "p",
        text: "Получили 100 Дж, совершили работу 30 Дж — КПД 30%.",
      },
      {
        t: "p",
        text: "Остальная теплота уходит холодильнику.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тепловая машина получила \(100\) Дж теплоты и совершила работу \(30\) Дж. Найдите КПД.`,
      steps: [
        {
          text: String.raw`\(\eta=A/Q_1\).`,
          why: "Определение КПД.",
        },
        {
          text: String.raw`\(\eta=30/100=0{,}3=30\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "30%",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тепловая машина получила \(200\) Дж и совершила работу \(50\) Дж. Найдите КПД.`,
      steps: [
        {
          text: String.raw`\(\eta=50/200\).`,
          why: "Определение КПД.",
        },
        {
          text: String.raw`\(\eta=0{,}25=25\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "25%",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Машина получила \(500\) Дж теплоты и отдала холодильнику \(400\) Дж. Найдите КПД.`,
      steps: [
        {
          text: String.raw`\(\eta=(Q_1-Q_2)/Q_1\).`,
          why: "Формула КПД.",
        },
        {
          text: String.raw`\(\eta=(500-400)/500=0{,}2=20\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "20%",
    },
  ],

  problems: [
    {
      id: "phtc-1",
      statement: String.raw`Тепловая машина получила \(100\) Дж теплоты и совершила работу \(30\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(\eta=A/Q_1\).`,
        "Ответ 30%.",
      ],
      answer: "30%",
      check: ["30", "30%", "0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`\eta=30\%.` },
      ],
    },
    {
      id: "phtc-2",
      statement: String.raw`Тепловая машина получила \(200\) Дж и совершила работу \(50\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(\eta=50/200\).`,
        "Ответ 25%.",
      ],
      answer: "25%",
      check: ["25", "25%", "0.25", "0,25"],
      solution: [
        { t: "formula", latex: String.raw`\eta=25\%.` },
      ],
    },
    {
      id: "phtc-3",
      statement: String.raw`Машина получила \(500\) Дж теплоты и отдала холодильнику \(400\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(\eta=(Q_1-Q_2)/Q_1\).`,
        "Ответ 20%.",
      ],
      answer: "20%",
      check: ["20", "20%", "0.2", "0,2"],
      solution: [
        { t: "formula", latex: String.raw`\eta=20\%.` },
      ],
    },
    {
      id: "phtc-4",
      statement: String.raw`КПД машины \(40\%\), получено \(100\) Дж теплоты. Найдите работу.`,
      hints: [
        String.raw`\(A=\eta Q_1\).`,
        "Ответ 40 Дж.",
      ],
      answer: "40 Дж",
      check: ["40", "40Дж", "40 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=40.` },
      ],
    },
    {
      id: "phtc-5",
      statement: String.raw`Машина получила \(300\) Дж и совершила работу \(90\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(\eta=90/300\).`,
        "Ответ 30%.",
      ],
      answer: "30%",
      check: ["30", "30%", "0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`\eta=30\%.` },
      ],
    },
    {
      id: "phtc-6",
      statement: String.raw`Машина получила \(1000\) Дж теплоты и совершила работу \(300\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(\eta=300/1000\).`,
        "Ответ 30%.",
      ],
      answer: "30%",
      check: ["30", "30%", "0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`\eta=30\%.` },
      ],
    },
    {
      id: "phtc-7",
      statement: String.raw`Машина получила \(500\) Дж теплоты и совершила работу \(200\) Дж. Найдите теплоту, отданную холодильнику.`,
      hints: [
        String.raw`\(Q_2=Q_1-A\).`,
        "Ответ 300 Дж.",
      ],
      answer: "300 Дж",
      check: ["300", "300Дж", "300 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q_2=300.` },
      ],
    },
    {
      id: "phtc-8",
      statement: String.raw`КПД машины \(30\%\), работа \(30\) Дж. Найдите полученную теплоту.`,
      hints: [
        String.raw`\(Q_1=A/\eta\).`,
        "Ответ 100 Дж.",
      ],
      answer: "100 Дж",
      check: ["100", "100Дж", "100 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q_1=100.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что КПД может быть равен 100%.",
    "Путают теплоту нагревателя и холодильника.",
    "Забывают, что работа меньше полученной теплоты.",
    "Не переводят проценты в долю.",
    "Ошибаются в формуле КПД.",
    "Не учитывают, что часть теплоты уходит холодильнику.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Работа за цикл", String.raw`\(A=Q_1-Q_2\)`],
      ["КПД", String.raw`\(\eta=A/Q_1\)`],
      ["Через теплоты", String.raw`\(\eta=(Q_1-Q_2)/Q_1\)`],
      ["Через отношение", String.raw`\(\eta=1-Q_2/Q_1\)`],
      ["В процентах", String.raw`\(\eta=100\%\cdot A/Q_1\)`],
      ["Работа", String.raw`\(A=\eta Q_1\)`],
      ["Теплота нагревателя", String.raw`\(Q_1=A+Q_2\)`],
      ["Теплота холодильника", String.raw`\(Q_2=Q_1-A\)`],
    ],
  },

  cards: [
    {
      id: "phtc-card-1",
      front: "КПД тепловой машины?",
      back: "η = A/Q₁.",
    },
    {
      id: "phtc-card-2",
      front: "КПД через Q₁ и Q₂?",
      back: "η = (Q₁ − Q₂)/Q₁.",
    },
    {
      id: "phtc-card-3",
      front: "Работа за цикл?",
      back: "A = Q₁ − Q₂.",
    },
  ],

  related: ["phys-thermo-first-law", "phys-thermo-heat", "phys-dc-power"],
};
