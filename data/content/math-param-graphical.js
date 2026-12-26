/* ============================================================
   Тема «Графический метод решения».
   Раздел: Задачи с параметрами (математика).
   ============================================================ */

export default {
  id: "math-param-graphical",

  theory: [
    { t: "h", text: "Графический метод" },
    {
      t: "definition",
      term: "Графический метод",
      text: "Метод решения уравнений и задач с параметром, основанный на подсчёте точек пересечения графиков.",
    },
    {
      t: "formula",
      latex: String.raw`f(x)=g(x)`,
      caption: "Решение уравнения",
      variables: String.raw`\(x\) — абсциссы точек пересечения графиков.`,
      conditions: "Графики построены в одной системе координат.",
      example: String.raw`\(x^2=1\): две точки пересечения.`,
    },
    { t: "h", text: "Парабола и горизонтальная прямая" },
    {
      t: "formula",
      latex: String.raw`x^2=a,\quad a>0\Rightarrow x=\pm\sqrt a`,
      caption: "Два корня",
      variables: String.raw`\(a\) — параметр.`,
      conditions: "Прямая y = a выше оси Ox.",
      example: String.raw`\(x^2=4\): \(x=\pm2\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2=a,\quad a=0\Rightarrow x=0`,
      caption: "Один корень",
      variables: String.raw`\(a\) — параметр.`,
      conditions: "Прямая касается параболы в вершине.",
      example: String.raw`\(x^2=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2=a,\quad a<0`,
      caption: "Нет корней",
      variables: String.raw`\(a\) — параметр.`,
      conditions: "Прямая проходит ниже оси Ox.",
      example: String.raw`\(x^2=-1\).`,
    },
    { t: "h", text: "Модуль и параметр" },
    {
      t: "formula",
      latex: String.raw`|x|=a,\quad a>0\Rightarrow x=\pm a`,
      caption: "Два корня",
      variables: String.raw`\(a\) — параметр.`,
      conditions: "График y = |x| и прямая y = a.",
      example: String.raw`\(|x|=3\): \(x=\pm3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|=a,\quad a=0\Rightarrow x=0`,
      caption: "Один корень",
      variables: String.raw`\(a\) — параметр.`,
      conditions: "Прямая касается графика в вершине.",
      example: String.raw`\(|x|=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|=a,\quad a<0`,
      caption: "Нет корней",
      variables: String.raw`\(a\) — параметр.`,
      conditions: "Прямая ниже оси Ox.",
      example: String.raw`\(|x|=-1\).`,
    },
    { t: "h", text: "Прямая и парабола" },
    {
      t: "formula",
      latex: String.raw`y=kx+b`,
      caption: "Прямая с параметрами",
      variables: String.raw`\(k\) — угловой коэффициент, \(b\) — сдвиг.`,
      conditions: "Семейство прямых.",
      example: String.raw`\(y=2x+b\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2-kx-b=0`,
      caption: "Уравнение для абсцисс пересечения",
      variables: String.raw`\(y=x^2\) и \(y=kx+b\).`,
      conditions: "Приравнивание функций.",
      example: String.raw`\(y=x^2\) и \(y=2x+b\).`,
    },
    {
      t: "formula",
      latex: String.raw`b=-\frac{k^2}{4}`,
      caption: "Касание",
      variables: String.raw`\(k\) — угловой коэффициент.`,
      conditions: "Дискриминант равен нулю.",
      example: String.raw`\(y=x^2\) и \(y=2x-1\) касаются.`,
    },
    {
      t: "theorem",
      title: "Графический метод",
      statement: "Число решений уравнения f(x) = g(x) равно числу общих точек графиков y = f(x) и y = g(x).",
      conditions: "Графики построены точно.",
      proof: [
        { t: "p", text: "Точка пересечения имеет одинаковую абсциссу и ординату." },
        { t: "p", text: "Значит, её абсцисса удовлетворяет уравнению." },
      ],
    },
    {
      t: "theorem",
      title: "Уравнение x² = a",
      statement: "При a > 0 — два корня, при a = 0 — один, при a < 0 — нет действительных корней.",
      conditions: String.raw`\(a\) — параметр.`,
      proof: [
        { t: "p", text: "Прямая y = a пересекает параболу y = x² в двух точках, касается её или не пересекает." },
      ],
    },
    {
      t: "theorem",
      title: "Прямая и парабола",
      statement: String.raw`Прямая \(y=kx+b\) и парабола \(y=x^2\) имеют две, одну или ни одной общей точки в зависимости от знака дискриминанта уравнения \(x^2-kx-b=0\).`,
      conditions: "Парабола y = x².",
      proof: [
        { t: "p", text: "Приравнивание функций даёт квадратное уравнение." },
        { t: "p", text: "Число его корней равно числу точек пересечения." },
      ],
    },
    {
      t: "graph",
      title: "Пересечение параболы и прямой",
      options: {
        data: [
          { fn: "x^2" },
          { fn: "1" },
        ],
        xDomain: [-3, 3],
        yDomain: [-2, 5],
      },
    },
    {
      t: "p",
      text: "Графический метод удобен для определения числа решений и исследования расположения графиков в зависимости от параметра. Важно точно строить графики и учитывать масштаб.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Корни уравнения — это абсциссы точек пересечения графиков.",
    blocks: [
      {
        t: "p",
        text: "Парабола y = x² и прямая y = 4 пересекаются в двух точках, поэтому x² = 4 имеет два корня.",
      },
      {
        t: "p",
        text: "Если прямая не пересекает параболу, у уравнения нет корней.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Сколько корней у уравнения x² = 4?",
      steps: [
        {
          text: "Парабола и прямая y = 4 пересекаются в двух точках.",
          why: "Графический метод.",
        },
        {
          text: "x = 2 и x = −2.",
          why: "Два корня.",
        },
      ],
      answer: "2",
    },
    {
      title: "Средний пример",
      statement: "Сколько корней у уравнения x² = 0?",
      steps: [
        {
          text: "Прямая y = 0 касается параболы в вершине.",
          why: "Одна общая точка.",
        },
        {
          text: "x = 0.",
          why: "Один корень.",
        },
      ],
      answer: "1",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Сколько корней у уравнения x² = −1?",
      steps: [
        {
          text: "Прямая y = −1 не пересекает параболу.",
          why: "Графический метод.",
        },
        {
          text: "Корней нет.",
          why: "Нет общих точек.",
        },
      ],
      answer: "0",
    },
  ],

  problems: [
    {
      id: "parg-1",
      statement: "Сколько корней у уравнения x² = 4?",
      hints: [
        "Парабола и прямая y = 4.",
        "Две точки пересечения.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "p", text: "Два корня." },
      ],
    },
    {
      id: "parg-2",
      statement: "Сколько корней у уравнения x² = 0?",
      hints: [
        "Прямая касается параболы.",
        "Один корень.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "p", text: "Один корень." },
      ],
    },
    {
      id: "parg-3",
      statement: "Сколько корней у уравнения x² = −1?",
      hints: [
        "Прямая ниже оси Ox.",
        "Корней нет.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "p", text: "Корней нет." },
      ],
    },
    {
      id: "parg-4",
      statement: "При каком a уравнение x² = a не имеет корней?",
      hints: [
        "Прямая не пересекает параболу.",
        "a < 0.",
      ],
      answer: "a < 0",
      check: ["a<0", "a < 0"],
      solution: [
        { t: "formula", latex: String.raw`a<0.` },
      ],
    },
    {
      id: "parg-5",
      statement: "Сколько корней у уравнения |x| = 3?",
      hints: [
        "График модуля и прямая y = 3.",
        "Две точки.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "p", text: "Два корня." },
      ],
    },
    {
      id: "parg-6",
      statement: "Сколько корней у уравнения |x| = 0?",
      hints: [
        "Прямая касается графика в вершине.",
        "Один корень.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "p", text: "Один корень." },
      ],
    },
    {
      id: "parg-7",
      statement: "При каком a уравнение x² = a имеет два корня?",
      hints: [
        "Прямая выше оси Ox.",
        "a > 0.",
      ],
      answer: "a > 0",
      check: ["a>0", "a > 0"],
      solution: [
        { t: "formula", latex: String.raw`a>0.` },
      ],
    },
    {
      id: "parg-8",
      statement: "При каком a уравнение x² − 2x + a = 0 имеет один корень?",
      hints: [
        "Парабола касается оси Ox.",
        "D = 4 − 4a = 0.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`a=1.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что число корней равно числу точек пересечения без учёта касания.",
    "Неверно строят графики функций.",
    "Забывают, что при a < 0 уравнение x² = a не имеет действительных корней.",
    "Путают график y = x² и y = |x|.",
    "Не учитывают область определения функций.",
    "Ошибаются в масштабе и делают неверный вывод о числе пересечений.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Уравнение", "Число корней"],
    rows: [
      ["x² = a, a > 0", "2"],
      ["x² = a, a = 0", "1"],
      ["x² = a, a < 0", "0"],
      ["|x| = a, a > 0", "2"],
      ["|x| = a, a = 0", "1"],
      ["|x| = a, a < 0", "0"],
      ["Прямая y = kx + b и парабола", "По знаку D"],
      ["Касание", String.raw`\(b=-k^2/4\)`],
    ],
  },

  cards: [
    {
      id: "parg-card-1",
      front: String.raw`Корни у \(x^2=a\) при \(a>0\)?`,
      back: "Два корня.",
    },
    {
      id: "parg-card-2",
      front: String.raw`Корни у \(x^2=a\) при \(a<0\)?`,
      back: "Нет корней.",
    },
    {
      id: "parg-card-3",
      front: "Что означает графический метод?",
      back: "Число решений уравнения равно числу точек пересечения графиков.",
    },
  ],

  related: ["math-param-linear-quad", "math-func-transforms", "math-param-analytical"],
};
