/* ============================================================
   Тема «Косвенные измерения».
   Раздел: Методы научного познания (физика).
   ============================================================ */

export default {
  id: "phys-meth-indirect",

  theory: [
    { t: "h", text: "Косвенные измерения" },
    {
      t: "definition",
      term: "Косвенное измерение",
      text: "Измерение, при котором искомую величину вычисляют по результатам прямых измерений других величин.",
    },
    {
      t: "definition",
      term: "Прямое измерение",
      text: "Измерение, при котором значение величины получают непосредственно по прибору.",
    },
    {
      t: "law",
      title: "Косвенные измерения",
      statement: "Результат косвенного измерения вычисляют по формуле, связывающей искомую величину с измеряемыми.",
      formula: String.raw`x=x_{\mathrm{cp}}\pm\Delta x`,
      conditions: "Измерение.",
      meaning: "Результат записывают с погрешностью.",
    },
    {
      t: "law",
      title: "Формулы погрешностей",
      statement: "При сложении и вычитании складываются абсолютные погрешности, при умножении и делении — относительные.",
      formula: String.raw`\Delta x=\Delta a+\Delta b`,
      conditions: "Сумма или разность.",
      meaning: "Погрешности накапливаются.",
    },
    {
      t: "formula",
      latex: String.raw`x=x_{\mathrm{cp}}\pm\Delta x`,
      caption: "Результат измерения",
      variables: String.raw`\(x_{\mathrm{cp}}\) — среднее значение.`,
      conditions: "Измерение.",
      example: String.raw`\(10\pm0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=\Delta a+\Delta b`,
      caption: "Сумма или разность",
      variables: String.raw`\(\Delta a,\Delta b\) — погрешности.`,
      conditions: "Сумма или разность величин.",
      example: String.raw`\(0{,}5+0{,}3=0{,}8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\varepsilon_a+\varepsilon_b`,
      caption: "Произведение или деление",
      variables: String.raw`\(\varepsilon_a,\varepsilon_b\) — относительные погрешности.`,
      conditions: "Произведение или частное.",
      example: String.raw`\(2\%+3\%=5\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=n\varepsilon_a`,
      caption: "Степень",
      variables: String.raw`\(n\) — показатель степени.`,
      conditions: "Степенная зависимость.",
      example: String.raw`\(a^3\): \(3\cdot2\%=6\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\frac{\Delta x}{x}`,
      caption: "Относительная погрешность",
      variables: String.raw`\(\Delta x\) — абсолютная погрешность.`,
      conditions: "Измерение.",
      example: String.raw`\(\Delta x/x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=\varepsilon x`,
      caption: "Абсолютная погрешность",
      variables: String.raw`\(\varepsilon\) — относительная погрешность.`,
      conditions: "Измерение.",
      example: String.raw`\(\Delta x=\varepsilon x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac mV`,
      caption: "Плотность",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Косвенное измерение.",
      example: String.raw`\(\rho=m/V\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon_\rho=\varepsilon_m+\varepsilon_V`,
      caption: "Погрешность плотности",
      variables: String.raw`\(\varepsilon_m,\varepsilon_V\) — погрешности массы и объёма.`,
      conditions: "Косвенное измерение.",
      example: String.raw`\(\varepsilon_\rho=\varepsilon_m+\varepsilon_V\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\rho=\varepsilon_\rho\rho`,
      caption: "Абсолютная погрешность плотности",
      variables: String.raw`\(\varepsilon_\rho\) — относительная погрешность.`,
      conditions: "Косвенное измерение.",
      example: String.raw`\(\Delta\rho=\varepsilon_\rho\rho\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_{\mathrm{cp}}=\frac{x_1+\cdots+x_n}{n}`,
      caption: "Среднее значение",
      variables: String.raw`\(x_i\) — результаты измерений.`,
      conditions: "Несколько измерений.",
      example: String.raw`Среднее арифметическое.`,
    },
    {
      t: "derivation",
      title: "Погрешность произведения",
      open: true,
      blocks: [
        { t: "p", text: "Для произведения или частного относительные погрешности складываются." },
        { t: "formula", latex: String.raw`\varepsilon=\varepsilon_a+\varepsilon_b.` },
        { t: "p", text: "Абсолютную погрешность находят через ε и результат." },
      ],
    },
    {
      t: "theorem",
      title: "Погрешность косвенного измерения",
      statement: "Относительная погрешность произведения равна сумме относительных погрешностей множителей.",
      conditions: "Косвенное измерение.",
      proof: [
        { t: "p", text: "Логарифмирование произведения даёт сумму логарифмов." },
        { t: "p", text: "Отсюда следует сложение относительных погрешностей." },
      ],
    },
    {
      t: "svg",
      title: "Косвенное измерение",
      caption: "Измеряемые величины связаны формулой с искомой величиной.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Косвенное измерение">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="80" y="110" width="110" height="60"/>
    <rect x="230" y="110" width="110" height="60"/>
    <rect x="400" y="110" width="110" height="60"/>
    <line x1="190" y1="140" x2="230" y2="140"/>
    <line x1="340" y1="140" x2="400" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="110" y="145">a</text>
    <text x="265" y="145">b</text>
    <text x="440" y="145">x</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Косвенные измерения позволяют найти величину по формуле. Погрешность результата зависит от погрешностей прямых измерений.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Косвенное измерение — это расчёт по формуле.",
    blocks: [
      {
        t: "p",
        text: "Плотность находят по массе и объёму.",
      },
      {
        t: "p",
        text: "Погрешности складываются по правилам.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`\(\Delta a=0{,}5\), \(\Delta b=0{,}3\). Найдите погрешность суммы.`,
      steps: [
        {
          text: String.raw`\(\Delta x=\Delta a+\Delta b\).`,
          why: "Сложение погрешностей.",
        },
        {
          text: String.raw`\(\Delta x=0{,}8\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,8",
    },
    {
      title: "Средний пример",
      statement: String.raw`\(\varepsilon_a=2\%\), \(\varepsilon_b=3\%\). Найдите погрешность произведения.`,
      steps: [
        {
          text: String.raw`\(\varepsilon=\varepsilon_a+\varepsilon_b\).`,
          why: "Сложение относительных погрешностей.",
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
      statement: String.raw`Погрешность величины \(a\) равна \(2\%\). Найдите погрешность \(a^3\).`,
      steps: [
        {
          text: String.raw`\(\varepsilon=n\varepsilon_a\).`,
          why: "Погрешность степени.",
        },
        {
          text: String.raw`\(\varepsilon=6\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "6%",
    },
  ],

  problems: [
    {
      id: "phind-1",
      statement: String.raw`\(\Delta a=0{,}5\), \(\Delta b=0{,}3\). Найдите погрешность суммы.`,
      hints: [
        String.raw`\(\Delta x=\Delta a+\Delta b\).`,
        "Ответ 0,8.",
      ],
      answer: "0,8",
      check: ["0.8", "0,8"],
      solution: [
        { t: "formula", latex: String.raw`\Delta x=0{,}8.` },
      ],
    },
    {
      id: "phind-2",
      statement: String.raw`\(\varepsilon_a=2\%\), \(\varepsilon_b=3\%\). Найдите погрешность произведения.`,
      hints: [
        String.raw`\(\varepsilon=\varepsilon_a+\varepsilon_b\).`,
        "Ответ 5%.",
      ],
      answer: "5%",
      check: ["5", "5%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=5\%.` },
      ],
    },
    {
      id: "phind-3",
      statement: String.raw`Погрешность величины \(a\) равна \(2\%\). Найдите погрешность \(a^3\).`,
      hints: [
        String.raw`\(\varepsilon=3\varepsilon_a\).`,
        "Ответ 6%.",
      ],
      answer: "6%",
      check: ["6", "6%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=6\%.` },
      ],
    },
    {
      id: "phind-4",
      statement: String.raw`\(\varepsilon_a=1\%\), \(\varepsilon_b=3\%\). Найдите погрешность произведения.`,
      hints: [
        String.raw`\(1+3\).`,
        "Ответ 4%.",
      ],
      answer: "4%",
      check: ["4", "4%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=4\%.` },
      ],
    },
    {
      id: "phind-5",
      statement: String.raw`\(\varepsilon_a=3\%\), \(\varepsilon_b=4\%\). Найдите погрешность произведения.`,
      hints: [
        String.raw`\(3+4\).`,
        "Ответ 7%.",
      ],
      answer: "7%",
      check: ["7", "7%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=7\%.` },
      ],
    },
    {
      id: "phind-6",
      statement: String.raw`\(\Delta a=0{,}1\), \(\Delta b=0{,}1\). Найдите погрешность суммы.`,
      hints: [
        String.raw`\(0{,}1+0{,}1\).`,
        "Ответ 0,2.",
      ],
      answer: "0,2",
      check: ["0.2", "0,2"],
      solution: [
        { t: "formula", latex: String.raw`\Delta x=0{,}2.` },
      ],
    },
    {
      id: "phind-7",
      statement: String.raw`\(\Delta a=0{,}2\), \(\Delta b=0{,}2\). Найдите погрешность суммы.`,
      hints: [
        String.raw`\(0{,}2+0{,}2\).`,
        "Ответ 0,4.",
      ],
      answer: "0,4",
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`\Delta x=0{,}4.` },
      ],
    },
    {
      id: "phind-8",
      statement: String.raw`\(\varepsilon_m=2\%\), \(\varepsilon_V=2\%\). Найдите погрешность плотности.`,
      hints: [
        String.raw`\(\varepsilon_\rho=\varepsilon_m+\varepsilon_V\).`,
        "Ответ 4%.",
      ],
      answer: "4%",
      check: ["4", "4%"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon_\rho=4\%.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают относительные погрешности при сложении.",
    "Складывают абсолютные погрешности при умножении.",
    "Забывают про степени.",
    "Неверно записывают результат.",
    "Путают прямые и косвенные измерения.",
    "Ошибаются в процентах.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Результат", String.raw`\(x=x_{\mathrm{cp}}\pm\Delta x\)`],
      ["Сумма", String.raw`\(\Delta x=\Delta a+\Delta b\)`],
      ["Произведение", String.raw`\(\varepsilon=\varepsilon_a+\varepsilon_b\)`],
      ["Степень", String.raw`\(\varepsilon=n\varepsilon_a\)`],
      ["Относительная", String.raw`\(\varepsilon=\Delta x/x\)`],
      ["Абсолютная", String.raw`\(\Delta x=\varepsilon x\)`],
      ["Плотность", String.raw`\(\rho=m/V\)`],
      ["Погрешность плотности", String.raw`\(\varepsilon_\rho=\varepsilon_m+\varepsilon_V\)`],
    ],
  },

  cards: [
    {
      id: "phind-card-1",
      front: "Косвенное измерение?",
      back: "Вычисление величины по формуле.",
    },
    {
      id: "phind-card-2",
      front: "Погрешность суммы?",
      back: "Складываются абсолютные погрешности.",
    },
    {
      id: "phind-card-3",
      front: "Погрешность произведения?",
      back: "Складываются относительные погрешности.",
    },
  ],

  related: ["phys-meth-errors", "phys-meth-graphs", "phys-meth-units"],
};
