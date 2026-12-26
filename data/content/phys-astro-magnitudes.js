/* ============================================================
   Тема «Звёздные величины и светимость».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-magnitudes",

  theory: [
    { t: "h", text: "Звёздные величины" },
    {
      t: "definition",
      term: "Видимая звёздная величина",
      text: "Мера блеска светила на небесной сфере.",
    },
    {
      t: "definition",
      term: "Абсолютная звёздная величина",
      text: "Видимая величина, которую имела бы звезда на расстоянии 10 парсек.",
    },
    {
      t: "law",
      title: "Звёздные величины",
      statement: "Разность звёздных величин связана с отношением потоков излучения.",
      formula: String.raw`m_1-m_2=-2{,}5\lg\frac{E_1}{E_2}`,
      conditions: "Две звезды.",
      meaning: "Чем меньше величина, тем ярче звезда.",
    },
    {
      t: "formula",
      latex: String.raw`m_1-m_2=-2{,}5\lg\frac{E_1}{E_2}`,
      caption: "Формула Погсона",
      variables: String.raw`\(m_i\) — видимые величины, \(E_i\) — освещённости.`,
      conditions: "Звёзды.",
      example: String.raw`Разность 5 величин — отношение потоков 100.`,
    },
    {
      t: "formula",
      latex: String.raw`m-M=5\lg\frac d{10}`,
      caption: "Модуль расстояния",
      variables: String.raw`\(m\) — видимая, \(M\) — абсолютная величина, \(d\) — расстояние в парсеках.`,
      conditions: "Звезда.",
      example: String.raw`\(m-M=5\): \(d=100\) пк.`,
    },
    {
      t: "formula",
      latex: String.raw`d=10^{\frac{m-M+5}{5}}`,
      caption: "Расстояние",
      variables: String.raw`\(d\) — расстояние в парсеках.`,
      conditions: "Звезда.",
      example: String.raw`\(m-M=5\): \(d=100\) пк.`,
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
      example: String.raw`\(R=2R_{\odot}\), \(T=T_{\odot}\): \(L=4L_{\odot}\).`,
    },
    {
      t: "formula",
      latex: String.raw`M-M_{\odot}=-2{,}5\lg\frac{L}{L_{\odot}}`,
      caption: "Абсолютная величина через светимость",
      variables: String.raw`\(M_{\odot}\) — абсолютная величина Солнца.`,
      conditions: "Звезда.",
      example: String.raw`\(L=100L_{\odot}\): \(M-M_{\odot}=-5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{L}{L_{\odot}}=10^{0{,}4(M_{\odot}-M)}`,
      caption: "Светимость через абсолютную величину",
      variables: String.raw`\(M\) — абсолютная величина.`,
      conditions: "Звезда.",
      example: String.raw`\(M-M_{\odot}=-5\): \(L=100L_{\odot}\).`,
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
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "law",
      title: "Светимость",
      statement: "Светимость звезды — полная мощность её излучения; она связана с абсолютной звёздной величиной.",
      formula: String.raw`L=4\pi R^2\sigma T^4`,
      conditions: "Звезда.",
      meaning: "Абсолютная величина — мера светимости.",
    },
    {
      t: "derivation",
      title: "Модуль расстояния",
      open: true,
      blocks: [
        { t: "p", text: "Освещённость убывает обратно пропорционально квадрату расстояния." },
        { t: "formula", latex: String.raw`E=\frac{L}{4\pi d^2}.` },
        { t: "p", text: "Связь величин и потоков даёт модуль расстояния." },
      ],
    },
    {
      t: "theorem",
      title: "Модуль расстояния",
      statement: String.raw`\(m-M=5\lg(d/10)\).`,
      conditions: "Звезда.",
      proof: [
        { t: "p", text: "Разность величин связана с отношением потоков." },
        { t: "p", text: "Поток обратно пропорционален квадрату расстояния." },
      ],
    },
    {
      t: "svg",
      title: "Шкала звёздных величин",
      caption: "Чем меньше звёздная величина, тем ярче объект.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Шкала звёздных величин">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="480" y2="140"/>
    <line x1="140" y1="120" x2="140" y2="160"/>
    <line x1="240" y1="120" x2="240" y2="160"/>
    <line x1="340" y1="120" x2="340" y2="160"/>
    <line x1="440" y1="120" x2="440" y2="160"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="120" y="185">−5</text>
    <text x="225" y="185">0</text>
    <text x="325" y="185">5</text>
    <text x="425" y="185">10</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Звёздные величины характеризуют блеск звёзд. Абсолютная величина связана со светимостью, а модуль расстояния позволяет определить расстояние до звезды.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем меньше звёздная величина, тем ярче звезда.",
    blocks: [
      {
        t: "p",
        text: "Разница в 5 величин — это в 100 раз по блеску.",
      },
      {
        t: "p",
        text: "Абсолютная величина позволяет сравнить светимости.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`\(m-M=5\). Найдите расстояние.`,
      steps: [
        {
          text: String.raw`\(d=10^{(m-M+5)/5}\).`,
          why: "Модуль расстояния.",
        },
        {
          text: String.raw`\(d=100\) пк.`,
          why: "Вычисление.",
        },
      ],
      answer: "100 пк",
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
      statement: String.raw`Светимость \(100L_{\odot}\). Найдите \(M-M_{\odot}\).`,
      steps: [
        {
          text: String.raw`\(M-M_{\odot}=-2{,}5\lg(L/L_{\odot})\).`,
          why: "Формула величины.",
        },
        {
          text: String.raw`\(M-M_{\odot}=-5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "−5",
    },
  ],

  problems: [
    {
      id: "phmag-1",
      statement: String.raw`\(m-M=5\). Найдите расстояние.`,
      hints: [
        String.raw`\(d=10^{(m-M+5)/5}\).`,
        "Ответ 100 пк.",
      ],
      answer: "100 пк",
      check: ["100", "100пк", "100 пк"],
      solution: [
        { t: "formula", latex: String.raw`d=100.` },
      ],
    },
    {
      id: "phmag-2",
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
      id: "phmag-3",
      statement: String.raw`Светимость \(100L_{\odot}\). Найдите \(M-M_{\odot}\).`,
      hints: [
        String.raw`\(-2{,}5\lg100\).`,
        "Ответ −5.",
      ],
      answer: "−5",
      check: ["-5", "−5"],
      solution: [
        { t: "formula", latex: String.raw`M-M_{\odot}=-5.` },
      ],
    },
    {
      id: "phmag-4",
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
      id: "phmag-5",
      statement: String.raw`\(m-M=10\). Найдите расстояние.`,
      hints: [
        String.raw`\(d=10^{(15)/5}\).`,
        "Ответ 1000 пк.",
      ],
      answer: "1000 пк",
      check: ["1000", "1000пк", "1000 пк"],
      solution: [
        { t: "formula", latex: String.raw`d=1000.` },
      ],
    },
    {
      id: "phmag-6",
      statement: String.raw`\(m-M=0\). Найдите расстояние.`,
      hints: [
        String.raw`\(d=10\).`,
        "Ответ 10 пк.",
      ],
      answer: "10 пк",
      check: ["10", "10пк", "10 пк"],
      solution: [
        { t: "formula", latex: String.raw`d=10.` },
      ],
    },
    {
      id: "phmag-7",
      statement: String.raw`Светимость \(10L_{\odot}\). Найдите \(M-M_{\odot}\).`,
      hints: [
        String.raw`\(-2{,}5\lg10\).`,
        "Ответ −2,5.",
      ],
      answer: "−2,5",
      check: ["-2.5", "-2,5", "−2,5"],
      solution: [
        { t: "formula", latex: String.raw`M-M_{\odot}=-2{,}5.` },
      ],
    },
    {
      id: "phmag-8",
      statement: String.raw`\(m-M=15\). Найдите расстояние.`,
      hints: [
        String.raw`\(d=10^{(20)/5}\).`,
        "Ответ 10000 пк.",
      ],
      answer: "10000 пк",
      check: ["10000", "10000пк", "10000 пк"],
      solution: [
        { t: "formula", latex: String.raw`d=10000.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что большая величина означает более яркую звезду.",
    "Путают видимую и абсолютную величины.",
    "Неверно применяют модуль расстояния.",
    "Путают светимость и освещённость.",
    "Забывают, что расстояние в парсеках.",
    "Ошибаются в логарифмах.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Формула Погсона", String.raw`\(m_1-m_2=-2{,}5\lg(E_1/E_2)\)`],
      ["Модуль расстояния", String.raw`\(m-M=5\lg(d/10)\)`],
      ["Расстояние", String.raw`\(d=10^{(m-M+5)/5}\)`],
      ["Светимость", String.raw`\(L=4\pi R^2\sigma T^4\)`],
      ["Отношение", String.raw`\(L/L_{\odot}=(R/R_{\odot})^2(T/T_{\odot})^4\)`],
      ["Абсолютная величина", String.raw`\(M-M_{\odot}=-2{,}5\lg(L/L_{\odot})\)`],
      ["Светимость", String.raw`\(L/L_{\odot}=10^{0{,}4(M_{\odot}-M)}\)`],
      ["Закон Вина", String.raw`\(\lambda_{\max}=b/T\)`],
    ],
  },

  cards: [
    {
      id: "phmag-card-1",
      front: "Формула Погсона?",
      back: "m₁ − m₂ = −2,5 lg(E₁/E₂).",
    },
    {
      id: "phmag-card-2",
      front: "Модуль расстояния?",
      back: "m − M = 5 lg(d/10).",
    },
    {
      id: "phmag-card-3",
      front: "Абсолютная величина?",
      back: "M − M☉ = −2,5 lg(L/L☉).",
    },
  ],

  related: ["phys-astro-stars", "phys-astro-hr-diagram", "phys-meth-graphs"],
};
