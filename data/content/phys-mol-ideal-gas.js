/* ============================================================
   Тема «Уравнение Менделеева–Клапейрона».
   Раздел: Газовые законы (физика).
   ============================================================ */

export default {
  id: "phys-mol-ideal-gas",

  theory: [
    { t: "h", text: "Идеальный газ" },
    {
      t: "definition",
      term: "Идеальный газ",
      text: "Модель газа, в которой молекулы не взаимодействуют друг с другом, а их размеры пренебрежимо малы.",
    },
    {
      t: "law",
      title: "Уравнение Менделеева–Клапейрона",
      statement: "Произведение давления на объём идеального газа равно произведению количества вещества, газовой постоянной и абсолютной температуры.",
      formula: String.raw`pV=\nu RT`,
      conditions: "Идеальный газ.",
      meaning: "Связывает давление, объём и температуру.",
    },
    {
      t: "formula",
      latex: String.raw`pV=\nu RT`,
      caption: "Уравнение состояния",
      variables: String.raw`\(p\) — давление, \(V\) — объём, \(\nu\) — количество вещества, \(T\) — температура.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(\nu=1\), \(T=300\): \(pV=2493\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`pV=\frac mM RT`,
      caption: "Через массу",
      variables: String.raw`\(m\) — масса, \(M\) — молярная масса.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(\nu=m/M\).`,
    },
    {
      t: "formula",
      latex: String.raw`pV=NkT`,
      caption: "Через число молекул",
      variables: String.raw`\(N\) — число молекул, \(k\) — постоянная Больцмана.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(N=N_A\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=nkT`,
      caption: "Через концентрацию",
      variables: String.raw`\(n\) — концентрация молекул.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(n=N/V\).`,
    },
    {
      t: "formula",
      latex: String.raw`R=8{,}31`,
      caption: "Универсальная газовая постоянная",
      variables: String.raw`\(R\) — газовая постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(R\approx8{,}31\) Дж/(моль·К).`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{pV}{\nu R}`,
      caption: "Температура",
      variables: String.raw`\(T\) — абсолютная температура.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(p=10^5\), \(V=0{,}0246\), \(\nu=1\): \(T\approx296\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`V=\frac{\nu RT}{p}`,
      caption: "Объём",
      variables: String.raw`\(V\) — объём газа.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(V\) растёт с температурой.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac{\nu RT}{V}`,
      caption: "Давление",
      variables: String.raw`\(p\) — давление.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(p\) растёт с температурой.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{pV}{RT}`,
      caption: "Количество вещества",
      variables: String.raw`\(\nu\) — количество вещества.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(\nu=1\) моль.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac{pM}{RT}`,
      caption: "Плотность газа",
      variables: String.raw`\(\rho\) — плотность, \(M\) — молярная масса.`,
      conditions: "Идеальный газ.",
      example: String.raw`Плотность зависит от давления и температуры.`,
    },
    {
      t: "law",
      title: "Идеальный газ",
      statement: "Для идеального газа произведение давления на объём пропорционально абсолютной температуре.",
      formula: String.raw`pV\propto T`,
      conditions: "Количество вещества постоянно.",
      meaning: "Уравнение состояния объединяет газовые законы.",
    },
    {
      t: "derivation",
      title: "Уравнение состояния",
      open: true,
      blocks: [
        { t: "p", text: "Из основного уравнения МКТ: p = nkT." },
        { t: "formula", latex: String.raw`pV=NkT.` },
        { t: "p", text: "Число молекул N = νN_A, а k = R/N_A." },
        { t: "formula", latex: String.raw`pV=\nu RT.` },
      ],
    },
    {
      t: "theorem",
      title: "Уравнение состояния",
      statement: String.raw`\(pV=\nu RT\).`,
      conditions: "Идеальный газ.",
      proof: [
        { t: "p", text: "Из pV = NkT и N = νN_A." },
        { t: "p", text: "С учётом k = R/N_A получаем pV = νRT." },
      ],
    },
    {
      t: "svg",
      title: "Газ в сосуде с поршнем",
      caption: "Давление, объём и температура связаны уравнением состояния.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Газ в сосуде с поршнем">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="130" y="80" width="220" height="140"/>
    <line x1="130" y1="80" x2="130" y2="220"/>
    <line x1="350" y1="80" x2="350" y2="220"/>
    <rect x="350" y="80" width="20" height="140"/>
    <line x1="370" y1="150" x2="450" y2="150"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="240" y="65">p, V, T</text>
    <text x="455" y="155">F</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Уравнение Менделеева–Клапейрона связывает давление, объём и абсолютную температуру идеального газа. Из него получают газовые законы для изотермического, изохорного и изобарного процессов.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Произведение давления на объём пропорционально температуре: pV = νRT.",
    blocks: [
      {
        t: "p",
        text: "Для 1 моль газа при 300 К: pV = 8,31 · 300 = 2493 Дж.",
      },
      {
        t: "p",
        text: "Если нагреть газ, произведение pV растёт.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Один моль идеального газа при температуре \(300\) К (\(R=8{,}31\) Дж/(моль·К)). Найдите произведение \(pV\).`,
      steps: [
        {
          text: String.raw`\(pV=\nu RT\).`,
          why: "Уравнение состояния.",
        },
        {
          text: String.raw`\(pV=8{,}31\cdot300=2493\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "2493 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Два моля газа при температуре \(300\) К (\(R=8{,}31\)). Найдите \(pV\).`,
      steps: [
        {
          text: String.raw`\(pV=\nu RT\).`,
          why: "Уравнение состояния.",
        },
        {
          text: String.raw`\(pV=2\cdot8{,}31\cdot300=4986\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "4986 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Давление \(10^5\) Па, объём \(0{,}0246\) м³, количество вещества \(1\) моль. Найдите температуру (\(R=8{,}31\)).`,
      steps: [
        {
          text: String.raw`\(T=pV/(\nu R)\).`,
          why: "Выражение температуры.",
        },
        {
          text: String.raw`\(T=10^5\cdot0{,}0246/8{,}31\approx296\) К.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈296 К",
    },
  ],

  problems: [
    {
      id: "phmg-1",
      statement: String.raw`Один моль идеального газа при температуре \(300\) К (\(R=8{,}31\) Дж/(моль·К)). Найдите произведение \(pV\).`,
      hints: [
        String.raw`\(pV=\nu RT\).`,
        "Ответ 2493 Дж.",
      ],
      answer: "2493 Дж",
      check: ["2493", "2493Дж", "2493 Дж"],
      solution: [
        { t: "formula", latex: String.raw`pV=2493.` },
      ],
    },
    {
      id: "phmg-2",
      statement: String.raw`Два моля газа при температуре \(300\) К (\(R=8{,}31\)). Найдите \(pV\).`,
      hints: [
        String.raw`\(pV=2\cdot8{,}31\cdot300\).`,
        "Ответ 4986 Дж.",
      ],
      answer: "4986 Дж",
      check: ["4986", "4986Дж", "4986 Дж"],
      solution: [
        { t: "formula", latex: String.raw`pV=4986.` },
      ],
    },
    {
      id: "phmg-3",
      statement: "Температуру газа увеличили в 2 раза при постоянном объёме. Во сколько раз выросло давление?",
      hints: [
        "При V = const p ~ T.",
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "p", text: "При V = const давление пропорционально температуре." },
      ],
    },
    {
      id: "phmg-4",
      statement: "Объём газа увеличили в 3 раза при постоянной температуре. Во сколько раз уменьшилось давление?",
      hints: [
        "При T = const p ~ 1/V.",
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "p", text: "При T = const давление обратно пропорционально объёму." },
      ],
    },
    {
      id: "phmg-5",
      statement: String.raw`Три моля газа при температуре \(100\) К (\(R=8{,}31\)). Найдите \(pV\).`,
      hints: [
        String.raw`\(pV=3\cdot8{,}31\cdot100\).`,
        "Ответ 2493 Дж.",
      ],
      answer: "2493 Дж",
      check: ["2493", "2493Дж", "2493 Дж"],
      solution: [
        { t: "formula", latex: String.raw`pV=2493.` },
      ],
    },
    {
      id: "phmg-6",
      statement: String.raw`Два моля газа при температуре \(300\) К и объёме \(0{,}1\) м³. Найдите давление (\(R=8{,}31\)).`,
      hints: [
        String.raw`\(p=\nu RT/V\).`,
        String.raw`\(2\cdot8{,}31\cdot300/0{,}1=49860\).`,
      ],
      answer: "49860 Па",
      check: ["49860", "49860Па", "49860 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=49860.` },
      ],
    },
    {
      id: "phmg-7",
      statement: String.raw`Давление \(10^5\) Па, объём \(0{,}0246\) м³, количество вещества \(1\) моль. Найдите температуру (\(R=8{,}31\)).`,
      hints: [
        String.raw`\(T=pV/(\nu R)\).`,
        "Ответ ≈296 К.",
      ],
      answer: "≈296 К",
      check: ["296", "296К", "296 К"],
      solution: [
        { t: "formula", latex: String.raw`T\approx296.` },
      ],
    },
    {
      id: "phmg-8",
      statement: String.raw`Давление \(10^5\) Па, объём \(0{,}05\) м³, количество вещества \(2\) моль. Найдите температуру (\(R=8{,}31\)).`,
      hints: [
        String.raw`\(T=pV/(\nu R)\).`,
        "Ответ ≈300,8 К.",
      ],
      answer: "≈300,8 К",
      check: ["300.8", "300,8", "300.8К", "300,8 К"],
      solution: [
        { t: "formula", latex: String.raw`T\approx300{,}8.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают перевести температуру в кельвины.",
    "Путают количество вещества и массу.",
    "Неверно используют газовую постоянную.",
    "Путают давление в паскалях и килопаскалях.",
    "Считают, что pV зависит от массы газа при неизменном количестве вещества.",
    "Ошибаются в размерности объёма.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Уравнение состояния", String.raw`\(pV=\nu RT\)`],
      ["Через массу", String.raw`\(pV=\frac mM RT\)`],
      ["Через число молекул", String.raw`\(pV=NkT\)`],
      ["Через концентрацию", String.raw`\(p=nkT\)`],
      ["Газовая постоянная", String.raw`\(R=8{,}31\)`],
      ["Температура", String.raw`\(T=pV/(\nu R)\)`],
      ["Объём", String.raw`\(V=\nu RT/p\)`],
      ["Давление", String.raw`\(p=\nu RT/V\)`],
    ],
  },

  cards: [
    {
      id: "phmg-card-1",
      front: "Уравнение состояния газа?",
      back: "pV = νRT.",
    },
    {
      id: "phmg-card-2",
      front: "R = ?",
      back: "8,31 Дж/(моль·К).",
    },
    {
      id: "phmg-card-3",
      front: "Через концентрацию?",
      back: "p = nkT.",
    },
  ],

  related: ["phys-mol-mkt", "phys-mol-isoprocesses", "phys-thermo-first-law"],
};
