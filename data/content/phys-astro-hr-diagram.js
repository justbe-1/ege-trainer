/* ============================================================
   Тема «Диаграмма Герцшпрунга–Рассела».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-hr-diagram",

  theory: [
    { t: "h", text: "Диаграмма Герцшпрунга–Рассела" },
    {
      t: "definition",
      term: "Диаграмма Герцшпрунга–Рассела",
      text: "Диаграмма, связывающая светимость звёзд с их температурой или спектральным классом.",
    },
    {
      t: "definition",
      term: "Главная последовательность",
      text: "Полоса на диаграмме, где находятся звёзды, в недрах которых водород превращается в гелий.",
    },
    {
      t: "law",
      title: "Диаграмма Герцшпрунга–Рассела",
      statement: "Светимость звезды связана с её температурой и радиусом.",
      formula: String.raw`\frac{L}{L_{\odot}}=\left(\frac{R}{R_{\odot}}\right)^2\left(\frac{T}{T_{\odot}}\right)^4`,
      conditions: "Звезда.",
      meaning: "Звёзды на диаграмме распределены по светимости и температуре.",
    },
    {
      t: "law",
      title: "Главная последовательность",
      statement: "Большинство звёзд находится на главной последовательности, где светимость растёт с температурой.",
      formula: String.raw`L=4\pi R^2\sigma T^4`,
      conditions: "Звезда.",
      meaning: "Солнце — звезда главной последовательности.",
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
      example: String.raw`\(T=5800\) К: \(\lambda_{\max}\approx500\) нм.`,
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
      latex: String.raw`m-M=5\lg\frac d{10}`,
      caption: "Модуль расстояния",
      variables: String.raw`\(m\) — видимая величина, \(M\) — абсолютная, \(d\) — расстояние в парсеках.`,
      conditions: "Звезда.",
      example: String.raw`\(m-M=5\), \(d=100\) пк.`,
    },
    {
      t: "formula",
      latex: String.raw`d=10^{\frac{m-M+5}{5}}`,
      caption: "Расстояние по звёздным величинам",
      variables: String.raw`\(d\) — расстояние в парсеках.`,
      conditions: "Звезда.",
      example: String.raw`\(m-M=5\): \(d=100\) пк.`,
    },
    {
      t: "derivation",
      title: "Светимость и температура",
      open: true,
      blocks: [
        { t: "p", text: "Светимость пропорциональна площади поверхности и T⁴." },
        { t: "formula", latex: String.raw`L=4\pi R^2\sigma T^4.` },
        { t: "p", text: "На диаграмме звёзды различаются светимостью и температурой." },
      ],
    },
    {
      t: "theorem",
      title: "Светимость и температура",
      statement: String.raw`\(L/L_{\odot}=(R/R_{\odot})^2(T/T_{\odot})^4\).`,
      conditions: "Звезда.",
      proof: [
        { t: "p", text: "Светимость зависит от площади поверхности и T⁴." },
        { t: "p", text: "При переходе к Солнцу получаем отношение." },
      ],
    },
    {
      t: "svg",
      title: "Диаграмма Герцшпрунга–Рассела",
      caption: "Светимость отложена против температуры; большинство звёзд лежит на главной последовательности.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Диаграмма Герцшпрунга–Рассела">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="220" x2="480" y2="220"/>
    <line x1="80" y1="220" x2="80" y2="60"/>
    <path d="M 110 200 Q 260 150 450 80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="485" y="225">T</text>
    <text x="50" y="60">L</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Диаграмма Герцшпрунга–Рассела связывает светимость, температуру и размеры звёзд. Она помогает проследить эволюцию звёзд.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "На диаграмме звёзды разложены по яркости и цвету.",
    blocks: [
      {
        t: "p",
        text: "Горячие яркие звёзды находятся вверху слева.",
      },
      {
        t: "p",
        text: "Солнце — в середине главной последовательности.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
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
      title: "Средний пример",
      statement: String.raw`Радиус звезды \(R_{\odot}\), температура \(2T_{\odot}\). Найдите светимость.`,
      steps: [
        {
          text: String.raw`\(L/L_{\odot}=2^4\).`,
          why: "Отношение светимостей.",
        },
        {
          text: String.raw`\(L=16L_{\odot}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "16L☉",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Максимум излучения на длине волны \(500\) нм. Найдите температуру.`,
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
  ],

  problems: [
    {
      id: "phhr-1",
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
      id: "phhr-2",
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
      id: "phhr-3",
      statement: String.raw`Максимум излучения на длине волны \(500\) нм. Найдите температуру.`,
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
      id: "phhr-4",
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
      id: "phhr-5",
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
      id: "phhr-6",
      statement: String.raw`Радиус звезды \(R_{\odot}\), температура \(1{,}5T_{\odot}\). Найдите светимость.`,
      hints: [
        String.raw`\(1{,}5^4\approx5{,}06\).`,
        "Ответ ≈5L☉.",
      ],
      answer: "≈5L☉",
      check: ["5", "5L", "5L☉"],
      solution: [
        { t: "formula", latex: String.raw`L\approx5L_{\odot}.` },
      ],
    },
    {
      id: "phhr-7",
      statement: String.raw`Радиус звезды \(5R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        String.raw`\(5^2\).`,
        "Ответ 25L☉.",
      ],
      answer: "25L☉",
      check: ["25", "25L", "25L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=25L_{\odot}.` },
      ],
    },
    {
      id: "phhr-8",
      statement: String.raw`Радиус звезды \(3R_{\odot}\), температура равна солнечной. Найдите светимость.`,
      hints: [
        String.raw`\(3^2\).`,
        "Ответ 9L☉.",
      ],
      answer: "9L☉",
      check: ["9", "9L", "9L☉"],
      solution: [
        { t: "formula", latex: String.raw`L=9L_{\odot}.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают температуру и светимость.",
    "Забывают четвёртую степень температуры.",
    "Неверно применяют закон Вина.",
    "Считают, что Солнце — гигант.",
    "Путают главную последовательность и белых карликов.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Светимость", String.raw`\(L=4\pi R^2\sigma T^4\)`],
      ["Отношение", String.raw`\(L/L_{\odot}=(R/R_{\odot})^2(T/T_{\odot})^4\)`],
      ["Закон Вина", String.raw`\(\lambda_{\max}=b/T\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Импульс фотона", String.raw`\(p=h/\lambda\)`],
      ["Постоянная Стефана–Больцмана", String.raw`\(\sigma=5{,}67\cdot10^{-8}\)`],
      ["Постоянная Вина", String.raw`\(b=2{,}9\cdot10^{-3}\)`],
      ["Модуль расстояния", String.raw`\(m-M=5\lg(d/10)\)`],
    ],
  },

  cards: [
    {
      id: "phhr-card-1",
      front: "Диаграмма Герцшпрунга–Рассела?",
      back: "Связь светимости и температуры звёзд.",
    },
    {
      id: "phhr-card-2",
      front: "Главная последовательность?",
      back: "Полоса звёзд, где водород превращается в гелий.",
    },
    {
      id: "phhr-card-3",
      front: "Связь светимости и радиуса?",
      back: "L/L☉ = (R/R☉)²(T/T☉)⁴.",
    },
  ],

  related: ["phys-astro-stars", "phys-astro-sun", "phys-quant-photon"],
};
