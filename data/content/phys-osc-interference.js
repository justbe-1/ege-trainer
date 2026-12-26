/* ============================================================
   Тема «Интерференция механических волн».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-interference",

  theory: [
    { t: "h", text: "Интерференция" },
    {
      t: "definition",
      term: "Интерференция",
      text: "Наложение когерентных волн, при котором в одних точках пространства колебания усиливаются, а в других ослабляются.",
    },
    {
      t: "definition",
      term: "Когерентные волны",
      text: "Волны с одинаковой частотой и постоянной разностью фаз.",
    },
    {
      t: "law",
      title: "Интерференция",
      statement: "При наложении когерентных волн результат зависит от разности хода волн.",
      formula: String.raw`\Delta d=d_2-d_1`,
      conditions: "Когерентные волны.",
      meaning: "В одних точках волны усиливают друг друга, в других — гасят.",
    },
    {
      t: "formula",
      latex: String.raw`\Delta d=d_2-d_1`,
      caption: "Разность хода",
      variables: String.raw`\(d_1,d_2\) — пути волн до точки.`,
      conditions: "Два источника.",
      example: String.raw`Разность путей двух волн.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\varphi=\frac{2\pi\Delta d}{\lambda}`,
      caption: "Разность фаз",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Когерентные волны.",
      example: String.raw`\(\Delta d=\lambda/2\): \(\Delta\varphi=\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta d=k\lambda`,
      caption: "Условие максимума",
      variables: String.raw`\(k=0,1,2,\ldots\)`,
      conditions: "Волны приходят в фазе.",
      example: String.raw`\(\Delta d=\lambda\): усиление.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta d=(2k+1)\frac{\lambda}{2}`,
      caption: "Условие минимума",
      variables: String.raw`\(k=0,1,2,\ldots\)`,
      conditions: "Волны приходят в противофазе.",
      example: String.raw`\(\Delta d=\lambda/2\): ослабление.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\varphi=2\pi k`,
      caption: "Максимум по фазе",
      variables: String.raw`\(k\) — целое число.`,
      conditions: "Когерентные волны.",
      example: String.raw`Волны в фазе.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\varphi=(2k+1)\pi`,
      caption: "Минимум по фазе",
      variables: String.raw`\(k\) — целое число.`,
      conditions: "Когерентные волны.",
      example: String.raw`Волны в противофазе.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta d=\lambda`,
      caption: "Первый максимум",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Разность хода.",
      example: String.raw`\(\Delta d=\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta d=\frac{\lambda}{2}`,
      caption: "Первый минимум",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Разность хода.",
      example: String.raw`\(\Delta d=\lambda/2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu_1=\nu_2`,
      caption: "Когерентность по частоте",
      variables: String.raw`\(\nu_1,\nu_2\) — частоты.`,
      conditions: "Когерентные волны.",
      example: String.raw`Частоты одинаковы.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\varphi=\mathrm{const}`,
      caption: "Постоянная разность фаз",
      variables: String.raw`\(\Delta\varphi\) — разность фаз.`,
      conditions: "Когерентные волны.",
      example: String.raw`Разность фаз не меняется со временем.`,
    },
    {
      t: "law",
      title: "Условия максимума и минимума",
      statement: "Максимум наблюдается при разности хода, кратной длине волны; минимум — при нечётном числе полуволн.",
      formula: String.raw`\Delta d=k\lambda,\quad \Delta d=(2k+1)\frac{\lambda}{2}`,
      conditions: "Когерентные волны.",
      meaning: "Интерференционная картина зависит от разности хода.",
    },
    {
      t: "derivation",
      title: "Разность хода и разность фаз",
      open: true,
      blocks: [
        { t: "p", text: "Разность фаз связана с разностью хода на 2π за каждую длину волны." },
        { t: "formula", latex: String.raw`\Delta\varphi=\frac{2\pi\Delta d}{\lambda}.` },
        { t: "p", text: "При Δd = kλ волны в фазе, при Δd = (2k+1)λ/2 — в противофазе." },
      ],
    },
    {
      t: "theorem",
      title: "Условие максимума",
      statement: String.raw`Максимум при \(\Delta d=k\lambda\), минимум при \(\Delta d=(2k+1)\lambda/2\).`,
      conditions: "Когерентные волны.",
      proof: [
        { t: "p", text: "При разности хода в целое число длин волн фазы совпадают." },
        { t: "p", text: "При разности хода в нечётное число полуволн фазы противоположны." },
      ],
    },
    {
      t: "svg",
      title: "Интерференция двух волн",
      caption: "В точках встречи волн образуются максимумы и минимумы.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Интерференция двух волн">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="160" cy="140" r="80"/>
    <circle cx="160" cy="140" r="55"/>
    <circle cx="400" cy="140" r="80"/>
    <circle cx="400" cy="140" r="55"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="150" y="265">S₁</text>
    <text x="390" y="265">S₂</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Интерференция возникает при наложении когерентных волн. Усиление или ослабление колебаний определяется разностью хода волн и разностью фаз.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Две волны могут складываться: в одних местах получается усиление, в других — ослабление.",
    blocks: [
      {
        t: "p",
        text: "Если разность хода равна целой длине волны, волны складываются.",
      },
      {
        t: "p",
        text: "Если разность хода равна половине длины волны, волны гасят друг друга.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Разность хода волн равна \(\lambda\). Что наблюдается?`,
      steps: [
        {
          text: String.raw`\(\Delta d=k\lambda\), \(k=1\).`,
          why: "Условие максимума.",
        },
        {
          text: "Максимум.",
          why: "Волны в фазе.",
        },
      ],
      answer: "Максимум",
    },
    {
      title: "Средний пример",
      statement: String.raw`Разность хода волн равна \(\lambda/2\). Что наблюдается?`,
      steps: [
        {
          text: String.raw`\(\Delta d=(2k+1)\lambda/2\).`,
          why: "Условие минимума.",
        },
        {
          text: "Минимум.",
          why: "Волны в противофазе.",
        },
      ],
      answer: "Минимум",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Разность хода \(\lambda/2\). Найдите разность фаз.`,
      steps: [
        {
          text: String.raw`\(\Delta\varphi=2\pi\Delta d/\lambda\).`,
          why: "Связь разности фаз и разности хода.",
        },
        {
          text: String.raw`\(\Delta\varphi=\pi\).`,
          why: "Вычисление.",
        },
      ],
      answer: "π",
    },
  ],

  problems: [
    {
      id: "phosi-1",
      statement: String.raw`Разность хода волн равна \(2\lambda\). Что наблюдается?`,
      hints: [
        String.raw`\(\Delta d=k\lambda\).`,
        "Максимум.",
      ],
      answer: "Максимум",
      check: ["максимум", "усиление", "max"],
      solution: [
        { t: "p", text: "Разность хода кратна длине волны, наблюдается максимум." },
      ],
    },
    {
      id: "phosi-2",
      statement: String.raw`Разность хода волн равна \(1{,}5\lambda\). Что наблюдается?`,
      hints: [
        String.raw`\((2k+1)\lambda/2\).`,
        "Минимум.",
      ],
      answer: "Минимум",
      check: ["минимум", "ослабление", "min"],
      solution: [
        { t: "p", text: "Разность хода равна нечётному числу полуволн, наблюдается минимум." },
      ],
    },
    {
      id: "phosi-3",
      statement: String.raw`Разность хода волн равна \(\lambda/2\). Что наблюдается?`,
      hints: [
        String.raw`\(\Delta d=\lambda/2\).`,
        "Минимум.",
      ],
      answer: "Минимум",
      check: ["минимум", "ослабление", "min"],
      solution: [
        { t: "p", text: "Волны в противофазе." },
      ],
    },
    {
      id: "phosi-4",
      statement: String.raw`Разность хода \(\lambda/4\). Найдите разность фаз.`,
      hints: [
        String.raw`\(\Delta\varphi=2\pi\Delta d/\lambda\).`,
        String.raw`\(\pi/2\).`,
      ],
      answer: "π/2",
      check: ["pi/2", "π/2", "1.57", "1,57"],
      solution: [
        { t: "formula", latex: String.raw`\Delta\varphi=\pi/2.` },
      ],
    },
    {
      id: "phosi-5",
      statement: String.raw`Разность хода \(\lambda/2\). Найдите разность фаз.`,
      hints: [
        String.raw`\(\Delta\varphi=2\pi\Delta d/\lambda\).`,
        String.raw`\(\pi\).`,
      ],
      answer: "π",
      check: ["pi", "π", "3.14", "3,14"],
      solution: [
        { t: "formula", latex: String.raw`\Delta\varphi=\pi.` },
      ],
    },
    {
      id: "phosi-6",
      statement: "Чему равна разность хода для первого максимума?",
      hints: [
        "Целая длина волны.",
        "λ.",
      ],
      answer: "λ",
      check: ["λ", "lambda", "лямбда"],
      solution: [
        { t: "p", text: "Для первого максимума Δd = λ." },
      ],
    },
    {
      id: "phosi-7",
      statement: "Чему равна разность хода для первого минимума?",
      hints: [
        "Половина длины волны.",
        "λ/2.",
      ],
      answer: "λ/2",
      check: ["λ/2", "lambda/2", "лямбда/2", "λ/2"],
      solution: [
        { t: "p", text: "Для первого минимума Δd = λ/2." },
      ],
    },
    {
      id: "phosi-8",
      statement: "Какие волны называются когерентными?",
      hints: [
        "Одинаковая частота и постоянная разность фаз.",
        "Когерентность.",
      ],
      answer: "Волны с одинаковой частотой и постоянной разностью фаз",
      check: ["одинаковая частота", "постоянная разность фаз", "когерентные"],
      solution: [
        { t: "p", text: "Когерентные волны имеют одинаковую частоту и постоянную разность фаз." },
      ],
    },
  ],

  commonMistakes: [
    "Путают разность хода и разность фаз.",
    "Считают, что интерференция возможна для любых волн.",
    "Забывают, что волны должны быть когерентными.",
    "Неверно применяют условия максимума и минимума.",
    "Путают длину волны и полуволну.",
    "Считают, что при интерференции энергия исчезает.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Разность хода", String.raw`\(\Delta d=d_2-d_1\)`],
      ["Разность фаз", String.raw`\(\Delta\varphi=2\pi\Delta d/\lambda\)`],
      ["Максимум", String.raw`\(\Delta d=k\lambda\)`],
      ["Минимум", String.raw`\(\Delta d=(2k+1)\lambda/2\)`],
      ["Максимум по фазе", String.raw`\(\Delta\varphi=2\pi k\)`],
      ["Минимум по фазе", String.raw`\(\Delta\varphi=(2k+1)\pi\)`],
      ["Первый максимум", String.raw`\(\Delta d=\lambda\)`],
      ["Первый минимум", String.raw`\(\Delta d=\lambda/2\)`],
    ],
  },

  cards: [
    {
      id: "phosi-card-1",
      front: "Интерференция?",
      back: "Наложение когерентных волн с усилением и ослаблением.",
    },
    {
      id: "phosi-card-2",
      front: "Условие максимума?",
      back: "Δd = kλ.",
    },
    {
      id: "phosi-card-3",
      front: "Условие минимума?",
      back: "Δd = (2k + 1)λ/2.",
    },
  ],

  related: ["phys-osc-waves", "phys-osc-diffraction", "phys-osc-resonance"],
};
