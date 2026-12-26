/* ============================================================
   Тема «Солнце».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-sun",

  theory: [
    { t: "h", text: "Солнце" },
    {
      t: "definition",
      term: "Солнце",
      text: "Звезда, являющаяся центром Солнечной системы и источником энергии для Земли.",
    },
    {
      t: "definition",
      term: "Солнечная корона",
      text: "Внешняя разреженная оболочка Солнца, видимая при полных солнечных затмениях.",
    },
    {
      t: "law",
      title: "Солнце",
      statement: "Источником энергии Солнца являются термоядерные реакции превращения водорода в гелий.",
      formula: String.raw`E=\Delta mc^2`,
      conditions: "Недра Солнца.",
      meaning: "Солнце теряет массу, излучая энергию.",
    },
    {
      t: "law",
      title: "Источник энергии Солнца",
      statement: "Солнце светит за счёт термоядерного синтеза гелия из водорода.",
      formula: String.raw`E=h\nu`,
      conditions: "Солнце.",
      meaning: "Энергия выделяется при синтезе.",
    },
    {
      t: "formula",
      latex: String.raw`L=4\pi R^2\sigma T^4`,
      caption: "Светимость Солнца",
      variables: String.raw`\(R\) — радиус, \(T\) — температура.`,
      conditions: "Звезда.",
      example: String.raw`\(L_{\odot}\approx3{,}8\cdot10^{26}\) Вт.`,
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
      caption: "Закон Вина",
      variables: String.raw`\(b\) — постоянная Вина.`,
      conditions: "Тепловое излучение.",
      example: String.raw`\(T=5800\) К: \(\lambda_{\max}\approx500\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac b{\lambda_{\max}}`,
      caption: "Температура",
      variables: String.raw`\(\lambda_{\max}\) — длина волны максимума.`,
      conditions: "Тепловое излучение.",
      example: String.raw`\(\lambda_{\max}=500\) нм: \(T\approx5800\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta mc^2`,
      caption: "Энергия синтеза",
      variables: String.raw`\(\Delta m\) — дефект массы.`,
      conditions: "Недра Солнца.",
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
      latex: String.raw`L_{\odot}=3{,}8\cdot10^{26}`,
      caption: "Светимость Солнца",
      variables: String.raw`\(L_{\odot}\) — светимость в ваттах.`,
      conditions: "Солнце.",
      example: String.raw`\(L_{\odot}\approx3{,}8\cdot10^{26}\) Вт.`,
    },
    {
      t: "formula",
      latex: String.raw`M_{\odot}=2\cdot10^{30}`,
      caption: "Масса Солнца",
      variables: String.raw`\(M_{\odot}\) — масса в килограммах.`,
      conditions: "Солнце.",
      example: String.raw`\(M_{\odot}\approx2\cdot10^{30}\) кг.`,
    },
    {
      t: "derivation",
      title: "Светимость Солнца",
      open: true,
      blocks: [
        { t: "p", text: "Мощность излучения пропорциональна площади поверхности и T⁴." },
        { t: "formula", latex: String.raw`L=4\pi R^2\sigma T^4.` },
        { t: "p", text: "Для Солнца L ≈ 3,8·10²⁶ Вт." },
      ],
    },
    {
      t: "theorem",
      title: "Источник энергии Солнца",
      statement: "Энергия Солнца выделяется при термоядерном синтезе гелия из водорода.",
      conditions: "Недра Солнца.",
      proof: [
        { t: "p", text: "Масса продуктов синтеза меньше массы исходных ядер." },
        { t: "p", text: "Дефект массы переходит в энергию по формуле E = Δmc²." },
      ],
    },
    {
      t: "svg",
      title: "Строение Солнца",
      caption: "Ядро, зона переноса энергии, фотосфера, хромосфера и корона.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Строение Солнца">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="140" r="90"/>
    <circle cx="280" cy="140" r="50"/>
    <circle cx="280" cy="140" r="18"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="265" y="145">ядро</text>
    <text x="235" y="95">зона</text>
    <text x="250" y="250">корона</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Солнце — типичная звезда главной последовательности. Его энергия выделяется в термоядерных реакциях синтеза гелия из водорода.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Солнце — большая горячая звезда.",
    blocks: [
      {
        t: "p",
        text: "Температура поверхности около 5800 К.",
      },
      {
        t: "p",
        text: "Энергия Солнца — термоядерный синтез водорода в гелий.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Максимум излучения Солнца на длине волны \(500\) нм. Найдите температуру.`,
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
          text: String.raw`\(L/L_{\odot}=2^2\).`,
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
      statement: String.raw`Дефект массы реакции синтеза \(0{,}1\) а.е.м. Найдите энергию.`,
      steps: [
        {
          text: String.raw`\(E=\Delta m\cdot931{,}5\).`,
          why: "Перевод в МэВ.",
        },
        {
          text: String.raw`\(E=93{,}15\) МэВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "93,15 МэВ",
    },
  ],

  problems: [
    {
      id: "phsun-1",
      statement: String.raw`Максимум излучения Солнца на длине волны \(500\) нм. Найдите температуру.`,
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
      id: "phsun-2",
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
      id: "phsun-3",
      statement: String.raw`Дефект массы реакции синтеза \(0{,}1\) а.е.м. Найдите энергию.`,
      hints: [
        String.raw`\(E=\Delta m\cdot931{,}5\).`,
        "Ответ 93,15 МэВ.",
      ],
      answer: "93,15 МэВ",
      check: ["93.15", "93,15", "93,15МэВ", "93,15 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=93{,}15.` },
      ],
    },
    {
      id: "phsun-4",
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
      id: "phsun-5",
      statement: String.raw`Дефект массы реакции синтеза \(0{,}2\) а.е.м. Найдите энергию.`,
      hints: [
        String.raw`\(0{,}2\cdot931{,}5\).`,
        "Ответ 186,3 МэВ.",
      ],
      answer: "186,3 МэВ",
      check: ["186.3", "186,3", "186,3МэВ", "186,3 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=186{,}3.` },
      ],
    },
    {
      id: "phsun-6",
      statement: String.raw`Радиус звезды \(R_{\odot}\), температура равна солнечной. Найдите светимость в единицах \(L_{\odot}\).`,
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
    {
      id: "phsun-7",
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
      id: "phsun-8",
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
  ],

  commonMistakes: [
    "Считают, что Солнце светит за счёт горения.",
    "Путают температуру поверхности и температуру ядра.",
    "Забывают, что светимость зависит от T⁴.",
    "Неверно применяют закон Вина.",
    "Считают, что Солнце — не звезда.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Светимость", String.raw`\(L=4\pi R^2\sigma T^4\)`],
      ["Отношение", String.raw`\(L/L_{\odot}=(R/R_{\odot})^2(T/T_{\odot})^4\)`],
      ["Закон Вина", String.raw`\(\lambda_{\max}=b/T\)`],
      ["Температура", String.raw`\(T=b/\lambda_{\max}\)`],
      ["Энергия синтеза", String.raw`\(E=\Delta mc^2\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Светимость Солнца", String.raw`\(L_{\odot}\approx3{,}8\cdot10^{26}\)`],
      ["Масса Солнца", String.raw`\(M_{\odot}\approx2\cdot10^{30}\)`],
    ],
  },

  cards: [
    {
      id: "phsun-card-1",
      front: "Источник энергии Солнца?",
      back: "Термоядерный синтез гелия из водорода.",
    },
    {
      id: "phsun-card-2",
      front: "Температура поверхности Солнца?",
      back: "Около 5800 К.",
    },
    {
      id: "phsun-card-3",
      front: "Светимость Солнца?",
      back: "≈3,8 · 10²⁶ Вт.",
    },
  ],

  related: ["phys-astro-stars", "phys-astro-hr-diagram", "phys-quant-photon"],
};
