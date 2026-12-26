/* ============================================================
   Тема «Средняя кинетическая энергия молекул».
   Раздел: Молекулярно-кинетическая теория (физика).
   ============================================================ */

export default {
  id: "phys-mol-kinetic-energy",

  theory: [
    { t: "h", text: "Средняя кинетическая энергия" },
    {
      t: "definition",
      term: "Средняя кинетическая энергия",
      text: "Средняя энергия поступательного движения одной молекулы.",
    },
    {
      t: "law",
      title: "Средняя кинетическая энергия",
      statement: "Средняя кинетическая энергия поступательного движения молекулы пропорциональна абсолютной температуре.",
      formula: String.raw`\bar E_k=\frac32 kT`,
      conditions: "Идеальный газ.",
      meaning: "Температура — мера средней кинетической энергии молекул.",
    },
    {
      t: "formula",
      latex: String.raw`\bar E_k=\frac32 kT`,
      caption: "Средняя кинетическая энергия",
      variables: String.raw`\(k\) — постоянная Больцмана, \(T\) — абсолютная температура.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(T=300\): \(\bar E_k\approx6{,}21\cdot10^{-21}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`k=1{,}38\cdot10^{-23}`,
      caption: "Постоянная Больцмана",
      variables: String.raw`\(k\) — постоянная Больцмана.`,
      conditions: "СИ.",
      example: String.raw`\(k\approx1{,}38\cdot10^{-23}\) Дж/К.`,
    },
    {
      t: "formula",
      latex: String.raw`\bar E_k=\frac{m_0\bar v^2}{2}`,
      caption: "Через средний квадрат скорости",
      variables: String.raw`\(m_0\) — масса молекулы, \(\bar v^2\) — средний квадрат скорости.`,
      conditions: "Поступательное движение.",
      example: String.raw`Средняя энергия одной молекулы.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{2\bar E_k}{3k}`,
      caption: "Температура через энергию",
      variables: String.raw`\(\bar E_k\) — средняя энергия.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(\bar E_k=6{,}21\cdot10^{-21}\): \(T=300\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`\bar E_k=\frac32\frac{R}{N_A}T`,
      caption: "Через универсальную газовую постоянную",
      variables: String.raw`\(R\) — газовая постоянная, \(N_A\) — число Авогадро.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(R/N_A=k\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar v^2=\frac{3kT}{m_0}`,
      caption: "Средний квадрат скорости",
      variables: String.raw`\(m_0\) — масса молекулы.`,
      conditions: "Идеальный газ.",
      example: String.raw`Скорость растёт с температурой.`,
    },
    {
      t: "formula",
      latex: String.raw`\bar v=\sqrt{\frac{3kT}{m_0}}`,
      caption: "Средняя квадратичная скорость",
      variables: String.raw`\(\bar v\) — средняя квадратичная скорость.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(T=300\), \(m_0=5\cdot10^{-26}\): \(\bar v\approx498\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`m_0\bar v^2=3kT`,
      caption: "Связь энергии и температуры",
      variables: String.raw`\(m_0\) — масса молекулы.`,
      conditions: "Идеальный газ.",
      example: String.raw`Средний квадрат скорости пропорционален температуре.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{R}{N_A}`,
      caption: "Связь постоянных",
      variables: String.raw`\(R\) — газовая постоянная, \(N_A\) — число Авогадро.`,
      conditions: "СИ.",
      example: String.raw`Постоянная Больцмана через молярные величины.`,
    },
    {
      t: "formula",
      latex: String.raw`\bar E_{\mathrm{total}}=\frac32\nu RT`,
      caption: "Полная энергия газа",
      variables: String.raw`\(\nu\) — количество вещества.`,
      conditions: "Идеальный газ.",
      example: String.raw`Энергия всех молекул газа.`,
    },
    {
      t: "law",
      title: "Постоянная Больцмана",
      statement: "Постоянная Больцмана связывает энергию молекул и температуру и равна R/N_A.",
      formula: String.raw`k=\frac{R}{N_A}`,
      conditions: "СИ.",
      meaning: "Одна и та же постоянная для всех газов.",
    },
    {
      t: "derivation",
      title: "Связь температуры и энергии",
      open: true,
      blocks: [
        { t: "p", text: "Средняя кинетическая энергия молекулы пропорциональна температуре." },
        { t: "formula", latex: String.raw`\bar E_k=\frac32 kT.` },
        { t: "p", text: "Отсюда температура равна T = 2E/(3k)." },
      ],
    },
    {
      t: "theorem",
      title: "Связь температуры и энергии",
      statement: String.raw`\(\bar E_k=(3/2)kT\).`,
      conditions: "Идеальный газ.",
      proof: [
        { t: "p", text: "Температура пропорциональна средней кинетической энергии молекул." },
        { t: "p", text: "Коэффициент пропорциональности равен 3/2 k." },
      ],
    },
    {
      t: "svg",
      title: "Энергия и температура",
      caption: "Средняя кинетическая энергия линейно растёт с температурой.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Энергия и температура">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="230" x2="500" y2="230"/>
    <line x1="80" y1="230" x2="80" y2="50"/>
    <line x1="100" y1="210" x2="460" y2="70"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="235">T</text>
    <text x="50" y="50">E</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Средняя кинетическая энергия молекул идеального газа зависит только от температуры. Постоянная Больцмана связывает температуру и энергию одной молекулы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем выше температура, тем быстрее движутся молекулы. Средняя энергия одной молекулы равна 3/2 kT.",
    blocks: [
      {
        t: "p",
        text: "При 300 К средняя энергия молекулы примерно 6,21·10⁻²¹ Дж.",
      },
      {
        t: "p",
        text: "Температура — это мера средней кинетической энергии.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Температура \(300\) К. Найдите среднюю кинетическую энергию молекулы.`,
      steps: [
        {
          text: String.raw`\(\bar E_k=(3/2)kT\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(\bar E_k\approx6{,}21\cdot10^{-21}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈6,21·10⁻²¹ Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Температура \(600\) К. Найдите среднюю кинетическую энергию молекулы.`,
      steps: [
        {
          text: String.raw`\(\bar E_k=(3/2)kT\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(\bar E_k\approx1{,}24\cdot10^{-20}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1,24·10⁻²⁰ Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Средняя кинетическая энергия молекулы \(6{,}21\cdot10^{-21}\) Дж. Найдите температуру.`,
      steps: [
        {
          text: String.raw`\(T=2\bar E_k/(3k)\).`,
          why: "Обратная формула.",
        },
        {
          text: String.raw`\(T=300\) К.`,
          why: "Вычисление.",
        },
      ],
      answer: "300 К",
    },
  ],

  problems: [
    {
      id: "phmke-1",
      statement: String.raw`Температура \(300\) К. Найдите среднюю кинетическую энергию молекулы.`,
      hints: [
        String.raw`\(\bar E_k=(3/2)kT\).`,
        "Ответ ≈6,21·10⁻²¹ Дж.",
      ],
      answer: "≈6,21·10⁻²¹ Дж",
      check: ["6.21e-21", "6,21*10^-21", "6.21*10^-21", "6,21·10⁻²¹"],
      solution: [
        { t: "formula", latex: String.raw`\bar E_k\approx6{,}21\cdot10^{-21}.` },
      ],
    },
    {
      id: "phmke-2",
      statement: String.raw`Температура \(600\) К. Найдите среднюю кинетическую энергию молекулы.`,
      hints: [
        String.raw`\(\bar E_k=(3/2)kT\).`,
        "Ответ ≈1,24·10⁻²⁰ Дж.",
      ],
      answer: "≈1,24·10⁻²⁰ Дж",
      check: ["1.24e-20", "1,24*10^-20", "1.24*10^-20", "1,24·10⁻²⁰"],
      solution: [
        { t: "formula", latex: String.raw`\bar E_k\approx1{,}24\cdot10^{-20}.` },
      ],
    },
    {
      id: "phmke-3",
      statement: String.raw`Средняя кинетическая энергия молекулы \(6{,}21\cdot10^{-21}\) Дж. Найдите температуру.`,
      hints: [
        String.raw`\(T=2\bar E_k/(3k)\).`,
        "Ответ 300 К.",
      ],
      answer: "300 К",
      check: ["300", "300К", "300 К"],
      solution: [
        { t: "formula", latex: String.raw`T=300.` },
      ],
    },
    {
      id: "phmke-4",
      statement: String.raw`Температура \(273\) К. Найдите среднюю кинетическую энергию молекулы.`,
      hints: [
        String.raw`\(\bar E_k=(3/2)kT\).`,
        "Ответ ≈5,65·10⁻²¹ Дж.",
      ],
      answer: "≈5,65·10⁻²¹ Дж",
      check: ["5.65e-21", "5,65*10^-21", "5.65*10^-21", "5,65·10⁻²¹"],
      solution: [
        { t: "formula", latex: String.raw`\bar E_k\approx5{,}65\cdot10^{-21}.` },
      ],
    },
    {
      id: "phmke-5",
      statement: String.raw`Температура \(1000\) К. Найдите среднюю кинетическую энергию молекулы.`,
      hints: [
        String.raw`\(\bar E_k=(3/2)kT\).`,
        "Ответ ≈2,07·10⁻²⁰ Дж.",
      ],
      answer: "≈2,07·10⁻²⁰ Дж",
      check: ["2.07e-20", "2,07*10^-20", "2.07*10^-20", "2,07·10⁻²⁰"],
      solution: [
        { t: "formula", latex: String.raw`\bar E_k\approx2{,}07\cdot10^{-20}.` },
      ],
    },
    {
      id: "phmke-6",
      statement: String.raw`Температура \(400\) К. Найдите среднюю кинетическую энергию молекулы.`,
      hints: [
        String.raw`\(\bar E_k=(3/2)kT\).`,
        "Ответ ≈8,28·10⁻²¹ Дж.",
      ],
      answer: "≈8,28·10⁻²¹ Дж",
      check: ["8.28e-21", "8,28*10^-21", "8.28*10^-21", "8,28·10⁻²¹"],
      solution: [
        { t: "formula", latex: String.raw`\bar E_k\approx8{,}28\cdot10^{-21}.` },
      ],
    },
    {
      id: "phmke-7",
      statement: "Чему равна постоянная Больцмана?",
      hints: [
        "1,38·10⁻²³ Дж/К.",
        "k = R/N_A.",
      ],
      answer: "1,38·10⁻²³ Дж/К",
      check: ["1.38e-23", "1,38*10^-23", "1.38*10^-23", "1,38·10⁻²³"],
      solution: [
        { t: "formula", latex: String.raw`k=1{,}38\cdot10^{-23}.` },
      ],
    },
    {
      id: "phmke-8",
      statement: String.raw`Температура \(300\) К. Найдите среднюю кинетическую энергию молекулы.`,
      hints: [
        String.raw`\(\bar E_k=(3/2)kT\).`,
        "Ответ ≈6,21·10⁻²¹ Дж.",
      ],
      answer: "≈6,21·10⁻²¹ Дж",
      check: ["6.21e-21", "6,21*10^-21", "6.21*10^-21", "6,21·10⁻²¹"],
      solution: [
        { t: "formula", latex: String.raw`\bar E_k\approx6{,}21\cdot10^{-21}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают коэффициент 3/2.",
    "Путают постоянную Больцмана и газовую постоянную.",
    "Считают, что энергия зависит от массы молекулы.",
    "Не переводят температуру в кельвины.",
    "Путают энергию одной молекулы и энергию газа.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия молекулы", String.raw`\(\bar E_k=\frac32 kT\)`],
      ["Постоянная Больцмана", String.raw`\(k=1{,}38\cdot10^{-23}\)`],
      ["Через скорость", String.raw`\(\bar E_k=m_0\bar v^2/2\)`],
      ["Температура", String.raw`\(T=2\bar E_k/(3k)\)`],
      ["Через R", String.raw`\(k=R/N_A\)`],
      ["Средний квадрат скорости", String.raw`\(\bar v^2=3kT/m_0\)`],
      ["Средняя скорость", String.raw`\(\bar v=\sqrt{3kT/m_0}\)`],
      ["Энергия газа", String.raw`\(\bar E=3\nu RT/2\)`],
    ],
  },

  cards: [
    {
      id: "phmke-card-1",
      front: "Средняя кинетическая энергия молекулы?",
      back: "E = 3/2 kT.",
    },
    {
      id: "phmke-card-2",
      front: "Постоянная Больцмана?",
      back: "1,38·10⁻²³ Дж/К.",
    },
    {
      id: "phmke-card-3",
      front: "Температура — это?",
      back: "Мера средней кинетической энергии молекул.",
    },
  ],

  related: ["phys-mol-mkt", "phys-mol-temperature", "phys-mol-mkt-equation"],
};
