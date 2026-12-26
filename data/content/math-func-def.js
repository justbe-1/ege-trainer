/* ============================================================
   Тема «Понятие функции, область определения и множество значений».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-def",

  theory: [
    { t: "h", text: "Понятие функции" },
    {
      t: "definition",
      term: "Функция",
      text: "Правило, которое каждому допустимому значению аргумента x ставит в соответствие ровно одно значение y = f(x).",
    },
    {
      t: "definition",
      term: "Аргумент и значение функции",
      text: "x — независимая переменная (аргумент), y = f(x) — зависимая переменная (значение функции).",
    },
    {
      t: "definition",
      term: "Область определения",
      text: "Множество всех значений x, при которых функция определена; обозначается D(f).",
    },
    {
      t: "definition",
      term: "Множество значений",
      text: "Множество всех значений y, которые функция принимает; обозначается E(f).",
    },
    {
      t: "formula",
      latex: String.raw`y=f(x),\quad x\in D(f)`,
      caption: "Запись функции",
      variables: String.raw`\(D(f)\) — область определения.`,
      conditions: "Для каждого x из D(f) значение f(x) единственно.",
      example: String.raw`\(y=2x+1\), \(D(f)=\mathbb{R}\).`,
    },
    {
      t: "formula",
      latex: String.raw`E(f)=\{y:\ y=f(x),\ x\in D(f)\}`,
      caption: "Множество значений",
      variables: String.raw`\(E(f)\) — множество значений.`,
      conditions: "Множество всех результатов функции.",
      example: String.raw`Для \(y=x^2\): \(E(f)=[0;+\infty)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt{f(x)}\quad (f(x)\ge0)`,
      caption: "Область определения корня",
      variables: String.raw`\(f(x)\) — выражение.`,
      conditions: "Подкоренное выражение неотрицательно.",
      example: String.raw`\(y=\sqrt{x-4}\): \(x\ge4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{1}{f(x)}\quad (f(x)\ne0)`,
      caption: "Область определения дроби",
      variables: String.raw`\(f(x)\) — выражение.`,
      conditions: "Знаменатель не равен нулю.",
      example: String.raw`\(y=\frac{1}{x-3}\): \(x\ne3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a f(x)\quad (f(x)>0)`,
      caption: "Область определения логарифма",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(f(x)>0\).`,
      example: String.raw`\(y=\log_2(x+1)\): \(x>-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arcsin f(x),\ \arccos f(x)\quad (|f(x)|\le1)`,
      caption: "Область определения обратных тригонометрических функций",
      variables: String.raw`\(f(x)\) — выражение.`,
      conditions: String.raw`\(|f(x)|\le1\).`,
      example: String.raw`\(y=\arcsin\frac{x}{2}\): \(-2\le x\le2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan f(x)\ (\cos f(x)\ne0),\qquad \cot f(x)\ (\sin f(x)\ne0)`,
      caption: "Область определения тангенса и котангенса",
      variables: String.raw`\(f(x)\) — выражение.`,
      conditions: String.raw`\(\cos f(x)\ne0\) для тангенса, \(\sin f(x)\ne0\) для котангенса.`,
      example: String.raw`\(y=\tan x\): \(x\ne\frac\pi2+\pi k\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=P(x)\Rightarrow D(f)=\mathbb{R}`,
      caption: "Многочлен определён при всех x",
      variables: String.raw`\(P(x)\) — многочлен.`,
      conditions: "Область определения многочлена — все действительные числа.",
      example: String.raw`\(y=x^3-2x+1\), \(D(f)=\mathbb{R}\).`,
    },
    {
      t: "formula",
      latex: String.raw`G_f=\{(x;y):\ y=f(x),\ x\in D(f)\}`,
      caption: "График функции",
      variables: String.raw`\(G_f\) — график.`,
      conditions: "Множество точек координатной плоскости.",
      example: String.raw`График \(y=x^2\) — парабола.`,
    },
    {
      t: "formula",
      latex: String.raw`y=\sqrt{x}:\ D=[0;+\infty),\ E=[0;+\infty)`,
      caption: "Область определения и значения корня",
      variables: String.raw`\(x\ge0\).`,
      conditions: "Корень неотрицателен.",
      example: String.raw`\(\sqrt9=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=a^x:\ D=\mathbb{R},\ E=(0;+\infty),\quad a>0,\ a\ne1`,
      caption: "Показательная функция",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Показательная функция принимает только положительные значения.",
      example: String.raw`\(2^x>0\) при любом x.`,
    },
    {
      t: "formula",
      latex: String.raw`y=\sin x,\ \cos x:\ E=[-1;1]`,
      caption: "Множество значений синуса и косинуса",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Синус и косинус принимают значения от −1 до 1.",
      example: String.raw`\(\sin\frac\pi2=1\).`,
    },
    {
      t: "theorem",
      title: "Единственность значения функции",
      statement: "Для каждого x из области определения функция принимает ровно одно значение.",
      conditions: "f — функция.",
      proof: [
        { t: "p", text: "Это следует из определения функции: одному x соответствует одно y." },
        { t: "p", text: "Если бы одному x соответствовали два разных значения, это не было бы функцией." },
      ],
    },
    {
      t: "theorem",
      title: "Вертикальная прямая",
      statement: "Прямая x = a пересекает график функции не более чем в одной точке.",
      conditions: String.raw`\(a\) — число.`,
      proof: [
        { t: "p", text: "Если a входит в D(f), то значение f(a) единственно, значит на прямой x = a есть ровно одна точка графика." },
        { t: "p", text: "Если a не входит в D(f), точек пересечения нет." },
      ],
    },
    {
      t: "svg",
      title: "Функция как соответствие",
      caption: "Каждому значению x из множества X соответствует ровно одно значение y из множества Y.",
      svg: String.raw`<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема соответствия между множествами X и Y">
  <ellipse cx="140" cy="130" rx="70" ry="95" fill="none" stroke="currentColor" stroke-width="2"/>
  <ellipse cx="380" cy="130" rx="70" ry="95" fill="none" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="140" y="28">X</text>
    <text x="380" y="28">Y</text>
    <text x="140" y="90">1</text>
    <text x="140" y="140">2</text>
    <text x="140" y="190">3</text>
    <text x="380" y="90">2</text>
    <text x="380" y="140">4</text>
    <text x="380" y="190">6</text>
  </g>
  <g stroke="currentColor" stroke-width="2">
    <line x1="180" y1="85" x2="335" y2="85"/>
    <line x1="180" y1="135" x2="335" y2="135"/>
    <line x1="180" y1="185" x2="335" y2="185"/>
  </g>
  <g fill="currentColor">
    <polygon points="350,85 335,79 335,91"/>
    <polygon points="350,135 335,129 335,141"/>
    <polygon points="350,185 335,179 335,191"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Функции задают формулой, таблицей, графиком или словесно. Область определения находят по ограничениям выражений, а множество значений — по графику или свойствам функции.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Функция — это правило, которое каждому x даёт ровно одно y.",
    blocks: [
      {
        t: "p",
        text: "Область определения — все x, которые можно подставить. Например, под корнем не должно быть отрицательного числа, а в знаменателе — нуля.",
      },
      {
        t: "p",
        text: "Множество значений — все y, которые может принять функция. Для y = x² это все неотрицательные числа.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите область определения функции \(y=\frac{1}{x-3}\).`,
      steps: [
        {
          text: String.raw`Знаменатель не равен нулю: \(x-3\ne0\).`,
          why: "Деление на нуль не определено.",
        },
        {
          text: String.raw`\(x\ne3\).`,
          why: "Исключили значение 3.",
        },
      ],
      answer: String.raw`\(D(f)=(-\infty;3)\cup(3;+\infty)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите область определения функции \(y=\sqrt{5-x}\).`,
      steps: [
        {
          text: String.raw`Подкоренное выражение неотрицательно: \(5-x\ge0\).`,
          why: "Корень чётной степени определён при неотрицательном аргументе.",
        },
        {
          text: String.raw`\(x\le5\).`,
          why: "Перенесли x.",
        },
      ],
      answer: String.raw`\(D(f)=(-\infty;5]\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите область определения функции \(y=\log_2(x^2-4)\).`,
      steps: [
        {
          text: String.raw`\(x^2-4>0\).`,
          why: "Аргумент логарифма положителен.",
        },
        {
          text: String.raw`\((x-2)(x+2)>0\).`,
          why: "Разложили на множители.",
        },
        {
          text: String.raw`\(x<-2\) или \(x>2\).`,
          why: "Решили квадратное неравенство.",
        },
      ],
      answer: String.raw`\(D(f)=(-\infty;-2)\cup(2;+\infty)\)`,
    },
  ],

  problems: [
    {
      id: "fnd-1",
      statement: String.raw`Найдите область определения функции \(y=\frac{1}{x+2}\).`,
      hints: [
        "Знаменатель не равен нулю.",
        String.raw`\(x+2\ne0\).`,
      ],
      answer: String.raw`\(x\ne-2\)`,
      check: ["x!=-2", "x≠−2", "x≠-2", "x ≠ -2"],
      solution: [
        { t: "formula", latex: String.raw`x+2\ne0\Rightarrow x\ne-2.` },
      ],
    },
    {
      id: "fnd-2",
      statement: String.raw`Найдите область определения функции \(y=\sqrt{x-4}\).`,
      hints: [
        "Подкоренное выражение неотрицательно.",
        String.raw`\(x-4\ge0\).`,
      ],
      answer: String.raw`\(x\ge4\)`,
      check: ["x>=4", "x≥4"],
      solution: [
        { t: "formula", latex: String.raw`x-4\ge0\Rightarrow x\ge4.` },
      ],
    },
    {
      id: "fnd-3",
      statement: String.raw`Найдите область определения функции \(y=\log_3(x+1)\).`,
      hints: [
        "Аргумент логарифма положителен.",
        String.raw`\(x+1>0\).`,
      ],
      answer: String.raw`\(x>-1\)`,
      check: ["x>-1", "x>−1"],
      solution: [
        { t: "formula", latex: String.raw`x+1>0\Rightarrow x>-1.` },
      ],
    },
    {
      id: "fnd-4",
      statement: String.raw`Найдите область определения функции \(y=\sqrt{9-x^2}\).`,
      hints: [
        String.raw`\(9-x^2\ge0\).`,
        String.raw`\(-3\le x\le3\).`,
      ],
      answer: String.raw`\([-3;3]\)`,
      check: ["-3<=x<=3", "[-3;3]"],
      solution: [
        { t: "formula", latex: String.raw`9-x^2\ge0\Rightarrow -3\le x\le3.` },
      ],
    },
    {
      id: "fnd-5",
      statement: String.raw`Найдите область определения функции \(y=\frac{1}{x^2-4}\).`,
      hints: [
        String.raw`\(x^2-4\ne0\).`,
        String.raw`\(x\ne\pm2\).`,
      ],
      answer: String.raw`\(x\ne\pm2\)`,
      check: ["x!=±2", "x≠±2", "x≠2, x≠-2", "x≠2 и x≠−2"],
      solution: [
        { t: "formula", latex: String.raw`x^2-4\ne0\Rightarrow x\ne\pm2.` },
      ],
    },
    {
      id: "fnd-6",
      statement: String.raw`Найдите область определения функции \(y=\arcsin\frac{x}{2}\).`,
      hints: [
        String.raw`\(|\frac{x}{2}|\le1\).`,
        String.raw`\(-2\le x\le2\).`,
      ],
      answer: String.raw`\([-2;2]\)`,
      check: ["-2<=x<=2", "[-2;2]"],
      solution: [
        { t: "formula", latex: String.raw`\left|\frac{x}{2}\right|\le1\Rightarrow -2\le x\le2.` },
      ],
    },
    {
      id: "fnd-7",
      statement: String.raw`Найдите множество значений функции \(y=x^2+1\).`,
      hints: [
        String.raw`\(x^2\ge0\).`,
        String.raw`\(x^2+1\ge1\).`,
      ],
      answer: String.raw`\([1;+\infty)\)`,
      check: ["[1;inf)", "y>=1", "y≥1", "[1;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`x^2\ge0\Rightarrow x^2+1\ge1.` },
      ],
    },
    {
      id: "fnd-8",
      statement: String.raw`Найдите область определения функции \(y=\log_2(x^2-4)\).`,
      hints: [
        String.raw`\(x^2-4>0\).`,
        String.raw`\((x-2)(x+2)>0\).`,
      ],
      answer: String.raw`\((-\infty;-2)\cup(2;+\infty)\)`,
      check: ["x<-2 or x>2", "x<−2 или x>2", "(-inf,-2) U (2,inf)", "(−∞;−2)∪(2;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`(x-2)(x+2)>0\Rightarrow x<-2\ \vee\ x>2.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают область определения и множество значений.",
    "Забывают, что под знаком корня чётной степени должно быть неотрицательное число.",
    "Не исключают нули знаменателя.",
    "Не учитывают ОДЗ логарифма: аргумент должен быть положителен.",
    "Считают графиком любую кривую, не проверяя условие единственности y для каждого x.",
    "Не учитывают ограничения для arcsin и arccos: аргумент должен лежать в [−1; 1].",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Функция", String.raw`\(y=f(x)\), \(x\in D(f)\)`],
      ["Множество значений", String.raw`\(E(f)=\{y: y=f(x)\}\)`],
      ["Корень", String.raw`\(\sqrt{f(x)}\): \(f(x)\ge0\)`],
      ["Дробь", String.raw`\(\frac1{f(x)}\): \(f(x)\ne0\)`],
      ["Логарифм", String.raw`\(\log_a f(x)\): \(f(x)>0\)`],
      ["Арксинус и арккосинус", String.raw`\(|f(x)|\le1\)`],
      ["Многочлен", String.raw`\(D(f)=\mathbb{R}\)`],
      ["График", String.raw`\(G_f=\{(x;y): y=f(x)\}\)`],
    ],
  },

  cards: [
    {
      id: "fnd-card-1",
      front: "Что такое область определения функции?",
      back: "Множество всех x, при которых функция определена.",
    },
    {
      id: "fnd-card-2",
      front: "Что такое множество значений функции?",
      back: "Множество всех y, которые принимает функция.",
    },
    {
      id: "fnd-card-3",
      front: "Какое условие для корня чётной степени?",
      back: "Подкоренное выражение неотрицательно.",
    },
  ],

  related: ["math-func-linear-quad", "math-func-power-exp-log", "math-func-properties"],
};
