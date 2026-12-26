/* ============================================================
   Тема «Кристаллические и аморфные тела».
   Раздел: Пары, жидкости, твёрдые тела (физика).
   ============================================================ */

export default {
  id: "phys-matter-crystals",

  theory: [
    { t: "h", text: "Кристаллические тела" },
    {
      t: "definition",
      term: "Кристалл",
      text: "Твёрдое тело с упорядоченным расположением частиц в кристаллической решётке.",
    },
    {
      t: "law",
      title: "Кристаллические тела",
      statement: "Кристаллы имеют упорядоченную решётку, анизотропию свойств и определённую температуру плавления.",
      formula: String.raw`d\approx\sqrt[3]{V_0}`,
      conditions: "Кристаллическая решётка.",
      meaning: "Свойства кристалла зависят от направления.",
    },
    { t: "definition", term: "Аморфные тела", text: "Твёрдые тела, не имеющие дальнего порядка в расположении частиц." },
    {
      t: "law",
      title: "Аморфные тела",
      statement: "Аморфные тела изотропны, не имеют определённой температуры плавления и при нагревании размягчаются постепенно.",
      formula: String.raw`\rho=\frac mV`,
      conditions: "Аморфное состояние.",
      meaning: "Аморфные тела занимают промежуточное положение между кристаллами и жидкостями.",
    },
    {
      t: "definition",
      term: "Анизотропия",
      text: "Зависимость физических свойств кристалла от направления.",
    },
    {
      t: "definition",
      term: "Изотропия",
      text: "Независимость физических свойств от направления.",
    },
    { t: "h", text: "Расчёт характеристик" },
    {
      t: "formula",
      latex: String.raw`\rho=\frac mV`,
      caption: "Плотность",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Однородное тело.",
      example: String.raw`\(m=2\), \(V=0{,}001\): \(\rho=2000\) кг/м³.`,
    },
    {
      t: "formula",
      latex: String.raw`m_0=\frac{M}{N_A}`,
      caption: "Масса частицы",
      variables: String.raw`\(M\) — молярная масса.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(M=0{,}018\): \(m_0\approx3\cdot10^{-26}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`N=\frac{m}{m_0}`,
      caption: "Число частиц",
      variables: String.raw`\(m\) — масса вещества.`,
      conditions: "Однородное вещество.",
      example: String.raw`Число частиц через массу.`,
    },
    {
      t: "formula",
      latex: String.raw`N=N_A\nu`,
      caption: "Число частиц через количество вещества",
      variables: String.raw`\(\nu\) — количество вещества.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(N=6{,}02\cdot10^{23}\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac mM`,
      caption: "Количество вещества",
      variables: String.raw`\(m\) — масса, \(M\) — молярная масса.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(m=36\) г, \(M=18\) г/моль: \(\nu=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_0=\frac VN`,
      caption: "Объём, приходящийся на частицу",
      variables: String.raw`\(V\) — объём, \(N\) — число частиц.`,
      conditions: "Однородное вещество.",
      example: String.raw`\(V=0{,}024\), \(N=6\cdot10^{23}\): \(V_0=4\cdot10^{-26}\) м³.`,
    },
    {
      t: "formula",
      latex: String.raw`d\approx\sqrt[3]{V_0}`,
      caption: "Размер частицы",
      variables: String.raw`\(d\) — характерный размер.`,
      conditions: "Частицы считаются кубиками.",
      example: String.raw`\(V_0=4\cdot10^{-29}\): \(d\approx3{,}42\cdot10^{-10}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=cm\Delta T`,
      caption: "Нагревание",
      variables: String.raw`\(c\) — удельная теплоёмкость.`,
      conditions: "Нагревание тела.",
      example: String.raw`\(Q=4200\cdot2\cdot10=84000\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=\lambda m`,
      caption: "Плавление",
      variables: String.raw`\(\lambda\) — удельная теплота плавления.`,
      conditions: "Плавление.",
      example: String.raw`\(Q=330000\cdot2=660000\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac{Nm_0}{V}`,
      caption: "Плотность через число частиц",
      variables: String.raw`\(N\) — число частиц.`,
      conditions: "Однородное вещество.",
      example: String.raw`Плотность через массу частицы.`,
    },
    {
      t: "derivation",
      title: "Размер частицы",
      open: true,
      blocks: [
        { t: "p", text: "Объём, приходящийся на одну частицу: V₀ = V/N." },
        { t: "p", text: "Если считать частицу кубиком, её размер d ≈ ∛V₀." },
        { t: "formula", latex: String.raw`d\approx\sqrt[3]{V_0}.` },
      ],
    },
    {
      t: "theorem",
      title: "Анизотропия кристаллов",
      statement: "Свойства монокристалла зависят от направления, а свойства аморфного тела — нет.",
      conditions: "Кристаллическое и аморфное состояние.",
      proof: [
        { t: "p", text: "В кристалле частицы расположены упорядоченно." },
        { t: "p", text: "В разных направлениях расстояния между частицами различны." },
      ],
    },
    {
      t: "svg",
      title: "Кристалл и аморфное тело",
      caption: "В кристалле частицы упорядочены, в аморфном теле — нет.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Кристалл и аморфное тело">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="60" y="60" width="200" height="160"/>
    <rect x="300" y="60" width="200" height="160"/>
    <line x1="100" y1="100" x2="220" y2="100"/>
    <line x1="100" y1="140" x2="220" y2="140"/>
    <line x1="100" y1="180" x2="220" y2="180"/>
    <circle cx="340" cy="100" r="8"/>
    <circle cx="400" cy="140" r="8"/>
    <circle cx="450" cy="110" r="8"/>
    <circle cx="380" cy="190" r="8"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="120" y="250">кристалл</text>
    <text x="360" y="250">аморфное тело</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Кристаллические тела имеют упорядоченную решётку, анизотропию и постоянную температуру плавления. Аморфные тела изотропны и размягчаются постепенно.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "В кристалле частицы стоят ровно, как в сетке. В аморфном теле порядка нет.",
    blocks: [
      {
        t: "p",
        text: "Кристалл плавится при определённой температуре.",
      },
      {
        t: "p",
        text: "Аморфное тело при нагревании постепенно размягчается.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Масса тела \(2\) кг, объём \(0{,}001\) м³. Найдите плотность.`,
      steps: [
        {
          text: String.raw`\(\rho=m/V\).`,
          why: "Формула плотности.",
        },
        {
          text: String.raw`\(\rho=2/0{,}001=2000\) кг/м³.`,
          why: "Вычисление.",
        },
      ],
      answer: "2000 кг/м³",
    },
    {
      title: "Средний пример",
      statement: String.raw`Молярная масса \(0{,}018\) кг/моль. Найдите массу одной частицы.`,
      steps: [
        {
          text: String.raw`\(m_0=M/N_A\).`,
          why: "Формула массы частицы.",
        },
        {
          text: String.raw`\(m_0\approx3\cdot10^{-26}\) кг.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈3·10⁻²⁶ кг",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Объём \(0{,}024\) м³, число частиц \(6\cdot10^{23}\). Найдите объём, приходящийся на одну частицу.`,
      steps: [
        {
          text: String.raw`\(V_0=V/N\).`,
          why: "Формула объёма частицы.",
        },
        {
          text: String.raw`\(V_0=4\cdot10^{-26}\) м³.`,
          why: "Вычисление.",
        },
      ],
      answer: "4·10⁻²⁶ м³",
    },
  ],

  problems: [
    {
      id: "phcrys-1",
      statement: String.raw`Масса тела \(2\) кг, объём \(0{,}001\) м³. Найдите плотность.`,
      hints: [
        String.raw`\(\rho=m/V\).`,
        "Ответ 2000 кг/м³.",
      ],
      answer: "2000 кг/м³",
      check: ["2000", "2000кг/м³", "2000 кг/м³"],
      solution: [
        { t: "formula", latex: String.raw`\rho=2000.` },
      ],
    },
    {
      id: "phcrys-2",
      statement: String.raw`Молярная масса \(0{,}018\) кг/моль. Найдите массу одной частицы.`,
      hints: [
        String.raw`\(m_0=M/N_A\).`,
        "Ответ ≈3·10⁻²⁶ кг.",
      ],
      answer: "≈3·10⁻²⁶ кг",
      check: ["3e-26", "3*10^-26", "3·10⁻²⁶", "2.99e-26"],
      solution: [
        { t: "formula", latex: String.raw`m_0\approx3\cdot10^{-26}.` },
      ],
    },
    {
      id: "phcrys-3",
      statement: String.raw`Объём \(0{,}024\) м³, число частиц \(6\cdot10^{23}\). Найдите объём, приходящийся на одну частицу.`,
      hints: [
        String.raw`\(V_0=V/N\).`,
        "Ответ 4·10⁻²⁶ м³.",
      ],
      answer: "4·10⁻²⁶ м³",
      check: ["4e-26", "4*10^-26", "4·10⁻²⁶"],
      solution: [
        { t: "formula", latex: String.raw`V_0=4\cdot10^{-26}.` },
      ],
    },
    {
      id: "phcrys-4",
      statement: String.raw`Объём, приходящийся на одну частицу, \(4\cdot10^{-29}\) м³. Найдите размер частицы.`,
      hints: [
        String.raw`\(d\approx\sqrt[3]{V_0}\).`,
        "Ответ ≈3,42·10⁻¹⁰ м.",
      ],
      answer: "≈3,42·10⁻¹⁰ м",
      check: ["3.42e-10", "3,42*10^-10", "3.42*10^-10", "3,42·10⁻¹⁰"],
      solution: [
        { t: "formula", latex: String.raw`d\approx3{,}42\cdot10^{-10}.` },
      ],
    },
    {
      id: "phcrys-5",
      statement: String.raw`Масса вещества \(36\) г, молярная масса \(18\) г/моль. Найдите число частиц.`,
      hints: [
        String.raw`\(\nu=m/M\), \(N=N_A\nu\).`,
        "Ответ ≈1,204·10²⁴.",
      ],
      answer: "≈1,204·10²⁴",
      check: ["1.204e24", "1,204*10^24", "1.204*10^24", "1,204·10²⁴"],
      solution: [
        { t: "formula", latex: String.raw`N\approx1{,}204\cdot10^{24}.` },
      ],
    },
    {
      id: "phcrys-6",
      statement: String.raw`Масса вещества \(36\) г, молярная масса \(18\) г/моль. Найдите количество вещества.`,
      hints: [
        String.raw`\(\nu=m/M\).`,
        "Ответ 2 моль.",
      ],
      answer: "2 моль",
      check: ["2", "2моль", "2 моль"],
      solution: [
        { t: "formula", latex: String.raw`\nu=2.` },
      ],
    },
    {
      id: "phcrys-7",
      statement: String.raw`Нагрели \(2\) кг воды на \(10^\circ\mathrm{C}\) (\(c=4200\) Дж/(кг·°C)). Найдите теплоту.`,
      hints: [
        String.raw`\(Q=cm\Delta T\).`,
        "Ответ 84000 Дж.",
      ],
      answer: "84000 Дж",
      check: ["84000", "84000Дж", "84000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=84000.` },
      ],
    },
    {
      id: "phcrys-8",
      statement: String.raw`Расплавили \(2\) кг льда (\(\lambda=330\) кДж/кг). Найдите теплоту.`,
      hints: [
        String.raw`\(Q=\lambda m\).`,
        "Ответ 660000 Дж.",
      ],
      answer: "660000 Дж",
      check: ["660000", "660000Дж", "660000 Дж", "660"],
      solution: [
        { t: "formula", latex: String.raw`Q=660000.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают кристаллические и аморфные тела.",
    "Считают, что аморфные тела имеют определённую температуру плавления.",
    "Путают анизотропию и изотропию.",
    "Ошибаются в массе частицы.",
    "Неверно переводят единицы объёма.",
    "Считают, что порядок частиц одинаков во всех твёрдых телах.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Плотность", String.raw`\(\rho=m/V\)`],
      ["Масса частицы", String.raw`\(m_0=M/N_A\)`],
      ["Число частиц", String.raw`\(N=m/m_0\)`],
      ["Через количество", String.raw`\(N=N_A\nu\)`],
      ["Количество вещества", String.raw`\(\nu=m/M\)`],
      ["Объём частицы", String.raw`\(V_0=V/N\)`],
      ["Размер частицы", String.raw`\(d\approx\sqrt[3]{V_0}\)`],
      ["Плотность через частицы", String.raw`\(\rho=Nm_0/V\)`],
    ],
  },

  cards: [
    {
      id: "phcrys-card-1",
      front: "Кристалл?",
      back: "Твёрдое тело с упорядоченной решёткой.",
    },
    {
      id: "phcrys-card-2",
      front: "Аморфное тело?",
      back: "Нет дальнего порядка, изотропно, плавится постепенно.",
    },
    {
      id: "phcrys-card-3",
      front: "Анизотропия?",
      back: "Зависимость свойств от направления.",
    },
  ],

  related: ["phys-mol-mkt", "phys-matter-surface-tension", "phys-matter-deformation"],
};
