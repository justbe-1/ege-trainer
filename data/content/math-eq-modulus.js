/* ============================================================
   Тема «Уравнения с модулем».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-modulus",

  theory: [
    { t: "h", text: "Модуль числа" },
    {
      t: "definition",
      term: "Модуль числа",
      text: "Расстояние от точки числовой прямой до начала отсчёта; для неотрицательного числа равен самому числу, для отрицательного — противоположному.",
    },
    {
      t: "formula",
      latex: String.raw`|x|=\begin{cases}x,&x\ge0,\\ -x,&x<0.\end{cases}`,
      caption: "Определение модуля",
      variables: String.raw`\(x\) — число или выражение.`,
      conditions: "Раскрытие зависит от знака выражения под модулем.",
      example: String.raw`\(|5|=5\), \(|-5|=5\).`,
    },
    {
      t: "definition",
      term: "Геометрический смысл",
      text: String.raw`\(|x-a|\) — расстояние между точками \(x\) и \(a\) на числовой прямой.`,
    },
    { t: "h", text: "Свойства модуля" },
    {
      t: "formula",
      latex: String.raw`|x|\ge0`,
      caption: "Неотрицательность",
      variables: String.raw`\(x\) — число.`,
      conditions: "Модуль не может быть отрицательным.",
      example: String.raw`\(|0|=0\), \(|-7|=7\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|=|-x|`,
      caption: "Симметрия",
      variables: String.raw`\(x\) — число.`,
      conditions: "Противоположные числа имеют одинаковый модуль.",
      example: String.raw`\(|3|=|-3|=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|xy|=|x|\cdot|y|`,
      caption: "Модуль произведения",
      variables: String.raw`\(x,y\) — числа.`,
      conditions: "Верно для любых x и y.",
      example: String.raw`\(|(-2)\cdot3|=6=|-2|\cdot|3|\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left|\frac{x}{y}\right|=\frac{|x|}{|y|},\quad y\ne0`,
      caption: "Модуль частного",
      variables: String.raw`\(x,y\) — числа.`,
      conditions: String.raw`\(y\ne0\).`,
      example: String.raw`\(\left|\frac{-6}{2}\right|=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f|^2=f^2`,
      caption: "Квадрат модуля",
      variables: String.raw`\(f\) — выражение.`,
      conditions: "Позволяет переходить к уравнению без модуля через квадраты.",
      example: String.raw`\(|-3|^2=9=(-3)^2\).`,
    },
    { t: "h", text: "Уравнение |f(x)| = a" },
    {
      t: "formula",
      latex: String.raw`|f|=a\Rightarrow\begin{cases}f=a\ \vee\ f=-a,&a>0,\\ f=0,&a=0,\\ \varnothing,&a<0.\end{cases}`,
      caption: "Уравнение с модулем",
      variables: String.raw`\(f\) — выражение, \(a\) — число.`,
      conditions: String.raw`При \(a<0\) корней нет; при \(a=0\) только \(f=0\).`,
      example: String.raw`\(|x-2|=3\Rightarrow x-2=3\ \vee\ x-2=-3\), \(x=5\) или \(x=-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x-a|=r\Leftrightarrow x=a\pm r,\quad r\ge0`,
      caption: "Расстояние от точки",
      variables: String.raw`\(a,r\) — числа.`,
      conditions: String.raw`\(r\ge0\).`,
      example: String.raw`\(|x-2|=3\Rightarrow x=2\pm3\), \(x=5\) или \(x=-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f|=g\Leftrightarrow (f=g\ \vee\ f=-g),\ g\ge0`,
      caption: "Модуль равен выражению",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: String.raw`\(g\ge0\); иначе решений нет.`,
      example: String.raw`\(|x-1|=2x+3\): требуется \(2x+3\ge0\).`,
    },
    { t: "h", text: "Уравнение |f(x)| = |g(x)|" },
    {
      t: "formula",
      latex: String.raw`|f|=|g|\Leftrightarrow f=g\ \vee\ f=-g`,
      caption: "Равенство модулей",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: "Модули равны, если равны сами выражения или противоположны.",
      example: String.raw`\(|x-1|=|2x+3|\Rightarrow x-1=2x+3\) или \(x-1=-2x-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f|=|g|\Leftrightarrow f^2=g^2`,
      caption: "Равенство модулей через квадраты",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: "Квадраты модулей равны квадратам выражений.",
      example: String.raw`\(|x|=|2-x|\Leftrightarrow x^2=(2-x)^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`f^2=g^2\Leftrightarrow (f-g)(f+g)=0`,
      caption: "Разность квадратов",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: "Помогает перейти к двум уравнениям.",
      example: String.raw`\(x^2=(2-x)^2\Rightarrow x=2-x\) или \(x=-(2-x)\).`,
    },
    {
      t: "theorem",
      title: "Решение уравнения |f| = a",
      statement: String.raw`При \(a>0\) уравнение \(|f|=a\) равносильно \(f=a\) или \(f=-a\); при \(a=0\) — \(f=0\); при \(a<0\) решений нет.`,
      conditions: String.raw`\(f\) — выражение, \(a\) — действительное число.`,
      proof: [
        { t: "p", text: "При a < 0 левая часть неотрицательна, а правая отрицательна — корней нет." },
        { t: "p", text: "При a = 0 модуль равен нулю только при f = 0." },
        { t: "p", text: "При a > 0 по определению модуля f равно a или −a." },
      ],
    },
    {
      t: "theorem",
      title: "Равенство модулей",
      statement: String.raw`Для любых выражений \(f,g\): \(|f|=|g|\Leftrightarrow f=g\) или \(f=-g\).`,
      conditions: String.raw`\(f,g\) — выражения.`,
      proof: [
        { t: "p", text: String.raw`\(|f|=|g|\Leftrightarrow f^2=g^2\Leftrightarrow (f-g)(f+g)=0\).` },
        { t: "p", text: String.raw`Произведение равно нулю, только если \(f=g\) или \(f=-g\).` },
      ],
    },
    { t: "h", text: "Раскрытие модуля по промежуткам" },
    {
      t: "olist",
      items: [
        "Находят нули выражений под модулями.",
        "Разбивают числовую прямую на промежутки.",
        "На каждом промежутке определяют знак выражения и раскрывают модуль.",
        "Решают уравнение на промежутке и проверяют, принадлежит ли корень этому промежутку.",
      ],
    },
    {
      t: "p",
      text: "Если в уравнении несколько модулей, интервальный метод особенно удобен: число промежутков определяется числом нулей подмодульных выражений.",
    },
    {
      t: "graph",
      title: String.raw`Графический способ: \(y=|x-2|\) и \(y=3\)`,
      options: {
        data: [
          { fn: "abs(x-2)" },
          { points: [[-1, 3], [5, 3]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-4, 7],
        yDomain: [-1, 5],
      },
    },
    {
      t: "p",
      text: "Уравнения с модулем применяются в задачах на расстояние, отклонение от нормы и кусочно-заданные зависимости. Графический способ помогает увидеть число корней и проверить аналитическое решение.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Модуль — это расстояние, поэтому он не бывает отрицательным.",
    blocks: [
      {
        t: "p",
        text: "Уравнение |x − 2| = 3 означает: расстояние от x до 2 равно 3. Значит, x = 5 или x = −1.",
      },
      {
        t: "p",
        text: "Если модуль равен отрицательному числу, решений нет. Если модули равны, выражения либо равны, либо противоположны.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(|x-2|=3\).`,
      steps: [
        {
          text: String.raw`\(x-2=3\) или \(x-2=-3\).`,
          why: "Модуль равен 3, если выражение равно 3 или −3.",
        },
        {
          text: String.raw`\(x=5\) или \(x=-1\).`,
          why: "Решили два простых уравнения.",
        },
      ],
      answer: String.raw`\(-1\); \(5\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(|2x-1|=x+2\).`,
      steps: [
        {
          text: String.raw`Правая часть должна быть неотрицательна: \(x\ge-2\).`,
          why: "Модуль не может равняться отрицательному числу.",
        },
        {
          text: String.raw`\(2x-1=x+2\) или \(2x-1=-(x+2)\).`,
          why: "Раскрыли модуль.",
        },
        {
          text: String.raw`В первом случае \(x=3\); во втором \(3x=-1\), \(x=-\frac13\).`,
          why: "Решили два линейных уравнения.",
        },
        {
          text: String.raw`Оба корня больше −2, значит подходят.`,
          why: "Проверили условие.",
        },
      ],
      answer: String.raw`\(-\frac13\); \(3\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(|x-2|=|2x+1|\).`,
      steps: [
        {
          text: String.raw`\(x-2=2x+1\) или \(x-2=-(2x+1)\).`,
          why: "Равенство модулей дает два уравнения.",
        },
        {
          text: String.raw`В первом случае \(x=-3\); во втором \(3x=1\), \(x=\frac13\).`,
          why: "Решили линейные уравнения.",
        },
        {
          text: String.raw`Оба корня подходят.`,
          why: "Проверка подстановкой.",
        },
      ],
      answer: String.raw`\(-3\); \(\frac13\)`,
    },
  ],

  problems: [
    {
      id: "eqm-1",
      statement: String.raw`Решите уравнение \(|x|=5\).`,
      hints: [
        "Модуль равен 5.",
        String.raw`\(x=5\) или \(x=-5\).`,
      ],
      answer: String.raw`\(\pm5\)`,
      check: ["±5", "+-5", "-5,5", "5, -5", "5; -5", "5 и -5"],
      solution: [
        { t: "formula", latex: String.raw`|x|=5\Rightarrow x=\pm5.` },
      ],
    },
    {
      id: "eqm-2",
      statement: String.raw`Решите уравнение \(|x-3|=2\).`,
      hints: [
        String.raw`\(x-3=2\) или \(x-3=-2\).`,
        String.raw`\(x=5\) или \(x=1\).`,
      ],
      answer: "1; 5",
      check: ["1,5", "1; 5", "1 и 5", "5, 1", "5; 1"],
      solution: [
        { t: "formula", latex: String.raw`x-3=2\Rightarrow x=5;\quad x-3=-2\Rightarrow x=1.` },
      ],
    },
    {
      id: "eqm-3",
      statement: String.raw`Решите уравнение \(|2x+1|=7\).`,
      hints: [
        String.raw`\(2x+1=7\) или \(2x+1=-7\).`,
        String.raw`\(x=3\) или \(x=-4\).`,
      ],
      answer: "−4; 3",
      check: ["-4,3", "-4; 3", "3; -4", "3 и -4", "-4 и 3"],
      solution: [
        { t: "formula", latex: String.raw`2x+1=7\Rightarrow x=3;\quad 2x+1=-7\Rightarrow x=-4.` },
      ],
    },
    {
      id: "eqm-4",
      statement: String.raw`Решите уравнение \(|x-1|=3x-1\).`,
      hints: [
        "Правая часть должна быть неотрицательна.",
        String.raw`\(x-1=3x-1\) или \(x-1=-(3x-1)\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`x-1=3x-1\Rightarrow x=0` },
        { t: "p", text: "При x = 0 правая часть равна −1, это посторонний корень." },
        { t: "formula", latex: String.raw`x-1=-(3x-1)\Rightarrow 4x=2\Rightarrow x=\frac12.` },
      ],
    },
    {
      id: "eqm-5",
      statement: String.raw`Решите уравнение \(|x-2|=|x+4|\).`,
      hints: [
        "Модули равны.",
        String.raw`\(x-2=x+4\) или \(x-2=-(x+4)\).`,
      ],
      answer: "−1",
      check: ["-1", "−1"],
      solution: [
        { t: "formula", latex: String.raw`x-2=x+4\Rightarrow -2=4` },
        { t: "formula", latex: String.raw`x-2=-(x+4)\Rightarrow 2x=-2\Rightarrow x=-1.` },
      ],
    },
    {
      id: "eqm-6",
      statement: String.raw`Решите уравнение \(|x+1|=|2x-3|\).`,
      hints: [
        String.raw`\(x+1=2x-3\) или \(x+1=-(2x-3)\).`,
        String.raw`\(x=4\) или \(x=\frac23\).`,
      ],
      answer: String.raw`\(\frac23\); \(4\)`,
      check: ["2/3, 4", "2/3; 4", "4; 2/3", "4 и 0,666", "2/3 и 4"],
      solution: [
        { t: "formula", latex: String.raw`x+1=2x-3\Rightarrow x=4;\quad x+1=-(2x-3)\Rightarrow x=\frac23.` },
      ],
    },
    {
      id: "eqm-7",
      statement: String.raw`Решите уравнение \(|x-1|+|x+2|=5\).`,
      hints: [
        "Раскройте модули по промежуткам.",
        String.raw`Нули подмодульных выражений: \(x=1\) и \(x=-2\).`,
      ],
      answer: "−3; 2",
      check: ["-3,2", "-3; 2", "2; -3", "2 и -3", "-3 и 2"],
      solution: [
        { t: "p", text: String.raw`При \(x\ge1\): \(2x+1=5\Rightarrow x=2\).` },
        { t: "p", text: String.raw`При \(x\le-2\): \(-2x-1=5\Rightarrow x=-3\).` },
        { t: "p", text: String.raw`На промежутке \([-2;1]\) сумма равна 3, решений нет.` },
      ],
    },
    {
      id: "eqm-8",
      statement: String.raw`Решите уравнение \(|x^2-1|=3\).`,
      hints: [
        String.raw`\(x^2-1=3\) или \(x^2-1=-3\).`,
        String.raw`\(x^2=4\) или \(x^2=-2\).`,
      ],
      answer: String.raw`\(\pm2\)`,
      check: ["±2", "+-2", "-2,2", "2, -2", "2; -2", "2 и -2"],
      solution: [
        { t: "formula", latex: String.raw`x^2-1=3\Rightarrow x^2=4\Rightarrow x=\pm2.` },
        { t: "p", text: "Уравнение x² − 1 = −3, то есть x² = −2, решений не имеет." },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Пишут только \(f=a\) в уравнении \(|f|=a\), забывая случай \(f=-a\).`,
    "Не проверяют, что правая часть неотрицательна в уравнении |f| = g.",
    String.raw`В уравнении \(|f|=|g|\) решают только \(f=g\), забывая \(f=-g\).`,
    "Раскрывают модуль на промежутке без учёта знака выражения.",
    "Не проверяют, принадлежит ли корень рассматриваемому промежутку.",
    "Считают, что |A + B| = |A| + |B| всегда; это неверно.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Определение", String.raw`\(|x|=x\) при \(x\ge0\), \(|x|=-x\) при \(x<0\)`],
      ["Уравнение", String.raw`\(|f|=a\): \(f=\pm a\) при \(a>0\)`],
      ["Нет корней", String.raw`\(|f|=a\) при \(a<0\) — решений нет`],
      ["Равенство модулей", String.raw`\(|f|=|g|\Leftrightarrow f=\pm g\)`],
      ["Через квадраты", String.raw`\(|f|=|g|\Leftrightarrow f^2=g^2\)`],
      ["Модуль равен выражению", String.raw`\(|f|=g\Leftrightarrow f=\pm g,\ g\ge0\)`],
      ["Геометрический смысл", String.raw`\(|x-a|\) — расстояние от x до a`],
    ],
  },

  cards: [
    {
      id: "eqm-card-1",
      front: "Как решить уравнение |f| = a при a > 0?",
      back: "f = a или f = −a.",
    },
    {
      id: "eqm-card-2",
      front: "Как решить уравнение |f| = |g|?",
      back: "f = g или f = −g.",
    },
    {
      id: "eqm-card-3",
      front: "Что означает |x − a|?",
      back: "Расстояние между x и a на числовой прямой.",
    },
  ],

  related: ["math-numbers-modulus", "math-eq-linear", "math-eq-quadratic"],
};
