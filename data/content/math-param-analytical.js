/* ============================================================
   Тема «Аналитический метод решения».
   Раздел: Задачи с параметрами (математика).
   ============================================================ */

export default {
  id: "math-param-analytical",

  theory: [
    { t: "h", text: "Аналитический метод" },
    {
      t: "definition",
      term: "Аналитический метод",
      text: "Метод решения задач с параметром с помощью алгебраических преобразований, дискриминанта и свойств корней.",
    },
    {
      t: "definition",
      term: "Дискриминант",
      text: String.raw`Выражение \(D=b^2-4ac\) для квадратного уравнения.`,
    },
    {
      t: "formula",
      latex: String.raw`D=b^2-4ac`,
      caption: "Дискриминант",
      variables: String.raw`\(a,b,c\) — коэффициенты уравнения.`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(x^2-5x+6=0\): \(D=25-24=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`D>0`,
      caption: "Два корня",
      variables: String.raw`\(D\) — дискриминант.`,
      conditions: "D положителен.",
      example: String.raw`\(x^2-5x+6=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`D=0`,
      caption: "Один корень",
      variables: String.raw`\(D\) — дискриминант.`,
      conditions: "D равен нулю.",
      example: String.raw`\(x^2-2x+1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`D<0`,
      caption: "Нет действительных корней",
      variables: String.raw`\(D\) — дискриминант.`,
      conditions: "D отрицателен.",
      example: String.raw`\(x^2+1=0\).`,
    },
    { t: "h", text: "Теорема Виета" },
    {
      t: "formula",
      latex: String.raw`x_1+x_2=-\frac ba`,
      caption: "Сумма корней",
      variables: String.raw`\(x_1,x_2\) — корни уравнения \(ax^2+bx+c=0\).`,
      conditions: String.raw`\(a\ne0\), \(D\ge0\).`,
      example: String.raw`\(x^2-5x+6=0\): сумма 5.`,
    },
    {
      t: "formula",
      latex: String.raw`x_1x_2=\frac ca`,
      caption: "Произведение корней",
      variables: String.raw`\(x_1,x_2\) — корни.`,
      conditions: String.raw`\(a\ne0\), \(D\ge0\).`,
      example: String.raw`\(x^2-5x+6=0\): произведение 6.`,
    },
    {
      t: "formula",
      latex: String.raw`x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2`,
      caption: "Сумма квадратов",
      variables: String.raw`\(x_1,x_2\) — корни.`,
      conditions: "Следствие теоремы Виета.",
      example: String.raw`\(2^2+3^2=13\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2`,
      caption: "Квадрат разности",
      variables: String.raw`\(x_1,x_2\) — корни.`,
      conditions: "Следствие теоремы Виета.",
      example: String.raw`\((3-2)^2=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax^2+bx+c=a(x-x_1)(x-x_2)`,
      caption: "Разложение на множители",
      variables: String.raw`\(x_1,x_2\) — корни.`,
      conditions: String.raw`\(D\ge0\).`,
      example: String.raw`\(x^2-5x+6=(x-2)(x-3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac1{x_1}+\frac1{x_2}=-\frac bc`,
      caption: "Сумма обратных корней",
      variables: String.raw`\(x_1,x_2\) — корни.`,
      conditions: String.raw`\(c\ne0\).`,
      example: String.raw`Для \(x^2-5x+6\): \(\frac12+\frac13=\frac56\).`,
    },
    {
      t: "theorem",
      title: "Теорема Виета",
      statement: String.raw`Для корней уравнения \(ax^2+bx+c=0\): \(x_1+x_2=-b/a\), \(x_1x_2=c/a\).`,
      conditions: String.raw`\(a\ne0\), \(D\ge0\).`,
      proof: [
        { t: "p", text: "Подставляют корни в формулу и складывают." },
        { t: "p", text: "Сумма корней равна −b/a, произведение — c/a." },
      ],
    },
    {
      t: "theorem",
      title: "Разложение квадратного трёхчлена",
      statement: String.raw`\(ax^2+bx+c=a(x-x_1)(x-x_2)\).`,
      conditions: "x₁, x₂ — корни уравнения.",
      proof: [
        { t: "p", text: "Раскрывают скобки и сравнивают коэффициенты." },
      ],
    },
    {
      t: "theorem",
      title: "Исследование дискриминанта",
      statement: "Знак дискриминанта определяет число действительных корней.",
      conditions: "Квадратное уравнение.",
      proof: [
        { t: "p", text: "Формула корней содержит квадратный корень из D." },
        { t: "p", text: "При D < 0 подкоренное выражение отрицательно." },
      ],
    },
    {
      t: "svg",
      title: "Три случая дискриминанта",
      caption: "D > 0 — два корня, D = 0 — один корень, D < 0 — нет действительных корней.",
      svg: String.raw`<svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Три случая дискриминанта">
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <line x1="30" y1="180" x2="170" y2="180"/>
    <line x1="100" y1="30" x2="100" y2="240"/>
    <line x1="210" y1="180" x2="350" y2="180"/>
    <line x1="280" y1="30" x2="280" y2="240"/>
    <line x1="390" y1="180" x2="530" y2="180"/>
    <line x1="460" y1="30" x2="460" y2="240"/>
  </g>
  <g stroke="currentColor" stroke-width="2" fill="none">
    <path d="M 40 80 Q 100 250 160 80"/>
    <path d="M 220 80 Q 280 280 340 80"/>
    <path d="M 400 90 Q 460 300 520 90"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="100" y="270">D &gt; 0</text>
    <text x="280" y="270">D = 0</text>
    <text x="460" y="270">D &lt; 0</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Аналитический метод применяется для исследования уравнений с параметром: рассматривают случаи коэффициента при старшем члене, знак дискриминанта и условия на корни по теореме Виета.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Аналитический метод — это работа с формулами: дискриминант, Виет, разложение на множители.",
    blocks: [
      {
        t: "p",
        text: "Один корень квадратного уравнения — значит D = 0.",
      },
      {
        t: "p",
        text: "По теореме Виета сумма корней равна −b/a, произведение — c/a.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Найдите корни уравнения x² − 5x + 6 = 0.",
      steps: [
        {
          text: String.raw`\(D=25-24=1\).`,
          why: "Дискриминант.",
        },
        {
          text: String.raw`\(x=(5\pm1)/2\), то есть 2 и 3.`,
          why: "Формула корней.",
        },
      ],
      answer: "2 и 3",
    },
    {
      title: "Средний пример",
      statement: "При каком a уравнение x² − 2x + a = 0 имеет один корень?",
      steps: [
        {
          text: String.raw`\(D=4-4a=0\).`,
          why: "Один корень.",
        },
        {
          text: String.raw`\(a=1\).`,
          why: "Решение.",
        },
      ],
      answer: "1",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "В уравнении x² − (a+1)x + a = 0 сумма корней равна 3. Найдите a.",
      steps: [
        {
          text: String.raw`По Виету сумма корней равна \(a+1\).`,
          why: "x₁ + x₂ = −b/a.",
        },
        {
          text: String.raw`\(a+1=3\Rightarrow a=2\).`,
          why: "Решение.",
        },
      ],
      answer: "2",
    },
  ],

  problems: [
    {
      id: "para-1",
      statement: "Найдите корни уравнения x² − 5x + 6 = 0.",
      hints: [
        String.raw`\(D=1\).`,
        "Корни 2 и 3.",
      ],
      answer: "2 и 3",
      check: ["2 и 3", "2,3", "2;3", "x=2 и x=3"],
      solution: [
        { t: "formula", latex: String.raw`x_1=2,\ x_2=3.` },
      ],
    },
    {
      id: "para-2",
      statement: "Найдите сумму корней уравнения x² − 7x + 10 = 0.",
      hints: [
        String.raw`\(x_1+x_2=7\).`,
        "Ответ 7.",
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "formula", latex: String.raw`x_1+x_2=7.` },
      ],
    },
    {
      id: "para-3",
      statement: "Найдите произведение корней уравнения x² − 7x + 10 = 0.",
      hints: [
        String.raw`\(x_1x_2=10\).`,
        "Ответ 10.",
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`x_1x_2=10.` },
      ],
    },
    {
      id: "para-4",
      statement: "При каком a уравнение x² − 2x + a = 0 имеет один корень?",
      hints: [
        String.raw`\(D=4-4a=0\).`,
        "Ответ 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`a=1.` },
      ],
    },
    {
      id: "para-5",
      statement: "При каком a уравнение x² + a = 0 не имеет решений?",
      hints: [
        String.raw`\(x^2=-a\).`,
        "a > 0.",
      ],
      answer: "a > 0",
      check: ["a>0", "a > 0"],
      solution: [
        { t: "formula", latex: String.raw`a>0.` },
      ],
    },
    {
      id: "para-6",
      statement: "При каком a уравнение (a−1)x = 0 имеет бесконечно много решений?",
      hints: [
        "Коэффициент при x равен нулю.",
        String.raw`\(a=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`a=1.` },
      ],
    },
    {
      id: "para-7",
      statement: "В уравнении x² − (a+1)x + a = 0 сумма корней равна 3. Найдите a.",
      hints: [
        String.raw`\(x_1+x_2=a+1\).`,
        "a = 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`a=2.` },
      ],
    },
    {
      id: "para-8",
      statement: "Уравнение x² + bx + 12 = 0 имеет корни 3 и 4. Найдите b.",
      hints: [
        "Сумма корней равна 7.",
        String.raw`\(-b=7\Rightarrow b=-7\).`,
      ],
      answer: "−7",
      check: ["-7", "−7"],
      solution: [
        { t: "formula", latex: String.raw`b=-7.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают рассмотреть случай a = 0 для уравнения с параметром.",
    "Неверно применяют теорему Виета при отрицательных коэффициентах.",
    "Путают сумму и произведение корней.",
    "Не проверяют неотрицательность дискриминанта.",
    "Ошибаются в знаке при переносе коэффициентов.",
    "Не учитывают, что корни могут быть недействительными.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Дискриминант", String.raw`\(D=b^2-4ac\)`],
      ["Два корня", String.raw`\(D>0\)`],
      ["Один корень", String.raw`\(D=0\)`],
      ["Нет корней", String.raw`\(D<0\)`],
      ["Сумма корней", String.raw`\(x_1+x_2=-b/a\)`],
      ["Произведение", String.raw`\(x_1x_2=c/a\)`],
      ["Сумма квадратов", String.raw`\(x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2\)`],
      ["Разложение", String.raw`\(a(x-x_1)(x-x_2)\)`],
    ],
  },

  cards: [
    {
      id: "para-card-1",
      front: "Один корень квадратного уравнения?",
      back: "D = 0.",
    },
    {
      id: "para-card-2",
      front: "Бесконечно много решений у ax = 0?",
      back: "a = 0.",
    },
    {
      id: "para-card-3",
      front: "Теорема Виета: сумма корней?",
      back: "−b/a.",
    },
  ],

  related: ["math-param-linear-quad", "math-param-graphical", "math-eq-rational"],
};
