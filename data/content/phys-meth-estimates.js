/* ============================================================
   Тема «Оценки и порядок величин».
   Раздел: Методы научного познания (физика).
   ============================================================ */

export default {
  id: "phys-meth-estimates",

  theory: [
    { t: "h", text: "Оценки и порядок величин" },
    {
      t: "definition",
      term: "Оценка",
      text: "Приближённое вычисление величины без точных исходных данных.",
    },
    {
      t: "definition",
      term: "Порядок величины",
      text: "Степень числа десять, ближайшая к значению величины.",
    },
    {
      t: "law",
      title: "Оценки",
      statement: "Для оценки достаточно знать примерные значения и связи между величинами.",
      formula: String.raw`x\approx10^n`,
      conditions: "Оценка.",
      meaning: "Порядок величины показывает степень числа десять.",
    },
    {
      t: "law",
      title: "Порядок величины",
      statement: "Порядок величины числа равен показателю степени десяти в его записи в стандартном виде.",
      formula: String.raw`N\approx N_A\frac mM`,
      conditions: "Оценка числа частиц.",
      meaning: "Позволяет быстро сравнивать величины.",
    },
    {
      t: "formula",
      latex: String.raw`x\approx10^n`,
      caption: "Порядок величины",
      variables: String.raw`\(n\) — показатель степени.`,
      conditions: "Оценка.",
      example: String.raw`\(3{,}2\cdot10^4\): порядок \(10^4\).`,
    },
    {
      t: "formula",
      latex: String.raw`N\approx N_A\frac mM`,
      caption: "Число частиц",
      variables: String.raw`\(m\) — масса, \(M\) — молярная масса.`,
      conditions: "Оценка.",
      example: String.raw`\(18\) г воды: \(N\approx6{,}02\cdot10^{23}\).`,
    },
    {
      t: "formula",
      latex: String.raw`V\approx l^3`,
      caption: "Объём куба",
      variables: String.raw`\(l\) — ребро.`,
      conditions: "Оценка.",
      example: String.raw`\(l=2\): \(V=8\).`,
    },
    {
      t: "formula",
      latex: String.raw`S\approx4\pi R^2`,
      caption: "Площадь поверхности шара",
      variables: String.raw`\(R\) — радиус.`,
      conditions: "Оценка.",
      example: String.raw`Площадь поверхности сферы.`,
    },
    {
      t: "formula",
      latex: String.raw`V=\frac{4\pi R^3}{3}`,
      caption: "Объём шара",
      variables: String.raw`\(R\) — радиус.`,
      conditions: "Оценка.",
      example: String.raw`Объём шара.`,
    },
    {
      t: "formula",
      latex: String.raw`t\approx\frac sv`,
      caption: "Время движения",
      variables: String.raw`\(s\) — путь, \(v\) — скорость.`,
      conditions: "Оценка.",
      example: String.raw`\(s=100\), \(v=10\): \(t=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`m\approx\rho V`,
      caption: "Масса",
      variables: String.raw`\(\rho\) — плотность, \(V\) — объём.`,
      conditions: "Оценка.",
      example: String.raw`\(m=\rho V\).`,
    },
    {
      t: "formula",
      latex: String.raw`N_A\approx6{,}02\cdot10^{23}`,
      caption: "Число Авогадро",
      variables: String.raw`\(N_A\) — постоянная.`,
      conditions: "Моль.",
      example: String.raw`\(N_A\approx6{,}02\cdot10^{23}\) моль⁻¹.`,
    },
    {
      t: "formula",
      latex: String.raw`m_0\approx1{,}66\cdot10^{-27}`,
      caption: "Атомная единица массы",
      variables: String.raw`\(m_0\) — масса 1 а.е.м.`,
      conditions: "СИ.",
      example: String.raw`\(m_0\approx1{,}66\cdot10^{-27}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`c\approx3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "derivation",
      title: "Оценка числа частиц",
      open: true,
      blocks: [
        { t: "p", text: "Число молей равно m/M." },
        { t: "formula", latex: String.raw`\nu=\frac mM.` },
        { t: "formula", latex: String.raw`N=N_A\nu.` },
      ],
    },
    {
      t: "theorem",
      title: "Порядок величины",
      statement: "Порядок величины числа равен показателю степени десяти в стандартном виде.",
      conditions: "Оценка.",
      proof: [
        { t: "p", text: "Число записывают как a·10^n, где 1 ≤ a < 10." },
        { t: "p", text: "Показатель n и есть порядок величины." },
      ],
    },
    {
      t: "svg",
      title: "Порядок величины",
      caption: "Степени числа десять позволяют оценивать масштабы.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Порядок величины">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="480" y2="140"/>
    <line x1="130" y1="110" x2="130" y2="170"/>
    <line x1="230" y1="110" x2="230" y2="170"/>
    <line x1="330" y1="110" x2="330" y2="170"/>
    <line x1="430" y1="110" x2="430" y2="170"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="115" y="195">10⁻⁶</text>
    <text x="205" y="195">10⁻³</text>
    <text x="305" y="195">1</text>
    <text x="405" y="195">10³</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Оценка и порядок величины нужны для быстрой проверки результатов. Они позволяют понять, правдоподобен ли ответ.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Оценка — это быстрый приближённый расчёт.",
    blocks: [
      {
        t: "p",
        text: "Порядок величины числа 32000 — 10⁴.",
      },
      {
        t: "p",
        text: "В 18 г воды около 6·10²³ молекул.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Определите порядок величины \(3{,}2\cdot10^4\).`,
      steps: [
        {
          text: String.raw`Запись \(a\cdot10^n\).`,
          why: "Стандартный вид.",
        },
        {
          text: String.raw`Порядок \(10^4\).`,
          why: "Показатель степени.",
        },
      ],
      answer: "10⁴",
    },
    {
      title: "Средний пример",
      statement: String.raw`Ребро куба \(2\) м. Найдите объём.`,
      steps: [
        {
          text: String.raw`\(V=l^3\).`,
          why: "Формула объёма.",
        },
        {
          text: String.raw`\(V=8\) м³.`,
          why: "Вычисление.",
        },
      ],
      answer: "8 м³",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Масса воды \(18\) г, \(M=18\) г/моль. Найдите число молекул.`,
      steps: [
        {
          text: String.raw`\(N=N_A m/M\).`,
          why: "Формула числа частиц.",
        },
        {
          text: String.raw`\(N\approx6{,}02\cdot10^{23}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "≈6,02·10²³",
    },
  ],

  problems: [
    {
      id: "phest-1",
      statement: String.raw`Определите порядок величины \(3{,}2\cdot10^4\).`,
      hints: [
        "Показатель степени десяти.",
        "Ответ 10⁴.",
      ],
      answer: "10⁴",
      check: ["1e4", "10^4", "10⁴"],
      solution: [
        { t: "p", text: "Порядок 10⁴." },
      ],
    },
    {
      id: "phest-2",
      statement: String.raw`Ребро куба \(2\) м. Найдите объём.`,
      hints: [
        String.raw`\(V=l^3\).`,
        "Ответ 8 м³.",
      ],
      answer: "8 м³",
      check: ["8", "8м³", "8 м³"],
      solution: [
        { t: "formula", latex: String.raw`V=8.` },
      ],
    },
    {
      id: "phest-3",
      statement: String.raw`Масса воды \(18\) г, \(M=18\) г/моль. Найдите число молекул.`,
      hints: [
        String.raw`\(N=N_A m/M\).`,
        "Ответ ≈6,02·10²³.",
      ],
      answer: "≈6,02·10²³",
      check: ["6.02e23", "6,02e23", "6.02*10^23", "6,02·10²³"],
      solution: [
        { t: "formula", latex: String.raw`N\approx6{,}02\cdot10^{23}.` },
      ],
    },
    {
      id: "phest-4",
      statement: String.raw`Определите порядок величины \(7{,}8\cdot10^5\).`,
      hints: [
        "Показатель степени.",
        "Ответ 10⁵.",
      ],
      answer: "10⁵",
      check: ["1e5", "10^5", "10⁵"],
      solution: [
        { t: "p", text: "Порядок 10⁵." },
      ],
    },
    {
      id: "phest-5",
      statement: String.raw`Ребро куба \(3\) м. Найдите объём.`,
      hints: [
        String.raw`\(3^3\).`,
        "Ответ 27 м³.",
      ],
      answer: "27 м³",
      check: ["27", "27м³", "27 м³"],
      solution: [
        { t: "formula", latex: String.raw`V=27.` },
      ],
    },
    {
      id: "phest-6",
      statement: String.raw`Путь \(60\) м, скорость \(10\) м/с. Найдите время.`,
      hints: [
        String.raw`\(t=s/v\).`,
        "Ответ 6 с.",
      ],
      answer: "6 с",
      check: ["6", "6с", "6 с"],
      solution: [
        { t: "formula", latex: String.raw`t=6.` },
      ],
    },
    {
      id: "phest-7",
      statement: String.raw`Плотность \(2\) кг/м³, объём \(1\) м³. Найдите массу.`,
      hints: [
        String.raw`\(m=\rho V\).`,
        "Ответ 2 кг.",
      ],
      answer: "2 кг",
      check: ["2", "2кг", "2 кг"],
      solution: [
        { t: "formula", latex: String.raw`m=2.` },
      ],
    },
    {
      id: "phest-8",
      statement: String.raw`Определите порядок величины \(4{,}5\cdot10^{-3}\).`,
      hints: [
        "Показатель степени.",
        "Ответ 10⁻³.",
      ],
      answer: "10⁻³",
      check: ["1e-3", "10^-3", "10⁻³"],
      solution: [
        { t: "p", text: "Порядок 10⁻³." },
      ],
    },
  ],

  commonMistakes: [
    "Считают порядок равным самой величине.",
    "Неверно записывают число в стандартном виде.",
    "Путают оценку и точное значение.",
    "Забывают единицы измерения.",
    "Ошибаются в степенях числа 10.",
    "Путают массу и число частиц.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Порядок величины", String.raw`\(x\approx10^n\)`],
      ["Число частиц", String.raw`\(N\approx N_A m/M\)`],
      ["Объём куба", String.raw`\(V\approx l^3\)`],
      ["Площадь сферы", String.raw`\(S\approx4\pi R^2\)`],
      ["Объём шара", String.raw`\(V=4\pi R^3/3\)`],
      ["Время", String.raw`\(t\approx s/v\)`],
      ["Масса", String.raw`\(m\approx\rho V\)`],
      ["Число Авогадро", String.raw`\(N_A\approx6{,}02\cdot10^{23}\)`],
    ],
  },

  cards: [
    {
      id: "phest-card-1",
      front: "Порядок величины?",
      back: "Показатель степени десяти в стандартном виде.",
    },
    {
      id: "phest-card-2",
      front: "Оценка числа частиц?",
      back: "N ≈ N_A·m/M.",
    },
    {
      id: "phest-card-3",
      front: "Число Авогадро?",
      back: "≈6,02·10²³ моль⁻¹.",
    },
  ],

  related: ["phys-meth-graphs", "phys-meth-units", "phys-meth-errors"],
};
