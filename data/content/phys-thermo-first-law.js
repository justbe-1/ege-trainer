/* ============================================================
   Тема «Первый закон термодинамики».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-first-law",

  theory: [
    { t: "h", text: "Первый закон термодинамики" },
    {
      t: "law",
      title: "Первый закон термодинамики",
      statement: "Количество теплоты, переданное системе, идёт на изменение её внутренней энергии и на совершение системой работы.",
      formula: String.raw`Q=\Delta U+A`,
      conditions: "Замкнутая термодинамическая система.",
      meaning: "Энергия не возникает из ничего; она переходит из одной формы в другую.",
    },
    {
      t: "formula",
      latex: String.raw`Q=\Delta U+A`,
      caption: "Первый закон",
      variables: String.raw`\(Q\) — теплота, \(\Delta U\) — изменение внутренней энергии, \(A\) — работа газа.`,
      conditions: "Термодинамическая система.",
      example: String.raw`\(Q=100\), \(A=60\): \(\Delta U=40\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta U=Q-A`,
      caption: "Изменение внутренней энергии",
      variables: String.raw`\(Q\) — теплота, \(A\) — работа газа.`,
      conditions: "Первый закон.",
      example: String.raw`\(100-60=40\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Q-\Delta U`,
      caption: "Работа газа",
      variables: String.raw`\(Q\) — теплота, \(\Delta U\) — изменение энергии.`,
      conditions: "Первый закон.",
      example: String.raw`\(150-90=60\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=A`,
      caption: "Изотермический процесс",
      variables: String.raw`\(A\) — работа газа.`,
      conditions: String.raw`\(T=\mathrm{const}\), \(\Delta U=0\).`,
      example: String.raw`Вся теплота идёт на работу.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=\Delta U`,
      caption: "Изохорный процесс",
      variables: String.raw`\(\Delta U\) — изменение энергии.`,
      conditions: String.raw`\(V=\mathrm{const}\), \(A=0\).`,
      example: String.raw`Вся теплота идёт на изменение энергии.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=\Delta U+A`,
      caption: "Изобарный процесс",
      variables: String.raw`\(A=p\Delta V\).`,
      conditions: String.raw`\(p=\mathrm{const}\).`,
      example: String.raw`Теплота идёт и на энергию, и на работу.`,
    },
    {
      t: "formula",
      latex: String.raw`A=-\Delta U`,
      caption: "Адиабатный процесс",
      variables: String.raw`\(A\) — работа газа.`,
      conditions: "Q = 0.",
      example: String.raw`Газ совершает работу за счёт внутренней энергии.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta U=\frac32\nu R\Delta T`,
      caption: "Изменение внутренней энергии",
      variables: String.raw`\(\nu\) — количество вещества, \(\Delta T\) — изменение температуры.`,
      conditions: "Одноатомный идеальный газ.",
      example: String.raw`\(\nu=1\), \(\Delta T=100\): \(\Delta U\approx1247\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=p\Delta V`,
      caption: "Работа газа",
      variables: String.raw`\(p\) — давление, \(\Delta V\) — изменение объёма.`,
      conditions: "Изобарный процесс.",
      example: String.raw`\(p=10^5\), \(\Delta V=0{,}002\): \(A=200\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=0`,
      caption: "Адиабатный процесс",
      variables: String.raw`\(Q\) — теплота.`,
      conditions: "Теплообмен отсутствует.",
      example: String.raw`Быстрое сжатие или расширение.`,
    },
    {
      t: "law",
      title: "Адиабатный процесс",
      statement: "В адиабатном процессе теплообмен отсутствует, поэтому работа газа совершается за счёт изменения внутренней энергии.",
      formula: String.raw`Q=0`,
      conditions: "Адиабатная изоляция.",
      meaning: "При расширении газ охлаждается, при сжатии нагревается.",
    },
    {
      t: "derivation",
      title: "Изменение внутренней энергии",
      open: true,
      blocks: [
        { t: "p", text: "По первому закону: Q = ΔU + A." },
        { t: "formula", latex: String.raw`\Delta U=Q-A.` },
        { t: "p", text: "Если газ совершает работу, его внутренняя энергия меньше переданной теплоты." },
      ],
    },
    {
      t: "theorem",
      title: "Первый закон термодинамики",
      statement: String.raw`\(Q=\Delta U+A\).`,
      conditions: "Замкнутая система.",
      proof: [
        { t: "p", text: "Теплота и работа — две формы передачи энергии." },
        { t: "p", text: "Изменение внутренней энергии равно сумме полученной теплоты и работы внешних сил." },
      ],
    },
    {
      t: "svg",
      title: "Энергия в первом законе",
      caption: "Теплота расходуется на изменение внутренней энергии и работу газа.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Энергия в первом законе">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="70" y="110" width="100" height="60"/>
    <rect x="260" y="60" width="120" height="60"/>
    <rect x="260" y="170" width="120" height="60"/>
    <line x1="170" y1="140" x2="260" y2="90"/>
    <line x1="170" y1="140" x2="260" y2="200"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="90" y="145">Q</text>
    <text x="290" y="95">ΔU</text>
    <text x="290" y="205">A</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Первый закон термодинамики связывает теплоту, изменение внутренней энергии и работу. Для изопроцессов он принимает простые формы, а в адиабатном процессе Q = 0.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Тепло тратится на разогрев газа и на работу.",
    blocks: [
      {
        t: "p",
        text: "Передали 100 Дж, газ совершил работу 60 Дж — внутренняя энергия выросла на 40 Дж.",
      },
      {
        t: "p",
        text: "В адиабатном процессе теплообмена нет: Q = 0.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Газу передали \(100\) Дж теплоты, газ совершил работу \(60\) Дж. Найдите изменение внутренней энергии.`,
      steps: [
        {
          text: String.raw`\(\Delta U=Q-A\).`,
          why: "Первый закон.",
        },
        {
          text: String.raw`\(\Delta U=100-60=40\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "40 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Газу передали \(200\) Дж теплоты, газ совершил работу \(150\) Дж. Найдите изменение внутренней энергии.`,
      steps: [
        {
          text: String.raw`\(\Delta U=200-150\).`,
          why: "Первый закон.",
        },
        {
          text: String.raw`\(\Delta U=50\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "50 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`В изохорном процессе газу передали \(100\) Дж теплоты. Найдите изменение внутренней энергии.`,
      steps: [
        {
          text: String.raw`\(V=\mathrm{const}\), \(A=0\).`,
          why: "Изохорный процесс.",
        },
        {
          text: String.raw`\(Q=\Delta U=100\) Дж.`,
          why: "Первый закон.",
        },
      ],
      answer: "100 Дж",
    },
  ],

  problems: [
    {
      id: "phtf-1",
      statement: String.raw`Газу передали \(100\) Дж теплоты, газ совершил работу \(60\) Дж. Найдите изменение внутренней энергии.`,
      hints: [
        String.raw`\(\Delta U=Q-A\).`,
        "Ответ 40 Дж.",
      ],
      answer: "40 Дж",
      check: ["40", "40Дж", "40 Дж"],
      solution: [
        { t: "formula", latex: String.raw`\Delta U=40.` },
      ],
    },
    {
      id: "phtf-2",
      statement: String.raw`Газу передали \(200\) Дж теплоты, газ совершил работу \(150\) Дж. Найдите изменение внутренней энергии.`,
      hints: [
        String.raw`\(\Delta U=200-150\).`,
        "Ответ 50 Дж.",
      ],
      answer: "50 Дж",
      check: ["50", "50Дж", "50 Дж"],
      solution: [
        { t: "formula", latex: String.raw`\Delta U=50.` },
      ],
    },
    {
      id: "phtf-3",
      statement: String.raw`Внутренняя энергия газа выросла на \(30\) Дж, газ совершил работу \(70\) Дж. Сколько теплоты передали газу?`,
      hints: [
        String.raw`\(Q=\Delta U+A\).`,
        "Ответ 100 Дж.",
      ],
      answer: "100 Дж",
      check: ["100", "100Дж", "100 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=100.` },
      ],
    },
    {
      id: "phtf-4",
      statement: String.raw`Газу передали \(150\) Дж теплоты, внутренняя энергия выросла на \(90\) Дж. Найдите работу газа.`,
      hints: [
        String.raw`\(A=Q-\Delta U\).`,
        "Ответ 60 Дж.",
      ],
      answer: "60 Дж",
      check: ["60", "60Дж", "60 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=60.` },
      ],
    },
    {
      id: "phtf-5",
      statement: String.raw`Внутренняя энергия выросла на \(100\) Дж, газ совершил работу \(100\) Дж. Найдите переданную теплоту.`,
      hints: [
        String.raw`\(Q=\Delta U+A\).`,
        "Ответ 200 Дж.",
      ],
      answer: "200 Дж",
      check: ["200", "200Дж", "200 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=200.` },
      ],
    },
    {
      id: "phtf-6",
      statement: String.raw`В изотермическом процессе газу передали \(100\) Дж теплоты. Найдите работу газа.`,
      hints: [
        String.raw`\(\Delta U=0\).`,
        "Ответ 100 Дж.",
      ],
      answer: "100 Дж",
      check: ["100", "100Дж", "100 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=100.` },
      ],
    },
    {
      id: "phtf-7",
      statement: String.raw`В адиабатном процессе газ совершил работу \(50\) Дж. Найдите изменение внутренней энергии.`,
      hints: [
        String.raw`\(Q=0\).`,
        "Ответ −50 Дж.",
      ],
      answer: "−50 Дж",
      check: ["-50", "−50", "-50Дж", "−50 Дж"],
      solution: [
        { t: "formula", latex: String.raw`\Delta U=-50.` },
      ],
    },
    {
      id: "phtf-8",
      statement: String.raw`Газу передали \(300\) Дж теплоты, внутренняя энергия выросла на \(100\) Дж. Найдите работу газа.`,
      hints: [
        String.raw`\(A=Q-\Delta U\).`,
        "Ответ 200 Дж.",
      ],
      answer: "200 Дж",
      check: ["200", "200Дж", "200 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=200.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают знаки работы газа и работы внешних сил.",
    "Забывают, что при изохорном процессе работа равна нулю.",
    "Считают, что теплота всегда увеличивает внутреннюю энергию.",
    "Не учитывают, что в адиабатном процессе Q = 0.",
    "Путают ΔU и Q.",
    "Ошибаются в применении первого закона к изопроцессам.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Процесс", "Формула"],
    rows: [
      ["Первый закон", String.raw`\(Q=\Delta U+A\)`],
      ["Изменение энергии", String.raw`\(\Delta U=Q-A\)`],
      ["Работа", String.raw`\(A=Q-\Delta U\)`],
      ["Изотермический", String.raw`\(Q=A\)`],
      ["Изохорный", String.raw`\(Q=\Delta U\)`],
      ["Изобарный", String.raw`\(Q=\Delta U+A\)`],
      ["Адиабатный", String.raw`\(A=-\Delta U\)`],
      ["Внутренняя энергия", String.raw`\(\Delta U=\frac32\nu R\Delta T\)`],
    ],
  },

  cards: [
    {
      id: "phtf-card-1",
      front: "Первый закон термодинамики?",
      back: "Q = ΔU + A.",
    },
    {
      id: "phtf-card-2",
      front: "ΔU через Q и A?",
      back: "ΔU = Q − A.",
    },
    {
      id: "phtf-card-3",
      front: "Адиабатный процесс?",
      back: "Q = 0, A = −ΔU.",
    },
  ],

  related: ["phys-thermo-heat", "phys-thermo-cycles", "phys-mol-ideal-gas"],
};
