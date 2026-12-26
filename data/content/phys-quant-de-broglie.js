/* ============================================================
   Тема «Волны де Бройля».
   Раздел: Квантовая физика (физика).
   ============================================================ */

export default {
  id: "phys-quant-de-broglie",

  theory: [
    { t: "h", text: "Волны де Бройля" },
    {
      t: "definition",
      term: "Волна де Бройля",
      text: "Волна, сопоставляемая движущейся частице, длина которой определяется её импульсом.",
    },
    {
      t: "law",
      title: "Гипотеза де Бройля",
      statement: "Каждой движущейся частице соответствует волна, длина которой обратно пропорциональна импульсу.",
      formula: String.raw`\lambda=\frac hp`,
      conditions: "Частица.",
      meaning: "Волновые свойства микрочастиц подтверждены дифракцией.",
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac hp`,
      caption: "Длина волны",
      variables: String.raw`\(h\) — постоянная Планка, \(p\) — импульс.`,
      conditions: "Частица.",
      example: String.raw`\(p=6{,}6\cdot10^{-34}\): \(\lambda=1\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac h\lambda`,
      caption: "Импульс",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Частица.",
      example: String.raw`\(\lambda=2\): \(p=3{,}3\cdot10^{-34}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{h}{mv}`,
      caption: "Через массу и скорость",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "Частица.",
      example: String.raw`\(m=1\), \(v=1\): \(\lambda=6{,}6\cdot10^{-34}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`p=mv`,
      caption: "Импульс",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "Частица.",
      example: String.raw`\(p=mv\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{h}{\sqrt{2mE_k}}`,
      caption: "Через кинетическую энергию",
      variables: String.raw`\(E_k\) — кинетическая энергия.`,
      conditions: "Частица.",
      example: String.raw`\(\lambda=h/\sqrt{2mE_k}\).`,
    },
    {
      t: "formula",
      latex: String.raw`E_k=\frac{mv^2}{2}`,
      caption: "Кинетическая энергия",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "Частица.",
      example: String.raw`\(E_k=mv^2/2\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{h}{m\lambda}`,
      caption: "Скорость",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Частица.",
      example: String.raw`\(v=h/(m\lambda)\).`,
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
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`E=h\nu`,
      caption: "Энергия фотона",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Фотон.",
      example: String.raw`\(E=h\nu\).`,
    },
    {
      t: "law",
      title: "Волны де Бройля",
      statement: "Длина волны частицы обратно пропорциональна её импульсу и массе.",
      formula: String.raw`\lambda=\frac h p`,
      conditions: "Частица.",
      meaning: "Волновые свойства особенно заметны для микрочастиц.",
    },
    {
      t: "derivation",
      title: "Длина волны де Бройля",
      open: true,
      blocks: [
        { t: "p", text: "Для фотона импульс равен h/λ." },
        { t: "p", text: "Де Бройль распространил это соотношение на частицы." },
        { t: "formula", latex: String.raw`\lambda=\frac hp.` },
      ],
    },
    {
      t: "theorem",
      title: "Длина волны де Бройля",
      statement: String.raw`\(\lambda=h/p\).`,
      conditions: "Частица.",
      proof: [
        { t: "p", text: "Для фотона p = h/λ." },
        { t: "p", text: "Гипотеза де Бройля обобщает это на все частицы." },
      ],
    },
    {
      t: "svg",
      title: "Волна де Бройля",
      caption: "Частице соответствует волна длиной h/p.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Волна де Бройля">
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
      text: "Волна де Бройля описывает волновые свойства частицы. Её длина равна h/p и уменьшается с ростом массы и скорости.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Частицы тоже ведут себя как волны.",
    blocks: [
      {
        t: "p",
        text: "Частица с импульсом 6,6 · 10⁻³⁴ кг·м/с имеет длину волны 1 м.",
      },
      {
        t: "p",
        text: "Для макротел длина волны незаметно мала.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Импульс частицы \(6{,}6\cdot10^{-34}\) кг·м/с. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=h/p\).`,
          why: "Формула де Бройля.",
        },
        {
          text: String.raw`\(\lambda=1\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Импульс частицы \(13{,}2\cdot10^{-34}\) кг·м/с. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=6{,}6/13{,}2\).`,
          why: "Формула де Бройля.",
        },
        {
          text: String.raw`\(\lambda=0{,}5\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Импульс частицы \(3{,}3\cdot10^{-34}\) кг·м/с. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=6{,}6/3{,}3\).`,
          why: "Формула де Бройля.",
        },
        {
          text: String.raw`\(\lambda=2\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 м",
    },
  ],

  problems: [
    {
      id: "phq3-1",
      statement: String.raw`Импульс частицы \(6{,}6\cdot10^{-34}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=h/p\).`,
        "Ответ 1 м.",
      ],
      answer: "1 м",
      check: ["1", "1м", "1 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=1.` },
      ],
    },
    {
      id: "phq3-2",
      statement: String.raw`Импульс частицы \(13{,}2\cdot10^{-34}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(6{,}6/13{,}2\).`,
        "Ответ 0,5 м.",
      ],
      answer: "0,5 м",
      check: ["0.5", "0,5", "0.5м", "0,5 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=0{,}5.` },
      ],
    },
    {
      id: "phq3-3",
      statement: String.raw`Импульс частицы \(3{,}3\cdot10^{-34}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(6{,}6/3{,}3\).`,
        "Ответ 2 м.",
      ],
      answer: "2 м",
      check: ["2", "2м", "2 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=2.` },
      ],
    },
    {
      id: "phq3-4",
      statement: String.raw`Импульс частицы \(6{,}6\cdot10^{-33}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(6{,}6\cdot10^{-34}/(6{,}6\cdot10^{-33})\).`,
        "Ответ 0,1 м.",
      ],
      answer: "0,1 м",
      check: ["0.1", "0,1", "0.1м", "0,1 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=0{,}1.` },
      ],
    },
    {
      id: "phq3-5",
      statement: String.raw`Длина волны \(2\) м. Найдите импульс (в \(10^{-34}\) кг·м/с).`,
      hints: [
        String.raw`\(p=h/\lambda\).`,
        "Ответ 3,3.",
      ],
      answer: "3,3·10⁻³⁴ кг·м/с",
      check: ["3.3", "3,3", "3.3e-34", "3,3·10⁻³⁴"],
      solution: [
        { t: "formula", latex: String.raw`p=3{,}3\cdot10^{-34}.` },
      ],
    },
    {
      id: "phq3-6",
      statement: String.raw`Длина волны \(1\) м. Найдите импульс (в \(10^{-34}\) кг·м/с).`,
      hints: [
        String.raw`\(p=h/\lambda\).`,
        "Ответ 6,6.",
      ],
      answer: "6,6·10⁻³⁴ кг·м/с",
      check: ["6.6", "6,6", "6.6e-34", "6,6·10⁻³⁴"],
      solution: [
        { t: "formula", latex: String.raw`p=6{,}6\cdot10^{-34}.` },
      ],
    },
    {
      id: "phq3-7",
      statement: String.raw`Масса \(1\) кг, скорость \(1\) м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=h/(mv)\).`,
        "Ответ 6,6·10⁻³⁴ м.",
      ],
      answer: "6,6·10⁻³⁴ м",
      check: ["6.6e-34", "6,6e-34", "6.6*10^-34", "6,6·10⁻³⁴"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx6{,}6\cdot10^{-34}.` },
      ],
    },
    {
      id: "phq3-8",
      statement: String.raw`Импульс частицы \(1{,}65\cdot10^{-34}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(6{,}6/1{,}65\).`,
        "Ответ 4 м.",
      ],
      answer: "4 м",
      check: ["4", "4м", "4 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают импульс и скорость.",
    "Забывают постоянную Планка.",
    "Считают, что волновые свойства важны для макротел.",
    "Неверно применяют формулу через кинетическую энергию.",
    "Ошибаются в степенях числа 10.",
    "Путают длину волны фотона и частицы.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Длина волны", String.raw`\(\lambda=h/p\)`],
      ["Импульс", String.raw`\(p=h/\lambda\)`],
      ["Через скорость", String.raw`\(\lambda=h/(mv)\)`],
      ["Импульс", String.raw`\(p=mv\)`],
      ["Через энергию", String.raw`\(\lambda=h/\sqrt{2mE_k}\)`],
      ["Кинетическая энергия", String.raw`\(E_k=mv^2/2\)`],
      ["Скорость", String.raw`\(v=h/(m\lambda)\)`],
      ["Постоянная Планка", String.raw`\(h=6{,}6\cdot10^{-34}\)`],
    ],
  },

  cards: [
    {
      id: "phq3-card-1",
      front: "Длина волны де Бройля?",
      back: "λ = h/p.",
    },
    {
      id: "phq3-card-2",
      front: "Что описывает волна де Бройля?",
      back: "Волновые свойства частиц.",
    },
    {
      id: "phq3-card-3",
      front: "Через массу и скорость?",
      back: "λ = h/(mv).",
    },
  ],

  related: ["phys-quant-photon", "phys-quant-photoeffect", "phys-atom-bohr"],
};
