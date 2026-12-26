/* ============================================================
   Тема «Основные положения МКТ».
   Раздел: Молекулярно-кинетическая теория (физика).
   ============================================================ */

export default {
  id: "phys-mol-mkt",

  theory: [
    { t: "h", text: "Основные положения МКТ" },
    {
      t: "law",
      title: "Основные положения МКТ",
      statement: "Все тела состоят из частиц; частицы непрерывно и хаотически движутся; частицы взаимодействуют друг с другом.",
      formula: String.raw`m=\frac{M}{N_A}`,
      conditions: "Молекулярно-кинетическая теория.",
      meaning: "Эти положения объясняют строение и свойства вещества.",
    },
    {
      t: "definition",
      term: "Моль",
      text: "Количество вещества, содержащее столько же частиц, сколько атомов в 12 г углерода-12.",
    },
    {
      t: "definition",
      term: "Число Авогадро",
      text: "Число частиц в одном моле вещества.",
    },
    {
      t: "formula",
      latex: String.raw`N_A=6{,}02\cdot10^{23}`,
      caption: "Число Авогадро",
      variables: String.raw`\(N_A\) — число частиц в моле.`,
      conditions: "Любое вещество.",
      example: String.raw`\(1\) моль содержит \(6{,}02\cdot10^{23}\) частиц.`,
    },
    {
      t: "formula",
      latex: String.raw`m=M\nu`,
      caption: "Масса вещества",
      variables: String.raw`\(M\) — молярная масса, \(\nu\) — количество вещества.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(M=18\) г/моль, \(\nu=2\): \(m=36\) г.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac mM`,
      caption: "Количество вещества",
      variables: String.raw`\(m\) — масса, \(M\) — молярная масса.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(m=36\), \(M=18\): \(\nu=2\) моль.`,
    },
    {
      t: "formula",
      latex: String.raw`N=N_A\nu`,
      caption: "Число частиц",
      variables: String.raw`\(N\) — число молекул.`,
      conditions: "Количество вещества известно.",
      example: String.raw`\(\nu=2\): \(N=1{,}204\cdot10^{24}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{N}{N_A}`,
      caption: "Количество вещества через число частиц",
      variables: String.raw`\(N\) — число частиц.`,
      conditions: "Число частиц известно.",
      example: String.raw`\(N=6{,}02\cdot10^{23}\): \(\nu=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`m_0=\frac{M}{N_A}`,
      caption: "Масса одной молекулы",
      variables: String.raw`\(m_0\) — масса молекулы.`,
      conditions: "Молярная масса известна.",
      example: String.raw`\(M=0{,}018\), \(N_A=6{,}02\cdot10^{23}\): \(m_0\approx3\cdot10^{-26}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`M=m_0N_A`,
      caption: "Молярная масса",
      variables: String.raw`\(m_0\) — масса молекулы.`,
      conditions: "Масса молекулы известна.",
      example: String.raw`Молярная масса — масса одной молекулы на число Авогадро.`,
    },
    {
      t: "formula",
      latex: String.raw`N=\frac{N_A m}{M}`,
      caption: "Число частиц через массу",
      variables: String.raw`\(m\) — масса вещества.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(m=36\) г, \(M=18\) г/моль: \(N=1{,}204\cdot10^{24}\).`,
    },
    {
      t: "formula",
      latex: String.raw`m_0=\rho V_0`,
      caption: "Масса молекулы через плотность",
      variables: String.raw`\(\rho\) — плотность, \(V_0\) — объём молекулы.`,
      conditions: "Однородное вещество.",
      example: String.raw`Масса одной молекулы.`,
    },
    {
      t: "formula",
      latex: String.raw`d^3=V_0`,
      caption: "Оценка размера молекулы",
      variables: String.raw`\(d\) — диаметр молекулы.`,
      conditions: "Молекула считается кубиком.",
      example: String.raw`Размер молекулы порядка \(10^{-10}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`N=N_A\frac mM`,
      caption: "Число молекул",
      variables: String.raw`\(N\) — число частиц.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(N=6{,}02\cdot10^{23}\cdot2\).`,
    },
    {
      t: "law",
      title: "Броуновское движение и диффузия",
      statement: "Броуновское движение и диффузия подтверждают непрерывное хаотическое движение молекул.",
      formula: String.raw`m_0=\frac{M}{N_A}`,
      conditions: "Наблюдения в жидкости или газе.",
      meaning: "Частицы движутся хаотически и взаимодействуют.",
    },
    {
      t: "derivation",
      title: "Масса одной молекулы",
      open: true,
      blocks: [
        { t: "p", text: "В одном моле вещества содержится N_A молекул." },
        { t: "p", text: "Масса моля равна молярной массе M." },
        { t: "formula", latex: String.raw`m_0=\frac{M}{N_A}.` },
      ],
    },
    {
      t: "theorem",
      title: "Число молекул",
      statement: String.raw`Число молекул \(N=N_A\nu=N_A m/M\).`,
      conditions: "Чистое вещество.",
      proof: [
        { t: "p", text: String.raw`Количество вещества \(\nu=m/M\).` },
        { t: "p", text: String.raw`Число молекул \(N=N_A\nu\).` },
      ],
    },
    {
      t: "svg",
      title: "Молекулы в сосуде",
      caption: "Частицы хаотически движутся и взаимодействуют.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Молекулы в сосуде">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="50" width="360" height="180"/>
    <circle cx="170" cy="100" r="8"/>
    <circle cx="240" cy="150" r="8"/>
    <circle cx="300" cy="90" r="8"/>
    <circle cx="360" cy="160" r="8"/>
    <circle cx="410" cy="110" r="8"/>
    <circle cx="200" cy="190" r="8"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="250" y="260">молекулы</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "МКТ объясняет свойства вещества движением и взаимодействием молекул. Количество вещества измеряют в молях, а число молекул — через число Авогадро.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Все тела состоят из молекул. Молекулы движутся и взаимодействуют. Моль — это порция из 6,02·10²³ частиц.",
    blocks: [
      {
        t: "p",
        text: "Вода: молярная масса 18 г/моль, значит 2 моль весят 36 г.",
      },
      {
        t: "p",
        text: "В одном моле 6,02·10²³ молекул.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Молярная масса воды \(18\) г/моль. Найдите массу \(2\) моль воды.`,
      steps: [
        {
          text: String.raw`\(m=M\nu\).`,
          why: "Формула массы.",
        },
        {
          text: String.raw`\(m=18\cdot2=36\) г.`,
          why: "Вычисление.",
        },
      ],
      answer: "36 г",
    },
    {
      title: "Средний пример",
      statement: String.raw`Масса углекислого газа \(44\) г, молярная масса \(44\) г/моль. Сколько это молей?`,
      steps: [
        {
          text: String.raw`\(\nu=m/M\).`,
          why: "Количество вещества.",
        },
        {
          text: String.raw`\(\nu=44/44=1\) моль.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 моль",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Сколько молекул содержится в \(2\) моль вещества?`,
      steps: [
        {
          text: String.raw`\(N=N_A\nu\).`,
          why: "Число частиц.",
        },
        {
          text: String.raw`\(N=6{,}02\cdot10^{23}\cdot2=1{,}204\cdot10^{24}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "1,204·10²⁴",
    },
  ],

  problems: [
    {
      id: "phmm-1",
      statement: String.raw`Молярная масса воды \(18\) г/моль. Найдите массу \(2\) моль воды.`,
      hints: [
        String.raw`\(m=M\nu\).`,
        "Ответ 36 г.",
      ],
      answer: "36 г",
      check: ["36", "36г", "36 г"],
      solution: [
        { t: "formula", latex: String.raw`m=36.` },
      ],
    },
    {
      id: "phmm-2",
      statement: String.raw`Молярная масса кислорода \(32\) г/моль. Найдите массу \(0{,}5\) моль кислорода.`,
      hints: [
        String.raw`\(m=32\cdot0{,}5\).`,
        "Ответ 16 г.",
      ],
      answer: "16 г",
      check: ["16", "16г", "16 г"],
      solution: [
        { t: "formula", latex: String.raw`m=16.` },
      ],
    },
    {
      id: "phmm-3",
      statement: String.raw`Масса углекислого газа \(44\) г, молярная масса \(44\) г/моль. Сколько это молей?`,
      hints: [
        String.raw`\(\nu=44/44\).`,
        "Ответ 1 моль.",
      ],
      answer: "1 моль",
      check: ["1", "1моль", "1 моль"],
      solution: [
        { t: "formula", latex: String.raw`\nu=1.` },
      ],
    },
    {
      id: "phmm-4",
      statement: String.raw`Молярная масса водорода \(2\) г/моль. Найдите массу \(3\) моль водорода.`,
      hints: [
        String.raw`\(m=2\cdot3\).`,
        "Ответ 6 г.",
      ],
      answer: "6 г",
      check: ["6", "6г", "6 г"],
      solution: [
        { t: "formula", latex: String.raw`m=6.` },
      ],
    },
    {
      id: "phmm-5",
      statement: String.raw`Масса вещества \(100\) г, молярная масса \(50\) г/моль. Найдите количество вещества.`,
      hints: [
        String.raw`\(\nu=100/50\).`,
        "Ответ 2 моль.",
      ],
      answer: "2 моль",
      check: ["2", "2моль", "2 моль"],
      solution: [
        { t: "formula", latex: String.raw`\nu=2.` },
      ],
    },
    {
      id: "phmm-6",
      statement: String.raw`Сколько молекул содержится в \(2\) моль вещества?`,
      hints: [
        String.raw`\(N=N_A\nu\).`,
        String.raw`\(6{,}02\cdot10^{23}\cdot2\).`,
      ],
      answer: "1,204·10²⁴",
      check: ["1.204e24", "1,204*10^24", "1.204*10^24", "1,204·10²⁴"],
      solution: [
        { t: "formula", latex: String.raw`N=1{,}204\cdot10^{24}.` },
      ],
    },
    {
      id: "phmm-7",
      statement: String.raw`Молярная масса \(0{,}018\) кг/моль. Найдите массу одной молекулы.`,
      hints: [
        String.raw`\(m_0=M/N_A\).`,
        String.raw`\(0{,}018/(6{,}02\cdot10^{23})\approx3\cdot10^{-26}\) кг.`,
      ],
      answer: "≈3·10⁻²⁶ кг",
      check: ["3e-26", "3*10^-26", "3·10⁻²⁶", "2.99e-26"],
      solution: [
        { t: "formula", latex: String.raw`m_0\approx3\cdot10^{-26}.` },
      ],
    },
    {
      id: "phmm-8",
      statement: String.raw`Сколько молекул содержится в \(0{,}5\) моль вещества?`,
      hints: [
        String.raw`\(N=N_A\nu\).`,
        String.raw`\(6{,}02\cdot10^{23}\cdot0{,}5\).`,
      ],
      answer: "3,01·10²³",
      check: ["3.01e23", "3,01*10^23", "3.01*10^23", "3,01·10²³"],
      solution: [
        { t: "formula", latex: String.raw`N=3{,}01\cdot10^{23}.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают молярную массу и массу молекулы.",
    "Забывают число Авогадро.",
    "Путают количество вещества и число молекул.",
    "Неверно переводят граммы в килограммы.",
    "Считают, что молекулы неподвижны.",
    "Путают броуновское движение и диффузию.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Масса", String.raw`\(m=M\nu\)`],
      ["Количество вещества", String.raw`\(\nu=m/M\)`],
      ["Число частиц", String.raw`\(N=N_A\nu\)`],
      ["Число Авогадро", String.raw`\(N_A=6{,}02\cdot10^{23}\)`],
      ["Масса молекулы", String.raw`\(m_0=M/N_A\)`],
      ["Молярная масса", String.raw`\(M=m_0N_A\)`],
      ["Через число частиц", String.raw`\(\nu=N/N_A\)`],
      ["Число частиц через массу", String.raw`\(N=N_A m/M\)`],
    ],
  },

  cards: [
    {
      id: "phmm-card-1",
      front: "Масса через молярную массу?",
      back: "m = Mν.",
    },
    {
      id: "phmm-card-2",
      front: "Количество вещества?",
      back: "ν = m/M.",
    },
    {
      id: "phmm-card-3",
      front: "Число Авогадро?",
      back: "6,02·10²³ частиц в моле.",
    },
  ],

  related: ["phys-mol-ideal-gas", "phys-mol-isoprocesses", "phys-stat-hydrostatics"],
};
