/* ============================================================
   Тема «Интерференция и дифракция».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-interference",

  theory: [
    { t: "h", text: "Интерференция" },
    {
      t: "definition",
      term: "Интерференция",
      text: "Сложение когерентных волн, при котором в одних точках волны усиливают друг друга, а в других — ослабляют.",
    },
    {
      t: "definition",
      term: "Когерентные волны",
      text: "Волны, имеющие одинаковую частоту и постоянную разность фаз.",
    },
    {
      t: "law",
      title: "Интерференция",
      statement: "При интерференции когерентных волн возникает устойчивая картина чередования максимумов и минимумов.",
      formula: String.raw`\Delta=k\lambda`,
      conditions: "Когерентные волны.",
      meaning: "Условие максимума — разность хода кратна длине волны.",
    },
    {
      t: "formula",
      latex: String.raw`\Delta=k\lambda`,
      caption: "Условие максимума",
      variables: String.raw`\(\Delta\) — разность хода, \(k\) — целое число, \(\lambda\) — длина волны.`,
      conditions: "Интерференция.",
      example: String.raw`\(k=1\): \(\Delta=\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta=(2k+1)\frac{\lambda}{2}`,
      caption: "Условие минимума",
      variables: String.raw`\(\Delta\) — разность хода.`,
      conditions: "Интерференция.",
      example: String.raw`\(k=0\): \(\Delta=\lambda/2\).`,
    },
    { t: "h", text: "Дифракция" },
    {
      t: "definition",
      term: "Дифракция",
      text: "Явление огибания волнами препятствий и отклонения от прямолинейного распространения.",
    },
    {
      t: "law",
      title: "Дифракция",
      statement: "Дифракция наиболее заметна, когда размер препятствия сравним с длиной волны.",
      formula: String.raw`d\sin\varphi=k\lambda`,
      conditions: "Дифракционная решётка.",
      meaning: "Условие главного максимума.",
    },
    {
      t: "formula",
      latex: String.raw`d\sin\varphi=k\lambda`,
      caption: "Условие максимума решётки",
      variables: String.raw`\(d\) — период, \(\varphi\) — угол, \(k\) — порядок.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(d=2\cdot10^{-6}\), \(k=1\), \(\lambda=0{,}5\cdot10^{-6}\): \(\sin\varphi=0{,}25\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\varphi=\frac{k\lambda}{d}`,
      caption: "Синус угла",
      variables: String.raw`\(d\) — период решётки.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(\sin\varphi=0{,}25\).`,
    },
    {
      t: "formula",
      latex: String.raw`d\sin\varphi=(2k+1)\frac{\lambda}{2}`,
      caption: "Условие минимума решётки",
      variables: String.raw`\(d\) — период.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`Минимумы между максимумами.`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\varphi=\frac{(2k+1)\lambda}{2d}`,
      caption: "Синус угла минимума",
      variables: String.raw`\(d\) — период.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`Минимумы дифракции.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{k\lambda}{\sin\varphi}`,
      caption: "Период решётки",
      variables: String.raw`\(d\) — период.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(d=2\cdot10^{-6}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac c\nu`,
      caption: "Длина волны",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Вакуум.",
      example: String.raw`\(\lambda=c/\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac c\lambda`,
      caption: "Частота",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Вакуум.",
      example: String.raw`\(\nu=c/\lambda\).`,
    },
    {
      t: "derivation",
      title: "Условие максимума",
      open: true,
      blocks: [
        { t: "p", text: "Волны приходят в точку с разностью хода Δ." },
        { t: "p", text: "Если разность хода кратна длине волны, волны приходят в фазе." },
        { t: "formula", latex: String.raw`\Delta=k\lambda.` },
      ],
    },
    {
      t: "theorem",
      title: "Условие максимума",
      statement: String.raw`Разность хода \(\Delta=k\lambda\).`,
      conditions: "Интерференция.",
      proof: [
        { t: "p", text: "При разности хода, кратной длине волны, фазы совпадают." },
        { t: "p", text: "Волны усиливают друг друга." },
      ],
    },
    {
      t: "svg",
      title: "Интерференция и дифракция",
      caption: "Волны складываются и огибают препятствия.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Интерференция и дифракция">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="140" x2="500" y2="140"/>
    <path d="M 100 140 Q 140 60 180 140 Q 220 220 260 140 Q 300 60 340 140 Q 380 220 420 140 Q 460 60 500 140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="145">λ</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Интерференция — сложение когерентных волн. Дифракция — огибание волнами препятствий. Оба явления подтверждают волновую природу света.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Волны «складываются» — где-то усиливаются, где-то гасят друг друга.",
    blocks: [
      {
        t: "p",
        text: "Для решётки d = 2 · 10⁻⁶ м, k = 1, λ = 0,5 · 10⁻⁶ м: sin φ = 0,5/2 = 0,25.",
      },
      {
        t: "p",
        text: "Дифракция заметна, когда препятствие сравнимо с длиной волны.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Разность хода равна длине волны. Какое это условие?`,
      steps: [
        {
          text: String.raw`\(\Delta=k\lambda\).`,
          why: "Условие максимума.",
        },
        {
          text: "Это максимум.",
          why: "Разность хода кратна длине волны.",
        },
      ],
      answer: "Максимум",
    },
    {
      title: "Средний пример",
      statement: String.raw`Разность хода равна половине длины волны. Какое это условие?`,
      steps: [
        {
          text: String.raw`\(\Delta=\lambda/2\).`,
          why: "Условие минимума.",
        },
        {
          text: "Это минимум.",
          why: "Волны гасят друг друга.",
        },
      ],
      answer: "Минимум",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      steps: [
        {
          text: String.raw`\(\sin\varphi=k\lambda/d\).`,
          why: "Условие максимума.",
        },
        {
          text: String.raw`\(\sin\varphi=0{,}25\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,25",
    },
  ],

  problems: [
    {
      id: "phoi-1",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(\sin\varphi=k\lambda/d\).`,
        "Ответ 0,25.",
      ],
      answer: "0,25",
      check: ["0.25", "0,25"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}25.` },
      ],
    },
    {
      id: "phoi-2",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(2\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(2\cdot0{,}5/2\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}5.` },
      ],
    },
    {
      id: "phoi-3",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(1\cdot1/2\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}5.` },
      ],
    },
    {
      id: "phoi-4",
      statement: String.raw`Период решётки \(4\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(0{,}5/4\).`,
        "Ответ 0,125.",
      ],
      answer: "0,125",
      check: ["0.125", "0,125"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}125.` },
      ],
    },
    {
      id: "phoi-5",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(3\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(3\cdot0{,}5/2\).`,
        "Ответ 0,75.",
      ],
      answer: "0,75",
      check: ["0.75", "0,75"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}75.` },
      ],
    },
    {
      id: "phoi-6",
      statement: "Разность хода равна длине волны. Какое это условие?",
      hints: [
        String.raw`\(\Delta=\lambda\).`,
        "Волны приходят в фазе.",
      ],
      answer: "Максимум",
      check: ["максимум", "max"],
      solution: [
        { t: "p", text: "Это условие максимума." },
      ],
    },
    {
      id: "phoi-7",
      statement: "Разность хода равна половине длины волны. Какое это условие?",
      hints: [
        String.raw`\(\Delta=\lambda/2\).`,
        "Волны приходят в противофазе.",
      ],
      answer: "Минимум",
      check: ["минимум", "min"],
      solution: [
        { t: "p", text: "Это условие минимума." },
      ],
    },
    {
      id: "phoi-8",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}8\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(0{,}8/2\).`,
        "Ответ 0,4.",
      ],
      answer: "0,4",
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}4.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают условия максимума и минимума.",
    "Забывают, что разность хода должна быть кратна длине волны.",
    "Считают, что интерференция возможна для любых волн.",
    "Путают интерференцию и дифракцию.",
    "Неверно применяют формулу решётки.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Максимум", String.raw`\(\Delta=k\lambda\)`],
      ["Минимум", String.raw`\(\Delta=(2k+1)\lambda/2\)`],
      ["Максимум решётки", String.raw`\(d\sin\varphi=k\lambda\)`],
      ["Синус угла", String.raw`\(\sin\varphi=k\lambda/d\)`],
      ["Минимум решётки", String.raw`\(d\sin\varphi=(2k+1)\lambda/2\)`],
      ["Период решётки", String.raw`\(d=k\lambda/\sin\varphi\)`],
      ["Длина волны", String.raw`\(\lambda=c/\nu\)`],
      ["Скорость света", String.raw`\(c=3\cdot10^8\)`],
    ],
  },

  cards: [
    {
      id: "phoi-card-1",
      front: "Условие максимума?",
      back: "Δ = kλ.",
    },
    {
      id: "phoi-card-2",
      front: "Условие минимума?",
      back: "Δ = (2k+1)λ/2.",
    },
    {
      id: "phoi-card-3",
      front: "Дифракция?",
      back: "Огибание волной препятствий.",
    },
  ],

  related: ["phys-opt-dispersion", "phys-opt-diffraction-grating", "phys-osc-waves"],
};
