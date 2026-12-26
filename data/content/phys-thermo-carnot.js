/* ============================================================
   Тема «Цикл Карно».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-carnot",

  theory: [
    { t: "h", text: "Цикл Карно" },
    {
      t: "definition",
      term: "Цикл Карно",
      text: "Обратимый круговой процесс, состоящий из двух изотерм и двух адиабат.",
    },
    {
      t: "law",
      title: "Цикл Карно",
      statement: "КПД цикла Карно зависит только от температур нагревателя и холодильника и является максимально возможным для данных температур.",
      formula: String.raw`\eta=1-\frac{T_2}{T_1}`,
      conditions: "Обратимый цикл Карно.",
      meaning: "КПД растёт с увеличением температуры нагревателя и уменьшением температуры холодильника.",
    },
    {
      t: "formula",
      latex: String.raw`\eta=1-\frac{T_2}{T_1}`,
      caption: "КПД цикла Карно",
      variables: String.raw`\(T_1\) — температура нагревателя, \(T_2\) — холодильника.`,
      conditions: "Цикл Карно.",
      example: String.raw`\(T_1=600\), \(T_2=300\): \(\eta=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{T_1-T_2}{T_1}`,
      caption: "КПД через разность температур",
      variables: String.raw`\(T_1,T_2\) — температуры.`,
      conditions: "Цикл Карно.",
      example: String.raw`\((600-300)/600=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=Q_1-Q_2`,
      caption: "Работа за цикл",
      variables: String.raw`\(Q_1\) — теплота нагревателя, \(Q_2\) — холодильника.`,
      conditions: "Цикл Карно.",
      example: String.raw`\(Q_1=1000\), \(Q_2=500\): \(A=500\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{Q_1}{T_1}=\frac{Q_2}{T_2}`,
      caption: "Отношение теплот и температур",
      variables: String.raw`\(Q_1,Q_2\) — теплоты.`,
      conditions: "Обратимый цикл Карно.",
      example: String.raw`\(Q_2=Q_1T_2/T_1\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q_2=Q_1\frac{T_2}{T_1}`,
      caption: "Теплота холодильника",
      variables: String.raw`\(Q_2\) — отданная теплота.`,
      conditions: "Цикл Карно.",
      example: String.raw`\(Q_1=1000\), \(T_2/T_1=0{,}5\): \(Q_2=500\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=\eta Q_1`,
      caption: "Работа через КПД",
      variables: String.raw`\(\eta\) — КПД.`,
      conditions: "Цикл Карно.",
      example: String.raw`\(0{,}4\cdot1000=400\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q_1=\frac{A}{\eta}`,
      caption: "Теплота нагревателя",
      variables: String.raw`\(A\) — работа.`,
      conditions: "Цикл Карно.",
      example: String.raw`\(400/0{,}4=1000\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`T_1=\frac{T_2}{1-\eta}`,
      caption: "Температура нагревателя",
      variables: String.raw`\(\eta\) — КПД.`,
      conditions: "Цикл Карно.",
      example: String.raw`\(\eta=0{,}5\), \(T_2=300\): \(T_1=600\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta<1`,
      caption: "Максимальный КПД",
      variables: String.raw`\(\eta\) — КПД.`,
      conditions: "Цикл Карно.",
      example: String.raw`КПД меньше 100%.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Q_1\frac{T_1-T_2}{T_1}`,
      caption: "Работа через температуры",
      variables: String.raw`\(Q_1\) — теплота нагревателя.`,
      conditions: "Цикл Карно.",
      example: String.raw`Работа за цикл.`,
    },
    {
      t: "law",
      title: "Максимальный КПД",
      statement: "Ни одна тепловая машина с теми же температурами нагревателя и холодильника не может иметь КПД больше, чем цикл Карно.",
      formula: String.raw`\eta_{\max}=1-\frac{T_2}{T_1}`,
      conditions: "Обратимый процесс.",
      meaning: "КПД ограничен температурами.",
    },
    {
      t: "derivation",
      title: "Формула Карно",
      open: true,
      blocks: [
        { t: "p", text: "Для обратимого цикла Карно Q₁/T₁ = Q₂/T₂." },
        { t: "p", text: "КПД равен η = 1 − Q₂/Q₁." },
        { t: "formula", latex: String.raw`\eta=1-\frac{T_2}{T_1}.` },
      ],
    },
    {
      t: "theorem",
      title: "Теорема Карно",
      statement: String.raw`\(\eta=1-T_2/T_1\).`,
      conditions: "Обратимый цикл Карно.",
      proof: [
        { t: "p", text: "Отношение теплот равно отношению температур." },
        { t: "p", text: "Подстановка в формулу КПД даёт результат." },
      ],
    },
    {
      t: "svg",
      title: "Цикл Карно",
      caption: "Две изотермы и две адиабаты образуют цикл Карно.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Цикл Карно">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="230" x2="500" y2="230"/>
    <line x1="80" y1="230" x2="80" y2="50"/>
    <path d="M 130 170 Q 230 100 320 90"/>
    <path d="M 320 90 Q 350 140 330 170"/>
    <path d="M 330 170 Q 230 220 130 190"/>
    <path d="M 130 190 Q 110 180 130 170"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="235">V</text>
    <text x="50" y="50">p</text>
    <text x="220" y="80">T₁</text>
    <text x="240" y="215">T₂</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Цикл Карно задаёт максимальный КПД тепловой машины при заданных температурах нагревателя и холодильника. Формула Карно связывает КПД только с этими температурами.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Цикл Карно — самый эффективный цикл. Его КПД зависит только от температур нагревателя и холодильника.",
    blocks: [
      {
        t: "p",
        text: "При 600 К и 300 К КПД равен 50%.",
      },
      {
        t: "p",
        text: "Формула: η = 1 − T₂/T₁.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Температура нагревателя \(600\) К, холодильника \(300\) К. Найдите КПД цикла Карно.`,
      steps: [
        {
          text: String.raw`\(\eta=1-T_2/T_1\).`,
          why: "Формула Карно.",
        },
        {
          text: String.raw`\(\eta=1-300/600=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
    {
      title: "Средний пример",
      statement: String.raw`Температура нагревателя \(800\) К, холодильника \(400\) К. Найдите КПД цикла Карно.`,
      steps: [
        {
          text: String.raw`\(\eta=1-400/800\).`,
          why: "Формула Карно.",
        },
        {
          text: String.raw`\(\eta=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Работа за цикл \(5000\) Дж, теплота нагревателя \(10000\) Дж. Найдите КПД.`,
      steps: [
        {
          text: String.raw`\(\eta=A/Q_1\).`,
          why: "Определение КПД.",
        },
        {
          text: String.raw`\(\eta=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
  ],

  problems: [
    {
      id: "phtcar-1",
      statement: String.raw`Температура нагревателя \(600\) К, холодильника \(300\) К. Найдите КПД цикла Карно.`,
      hints: [
        String.raw`\(\eta=1-T_2/T_1\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5", "50", "50%"],
      solution: [
        { t: "formula", latex: String.raw`\eta=0{,}5.` },
      ],
    },
    {
      id: "phtcar-2",
      statement: String.raw`Температура нагревателя \(800\) К, холодильника \(400\) К. Найдите КПД цикла Карно.`,
      hints: [
        String.raw`\(\eta=1-400/800\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5", "50", "50%"],
      solution: [
        { t: "formula", latex: String.raw`\eta=0{,}5.` },
      ],
    },
    {
      id: "phtcar-3",
      statement: String.raw`Температура нагревателя \(600\) К, холодильника \(200\) К. Найдите КПД цикла Карно.`,
      hints: [
        String.raw`\(\eta=1-200/600\).`,
        "Ответ ≈0,667.",
      ],
      answer: "≈0,667",
      check: ["0.667", "0,667", "66.7", "66,7"],
      solution: [
        { t: "formula", latex: String.raw`\eta\approx0{,}667.` },
      ],
    },
    {
      id: "phtcar-4",
      statement: String.raw`Температура нагревателя \(500\) К, холодильника \(250\) К. Найдите КПД цикла Карно.`,
      hints: [
        String.raw`\(\eta=1-250/500\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5", "50", "50%"],
      solution: [
        { t: "formula", latex: String.raw`\eta=0{,}5.` },
      ],
    },
    {
      id: "phtcar-5",
      statement: String.raw`Теплота нагревателя \(1000\) Дж, температуры \(T_1=600\) К и \(T_2=300\) К. Найдите теплоту холодильника.`,
      hints: [
        String.raw`\(Q_2=Q_1T_2/T_1\).`,
        "Ответ 500 Дж.",
      ],
      answer: "500 Дж",
      check: ["500", "500Дж", "500 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q_2=500.` },
      ],
    },
    {
      id: "phtcar-6",
      statement: String.raw`КПД цикла \(40\%\), теплота нагревателя \(1000\) Дж. Найдите работу.`,
      hints: [
        String.raw`\(A=\eta Q_1\).`,
        "Ответ 400 Дж.",
      ],
      answer: "400 Дж",
      check: ["400", "400Дж", "400 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=400.` },
      ],
    },
    {
      id: "phtcar-7",
      statement: String.raw`КПД цикла \(50\%\), температура холодильника \(300\) К. Найдите температуру нагревателя.`,
      hints: [
        String.raw`\(T_1=T_2/(1-\eta)\).`,
        "Ответ 600 К.",
      ],
      answer: "600 К",
      check: ["600", "600К", "600 К"],
      solution: [
        { t: "formula", latex: String.raw`T_1=600.` },
      ],
    },
    {
      id: "phtcar-8",
      statement: String.raw`Температура нагревателя \(700\) К, холодильника \(350\) К. Найдите КПД цикла Карно.`,
      hints: [
        String.raw`\(\eta=1-350/700\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5", "50", "50%"],
      solution: [
        { t: "formula", latex: String.raw`\eta=0{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают перевести температуру в кельвины.",
    "Путают температуры нагревателя и холодильника.",
    "Считают, что КПД цикла Карно может быть 100%.",
    "Путают Q1 и Q2.",
    "Неверно применяют формулу Карно.",
    "Считают, что КПД зависит от рабочего тела.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["КПД Карно", String.raw`\(\eta=1-T_2/T_1\)`],
      ["Через разность", String.raw`\(\eta=(T_1-T_2)/T_1\)`],
      ["Работа", String.raw`\(A=Q_1-Q_2\)`],
      ["Отношение", String.raw`\(Q_1/T_1=Q_2/T_2\)`],
      ["Теплота холодильника", String.raw`\(Q_2=Q_1T_2/T_1\)`],
      ["Работа через КПД", String.raw`\(A=\eta Q_1\)`],
      ["Теплота нагревателя", String.raw`\(Q_1=A/\eta\)`],
      ["Температура нагревателя", String.raw`\(T_1=T_2/(1-\eta)\)`],
    ],
  },

  cards: [
    {
      id: "phtcar-card-1",
      front: "КПД цикла Карно?",
      back: "η = 1 − T₂/T₁.",
    },
    {
      id: "phtcar-card-2",
      front: "От чего зависит КПД Карно?",
      back: "Только от температур нагревателя и холодильника.",
    },
    {
      id: "phtcar-card-3",
      front: "Связь теплот и температур?",
      back: "Q₁/T₁ = Q₂/T₂.",
    },
  ],

  related: ["phys-thermo-cycles", "phys-thermo-second-law", "phys-thermo-first-law"],
};
