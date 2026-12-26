/* ============================================================
   Тема «Модель атома Бора и постулаты».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-bohr",

  theory: [
    { t: "h", text: "Модель атома Бора" },
    {
      t: "definition",
      term: "Модель атома Бора",
      text: "Планетарная модель, в которой электроны движутся по стационарным орбитам и излучают при переходе между ними.",
    },
    {
      t: "definition",
      term: "Стационарная орбита",
      text: "Орбита, на которой электрон не излучает.",
    },
    {
      t: "law",
      title: "Первый постулат Бора",
      statement: "Электрон может двигаться только по стационарным орбитам, на которых он не излучает.",
      formula: String.raw`mvr=n\hbar`,
      conditions: "Атом водорода.",
      meaning: "Момент импульса квантуется.",
    },
    {
      t: "formula",
      latex: String.raw`mvr=n\hbar`,
      caption: "Правило квантования",
      variables: String.raw`\(m\) — масса, \(v\) — скорость, \(r\) — радиус, \(n\) — номер орбиты.`,
      conditions: "Атом водорода.",
      example: String.raw`\(n=1\) — первая орбита.`,
    },
    {
      t: "formula",
      latex: String.raw`\hbar=\frac{h}{2\pi}`,
      caption: "Постоянная Дирака",
      variables: String.raw`\(h\) — постоянная Планка.`,
      conditions: "Квантовая физика.",
      example: String.raw`\(\hbar\approx1{,}05\cdot10^{-34}\) Дж·с.`,
    },
    {
      t: "law",
      title: "Второй постулат Бора",
      statement: "При переходе электрона с одного уровня на другой атом испускает или поглощает фотон, энергия которого равна разности энергий уровней.",
      formula: String.raw`h\nu=|E_2-E_1|`,
      conditions: "Атом водорода.",
      meaning: "Спектр атома линейчатый.",
    },
    {
      t: "formula",
      latex: String.raw`E_n=-\frac{13{,}6}{n^2}`,
      caption: "Энергия уровня",
      variables: String.raw`\(E_n\) — энергия уровня, \(n\) — номер.`,
      conditions: "Атом водорода.",
      example: String.raw`\(n=2\): \(E_2=-3{,}4\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`h\nu=|E_2-E_1|`,
      caption: "Энергия перехода",
      variables: String.raw`\(E_1,E_2\) — энергии уровней.`,
      conditions: "Атом водорода.",
      example: String.raw`Переход \(2\to1\): \(10{,}2\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{|E_2-E_1|}{h}`,
      caption: "Частота фотона",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Атом водорода.",
      example: String.raw`\(\nu=(E_2-E_1)/h\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{hc}{|E_2-E_1|}`,
      caption: "Длина волны",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Атом водорода.",
      example: String.raw`Переход \(2\to1\): \(\lambda\approx122\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`r_n=n^2r_1`,
      caption: "Радиус орбиты",
      variables: String.raw`\(r_1\) — радиус первой орбиты.`,
      conditions: "Атом водорода.",
      example: String.raw`\(n=2\): \(r_2=4r_1\).`,
    },
    {
      t: "formula",
      latex: String.raw`r_1=0{,}053`,
      caption: "Радиус первой орбиты",
      variables: String.raw`\(r_1\) — радиус в нанометрах.`,
      conditions: "Атом водорода.",
      example: String.raw`\(r_1=0{,}053\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`E_1=-13{,}6`,
      caption: "Энергия первой орбиты",
      variables: String.raw`\(E_1\) — энергия в электрон-вольтах.`,
      conditions: "Атом водорода.",
      example: String.raw`\(E_1=-13{,}6\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`E_n=\frac{E_1}{n^2}`,
      caption: "Через энергию первой орбиты",
      variables: String.raw`\(E_1\) — энергия первой орбиты.`,
      conditions: "Атом водорода.",
      example: String.raw`\(E_n=E_1/n^2\).`,
    },
    {
      t: "derivation",
      title: "Длина волны перехода",
      open: true,
      blocks: [
        { t: "p", text: "Энергия фотона равна разности энергий уровней." },
        { t: "formula", latex: String.raw`h\nu=E_2-E_1.` },
        { t: "formula", latex: String.raw`\lambda=\frac{hc}{E_2-E_1}.` },
      ],
    },
    {
      t: "theorem",
      title: "Постулаты Бора",
      statement: "Атом излучает и поглощает энергию только при переходе между стационарными уровнями.",
      conditions: "Атом водорода.",
      proof: [
        { t: "p", text: "На стационарной орбите электрон не излучает." },
        { t: "p", text: "При переходе разность энергий уходит в фотон." },
      ],
    },
    {
      t: "svg",
      title: "Модель атома Бора",
      caption: "Электроны движутся по стационарным орбитам.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Модель атома Бора">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="140" r="70"/>
    <circle cx="280" cy="140" r="110"/>
    <circle cx="280" cy="140" r="12"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="285" y="145">ядро</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Модель Бора объясняет линейчатые спектры водорода: электрон переходит между уровнями, испуская или поглощая фотон.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Ядро — «солнце», электроны — «планеты» на орбитах.",
    blocks: [
      {
        t: "p",
        text: "У углерода Z = 6 — шесть протонов и шесть электронов.",
      },
      {
        t: "p",
        text: "Электрон переходит между уровнями, испуская фотон.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Номер уровня \(n=2\). Найдите энергию уровня водорода.`,
      steps: [
        {
          text: String.raw`\(E_n=-13{,}6/n^2\).`,
          why: "Формула уровня.",
        },
        {
          text: String.raw`\(E_2=-3{,}4\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "−3,4 эВ",
    },
    {
      title: "Средний пример",
      statement: String.raw`Переход с уровня \(2\) на уровень \(1\). Найдите энергию фотона.`,
      steps: [
        {
          text: String.raw`\(E_1=-13{,}6\) эВ, \(E_2=-3{,}4\) эВ.`,
          why: "Энергии уровней.",
        },
        {
          text: String.raw`\(h\nu=10{,}2\) эВ.`,
          why: "Разность энергий.",
        },
      ],
      answer: "10,2 эВ",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Номер уровня \(n=2\). Найдите радиус орбиты.`,
      steps: [
        {
          text: String.raw`\(r_n=n^2r_1\).`,
          why: "Формула радиуса.",
        },
        {
          text: String.raw`\(r_2=4\cdot0{,}053=0{,}212\) нм.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,212 нм",
    },
  ],

  problems: [
    {
      id: "phab-1",
      statement: String.raw`Номер уровня \(n=2\). Найдите энергию уровня водорода.`,
      hints: [
        String.raw`\(E_n=-13{,}6/n^2\).`,
        "Ответ −3,4 эВ.",
      ],
      answer: "−3,4 эВ",
      check: ["-3.4", "-3,4", "−3,4"],
      solution: [
        { t: "formula", latex: String.raw`E_2=-3{,}4.` },
      ],
    },
    {
      id: "phab-2",
      statement: String.raw`Переход с уровня \(2\) на уровень \(1\). Найдите энергию фотона.`,
      hints: [
        String.raw`\(|E_2-E_1|\).`,
        "Ответ 10,2 эВ.",
      ],
      answer: "10,2 эВ",
      check: ["10.2", "10,2", "10,2эВ", "10,2 эВ"],
      solution: [
        { t: "formula", latex: String.raw`h\nu=10{,}2.` },
      ],
    },
    {
      id: "phab-3",
      statement: String.raw`Переход с уровня \(2\) на уровень \(1\). Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=hc/\Delta E\).`,
        "Ответ ≈122 нм.",
      ],
      answer: "≈122 нм",
      check: ["122", "122нм", "122 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx122.` },
      ],
    },
    {
      id: "phab-4",
      statement: String.raw`Номер уровня \(n=3\). Найдите энергию уровня водорода.`,
      hints: [
        String.raw`\(-13{,}6/9\).`,
        "Ответ −1,51 эВ.",
      ],
      answer: "−1,51 эВ",
      check: ["-1.51", "-1,51", "−1,51"],
      solution: [
        { t: "formula", latex: String.raw`E_3=-1{,}51.` },
      ],
    },
    {
      id: "phab-5",
      statement: String.raw`Переход с уровня \(3\) на уровень \(1\). Найдите энергию фотона.`,
      hints: [
        String.raw`\(13{,}6-1{,}51\).`,
        "Ответ 12,09 эВ.",
      ],
      answer: "12,09 эВ",
      check: ["12.09", "12,09", "12,09эВ", "12,09 эВ"],
      solution: [
        { t: "formula", latex: String.raw`h\nu=12{,}09.` },
      ],
    },
    {
      id: "phab-6",
      statement: String.raw`Переход с уровня \(3\) на уровень \(1\). Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=hc/\Delta E\).`,
        "Ответ ≈102 нм.",
      ],
      answer: "≈102 нм",
      check: ["102", "102нм", "102 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx102.` },
      ],
    },
    {
      id: "phab-7",
      statement: String.raw`Номер уровня \(n=2\). Найдите радиус орбиты.`,
      hints: [
        String.raw`\(r_n=n^2r_1\).`,
        "Ответ 0,212 нм.",
      ],
      answer: "0,212 нм",
      check: ["0.212", "0,212", "0.212нм", "0,212 нм"],
      solution: [
        { t: "formula", latex: String.raw`r_2=0{,}212.` },
      ],
    },
    {
      id: "phab-8",
      statement: String.raw`Номер уровня \(n=3\). Найдите радиус орбиты.`,
      hints: [
        String.raw`\(r_3=9r_1\).`,
        "Ответ 0,477 нм.",
      ],
      answer: "0,477 нм",
      check: ["0.477", "0,477", "0.477нм", "0,477 нм"],
      solution: [
        { t: "formula", latex: String.raw`r_3=0{,}477.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что электроны могут двигаться по любым орбитам.",
    "Считают, что на стационарной орбите электрон излучает.",
    "Путают энергию уровня и энергию фотона.",
    "Неверно применяют формулу E = −13,6/n².",
    "Путают радиус орбиты и энергию уровня.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Квантование момента", String.raw`\(mvr=n\hbar\)`],
      ["Постоянная Дирака", String.raw`\(\hbar=h/(2\pi)\)`],
      ["Энергия уровня", String.raw`\(E_n=-13{,}6/n^2\)`],
      ["Энергия перехода", String.raw`\(h\nu=|E_2-E_1|\)`],
      ["Частота", String.raw`\(\nu=|E_2-E_1|/h\)`],
      ["Длина волны", String.raw`\(\lambda=hc/|E_2-E_1|\)`],
      ["Радиус орбиты", String.raw`\(r_n=n^2r_1\)`],
      ["Первая орбита", String.raw`\(r_1=0{,}053\) нм`],
    ],
  },

  cards: [
    {
      id: "phab-card-1",
      front: "Первый постулат Бора?",
      back: "Электрон движется по стационарной орбите и не излучает.",
    },
    {
      id: "phab-card-2",
      front: "Энергия уровня водорода?",
      back: "En = −13,6/n² эВ.",
    },
    {
      id: "phab-card-3",
      front: "Энергия фотона при переходе?",
      back: "hν = |E₂ − E₁|.",
    },
  ],

  related: ["phys-quant-photoeffect", "phys-atom-spectra", "phys-quant-photon"],
};
