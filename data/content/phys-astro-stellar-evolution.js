/* ============================================================
   Тема «Эволюция звёзд».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-stellar-evolution",

  theory: [
    { t: "h", text: "Эволюция звёзд" },
    {
      t: "definition",
      term: "Эволюция звезды",
      text: "Последовательность стадий изменения звезды от образования до конечного состояния.",
    },
    {
      t: "definition",
      term: "Главная последовательность",
      text: "Стадия, на которой звезда излучает за счёт синтеза гелия из водорода.",
    },
    {
      t: "law",
      title: "Эволюция звёзд",
      statement: "Звезда образуется из газопылевого облака, проходит главную последовательность, а затем превращается в красного гиганта или сверхгиганта.",
      formula: String.raw`L=4\pi R^2\sigma T^4`,
      conditions: "Звезда.",
      meaning: "Светимость и температура меняются на разных стадиях.",
    },
    {
      t: "law",
      title: "Конечные состояния",
      statement: "Конечное состояние звезды зависит от её массы: белый карлик, нейтронная звезда или чёрная дыра.",
      formula: String.raw`E=\Delta mc^2`,
      conditions: "Эволюция звезды.",
      meaning: "Массивные звёзды заканчивают жизнь взрывом сверхновой.",
    },
    {
      t: "formula",
      latex: String.raw`L=4\pi R^2\sigma T^4`,
      caption: "Светимость",
      variables: String.raw`\(R\) — радиус, \(T\) — температура.`,
      conditions: "Звезда.",
      example: String.raw`\(L=4\pi R^2\sigma T^4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{L}{L_{\odot}}=\left(\frac{R}{R_{\odot}}\right)^2\left(\frac{T}{T_{\odot}}\right)^4`,
      caption: "Отношение светимостей",
      variables: String.raw`\(L_{\odot},R_{\odot},T_{\odot}\) — параметры Солнца.`,
      conditions: "Звезда.",
      example: String.raw`\(R=10R_{\odot}\), \(T=T_{\odot}\): \(L=100L_{\odot}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda_{\max}=\frac bT`,
      caption: "Закон Вина",
      variables: String.raw`\(b\) — постоянная Вина.`,
      conditions: "Тепловое излучение.",
      example: String.raw`\(T=3000\) К: \(\lambda_{\max}\approx967\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta mc^2`,
      caption: "Энергия термоядерного синтеза",
      variables: String.raw`\(\Delta m\) — дефект массы.`,
      conditions: "Недра звезды.",
      example: String.raw`\(E=\Delta mc^2\).`,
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
      latex: String.raw`\sigma=5{,}67\cdot10^{-8}`,
      caption: "Постоянная Стефана–Больцмана",
      variables: String.raw`\(\sigma\) — постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(\sigma\approx5{,}67\cdot10^{-8}\) Вт/(м²·К⁴).`,
    },
    {
      t: "formula",
      latex: String.raw`b=2{,}9\cdot10^{-3}`,
      caption: "Постоянная Вина",
      variables: String.raw`\(b\) — постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(b\approx2{,}9\cdot10^{-3}\) м·К.`,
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
      latex: String.raw`p=\frac h\lambda`,
      caption: "Импульс фотона",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Фотон.",
      example: String.raw`\(p=h/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=mc^2`,
      caption: "Связь массы и энергии",
      variables: String.raw`\(m\) — масса.`,
      conditions: "СТО.",
      example: String.raw`\(E=mc^2\).`,
    },
    {
      t: "derivation",
      title: "Светимость на разных стадиях",
      open: true,
      blocks: [
        { t: "p", text: "Светимость зависит от радиуса и температуры." },
        { t: "formula", latex: String.raw`L=4\pi R^2\sigma T^4.` },
        { t: "p", text: "Красные гиганты имеют большой радиус и низкую температуру." },
      ],
    },
    {
      t: "theorem",
      title: "Эволюция звёзд",
      statement: "Конечное состояние звезды определяется её массой.",
      conditions: "Эволюция звезды.",
      proof: [
        { t: "p", text: "Звёзды малой массы становятся белыми карликами." },
        { t: "p", text: "Массивные звёзды — нейтронными звёздами или чёрными дырами." },
      ],
    },
    {
      t: "svg",
      title: "Эволюция звезды",
      caption: "Звезда проходит стадии от облака до конечного состояния.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Эволюция звезды">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="100" cy="140" r="30"/>
    <circle cx="230" cy="140" r="40"/>
    <circle cx="370" cy="140" r="55"/>
    <circle cx="490" cy="140" r="12"/>
    <line x1="130" y1="140" x2="190" y2="140"/>
    <line x1="270" y1="140" x2="315" y2="140"/>
    <line x1="425" y1="140" x2="478" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="70" y="190">облако</text>
    <text x="200" y="195">звезда</text>
    <text x="340" y="210">гигант</text>
    <text x="475" y="170">карлик</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Эволюция звезды зависит от её массы. Солнце в будущем станет красным гигантом, а затем белым карликом.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Звёзды рождаются, живут и умирают.",
    blocks: [
      {
        t: "p",
        text: "Солнце станет красным гигантом, потом белым карликом.",
      },
      {
        t: "p",
        text: "Массивные звёзды взрываются как сверхновые.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "В какое конечное состояние превратится Солнце?",
      steps: [
        {
          text: "Солнце — звезда малой массы.",
          why: "Классификация.",
        },
        {
          text: "Белый карлик.",
          why: "Конечное состояние.",
        },
      ],
      answer: "Белый карлик",
    },
    {
      title: "Средний пример",
      statement: String.raw`Радиус звезды \(10R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      steps: [
        {
          text: String.raw`\(L/L_{\odot}=10^2\).`,
          why: "Отношение светимостей.",
        },
        {
          text: String.raw`\(L=100L_{\odot}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "100L☉",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Температура звезды \(3000\) К. Найдите длину волны максимума.`,
      steps: [
        {
          text: String.raw`\(\lambda_{\max}=b/T\).`,
          why: "Закон Вина.",
        },
        {
          text: String.raw`\(\lambda_{\max}\approx967\) нм.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈967 нм",
    },
  ],

  problems: [
    {
      id: "phevol-1",
      statement: "В какое конечное состояние превратится Солнце?",
      hints: [
        "Звезда малой массы.",
        "Ответ белый карлик.",
      ],
      answer: "Белый карлик",
      check: ["белый карлик", "белый"],
      solution: [
        { t: "p", text: "Солнце станет белым карликом." },
      ],
    },
    {
      id: "phevol-2",
      statement: String.raw`Радиус звезды \(10R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        String.raw`\(10^2\).`,
        "Ответ 100L☉.",
      ],
      answer: "100L☉",
      check: ["100", "100L", "100L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=100L_{\odot}.` },
      ],
    },
    {
      id: "phevol-3",
      statement: String.raw`Температура звезды \(3000\) К. Найдите длину волны максимума.`,
      hints: [
        String.raw`\(\lambda_{\max}=b/T\).`,
        "Ответ ≈967 нм.",
      ],
      answer: "≈967 нм",
      check: ["967", "967нм", "967 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda_{\max}\approx967.` },
      ],
    },
    {
      id: "phevol-4",
      statement: String.raw`Радиус звезды \(4R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        String.raw`\(4^2\).`,
        "Ответ 16L☉.",
      ],
      answer: "16L☉",
      check: ["16", "16L", "16L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=16L_{\odot}.` },
      ],
    },
    {
      id: "phevol-5",
      statement: String.raw`Температура звезды \(5000\) К. Найдите длину волны максимума.`,
      hints: [
        String.raw`\(\lambda_{\max}=b/T\).`,
        "Ответ ≈580 нм.",
      ],
      answer: "≈580 нм",
      check: ["580", "580нм", "580 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda_{\max}\approx580.` },
      ],
    },
    {
      id: "phevol-6",
      statement: String.raw`Радиус звезды \(2R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        String.raw`\(2^2\).`,
        "Ответ 4L☉.",
      ],
      answer: "4L☉",
      check: ["4", "4L", "4L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=4L_{\odot}.` },
      ],
    },
    {
      id: "phevol-7",
      statement: String.raw`Радиус звезды \(R_{\odot}\), температура \(3T_{\odot}\). Найдите светимость.`,
      hints: [
        String.raw`\(3^4=81\).`,
        "Ответ 81L☉.",
      ],
      answer: "81L☉",
      check: ["81", "81L", "81L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=81L_{\odot}.` },
      ],
    },
    {
      id: "phevol-8",
      statement: String.raw`Радиус звезды \(R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        "Светимость равна 1L☉.",
        "Ответ 1.",
      ],
      answer: "1L☉",
      check: ["1", "1L", "1L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=L_{\odot}.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что все звёзды заканчивают жизнь одинаково.",
    "Путают красного гиганта и белого карлика.",
    "Забывают, что конечное состояние зависит от массы.",
    "Неверно применяют закон Вина.",
    "Считают, что Солнце станет сверхновой.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Светимость", String.raw`\(L=4\pi R^2\sigma T^4\)`],
      ["Отношение", String.raw`\(L/L_{\odot}=(R/R_{\odot})^2(T/T_{\odot})^4\)`],
      ["Закон Вина", String.raw`\(\lambda_{\max}=b/T\)`],
      ["Энергия синтеза", String.raw`\(E=\Delta mc^2\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Постоянная Стефана–Больцмана", String.raw`\(\sigma=5{,}67\cdot10^{-8}\)`],
      ["Постоянная Вина", String.raw`\(b=2{,}9\cdot10^{-3}\)`],
      ["Солнце", String.raw`\(1L_{\odot}\)`],
    ],
  },

  cards: [
    {
      id: "phevol-card-1",
      front: "Конечное состояние Солнца?",
      back: "Белый карлик.",
    },
    {
      id: "phevol-card-2",
      front: "Конечное состояние массивной звезды?",
      back: "Нейтронная звезда или чёрная дыра.",
    },
    {
      id: "phevol-card-3",
      front: "Главная последовательность?",
      back: "Стадия синтеза гелия из водорода.",
    },
  ],

  related: ["phys-astro-stars", "phys-astro-sun", "phys-astro-hr-diagram"],
};
