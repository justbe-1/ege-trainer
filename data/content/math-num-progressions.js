/* ============================================================
   Тема «Арифметическая и геометрическая прогрессии».
   Раздел: Последовательности и прогрессии (математика).
   ============================================================ */

export default {
  id: "math-num-progressions",

  theory: [
    { t: "h", text: "Последовательности" },
    {
      t: "definition",
      term: "Последовательность",
      text: "Функция, заданная на множестве натуральных чисел; её значения называют членами последовательности.",
    },
    { t: "h", text: "Арифметическая прогрессия" },
    {
      t: "definition",
      term: "Арифметическая прогрессия",
      text: String.raw`Последовательность, каждый следующий член которой получается прибавлением одного и того же числа \(d\) — разности прогрессии.`,
    },
    {
      t: "formula",
      latex: String.raw`a_{n+1}=a_n+d`,
      caption: "Рекуррентная формула арифметической прогрессии",
      variables: String.raw`\(d\) — разность.`,
      conditions: "d может быть положительной, отрицательной или нулевой.",
      example: String.raw`2, 5, 8, 11: \(d=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`a_n=a_1+(n-1)d`,
      caption: "Формула n-го члена",
      variables: String.raw`\(a_1\) — первый член, \(d\) — разность.`,
      conditions: String.raw`\(n\in\mathbb{N}\).`,
      example: String.raw`\(a_1=2\), \(d=3\): \(a_5=2+4\cdot3=14\).`,
    },
    {
      t: "formula",
      latex: String.raw`d=a_{n+1}-a_n`,
      caption: "Разность прогрессии",
      variables: String.raw`\(a_n\) — члены прогрессии.`,
      conditions: "Разность постоянна для всех соседних членов.",
      example: String.raw`Для 2, 5, 8: \(d=5-2=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_n=\frac{n(a_1+a_n)}{2}`,
      caption: "Сумма первых n членов",
      variables: String.raw`\(a_n\) — последний из суммируемых членов.`,
      conditions: "Среднее арифметическое первого и последнего, умноженное на число членов.",
      example: String.raw`1+2+3+4+5=\frac{5(1+5)}2=15.`,
    },
    {
      t: "formula",
      latex: String.raw`S_n=\frac{n(2a_1+(n-1)d)}{2}`,
      caption: "Сумма через первый член и разность",
      variables: String.raw`\(a_1\) — первый член, \(d\) — разность.`,
      conditions: "Удобно, когда последний член неизвестен.",
      example: String.raw`\(a_1=3\), \(d=4\): \(S_{10}=\frac{10(6+36)}2=210\).`,
    },
    {
      t: "formula",
      latex: String.raw`a_k=\frac{a_{k-1}+a_{k+1}}{2}`,
      caption: "Среднее соседних членов",
      variables: String.raw`\(k\ge2\).`,
      conditions: "Каждый член — среднее арифметическое соседних.",
      example: String.raw`В 2, 5, 8: \(5=\frac{2+8}2\).`,
    },
    { t: "h", text: "Геометрическая прогрессия" },
    {
      t: "definition",
      term: "Геометрическая прогрессия",
      text: String.raw`Последовательность, каждый следующий член которой получается умножением предыдущего на одно и то же число \(q\) — знаменатель прогрессии.`,
    },
    {
      t: "formula",
      latex: String.raw`b_{n+1}=b_n q`,
      caption: "Рекуррентная формула геометрической прогрессии",
      variables: String.raw`\(q\) — знаменатель.`,
      conditions: String.raw`\(q\ne0\); \(b_n\ne0\).`,
      example: String.raw`2, 6, 18, 54: \(q=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`b_n=b_1q^{n-1}`,
      caption: "Формула n-го члена",
      variables: String.raw`\(b_1\) — первый член, \(q\) — знаменатель.`,
      conditions: String.raw`\(n\in\mathbb{N}\).`,
      example: String.raw`\(b_1=2\), \(q=3\): \(b_3=2\cdot3^2=18\).`,
    },
    {
      t: "formula",
      latex: String.raw`q=\frac{b_{n+1}}{b_n}`,
      caption: "Знаменатель прогрессии",
      variables: String.raw`\(b_n\ne0\).`,
      conditions: "Отношение соседних членов постоянно.",
      example: String.raw`Для 2, 6, 18: \(q=6/2=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_n=\frac{b_1(1-q^n)}{1-q},\quad q\ne1`,
      caption: "Сумма первых n членов",
      variables: String.raw`\(b_1\) — первый член, \(q\ne1\).`,
      conditions: String.raw`\(q\ne1\).`,
      example: String.raw`\(b_1=3\), \(q=2\): \(S_5=3(1-32)/(1-2)=93\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_n=nb_1,\quad q=1`,
      caption: "Случай q = 1",
      variables: String.raw`\(b_1\) — первый член.`,
      conditions: "Все члены равны b₁.",
      example: String.raw`5, 5, 5: \(S_3=15\).`,
    },
    {
      t: "formula",
      latex: String.raw`b_k^2=b_{k-1}b_{k+1}`,
      caption: "Квадрат среднего члена",
      variables: String.raw`\(k\ge2\).`,
      conditions: "Для положительных членов; в общем случае произведение соседних равно квадрату среднего.",
      example: String.raw`2, 6, 18: \(6^2=2\cdot18\).`,
    },
    {
      t: "theorem",
      title: "Формула n-го члена арифметической прогрессии",
      statement: String.raw`\(a_n=a_1+(n-1)d\).`,
      conditions: String.raw`\(d\) — разность прогрессии.`,
      proof: [
        { t: "p", text: String.raw`От \(a_1\) до \(a_n\) делается \(n-1\) шаг, каждый шаг прибавляет \(d\).` },
        { t: "formula", latex: String.raw`a_n=a_1+\underbrace{d+\ldots+d}_{n-1}=a_1+(n-1)d.` },
      ],
    },
    {
      t: "theorem",
      title: "Сумма первых n членов арифметической прогрессии",
      statement: String.raw`\(S_n=\frac{n(a_1+a_n)}2\).`,
      conditions: "Арифметическая прогрессия.",
      proof: [
        { t: "p", text: String.raw`Запишем сумму дважды: \(S_n=a_1+a_2+\ldots+a_n\) и \(S_n=a_n+a_{n-1}+\ldots+a_1\).` },
        { t: "p", text: String.raw`Каждая пара даёт \(a_1+a_n\), пар n, поэтому \(2S_n=n(a_1+a_n)\).` },
      ],
    },
    {
      t: "theorem",
      title: "Формула n-го члена геометрической прогрессии",
      statement: String.raw`\(b_n=b_1q^{n-1}\).`,
      conditions: String.raw`\(q\ne0\).`,
      proof: [
        { t: "p", text: String.raw`От \(b_1\) до \(b_n\) выполняется \(n-1\) умножение на q.` },
        { t: "formula", latex: String.raw`b_n=b_1q^{n-1}.` },
      ],
    },
    {
      t: "theorem",
      title: "Сумма первых n членов геометрической прогрессии",
      statement: String.raw`При \(q\ne1\): \(S_n=\frac{b_1(1-q^n)}{1-q}\); при \(q=1\): \(S_n=nb_1\).`,
      conditions: String.raw`\(q\ne1\) или \(q=1\).`,
      proof: [
        { t: "p", text: String.raw`Умножим \(S_n=b_1+b_1q+\ldots+b_1q^{n-1}\) на q и вычтем: \(qS_n-S_n=b_1q^n-b_1\).` },
        { t: "p", text: String.raw`При \(q\ne1\): \(S_n=\frac{b_1(q^n-1)}{q-1}=\frac{b_1(1-q^n)}{1-q}\). При \(q=1\) все члены равны \(b_1\).` },
      ],
    },
    {
      t: "graph",
      title: "Члены арифметической и геометрической прогрессий",
      options: {
        data: [
          { points: [[1, 2], [2, 5], [3, 8], [4, 11], [5, 14]], fnType: "points", graphType: "scatter" },
          { points: [[1, 2], [2, 4], [3, 8], [4, 16], [5, 32]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [0, 6],
        yDomain: [0, 35],
      },
    },
    {
      t: "p",
      text: "Прогрессии применяются в задачах на равномерное изменение, рост и распад, банковские проценты и геометрические построения. Для арифметической прогрессии постоянна разность, для геометрической — отношение соседних членов.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Арифметическая прогрессия — прибавляем одно и то же число, геометрическая — умножаем на одно и то же число.",
    blocks: [
      {
        t: "p",
        text: "2, 5, 8, 11 — арифметическая прогрессия с разностью 3. 2, 6, 18, 54 — геометрическая со знаменателем 3.",
      },
      {
        t: "p",
        text: "Сумму первых n членов арифметической прогрессии удобно считать как среднее первого и последнего, умноженное на n.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В арифметической прогрессии \(a_1=2\), \(d=3\). Найдите \(a_5\).`,
      steps: [
        {
          text: String.raw`\(a_n=a_1+(n-1)d\).`,
          why: "Формула n-го члена.",
        },
        {
          text: String.raw`\(a_5=2+4\cdot3=14\).`,
          why: "Подставили значения.",
        },
      ],
      answer: "14",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите сумму первых 10 членов арифметической прогрессии с \(a_1=3\), \(d=4\).`,
      steps: [
        {
          text: String.raw`\(S_n=\frac{n(2a_1+(n-1)d)}2\).`,
          why: "Формула суммы.",
        },
        {
          text: String.raw`\(S_{10}=\frac{10(6+9\cdot4)}2=\frac{10\cdot42}2=210\).`,
          why: "Подставили значения.",
        },
      ],
      answer: "210",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`В геометрической прогрессии \(b_1=3\), \(q=2\). Найдите сумму первых 5 членов.`,
      steps: [
        {
          text: String.raw`\(S_n=\frac{b_1(1-q^n)}{1-q}\).`,
          why: "Формула суммы геометрической прогрессии.",
        },
        {
          text: String.raw`\(S_5=\frac{3(1-32)}{1-2}=93\).`,
          why: "Подставили значения.",
        },
      ],
      answer: "93",
    },
  ],

  problems: [
    {
      id: "prog-1",
      statement: String.raw`В арифметической прогрессии \(a_1=2\), \(d=3\). Найдите \(a_7\).`,
      hints: [
        String.raw`\(a_n=a_1+(n-1)d\).`,
        String.raw`\(2+6\cdot3\).`,
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`a_7=2+6\cdot3=20.` },
      ],
    },
    {
      id: "prog-2",
      statement: String.raw`В арифметической прогрессии \(a_1=5\), \(d=-2\). Найдите \(a_6\).`,
      hints: [
        String.raw`\(a_6=5+5\cdot(-2)\).`,
        String.raw`\(5-10\).`,
      ],
      answer: "−5",
      check: ["-5", "−5"],
      solution: [
        { t: "formula", latex: String.raw`a_6=5+5\cdot(-2)=-5.` },
      ],
    },
    {
      id: "prog-3",
      statement: String.raw`Дана арифметическая прогрессия \(a_1=1\), \(a_5=9\). Найдите разность \(d\).`,
      hints: [
        String.raw`\(a_5=a_1+4d\).`,
        String.raw`\(9=1+4d\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`9=1+4d\Rightarrow d=2.` },
      ],
    },
    {
      id: "prog-4",
      statement: String.raw`Найдите сумму первых 10 членов арифметической прогрессии 2, 5, 8, 11, ...`,
      hints: [
        String.raw`\(a_1=2\), \(d=3\).`,
        String.raw`\(S_{10}=\frac{10(2\cdot2+9\cdot3)}2\).`,
      ],
      answer: "155",
      check: ["155"],
      solution: [
        { t: "formula", latex: String.raw`S_{10}=\frac{10(4+27)}2=155.` },
      ],
    },
    {
      id: "prog-5",
      statement: String.raw`В геометрической прогрессии \(b_1=2\), \(q=3\). Найдите \(b_4\).`,
      hints: [
        String.raw`\(b_n=b_1q^{n-1}\).`,
        String.raw`\(2\cdot3^3\).`,
      ],
      answer: "54",
      check: ["54"],
      solution: [
        { t: "formula", latex: String.raw`b_4=2\cdot3^3=54.` },
      ],
    },
    {
      id: "prog-6",
      statement: String.raw`В геометрической прогрессии \(b_1=3\), \(q=2\). Найдите сумму первых 4 членов.`,
      hints: [
        String.raw`\(S_n=\frac{b_1(1-q^n)}{1-q}\).`,
        String.raw`\(\frac{3(1-16)}{1-2}\).`,
      ],
      answer: "45",
      check: ["45"],
      solution: [
        { t: "formula", latex: String.raw`S_4=\frac{3(1-16)}{1-2}=45.` },
      ],
    },
    {
      id: "prog-7",
      statement: String.raw`В геометрической прогрессии \(b_1=1\), \(q=-2\). Найдите \(b_5\).`,
      hints: [
        String.raw`\(b_5=1\cdot(-2)^4\).`,
        String.raw`\((-2)^4=16\).`,
      ],
      answer: "16",
      check: ["16"],
      solution: [
        { t: "formula", latex: String.raw`b_5=1\cdot(-2)^4=16.` },
      ],
    },
    {
      id: "prog-8",
      statement: String.raw`В геометрической прогрессии \(b_1=5\), \(q=2\). Найдите сумму первых 6 членов.`,
      hints: [
        String.raw`\(S_6=\frac{5(1-2^6)}{1-2}\).`,
        String.raw`\(5(64-1)\).`,
      ],
      answer: "315",
      check: ["315"],
      solution: [
        { t: "formula", latex: String.raw`S_6=\frac{5(1-64)}{1-2}=315.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают \(d\) и \(q\): в арифметической разность, в геометрической знаменатель.`,
    String.raw`Берут \(n\) вместо \(n-1\) в формуле \(a_n=a_1+(n-1)d\).`,
    String.raw`Путают формулы суммы арифметической и геометрической прогрессий.`,
    String.raw`Забывают, что при \(q=1\) формула суммы геометрической прогрессии с делением на \(1-q\) не работает.`,
    "Считают, что геометрическая прогрессия обязательно возрастает; знак q может быть отрицательным.",
    "Ошибаются в знаке при отрицательной разности арифметической прогрессии.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Прогрессия", "Формула"],
    rows: [
      ["Арифметическая, n-й член", String.raw`\(a_n=a_1+(n-1)d\)`],
      ["Арифметическая, сумма", String.raw`\(S_n=\frac{n(a_1+a_n)}2\)`],
      ["Арифметическая, сумма", String.raw`\(S_n=\frac{n(2a_1+(n-1)d)}2\)`],
      ["Среднее", String.raw`\(a_k=\frac{a_{k-1}+a_{k+1}}2\)`],
      ["Геометрическая, n-й член", String.raw`\(b_n=b_1q^{n-1}\)`],
      ["Геометрическая, сумма", String.raw`\(S_n=\frac{b_1(1-q^n)}{1-q}\), \(q\ne1\)`],
      ["Случай q = 1", String.raw`\(S_n=nb_1\)`],
      ["Свойство", String.raw`\(b_k^2=b_{k-1}b_{k+1}\)`],
    ],
  },

  cards: [
    {
      id: "prog-card-1",
      front: "Формула n-го члена арифметической прогрессии?",
      back: "aₙ = a₁ + (n − 1)d.",
    },
    {
      id: "prog-card-2",
      front: "Формула n-го члена геометрической прогрессии?",
      back: "bₙ = b₁qⁿ⁻¹.",
    },
    {
      id: "prog-card-3",
      front: "Сумма первых n членов арифметической прогрессии?",
      back: "Sₙ = n(a₁ + aₙ)/2.",
    },
  ],

  related: ["math-num-sequences", "math-progressions-infinite-geometric", "math-sequences-limit"],
};
