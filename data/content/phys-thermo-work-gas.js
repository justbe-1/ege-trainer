/* ============================================================
   Тема «Работа газа».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-work-gas",

  theory: [
    { t: "h", text: "Работа газа" },
    {
      t: "definition",
      term: "Работа газа",
      text: "Работа, совершаемая газом при изменении его объёма.",
    },
    {
      t: "law",
      title: "Работа газа при постоянном давлении",
      statement: "Работа газа равна произведению давления на изменение объёма.",
      formula: String.raw`A=p\Delta V`,
      conditions: "Изобарный процесс.",
      meaning: "Газ совершает работу при расширении.",
    },
    {
      t: "formula",
      latex: String.raw`A=p\Delta V`,
      caption: "Работа газа",
      variables: String.raw`\(p\) — давление, \(\Delta V\) — изменение объёма.`,
      conditions: "p = const.",
      example: String.raw`\(p=10^5\), \(\Delta V=0{,}002\): \(A=200\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=p(V_2-V_1)`,
      caption: "Через объёмы",
      variables: String.raw`\(V_1,V_2\) — начальный и конечный объёмы.`,
      conditions: "p = const.",
      example: String.raw`\(A=p(V_2-V_1)\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=\nu R\Delta T`,
      caption: "Через температуру",
      variables: String.raw`\(\nu\) — количество вещества, \(\Delta T\) — изменение температуры.`,
      conditions: "Изобарный процесс.",
      example: String.raw`\(\nu=1\), \(\Delta T=100\): \(A\approx831\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=\frac{m}{M}R\Delta T`,
      caption: "Через массу",
      variables: String.raw`\(m\) — масса, \(M\) — молярная масса.`,
      conditions: "Изобарный процесс.",
      example: String.raw`\(A=mR\Delta T/M\).`,
    },
    {
      t: "formula",
      latex: String.raw`A'=-A`,
      caption: "Работа внешних сил",
      variables: String.raw`\(A'\) — работа внешних сил.`,
      conditions: "Газ и внешние силы.",
      example: String.raw`При расширении газа внешние силы совершают отрицательную работу.`,
    },
    {
      t: "formula",
      latex: String.raw`A=\int p\,\mathrm{d}V`,
      caption: "Общая формула",
      variables: String.raw`\(p\) — давление.`,
      conditions: "Переменное давление.",
      example: String.raw`Работа равна площади под графиком.`,
    },
    {
      t: "formula",
      latex: String.raw`A=S`,
      caption: "Геометрический смысл",
      variables: String.raw`\(S\) — площадь под графиком p(V).`,
      conditions: "Процесс на диаграмме p-V.",
      example: String.raw`Площадь фигуры под графиком.`,
    },
    {
      t: "formula",
      latex: String.raw`A=\nu RT\ln\frac{V_2}{V_1}`,
      caption: "Изотермический процесс",
      variables: String.raw`\(T\) — постоянная температура.`,
      conditions: "T = const.",
      example: String.raw`Расширение при постоянной температуре.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Q-\Delta U`,
      caption: "Из первого закона",
      variables: String.raw`\(Q\) — теплота, \(\Delta U\) — изменение внутренней энергии.`,
      conditions: "Первый закон термодинамики.",
      example: String.raw`Работа газа через теплоту и энергию.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{J}=1\ \mathrm{Pa\cdot m^3}`,
      caption: "Единица работы",
      variables: String.raw`Джоуль — производная единица.`,
      conditions: "СИ.",
      example: String.raw`Работа газа измеряется в джоулях.`,
    },
    {
      t: "law",
      title: "Работа внешних сил",
      statement: "Работа внешних сил над газом равна работе газа с противоположным знаком.",
      formula: String.raw`A'=-A`,
      conditions: "Квазистатический процесс.",
      meaning: "Если газ расширяется, внешние силы совершают отрицательную работу.",
    },
    {
      t: "derivation",
      title: "Работа газа при постоянном давлении",
      open: true,
      blocks: [
        { t: "p", text: "Сила давления газа на поршень: F = pS." },
        { t: "p", text: "При перемещении поршня на Δh объём меняется на ΔV = SΔh." },
        { t: "formula", latex: String.raw`A=F\Delta h=pS\Delta h=p\Delta V.` },
      ],
    },
    {
      t: "theorem",
      title: "Работа газа",
      statement: String.raw`При постоянном давлении \(A=p\Delta V\).`,
      conditions: "Изобарный процесс.",
      proof: [
        { t: "p", text: "Сила давления равна pS." },
        { t: "p", text: "Работа силы на перемещении поршня: A = pSΔh = pΔV." },
      ],
    },
    {
      t: "svg",
      title: "Работа газа на диаграмме p–V",
      caption: "Работа равна площади под графиком процесса.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Работа газа на диаграмме p-V">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="230" x2="500" y2="230"/>
    <line x1="80" y1="230" x2="80" y2="50"/>
    <line x1="160" y1="160" x2="400" y2="160"/>
    <line x1="160" y1="160" x2="160" y2="230" stroke-dasharray="5 5"/>
    <line x1="400" y1="160" x2="400" y2="230" stroke-dasharray="5 5"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="235">V</text>
    <text x="50" y="50">p</text>
    <text x="260" y="200">A</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Работа газа равна площади под графиком давления от объёма. При постоянном давлении она вычисляется по формуле A = pΔV, а при изотермическом процессе — по формуле A = νRT ln(V₂/V₁).",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Газ совершает работу, когда расширяется и толкает поршень.",
    blocks: [
      {
        t: "p",
        text: "Давление 100 кПа и рост объёма на 0,002 м³ дают работу 200 Дж.",
      },
      {
        t: "p",
        text: "Работа равна площади под графиком p(V).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Давление \(10^5\) Па, объём увеличился на \(0{,}002\) м³. Найдите работу газа.`,
      steps: [
        {
          text: String.raw`\(A=p\Delta V\).`,
          why: "Работа при постоянном давлении.",
        },
        {
          text: String.raw`\(A=10^5\cdot0{,}002=200\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "200 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Один моль газа нагрели на \(100\) К при постоянном давлении (\(R=8{,}31\)). Найдите работу газа.`,
      steps: [
        {
          text: String.raw`\(A=\nu R\Delta T\).`,
          why: "Работа при изобарном процессе.",
        },
        {
          text: String.raw`\(A=1\cdot8{,}31\cdot100=831\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "831 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Газ совершил работу \(200\) Дж. Какую работу совершили внешние силы?`,
      steps: [
        {
          text: String.raw`\(A'=-A\).`,
          why: "Связь работ.",
        },
        {
          text: String.raw`\(A'=-200\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "−200 Дж",
    },
  ],

  problems: [
    {
      id: "phtw-1",
      statement: String.raw`Давление \(10^5\) Па, объём увеличился на \(0{,}002\) м³. Найдите работу газа.`,
      hints: [
        String.raw`\(A=p\Delta V\).`,
        "Ответ 200 Дж.",
      ],
      answer: "200 Дж",
      check: ["200", "200Дж", "200 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=200.` },
      ],
    },
    {
      id: "phtw-2",
      statement: String.raw`Один моль газа нагрели на \(100\) К при постоянном давлении (\(R=8{,}31\)). Найдите работу газа.`,
      hints: [
        String.raw`\(A=\nu R\Delta T\).`,
        "Ответ 831 Дж.",
      ],
      answer: "831 Дж",
      check: ["831", "831Дж", "831 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=831.` },
      ],
    },
    {
      id: "phtw-3",
      statement: String.raw`Давление \(10^5\) Па, объём увеличился на \(0{,}005\) м³. Найдите работу газа.`,
      hints: [
        String.raw`\(A=10^5\cdot0{,}005\).`,
        "Ответ 500 Дж.",
      ],
      answer: "500 Дж",
      check: ["500", "500Дж", "500 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=500.` },
      ],
    },
    {
      id: "phtw-4",
      statement: String.raw`Два моля газа нагрели на \(50\) К при постоянном давлении (\(R=8{,}31\)). Найдите работу газа.`,
      hints: [
        String.raw`\(A=\nu R\Delta T\).`,
        "Ответ 831 Дж.",
      ],
      answer: "831 Дж",
      check: ["831", "831Дж", "831 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=831.` },
      ],
    },
    {
      id: "phtw-5",
      statement: String.raw`Один моль газа изотермически расширился в \(2\) раза при температуре \(300\) К (\(R=8{,}31\)). Найдите работу газа.`,
      hints: [
        String.raw`\(A=\nu RT\ln2\).`,
        String.raw`\(8{,}31\cdot300\cdot0{,}693\approx1728\) Дж.`,
      ],
      answer: "≈1728 Дж",
      check: ["1728", "1728Дж", "1728 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A\approx1728.` },
      ],
    },
    {
      id: "phtw-6",
      statement: String.raw`Газ получил \(200\) Дж теплоты, его внутренняя энергия выросла на \(50\) Дж. Найдите работу газа.`,
      hints: [
        String.raw`\(A=Q-\Delta U\).`,
        "Ответ 150 Дж.",
      ],
      answer: "150 Дж",
      check: ["150", "150Дж", "150 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=150.` },
      ],
    },
    {
      id: "phtw-7",
      statement: String.raw`Давление \(10^5\) Па, объём увеличился на \(0{,}005\) м³. Найдите работу газа.`,
      hints: [
        String.raw`\(A=10^5\cdot0{,}005\).`,
        "Ответ 500 Дж.",
      ],
      answer: "500 Дж",
      check: ["500", "500Дж", "500 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=500.` },
      ],
    },
    {
      id: "phtw-8",
      statement: String.raw`Давление \(2\cdot10^5\) Па, объём увеличился на \(0{,}001\) м³. Найдите работу газа.`,
      hints: [
        String.raw`\(A=p\Delta V\).`,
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
    "Путают работу газа и работу внешних сил.",
    "Забывают, что при сжатии работа газа отрицательна.",
    "Неверно определяют площадь под графиком.",
    "Путают работу и количество теплоты.",
    "Считают, что работа газа всегда положительна.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Работа газа", String.raw`\(A=p\Delta V\)`],
      ["Через объёмы", String.raw`\(A=p(V_2-V_1)\)`],
      ["Через температуру", String.raw`\(A=\nu R\Delta T\)`],
      ["Через массу", String.raw`\(A=mR\Delta T/M\)`],
      ["Внешние силы", String.raw`\(A'=-A\)`],
      ["Общая формула", String.raw`\(A=\int p\,dV\)`],
      ["Площадь", String.raw`\(A=S\)`],
      ["Изотермический", String.raw`\(A=\nu RT\ln(V_2/V_1)\)`],
    ],
  },

  cards: [
    {
      id: "phtw-card-1",
      front: "Работа газа при постоянном давлении?",
      back: "A = pΔV.",
    },
    {
      id: "phtw-card-2",
      front: "Работа внешних сил?",
      back: "A′ = −A.",
    },
    {
      id: "phtw-card-3",
      front: "Геометрический смысл работы?",
      back: "Площадь под графиком p(V).",
    },
  ],

  related: ["phys-thermo-heat", "phys-thermo-first-law", "phys-mol-ideal-gas"],
};
