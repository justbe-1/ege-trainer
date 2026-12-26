/* ============================================================
   Тема «Задачи на проценты».
   Раздел: Текстовые задачи (математика).
   ============================================================ */

export default {
  id: "math-word-percent",

  theory: [
    { t: "h", text: "Проценты" },
    {
      t: "definition",
      term: "Процент",
      text: String.raw`Сотая доля числа: \(1\%=\frac1{100}=0{,}01\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\%=\frac{a}{100}`,
      caption: "Процент в долю",
      variables: String.raw`\(a\) — число процентов.`,
      conditions: "Перевод процентов в долю.",
      example: String.raw`\(25\%=0{,}25\).`,
    },
    {
      t: "formula",
      latex: String.raw`b\cdot\frac{a}{100}`,
      caption: "a% от числа b",
      variables: String.raw`\(a\) — проценты, \(b\) — число.`,
      conditions: "Нахождение процента от числа.",
      example: String.raw`\(10\%\) от 500: \(500\cdot0{,}1=50\).`,
    },
    {
      t: "formula",
      latex: String.raw`x=\frac{b\cdot100}{a}`,
      caption: "Число по проценту",
      variables: String.raw`\(b\) — часть, равная \(a\%\).`,
      conditions: "Нахождение целого по части.",
      example: String.raw`20% числа равны 40: \(x=200\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{part}{whole}\cdot100\%`,
      caption: "Доля в процентах",
      variables: String.raw`\(part\) — часть, \(whole\) — целое.`,
      conditions: "Нахождение процента.",
      example: String.raw`\(12/30=0{,}4=40\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{S_{\mathrm{new}}-S_{\mathrm{old}}}{S_{\mathrm{old}}}\cdot100\%`,
      caption: "Изменение в процентах",
      variables: String.raw`\(S_{\mathrm{old}}\) — исходное значение.`,
      conditions: "Процент изменения.",
      example: String.raw`\(400\to500\): \(25\%\).`,
    },
    { t: "h", text: "Пропорции и изменение" },
    {
      t: "formula",
      latex: String.raw`\frac ab=\frac cd`,
      caption: "Пропорция",
      variables: String.raw`\(a,b,c,d\) — числа.`,
      conditions: String.raw`\(b,d\ne0\).`,
      example: String.raw`\(\frac25=\frac{20}{50}\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{new}}=S\left(1+\frac p{100}\right)`,
      caption: "Увеличение на p%",
      variables: String.raw`\(S\) — исходное значение, \(p\) — процент.`,
      conditions: "Однократное изменение.",
      example: String.raw`\(100\cdot1{,}2=120\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{new}}=S\left(1-\frac p{100}\right)`,
      caption: "Уменьшение на p%",
      variables: String.raw`\(S\) — исходное значение, \(p\) — процент.`,
      conditions: "Однократное изменение.",
      example: String.raw`\(800\cdot0{,}75=600\).`,
    },
    { t: "h", text: "Простые и сложные проценты" },
    {
      t: "formula",
      latex: String.raw`S=P\left(1+\frac{pn}{100}\right)`,
      caption: "Простые проценты",
      variables: String.raw`\(P\) — начальная сумма, \(p\) — процентная ставка, \(n\) — число периодов.`,
      conditions: "Проценты начисляются на исходную сумму.",
      example: String.raw`\(5000\), \(20\%\), 3 года: \(8000\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=P\left(1+\frac p{100}\right)^n`,
      caption: "Сложные проценты",
      variables: String.raw`\(P\) — начальная сумма, \(n\) — число периодов.`,
      conditions: "Капитализация процентов.",
      example: String.raw`\(10000\), \(10\%\), 2 года: \(12100\).`,
    },
    {
      t: "theorem",
      title: "Процент как доля",
      statement: String.raw`\(a\%=a/100\).`,
      conditions: "Любое число a.",
      proof: [
        { t: "p", text: "Процент — сотая часть числа." },
      ],
    },
    {
      t: "theorem",
      title: "Формула сложных процентов",
      statement: String.raw`\(S=P(1+p/100)^n\).`,
      conditions: "Проценты капитализируются каждый период.",
      proof: [
        { t: "p", text: String.raw`После каждого периода сумма умножается на \(1+p/100\).` },
        { t: "p", text: "Через n периодов получаем формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Пропорция",
      statement: String.raw`Если \(a/b=c/d\), то \(ad=bc\).`,
      conditions: String.raw`\(b,d\ne0\).`,
      proof: [
        { t: "p", text: "Умножают обе части равенства на bd." },
      ],
    },
    {
      t: "graph",
      title: "Простые и сложные проценты",
      options: {
        data: [
          { fn: "100*(1+0.1*x)" },
          { fn: "100*1.1^x" },
        ],
        xDomain: [0, 10],
        yDomain: [0, 300],
      },
    },
    {
      t: "p",
      text: "Проценты встречаются в задачах на скидки, наценки, концентрации, вклады и кредиты. Важно различать простые и сложные проценты и правильно переводить проценты в долю.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Процент — сотая доля. «Увеличить на 20%» — умножить на 1,2, «уменьшить на 20%» — умножить на 0,8.",
    blocks: [
      {
        t: "p",
        text: "10% от 500 — это 500 · 0,1 = 50.",
      },
      {
        t: "p",
        text: "Сложные проценты: каждый год проценты начисляются на уже выросшую сумму, поэтому сумма растёт быстрее.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Цена товара 500 рублей. На сколько рублей вырастет цена при повышении на 10%?",
      steps: [
        {
          text: String.raw`\(10\%=0{,}1\).`,
          why: "Перевод в долю.",
        },
        {
          text: String.raw`\(500\cdot0{,}1=50\).`,
          why: "Процент от числа.",
        },
      ],
      answer: "50 рублей",
    },
    {
      title: "Средний пример",
      statement: "Цена товара 800 рублей, действует скидка 25%. Сколько стоит товар со скидкой?",
      steps: [
        {
          text: String.raw`\(1-0{,}25=0{,}75\).`,
          why: "Останется 75% цены.",
        },
        {
          text: String.raw`\(800\cdot0{,}75=600\).`,
          why: "Вычисление.",
        },
      ],
      answer: "600 рублей",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Вклад 10000 рублей под 10% годовых с капитализацией. Сколько будет через 2 года?",
      steps: [
        {
          text: String.raw`\(S=P(1+0{,}1)^2\).`,
          why: "Формула сложных процентов.",
        },
        {
          text: String.raw`\(S=10000\cdot1{,}21=12100\).`,
          why: "Вычисление.",
        },
      ],
      answer: "12100 рублей",
    },
  ],

  problems: [
    {
      id: "prc-1",
      statement: "Цена товара 500 рублей. На сколько рублей вырастет цена при повышении на 10%?",
      hints: [
        String.raw`\(10\%=0{,}1\).`,
        "Ответ 50 рублей.",
      ],
      answer: "50 рублей",
      check: ["50", "50рублей", "50 рублей"],
      solution: [
        { t: "formula", latex: String.raw`50.` },
      ],
    },
    {
      id: "prc-2",
      statement: "Цена товара 800 рублей, на него действует скидка 25%. Сколько стоит товар со скидкой?",
      hints: [
        String.raw`\(800\cdot0{,}75\).`,
        "Ответ 600 рублей.",
      ],
      answer: "600 рублей",
      check: ["600", "600рублей", "600 рублей"],
      solution: [
        { t: "formula", latex: String.raw`600.` },
      ],
    },
    {
      id: "prc-3",
      statement: "Число увеличили на 20% и получили 120. Найдите исходное число.",
      hints: [
        String.raw`\(x\cdot1{,}2=120\).`,
        "Ответ 100.",
      ],
      answer: "100",
      check: ["100"],
      solution: [
        { t: "formula", latex: String.raw`x=100.` },
      ],
    },
    {
      id: "prc-4",
      statement: "В классе 30 учеников, из них 40% — мальчики. Сколько мальчиков в классе?",
      hints: [
        String.raw`\(30\cdot0{,}4\).`,
        "Ответ 12.",
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`12.` },
      ],
    },
    {
      id: "prc-5",
      statement: "Цена выросла с 400 до 500 рублей. На сколько процентов выросла цена?",
      hints: [
        String.raw`\(\frac{500-400}{400}\cdot100\%\).`,
        "Ответ 25%.",
      ],
      answer: "25%",
      check: ["25", "25%", "25 %"],
      solution: [
        { t: "formula", latex: String.raw`25\%.` },
      ],
    },
    {
      id: "prc-6",
      statement: "Вклад 10000 рублей под 10% годовых с капитализацией. Сколько будет через 2 года?",
      hints: [
        String.raw`\(10000\cdot1{,}1^2\).`,
        "Ответ 12100 рублей.",
      ],
      answer: "12100 рублей",
      check: ["12100", "12100рублей", "12100 рублей"],
      solution: [
        { t: "formula", latex: String.raw`12100.` },
      ],
    },
    {
      id: "prc-7",
      statement: "Вклад 5000 рублей под 20% годовых, проценты простые. Сколько будет через 3 года?",
      hints: [
        String.raw`\(S=P(1+0{,}2\cdot3)\).`,
        "Ответ 8000 рублей.",
      ],
      answer: "8000 рублей",
      check: ["8000", "8000рублей", "8000 рублей"],
      solution: [
        { t: "formula", latex: String.raw`8000.` },
      ],
    },
    {
      id: "prc-8",
      statement: "Вклад 1000 рублей под 10% годовых с капитализацией. Сколько будет через 3 года?",
      hints: [
        String.raw`\(1000\cdot1{,}1^3\).`,
        "Ответ 1331 рубль.",
      ],
      answer: "1331 рубль",
      check: ["1331", "1331рубль", "1331 рубль"],
      solution: [
        { t: "formula", latex: String.raw`1331.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают процент от числа и число по проценту.",
    "Считают, что увеличить на 20% и уменьшить на 20% — одно и то же.",
    "Ошибаются в переводе процентов в долю.",
    "Применяют простые проценты вместо сложных.",
    "Считают процент изменения от нового значения, а не от исходного.",
    "Неверно решают пропорцию.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Процент", String.raw`\(a\%=a/100\)`],
      ["Процент от числа", String.raw`\(b\cdot a/100\)`],
      ["Число по проценту", String.raw`\(x=b\cdot100/a\)`],
      ["Доля в процентах", String.raw`\(part/whole\cdot100\%\)`],
      ["Изменение", String.raw`\((new-old)/old\cdot100\%\)`],
      ["Пропорция", String.raw`\(a/b=c/d\)`],
      ["Увеличение", String.raw`\(S(1+p/100)\)`],
      ["Уменьшение", String.raw`\(S(1-p/100)\)`],
      ["Простые проценты", String.raw`\(P(1+pn/100)\)`],
      ["Сложные проценты", String.raw`\(P(1+p/100)^n\)`],
    ],
  },

  cards: [
    {
      id: "prc-card-1",
      front: String.raw`Как найти \(a\%\) от числа \(b\)?`,
      back: String.raw`\(b\cdot a/100\).`,
    },
    {
      id: "prc-card-2",
      front: "Увеличить на p% — умножить на?",
      back: String.raw`\(1+p/100\).`,
    },
    {
      id: "prc-card-3",
      front: "Уменьшить на p% — умножить на?",
      back: String.raw`\(1-p/100\).`,
    },
  ],

  related: ["math-word-mixtures", "math-comp-fractions", "math-econ-deposits"],
};
