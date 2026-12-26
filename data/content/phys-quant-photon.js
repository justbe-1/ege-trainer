/* ============================================================
   Тема «Фотоны: энергия и импульс».
   Раздел: Квантовая физика (физика).
   ============================================================ */

export default {
  id: "phys-quant-photon",

  theory: [
    { t: "h", text: "Фотон" },
    {
      t: "definition",
      term: "Фотон",
      text: "Квант электромагнитного излучения, обладающий энергией и импульсом, но не имеющий массы покоя.",
    },
    {
      t: "law",
      title: "Энергия фотона",
      statement: "Энергия фотона равна произведению постоянной Планка на частоту излучения.",
      formula: String.raw`E=h\nu`,
      conditions: "Фотон.",
      meaning: "Энергия фотона пропорциональна частоте.",
    },
    {
      t: "formula",
      latex: String.raw`E=h\nu`,
      caption: "Энергия фотона",
      variables: String.raw`\(h\) — постоянная Планка, \(\nu\) — частота.`,
      conditions: "Фотон.",
      example: String.raw`\(\nu=10^{15}\) Гц: \(E=6{,}6\cdot10^{-19}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\frac{hc}{\lambda}`,
      caption: "Через длину волны",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Фотон.",
      example: String.raw`\(\lambda=500\) нм: \(E\approx4\cdot10^{-19}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac h\lambda`,
      caption: "Импульс фотона",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Фотон.",
      example: String.raw`\(\lambda=500\) нм: \(p\approx1{,}32\cdot10^{-27}\) кг·м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac Ec`,
      caption: "Импульс через энергию",
      variables: String.raw`\(E\) — энергия.`,
      conditions: "Фотон.",
      example: String.raw`\(E=3\cdot10^{-19}\): \(p=10^{-27}\) кг·м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`E=pc`,
      caption: "Энергия через импульс",
      variables: String.raw`\(p\) — импульс.`,
      conditions: "Безмассовая частица.",
      example: String.raw`\(E=pc\).`,
    },
    {
      t: "formula",
      latex: String.raw`h=6{,}6\cdot10^{-34}`,
      caption: "Постоянная Планка",
      variables: String.raw`\(h\) — постоянная Планка.`,
      conditions: "СИ.",
      example: String.raw`\(h\approx6{,}6\cdot10^{-34}\) Дж·с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac c\lambda`,
      caption: "Частота",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Электромагнитная волна.",
      example: String.raw`\(\nu=c/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac c\nu`,
      caption: "Длина волны",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Электромагнитная волна.",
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
      latex: String.raw`p=\frac{h\nu}{c}`,
      caption: "Импульс через частоту",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Фотон.",
      example: String.raw`\(p=h\nu/c\).`,
    },
    {
      t: "law",
      title: "Фотон",
      statement: "Фотон движется со скоростью света, не имеет массы покоя и обладает энергией и импульсом.",
      formula: String.raw`p=\frac h\lambda`,
      conditions: "Фотон.",
      meaning: "Свет имеет корпускулярные свойства.",
    },
    {
      t: "derivation",
      title: "Энергия фотона",
      open: true,
      blocks: [
        { t: "p", text: "Энергия кванта пропорциональна частоте." },
        { t: "formula", latex: String.raw`E=h\nu.` },
        { t: "p", text: "Так как c = λν, получаем E = hc/λ." },
      ],
    },
    {
      t: "theorem",
      title: "Энергия фотона",
      statement: String.raw`\(E=h\nu=hc/\lambda\).`,
      conditions: "Фотон.",
      proof: [
        { t: "p", text: "Энергия кванта E = hν." },
        { t: "p", text: "Частота связана с длиной волны: ν = c/λ." },
      ],
    },
    {
      t: "svg",
      title: "Фотон",
      caption: "Фотон — квант электромагнитного излучения.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Фотон">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="480" y2="140"/>
    <path d="M 100 140 Q 140 60 180 140 Q 220 220 260 140 Q 300 60 340 140 Q 380 220 420 140 Q 460 60 500 140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="145">λ</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Фотон — квант света. Его энергия равна hν, импульс — h/λ, а масса покоя равна нулю.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Свет — поток частиц-фотонов с энергией и импульсом.",
    blocks: [
      {
        t: "p",
        text: "Фотон частотой 10¹⁵ Гц имеет энергию 6,6 · 10⁻³⁴ · 10¹⁵ = 6,6 · 10⁻¹⁹ Дж.",
      },
      {
        t: "p",
        text: "Импульс фотона p = h/λ.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Фотон имеет частоту \(10^{15}\) Гц. Найдите энергию.`,
      steps: [
        {
          text: String.raw`\(E=h\nu\).`,
          why: "Формула энергии фотона.",
        },
        {
          text: String.raw`\(E=6{,}6\cdot10^{-19}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "6,6·10⁻¹⁹ Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Частота фотона \(2\cdot10^{15}\) Гц. Найдите энергию.`,
      steps: [
        {
          text: String.raw`\(E=6{,}6\cdot10^{-34}\cdot2\cdot10^{15}\).`,
          why: "Формула энергии фотона.",
        },
        {
          text: String.raw`\(E=13{,}2\cdot10^{-19}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "13,2·10⁻¹⁹ Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Частота фотона \(0{,}5\cdot10^{15}\) Гц. Найдите энергию.`,
      steps: [
        {
          text: String.raw`\(E=6{,}6\cdot10^{-34}\cdot0{,}5\cdot10^{15}\).`,
          why: "Формула энергии фотона.",
        },
        {
          text: String.raw`\(E=3{,}3\cdot10^{-19}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "3,3·10⁻¹⁹ Дж",
    },
  ],

  problems: [
    {
      id: "phq1-1",
      statement: String.raw`Фотон имеет частоту \(10^{15}\) Гц. Найдите энергию (в \(10^{-19}\) Дж).`,
      hints: [
        String.raw`\(E=h\nu\).`,
        "Ответ 6,6.",
      ],
      answer: "6,6·10⁻¹⁹ Дж",
      check: ["6.6", "6,6", "6.6e-19", "6,6·10⁻¹⁹"],
      solution: [
        { t: "formula", latex: String.raw`E=6{,}6\cdot10^{-19}.` },
      ],
    },
    {
      id: "phq1-2",
      statement: String.raw`Фотон частотой \(2\cdot10^{15}\) Гц. Найдите энергию (в \(10^{-19}\) Дж).`,
      hints: [
        String.raw`\(E=6{,}6\cdot10^{-34}\cdot2\cdot10^{15}\).`,
        "Ответ 13,2.",
      ],
      answer: "13,2·10⁻¹⁹ Дж",
      check: ["13.2", "13,2", "13.2e-19", "13,2·10⁻¹⁹"],
      solution: [
        { t: "formula", latex: String.raw`E=13{,}2\cdot10^{-19}.` },
      ],
    },
    {
      id: "phq1-3",
      statement: String.raw`Фотон частотой \(0{,}5\cdot10^{15}\) Гц. Найдите энергию (в \(10^{-19}\) Дж).`,
      hints: [
        String.raw`\(E=6{,}6\cdot10^{-34}\cdot0{,}5\cdot10^{15}\).`,
        "Ответ 3,3.",
      ],
      answer: "3,3·10⁻¹⁹ Дж",
      check: ["3.3", "3,3", "3.3e-19", "3,3·10⁻¹⁹"],
      solution: [
        { t: "formula", latex: String.raw`E=3{,}3\cdot10^{-19}.` },
      ],
    },
    {
      id: "phq1-4",
      statement: String.raw`Энергия фотона \(6{,}6\cdot10^{-19}\) Дж. Найдите частоту (в \(10^{15}\) Гц).`,
      hints: [
        String.raw`\(\nu=E/h\).`,
        "Ответ 1.",
      ],
      answer: "10¹⁵ Гц",
      check: ["1", "1e15", "10¹⁵"],
      solution: [
        { t: "formula", latex: String.raw`\nu=10^{15}.` },
      ],
    },
    {
      id: "phq1-5",
      statement: String.raw`Энергия фотона \(3\cdot10^{-19}\) Дж. Найдите импульс (в \(10^{-27}\) кг·м/с).`,
      hints: [
        String.raw`\(p=E/c\).`,
        "Ответ 1.",
      ],
      answer: "10⁻²⁷ кг·м/с",
      check: ["1", "1e-27", "10⁻²⁷"],
      solution: [
        { t: "formula", latex: String.raw`p=10^{-27}.` },
      ],
    },
    {
      id: "phq1-6",
      statement: String.raw`Длина волны фотона \(500\) нм. Найдите энергию (в \(10^{-19}\) Дж).`,
      hints: [
        String.raw`\(E=hc/\lambda\).`,
        "Ответ ≈4.",
      ],
      answer: "≈4·10⁻¹⁹ Дж",
      check: ["4", "3.96", "3,96", "4e-19", "3,96·10⁻¹⁹"],
      solution: [
        { t: "formula", latex: String.raw`E\approx4\cdot10^{-19}.` },
      ],
    },
    {
      id: "phq1-7",
      statement: String.raw`Длина волны фотона \(500\) нм. Найдите импульс (в \(10^{-27}\) кг·м/с).`,
      hints: [
        String.raw`\(p=h/\lambda\).`,
        "Ответ ≈1,32.",
      ],
      answer: "≈1,32·10⁻²⁷ кг·м/с",
      check: ["1.32", "1,32", "1.32e-27", "1,32·10⁻²⁷"],
      solution: [
        { t: "formula", latex: String.raw`p\approx1{,}32\cdot10^{-27}.` },
      ],
    },
    {
      id: "phq1-8",
      statement: String.raw`Энергия фотона \(6{,}6\cdot10^{-19}\) Дж. Найдите импульс (в \(10^{-27}\) кг·м/с).`,
      hints: [
        String.raw`\(p=E/c\).`,
        "Ответ 2,2.",
      ],
      answer: "2,2·10⁻²⁷ кг·м/с",
      check: ["2.2", "2,2", "2.2e-27", "2,2·10⁻²⁷"],
      solution: [
        { t: "formula", latex: String.raw`p=2{,}2\cdot10^{-27}.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают частоту и длину волны.",
    "Считают, что фотон имеет массу покоя.",
    "Забывают постоянную Планка.",
    "Неверно переводят нанометры в метры.",
    "Путают энергию и импульс фотона.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Через длину волны", String.raw`\(E=hc/\lambda\)`],
      ["Импульс", String.raw`\(p=h/\lambda\)`],
      ["Импульс через энергию", String.raw`\(p=E/c\)`],
      ["Энергия через импульс", String.raw`\(E=pc\)`],
      ["Постоянная Планка", String.raw`\(h=6{,}6\cdot10^{-34}\)`],
      ["Частота", String.raw`\(\nu=c/\lambda\)`],
      ["Длина волны", String.raw`\(\lambda=c/\nu\)`],
    ],
  },

  cards: [
    {
      id: "phq1-card-1",
      front: "Энергия фотона?",
      back: "E = hν.",
    },
    {
      id: "phq1-card-2",
      front: "h = ?",
      back: "6,6 · 10⁻³⁴ Дж·с.",
    },
    {
      id: "phq1-card-3",
      front: "Импульс фотона?",
      back: "p = h/λ = E/c.",
    },
  ],

  related: ["phys-quant-photoeffect", "phys-srt-energy", "phys-emo-waves"],
};
