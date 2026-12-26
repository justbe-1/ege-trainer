/* ============================================================
   Тема «Принцип суперпозиции».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-superposition",

  theory: [
    { t: "h", text: "Принцип суперпозиции" },
    {
      t: "definition",
      term: "Принцип суперпозиции",
      text: "Напряжённость поля системы зарядов равна векторной сумме напряжённостей полей отдельных зарядов.",
    },
    {
      t: "law",
      title: "Принцип суперпозиции",
      statement: "Поле системы зарядов в каждой точке равно векторной сумме полей, создаваемых каждым зарядом в отдельности.",
      formula: String.raw`\vec E=\sum\vec E_i`,
      conditions: "Система точечных зарядов.",
      meaning: "Поля складываются векторно, с учётом направлений.",
    },
    {
      t: "formula",
      latex: String.raw`\vec E=\sum\vec E_i`,
      caption: "Суперпозиция полей",
      variables: String.raw`\(\vec E_i\) — поля отдельных зарядов.`,
      conditions: "Система зарядов.",
      example: String.raw`Поля складываются как векторы.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\sqrt{E_1^2+E_2^2}`,
      caption: "Перпендикулярные поля",
      variables: String.raw`\(E_1,E_2\) — напряжённости.`,
      conditions: "Векторы перпендикулярны.",
      example: String.raw`\(E_1=3\), \(E_2=4\): \(E=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=|E_1-E_2|`,
      caption: "Противоположные поля",
      variables: String.raw`\(E_1,E_2\) — напряжённости.`,
      conditions: "Векторы направлены в противоположные стороны.",
      example: String.raw`\(E_1=5\), \(E_2=2\): \(E=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=E_1+E_2`,
      caption: "Одинаково направленные поля",
      variables: String.raw`\(E_1,E_2\) — напряжённости.`,
      conditions: "Векторы направлены в одну сторону.",
      example: String.raw`\(E_1=5\), \(E_2=2\): \(E=7\).`,
    },
    {
      t: "formula",
      latex: String.raw`E_x=\sum E_{ix}`,
      caption: "Проекция на ось Ox",
      variables: String.raw`\(E_{ix}\) — проекции полей.`,
      conditions: "Система зарядов.",
      example: String.raw`Сумма проекций.`,
    },
    {
      t: "formula",
      latex: String.raw`E_y=\sum E_{iy}`,
      caption: "Проекция на ось Oy",
      variables: String.raw`\(E_{iy}\) — проекции полей.`,
      conditions: "Система зарядов.",
      example: String.raw`Сумма проекций.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\sqrt{E_x^2+E_y^2}`,
      caption: "Модуль результирующего поля",
      variables: String.raw`\(E_x,E_y\) — проекции.`,
      conditions: "Сложение полей.",
      example: String.raw`Модуль через проекции.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\sum\varphi_i`,
      caption: "Суперпозиция потенциалов",
      variables: String.raw`\(\varphi_i\) — потенциалы отдельных зарядов.`,
      conditions: "Система зарядов.",
      example: String.raw`\(50+20=70\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`E=k\frac q{r^2}`,
      caption: "Поле точечного заряда",
      variables: String.raw`\(q\) — заряд, \(r\) — расстояние.`,
      conditions: "Вакуум.",
      example: String.raw`Поле заряда.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=k\frac qr`,
      caption: "Потенциал точечного заряда",
      variables: String.raw`\(q\) — заряд, \(r\) — расстояние.`,
      conditions: "Вакуум.",
      example: String.raw`Потенциал заряда.`,
    },
    {
      t: "law",
      title: "Сложение потенциалов",
      statement: "Потенциал поля системы зарядов равен алгебраической сумме потенциалов отдельных зарядов.",
      formula: String.raw`\varphi=\sum\varphi_i`,
      conditions: "Система зарядов.",
      meaning: "В отличие от напряжённости, потенциал — скаляр.",
    },
    {
      t: "derivation",
      title: "Перпендикулярные поля",
      open: true,
      blocks: [
        { t: "p", text: "Векторы E₁ и E₂ перпендикулярны." },
        { t: "p", text: "По теореме Пифагора для векторов:" },
        { t: "formula", latex: String.raw`E=\sqrt{E_1^2+E_2^2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Принцип суперпозиции",
      statement: String.raw`\(\vec E=\sum\vec E_i\), \(\varphi=\sum\varphi_i\).`,
      conditions: "Система зарядов.",
      proof: [
        { t: "p", text: "Напряжённость — вектор, потенциал — скаляр." },
        { t: "p", text: "Поля складываются векторно, потенциалы — алгебраически." },
      ],
    },
    {
      t: "svg",
      title: "Сложение полей",
      caption: "Результирующее поле — векторная сумма полей отдельных зарядов.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сложение полей">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="180" y1="140" x2="280" y2="140"/>
    <line x1="280" y1="140" x2="280" y2="40"/>
    <line x1="180" y1="140" x2="280" y2="40"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="155">E₁</text>
    <text x="290" y="50">E₂</text>
    <text x="230" y="80">E</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Принцип суперпозиции позволяет находить поле системы зарядов: напряжённости складываются векторно, а потенциалы — алгебраически.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Поля от разных зарядов складываются как векторы.",
    blocks: [
      {
        t: "p",
        text: "Перпендикулярные поля 3 и 4 В/м дают 5 В/м.",
      },
      {
        t: "p",
        text: "Потенциалы складываются обычными числами.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Два перпендикулярных поля \(3\) В/м и \(4\) В/м. Найдите результирующую напряжённость.`,
      steps: [
        {
          text: String.raw`\(E=\sqrt{E_1^2+E_2^2}\).`,
          why: "Перпендикулярные поля.",
        },
        {
          text: String.raw`\(E=\sqrt{9+16}=5\) В/м.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 В/м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Два одинаково направленных поля \(5\) В/м и \(2\) В/м. Найдите результирующую.`,
      steps: [
        {
          text: String.raw`\(E=E_1+E_2\).`,
          why: "Одинаковое направление.",
        },
        {
          text: String.raw`\(E=7\) В/м.`,
          why: "Вычисление.",
        },
      ],
      answer: "7 В/м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Потенциалы \(50\) В и \(20\) В. Найдите суммарный потенциал.`,
      steps: [
        {
          text: String.raw`\(\varphi=\varphi_1+\varphi_2\).`,
          why: "Сложение потенциалов.",
        },
        {
          text: String.raw`\(\varphi=70\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "70 В",
    },
  ],

  problems: [
    {
      id: "phels-1",
      statement: String.raw`Два перпендикулярных поля \(3\) В/м и \(4\) В/м. Найдите результирующую напряжённость.`,
      hints: [
        String.raw`\(E=\sqrt{E_1^2+E_2^2}\).`,
        "Ответ 5 В/м.",
      ],
      answer: "5 В/м",
      check: ["5", "5В/м", "5 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=5.` },
      ],
    },
    {
      id: "phels-2",
      statement: String.raw`Два одинаково направленных поля \(5\) В/м и \(2\) В/м. Найдите результирующую.`,
      hints: [
        String.raw`\(E=E_1+E_2\).`,
        "Ответ 7 В/м.",
      ],
      answer: "7 В/м",
      check: ["7", "7В/м", "7 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=7.` },
      ],
    },
    {
      id: "phels-3",
      statement: String.raw`Потенциалы \(50\) В и \(20\) В. Найдите суммарный потенциал.`,
      hints: [
        String.raw`\(\varphi=\varphi_1+\varphi_2\).`,
        "Ответ 70 В.",
      ],
      answer: "70 В",
      check: ["70", "70В", "70 В"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=70.` },
      ],
    },
    {
      id: "phels-4",
      statement: String.raw`Два перпендикулярных поля \(6\) В/м и \(8\) В/м. Найдите результирующую напряжённость.`,
      hints: [
        String.raw`\(\sqrt{36+64}\).`,
        "Ответ 10 В/м.",
      ],
      answer: "10 В/м",
      check: ["10", "10В/м", "10 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=10.` },
      ],
    },
    {
      id: "phels-5",
      statement: String.raw`Два противоположно направленных поля \(10\) В/м и \(4\) В/м. Найдите модуль результирующего поля.`,
      hints: [
        String.raw`\(E=|E_1-E_2|\).`,
        "Ответ 6 В/м.",
      ],
      answer: "6 В/м",
      check: ["6", "6В/м", "6 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=6.` },
      ],
    },
    {
      id: "phels-6",
      statement: String.raw`Потенциалы \(50\) В и \(20\) В. Найдите суммарный потенциал.`,
      hints: [
        String.raw`\(\varphi=50+20\).`,
        "Ответ 70 В.",
      ],
      answer: "70 В",
      check: ["70", "70В", "70 В"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=70.` },
      ],
    },
    {
      id: "phels-7",
      statement: String.raw`Два перпендикулярных поля \(3\) В/м и \(3\) В/м. Найдите результирующую напряжённость.`,
      hints: [
        String.raw`\(\sqrt{9+9}\).`,
        "Ответ ≈4,24 В/м.",
      ],
      answer: "≈4,24 В/м",
      check: ["4.24", "4,24", "4.24В/м", "4,24 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E\approx4{,}24.` },
      ],
    },
    {
      id: "phels-8",
      statement: String.raw`Два одинаково направленных поля \(8\) В/м и \(2\) В/м. Найдите результирующую.`,
      hints: [
        String.raw`\(8+2\).`,
        "Ответ 10 В/м.",
      ],
      answer: "10 В/м",
      check: ["10", "10В/м", "10 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=10.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают напряжённости как скаляры без учёта направления.",
    "Путают сложение полей и сложение потенциалов.",
    "Забывают, что потенциал может быть отрицательным.",
    "Не учитывают перпендикулярность полей.",
    "Считают, что поле системы равно сумме модулей.",
    "Ошибаются в проекциях.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Суперпозиция полей", String.raw`\(\vec E=\sum\vec E_i\)`],
      ["Перпендикулярные поля", String.raw`\(E=\sqrt{E_1^2+E_2^2}\)`],
      ["Противоположные", String.raw`\(E=|E_1-E_2|\)`],
      ["Одинаковые", String.raw`\(E=E_1+E_2\)`],
      ["Проекции", String.raw`\(E_x=\sum E_{ix}\), \(E_y=\sum E_{iy}\)`],
      ["Модуль", String.raw`\(E=\sqrt{E_x^2+E_y^2}\)`],
      ["Потенциалы", String.raw`\(\varphi=\sum\varphi_i\)`],
      ["Поле заряда", String.raw`\(E=kq/r^2\)`],
    ],
  },

  cards: [
    {
      id: "phels-card-1",
      front: "Принцип суперпозиции?",
      back: "Поля складываются векторно.",
    },
    {
      id: "phels-card-2",
      front: "Перпендикулярные поля?",
      back: "E = √(E₁² + E₂²).",
    },
    {
      id: "phels-card-3",
      front: "Потенциалы системы?",
      back: "Складываются алгебраически.",
    },
  ],

  related: ["phys-el-field", "phys-el-coulomb", "phys-el-work"],
};
