/* ============================================================
   Тема «Резонанс».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-resonance",

  theory: [
    { t: "h", text: "Резонанс" },
    {
      t: "definition",
      term: "Вынужденные колебания",
      text: "Колебания, совершаемые под действием периодически изменяющейся внешней силы.",
    },
    {
      t: "definition",
      term: "Резонанс",
      text: "Резкое возрастание амплитуды вынужденных колебаний при совпадении частоты внешней силы с собственной частотой системы.",
    },
    {
      t: "law",
      title: "Резонанс",
      statement: "Резонанс наступает, когда частота вынуждающей силы совпадает с собственной частотой колебательной системы.",
      formula: String.raw`\nu_{\mathrm{dr}}=\nu_0`,
      conditions: "Вынужденные колебания.",
      meaning: "Амплитуда достигает максимума.",
    },
    {
      t: "formula",
      latex: String.raw`\nu_{\mathrm{dr}}=\nu_0`,
      caption: "Условие резонанса",
      variables: String.raw`\(\nu_{\mathrm{dr}}\) — частота вынуждающей силы, \(\nu_0\) — собственная частота.`,
      conditions: "Резонанс.",
      example: String.raw`Собственная частота 2 Гц: резонанс при 2 Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega_{\mathrm{dr}}=\omega_0`,
      caption: "Через циклическую частоту",
      variables: String.raw`\(\omega_{\mathrm{dr}}\) — циклическая частота силы.`,
      conditions: "Резонанс.",
      example: String.raw`\(\omega_0=10\): резонанс при \(\omega_{\mathrm{dr}}=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`\omega_0=\sqrt{\frac gl}`,
      caption: "Собственная частота маятника",
      variables: String.raw`\(l\) — длина нити.`,
      conditions: "Математический маятник.",
      example: String.raw`\(l=1\), \(g=10\): \(\omega_0\approx3{,}16\).`,
    },
    {
      t: "formula",
      latex: String.raw`\omega_0=\sqrt{\frac km}`,
      caption: "Собственная частота пружинного маятника",
      variables: String.raw`\(k\) — жёсткость, \(m\) — масса.`,
      conditions: "Пружинный маятник.",
      example: String.raw`\(k=20\), \(m=0{,}2\): \(\omega_0=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`T_0=2\pi\sqrt{\frac lg}`,
      caption: "Период маятника",
      variables: String.raw`\(l\) — длина нити.`,
      conditions: "Математический маятник.",
      example: String.raw`\(l=1\), \(g=10\): \(T_0\approx1{,}99\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`T_0=2\pi\sqrt{\frac mk}`,
      caption: "Период пружинного маятника",
      variables: String.raw`\(m\) — масса, \(k\) — жёсткость.`,
      conditions: "Пружинный маятник.",
      example: String.raw`\(m=0{,}2\), \(k=20\): \(T_0\approx0{,}628\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu_0=\frac1T_0`,
      caption: "Собственная частота",
      variables: String.raw`\(T_0\) — собственный период.`,
      conditions: "Колебания.",
      example: String.raw`\(T_0=2\): \(\nu_0=0{,}5\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu_0=\frac{1}{2\pi}\sqrt{\frac gl}`,
      caption: "Частота маятника",
      variables: String.raw`\(l\) — длина нити.`,
      conditions: "Математический маятник.",
      example: String.raw`\(l=1\), \(g=10\): \(\nu_0\approx0{,}503\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu_0=\frac{1}{2\pi}\sqrt{\frac km}`,
      caption: "Частота пружинного маятника",
      variables: String.raw`\(k\) — жёсткость, \(m\) — масса.`,
      conditions: "Пружинный маятник.",
      example: String.raw`\(k=20\), \(m=0{,}2\): \(\nu_0\approx1{,}59\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`A=A_{\max}`,
      caption: "Максимальная амплитуда",
      variables: String.raw`\(A\) — амплитуда.`,
      conditions: "Резонанс.",
      example: String.raw`Амплитуда резко возрастает.`,
    },
    {
      t: "law",
      title: "Условие резонанса",
      statement: "При совпадении частоты внешней силы с собственной частотой система отдаёт максимум энергии и амплитуда резко растёт.",
      formula: String.raw`\omega_{\mathrm{dr}}=\omega_0`,
      conditions: "Малое затухание.",
      meaning: "Резонанс может быть полезным и разрушительным.",
    },
    {
      t: "derivation",
      title: "Собственная частота пружинного маятника",
      open: true,
      blocks: [
        { t: "p", text: "Период пружинного маятника равен T = 2π√(m/k)." },
        { t: "p", text: "Циклическая частота связана с периодом:" },
        { t: "formula", latex: String.raw`\omega_0=\frac{2\pi}{T_0}=\sqrt{\frac km}.` },
      ],
    },
    {
      t: "theorem",
      title: "Резонанс",
      statement: "Амплитуда вынужденных колебаний максимальна, когда частота внешней силы равна собственной частоте системы.",
      conditions: "Вынужденные колебания.",
      proof: [
        { t: "p", text: "При совпадении частот энергия от источника передаётся системе наиболее эффективно." },
        { t: "p", text: "Амплитуда достигает максимума." },
      ],
    },
    {
      t: "svg",
      title: "Резонансная кривая",
      caption: "Амплитуда максимальна при совпадении частот.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Резонансная кривая">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="70" y1="230" x2="500" y2="230"/>
    <line x1="70" y1="230" x2="70" y2="50"/>
    <path d="M 100 220 Q 200 220 260 180 Q 280 50 300 70 Q 320 180 360 210 Q 430 230 490 230"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="235">ν</text>
    <text x="40" y="50">A</text>
    <text x="270" y="255">ν₀</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Резонанс возникает при совпадении частоты вынуждающей силы с собственной частотой системы. Это явление учитывают при строительстве мостов, зданий и машин.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Если раскачивать качели в такт их собственным колебаниям, амплитуда растёт. Это резонанс.",
    blocks: [
      {
        t: "p",
        text: "Резонанс — когда внешняя частота совпадает с собственной.",
      },
      {
        t: "p",
        text: "Собственная частота пружинного маятника: ω₀ = √(k/m).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Длина математического маятника \(1\) м, \(g=10\ \mathrm{m/s^2}\). Найдите собственную частоту.`,
      steps: [
        {
          text: String.raw`\(\nu_0=\frac{1}{2\pi}\sqrt{g/l}\).`,
          why: "Формула частоты.",
        },
        {
          text: String.raw`\(\nu_0\approx0{,}503\) Гц.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈0,503 Гц",
    },
    {
      title: "Средний пример",
      statement: String.raw`Масса груза \(0{,}2\) кг, жёсткость пружины \(20\) Н/м. Найдите циклическую частоту.`,
      steps: [
        {
          text: String.raw`\(\omega_0=\sqrt{k/m}\).`,
          why: "Формула частоты.",
        },
        {
          text: String.raw`\(\omega_0=10\) рад/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 рад/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Собственная частота системы 2 Гц. При какой частоте вынуждающей силы наступит резонанс?",
      steps: [
        {
          text: String.raw`\(\nu_{\mathrm{dr}}=\nu_0\).`,
          why: "Условие резонанса.",
        },
        {
          text: "При 2 Гц.",
          why: "Совпадение частот.",
        },
      ],
      answer: "2 Гц",
    },
  ],

  problems: [
    {
      id: "phosr-1",
      statement: String.raw`Длина математического маятника \(1\) м, \(g=10\ \mathrm{m/s^2}\). Найдите собственную частоту.`,
      hints: [
        String.raw`\(\nu_0=1/(2\pi)\sqrt{g/l}\).`,
        "Ответ ≈0,503 Гц.",
      ],
      answer: "≈0,503 Гц",
      check: ["0.503", "0,503", "0.503Гц", "0,503 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu_0\approx0{,}503.` },
      ],
    },
    {
      id: "phosr-2",
      statement: String.raw`Масса груза \(0{,}2\) кг, жёсткость пружины \(20\) Н/м. Найдите циклическую частоту.`,
      hints: [
        String.raw`\(\omega_0=\sqrt{k/m}\).`,
        "Ответ 10 рад/с.",
      ],
      answer: "10 рад/с",
      check: ["10", "10рад/с", "10 рад/с"],
      solution: [
        { t: "formula", latex: String.raw`\omega_0=10.` },
      ],
    },
    {
      id: "phosr-3",
      statement: String.raw`Собственный период \(2\) с. Найдите собственную частоту.`,
      hints: [
        String.raw`\(\nu_0=1/T_0\).`,
        "Ответ 0,5 Гц.",
      ],
      answer: "0,5 Гц",
      check: ["0.5", "0,5", "0.5Гц", "0,5 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu_0=0{,}5.` },
      ],
    },
    {
      id: "phosr-4",
      statement: String.raw`Длина математического маятника \(0{,}25\) м, \(g=10\ \mathrm{m/s^2}\). Найдите собственную частоту.`,
      hints: [
        String.raw`\(\nu_0=1/(2\pi)\sqrt{g/l}\).`,
        "Ответ ≈1,007 Гц.",
      ],
      answer: "≈1,007 Гц",
      check: ["1.007", "1,007", "1.007Гц", "1,007 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu_0\approx1{,}007.` },
      ],
    },
    {
      id: "phosr-5",
      statement: String.raw`Жёсткость пружины \(100\) Н/м, масса груза \(1\) кг. Найдите циклическую частоту.`,
      hints: [
        String.raw`\(\omega_0=\sqrt{k/m}\).`,
        "Ответ 10 рад/с.",
      ],
      answer: "10 рад/с",
      check: ["10", "10рад/с", "10 рад/с"],
      solution: [
        { t: "formula", latex: String.raw`\omega_0=10.` },
      ],
    },
    {
      id: "phosr-6",
      statement: "Собственная частота системы 3 Гц. При какой частоте вынуждающей силы наступит резонанс?",
      hints: [
        "При совпадении частот.",
        "Ответ 3 Гц.",
      ],
      answer: "3 Гц",
      check: ["3", "3Гц", "3 Гц"],
      solution: [
        { t: "p", text: "Резонанс при частоте 3 Гц." },
      ],
    },
    {
      id: "phosr-7",
      statement: "Собственная частота системы 1,5 Гц. При какой частоте вынуждающей силы наступит резонанс?",
      hints: [
        "При совпадении частот.",
        "Ответ 1,5 Гц.",
      ],
      answer: "1,5 Гц",
      check: ["1.5", "1,5", "1.5Гц", "1,5 Гц"],
      solution: [
        { t: "p", text: "Резонанс при частоте 1,5 Гц." },
      ],
    },
    {
      id: "phosr-8",
      statement: String.raw`Длина математического маятника \(0{,}98\) м, \(g=9{,}8\ \mathrm{m/s^2}\). Найдите циклическую частоту.`,
      hints: [
        String.raw`\(\omega_0=\sqrt{g/l}\).`,
        "Ответ ≈3,16 рад/с.",
      ],
      answer: "≈3,16 рад/с",
      check: ["3.16", "3,16", "3.16рад/с", "3,16 рад/с"],
      solution: [
        { t: "formula", latex: String.raw`\omega_0\approx3{,}16.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что резонанс наступает при любой частоте.",
    "Путают собственную и вынужденную частоты.",
    "Забывают, что резонанс возможен при совпадении частот.",
    "Считают, что амплитуда при резонансе бесконечна.",
    "Не учитывают затухание.",
    "Ошибаются в формулах собственной частоты.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Резонанс", String.raw`\(\nu_{\mathrm{dr}}=\nu_0\)`],
      ["Циклическая частота", String.raw`\(\omega_{\mathrm{dr}}=\omega_0\)`],
      ["Маятник", String.raw`\(\omega_0=\sqrt{g/l}\)`],
      ["Пружина", String.raw`\(\omega_0=\sqrt{k/m}\)`],
      ["Период маятника", String.raw`\(T_0=2\pi\sqrt{l/g}\)`],
      ["Период пружины", String.raw`\(T_0=2\pi\sqrt{m/k}\)`],
      ["Частота", String.raw`\(\nu_0=1/T_0\)`],
      ["Амплитуда", String.raw`\(A=A_{\max}\)`],
    ],
  },

  cards: [
    {
      id: "phosr-card-1",
      front: "Резонанс?",
      back: "Совпадение частоты вынуждающей силы с собственной частотой системы.",
    },
    {
      id: "phosr-card-2",
      front: "Условие резонанса?",
      back: "νвын = ν₀.",
    },
    {
      id: "phosr-card-3",
      front: "Собственная частота пружинного маятника?",
      back: "ω₀ = √(k/m).",
    },
  ],

  related: ["phys-osc-harmonic", "phys-osc-pendulums", "phys-osc-interference"],
};
