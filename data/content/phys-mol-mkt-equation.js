/* ============================================================
   Тема «Основное уравнение МКТ».
   Раздел: Молекулярно-кинетическая теория (физика).
   ============================================================ */

export default {
  id: "phys-mol-mkt-equation",

  theory: [
    { t: "h", text: "Основное уравнение МКТ" },
    {
      t: "law",
      title: "Основное уравнение МКТ",
      statement: "Давление идеального газа связано с концентрацией молекул, их массой и средним квадратом скорости.",
      formula: String.raw`p=\frac13 nm_0\bar v^2`,
      conditions: "Идеальный газ.",
      meaning: "Давление создаётся ударами молекул о стенки.",
    },
    {
      t: "formula",
      latex: String.raw`p=\frac13 nm_0\bar v^2`,
      caption: "Основное уравнение МКТ",
      variables: String.raw`\(n\) — концентрация, \(m_0\) — масса молекулы, \(\bar v^2\) — средний квадрат скорости.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(n=10^{25}\), \(m_0=5\cdot10^{-26}\), \(\bar v=500\): \(p\approx41667\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac23 n\bar E_k`,
      caption: "Через среднюю энергию",
      variables: String.raw`\(\bar E_k\) — средняя кинетическая энергия.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(n=10^{25}\), \(\bar E_k=6{,}21\cdot10^{-21}\): \(p\approx41400\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p=nkT`,
      caption: "Давление через температуру",
      variables: String.raw`\(k\) — постоянная Больцмана, \(T\) — температура.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(n=2{,}4\cdot10^{25}\), \(T=300\): \(p\approx99432\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`n=\frac NV`,
      caption: "Концентрация",
      variables: String.raw`\(N\) — число молекул, \(V\) — объём.`,
      conditions: "Однородный газ.",
      example: String.raw`\(N=6\cdot10^{23}\), \(V=0{,}024\): \(n=2{,}5\cdot10^{25}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar E_k=\frac32 kT`,
      caption: "Средняя энергия молекулы",
      variables: String.raw`\(T\) — температура.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(T=300\): \(\bar E_k\approx6{,}21\cdot10^{-21}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{rms}}=\sqrt{\frac{3kT}{m_0}}`,
      caption: "Средняя квадратичная скорость",
      variables: String.raw`\(m_0\) — масса молекулы.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(T=300\), \(m_0=5\cdot10^{-26}\): \(v_{\mathrm{rms}}\approx498\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{rms}}=\sqrt{\frac{3RT}{M}}`,
      caption: "Через молярную массу",
      variables: String.raw`\(M\) — молярная масса.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(T=300\), \(M=0{,}032\): \(v_{\mathrm{rms}}\approx483\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac13\rho\bar v^2`,
      caption: "Через плотность",
      variables: String.raw`\(\rho\) — плотность газа.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(\rho=1{,}2\), \(\bar v=500\): \(p=100000\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`m_0=\frac{M}{N_A}`,
      caption: "Масса молекулы",
      variables: String.raw`\(M\) — молярная масса.`,
      conditions: "Чистое вещество.",
      example: String.raw`\(M=0{,}032\): \(m_0\approx5{,}3\cdot10^{-26}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{R}{N_A}`,
      caption: "Постоянная Больцмана",
      variables: String.raw`\(R\) — газовая постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(k\approx1{,}38\cdot10^{-23}\) Дж/К.`,
    },
    {
      t: "law",
      title: "Средняя квадратичная скорость",
      statement: "Средняя квадратичная скорость молекул растёт с температурой и уменьшается с ростом массы молекулы.",
      formula: String.raw`v_{\mathrm{rms}}=\sqrt{\frac{3kT}{m_0}}`,
      conditions: "Идеальный газ.",
      meaning: "Лёгкие молекулы движутся быстрее тяжёлых при одной температуре.",
    },
    {
      t: "derivation",
      title: "Связь давления и энергии",
      open: true,
      blocks: [
        { t: "p", text: "Основное уравнение МКТ: p = (1/3) n m₀ v²." },
        { t: "p", text: "Средняя кинетическая энергия молекулы: E = m₀v²/2." },
        { t: "formula", latex: String.raw`p=\frac13 nm_0\bar v^2=\frac23 n\bar E_k.` },
      ],
    },
    {
      t: "theorem",
      title: "Основное уравнение МКТ",
      statement: String.raw`\(p=\frac13 nm_0\bar v^2=\frac23 n\bar E_k\).`,
      conditions: "Идеальный газ.",
      proof: [
        { t: "p", text: "Давление создаётся ударами молекул о стенку." },
        { t: "p", text: "Усреднение даёт коэффициент 1/3." },
      ],
    },
    {
      t: "svg",
      title: "Давление газа",
      caption: "Молекулы ударяются о стенки сосуда и создают давление.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Давление газа">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="50" width="360" height="180"/>
    <line x1="100" y1="80" x2="140" y2="80"/>
    <line x1="100" y1="130" x2="140" y2="130"/>
    <line x1="100" y1="180" x2="140" y2="180"/>
    <circle cx="200" cy="100" r="7"/>
    <circle cx="260" cy="150" r="7"/>
    <circle cx="330" cy="90" r="7"/>
    <circle cx="390" cy="160" r="7"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="80" y="45">p</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Основное уравнение МКТ связывает давление газа с концентрацией, массой и скоростью молекул. Через среднюю энергию оно записывается как p = (2/3)nE.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Давление газа — это удары молекул о стенки. Чем быстрее и больше молекул, тем больше давление.",
    blocks: [
      {
        t: "p",
        text: "Основное уравнение: p = (1/3) n m₀ v².",
      },
      {
        t: "p",
        text: "Через энергию: p = (2/3) n E.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Концентрация молекул \(10^{25}\ \mathrm{m^{-3}}\), масса молекулы \(5\cdot10^{-26}\) кг, средняя квадратичная скорость \(500\) м/с. Найдите давление.`,
      steps: [
        {
          text: String.raw`\(p=\frac13 nm_0\bar v^2\).`,
          why: "Основное уравнение МКТ.",
        },
        {
          text: String.raw`\(p\approx41667\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈41667 Па",
    },
    {
      title: "Средний пример",
      statement: String.raw`Концентрация молекул \(10^{25}\ \mathrm{m^{-3}}\), средняя энергия молекулы \(6{,}21\cdot10^{-21}\) Дж. Найдите давление.`,
      steps: [
        {
          text: String.raw`\(p=\frac23 n\bar E_k\).`,
          why: "Формула через энергию.",
        },
        {
          text: String.raw`\(p\approx41400\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈41400 Па",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Температура \(300\) К, масса молекулы \(5\cdot10^{-26}\) кг. Найдите среднюю квадратичную скорость.`,
      steps: [
        {
          text: String.raw`\(v_{\mathrm{rms}}=\sqrt{3kT/m_0}\).`,
          why: "Формула скорости.",
        },
        {
          text: String.raw`\(v_{\mathrm{rms}}\approx498\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈498 м/с",
    },
  ],

  problems: [
    {
      id: "phme-1",
      statement: String.raw`Концентрация молекул \(10^{25}\ \mathrm{m^{-3}}\), масса молекулы \(5\cdot10^{-26}\) кг, средняя квадратичная скорость \(500\) м/с. Найдите давление.`,
      hints: [
        String.raw`\(p=\frac13 nm_0\bar v^2\).`,
        "Ответ ≈41667 Па.",
      ],
      answer: "≈41667 Па",
      check: ["41667", "41667Па", "41667 Па", "41666.7"],
      solution: [
        { t: "formula", latex: String.raw`p\approx41667.` },
      ],
    },
    {
      id: "phme-2",
      statement: String.raw`Концентрация молекул \(10^{25}\ \mathrm{m^{-3}}\), средняя энергия молекулы \(6{,}21\cdot10^{-21}\) Дж. Найдите давление.`,
      hints: [
        String.raw`\(p=\frac23 n\bar E_k\).`,
        "Ответ ≈41400 Па.",
      ],
      answer: "≈41400 Па",
      check: ["41400", "41400Па", "41400 Па"],
      solution: [
        { t: "formula", latex: String.raw`p\approx41400.` },
      ],
    },
    {
      id: "phme-3",
      statement: String.raw`Концентрация молекул \(2{,}4\cdot10^{25}\ \mathrm{m^{-3}}\), температура \(300\) К. Найдите давление.`,
      hints: [
        String.raw`\(p=nkT\).`,
        String.raw`\(2{,}4\cdot10^{25}\cdot1{,}38\cdot10^{-23}\cdot300\).`,
      ],
      answer: "≈99432 Па",
      check: ["99432", "99432Па", "99432 Па", "99360"],
      solution: [
        { t: "formula", latex: String.raw`p\approx99432.` },
      ],
    },
    {
      id: "phme-4",
      statement: String.raw`Температура \(300\) К, масса молекулы \(5\cdot10^{-26}\) кг. Найдите среднюю квадратичную скорость.`,
      hints: [
        String.raw`\(v_{\mathrm{rms}}=\sqrt{3kT/m_0}\).`,
        "Ответ ≈498 м/с.",
      ],
      answer: "≈498 м/с",
      check: ["498", "498м/с", "498 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v_{\mathrm{rms}}\approx498.` },
      ],
    },
    {
      id: "phme-5",
      statement: String.raw`Температура \(300\) К, молярная масса \(0{,}032\) кг/моль. Найдите среднюю квадратичную скорость.`,
      hints: [
        String.raw`\(v_{\mathrm{rms}}=\sqrt{3RT/M}\).`,
        "Ответ ≈483 м/с.",
      ],
      answer: "≈483 м/с",
      check: ["483", "483м/с", "483 м/с", "483.4"],
      solution: [
        { t: "formula", latex: String.raw`v_{\mathrm{rms}}\approx483.` },
      ],
    },
    {
      id: "phme-6",
      statement: String.raw`Плотность газа \(1{,}2\ \mathrm{kg/m^3}\), средняя квадратичная скорость \(500\) м/с. Найдите давление.`,
      hints: [
        String.raw`\(p=\frac13\rho\bar v^2\).`,
        "Ответ 100000 Па.",
      ],
      answer: "100000 Па",
      check: ["100000", "100000Па", "100000 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=100000.` },
      ],
    },
    {
      id: "phme-7",
      statement: String.raw`Число молекул \(6\cdot10^{23}\), объём \(0{,}024\) м³. Найдите концентрацию.`,
      hints: [
        String.raw`\(n=N/V\).`,
        String.raw`\(6\cdot10^{23}/0{,}024=2{,}5\cdot10^{25}\).`,
      ],
      answer: "2,5·10²⁵ м⁻³",
      check: ["2.5e25", "2,5*10^25", "2.5*10^25", "2,5·10²⁵"],
      solution: [
        { t: "formula", latex: String.raw`n=2{,}5\cdot10^{25}.` },
      ],
    },
    {
      id: "phme-8",
      statement: String.raw`Концентрация молекул \(10^{25}\ \mathrm{m^{-3}}\), температура \(300\) К. Найдите давление.`,
      hints: [
        String.raw`\(p=nkT\).`,
        String.raw`\(10^{25}\cdot1{,}38\cdot10^{-23}\cdot300\).`,
      ],
      answer: "≈41400 Па",
      check: ["41400", "41400Па", "41400 Па"],
      solution: [
        { t: "formula", latex: String.raw`p\approx41400.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают коэффициент 1/3.",
    "Путают концентрацию и число молекул.",
    "Неверно переводят температуру в кельвины.",
    "Путают среднюю скорость и средний квадрат скорости.",
    "Ошибаются в массе молекулы.",
    "Не учитывают, что давление зависит от концентрации.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Основное уравнение", String.raw`\(p=\frac13 nm_0\bar v^2\)`],
      ["Через энергию", String.raw`\(p=\frac23 n\bar E_k\)`],
      ["Через температуру", String.raw`\(p=nkT\)`],
      ["Концентрация", String.raw`\(n=N/V\)`],
      ["Энергия молекулы", String.raw`\(\bar E_k=\frac32 kT\)`],
      ["Скорость через k", String.raw`\(v_{\mathrm{rms}}=\sqrt{3kT/m_0}\)`],
      ["Скорость через R", String.raw`\(v_{\mathrm{rms}}=\sqrt{3RT/M}\)`],
      ["Через плотность", String.raw`\(p=\frac13\rho\bar v^2\)`],
    ],
  },

  cards: [
    {
      id: "phme-card-1",
      front: "Основное уравнение МКТ?",
      back: "p = (1/3) n m₀ v².",
    },
    {
      id: "phme-card-2",
      front: "Давление через температуру?",
      back: "p = nkT.",
    },
    {
      id: "phme-card-3",
      front: "Средняя квадратичная скорость?",
      back: "v = √(3kT/m₀).",
    },
  ],

  related: ["phys-mol-mkt", "phys-mol-kinetic-energy", "phys-mol-ideal-gas"],
};
