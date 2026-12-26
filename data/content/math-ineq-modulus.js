/* ============================================================
   Тема «Неравенства с модулем».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-modulus",

  theory: [
    { t: "h", text: "Неравенства с модулем" },
    {
      t: "definition",
      term: "Неравенство с модулем",
      text: "Неравенство, содержащее выражение под знаком модуля.",
    },
    {
      t: "p",
      text: "Модуль — расстояние на числовой прямой. Неравенства с модулем удобно решать через геометрический смысл, раскрытие модуля или метод промежутков.",
    },
    { t: "h", text: "Простейшие неравенства" },
    {
      t: "formula",
      latex: String.raw`|x|<a\Leftrightarrow -a<x<a,\quad a>0`,
      caption: "Неравенство |x| < a",
      variables: String.raw`\(a>0\).`,
      conditions: String.raw`При \(a\le0\) решений нет.`,
      example: String.raw`\(|x|<3\Leftrightarrow -3<x<3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|\le a\Leftrightarrow -a\le x\le a,\quad a\ge0`,
      caption: "Неравенство |x| ≤ a",
      variables: String.raw`\(a\ge0\).`,
      conditions: String.raw`При \(a<0\) решений нет.`,
      example: String.raw`\(|x|\le3\Leftrightarrow -3\le x\le3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|>a\Leftrightarrow x<-a\ \vee\ x>a,\quad a>0`,
      caption: "Неравенство |x| > a",
      variables: String.raw`\(a>0\).`,
      conditions: String.raw`При \(a\le0\) решением является любое число, кроме \(x=0\) при \(a=0\).`,
      example: String.raw`\(|x|>3\Leftrightarrow x<-3\ \vee\ x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|\ge a\Leftrightarrow x\le-a\ \vee\ x\ge a,\quad a\ge0`,
      caption: "Неравенство |x| ≥ a",
      variables: String.raw`\(a\ge0\).`,
      conditions: String.raw`При \(a\le0\) решением является любое число.`,
      example: String.raw`\(|x|\ge3\Leftrightarrow x\le-3\ \vee\ x\ge3\).`,
    },
    { t: "h", text: "Неравенства вида |f(x)| < g(x)" },
    {
      t: "formula",
      latex: String.raw`|f(x)|<g(x)\Leftrightarrow -g(x)<f(x)<g(x),\quad g(x)>0`,
      caption: "Модуль меньше выражения",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: String.raw`\(g(x)>0\).`,
      example: String.raw`\(|x-1|<3\Leftrightarrow -3<x-1<3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f(x)|\le g(x)\Leftrightarrow -g(x)\le f(x)\le g(x),\quad g(x)\ge0`,
      caption: "Нестрогое неравенство |f| ≤ g",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: String.raw`\(g(x)\ge0\).`,
      example: String.raw`\(|x-1|\le2\Leftrightarrow -2\le x-1\le2\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f(x)|>g(x)\Leftrightarrow f(x)>g(x)\ \vee\ f(x)<-g(x)`,
      caption: "Модуль больше выражения",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: "Если g может быть отрицательным, формула всё равно даёт объединение условий; проверка по смыслу обязательна.",
      example: String.raw`\(|2x-1|>5\Leftrightarrow 2x-1>5\ \vee\ 2x-1<-5\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f(x)|\ge g(x)\Leftrightarrow f(x)\ge g(x)\ \vee\ f(x)\le-g(x)`,
      caption: "Нестрогое неравенство |f| ≥ g",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: "Проверять ОДЗ и знак правой части при необходимости.",
      example: String.raw`\(|x+2|\ge3\Leftrightarrow x+2\ge3\ \vee\ x+2\le-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f|<|g|\Leftrightarrow f^2<g^2`,
      caption: "Сравнение модулей",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: "Квадраты модулей равны квадратам выражений.",
      example: String.raw`\(|x|<|x-2|\Leftrightarrow x^2<(x-2)^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f|>|g|\Leftrightarrow f^2>g^2`,
      caption: "Обратное сравнение модулей",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: "Можно перейти к разности квадратов.",
      example: String.raw`\(|x|>|x-2|\Leftrightarrow x^2>(x-2)^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x-a|<r\Leftrightarrow a-r<x<a+r,\quad r>0`,
      caption: "Геометрический смысл",
      variables: String.raw`\(a,r\) — числа.`,
      conditions: String.raw`\(r>0\).`,
      example: String.raw`\(|x-1|<2\Leftrightarrow -1<x<3\).`,
    },
    {
      t: "theorem",
      title: "Решение неравенства |x| < a",
      statement: String.raw`При \(a>0\): \(|x|<a\Leftrightarrow -a<x<a\). При \(a\le0\) решений нет.`,
      conditions: String.raw`\(a\) — действительное число.`,
      proof: [
        { t: "p", text: String.raw`\(|x|<a\) означает, что расстояние от x до 0 меньше a.` },
        { t: "p", text: String.raw`При \(a>0\) это точки между \(-a\) и \(a\); при \(a\le0\) такого расстояния не существует.` },
      ],
    },
    {
      t: "theorem",
      title: "Решение неравенства |f| < g",
      statement: String.raw`\(|f|<g\Leftrightarrow -g<f<g\) при условии \(g>0\).`,
      conditions: String.raw`\(g>0\).`,
      proof: [
        { t: "p", text: "Модуль меньше g означает, что f находится между −g и g." },
        { t: "p", text: "При g ≤ 0 неравенство невозможно, так как модуль неотрицателен." },
      ],
    },
    {
      t: "theorem",
      title: "Метод промежутков",
      statement: "Если в неравенстве несколько модулей, нули выражений под модулями разбивают числовую прямую на промежутки; на каждом промежутке модули раскрывают по знаку и решают полученное неравенство.",
      conditions: "Корни проверяют на принадлежность соответствующему промежутку.",
      proof: [
        { t: "p", text: "На промежутке знак каждого выражения под модулем постоянен." },
        { t: "p", text: "Поэтому модуль раскрывается однозначно, а решение на промежутке можно объединить с остальными." },
      ],
    },
    {
      t: "graph",
      title: String.raw`График \(y=|x|\) и прямая \(y=3\)`,
      options: {
        data: [
          { fn: "abs(x)" },
          { fn: "3" },
          { points: [[-3, 3], [3, 3]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-5, 5],
        yDomain: [-1, 5],
      },
    },
    {
      t: "p",
      text: "Неравенства с модулем применяются в задачах на отклонение от нормы, расстояние и ограничения. Геометрический смысл помогает быстро записать ответ, а метод промежутков — надёжно решить сложные случаи.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Модуль — расстояние, поэтому неравенства с ним удобно читать как условия на расстояние.",
    blocks: [
      {
        t: "p",
        text: "|x| < 3 означает, что расстояние от x до нуля меньше 3, то есть −3 < x < 3. |x| > 3 — расстояние больше 3, то есть x < −3 или x > 3.",
      },
      {
        t: "p",
        text: "Если модуль сравнивается с выражением, например |x − 1| < 3, то выражение под модулем должно лежать между −3 и 3.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите неравенство \(|x-1|<3\).`,
      steps: [
        {
          text: String.raw`\(-3<x-1<3\).`,
          why: "Модуль меньше 3.",
        },
        {
          text: String.raw`\(-2<x<4\).`,
          why: "Прибавили 1 ко всем частям.",
        },
      ],
      answer: String.raw`\((-2;4)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите неравенство \(|2x-1|\ge5\).`,
      steps: [
        {
          text: String.raw`\(2x-1\ge5\) или \(2x-1\le-5\).`,
          why: "Модуль не меньше 5.",
        },
        {
          text: String.raw`\(x\ge3\) или \(x\le-2\).`,
          why: "Решили два линейных неравенства.",
        },
      ],
      answer: String.raw`\((-\infty;-2]\cup[3;+\infty)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите неравенство \(|x-2|<x+1\).`,
      steps: [
        {
          text: String.raw`Правая часть должна быть положительной: \(x>-1\).`,
          why: "Модуль меньше выражения, значит выражение положительно.",
        },
        {
          text: String.raw`\(-(x+1)<x-2<x+1\).`,
          why: "Раскрыли двойное неравенство.",
        },
        {
          text: String.raw`Левое неравенство даёт \(2x>1\), то есть \(x>\frac12\).`,
          why: "Решили относительно x.",
        },
        {
          text: String.raw`С учётом \(x>-1\): \(x>\frac12\).`,
          why: "Пересечение условий.",
        },
      ],
      answer: String.raw`\(\left(\frac12;+\infty\right)\)`,
    },
  ],

  problems: [
    {
      id: "inm-1",
      statement: String.raw`Решите неравенство \(|x|<4\).`,
      hints: [
        String.raw`\(|x|<a\Leftrightarrow -a<x<a\).`,
        String.raw`\(-4<x<4\).`,
      ],
      answer: String.raw`\((-4;4)\)`,
      check: ["-4<x<4", "(-4;4)"],
      solution: [
        { t: "formula", latex: String.raw`|x|<4\Rightarrow -4<x<4.` },
      ],
    },
    {
      id: "inm-2",
      statement: String.raw`Решите неравенство \(|x-1|\le2\).`,
      hints: [
        String.raw`\(-2\le x-1\le2\).`,
        String.raw`\(-1\le x\le3\).`,
      ],
      answer: String.raw`\([-1;3]\)`,
      check: ["-1<=x<=3", "[-1;3]"],
      solution: [
        { t: "formula", latex: String.raw`|x-1|\le2\Rightarrow -1\le x\le3.` },
      ],
    },
    {
      id: "inm-3",
      statement: String.raw`Решите неравенство \(|x+2|>3\).`,
      hints: [
        String.raw`\(x+2>3\) или \(x+2<-3\).`,
        String.raw`\(x>1\) или \(x<-5\).`,
      ],
      answer: String.raw`\((-\infty;-5)\cup(1;+\infty)\)`,
      check: ["x<-5 or x>1", "x<-5 или x>1", "(-inf,-5) U (1,inf)", "(-∞;−5)∪(1;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`|x+2|>3\Rightarrow x<-5\ \vee\ x>1.` },
      ],
    },
    {
      id: "inm-4",
      statement: String.raw`Решите неравенство \(|2x-1|<5\).`,
      hints: [
        String.raw`\(-5<2x-1<5\).`,
        String.raw`\(-2<x<3\).`,
      ],
      answer: String.raw`\((-2;3)\)`,
      check: ["-2<x<3", "(-2;3)"],
      solution: [
        { t: "formula", latex: String.raw`-5<2x-1<5\Rightarrow -2<x<3.` },
      ],
    },
    {
      id: "inm-5",
      statement: String.raw`Решите неравенство \(|3x+1|\ge4\).`,
      hints: [
        String.raw`\(3x+1\ge4\) или \(3x+1\le-4\).`,
        String.raw`\(x\ge1\) или \(x\le-\frac53\).`,
      ],
      answer: String.raw`\((-\infty;-\frac53]\cup[1;+\infty)\)`,
      check: ["x<=-5/3 or x>=1", "x≤−5/3 или x≥1", "(-inf,-5/3] U [1,inf)", "(-∞;−5/3]∪[1;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`|3x+1|\ge4\Rightarrow x\le-\frac53\ \vee\ x\ge1.` },
      ],
    },
    {
      id: "inm-6",
      statement: String.raw`Решите неравенство \(|x-1|<x+2\).`,
      hints: [
        "Правая часть положительна при x > −2.",
        String.raw`\(-(x+2)<x-1<x+2\).`,
      ],
      answer: String.raw`\(\left(-\frac12;+\infty\right)\)`,
      check: ["x>-1/2", "x>−1/2", "(-1/2,inf)", "(−1/2;+∞)"],
      solution: [
        { t: "p", text: String.raw`\(x>-2\); из \(x-1>-(x+2)\): \(2x>-1\), \(x>-\frac12\). Итог: \(x>-\frac12\).` },
      ],
    },
    {
      id: "inm-7",
      statement: String.raw`Решите неравенство \(|x-3|+|x+1|\le4\).`,
      hints: [
        "Нули подмодульных выражений: 3 и −1.",
        "На отрезке [−1;3] сумма расстояний равна 4.",
      ],
      answer: String.raw`\([-1;3]\)`,
      check: ["-1<=x<=3", "[-1;3]"],
      solution: [
        { t: "p", text: "На отрезке [−1;3] сумма расстояний до точек −1 и 3 равна 4; вне отрезка она больше 4." },
      ],
    },
    {
      id: "inm-8",
      statement: String.raw`Решите неравенство \(|x^2-4|\le3\).`,
      hints: [
        String.raw`\(-3\le x^2-4\le3\).`,
        String.raw`\(1\le x^2\le7\).`,
      ],
      answer: String.raw`\([-\sqrt7;-1]\cup[1;\sqrt7]\)`,
      check: ["-sqrt(7)<=x<=-1 or 1<=x<=sqrt(7)", "[-√7;−1]∪[1;√7]", "[-sqrt7,-1] U [1,sqrt7]"],
      solution: [
        { t: "formula", latex: String.raw`1\le x^2\le7\Rightarrow x\in[-\sqrt7;-1]\cup[1;\sqrt7].` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают условие \(a>0\) в \(|x|<a\); при \(a\le0\) решений нет.`,
    String.raw`В \(|x|>a\) указывают только \(x>a\), забывая \(x<-a\).`,
    String.raw`В \(|f|<g\) не проверяют, что \(g>0\).`,
    "Раскрывают модуль без учёта знака выражения на промежутке.",
    "Не проверяют, что найденный корень принадлежит рассматриваемому промежутку.",
    "Неверно переходят к квадратам при сравнении модулей.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Меньше a", String.raw`\(|x|<a\Leftrightarrow -a<x<a\)`],
      ["Не больше a", String.raw`\(|x|\le a\Leftrightarrow -a\le x\le a\)`],
      ["Больше a", String.raw`\(|x|>a\Leftrightarrow x<-a\ \vee\ x>a\)`],
      ["Не меньше a", String.raw`\(|x|\ge a\Leftrightarrow x\le-a\ \vee\ x\ge a\)`],
      ["Модуль меньше выражения", String.raw`\(|f|<g\Leftrightarrow -g<f<g,\ g>0\)`],
      ["Модуль больше выражения", String.raw`\(|f|>g\Leftrightarrow f>g\ \vee\ f<-g\)`],
      ["Сравнение модулей", String.raw`\(|f|<|g|\Leftrightarrow f^2<g^2\)`],
      ["Геометрический смысл", String.raw`\(|x-a|\) — расстояние от x до a`],
    ],
  },

  cards: [
    {
      id: "inm-card-1",
      front: String.raw`Как решить \(|x|<a\) при \(a>0\)?`,
      back: String.raw`\(-a<x<a\).`,
    },
    {
      id: "inm-card-2",
      front: String.raw`Как решить \(|f|<g\)?`,
      back: String.raw`\(-g<f<g\) при \(g>0\).`,
    },
    {
      id: "inm-card-3",
      front: "Как решать неравенство с несколькими модулями?",
      back: "Методом промежутков: разбить прямую нулями подмодульных выражений.",
    },
  ],

  related: ["math-eq-modulus", "math-ineq-linear-quad", "math-ineq-intervals"],
};
