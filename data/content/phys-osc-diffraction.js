/* ============================================================
   Тема «Дифракция механических волн».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-diffraction",

  theory: [
    { t: "h", text: "Дифракция" },
    {
      t: "definition",
      term: "Дифракция",
      text: "Огибание волнами препятствий и распространение волн в область тени.",
    },
    {
      t: "law",
      title: "Дифракция",
      statement: "Дифракция наиболее заметна, когда размеры препятствия соизмеримы с длиной волны.",
      formula: String.raw`d\sim\lambda`,
      conditions: "Волна встречает препятствие.",
      meaning: "При d ≫ λ волна распространяется почти прямолинейно.",
    },
    {
      t: "formula",
      latex: String.raw`d\sim\lambda`,
      caption: "Условие наблюдения",
      variables: String.raw`\(d\) — размер препятствия, \(\lambda\) — длина волны.`,
      conditions: "Дифракция.",
      example: String.raw`\(d=1\), \(\lambda=1\): дифракция заметна.`,
    },
    {
      t: "formula",
      latex: String.raw`d\le\lambda`,
      caption: "Сильная дифракция",
      variables: String.raw`\(d\) — размер препятствия.`,
      conditions: "Препятствие не больше длины волны.",
      example: String.raw`Волна огибает препятствие.`,
    },
    {
      t: "formula",
      latex: String.raw`d\gg\lambda`,
      caption: "Прямолинейное распространение",
      variables: String.raw`\(d\) — размер препятствия.`,
      conditions: "Препятствие намного больше длины волны.",
      example: String.raw`Тень за препятствием.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\lambda\nu`,
      caption: "Скорость волны",
      variables: String.raw`\(\lambda\) — длина волны, \(\nu\) — частота.`,
      conditions: "Волна.",
      example: String.raw`\(2\cdot5=10\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac v\nu`,
      caption: "Длина волны",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "Волна.",
      example: String.raw`\(10/5=2\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Волна.",
      example: String.raw`\(\nu=5\): \(T=0{,}2\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=2\pi\nu`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Волна.",
      example: String.raw`\(\nu=5\): \(\omega=10\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=A\cos\left(\omega\left(t-\frac xv\right)\right)`,
      caption: "Уравнение волны",
      variables: String.raw`\(A\) — амплитуда, \(x\) — координата.`,
      conditions: "Плоская волна.",
      example: String.raw`Волна распространяется вдоль оси x.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{2\pi}{\lambda}`,
      caption: "Волновое число",
      variables: String.raw`\(k\) — волновое число.`,
      conditions: "Периодическая волна.",
      example: String.raw`\(\lambda=2\): \(k=\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\varphi=\frac{2\pi d}{\lambda}`,
      caption: "Разность фаз",
      variables: String.raw`\(d\) — разность хода.`,
      conditions: "Две волны.",
      example: String.raw`Связь разности фаз и разности хода.`,
    },
    {
      t: "law",
      title: "Принцип Гюйгенса",
      statement: "Каждая точка волновой поверхности является источником вторичных волн, а огибающая этих волн даёт новое положение волнового фронта.",
      formula: String.raw`d\sim\lambda`,
      conditions: "Распространение волн.",
      meaning: "Принцип объясняет дифракцию и отражение волн.",
    },
    {
      t: "derivation",
      title: "Условие дифракции",
      open: true,
      blocks: [
        { t: "p", text: "По принципу Гюйгенса каждая точка фронта — источник вторичных волн." },
        { t: "p", text: "Если препятствие сравнимо с длиной волны, вторичные волны заходят в область тени." },
        { t: "formula", latex: String.raw`d\sim\lambda.` },
      ],
    },
    {
      t: "theorem",
      title: "Условие наблюдения дифракции",
      statement: String.raw`Дифракция заметна при \(d\sim\lambda\) или \(d<\lambda\).`,
      conditions: "Волна встречает препятствие.",
      proof: [
        { t: "p", text: "При d ≫ λ волна распространяется прямолинейно." },
        { t: "p", text: "При d ~ λ вторичные волны огибают препятствие." },
      ],
    },
    {
      t: "svg",
      title: "Дифракция на препятствии",
      caption: "Волна огибает препятствие, если его размер сравним с длиной волны.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Дифракция на препятствии">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="60" x2="80" y2="220"/>
    <line x1="80" y1="120" x2="80" y2="160"/>
    <path d="M 100 140 Q 180 80 260 140"/>
    <path d="M 100 140 Q 180 200 260 140"/>
    <path d="M 260 140 Q 340 80 420 140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="70" y="50">d</text>
    <text x="400" y="175">волна</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Дифракция — огибание волнами препятствий. Она наблюдается, когда размер препятствия сравним с длиной волны; принцип Гюйгенса объясняет это явление.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Волна может огибать препятствие, если оно не намного больше длины волны.",
    blocks: [
      {
        t: "p",
        text: "Если препятствие размером с длину волны, волна заходит за него.",
      },
      {
        t: "p",
        text: "Если препятствие большое, волна проходит почти прямо.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Размер препятствия \(d=1\) м, длина волны \(\lambda=1\) м. Наблюдается ли дифракция?`,
      steps: [
        {
          text: String.raw`\(d\sim\lambda\).`,
          why: "Условие дифракции.",
        },
        {
          text: "Да, дифракция заметна.",
          why: "Размеры соизмеримы.",
        },
      ],
      answer: "Да",
    },
    {
      title: "Средний пример",
      statement: String.raw`Размер препятствия \(d=0{,}1\) м, длина волны \(\lambda=1\) м. Наблюдается ли дифракция?`,
      steps: [
        {
          text: String.raw`\(d<\lambda\).`,
          why: "Сильная дифракция.",
        },
        {
          text: "Да, волна огибает препятствие.",
          why: "Препятствие меньше длины волны.",
        },
      ],
      answer: "Да",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Размер препятствия \(d=10\) м, длина волны \(\lambda=1\) м. Наблюдается ли дифракция?`,
      steps: [
        {
          text: String.raw`\(d\gg\lambda\).`,
          why: "Условие прямолинейного распространения.",
        },
        {
          text: "Дифракция незначительна.",
          why: "Препятствие намного больше длины волны.",
        },
      ],
      answer: "Нет",
    },
  ],

  problems: [
    {
      id: "phosd-1",
      statement: String.raw`Размер препятствия \(d=1\) м, длина волны \(\lambda=1\) м. Наблюдается ли дифракция?`,
      hints: [
        String.raw`\(d\sim\lambda\).`,
        "Да.",
      ],
      answer: "Да",
      check: ["да", "наблюдается", "yes"],
      solution: [
        { t: "p", text: "Размеры соизмеримы, дифракция заметна." },
      ],
    },
    {
      id: "phosd-2",
      statement: String.raw`Размер препятствия \(d=0{,}1\) м, длина волны \(\lambda=1\) м. Наблюдается ли дифракция?`,
      hints: [
        String.raw`\(d<\lambda\).`,
        "Да.",
      ],
      answer: "Да",
      check: ["да", "наблюдается", "yes"],
      solution: [
        { t: "p", text: "Препятствие меньше длины волны, дифракция сильная." },
      ],
    },
    {
      id: "phosd-3",
      statement: String.raw`Размер препятствия \(d=10\) м, длина волны \(\lambda=1\) м. Наблюдается ли дифракция?`,
      hints: [
        String.raw`\(d\gg\lambda\).`,
        "Нет.",
      ],
      answer: "Нет",
      check: ["нет", "не наблюдается", "no"],
      solution: [
        { t: "p", text: "Препятствие намного больше длины волны, дифракция незначительна." },
      ],
    },
    {
      id: "phosd-4",
      statement: String.raw`Скорость волны \(10\) м/с, частота \(5\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=v/\nu\).`,
        "Ответ 2 м.",
      ],
      answer: "2 м",
      check: ["2", "2м", "2 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=2.` },
      ],
    },
    {
      id: "phosd-5",
      statement: String.raw`Длина волны \(2\) м, частота \(5\) Гц. Найдите скорость.`,
      hints: [
        String.raw`\(v=\lambda\nu\).`,
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=10.` },
      ],
    },
    {
      id: "phosd-6",
      statement: String.raw`Частота колебаний \(5\) Гц. Найдите период.`,
      hints: [
        String.raw`\(T=1/\nu\).`,
        "Ответ 0,2 с.",
      ],
      answer: "0,2 с",
      check: ["0.2", "0,2", "0.2с", "0,2 с"],
      solution: [
        { t: "formula", latex: String.raw`T=0{,}2.` },
      ],
    },
    {
      id: "phosd-7",
      statement: String.raw`Период колебаний \(0{,}5\) с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=1/T\).`,
        "Ответ 2 Гц.",
      ],
      answer: "2 Гц",
      check: ["2", "2Гц", "2 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=2.` },
      ],
    },
    {
      id: "phosd-8",
      statement: "При каком условии дифракция механических волн наиболее заметна?",
      hints: [
        "Размер препятствия сравним с длиной волны.",
        "d ~ λ.",
      ],
      answer: "Размер препятствия сравним с длиной волны",
      check: ["d ~ λ", "d~λ", "соизмерим", "сравним с длиной волны"],
      solution: [
        { t: "p", text: "При d ~ λ дифракция наиболее заметна." },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что дифракция наблюдается при любых размерах препятствия.",
    "Путают дифракцию и интерференцию.",
    "Забывают, что нужно сравнивать размер препятствия с длиной волны.",
    "Считают, что волны не огибают препятствия.",
    "Не учитывают принцип Гюйгенса.",
    "Ошибаются в формулах длины волны и скорости.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Условие дифракции", String.raw`\(d\sim\lambda\)`],
      ["Сильная дифракция", String.raw`\(d\le\lambda\)`],
      ["Прямое распространение", String.raw`\(d\gg\lambda\)`],
      ["Скорость волны", String.raw`\(v=\lambda\nu\)`],
      ["Длина волны", String.raw`\(\lambda=v/\nu\)`],
      ["Период", String.raw`\(T=1/\nu\)`],
      ["Циклическая частота", String.raw`\(\omega=2\pi\nu\)`],
      ["Волновое число", String.raw`\(k=2\pi/\lambda\)`],
    ],
  },

  cards: [
    {
      id: "phosd-card-1",
      front: "Дифракция?",
      back: "Огибание волнами препятствий.",
    },
    {
      id: "phosd-card-2",
      front: "Когда дифракция заметна?",
      back: "Когда размер препятствия сравним с длиной волны.",
    },
    {
      id: "phosd-card-3",
      front: "Принцип Гюйгенса?",
      back: "Каждая точка фронта — источник вторичных волн.",
    },
  ],

  related: ["phys-osc-waves", "phys-osc-interference", "phys-osc-sound"],
};
