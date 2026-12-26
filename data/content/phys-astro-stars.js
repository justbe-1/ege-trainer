/* ============================================================
   Тема «Звёзды и их характеристики».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-stars",

  theory: [
    { t: "h", text: "Звёзды" },
    {
      t: "definition",
      term: "Звезда",
      text: "Массивное самосветящееся небесное тело, в недрах которого идут термоядерные реакции.",
    },
    {
      t: "definition",
      term: "Светимость",
      text: "Полная мощность излучения звезды.",
    },
    {
      t: "law",
      title: "Звёзды",
      statement: "Светимость звезды пропорциональна квадрату её радиуса и четвёртой степени температуры.",
      formula: String.raw`L=4\pi R^2\sigma T^4`,
      conditions: "Звезда как абсолютно чёрное тело.",
      meaning: "Горячие и крупные звёзды ярче.",
    },
    {
      t: "formula",
      latex: String.raw`L=4\pi R^2\sigma T^4`,
      caption: "Светимость",
      variables: String.raw`\(R\) — радиус, \(T\) — температура, \(\sigma\) — постоянная Стефана–Больцмана.`,
      conditions: "Звезда.",
      example: String.raw`\(L=4\pi R^2\sigma T^4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{L}{L_{\odot}}=\left(\frac{R}{R_{\odot}}\right)^2\left(\frac{T}{T_{\odot}}\right)^4`,
      caption: "Отношение светимостей",
      variables: String.raw`\(L_{\odot},R_{\odot},T_{\odot}\) — параметры Солнца.`,
      conditions: "Звезда.",
      example: String.raw`\(R=2R_{\odot}\), \(T=T_{\odot}\): \(L=4L_{\odot}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda_{\max}=\frac bT`,
      caption: "Закон смещения Вина",
      variables: String.raw`\(b\) — постоянная Вина.`,
      conditions: "Тепловое излучение.",
      example: String.raw`\(T=5800\) К: \(\lambda_{\max}\approx500\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac b{\lambda_{\max}}`,
      caption: "Температура по спектру",
      variables: String.raw`\(\lambda_{\max}\) — длина волны максимума.`,
      conditions: "Тепловое излучение.",
      example: String.raw`\(\lambda_{\max}=500\) нм: \(T\approx5800\) К.`,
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
      latex: String.raw`d=\frac1p`,
      caption: "Расстояние по параллаксу",
      variables: String.raw`\(d\) — расстояние в парсеках, \(p\) — параллакс в секундах дуги.`,
      conditions: "Годичный параллакс.",
      example: String.raw`\(p=1''\): \(d=1\) пк.`,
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
      latex: String.raw`p=\frac h\lambda`,
      caption: "Импульс фотона",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Фотон.",
      example: String.raw`\(p=h/\lambda\).`,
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
      t: "law",
      title: "Спектральные классы",
      statement: "Звёзды делятся на спектральные классы O, B, A, F, G, K, M по температуре и спектру.",
      formula: String.raw`\lambda_{\max}=\frac bT`,
      conditions: "Звёзды.",
      meaning: "Горячие звёзды относятся к ранним классам.",
    },
    {
      t: "derivation",
      title: "Светимость звезды",
      open: true,
      blocks: [
        { t: "p", text: "Мощность излучения пропорциональна площади поверхности и T⁴." },
        { t: "formula", latex: String.raw`L=4\pi R^2\sigma T^4.` },
        { t: "p", text: "Для двух звёзд отношение светимостей определяется R и T." },
      ],
    },
    {
      t: "theorem",
      title: "Светимость звезды",
      statement: String.raw`\(L=4\pi R^2\sigma T^4\).`,
      conditions: "Звезда.",
      proof: [
        { t: "p", text: "Площадь поверхности звезды равна 4πR²." },
        { t: "p", text: "Излучение с единицы площади пропорционально T⁴." },
      ],
    },
    {
      t: "svg",
      title: "Звезда и спектр",
      caption: "Температура звезды определяет длину волны максимума излучения.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Звезда и спектр">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="160" cy="140" r="50"/>
    <line x1="240" y1="140" x2="480" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="330" y="125">λmax = b/T</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Звёзды различаются радиусом, температурой и светимостью. Светимость определяется формулой Стефана–Больцмана, а температура — законом Вина.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем горячее звезда, тем голубее её свет.",
    blocks: [
      {
        t: "p",
        text: "Солнце имеет температуру около 5800 К.",
      },
      {
        t: "p",
        text: "Чем больше радиус, тем больше светимость.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Максимум излучения звезды на длине волны \(500\) нм. Найдите температуру.`,
      steps: [
        {
          text: String.raw`\(T=b/\lambda_{\max}\).`,
          why: "Закон Вина.",
        },
        {
          text: String.raw`\(T\approx5800\) К.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈5800 К",
    },
    {
      title: "Средний пример",
      statement: String.raw`Радиус звезды \(2R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      steps: [
        {
          text: String.raw`\(L/L_{\odot}=(R/R_{\odot})^2\).`,
          why: "Отношение светимостей.",
        },
        {
          text: String.raw`\(L=4L_{\odot}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "4L☉",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Температура звезды \(10000\) К. Найдите длину волны максимума.`,
      steps: [
        {
          text: String.raw`\(\lambda_{\max}=b/T\).`,
          why: "Закон Вина.",
        },
        {
          text: String.raw`\(\lambda_{\max}\approx290\) нм.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈290 нм",
    },
  ],

  problems: [
    {
      id: "phstars-1",
      statement: String.raw`Максимум излучения звезды на длине волны \(500\) нм. Найдите температуру.`,
      hints: [
        String.raw`\(T=b/\lambda_{\max}\).`,
        "Ответ ≈5800 К.",
      ],
      answer: "≈5800 К",
      check: ["5800", "5800К", "5800 К"],
      solution: [
        { t: "formula", latex: String.raw`T\approx5800.` },
      ],
    },
    {
      id: "phstars-2",
      statement: String.raw`Радиус звезды \(2R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        String.raw`\(L/L_{\odot}=(R/R_{\odot})^2\).`,
        "Ответ 4L☉.",
      ],
      answer: "4L☉",
      check: ["4", "4L", "4L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=4L_{\odot}.` },
      ],
    },
    {
      id: "phstars-3",
      statement: String.raw`Температура звезды \(10000\) К. Найдите длину волны максимума.`,
      hints: [
        String.raw`\(\lambda_{\max}=b/T\).`,
        "Ответ ≈290 нм.",
      ],
      answer: "≈290 нм",
      check: ["290", "290нм", "290 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda_{\max}\approx290.` },
      ],
    },
    {
      id: "phstars-4",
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
      id: "phstars-5",
      statement: String.raw`Радиус звезды \(R_{\odot}\), температура \(2T_{\odot}\). Найдите светимость.`,
      hints: [
        String.raw`\(2^4\).`,
        "Ответ 16L☉.",
      ],
      answer: "16L☉",
      check: ["16", "16L", "16L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=16L_{\odot}.` },
      ],
    },
    {
      id: "phstars-6",
      statement: String.raw`Параллакс звезды \(1''\). Найдите расстояние в парсеках.`,
      hints: [
        String.raw`\(d=1/p\).`,
        "Ответ 1 пк.",
      ],
      answer: "1 пк",
      check: ["1", "1пк", "1 пк"],
      solution: [
        { t: "formula", latex: String.raw`d=1.` },
      ],
    },
    {
      id: "phstars-7",
      statement: String.raw`Максимум излучения на длине волны \(483\) нм. Найдите температуру.`,
      hints: [
        String.raw`\(T=b/\lambda_{\max}\).`,
        "Ответ ≈6000 К.",
      ],
      answer: "≈6000 К",
      check: ["6000", "6000К", "6000 К"],
      solution: [
        { t: "formula", latex: String.raw`T\approx6000.` },
      ],
    },
    {
      id: "phstars-8",
      statement: String.raw`Радиус звезды \(0{,}5R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        String.raw`\(0{,}5^2=0{,}25\).`,
        "Ответ 0,25L☉.",
      ],
      answer: "0,25L☉",
      check: ["0.25", "0,25", "0.25L", "0,25L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=0{,}25L_{\odot}.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают температуру и светимость.",
    "Забывают возвести радиус в квадрат.",
    "Неверно применяют закон Вина.",
    "Путают парсеки и световые годы.",
    "Считают, что все звёзды одинаковы.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Светимость", String.raw`\(L=4\pi R^2\sigma T^4\)`],
      ["Отношение светимостей", String.raw`\(L/L_{\odot}=(R/R_{\odot})^2(T/T_{\odot})^4\)`],
      ["Закон Вина", String.raw`\(\lambda_{\max}=b/T\)`],
      ["Температура", String.raw`\(T=b/\lambda_{\max}\)`],
      ["Постоянная Стефана–Больцмана", String.raw`\(\sigma=5{,}67\cdot10^{-8}\)`],
      ["Постоянная Вина", String.raw`\(b=2{,}9\cdot10^{-3}\)`],
      ["Параллакс", String.raw`\(d=1/p\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
    ],
  },

  cards: [
    {
      id: "phstars-card-1",
      front: "Светимость звезды?",
      back: "L = 4πR²σT⁴.",
    },
    {
      id: "phstars-card-2",
      front: "Закон Вина?",
      back: "λmax = b/T.",
    },
    {
      id: "phstars-card-3",
      front: "Спектральные классы?",
      back: "O, B, A, F, G, K, M.",
    },
  ],

  related: ["phys-astro-solar-system", "phys-astro-hr-diagram", "phys-quant-photon"],
};
