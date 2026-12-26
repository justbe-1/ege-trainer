/* ============================================================
   Тема «Планирование эксперимента».
   Раздел: Методы научного познания (физика).
   ============================================================ */

export default {
  id: "phys-meth-experiment",

  theory: [
    { t: "h", text: "Планирование эксперимента" },
    {
      t: "definition",
      term: "Эксперимент",
      text: "Опыт, в котором исследователь создаёт условия для изучения физического явления.",
    },
    {
      t: "definition",
      term: "Гипотеза",
      text: "Предположение, которое проверяется экспериментом.",
    },
    {
      t: "law",
      title: "Эксперимент",
      statement: "Эксперимент включает постановку цели, выдвижение гипотезы, выбор оборудования, измерения и обработку результатов.",
      formula: String.raw`x_{\mathrm{cp}}=\frac{x_1+\cdots+x_n}{n}`,
      conditions: "Серия измерений.",
      meaning: "Повторные измерения повышают точность.",
    },
    {
      t: "law",
      title: "Обработка результатов",
      statement: "Результаты измерений усредняют и оценивают погрешность.",
      formula: String.raw`\varepsilon=\frac{\Delta x}{x}\cdot100\%`,
      conditions: "Обработка измерений.",
      meaning: "Погрешность показывает точность опыта.",
    },
    {
      t: "formula",
      latex: String.raw`x_{\mathrm{cp}}=\frac{x_1+\cdots+x_n}{n}`,
      caption: "Среднее значение",
      variables: String.raw`\(x_i\) — результаты измерений.`,
      conditions: "Серия измерений.",
      example: String.raw`\(2,4,6\): среднее \(4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=|x-x_0|`,
      caption: "Абсолютная погрешность",
      variables: String.raw`\(x\) — измерение, \(x_0\) — истинное значение.`,
      conditions: "Измерение.",
      example: String.raw`\(x=10\), \(x_0=9{,}5\): \(\Delta x=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\frac{\Delta x}{x}\cdot100\%`,
      caption: "Относительная погрешность",
      variables: String.raw`\(\Delta x\) — абсолютная погрешность.`,
      conditions: "Измерение.",
      example: String.raw`\(0{,}5/10\): \(5\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=\Delta a+\Delta b`,
      caption: "Сумма погрешностей",
      variables: String.raw`\(\Delta a,\Delta b\) — погрешности.`,
      conditions: "Сумма величин.",
      example: String.raw`Погрешности складываются.`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\varepsilon_a+\varepsilon_b`,
      caption: "Произведение погрешностей",
      variables: String.raw`\(\varepsilon_a,\varepsilon_b\) — относительные погрешности.`,
      conditions: "Произведение величин.",
      example: String.raw`Относительные погрешности складываются.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{\Delta y}{\Delta x}`,
      caption: "Угловой коэффициент",
      variables: String.raw`\(\Delta y,\Delta x\) — изменения.`,
      conditions: "График зависимости.",
      example: String.raw`Точки \((0;0)\), \((2;4)\): \(k=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=kx+b`,
      caption: "Линейная зависимость",
      variables: String.raw`\(k\) — коэффициент, \(b\) — свободный член.`,
      conditions: "Линейная зависимость.",
      example: String.raw`Прямая на графике.`,
    },
    {
      t: "formula",
      latex: String.raw`s=vt`,
      caption: "Путь",
      variables: String.raw`\(v\) — скорость, \(t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(s=vt\).`,
    },
    {
      t: "formula",
      latex: String.raw`F=mg`,
      caption: "Сила тяжести",
      variables: String.raw`\(m\) — масса, \(g\) — ускорение.`,
      conditions: "Вблизи Земли.",
      example: String.raw`\(F=mg\).`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac mV`,
      caption: "Плотность",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Однородное тело.",
      example: String.raw`\(\rho=m/V\).`,
    },
    {
      t: "derivation",
      title: "Обработка результатов",
      open: true,
      blocks: [
        { t: "p", text: "Проводят несколько измерений и находят среднее." },
        { t: "formula", latex: String.raw`x_{\mathrm{cp}}=\frac{x_1+\cdots+x_n}{n}.` },
        { t: "p", text: "Затем оценивают абсолютную и относительную погрешности." },
      ],
    },
    {
      t: "theorem",
      title: "Планирование эксперимента",
      statement: "Повторные измерения и оценка погрешности повышают надёжность результата.",
      conditions: "Эксперимент.",
      proof: [
        { t: "p", text: "Случайные отклонения уменьшаются при усреднении." },
        { t: "p", text: "Погрешность показывает точность результата." },
      ],
    },
    {
      t: "svg",
      title: "Эксперимент",
      caption: "Измерения проводят по плану и обрабатывают результаты.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Эксперимент">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="140" width="360" height="20"/>
    <line x1="160" y1="140" x2="160" y2="60"/>
    <line x1="160" y1="80" x2="260" y2="80"/>
    <circle cx="300" cy="120" r="20"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="180" y="55">измерение</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Планирование эксперимента помогает получить надёжные результаты. Важно определить цель, выбрать оборудование, провести измерения и оценить погрешности.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Эксперимент — это опыт, который проверяет гипотезу.",
    blocks: [
      {
        t: "p",
        text: "Измерения повторяют несколько раз.",
      },
      {
        t: "p",
        text: "Результаты усредняют и оценивают погрешность.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Результаты измерений: \(2\), \(4\), \(6\). Найдите среднее.`,
      steps: [
        {
          text: String.raw`\(x_{\mathrm{cp}}=(2+4+6)/3\).`,
          why: "Среднее значение.",
        },
        {
          text: String.raw`\(x_{\mathrm{cp}}=4\).`,
          why: "Вычисление.",
        },
      ],
      answer: "4",
    },
    {
      title: "Средний пример",
      statement: String.raw`\(x=10\), \(\Delta x=0{,}5\). Найдите относительную погрешность.`,
      steps: [
        {
          text: String.raw`\(\varepsilon=0{,}5/10\cdot100\%\).`,
          why: "Формула погрешности.",
        },
        {
          text: String.raw`\(\varepsilon=5\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "5%",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`На графике точки \((0;0)\) и \((2;4)\). Найдите угловой коэффициент.`,
      steps: [
        {
          text: String.raw`\(k=\Delta y/\Delta x\).`,
          why: "Угловой коэффициент.",
        },
        {
          text: String.raw`\(k=2\).`,
          why: "Вычисление.",
        },
      ],
      answer: "2",
    },
  ],

  problems: [
    {
      id: "phexp-1",
      statement: String.raw`Результаты измерений: \(2\), \(4\), \(6\). Найдите среднее.`,
      hints: [
        String.raw`\((2+4+6)/3\).`,
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`x_{\mathrm{cp}}=4.` },
      ],
    },
    {
      id: "phexp-2",
      statement: String.raw`\(x=10\), \(\Delta x=0{,}5\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(0{,}5/10\cdot100\%\).`,
        "Ответ 5%.",
      ],
      answer: "5%",
      check: ["5", "5%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=5\%.` },
      ],
    },
    {
      id: "phexp-3",
      statement: String.raw`На графике точки \((0;0)\) и \((2;4)\). Найдите угловой коэффициент.`,
      hints: [
        String.raw`\(k=\Delta y/\Delta x\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`k=2.` },
      ],
    },
    {
      id: "phexp-4",
      statement: String.raw`Результаты измерений: \(3\), \(3\), \(3\). Найдите среднее.`,
      hints: [
        "Среднее равно 3.",
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`x_{\mathrm{cp}}=3.` },
      ],
    },
    {
      id: "phexp-5",
      statement: String.raw`\(x=20\), \(\Delta x=1{,}2\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(1{,}2/20\cdot100\%\).`,
        "Ответ 6%.",
      ],
      answer: "6%",
      check: ["6", "6%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=6\%.` },
      ],
    },
    {
      id: "phexp-6",
      statement: String.raw`\(x=4\), \(\Delta x=0{,}2\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(0{,}2/4\cdot100\%\).`,
        "Ответ 5%.",
      ],
      answer: "5%",
      check: ["5", "5%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=5\%.` },
      ],
    },
    {
      id: "phexp-7",
      statement: String.raw`\(x=2\), \(\Delta x=0{,}01\). Найдите относительную погрешность.`,
      hints: [
        String.raw`\(0{,}01/2\cdot100\%\).`,
        "Ответ 0,5%.",
      ],
      answer: "0,5%",
      check: ["0.5", "0,5", "0.5%", "0,5%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=0{,}5\%.` },
      ],
    },
    {
      id: "phexp-8",
      statement: String.raw`Результаты измерений: \(1\), \(2\), \(3\), \(4\). Найдите среднее.`,
      hints: [
        String.raw`\((1+2+3+4)/4\).`,
        "Ответ 2,5.",
      ],
      answer: "2,5",
      check: ["2.5", "2,5"],
      solution: [
        { t: "formula", latex: String.raw`x_{\mathrm{cp}}=2{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Проводят только одно измерение.",
    "Не оценивают погрешность.",
    "Не учитывают условия опыта.",
    "Неверно обрабатывают таблицу.",
    "Путают гипотезу и вывод.",
    "Ошибаются в среднем значении.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Среднее", String.raw`\(x_{\mathrm{cp}}=(x_1+\cdots+x_n)/n\)`],
      ["Абсолютная погрешность", String.raw`\(\Delta x=|x-x_0|\)`],
      ["Относительная", String.raw`\(\varepsilon=\Delta x/x\cdot100\%\)`],
      ["Сумма", String.raw`\(\Delta x=\Delta a+\Delta b\)`],
      ["Произведение", String.raw`\(\varepsilon=\varepsilon_a+\varepsilon_b\)`],
      ["Угловой коэффициент", String.raw`\(k=\Delta y/\Delta x\)`],
      ["Линейная зависимость", String.raw`\(y=kx+b\)`],
      ["Плотность", String.raw`\(\rho=m/V\)`],
    ],
  },

  cards: [
    {
      id: "phexp-card-1",
      front: "Среднее значение?",
      back: "xср = (x₁ + … + xn)/n.",
    },
    {
      id: "phexp-card-2",
      front: "Относительная погрешность?",
      back: "ε = Δx/x·100%.",
    },
    {
      id: "phexp-card-3",
      front: "Что обязательно в эксперименте?",
      back: "Повторные измерения и оценка погрешности.",
    },
  ],

  related: ["phys-meth-errors", "phys-meth-graphs", "phys-meth-lab"],
};
