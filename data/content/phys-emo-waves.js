/* ============================================================
   Тема «Электромагнитные волны».
   Раздел: Электромагнитные колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-emo-waves",

  theory: [
    { t: "h", text: "Электромагнитные волны" },
    {
      t: "definition",
      term: "Электромагнитная волна",
      text: "Распространяющееся в пространстве электромагнитное поле, в котором векторы напряжённости электрического и индукции магнитного полей колеблются перпендикулярно направлению распространения.",
    },
    {
      t: "law",
      title: "Электромагнитные волны",
      statement: "Электромагнитные волны являются поперечными и распространяются в вакууме со скоростью света.",
      formula: String.raw`c=\frac{1}{\sqrt{\varepsilon_0\mu_0}}`,
      conditions: "Вакуум.",
      meaning: "Скорость света не зависит от частоты в вакууме.",
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac c\nu`,
      caption: "Длина волны",
      variables: String.raw`\(c\) — скорость света, \(\nu\) — частота.`,
      conditions: "Электромагнитная волна.",
      example: String.raw`\(\nu=10^8\): \(\lambda=3\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac c\lambda`,
      caption: "Частота",
      variables: String.raw`\(c\) — скорость света, \(\lambda\) — длина волны.`,
      conditions: "Электромагнитная волна.",
      example: String.raw`\(\lambda=30\): \(\nu=10^7\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`c=\lambda\nu`,
      caption: "Скорость волны",
      variables: String.raw`\(\lambda\) — длина, \(\nu\) — частота.`,
      conditions: "Вакуум.",
      example: String.raw`\(3\cdot10^8=3\cdot10^8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=cT`,
      caption: "Через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Электромагнитная волна.",
      example: String.raw`\(\lambda=cT\).`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Колебания.",
      example: String.raw`\(\nu=50\): \(T=0{,}02\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac1T`,
      caption: "Частота",
      variables: String.raw`\(T\) — период.`,
      conditions: "Колебания.",
      example: String.raw`\(T=0{,}02\): \(\nu=50\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=2\pi\nu`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Колебания.",
      example: String.raw`\(\nu=50\): \(\omega=100\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света в вакууме.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`c=\frac{1}{\sqrt{\varepsilon_0\mu_0}}`,
      caption: "Через постоянные",
      variables: String.raw`\(\varepsilon_0\) — электрическая постоянная, \(\mu_0\) — магнитная постоянная.`,
      conditions: "Вакуум.",
      example: String.raw`Связь скорости света с постоянными.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\lambda\nu`,
      caption: "Скорость в среде",
      variables: String.raw`\(v\) — скорость в среде.`,
      conditions: "Среда.",
      example: String.raw`Скорость волны в среде.`,
    },
    {
      t: "law",
      title: "Скорость света",
      statement: "Скорость электромагнитных волн в вакууме равна скорости света и не зависит от частоты.",
      formula: String.raw`c=3\cdot10^8`,
      conditions: "Вакуум.",
      meaning: "В среде скорость меньше.",
    },
    {
      t: "derivation",
      title: "Длина волны",
      open: true,
      blocks: [
        { t: "p", text: "За период волна проходит расстояние λ." },
        { t: "p", text: "Скорость равна λ/T, а ν = 1/T." },
        { t: "formula", latex: String.raw`\lambda=\frac c\nu.` },
      ],
    },
    {
      t: "theorem",
      title: "Длина волны",
      statement: String.raw`\(\lambda=c/\nu\).`,
      conditions: "Электромагнитная волна.",
      proof: [
        { t: "p", text: "За период волна проходит длину волны." },
        { t: "p", text: "c = λν." },
      ],
    },
    {
      t: "svg",
      title: "Электромагнитная волна",
      caption: "Векторы поля перпендикулярны направлению распространения.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Электромагнитная волна">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="500" y2="140"/>
    <path d="M 100 140 Q 140 60 180 140 Q 220 220 260 140 Q 300 60 340 140 Q 380 220 420 140 Q 460 60 500 140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="145">c</text>
    <text x="80" y="60">E</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Электромагнитные волны распространяются со скоростью света, являются поперечными и переносят энергию.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "ЭМ волна летит со скоростью света.",
    blocks: [
      {
        t: "p",
        text: "Волна 100 МГц имеет длину 3 · 10⁸ / 10⁸ = 3 м.",
      },
      {
        t: "p",
        text: "Скорость света c ≈ 3 · 10⁸ м/с.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Частота волны \(10^8\) Гц. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=c/\nu\).`,
          why: "Формула длины волны.",
        },
        {
          text: String.raw`\(\lambda=3\cdot10^8/10^8=3\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Частота волны \(3\cdot10^8\) Гц. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=3\cdot10^8/(3\cdot10^8)\).`,
          why: "Формула длины волны.",
        },
        {
          text: String.raw`\(\lambda=1\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Длина волны \(30\) м. Найдите частоту.`,
      steps: [
        {
          text: String.raw`\(\nu=c/\lambda\).`,
          why: "Формула частоты.",
        },
        {
          text: String.raw`\(\nu=10^7\) Гц.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 МГц",
    },
  ],

  problems: [
    {
      id: "phew-1",
      statement: String.raw`Частота волны \(10^8\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=c/\nu\).`,
        "Ответ 3 м.",
      ],
      answer: "3 м",
      check: ["3", "3м", "3 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=3.` },
      ],
    },
    {
      id: "phew-2",
      statement: String.raw`Частота волны \(3\cdot10^8\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(3\cdot10^8/(3\cdot10^8)\).`,
        "Ответ 1 м.",
      ],
      answer: "1 м",
      check: ["1", "1м", "1 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=1.` },
      ],
    },
    {
      id: "phew-3",
      statement: String.raw`Длина волны \(30\) м. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=c/\lambda\).`,
        "Ответ 10 МГц.",
      ],
      answer: "10 МГц",
      check: ["10", "10МГц", "10 МГц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=10^7.` },
      ],
    },
    {
      id: "phew-4",
      statement: String.raw`Частота волны \(50\) МГц. Найдите длину волны.`,
      hints: [
        String.raw`\(3\cdot10^8/(5\cdot10^7)\).`,
        "Ответ 6 м.",
      ],
      answer: "6 м",
      check: ["6", "6м", "6 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=6.` },
      ],
    },
    {
      id: "phew-5",
      statement: String.raw`Длина волны \(3\) м. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=c/\lambda\).`,
        "Ответ 100 МГц.",
      ],
      answer: "100 МГц",
      check: ["100", "100МГц", "100 МГц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=10^8.` },
      ],
    },
    {
      id: "phew-6",
      statement: String.raw`Частота волны \(10^9\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(3\cdot10^8/10^9\).`,
        "Ответ 0,3 м.",
      ],
      answer: "0,3 м",
      check: ["0.3", "0,3", "0.3м", "0,3 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=0{,}3.` },
      ],
    },
    {
      id: "phew-7",
      statement: String.raw`Длина волны \(60\) м. Найдите частоту.`,
      hints: [
        String.raw`\(3\cdot10^8/60\).`,
        "Ответ 5 МГц.",
      ],
      answer: "5 МГц",
      check: ["5", "5МГц", "5 МГц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=5\cdot10^6.` },
      ],
    },
    {
      id: "phew-8",
      statement: String.raw`Частота волны \(2\cdot10^8\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(3\cdot10^8/(2\cdot10^8)\).`,
        "Ответ 1,5 м.",
      ],
      answer: "1,5 м",
      check: ["1.5", "1,5", "1.5м", "1,5 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=1{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают частоту и длину волны.",
    "Забывают, что скорость света равна 3·10⁸ м/с.",
    "Неверно переводят мегагерцы в герцы.",
    "Считают, что скорость света зависит от частоты.",
    "Путают длину волны и период.",
    "Ошибаются в степенях числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Длина волны", String.raw`\(\lambda=c/\nu\)`],
      ["Частота", String.raw`\(\nu=c/\lambda\)`],
      ["Скорость", String.raw`\(c=\lambda\nu\)`],
      ["Через период", String.raw`\(\lambda=cT\)`],
      ["Период", String.raw`\(T=1/\nu\)`],
      ["Частота", String.raw`\(\nu=1/T\)`],
      ["Скорость света", String.raw`\(c=3\cdot10^8\)`],
      ["Циклическая частота", String.raw`\(\omega=2\pi\nu\)`],
    ],
  },

  cards: [
    {
      id: "phew-card-1",
      front: "Длина ЭМ волны?",
      back: "λ = c/ν.",
    },
    {
      id: "phew-card-2",
      front: "Скорость света?",
      back: "3 · 10⁸ м/с.",
    },
    {
      id: "phew-card-3",
      front: "Частота через длину волны?",
      back: "ν = c/λ.",
    },
  ],

  related: ["phys-osc-waves", "phys-opt-reflection", "phys-emo-circuit"],
};
