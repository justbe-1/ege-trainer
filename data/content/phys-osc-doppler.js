/* ============================================================
   Тема «Эффект Доплера».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-doppler",

  theory: [
    { t: "h", text: "Эффект Доплера" },
    {
      t: "definition",
      term: "Эффект Доплера",
      text: "Изменение частоты волны, воспринимаемой наблюдателем, при относительном движении источника и наблюдателя.",
    },
    {
      t: "law",
      title: "Эффект Доплера",
      statement: "При сближении источника и наблюдателя частота принимаемой волны увеличивается, при удалении — уменьшается.",
      formula: String.raw`\nu'=\nu\frac{v}{v-v_s}`,
      conditions: "Источник приближается к неподвижному наблюдателю.",
      meaning: "Частота зависит от скорости источника.",
    },
    {
      t: "formula",
      latex: String.raw`\nu'=\nu\frac{v}{v-v_s}`,
      caption: "Источник приближается",
      variables: String.raw`\(v\) — скорость волны, \(v_s\) — скорость источника, \(\nu\) — частота источника.`,
      conditions: "Наблюдатель неподвижен.",
      example: String.raw`\(v=340\), \(\nu=1000\), \(v_s=34\): \(\nu'\approx1111\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu'=\nu\frac{v}{v+v_s}`,
      caption: "Источник удаляется",
      variables: String.raw`\(v_s\) — скорость источника.`,
      conditions: "Наблюдатель неподвижен.",
      example: String.raw`\(v=340\), \(\nu=1000\), \(v_s=34\): \(\nu'\approx909\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu'=\nu\frac{v+v_o}{v}`,
      caption: "Наблюдатель приближается",
      variables: String.raw`\(v_o\) — скорость наблюдателя.`,
      conditions: "Источник неподвижен.",
      example: String.raw`\(v_o=34\): \(\nu'\approx1100\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu'=\nu\frac{v-v_o}{v}`,
      caption: "Наблюдатель удаляется",
      variables: String.raw`\(v_o\) — скорость наблюдателя.`,
      conditions: "Источник неподвижен.",
      example: String.raw`\(v_o=34\): \(\nu'\approx900\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu'=\nu\frac{v+v_o}{v-v_s}`,
      caption: "Общий случай сближения",
      variables: String.raw`\(v_o\) — скорость наблюдателя, \(v_s\) — скорость источника.`,
      conditions: "Сближение.",
      example: String.raw`Частота увеличивается.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu'=\nu\frac{v-v_o}{v+v_s}`,
      caption: "Общий случай удаления",
      variables: String.raw`\(v_o\) — скорость наблюдателя, \(v_s\) — скорость источника.`,
      conditions: "Удаление.",
      example: String.raw`Частота уменьшается.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\nu=\nu'-\nu`,
      caption: "Изменение частоты",
      variables: String.raw`\(\nu'\) — принимаемая частота.`,
      conditions: "Эффект Доплера.",
      example: String.raw`\(\nu'=1111\), \(\nu=1000\): \(\Delta\nu=111\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda'=\lambda\frac{v-v_s}{v}`,
      caption: "Длина волны при движении источника",
      variables: String.raw`\(\lambda\) — длина волны источника.`,
      conditions: "Источник приближается.",
      example: String.raw`Волны сжимаются.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\lambda\nu`,
      caption: "Скорость волны",
      variables: String.raw`\(\lambda\) — длина волны, \(\nu\) — частота.`,
      conditions: "Волна.",
      example: String.raw`\(0{,}34\cdot1000=340\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda'=\frac v{\nu'}`,
      caption: "Новая длина волны",
      variables: String.raw`\(\nu'\) — принимаемая частота.`,
      conditions: "Эффект Доплера.",
      example: String.raw`\(\lambda'=v/\nu'\).`,
    },
    {
      t: "law",
      title: "Изменение частоты",
      statement: "Частота принимаемой волны зависит от скоростей источника и наблюдателя.",
      formula: String.raw`\nu'=\nu\frac{v\pm v_o}{v\mp v_s}`,
      conditions: "Относительное движение.",
      meaning: "При сближении частота растёт, при удалении уменьшается.",
    },
    {
      t: "derivation",
      title: "Частота при приближении источника",
      open: true,
      blocks: [
        { t: "p", text: "За время T источник смещается на v_s T, длина волны уменьшается." },
        { t: "formula", latex: String.raw`\lambda'=\lambda\frac{v-v_s}{v}.` },
        { t: "p", text: "Принимаемая частота равна ν' = v/λ'." },
        { t: "formula", latex: String.raw`\nu'=\nu\frac{v}{v-v_s}.` },
      ],
    },
    {
      t: "theorem",
      title: "Эффект Доплера",
      statement: "При сближении источника и наблюдателя частота увеличивается, при удалении — уменьшается.",
      conditions: "Относительное движение.",
      proof: [
        { t: "p", text: "Источник, приближаясь, сжимает волновые фронты." },
        { t: "p", text: "Длина волны уменьшается, частота растёт." },
      ],
    },
    {
      t: "svg",
      title: "Эффект Доплера",
      caption: "Впереди движущегося источника волны сжаты, позади — разрежены.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Эффект Доплера">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="300" cy="140" r="30"/>
    <circle cx="300" cy="140" r="60"/>
    <circle cx="300" cy="140" r="90"/>
    <line x1="300" y1="140" x2="430" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="440" y="145">v</text>
    <text x="260" y="55">наблюдатель</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Эффект Доплера применяется в радиолокации, ультразвуковой диагностике и астрономии. При сближении частота растёт, при удалении — падает.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Когда машина скорой помощи приближается, сирена звучит выше, а когда удаляется — ниже.",
    blocks: [
      {
        t: "p",
        text: "Это эффект Доплера: частота зависит от движения источника.",
      },
      {
        t: "p",
        text: "При сближении частота увеличивается.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, источник приближается со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      steps: [
        {
          text: String.raw`\(\nu'=\nu\frac{v}{v-v_s}\).`,
          why: "Источник приближается.",
        },
        {
          text: String.raw`\(\nu'=1000\cdot340/306\approx1111\) Гц.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1111 Гц",
    },
    {
      title: "Средний пример",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, источник удаляется со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      steps: [
        {
          text: String.raw`\(\nu'=\nu\frac{v}{v+v_s}\).`,
          why: "Источник удаляется.",
        },
        {
          text: String.raw`\(\nu'=1000\cdot340/374\approx909\) Гц.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈909 Гц",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, наблюдатель приближается со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      steps: [
        {
          text: String.raw`\(\nu'=\nu\frac{v+v_o}{v}\).`,
          why: "Наблюдатель приближается.",
        },
        {
          text: String.raw`\(\nu'=1000\cdot374/340=1100\) Гц.`,
          why: "Вычисление.",
        },
      ],
      answer: "1100 Гц",
    },
  ],

  problems: [
    {
      id: "phodp-1",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, источник приближается со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      hints: [
        String.raw`\(\nu'=\nu v/(v-v_s)\).`,
        "Ответ ≈1111 Гц.",
      ],
      answer: "≈1111 Гц",
      check: ["1111", "1111Гц", "1111 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu'\approx1111.` },
      ],
    },
    {
      id: "phodp-2",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, источник удаляется со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      hints: [
        String.raw`\(\nu'=\nu v/(v+v_s)\).`,
        "Ответ ≈909 Гц.",
      ],
      answer: "≈909 Гц",
      check: ["909", "909Гц", "909 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu'\approx909.` },
      ],
    },
    {
      id: "phodp-3",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, наблюдатель приближается со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      hints: [
        String.raw`\(\nu'=\nu(v+v_o)/v\).`,
        "Ответ 1100 Гц.",
      ],
      answer: "1100 Гц",
      check: ["1100", "1100Гц", "1100 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu'=1100.` },
      ],
    },
    {
      id: "phodp-4",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, наблюдатель удаляется со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      hints: [
        String.raw`\(\nu'=\nu(v-v_o)/v\).`,
        "Ответ 900 Гц.",
      ],
      answer: "900 Гц",
      check: ["900", "900Гц", "900 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu'=900.` },
      ],
    },
    {
      id: "phodp-5",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(500\) Гц, источник приближается со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      hints: [
        String.raw`\(\nu'=500\cdot340/306\).`,
        "Ответ ≈555,6 Гц.",
      ],
      answer: "≈555,6 Гц",
      check: ["555.6", "555,6", "555.6Гц", "555,6 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu'\approx555{,}6.` },
      ],
    },
    {
      id: "phodp-6",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(500\) Гц, источник удаляется со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      hints: [
        String.raw`\(\nu'=500\cdot340/374\).`,
        "Ответ ≈454,5 Гц.",
      ],
      answer: "≈454,5 Гц",
      check: ["454.5", "454,5", "454.5Гц", "454,5 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu'\approx454{,}5.` },
      ],
    },
    {
      id: "phodp-7",
      statement: String.raw`Частота источника \(1000\) Гц, принимаемая частота \(1111\) Гц. Найдите изменение частоты.`,
      hints: [
        String.raw`\(\Delta\nu=\nu'-\nu\).`,
        "Ответ 111 Гц.",
      ],
      answer: "111 Гц",
      check: ["111", "111Гц", "111 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\Delta\nu=111.` },
      ],
    },
    {
      id: "phodp-8",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(1000\) Гц, источник приближается со скоростью \(34\) м/с. Найдите принимаемую частоту.`,
      hints: [
        String.raw`\(\nu'=1000\cdot340/306\).`,
        "Ответ ≈1111 Гц.",
      ],
      answer: "≈1111 Гц",
      check: ["1111", "1111Гц", "1111 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu'\approx1111.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают приближение и удаление источника.",
    "Забывают, что при удалении частота уменьшается.",
    "Путают скорость источника и скорость наблюдателя.",
    "Неверно выбирают знаки в формуле.",
    "Считают, что частота не меняется.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Ситуация", "Формула"],
    rows: [
      ["Источник приближается", String.raw`\(\nu'=\nu v/(v-v_s)\)`],
      ["Источник удаляется", String.raw`\(\nu'=\nu v/(v+v_s)\)`],
      ["Наблюдатель приближается", String.raw`\(\nu'=\nu(v+v_o)/v\)`],
      ["Наблюдатель удаляется", String.raw`\(\nu'=\nu(v-v_o)/v\)`],
      ["Сближение", String.raw`\(\nu'=\nu(v+v_o)/(v-v_s)\)`],
      ["Удаление", String.raw`\(\nu'=\nu(v-v_o)/(v+v_s)\)`],
      ["Изменение частоты", String.raw`\(\Delta\nu=\nu'-\nu\)`],
      ["Длина волны", String.raw`\(\lambda'=v/\nu'\)`],
    ],
  },

  cards: [
    {
      id: "phodp-card-1",
      front: "Эффект Доплера?",
      back: "Изменение частоты при движении источника или наблюдателя.",
    },
    {
      id: "phodp-card-2",
      front: "При приближении источника частота?",
      back: "Увеличивается.",
    },
    {
      id: "phodp-card-3",
      front: "Формула при приближении источника?",
      back: "ν' = νv/(v − v_s).",
    },
  ],

  related: ["phys-osc-waves", "phys-osc-sound", "phys-osc-diffraction"],
};
