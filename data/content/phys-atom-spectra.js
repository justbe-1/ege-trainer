/* ============================================================
   Тема «Спектры».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-spectra",

  theory: [
    { t: "h", text: "Спектры" },
    {
      t: "definition",
      term: "Спектр",
      text: "Распределение энергии электромагнитного излучения по частотам или длинам волн.",
    },
    {
      t: "definition",
      term: "Линейчатый спектр",
      text: "Спектр, состоящий из отдельных ярких линий, характерных для данного вещества.",
    },
    {
      t: "law",
      title: "Спектры",
      statement: "При переходе электрона с верхнего уровня на нижний атом испускает фотон; при обратном переходе — поглощает.",
      formula: String.raw`h\nu=|E_2-E_1|`,
      conditions: "Атом.",
      meaning: "Спектр атома линейчатый.",
    },
    {
      t: "formula",
      latex: String.raw`h\nu=|E_2-E_1|`,
      caption: "Энергия фотона",
      variables: String.raw`\(E_1,E_2\) — энергии уровней.`,
      conditions: "Переходы в атоме.",
      example: String.raw`\(3\) эВ на \(1\) эВ: \(h\nu=2\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{|E_2-E_1|}{h}`,
      caption: "Частота",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Переходы в атоме.",
      example: String.raw`\(\nu=\Delta E/h\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{hc}{|E_2-E_1|}`,
      caption: "Длина волны",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Переходы в атоме.",
      example: String.raw`\(\Delta E=2\) эВ: \(\lambda\approx620\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`|E_2-E_1|=\frac{hc}{\lambda}`,
      caption: "Энергия перехода",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Переходы в атоме.",
      example: String.raw`\(\lambda=620\) нм: \(\Delta E\approx2\) эВ.`,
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
      latex: String.raw`c=\lambda\nu`,
      caption: "Скорость света",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Вакуум.",
      example: String.raw`\(c=\lambda\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac c\lambda`,
      caption: "Частота",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Вакуум.",
      example: String.raw`\(\nu=c/\lambda\).`,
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
      latex: String.raw`1\ \mathrm{eV}=1{,}6\cdot10^{-19}\ \mathrm{J}`,
      caption: "Электрон-вольт",
      variables: String.raw`\(1\) эВ — единица энергии.`,
      conditions: "Атомная физика.",
      example: String.raw`\(1\) эВ \(=1{,}6\cdot10^{-19}\) Дж.`,
    },
    {
      t: "law",
      title: "Линейчатый спектр",
      statement: "Разность энергий уровней определяет частоту и длину волны спектральной линии.",
      formula: String.raw`h\nu=|E_2-E_1|`,
      conditions: "Атом.",
      meaning: "По спектру можно определить уровни энергии.",
    },
    {
      t: "derivation",
      title: "Длина волны спектральной линии",
      open: true,
      blocks: [
        { t: "p", text: "Энергия фотона равна разности энергий уровней." },
        { t: "formula", latex: String.raw`h\nu=\Delta E.` },
        { t: "formula", latex: String.raw`\lambda=\frac{hc}{\Delta E}.` },
      ],
    },
    {
      t: "theorem",
      title: "Энергия фотона при переходе",
      statement: String.raw`\(h\nu=E_2-E_1\).`,
      conditions: "Атом.",
      proof: [
        { t: "p", text: "Излучение происходит при переходе с верхнего уровня на нижний." },
        { t: "p", text: "Разность энергий уходит в фотон." },
      ],
    },
    {
      t: "svg",
      title: "Линейчатый спектр",
      caption: "Спектр состоит из отдельных линий, соответствующих переходам.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Линейчатый спектр">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="80" y="120" width="400" height="40"/>
    <line x1="160" y1="100" x2="160" y2="180"/>
    <line x1="240" y1="100" x2="240" y2="180"/>
    <line x1="300" y1="100" x2="300" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="280" y="220">спектр</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Линейчатые спектры атомов объясняются переходами электронов между энергетическими уровнями.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Вниз — излучает, вверх — поглощает.",
    blocks: [
      {
        t: "p",
        text: "Переход с уровня 3 эВ на 1 эВ даёт фотон 3 − 1 = 2 эВ.",
      },
      {
        t: "p",
        text: "Линии спектра соответствуют переходам.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Электрон перешёл с уровня \(3\) эВ на уровень \(1\) эВ. Найдите энергию фотона.`,
      steps: [
        {
          text: String.raw`\(h\nu=3-1\).`,
          why: "Разность энергий.",
        },
        {
          text: String.raw`\(h\nu=2\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 эВ",
    },
    {
      title: "Средний пример",
      statement: String.raw`Электрон перешёл с уровня \(1\) эВ на уровень \(4\) эВ. Найдите энергию поглощённого фотона.`,
      steps: [
        {
          text: String.raw`\(h\nu=4-1\).`,
          why: "Разность энергий.",
        },
        {
          text: String.raw`\(h\nu=3\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 эВ",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Переход с уровня \(5\) эВ на уровень \(2\) эВ. Найдите энергию фотона.`,
      steps: [
        {
          text: String.raw`\(h\nu=5-2\).`,
          why: "Разность энергий.",
        },
        {
          text: String.raw`\(h\nu=3\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 эВ",
    },
  ],

  problems: [
    {
      id: "phas-1",
      statement: String.raw`Электрон перешёл с уровня \(3\) эВ на уровень \(1\) эВ. Найдите энергию фотона.`,
      hints: [
        String.raw`\(3-1\).`,
        "Ответ 2 эВ.",
      ],
      answer: "2 эВ",
      check: ["2", "2эВ", "2 эВ"],
      solution: [
        { t: "formula", latex: String.raw`h\nu=2.` },
      ],
    },
    {
      id: "phas-2",
      statement: String.raw`Электрон перешёл с уровня \(1\) эВ на уровень \(4\) эВ. Найдите энергию поглощённого фотона.`,
      hints: [
        String.raw`\(4-1\).`,
        "Ответ 3 эВ.",
      ],
      answer: "3 эВ",
      check: ["3", "3эВ", "3 эВ"],
      solution: [
        { t: "formula", latex: String.raw`h\nu=3.` },
      ],
    },
    {
      id: "phas-3",
      statement: String.raw`Переход с уровня \(5\) эВ на уровень \(2\) эВ. Найдите энергию фотона.`,
      hints: [
        String.raw`\(5-2\).`,
        "Ответ 3 эВ.",
      ],
      answer: "3 эВ",
      check: ["3", "3эВ", "3 эВ"],
      solution: [
        { t: "formula", latex: String.raw`h\nu=3.` },
      ],
    },
    {
      id: "phas-4",
      statement: "Атом испускает фотон, когда электрон переходит (вверх или вниз)?",
      hints: [
        "Излучение — при переходе вниз.",
        "Вниз.",
      ],
      answer: "вниз",
      check: ["вниз"],
      solution: [
        { t: "p", text: "Излучение — при переходе вниз." },
      ],
    },
    {
      id: "phas-5",
      statement: "Атом поглощает фотон, когда электрон переходит (вверх или вниз)?",
      hints: [
        "Поглощение — при переходе вверх.",
        "Вверх.",
      ],
      answer: "вверх",
      check: ["вверх"],
      solution: [
        { t: "p", text: "Поглощение — при переходе вверх." },
      ],
    },
    {
      id: "phas-6",
      statement: String.raw`Энергия перехода \(2\) эВ. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=hc/\Delta E\).`,
        "Ответ ≈620 нм.",
      ],
      answer: "≈620 нм",
      check: ["620", "620нм", "620 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx620.` },
      ],
    },
    {
      id: "phas-7",
      statement: String.raw`Энергия перехода \(3\) эВ. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=hc/\Delta E\).`,
        "Ответ ≈414 нм.",
      ],
      answer: "≈414 нм",
      check: ["414", "414нм", "414 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx414.` },
      ],
    },
    {
      id: "phas-8",
      statement: String.raw`Электрон перешёл с уровня \(4\) эВ на уровень \(2\) эВ. Найдите энергию фотона.`,
      hints: [
        String.raw`\(4-2\).`,
        "Ответ 2 эВ.",
      ],
      answer: "2 эВ",
      check: ["2", "2эВ", "2 эВ"],
      solution: [
        { t: "formula", latex: String.raw`h\nu=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают излучение и поглощение.",
    "Неверно определяют разность энергий.",
    "Путают длину волны и частоту.",
    "Забывают перевести эВ в Дж.",
    "Считают, что спектр непрерывный.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия фотона", String.raw`\(h\nu=|E_2-E_1|\)`],
      ["Частота", String.raw`\(\nu=|E_2-E_1|/h\)`],
      ["Длина волны", String.raw`\(\lambda=hc/|E_2-E_1|\)`],
      ["Энергия перехода", String.raw`\(|E_2-E_1|=hc/\lambda\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Скорость света", String.raw`\(c=\lambda\nu\)`],
      ["Постоянная Планка", String.raw`\(h=6{,}6\cdot10^{-34}\)`],
      ["Электрон-вольт", String.raw`\(1\) эВ \(=1{,}6\cdot10^{-19}\) Дж`],
    ],
  },

  cards: [
    {
      id: "phas-card-1",
      front: "Энергия фотона при переходе?",
      back: "hν = |E₂ − E₁|.",
    },
    {
      id: "phas-card-2",
      front: "Излучение при переходе?",
      back: "Вниз.",
    },
    {
      id: "phas-card-3",
      front: "Поглощение при переходе?",
      back: "Вверх.",
    },
  ],

  related: ["phys-atom-bohr", "phys-quant-photon", "phys-opt-interference"],
};
