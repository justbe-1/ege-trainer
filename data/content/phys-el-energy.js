/* ============================================================
   Тема «Энергия электрического поля».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-energy",

  theory: [
    { t: "h", text: "Энергия конденсатора" },
    {
      t: "definition",
      term: "Энергия конденсатора",
      text: "Энергия электрического поля, сосредоточенная между обкладками заряженного конденсатора.",
    },
    {
      t: "law",
      title: "Энергия конденсатора",
      statement: "Энергия заряженного конденсатора пропорциональна его ёмкости и квадрату напряжения.",
      formula: String.raw`W=\frac{CU^2}{2}`,
      conditions: "Заряженный конденсатор.",
      meaning: "Энергия сосредоточена в электрическом поле.",
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{CU^2}{2}`,
      caption: "Энергия конденсатора",
      variables: String.raw`\(C\) — ёмкость, \(U\) — напряжение.`,
      conditions: "Конденсатор.",
      example: String.raw`\(C=2\) мкФ, \(U=100\) В: \(W=0{,}01\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{qU}{2}`,
      caption: "Через заряд и напряжение",
      variables: String.raw`\(q\) — заряд.`,
      conditions: "Конденсатор.",
      example: String.raw`\(q=10\) мкКл, \(U=100\) В: \(W=0{,}0005\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{q^2}{2C}`,
      caption: "Через заряд и ёмкость",
      variables: String.raw`\(q\) — заряд.`,
      conditions: "Конденсатор.",
      example: String.raw`\(q=20\) мкКл, \(C=2\) мкФ: \(W=10^{-4}\) Дж.`,
    },
    { t: "h", text: "Энергия электрического поля" },
    {
      t: "definition",
      term: "Объёмная плотность энергии",
      text: "Энергия электрического поля, приходящаяся на единицу объёма.",
    },
    {
      t: "formula",
      latex: String.raw`w=\frac{\varepsilon_0\varepsilon E^2}{2}`,
      caption: "Объёмная плотность энергии",
      variables: String.raw`\(w\) — плотность энергии, \(E\) — напряжённость.`,
      conditions: "Электрическое поле.",
      example: String.raw`\(E=1000\): \(w\approx4{,}425\cdot10^{-6}\) Дж/м³.`,
    },
    {
      t: "formula",
      latex: String.raw`W=wV`,
      caption: "Энергия поля",
      variables: String.raw`\(V\) — объём поля.`,
      conditions: "Однородное поле.",
      example: String.raw`Энергия через плотность.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{\varepsilon_0\varepsilon E^2V}{2}`,
      caption: "Через напряжённость",
      variables: String.raw`\(V\) — объём.`,
      conditions: "Однородное поле.",
      example: String.raw`Энергия поля конденсатора.`,
    },
    {
      t: "formula",
      latex: String.raw`U=\sqrt{\frac{2W}{C}}`,
      caption: "Напряжение",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Конденсатор.",
      example: String.raw`\(W=0{,}01\), \(C=2\cdot10^{-6}\): \(U=100\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`C=\frac{2W}{U^2}`,
      caption: "Ёмкость",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Конденсатор.",
      example: String.raw`Ёмкость через энергию.`,
    },
    {
      t: "formula",
      latex: String.raw`q=\sqrt{2WC}`,
      caption: "Заряд",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Конденсатор.",
      example: String.raw`Заряд через энергию.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\sqrt{\frac{2w}{\varepsilon_0\varepsilon}}`,
      caption: "Напряжённость",
      variables: String.raw`\(w\) — плотность энергии.`,
      conditions: "Электрическое поле.",
      example: String.raw`Напряжённость через плотность.`,
    },
    {
      t: "law",
      title: "Энергия электрического поля",
      statement: "Энергия поля пропорциональна квадрату напряжённости и объёму, где поле существует.",
      formula: String.raw`W=\frac{\varepsilon_0\varepsilon E^2V}{2}`,
      conditions: "Однородное поле.",
      meaning: "Плотность энергии зависит от поля.",
    },
    {
      t: "derivation",
      title: "Энергия конденсатора",
      open: true,
      blocks: [
        { t: "p", text: "При зарядке конденсатора напряжение растёт от 0 до U." },
        { t: "p", text: "Среднее напряжение равно U/2." },
        { t: "p", text: "Работа зарядки: A = qU/2." },
        { t: "formula", latex: String.raw`W=\frac{qU}{2}=\frac{CU^2}{2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Энергия конденсатора",
      statement: String.raw`\(W=CU^2/2=qU/2=q^2/(2C)\).`,
      conditions: "Заряженный конденсатор.",
      proof: [
        { t: "p", text: "Работа зарядки равна площади под графиком q(U)." },
        { t: "p", text: "Она равна qU/2." },
      ],
    },
    {
      t: "svg",
      title: "Энергия поля конденсатора",
      caption: "Энергия сосредоточена в электрическом поле между обкладками.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Энергия поля конденсатора">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="150" y="70" width="20" height="140"/>
    <rect x="390" y="70" width="20" height="140"/>
    <line x1="170" y1="100" x2="390" y2="100"/>
    <line x1="170" y1="140" x2="390" y2="140"/>
    <line x1="170" y1="180" x2="390" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="260" y="55">W</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Энергия заряженного конденсатора равна CU²/2. Электрическое поле обладает объёмной плотностью энергии w = ε₀εE²/2.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Заряженный конденсатор хранит энергию в электрическом поле.",
    blocks: [
      {
        t: "p",
        text: "Энергия конденсатора: W = CU²/2.",
      },
      {
        t: "p",
        text: "Плотность энергии поля: w = ε₀εE²/2.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Ёмкость \(2\) мкФ, напряжение \(100\) В. Найдите энергию конденсатора.`,
      steps: [
        {
          text: String.raw`\(W=CU^2/2\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(W=2\cdot10^{-6}\cdot10000/2=0{,}01\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,01 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Заряд \(10\) мкКл, напряжение \(100\) В. Найдите энергию.`,
      steps: [
        {
          text: String.raw`\(W=qU/2\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(W=10\cdot10^{-6}\cdot100/2=0{,}0005\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,0005 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Напряжённость поля \(1000\) В/м. Найдите объёмную плотность энергии.`,
      steps: [
        {
          text: String.raw`\(w=\varepsilon_0E^2/2\).`,
          why: "Формула плотности.",
        },
        {
          text: String.raw`\(w\approx4{,}425\cdot10^{-6}\) Дж/м³.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈4,425·10⁻⁶ Дж/м³",
    },
  ],

  problems: [
    {
      id: "phele-1",
      statement: String.raw`Ёмкость \(2\) мкФ, напряжение \(100\) В. Найдите энергию конденсатора.`,
      hints: [
        String.raw`\(W=CU^2/2\).`,
        "Ответ 0,01 Дж.",
      ],
      answer: "0,01 Дж",
      check: ["0.01", "0,01", "0.01Дж", "0,01 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=0{,}01.` },
      ],
    },
    {
      id: "phele-2",
      statement: String.raw`Заряд \(10\) мкКл, напряжение \(100\) В. Найдите энергию.`,
      hints: [
        String.raw`\(W=qU/2\).`,
        "Ответ 0,0005 Дж.",
      ],
      answer: "0,0005 Дж",
      check: ["0.0005", "0,0005", "0.0005Дж", "0,0005 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=0{,}0005.` },
      ],
    },
    {
      id: "phele-3",
      statement: String.raw`Напряжённость поля \(1000\) В/м. Найдите объёмную плотность энергии.`,
      hints: [
        String.raw`\(w=\varepsilon_0E^2/2\).`,
        "Ответ ≈4,425·10⁻⁶ Дж/м³.",
      ],
      answer: "≈4,425·10⁻⁶ Дж/м³",
      check: ["4.425e-6", "4,425*10^-6", "4.425*10^-6", "4,425·10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`w\approx4{,}425\cdot10^{-6}.` },
      ],
    },
    {
      id: "phele-4",
      statement: String.raw`Ёмкость \(1\) мкФ, напряжение \(200\) В. Найдите энергию.`,
      hints: [
        String.raw`\(W=1\cdot10^{-6}\cdot40000/2\).`,
        "Ответ 0,02 Дж.",
      ],
      answer: "0,02 Дж",
      check: ["0.02", "0,02", "0.02Дж", "0,02 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=0{,}02.` },
      ],
    },
    {
      id: "phele-5",
      statement: String.raw`Заряд \(20\) мкКл, напряжение \(50\) В. Найдите энергию.`,
      hints: [
        String.raw`\(W=20\cdot10^{-6}\cdot50/2\).`,
        "Ответ 0,0005 Дж.",
      ],
      answer: "0,0005 Дж",
      check: ["0.0005", "0,0005", "0.0005Дж", "0,0005 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=0{,}0005.` },
      ],
    },
    {
      id: "phele-6",
      statement: String.raw`Напряжённость поля \(2000\) В/м. Найдите объёмную плотность энергии.`,
      hints: [
        String.raw`\(w=\varepsilon_0E^2/2\).`,
        "Ответ ≈1,77·10⁻⁵ Дж/м³.",
      ],
      answer: "≈1,77·10⁻⁵ Дж/м³",
      check: ["1.77e-5", "1,77*10^-5", "1.77*10^-5", "1,77·10⁻⁵"],
      solution: [
        { t: "formula", latex: String.raw`w\approx1{,}77\cdot10^{-5}.` },
      ],
    },
    {
      id: "phele-7",
      statement: String.raw`Энергия \(0{,}01\) Дж, ёмкость \(2\) мкФ. Найдите напряжение.`,
      hints: [
        String.raw`\(U=\sqrt{2W/C}\).`,
        "Ответ 100 В.",
      ],
      answer: "100 В",
      check: ["100", "100В", "100 В"],
      solution: [
        { t: "formula", latex: String.raw`U=100.` },
      ],
    },
    {
      id: "phele-8",
      statement: String.raw`Заряд \(20\) мкКл, ёмкость \(2\) мкФ. Найдите энергию.`,
      hints: [
        String.raw`\(W=q^2/(2C)\).`,
        "Ответ 10⁻⁴ Дж.",
      ],
      answer: "10⁻⁴ Дж",
      check: ["1e-4", "0.0001", "0,0001", "10^-4", "10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`W=10^{-4}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают коэффициент 1/2.",
    "Путают заряд и напряжение.",
    "Не переводят микрофарады в фарады.",
    "Считают, что энергия зависит только от заряда.",
    "Путают энергию и плотность энергии.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия конденсатора", String.raw`\(W=CU^2/2\)`],
      ["Через заряд", String.raw`\(W=qU/2\)`],
      ["Через заряд и ёмкость", String.raw`\(W=q^2/(2C)\)`],
      ["Плотность энергии", String.raw`\(w=\varepsilon_0\varepsilon E^2/2\)`],
      ["Энергия поля", String.raw`\(W=wV\)`],
      ["Напряжение", String.raw`\(U=\sqrt{2W/C}\)`],
      ["Ёмкость", String.raw`\(C=2W/U^2\)`],
      ["Заряд", String.raw`\(q=\sqrt{2WC}\)`],
    ],
  },

  cards: [
    {
      id: "phele-card-1",
      front: "Энергия конденсатора?",
      back: "W = CU²/2.",
    },
    {
      id: "phele-card-2",
      front: "Плотность энергии поля?",
      back: "w = ε₀εE²/2.",
    },
    {
      id: "phele-card-3",
      front: "Энергия через заряд?",
      back: "W = q²/(2C).",
    },
  ],

  related: ["phys-el-capacitors", "phys-el-field", "phys-el-work"],
};
