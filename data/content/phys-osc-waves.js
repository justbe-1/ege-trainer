/* ============================================================
   Тема «Механические волны».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-waves",

  theory: [
    { t: "h", text: "Волна" },
    {
      t: "definition",
      term: "Волна",
      text: "Процесс распространения колебаний в пространстве с течением времени.",
    },
    {
      t: "definition",
      term: "Длина волны",
      text: "Расстояние между двумя соседними точками, колеблющимися в одинаковой фазе.",
    },
    {
      t: "law",
      title: "Связь длины волны, скорости и периода",
      statement: "Длина волны равна пути, который волна проходит за один период.",
      formula: String.raw`\lambda=vT`,
      conditions: "Волна в однородной среде.",
      meaning: "Скорость волны определяется свойствами среды.",
    },
    {
      t: "formula",
      latex: String.raw`\lambda=vT`,
      caption: "Длина волны",
      variables: String.raw`\(v\) — скорость волны, \(T\) — период.`,
      conditions: "Волна.",
      example: String.raw`\(v=20\), \(T=0{,}2\): \(\lambda=4\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{v}{\nu}`,
      caption: "Через частоту",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Волна.",
      example: String.raw`\(v=20\), \(\nu=5\): \(\lambda=4\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\lambda\nu`,
      caption: "Скорость волны",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Волна.",
      example: String.raw`\(2\cdot5=10\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{\lambda}{T}`,
      caption: "Через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Волна.",
      example: String.raw`\(4/0{,}2=20\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Волна.",
      example: String.raw`\(\nu=5\): \(T=0{,}2\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=2\pi\nu`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Волна.",
      example: String.raw`\(\nu=5\): \(\omega=10\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=\frac{2\pi}{T}`,
      caption: "Через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Волна.",
      example: String.raw`\(T=0{,}2\): \(\omega=10\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=A\cos\left(\omega\left(t-\frac xv\right)\right)`,
      caption: "Уравнение волны",
      variables: String.raw`\(A\) — амплитуда, \(x\) — координата.`,
      conditions: "Плоская волна.",
      example: String.raw`Точки колеблются с запаздыванием.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{2\pi}{\lambda}`,
      caption: "Волновое число",
      variables: String.raw`\(k\) — волновое число.`,
      conditions: "Периодическая волна.",
      example: String.raw`\(\lambda=0{,}5\): \(k=4\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac st`,
      caption: "Скорость распространения",
      variables: String.raw`\(s\) — путь, \(t\) — время.`,
      conditions: "Волна.",
      example: String.raw`\(s=680\), \(t=2\): \(v=340\) м/с.`,
    },
    {
      t: "law",
      title: "Скорость волны",
      statement: "Скорость механической волны определяется свойствами среды и не зависит от частоты.",
      formula: String.raw`v=\lambda\nu`,
      conditions: "Однородная среда.",
      meaning: "При переходе в другую среду скорость и длина волны меняются, а частота сохраняется.",
    },
    {
      t: "derivation",
      title: "Длина волны",
      open: true,
      blocks: [
        { t: "p", text: "За один период волна проходит расстояние, равное длине волны." },
        { t: "formula", latex: String.raw`\lambda=vT.` },
        { t: "p", text: "Так как T = 1/ν, получаем λ = v/ν." },
      ],
    },
    {
      t: "theorem",
      title: "Длина волны",
      statement: String.raw`\(\lambda=vT=v/\nu\).`,
      conditions: "Периодическая волна.",
      proof: [
        { t: "p", text: "Длина волны — расстояние за один период." },
        { t: "p", text: "При постоянной скорости s = vT." },
      ],
    },
    {
      t: "svg",
      title: "Поперечная волна",
      caption: "Длина волны — расстояние между соседними гребнями.",
      svg: String.raw`<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Поперечная волна">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="130" x2="500" y2="130"/>
    <path d="M 80 130 Q 140 40 200 130 T 320 130 T 440 130"/>
    <line x1="200" y1="130" x2="320" y2="130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="240" y="170">λ</text>
    <text x="400" y="65">A</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Механические волны бывают поперечными и продольными. Длина волны связана со скоростью и частотой формулой λ = v/ν.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Длина волны — расстояние, которое волна проходит за один период.",
    blocks: [
      {
        t: "p",
        text: "Волна со скоростью 20 м/с и частотой 5 Гц имеет длину 20/5 = 4 м.",
      },
      {
        t: "p",
        text: "Скорость волны определяется средой.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Скорость волны \(20\) м/с, частота \(5\) Гц. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=v/\nu\).`,
          why: "Формула длины волны.",
        },
        {
          text: String.raw`\(\lambda=20/5=4\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Скорость волны \(30\) м/с, частота \(10\) Гц. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=30/10\).`,
          why: "Формула.",
        },
        {
          text: String.raw`\(\lambda=3\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Длина волны \(2\) м, частота \(5\) Гц. Найдите скорость волны.`,
      steps: [
        {
          text: String.raw`\(v=\lambda\nu\).`,
          why: "Формула скорости.",
        },
        {
          text: String.raw`\(v=2\cdot5=10\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 м/с",
    },
  ],

  problems: [
    {
      id: "phow-1",
      statement: String.raw`Скорость волны \(20\) м/с, частота \(5\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=v/\nu\).`,
        "Ответ 4 м.",
      ],
      answer: "4 м",
      check: ["4", "4м", "4 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=4.` },
      ],
    },
    {
      id: "phow-2",
      statement: String.raw`Скорость волны \(30\) м/с, частота \(10\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=30/10\).`,
        "Ответ 3 м.",
      ],
      answer: "3 м",
      check: ["3", "3м", "3 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=3.` },
      ],
    },
    {
      id: "phow-3",
      statement: String.raw`Длина волны \(2\) м, частота \(5\) Гц. Найдите скорость волны.`,
      hints: [
        String.raw`\(v=\lambda\nu\).`,
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=10.` },
      ],
    },
    {
      id: "phow-4",
      statement: String.raw`Скорость волны \(10\) м/с, частота \(2\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=10/2\).`,
        "Ответ 5 м.",
      ],
      answer: "5 м",
      check: ["5", "5м", "5 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=5.` },
      ],
    },
    {
      id: "phow-5",
      statement: String.raw`Длина волны \(4\) м, скорость \(20\) м/с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=v/\lambda\).`,
        "Ответ 5 Гц.",
      ],
      answer: "5 Гц",
      check: ["5", "5Гц", "5 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=5.` },
      ],
    },
    {
      id: "phow-6",
      statement: String.raw`Период волны \(0{,}5\) с, скорость \(10\) м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=vT\).`,
        "Ответ 5 м.",
      ],
      answer: "5 м",
      check: ["5", "5м", "5 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=10\cdot0{,}5=5.` },
      ],
    },
    {
      id: "phow-7",
      statement: String.raw`Скорость звука \(340\) м/с, частота \(680\) Гц. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=340/680\).`,
        "Ответ 0,5 м.",
      ],
      answer: "0,5 м",
      check: ["0.5", "0,5", "0.5м", "0,5 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=0{,}5.` },
      ],
    },
    {
      id: "phow-8",
      statement: String.raw`Длина волны \(0{,}5\) м, скорость \(340\) м/с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=340/0{,}5\).`,
        "Ответ 680 Гц.",
      ],
      answer: "680 Гц",
      check: ["680", "680Гц", "680 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=680.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают длину волны и амплитуду.",
    "Забывают, что частота при переходе в другую среду не меняется.",
    "Неверно переводят период в частоту.",
    "Считают, что скорость волны зависит от частоты.",
    "Путают поперечные и продольные волны.",
    "Ошибаются в формуле λ = v/ν.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Длина волны", String.raw`\(\lambda=vT\)`],
      ["Через частоту", String.raw`\(\lambda=v/\nu\)`],
      ["Скорость", String.raw`\(v=\lambda\nu\)`],
      ["Период", String.raw`\(T=1/\nu\)`],
      ["Циклическая частота", String.raw`\(\omega=2\pi\nu\)`],
      ["Уравнение волны", String.raw`\(y=A\cos(\omega(t-x/v))\)`],
      ["Волновое число", String.raw`\(k=2\pi/\lambda\)`],
      ["Скорость", String.raw`\(v=s/t\)`],
    ],
  },

  cards: [
    {
      id: "phow-card-1",
      front: "Длина волны?",
      back: "λ = v/ν.",
    },
    {
      id: "phow-card-2",
      front: "Скорость волны через длину и частоту?",
      back: "v = λν.",
    },
    {
      id: "phow-card-3",
      front: "Поперечная или продольная волна в звуке?",
      back: "Продольная.",
    },
  ],

  related: ["phys-osc-harmonic", "phys-osc-sound", "phys-emo-waves"],
};
