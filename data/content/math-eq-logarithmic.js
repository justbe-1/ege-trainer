/* ============================================================
   Тема «Логарифмические уравнения».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-logarithmic",

  theory: [
    { t: "h", text: "Логарифмические уравнения" },
    {
      t: "definition",
      term: "Логарифмическое уравнение",
      text: "Уравнение, в котором неизвестное находится под знаком логарифма.",
    },
    {
      t: "p",
      text: "ОДЗ логарифма: аргумент положителен, основание положительно и не равно единице. При переходе от логарифма к степени нужно следить, чтобы аргумент оставался положительным.",
    },
    {
      t: "formula",
      latex: String.raw`\log_a f(x)=b\Leftrightarrow f(x)=a^b,\quad f(x)>0`,
      caption: "Переход к степени",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(f(x)>0\).`,
      example: String.raw`\(\log_2 x=3\Rightarrow x=2^3=8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a f(x)=\log_a g(x)\Leftrightarrow f(x)=g(x)>0`,
      caption: "Равенство логарифмов",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(f(x)>0\), \(g(x)>0\).`,
      example: String.raw`\(\log_2(x+1)=\log_2(2x-1)\Rightarrow x+1=2x-1\).`,
    },
    { t: "h", text: "Свойства логарифмов" },
    {
      t: "formula",
      latex: String.raw`a^{\log_a x}=x,\quad x>0`,
      caption: "Основное тождество",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\(2^{\log_2 5}=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a a^x=x`,
      caption: "Логарифм степени основания",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Верно для любого x.",
      example: String.raw`\(\log_2 2^3=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a 1=0`,
      caption: "Логарифм единицы",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Логарифм 1 по любому допустимому основанию равен нулю.",
      example: String.raw`\(\log_7 1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a a=1`,
      caption: "Логарифм основания",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Логарифм основания по этому основанию равен 1.",
      example: String.raw`\(\log_5 5=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a(xy)=\log_a x+\log_a y`,
      caption: "Логарифм произведения",
      variables: String.raw`\(x>0\), \(y>0\).`,
      conditions: String.raw`\(x>0\), \(y>0\).`,
      example: String.raw`\(\log_2(4\cdot8)=\log_2 4+\log_2 8=2+3=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\frac{x}{y}=\log_a x-\log_a y`,
      caption: "Логарифм частного",
      variables: String.raw`\(x>0\), \(y>0\).`,
      conditions: String.raw`\(x>0\), \(y>0\).`,
      example: String.raw`\(\log_2\frac{8}{2}=\log_2 8-\log_2 2=3-1=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x^p=p\log_a x`,
      caption: "Логарифм степени",
      variables: String.raw`\(x>0\), \(p\in\mathbb{R}\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\(\log_2 8=3\log_2 2=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b=\frac{\log_c b}{\log_c a}`,
      caption: "Переход к новому основанию",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(c>0\), \(c\ne1\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(c>0\), \(c\ne1\).`,
      example: String.raw`\(\log_2 8=\frac{\log_{10}8}{\log_{10}2}=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b=\frac{1}{\log_b a}`,
      caption: "Взаимно обратные логарифмы",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(b\ne1\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(b\ne1\).`,
      example: String.raw`\(\log_2 8=3\), \(\log_8 2=\frac13\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_{a^k} x=\frac1k\log_a x`,
      caption: "Логарифм по основанию-степени",
      variables: String.raw`\(a>0\), \(a\ne1\), \(k\ne0\), \(x>0\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(k\ne0\), \(x>0\).`,
      example: String.raw`\(\log_{2^2}8=\frac12\log_2 8=\frac32\).`,
    },
    {
      t: "theorem",
      title: "Переход от логарифма к степени",
      statement: String.raw`При \(a>0\), \(a\ne1\): \(\log_a f(x)=b\Leftrightarrow f(x)=a^b\), если \(f(x)>0\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(f(x)>0\).`,
      proof: [
        { t: "p", text: String.raw`По определению логарифма \(\log_a f=b\) означает \(a^b=f\).` },
        { t: "p", text: String.raw`Обратно, если \(f=a^b\) и \(f>0\), то \(\log_a f=\log_a a^b=b\).` },
      ],
    },
    {
      t: "theorem",
      title: "Равенство логарифмов с одинаковым основанием",
      statement: String.raw`При \(a>0\), \(a\ne1\): \(\log_a f(x)=\log_a g(x)\Leftrightarrow f(x)=g(x)>0\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      proof: [
        { t: "p", text: String.raw`Функция \(y=\log_a t\) строго монотонна на \(t>0\), поэтому равенство значений равносильно равенству аргументов.` },
        { t: "p", text: String.raw`Оба аргумента должны быть положительны.` },
      ],
    },
    { t: "h", text: "Методы решения" },
    {
      t: "olist",
      items: [
        "Найти ОДЗ: все аргументы логарифмов положительны, основания допустимы.",
        "Привести логарифмы к одному основанию.",
        "Если возможно, приравнять аргументы или перейти к степени.",
        String.raw`Ввести замену \(t=\log_a x\) для квадратных уравнений относительно логарифма.`,
        "Проверить корни по ОДЗ и отбросить посторонние.",
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Применение свойств логарифмов может менять область определения. Например, \(\log_a(xy)=\log_a x+\log_a y\) верно только при x > 0 и y > 0. Поэтому проверка по исходной ОДЗ обязательна.`,
    },
    {
      t: "graph",
      title: String.raw`График \(y=\log_2 x\) и прямая \(y=3\)`,
      options: {
        data: [
          { fn: "log(x)/log(2)" },
          { points: [[8, 3]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [0.1, 10],
        yDomain: [-3, 4],
      },
    },
    {
      t: "p",
      text: "Логарифмические уравнения применяются в задачах на сложные проценты, рост и распад, шкалу звука и pH. Ключ к решению — корректная ОДЗ и проверка.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Логарифмическое уравнение спрашивает: в какую степень возвести основание, чтобы получить аргумент?",
    blocks: [
      {
        t: "p",
        text: "Уравнение log₂ x = 3 означает 2³ = x, то есть x = 8. Аргумент логарифма должен быть положительным.",
      },
      {
        t: "p",
        text: "Если в уравнении несколько логарифмов, приводят их к одному основанию и приравнивают аргументы, не забывая про ОДЗ.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(\log_2 x=3\).`,
      steps: [
        {
          text: String.raw`Переходим к степени: \(x=2^3=8\).`,
          why: "Определение логарифма.",
        },
        {
          text: String.raw`\(x=8>0\) — корень подходит.`,
          why: "Проверка ОДЗ.",
        },
      ],
      answer: "8",
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(\log_2 x+\log_2(x-3)=2\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x>0\) и \(x>3\), то есть \(x>3\).`,
          why: "Аргументы логарифмов положительны.",
        },
        {
          text: String.raw`\(\log_2(x(x-3))=2\).`,
          why: "Применили свойство суммы логарифмов.",
        },
        {
          text: String.raw`\(x(x-3)=2^2=4\).`,
          why: "Перешли к степени.",
        },
        {
          text: String.raw`\(x^2-3x-4=0\Rightarrow x=4\) или \(x=-1\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`\(x=4\) подходит, \(x=-1\) не входит в ОДЗ.`,
          why: "Проверка.",
        },
      ],
      answer: "4",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(\log_2^2 x-3\log_2 x+2=0\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x>0\).`,
          why: "Аргумент логарифма положителен.",
        },
        {
          text: String.raw`Замена \(t=\log_2 x\): \(t^2-3t+2=0\).`,
          why: "Квадратное уравнение относительно логарифма.",
        },
        {
          text: String.raw`\(t=1\) или \(t=2\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`\(x=2^1=2\) или \(x=2^2=4\). Оба корня положительны.`,
          why: "Вернулись к x и проверили ОДЗ.",
        },
      ],
      answer: "2; 4",
    },
  ],

  problems: [
    {
      id: "eql-1",
      statement: String.raw`Решите уравнение \(\log_3 x=2\).`,
      hints: [
        "Перейдите к степени.",
        String.raw`\(x=3^2\).`,
      ],
      answer: "9",
      check: ["9"],
      solution: [
        { t: "formula", latex: String.raw`x=3^2=9.` },
      ],
    },
    {
      id: "eql-2",
      statement: String.raw`Решите уравнение \(\log_5 x=-1\).`,
      hints: [
        "Перейдите к степени.",
        String.raw`\(x=5^{-1}\).`,
      ],
      answer: String.raw`\(\frac15\)`,
      check: ["1/5", "0.2", "0,2"],
      solution: [
        { t: "formula", latex: String.raw`x=5^{-1}=\frac15.` },
      ],
    },
    {
      id: "eql-3",
      statement: String.raw`Решите уравнение \(\log_2(x-3)=3\).`,
      hints: [
        "ОДЗ: x > 3.",
        String.raw`\(x-3=2^3\).`,
      ],
      answer: "11",
      check: ["11"],
      solution: [
        { t: "formula", latex: String.raw`x-3=8\Rightarrow x=11.` },
      ],
    },
    {
      id: "eql-4",
      statement: String.raw`Решите уравнение \(\log_3(x+1)=2\).`,
      hints: [
        "ОДЗ: x > −1.",
        String.raw`\(x+1=3^2\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`x+1=9\Rightarrow x=8.` },
      ],
    },
    {
      id: "eql-5",
      statement: String.raw`Решите уравнение \(\log_2 x+\log_2(x-2)=3\).`,
      hints: [
        "ОДЗ: x > 2.",
        String.raw`\(\log_2(x(x-2))=3\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`x(x-2)=2^3=8\Rightarrow x^2-2x-8=0\Rightarrow x=4,\ x=-2.` },
        { t: "p", text: "x = −2 не входит в ОДЗ, поэтому x = 4." },
      ],
    },
    {
      id: "eql-6",
      statement: String.raw`Решите уравнение \(\log_5^2 x-\log_5 x-2=0\).`,
      hints: [
        "Замена t = log₅ x.",
        String.raw`\(t^2-t-2=0\).`,
      ],
      answer: String.raw`\(\frac15\); \(25\)`,
      check: ["1/5, 25", "1/5; 25", "25; 1/5", "0.2, 25", "25 и 1/5"],
      solution: [
        { t: "formula", latex: String.raw`t=\log_5 x\Rightarrow t^2-t-2=0\Rightarrow t=2,\ t=-1.` },
        { t: "formula", latex: String.raw`x=25,\ x=\frac15.` },
      ],
    },
    {
      id: "eql-7",
      statement: String.raw`Решите уравнение \(\log_2(x+1)=\log_2(2x-1)\).`,
      hints: [
        "ОДЗ: x > 1/2.",
        "Приравняйте аргументы.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`x+1=2x-1\Rightarrow x=2.` },
      ],
    },
    {
      id: "eql-8",
      statement: String.raw`Решите уравнение \(\log_2(x+3)-\log_2(x-1)=2\).`,
      hints: [
        "ОДЗ: x > 1.",
        String.raw`\(\log_2\frac{x+3}{x-1}=2\).`,
      ],
      answer: String.raw`\(\frac73\)`,
      check: ["7/3", "2.333", "2,333"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x+3}{x-1}=4\Rightarrow x+3=4x-4\Rightarrow x=\frac73.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают ОДЗ: аргумент логарифма должен быть положительным, а основание — положительным и не равным 1.",
    "Переходят к степени, но не проверяют, что аргумент положителен.",
    String.raw`Применяют \(\log_a(xy)=\log_a x+\log_a y\) без условий x > 0, y > 0.`,
    "Не проверяют корни после замены t = log_a x и возврата к x.",
    String.raw`Путают \(\log_a f=b\) с \(f=b^a\); верно \(f=a^b\).`,
    "Теряют корни при делении уравнения на логарифмическое выражение.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Переход к степени", String.raw`\(\log_a f=b\Leftrightarrow f=a^b\)`],
      ["Равенство логарифмов", String.raw`\(\log_a f=\log_a g\Leftrightarrow f=g>0\)`],
      ["Основное тождество", String.raw`\(a^{\log_a x}=x\)`],
      ["Произведение", String.raw`\(\log_a(xy)=\log_a x+\log_a y\)`],
      ["Частное", String.raw`\(\log_a\frac xy=\log_a x-\log_a y\)`],
      ["Степень", String.raw`\(\log_a x^p=p\log_a x\)`],
      ["Новое основание", String.raw`\(\log_a b=\frac{\log_c b}{\log_c a}\)`],
      ["ОДЗ", String.raw`аргумент \(>0\), основание \(>0\), основание \(\ne1\)`],
    ],
  },

  cards: [
    {
      id: "eql-card-1",
      front: "Как решить log_a x = b?",
      back: "x = a^b, причём x > 0.",
    },
    {
      id: "eql-card-2",
      front: "Какая ОДЗ у логарифма log_a x?",
      back: "x > 0, a > 0, a ≠ 1.",
    },
    {
      id: "eql-card-3",
      front: "Чему равно log_a(xy)?",
      back: "log_a x + log_a y при x > 0 и y > 0.",
    },
  ],

  related: ["math-log-def", "math-log-transform", "math-eq-exponential"],
};
