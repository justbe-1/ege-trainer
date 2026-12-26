/* ============================================================
   Тема «Давление и сила Архимеда».
   Раздел: Статика и гидростатика (физика).
   ============================================================ */

export default {
  id: "phys-stat-hydrostatics",

  theory: [
    { t: "h", text: "Давление" },
    {
      t: "definition",
      term: "Давление",
      text: "Физическая величина, равная отношению силы, действующей перпендикулярно поверхности, к площади этой поверхности.",
    },
    {
      t: "formula",
      latex: String.raw`p=\frac FS`,
      caption: "Давление",
      variables: String.raw`\(F\) — сила, \(S\) — площадь.`,
      conditions: "Сила перпендикулярна поверхности.",
      example: String.raw`\(F=100\) Н, \(S=20\) м²: \(p=5\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`F=pS`,
      caption: "Сила давления",
      variables: String.raw`\(p\) — давление, \(S\) — площадь.`,
      conditions: "Равномерное давление.",
      example: String.raw`\(p=5\), \(S=20\): \(F=100\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac Fp`,
      caption: "Площадь",
      variables: String.raw`\(F\) — сила, \(p\) — давление.`,
      conditions: String.raw`\(p\ne0\).`,
      example: String.raw`\(100/5=20\) м².`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{Pa}=1\ \mathrm{N/m^2}`,
      caption: "Единица давления",
      variables: String.raw`Паскаль — производная единица.`,
      conditions: "СИ.",
      example: String.raw`1 Н на 1 м².`,
    },
    { t: "h", text: "Гидростатическое давление" },
    {
      t: "definition",
      term: "Гидростатическое давление",
      text: "Давление столба жидкости на глубине h.",
    },
    {
      t: "law",
      title: "Гидростатическое давление",
      statement: "Давление неподвижной жидкости на глубине h равно произведению её плотности, ускорения свободного падения и глубины.",
      formula: String.raw`p=\rho gh`,
      conditions: "Неподвижная жидкость.",
      meaning: "Давление растёт с глубиной и не зависит от формы сосуда.",
    },
    {
      t: "formula",
      latex: String.raw`p=\rho gh`,
      caption: "Давление жидкости",
      variables: String.raw`\(\rho\) — плотность, \(h\) — глубина.`,
      conditions: "Неподвижная жидкость.",
      example: String.raw`\(\rho=1000\), \(h=2\), \(g=10\): \(p=20000\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p_{\mathrm{total}}=p_{\mathrm{atm}}+\rho gh`,
      caption: "Полное давление",
      variables: String.raw`\(p_{\mathrm{atm}}\) — атмосферное давление.`,
      conditions: "Открытая поверхность жидкости.",
      example: String.raw`К гидростатическому добавляется атмосферное.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\rho ghS`,
      caption: "Сила давления жидкости",
      variables: String.raw`\(S\) — площадь стенки или дна.`,
      conditions: "Постоянная глубина.",
      example: String.raw`Сила давления на дно.`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{p}{\rho g}`,
      caption: "Глубина через давление",
      variables: String.raw`\(p\) — давление.`,
      conditions: "Жидкость в покое.",
      example: String.raw`\(p=20000\), \(\rho=1000\): \(h=2\) м.`,
    },
    {
      t: "definition",
      term: "Плотность",
      text: String.raw`Масса единицы объёма: \(\rho=m/V\).`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac mV`,
      caption: "Плотность",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Однородное тело.",
      example: String.raw`\(m=2\), \(V=0{,}001\): \(\rho=2000\) кг/м³.`,
    },
    { t: "h", text: "Закон Архимеда" },
    {
      t: "law",
      title: "Закон Архимеда",
      statement: "На тело, погружённое в жидкость или газ, действует выталкивающая сила, равная весу вытесненной жидкости или газа.",
      formula: String.raw`F_A=\rho gV`,
      conditions: "Тело погружено в жидкость или газ.",
      meaning: "Сила направлена вверх.",
    },
    {
      t: "formula",
      latex: String.raw`F_A=\rho gV`,
      caption: "Сила Архимеда",
      variables: String.raw`\(V\) — объём погружённой части.`,
      conditions: "Жидкость или газ.",
      example: String.raw`\(\rho=1000\), \(V=2\), \(g=10\): \(F_A=20000\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F_A=\rho gV_{\mathrm{sub}}`,
      caption: "Погружённая часть",
      variables: String.raw`\(V_{\mathrm{sub}}\) — объём погружённой части.`,
      conditions: "Частичное погружение.",
      example: String.raw`Сила зависит от погружённого объёма.`,
    },
    {
      t: "derivation",
      title: "Вывод силы Архимеда",
      open: true,
      blocks: [
        { t: "p", text: "Рассмотрим цилиндрическое тело в жидкости." },
        { t: "p", text: "Давление снизу больше, чем сверху, на ρgh." },
        { t: "formula", latex: String.raw`F_A=(p_{\mathrm{low}}-p_{\mathrm{up}})S=\rho ghS=\rho gV.` },
        { t: "p", text: "Сила направлена вверх и равна весу вытесненной жидкости." },
      ],
    },
    {
      t: "theorem",
      title: "Связь давления и силы Архимеда",
      statement: "Сила Архимеда равна разности сил давления на нижнюю и верхнюю поверхности тела.",
      conditions: "Тело полностью погружено.",
      proof: [
        { t: "p", text: "Давление на нижнюю грань больше, чем на верхнюю." },
        { t: "p", text: "Разность сил давления и есть выталкивающая сила." },
      ],
    },
    {
      t: "svg",
      title: "Давление и сила Архимеда",
      caption: "Сила Архимеда направлена вверх и зависит от объёма погружённой части.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Давление и сила Архимеда">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="80" width="360" height="180"/>
    <line x1="100" y1="130" x2="460" y2="130"/>
    <rect x="230" y="150" width="100" height="60"/>
    <line x1="280" y1="150" x2="280" y2="70"/>
    <line x1="280" y1="210" x2="280" y2="280"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="80">F_A</text>
    <text x="290" y="290">mg</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Давление жидкости растёт с глубиной. Сила Архимеда направлена вверх и равна весу вытесненной жидкости; от неё зависит плавание тел.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Давление — сила на площадь. Жидкость давит на глубине сильнее, а Архимед выталкивает тело вверх.",
    blocks: [
      {
        t: "p",
        text: "Тело объёмом 2 м³ в воде выталкивается с силой 1000 · 10 · 2 = 20000 Н.",
      },
      {
        t: "p",
        text: "На глубине 2 м давление воды 20000 Па.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сила \(100\) Н действует на площадь \(20\) м². Найдите давление.`,
      steps: [
        {
          text: String.raw`\(p=F/S\).`,
          why: "Определение давления.",
        },
        {
          text: String.raw`\(p=100/20=5\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 Па",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело объёмом \(2\) м³ полностью погружено в воду (\(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\)). Найдите силу Архимеда.`,
      steps: [
        {
          text: String.raw`\(F_A=\rho gV\).`,
          why: "Закон Архимеда.",
        },
        {
          text: String.raw`\(F_A=1000\cdot10\cdot2=20000\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "20000 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите давление воды на глубине \(2\) м (\(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(p=\rho gh\).`,
          why: "Гидростатическое давление.",
        },
        {
          text: String.raw`\(p=1000\cdot10\cdot2=20000\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "20000 Па",
    },
  ],

  problems: [
    {
      id: "phsh-1",
      statement: String.raw`Сила \(100\) Н действует на площадь \(20\) м². Найдите давление.`,
      hints: [
        String.raw`\(p=F/S\).`,
        "Ответ 5 Па.",
      ],
      answer: "5 Па",
      check: ["5", "5Па", "5 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=100/20=5.` },
      ],
    },
    {
      id: "phsh-2",
      statement: String.raw`Сила \(50\) Н действует на площадь \(10\) м². Найдите давление.`,
      hints: [
        String.raw`\(p=50/10\).`,
        "Ответ 5 Па.",
      ],
      answer: "5 Па",
      check: ["5", "5Па", "5 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=5.` },
      ],
    },
    {
      id: "phsh-3",
      statement: String.raw`Тело объёмом \(2\) м³ полностью погружено в воду (\(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\)). Найдите силу Архимеда.`,
      hints: [
        String.raw`\(F_A=\rho gV\).`,
        "Ответ 20000 Н.",
      ],
      answer: "20000 Н",
      check: ["20000", "20000Н", "20000 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_A=20000.` },
      ],
    },
    {
      id: "phsh-4",
      statement: String.raw`Тело объёмом \(0{,}5\) м³ погружено в воду (\(\rho=1000\), \(g=10\)). Найдите силу Архимеда.`,
      hints: [
        String.raw`\(F_A=\rho gV\).`,
        "Ответ 5000 Н.",
      ],
      answer: "5000 Н",
      check: ["5000", "5000Н", "5000 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_A=5000.` },
      ],
    },
    {
      id: "phsh-5",
      statement: String.raw`Найдите давление воды на глубине \(2\) м (\(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(p=\rho gh\).`,
        "Ответ 20000 Па.",
      ],
      answer: "20000 Па",
      check: ["20000", "20000Па", "20000 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=20000.` },
      ],
    },
    {
      id: "phsh-6",
      statement: String.raw`Сила \(1000\) Н действует на площадь \(0{,}5\) м². Найдите давление.`,
      hints: [
        String.raw`\(p=1000/0{,}5\).`,
        "Ответ 2000 Па.",
      ],
      answer: "2000 Па",
      check: ["2000", "2000Па", "2000 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=2000.` },
      ],
    },
    {
      id: "phsh-7",
      statement: String.raw`Найдите давление воды на глубине \(5\) м (\(\rho=1000\), \(g=10\)).`,
      hints: [
        String.raw`\(p=\rho gh\).`,
        "Ответ 50000 Па.",
      ],
      answer: "50000 Па",
      check: ["50000", "50000Па", "50000 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=50000.` },
      ],
    },
    {
      id: "phsh-8",
      statement: String.raw`Тело объёмом \(0{,}1\) м³ погружено в воду (\(\rho=1000\), \(g=10\)). Найдите силу Архимеда.`,
      hints: [
        String.raw`\(F_A=\rho gV\).`,
        "Ответ 1000 Н.",
      ],
      answer: "1000 Н",
      check: ["1000", "1000Н", "1000 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_A=1000.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают давление и силу давления.",
    "Забывают, что площадь измеряется в квадратных единицах.",
    "Считают, что давление жидкости зависит от формы сосуда.",
    "Не учитывают атмосферное давление.",
    "Путают объём всего тела и объём погружённой части.",
    "Ошибаются в единицах измерения плотности.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Давление", String.raw`\(p=F/S\)`],
      ["Сила давления", String.raw`\(F=pS\)`],
      ["Площадь", String.raw`\(S=F/p\)`],
      ["Давление жидкости", String.raw`\(p=\rho gh\)`],
      ["Полное давление", String.raw`\(p_{\mathrm{atm}}+\rho gh\)`],
      ["Сила Архимеда", String.raw`\(F_A=\rho gV\)`],
      ["Плотность", String.raw`\(\rho=m/V\)`],
      ["Единица", String.raw`\(1\ \mathrm{Pa}=1\ \mathrm{N/m^2}\)`],
    ],
  },

  cards: [
    {
      id: "phsh-card-1",
      front: "Давление?",
      back: "p = F/S.",
    },
    {
      id: "phsh-card-2",
      front: "Сила Архимеда?",
      back: "F_A = ρgV.",
    },
    {
      id: "phsh-card-3",
      front: "Давление столба жидкости?",
      back: "p = ρgh.",
    },
  ],

  related: ["phys-stat-equilibrium", "phys-mol-mkt", "phys-meth-units"],
};
