/* ============================================================
   Тема «Насыщенный пар и влажность воздуха».
   Раздел: Пары, жидкости, твёрдые тела (физика).
   ============================================================ */

export default {
  id: "phys-mol-vapor",

  theory: [
    { t: "h", text: "Насыщенный пар" },
    {
      t: "definition",
      term: "Насыщенный пар",
      text: "Пар, находящийся в динамическом равновесии со своей жидкостью.",
    },
    {
      t: "law",
      title: "Насыщенный пар",
      statement: "Давление насыщенного пара зависит только от температуры и не зависит от объёма.",
      formula: String.raw`p_0=p_0(T)`,
      conditions: "Пар в равновесии с жидкостью.",
      meaning: "При данной температуре давление насыщенного пара постоянно.",
    },
    {
      t: "formula",
      latex: String.raw`p_0(T)`,
      caption: "Давление насыщенного пара",
      variables: String.raw`\(p_0\) — давление насыщенного пара.`,
      conditions: "Равновесие пара и жидкости.",
      example: String.raw`При \(20^\circ\mathrm{C}\) давление насыщенного пара около \(2{,}3\) кПа.`,
    },
    { t: "h", text: "Влажность воздуха" },
    {
      t: "definition",
      term: "Относительная влажность",
      text: "Отношение парциального давления водяного пара к давлению насыщенного пара при данной температуре.",
    },
    {
      t: "law",
      title: "Относительная влажность",
      statement: "Относительная влажность равна отношению парциального давления пара к давлению насыщенного пара при той же температуре.",
      formula: String.raw`\varphi=\frac{p}{p_0}\cdot100\%`,
      conditions: "Водяной пар в воздухе.",
      meaning: "Влажность показывает, насколько пар близок к насыщению.",
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\frac{p}{p_0}\cdot100\%`,
      caption: "Относительная влажность",
      variables: String.raw`\(p\) — парциальное давление пара, \(p_0\) — давление насыщенного пара.`,
      conditions: "Влажность воздуха.",
      example: String.raw`\(p=1{,}2\), \(p_0=2{,}4\): \(\varphi=50\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\frac{p}{p_0}`,
      caption: "В долях",
      variables: String.raw`\(p\) — давление пара.`,
      conditions: "Влажность воздуха.",
      example: String.raw`\(1{,}2/2{,}4=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\varphi p_0`,
      caption: "Давление пара",
      variables: String.raw`\(\varphi\) — влажность в долях.`,
      conditions: "Влажность воздуха.",
      example: String.raw`\(0{,}6\cdot2=1{,}2\) кПа.`,
    },
    {
      t: "formula",
      latex: String.raw`p_0=\frac p\varphi`,
      caption: "Давление насыщенного пара",
      variables: String.raw`\(\varphi\) — влажность в долях.`,
      conditions: "Влажность воздуха.",
      example: String.raw`\(1{,}2/0{,}5=2{,}4\) кПа.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\frac{\rho}{\rho_0}\cdot100\%`,
      caption: "Через плотность",
      variables: String.raw`\(\rho\) — плотность пара, \(\rho_0\) — плотность насыщенного пара.`,
      conditions: "Влажность воздуха.",
      example: String.raw`Влажность через плотности.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac mV`,
      caption: "Плотность",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Однородный пар.",
      example: String.raw`Плотность водяного пара.`,
    },
    {
      t: "formula",
      latex: String.raw`pV=\nu RT`,
      caption: "Уравнение состояния",
      variables: String.raw`\(\nu\) — количество вещества.`,
      conditions: "Идеальный пар.",
      example: String.raw`Связь давления и температуры.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi<100\%`,
      caption: "Ненасыщенный пар",
      variables: String.raw`\(\varphi\) — влажность.`,
      conditions: "Пар не насыщен.",
      example: String.raw`Влажность меньше 100%.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=100\%`,
      caption: "Насыщенный пар",
      variables: String.raw`\(\varphi\) — влажность.`,
      conditions: "Пар насыщен.",
      example: String.raw`Влажность равна 100%.`,
    },
    {
      t: "law",
      title: "Влажность воздуха",
      statement: "Относительная влажность показывает, какую долю от максимально возможного составляет пар в воздухе при данной температуре.",
      formula: String.raw`\varphi=\frac{p}{p_0}\cdot100\%`,
      conditions: "Водяной пар.",
      meaning: "Насыщение наступает при φ = 100%.",
    },
    {
      t: "derivation",
      title: "Относительная влажность",
      open: true,
      blocks: [
        { t: "p", text: "Парциальное давление пара равно p." },
        { t: "p", text: "Давление насыщенного пара при этой температуре равно p₀." },
        { t: "formula", latex: String.raw`\varphi=\frac{p}{p_0}\cdot100\%.` },
      ],
    },
    {
      t: "theorem",
      title: "Относительная влажность",
      statement: String.raw`\(\varphi=p/p_0\cdot100\%\).`,
      conditions: "Водяной пар в воздухе.",
      proof: [
        { t: "p", text: "Влажность — отношение парциального давления к насыщенному." },
        { t: "p", text: "Выражают в процентах." },
      ],
    },
    {
      t: "svg",
      title: "Насыщенный пар",
      caption: "Пар в равновесии с жидкостью: испарение и конденсация уравновешены.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Насыщенный пар">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="140" y="70" width="280" height="160"/>
    <line x1="140" y1="170" x2="420" y2="170"/>
    <circle cx="190" cy="120" r="7"/>
    <circle cx="250" cy="100" r="7"/>
    <circle cx="330" cy="130" r="7"/>
    <circle cx="380" cy="110" r="7"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="200" y="255">жидкость</text>
    <text x="190" y="60">пар</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Насыщенный пар находится в динамическом равновесии с жидкостью. Относительная влажность воздуха равна отношению парциального давления пара к давлению насыщенного пара при данной температуре.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Влажность — сколько процентов пара от максимально возможного.",
    blocks: [
      {
        t: "p",
        text: "Парциальное давление 1,2 кПа при насыщении 2,4 кПа — влажность 50%.",
      },
      {
        t: "p",
        text: "При влажности 100% пар насыщен.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Парциальное давление пара \(1{,}2\) кПа, давление насыщенного пара \(2{,}4\) кПа. Найдите относительную влажность.`,
      steps: [
        {
          text: String.raw`\(\varphi=p/p_0\cdot100\%\).`,
          why: "Формула влажности.",
        },
        {
          text: String.raw`\(\varphi=1{,}2/2{,}4\cdot100\%=50\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "50%",
    },
    {
      title: "Средний пример",
      statement: String.raw`Давление пара \(2\) кПа, насыщенного — \(8\) кПа. Найдите влажность.`,
      steps: [
        {
          text: String.raw`\(\varphi=2/8\cdot100\%\).`,
          why: "Формула влажности.",
        },
        {
          text: String.raw`\(\varphi=25\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "25%",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Влажность \(60\%\), давление насыщенного пара \(2\) кПа. Найдите давление пара.`,
      steps: [
        {
          text: String.raw`\(p=\varphi p_0\).`,
          why: "Формула влажности.",
        },
        {
          text: String.raw`\(p=0{,}6\cdot2=1{,}2\) кПа.`,
          why: "Вычисление.",
        },
      ],
      answer: "1,2 кПа",
    },
  ],

  problems: [
    {
      id: "phmv-1",
      statement: String.raw`Парциальное давление пара \(1{,}2\) кПа, давление насыщенного пара \(2{,}4\) кПа. Найдите относительную влажность.`,
      hints: [
        String.raw`\(\varphi=p/p_0\cdot100\%\).`,
        "Ответ 50%.",
      ],
      answer: "50%",
      check: ["50", "50%", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=50\%.` },
      ],
    },
    {
      id: "phmv-2",
      statement: String.raw`Давление пара \(2\) кПа, насыщенного — \(8\) кПа. Найдите влажность.`,
      hints: [
        String.raw`\(2/8\).`,
        "Ответ 25%.",
      ],
      answer: "25%",
      check: ["25", "25%", "0.25", "0,25"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=25\%.` },
      ],
    },
    {
      id: "phmv-3",
      statement: String.raw`Влажность \(60\%\), давление насыщенного пара \(2\) кПа. Найдите давление пара.`,
      hints: [
        String.raw`\(p=\varphi p_0\).`,
        "Ответ 1,2 кПа.",
      ],
      answer: "1,2 кПа",
      check: ["1.2", "1,2", "1.2кПа", "1,2 кПа"],
      solution: [
        { t: "formula", latex: String.raw`p=1{,}2.` },
      ],
    },
    {
      id: "phmv-4",
      statement: String.raw`Давление пара \(3\) кПа, насыщенного — \(4\) кПа. Найдите влажность.`,
      hints: [
        String.raw`\(3/4\).`,
        "Ответ 75%.",
      ],
      answer: "75%",
      check: ["75", "75%", "0.75", "0,75"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=75\%.` },
      ],
    },
    {
      id: "phmv-5",
      statement: String.raw`Влажность \(100\%\), давление насыщенного пара \(2\) кПа. Найдите давление пара.`,
      hints: [
        String.raw`\(p=\varphi p_0\).`,
        "Ответ 2 кПа.",
      ],
      answer: "2 кПа",
      check: ["2", "2кПа", "2 кПа"],
      solution: [
        { t: "formula", latex: String.raw`p=2.` },
      ],
    },
    {
      id: "phmv-6",
      statement: String.raw`Парциальное давление пара \(1{,}5\) кПа, давление насыщенного пара \(3\) кПа. Найдите относительную влажность.`,
      hints: [
        String.raw`\(\varphi=1{,}5/3\cdot100\%\).`,
        "Ответ 50%.",
      ],
      answer: "50%",
      check: ["50", "50%", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=50\%.` },
      ],
    },
    {
      id: "phmv-7",
      statement: String.raw`Парциальное давление пара \(0{,}9\) кПа, давление насыщенного пара \(3\) кПа. Найдите относительную влажность.`,
      hints: [
        String.raw`\(0{,}9/3\).`,
        "Ответ 30%.",
      ],
      answer: "30%",
      check: ["30", "30%", "0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=30\%.` },
      ],
    },
    {
      id: "phmv-8",
      statement: String.raw`Парциальное давление пара \(1{,}7\) кПа, давление насыщенного пара \(3{,}4\) кПа. Найдите относительную влажность.`,
      hints: [
        String.raw`\(1{,}7/3{,}4\).`,
        "Ответ 50%.",
      ],
      answer: "50%",
      check: ["50", "50%", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=50\%.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают парциальное давление и давление насыщенного пара.",
    "Не учитывают температуру.",
    "Считают, что влажность может быть больше 100%.",
    "Путают насыщенный и ненасыщенный пар.",
    "Ошибаются в переводе процентов.",
    "Считают, что давление насыщенного пара зависит от объёма.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Влажность", String.raw`\(\varphi=p/p_0\cdot100\%\)`],
      ["В долях", String.raw`\(\varphi=p/p_0\)`],
      ["Давление пара", String.raw`\(p=\varphi p_0\)`],
      ["Насыщенное давление", String.raw`\(p_0=p/\varphi\)`],
      ["Через плотность", String.raw`\(\varphi=\rho/\rho_0\cdot100\%\)`],
      ["Плотность", String.raw`\(\rho=m/V\)`],
      ["Уравнение состояния", String.raw`\(pV=\nu RT\)`],
      ["Насыщение", String.raw`\(\varphi=100\%\)`],
    ],
  },

  cards: [
    {
      id: "phmv-card-1",
      front: "Относительная влажность?",
      back: "φ = p/p₀ · 100%.",
    },
    {
      id: "phmv-card-2",
      front: "Насыщенный пар?",
      back: "Пар в равновесии с жидкостью.",
    },
    {
      id: "phmv-card-3",
      front: "Влажность 100%?",
      back: "Пар насыщен.",
    },
  ],

  related: ["phys-mol-isoprocesses", "phys-thermo-transitions", "phys-meth-graphs"],
};
