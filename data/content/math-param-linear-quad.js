/* ============================================================
   Тема «Линейные и квадратные уравнения с параметром».
   Раздел: Задачи с параметрами (математика).
   ============================================================ */

export default {
  id: "math-param-linear-quad",

  theory: [
    { t: "h", text: "Уравнение с параметром" },
    {
      t: "definition",
      term: "Параметр",
      text: "Буква, которая в условии задачи считается заданной, но принимает различные значения.",
    },
    {
      t: "definition",
      term: "Уравнение с параметром",
      text: "Уравнение, в котором кроме неизвестной есть параметр; требуется исследовать решения в зависимости от его значений.",
    },
    { t: "h", text: "Линейное уравнение" },
    {
      t: "formula",
      latex: String.raw`ax=b`,
      caption: "Линейное уравнение с параметром",
      variables: String.raw`\(a,b\) — параметры, \(x\) — неизвестная.`,
      conditions: "a, b — заданные числа.",
      example: String.raw`\(2x=6\): \(x=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`x=\frac ba,\quad a\ne0`,
      caption: "Единственный корень",
      variables: String.raw`\(a\ne0\).`,
      conditions: "Коэффициент при x не равен нулю.",
      example: String.raw`\(3x=6\): \(x=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`0\cdot x=0`,
      caption: "Бесконечно много решений",
      variables: String.raw`\(a=0\), \(b=0\).`,
      conditions: "Любое x является решением.",
      example: String.raw`\((a-1)x=0\) при \(a=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`0\cdot x=b,\quad b\ne0`,
      caption: "Нет решений",
      variables: String.raw`\(a=0\), \(b\ne0\).`,
      conditions: "Получается неверное равенство.",
      example: String.raw`\(0\cdot x=5\).`,
    },
    { t: "h", text: "Квадратное уравнение" },
    {
      t: "formula",
      latex: String.raw`ax^2+bx+c=0,\quad a\ne0`,
      caption: "Квадратное уравнение",
      variables: String.raw`\(a,b,c\) — коэффициенты.`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(x^2-2x+a=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`D=b^2-4ac`,
      caption: "Дискриминант",
      variables: String.raw`\(a,b,c\) — коэффициенты.`,
      conditions: "Для квадратного уравнения.",
      example: String.raw`\(x^2-2x+a=0\): \(D=4-4a\).`,
    },
    {
      t: "formula",
      latex: String.raw`D>0`,
      caption: "Два различных корня",
      variables: String.raw`\(D\) — дискриминант.`,
      conditions: "Дискриминант положителен.",
      example: String.raw`\(x^2-5x+6=0\): \(D=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`D=0`,
      caption: "Один корень",
      variables: String.raw`\(D\) — дискриминант.`,
      conditions: "Дискриминант равен нулю.",
      example: String.raw`\(x^2-2x+1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`D<0`,
      caption: "Нет действительных корней",
      variables: String.raw`\(D\) — дискриминант.`,
      conditions: "Дискриминант отрицателен.",
      example: String.raw`\(x^2+1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_{1,2}=\frac{-b\pm\sqrt D}{2a}`,
      caption: "Корни квадратного уравнения",
      variables: String.raw`\(D\ge0\).`,
      conditions: String.raw`\(a\ne0\), \(D\ge0\).`,
      example: String.raw`\(x^2-5x+6=0\): \(x=2\) и \(x=3\).`,
    },
    {
      t: "theorem",
      title: "Линейное уравнение с параметром",
      statement: String.raw`Уравнение \(ax=b\): при \(a\ne0\) имеет корень \(x=b/a\); при \(a=0,b=0\) — бесконечно много решений; при \(a=0,b\ne0\) — нет решений.`,
      conditions: "a и b — параметры.",
      proof: [
        { t: "p", text: "При a ≠ 0 делим обе части на a." },
        { t: "p", text: "При a = 0 получаем 0·x = b и анализируем b." },
      ],
    },
    {
      t: "theorem",
      title: "Число корней квадратного уравнения",
      statement: String.raw`При \(a\ne0\): \(D>0\) — два корня, \(D=0\) — один, \(D<0\) — нет действительных корней.`,
      conditions: String.raw`\(D=b^2-4ac\).`,
      proof: [
        { t: "p", text: "Формула корней содержит √D." },
        { t: "p", text: "Знак D определяет число действительных корней." },
      ],
    },
    {
      t: "theorem",
      title: "Случай a = 0",
      statement: String.raw`Если коэффициент при \(x^2\) может обращаться в нуль, этот случай рассматривают отдельно.`,
      conditions: "Параметр в старшем коэффициенте.",
      proof: [
        { t: "p", text: "При a = 0 уравнение перестаёт быть квадратным." },
        { t: "p", text: "Его решают как линейное." },
      ],
    },
    {
      t: "svg",
      title: "Число корней уравнения x² = a",
      caption: "При a > 0 — два корня, при a = 0 — один, при a < 0 — нет корней.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Число корней уравнения x² = a">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="70" y1="220" x2="490" y2="220"/>
    <line x1="280" y1="30" x2="280" y2="300"/>
    <path d="M 120 80 Q 280 360 440 80"/>
  </g>
  <g stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5" fill="none">
    <line x1="90" y1="150" x2="470" y2="150"/>
    <line x1="90" y1="280" x2="470" y2="280"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="465" y="145">a &gt; 0</text>
    <text x="465" y="275">a &lt; 0</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При решении уравнений с параметром важно рассмотреть все случаи: нулевой коэффициент при неизвестной, знак дискриминанта и ограничения на параметр.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Параметр — это число, которое может меняться. Для каждого его значения уравнение может иметь разное число корней.",
    blocks: [
      {
        t: "p",
        text: "Линейное ax = b: если a ≠ 0, корень один; если a = 0 и b = 0 — решений бесконечно много; если a = 0 и b ≠ 0 — решений нет.",
      },
      {
        t: "p",
        text: "Квадратное уравнение: D > 0 — два корня, D = 0 — один, D < 0 — нет действительных корней.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`При каком \(a\) уравнение \(ax=6\) имеет корень \(x=2\)?`,
      steps: [
        {
          text: String.raw`Подставим \(x=2\): \(2a=6\).`,
          why: "Известный корень.",
        },
        {
          text: String.raw`\(a=3\).`,
          why: "Решение уравнения.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`При каком \(a\) уравнение \(x^2-2x+a=0\) имеет один корень?`,
      steps: [
        {
          text: String.raw`\(D=4-4a=0\).`,
          why: "Условие одного корня.",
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
      statement: String.raw`При каком \(a\) уравнение \(x^2+a=0\) не имеет решений?`,
      steps: [
        {
          text: String.raw`\(x^2=-a\).`,
          why: "Перенос.",
        },
        {
          text: String.raw`Нет решений при \(-a<0\), то есть \(a>0\).`,
          why: "Квадрат неотрицателен.",
        },
      ],
      answer: String.raw`\(a>0\)`,
    },
  ],

  problems: [
    {
      id: "par-1",
      statement: String.raw`При каком \(a\) уравнение \(x+a=5\) имеет корень \(x=3\)?`,
      hints: [
        String.raw`\(3+a=5\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`a=2.` },
      ],
    },
    {
      id: "par-2",
      statement: String.raw`При каком \(a\) уравнение \(ax=6\) имеет корень \(x=2\)?`,
      hints: [
        String.raw`\(2a=6\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`a=3.` },
      ],
    },
    {
      id: "par-3",
      statement: String.raw`При каком \(a\) уравнение \(x+a=10\) имеет корень \(x=7\)?`,
      hints: [
        String.raw`\(7+a=10\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`a=3.` },
      ],
    },
    {
      id: "par-4",
      statement: String.raw`При каком \(a\) уравнение \(2x+a=8\) имеет корень \(x=3\)?`,
      hints: [
        String.raw`\(6+a=8\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`a=2.` },
      ],
    },
    {
      id: "par-5",
      statement: String.raw`При каком \(a\) уравнение \(x^2=a\) имеет ровно один корень?`,
      hints: [
        "Один корень при a = 0.",
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`a=0.` },
      ],
    },
    {
      id: "par-6",
      statement: String.raw`При каком \(a\) уравнение \(x^2-2x+a=0\) имеет один корень?`,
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
      id: "par-7",
      statement: String.raw`При каком \(a\) уравнение \(x^2+a=0\) не имеет решений?`,
      hints: [
        String.raw`\(x^2=-a\).`,
        String.raw`\(a>0\).`,
      ],
      answer: String.raw`\(a>0\)`,
      check: ["a>0", "a > 0"],
      solution: [
        { t: "formula", latex: String.raw`a>0.` },
      ],
    },
    {
      id: "par-8",
      statement: String.raw`При каком \(a\) уравнение \((a-1)x=0\) имеет бесконечно много решений?`,
      hints: [
        "Коэффициент при x равен нулю.",
        String.raw`\(a-1=0\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`a=1.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают рассмотреть случай a = 0 в линейном уравнении.",
    "Не проверяют, что старший коэффициент квадратного уравнения не равен нулю.",
    "Неверно определяют число корней по знаку дискриминанта.",
    "При a = 0,b = 0 пишут «нет решений» вместо «бесконечно много».",
    "Путают параметр и неизвестную.",
    "Не учитывают ограничения на параметр.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Ситуация", "Результат"],
    rows: [
      ["ax = b, a ≠ 0", String.raw`\(x=b/a\)`],
      ["ax = b, a = 0, b = 0", "Бесконечно много решений"],
      ["ax = b, a = 0, b ≠ 0", "Нет решений"],
      ["D > 0", "Два корня"],
      ["D = 0", "Один корень"],
      ["D < 0", "Нет действительных корней"],
      ["Квадратное уравнение", String.raw`\(ax^2+bx+c=0\), \(a\ne0\)`],
      ["Дискриминант", String.raw`\(D=b^2-4ac\)`],
      ["Корни", String.raw`\(x=\frac{-b\pm\sqrt D}{2a}\)`],
    ],
  },

  cards: [
    {
      id: "par-card-1",
      front: "Как найти параметр по известному корню?",
      back: "Подставить корень в уравнение.",
    },
    {
      id: "par-card-2",
      front: String.raw`Один корень у \(x^2=a\) при?`,
      back: String.raw`\(a=0\).`,
    },
    {
      id: "par-card-3",
      front: "Сколько корней у квадратного уравнения при D < 0?",
      back: "Нет действительных корней.",
    },
  ],

  related: ["math-eq-rational", "math-param-analytical", "math-param-graphical"],
};
