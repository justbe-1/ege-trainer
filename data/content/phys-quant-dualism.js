/* ============================================================
   Тема «Корпускулярно-волновой дуализм».
   Раздел: Квантовая физика (физика).
   ============================================================ */

export default {
  id: "phys-quant-dualism",

  theory: [
    { t: "h", text: "Корпускулярно-волновой дуализм" },
    {
      t: "definition",
      term: "Корпускулярно-волновой дуализм",
      text: "Свойство микрочастиц проявлять одновременно корпускулярные и волновые свойства.",
    },
    {
      t: "definition",
      term: "Гипотеза де Бройля",
      text: "Каждой движущейся частице соответствует волна, длина которой определяется её импульсом.",
    },
    {
      t: "law",
      title: "Корпускулярно-волновой дуализм",
      statement: "Свет обладает и корпускулярными, и волновыми свойствами: энергия и импульс фотона связаны с его частотой и длиной волны.",
      formula: String.raw`\lambda=\frac hp`,
      conditions: "Микрочастица.",
      meaning: "Частица и волна — две стороны одного явления.",
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac hp`,
      caption: "Длина волны де Бройля",
      variables: String.raw`\(h\) — постоянная Планка, \(p\) — импульс.`,
      conditions: "Частица.",
      example: String.raw`\(p=6{,}6\cdot10^{-24}\): \(\lambda=10^{-10}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac h\lambda`,
      caption: "Импульс",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Частица.",
      example: String.raw`\(p=h/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{h}{mv}`,
      caption: "Через массу и скорость",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "Частица.",
      example: String.raw`\(m=9{,}1\cdot10^{-31}\), \(v=10^6\): \(\lambda\approx7{,}3\cdot10^{-10}\) м.`,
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
      latex: String.raw`E=h\nu`,
      caption: "Энергия фотона",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Фотон.",
      example: String.raw`\(E=h\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac Ec`,
      caption: "Импульс фотона",
      variables: String.raw`\(E\) — энергия.`,
      conditions: "Фотон.",
      example: String.raw`\(p=E/c\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=pc`,
      caption: "Энергия через импульс",
      variables: String.raw`\(p\) — импульс.`,
      conditions: "Фотон.",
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
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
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
      t: "law",
      title: "Гипотеза де Бройля",
      statement: "Длина волны частицы обратно пропорциональна её импульсу.",
      formula: String.raw`\lambda=\frac hp`,
      conditions: "Частица.",
      meaning: "Волновые свойства микрочастиц наблюдаются в опытах по дифракции.",
    },
    {
      t: "derivation",
      title: "Длина волны де Бройля",
      open: true,
      blocks: [
        { t: "p", text: "Для фотона E = hν и p = E/c." },
        { t: "p", text: "Де Бройль предположил, что это верно для любой частицы." },
        { t: "formula", latex: String.raw`\lambda=\frac hp.` },
      ],
    },
    {
      t: "theorem",
      title: "Гипотеза де Бройля",
      statement: String.raw`\(\lambda=h/p\).`,
      conditions: "Частица.",
      proof: [
        { t: "p", text: "Для фотона p = h/λ." },
        { t: "p", text: "Де Бройль распространил соотношение на все частицы." },
      ],
    },
    {
      t: "svg",
      title: "Дифракция электронов",
      caption: "Электроны дают дифракционную картину, подтверждая волновые свойства.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Дифракция электронов">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="460" y2="140"/>
    <circle cx="200" cy="140" r="8"/>
    <circle cx="300" cy="100" r="8"/>
    <circle cx="300" cy="180" r="8"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="180" y="125">e</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Корпускулярно-волновой дуализм означает, что микрочастицы обладают и свойствами частиц, и свойствами волн. Длина волны де Бройля равна h/p.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Электрон — и частица, и волна.",
    blocks: [
      {
        t: "p",
        text: "Длина волны электрона при скорости 10⁶ м/с около 7,3 · 10⁻¹⁰ м.",
      },
      {
        t: "p",
        text: "Поэтому электроны дают дифракционную картину.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Импульс частицы \(6{,}6\cdot10^{-24}\) кг·м/с. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=h/p\).`,
          why: "Формула де Бройля.",
        },
        {
          text: String.raw`\(\lambda=10^{-10}\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "10⁻¹⁰ м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Масса электрона \(9{,}1\cdot10^{-31}\) кг, скорость \(10^6\) м/с. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=h/(mv)\).`,
          why: "Формула де Бройля.",
        },
        {
          text: String.raw`\(\lambda\approx7{,}3\cdot10^{-10}\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈7,3·10⁻¹⁰ м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Импульс частицы \(3{,}3\cdot10^{-24}\) кг·м/с. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=h/p\).`,
          why: "Формула де Бройля.",
        },
        {
          text: String.raw`\(\lambda=2\cdot10^{-10}\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "2·10⁻¹⁰ м",
    },
  ],

  problems: [
    {
      id: "phdual-1",
      statement: String.raw`Импульс частицы \(6{,}6\cdot10^{-24}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=h/p\).`,
        "Ответ 10⁻¹⁰ м.",
      ],
      answer: "10⁻¹⁰ м",
      check: ["1e-10", "10^-10", "10⁻¹⁰"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=10^{-10}.` },
      ],
    },
    {
      id: "phdual-2",
      statement: String.raw`Масса электрона \(9{,}1\cdot10^{-31}\) кг, скорость \(10^6\) м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=h/(mv)\).`,
        "Ответ ≈7,3·10⁻¹⁰ м.",
      ],
      answer: "≈7,3·10⁻¹⁰ м",
      check: ["7.3e-10", "7,3e-10", "7.3*10^-10", "7,3·10⁻¹⁰"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx7{,}3\cdot10^{-10}.` },
      ],
    },
    {
      id: "phdual-3",
      statement: String.raw`Импульс частицы \(3{,}3\cdot10^{-24}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=h/p\).`,
        "Ответ 2·10⁻¹⁰ м.",
      ],
      answer: "2·10⁻¹⁰ м",
      check: ["2e-10", "2*10^-10", "2·10⁻¹⁰"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=2\cdot10^{-10}.` },
      ],
    },
    {
      id: "phdual-4",
      statement: String.raw`Длина волны частицы \(10^{-10}\) м. Найдите импульс.`,
      hints: [
        String.raw`\(p=h/\lambda\).`,
        "Ответ 6,6·10⁻²⁴ кг·м/с.",
      ],
      answer: "6,6·10⁻²⁴ кг·м/с",
      check: ["6.6e-24", "6,6e-24", "6.6*10^-24", "6,6·10⁻²⁴"],
      solution: [
        { t: "formula", latex: String.raw`p\approx6{,}6\cdot10^{-24}.` },
      ],
    },
    {
      id: "phdual-5",
      statement: String.raw`Масса \(10^{-3}\) кг, скорость \(1\) м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=h/(mv)\).`,
        "Ответ 6,6·10⁻³¹ м.",
      ],
      answer: "6,6·10⁻³¹ м",
      check: ["6.6e-31", "6,6e-31", "6.6*10^-31", "6,6·10⁻³¹"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx6{,}6\cdot10^{-31}.` },
      ],
    },
    {
      id: "phdual-6",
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
      id: "phdual-7",
      statement: String.raw`Импульс частицы \(1{,}32\cdot10^{-24}\) кг·м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=h/p\).`,
        "Ответ 5·10⁻¹⁰ м.",
      ],
      answer: "5·10⁻¹⁰ м",
      check: ["5e-10", "5*10^-10", "5·10⁻¹⁰"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=5\cdot10^{-10}.` },
      ],
    },
    {
      id: "phdual-8",
      statement: String.raw`Длина волны частицы \(2\cdot10^{-10}\) м. Найдите импульс.`,
      hints: [
        String.raw`\(p=h/\lambda\).`,
        "Ответ 3,3·10⁻²⁴ кг·м/с.",
      ],
      answer: "3,3·10⁻²⁴ кг·м/с",
      check: ["3.3e-24", "3,3e-24", "3.3*10^-24", "3,3·10⁻²⁴"],
      solution: [
        { t: "formula", latex: String.raw`p\approx3{,}3\cdot10^{-24}.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что электрон — только частица.",
    "Забывают постоянную Планка.",
    "Путают импульс и энергию.",
    "Неверно переводят единицы измерения.",
    "Считают, что волновые свойства заметны для макротел.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Длина волны де Бройля", String.raw`\(\lambda=h/p\)`],
      ["Импульс", String.raw`\(p=h/\lambda\)`],
      ["Через скорость", String.raw`\(\lambda=h/(mv)\)`],
      ["Импульс", String.raw`\(p=mv\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Импульс фотона", String.raw`\(p=E/c\)`],
      ["Постоянная Планка", String.raw`\(h=6{,}6\cdot10^{-34}\)`],
      ["Через энергию", String.raw`\(\lambda=h/\sqrt{2mE_k}\)`],
    ],
  },

  cards: [
    {
      id: "phdual-card-1",
      front: "Длина волны де Бройля?",
      back: "λ = h/p.",
    },
    {
      id: "phdual-card-2",
      front: "Корпускулярно-волновой дуализм?",
      back: "Частица обладает и волновыми свойствами.",
    },
    {
      id: "phdual-card-3",
      front: "Почему электроны дают дифракцию?",
      back: "Им соответствует волна де Бройля.",
    },
  ],

  related: ["phys-quant-photon", "phys-quant-de-broglie", "phys-quant-photoeffect"],
};
