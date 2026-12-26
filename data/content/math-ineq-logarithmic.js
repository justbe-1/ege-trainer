/* ============================================================
   Тема «Логарифмические неравенства».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-logarithmic",

  theory: [
    { t: "h", text: "Логарифмические неравенства" },
    {
      t: "definition",
      term: "Логарифмическое неравенство",
      text: "Неравенство, в котором неизвестное находится под знаком логарифма.",
    },
    {
      t: "p",
      text: "ОДЗ: аргумент логарифма положителен, основание положительно и не равно единице. При основании больше 1 логарифмическая функция возрастает, при основании от 0 до 1 — убывает.",
    },
    {
      t: "formula",
      latex: String.raw`\log_a x>b,\ a>1\Leftrightarrow x>a^b`,
      caption: "Неравенство log_a x > b при a > 1",
      variables: String.raw`\(a>1\).`,
      conditions: String.raw`Аргумент \(x>0\) учитывается автоматически, так как \(a^b>0\).`,
      example: String.raw`\(\log_2 x>3\Leftrightarrow x>8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x>b,\ 0<a<1\Leftrightarrow 0<x<a^b`,
      caption: "Неравенство log_a x > b при 0 < a < 1",
      variables: String.raw`\(0<a<1\).`,
      conditions: "При убывающей функции знак неравенства меняется, добавляется x > 0.",
      example: String.raw`\(\log_{1/2}x>3\Leftrightarrow 0<x<\frac18\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x<b,\ a>1\Leftrightarrow 0<x<a^b`,
      caption: "Неравенство log_a x < b при a > 1",
      variables: String.raw`\(a>1\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\(\log_3 x<2\Leftrightarrow 0<x<9\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x<b,\ 0<a<1\Leftrightarrow x>a^b`,
      caption: "Неравенство log_a x < b при 0 < a < 1",
      variables: String.raw`\(0<a<1\).`,
      conditions: "При убывающей функции знак меняется.",
      example: String.raw`\(\log_{1/2}x<3\Leftrightarrow x>\frac18\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a f>\log_a g,\ a>1\Leftrightarrow f>g>0`,
      caption: "Сравнение логарифмов при a > 1",
      variables: String.raw`\(a>1\).`,
      conditions: String.raw`\(f>0\), \(g>0\).`,
      example: String.raw`\(\log_2(x+1)>\log_2(x-1)\Leftrightarrow x+1>x-1>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a f>\log_a g,\ 0<a<1\Leftrightarrow 0<f<g`,
      caption: "Сравнение логарифмов при 0 < a < 1",
      variables: String.raw`\(0<a<1\).`,
      conditions: String.raw`\(f>0\), \(g>0\).`,
      example: String.raw`\(\log_{1/2}(x+1)>\log_{1/2}(x-1)\Leftrightarrow 0<x+1<x-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x>0\Rightarrow\begin{cases}x>1,&a>1,\\0<x<1,&0<a<1.\end{cases}`,
      caption: "Знак логарифма",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\).`,
      conditions: "Логарифм положителен, когда аргумент и основание находятся по одну сторону от 1.",
      example: String.raw`\(\log_2 x>0\Leftrightarrow x>1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x<0\Rightarrow\begin{cases}0<x<1,&a>1,\\x>1,&0<a<1.\end{cases}`,
      caption: "Отрицательный логарифм",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\).`,
      conditions: "Логарифм отрицателен, когда аргумент и основание находятся по разные стороны от 1.",
      example: String.raw`\(\log_{1/2}x<0\Leftrightarrow x>1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a f(x),\quad f(x)>0`,
      caption: "Область определения логарифма",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(f(x)>0\).`,
      example: String.raw`\(\log_2(x-3)\) определён при \(x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`t=\log_a f(x)`,
      caption: "Замена переменной",
      variables: String.raw`\(a>0\), \(a\ne1\), \(f(x)>0\).`,
      conditions: String.raw`\(f(x)>0\).`,
      example: String.raw`\(\log_2^2x-3\log_2x+2>0\): \(t=\log_2x\).`,
    },
    {
      t: "theorem",
      title: "Сравнение логарифмов при a > 1",
      statement: String.raw`При \(a>1\): \(\log_a f>\log_a g\Leftrightarrow f>g>0\).`,
      conditions: String.raw`\(a>1\), \(f>0\), \(g>0\).`,
      proof: [
        { t: "p", text: String.raw`Функция \(y=\log_a x\) при \(a>1\) строго возрастает.` },
        { t: "p", text: "Поэтому большему аргументу соответствует большее значение логарифма; знак сохраняется." },
      ],
    },
    {
      t: "theorem",
      title: "Сравнение логарифмов при 0 < a < 1",
      statement: String.raw`При \(0<a<1\): \(\log_a f>\log_a g\Leftrightarrow 0<f<g\).`,
      conditions: String.raw`\(0<a<1\), \(f>0\), \(g>0\).`,
      proof: [
        { t: "p", text: String.raw`Функция \(y=\log_a x\) при \(0<a<1\) строго убывает.` },
        { t: "p", text: "Поэтому большему значению логарифма соответствует меньший аргумент; знак меняется." },
      ],
    },
    {
      t: "theorem",
      title: "Переход к степени",
      statement: String.raw`При \(a>0\), \(a\ne1\) и \(b\) — числе: \(\log_a f(x)>b\) при \(a>1\) равносильно \(f(x)>a^b\); при \(0<a<1\) — \(0<f(x)<a^b\).`,
      conditions: String.raw`\(f(x)>0\).`,
      proof: [
        { t: "p", text: String.raw`Логарифмируем обе части.` },
        { t: "p", text: String.raw`При \(a>1\) знак сохраняется, при \(0<a<1\) меняется; условие \(f(x)>0\) входит в ОДЗ.` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=\log_2 x\) и \(y=\log_{1/2} x\)`,
      options: {
        data: [
          { fn: "log(x)/log(2)" },
          { fn: "log(x)/log(0.5)" },
        ],
        xDomain: [0.1, 8],
        yDomain: [-3, 3],
      },
    },
    {
      t: "olist",
      items: [
        "Найти ОДЗ: аргументы логарифмов положительны, основания допустимы.",
        "Привести логарифмы к одному основанию.",
        "Если основание больше 1, знак неравенства сохраняется; если от 0 до 1 — меняется.",
        "Перейти к степени или сравнить аргументы.",
        "Соединить с ОДЗ и записать ответ.",
      ],
    },
    {
      t: "p",
      text: "Логарифмические неравенства применяются в задачах на сложные проценты, шкалу звука и pH. Важно помнить про ОДЗ и учитывать, больше ли основание единицы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Логарифм — это показатель степени, поэтому неравенство можно перевести в сравнение степеней.",
    blocks: [
      {
        t: "p",
        text: "Если основание больше 1, log₂ x > 3 означает x > 8. Если основание между 0 и 1, знак меняется.",
      },
      {
        t: "p",
        text: "Аргумент логарифма обязан быть положительным — это ОДЗ, её нельзя забывать.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите неравенство \(\log_2 x>3\).`,
      steps: [
        {
          text: "Основание 2 > 1, знак сохраняется.",
          why: "Логарифмическая функция возрастает.",
        },
        {
          text: String.raw`\(x>2^3=8\).`,
          why: "Перешли к степени.",
        },
        {
          text: String.raw`Условие \(x>0\) выполнено автоматически.`,
          why: "ОДЗ.",
        },
      ],
      answer: String.raw`\(x>8\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите неравенство \(\log_{1/2}x<3\).`,
      steps: [
        {
          text: "Основание 1/2 < 1, знак меняется.",
          why: "Функция убывает.",
        },
        {
          text: String.raw`\(\log_{1/2}x<\log_{1/2}\left(\frac12\right)^3\).`,
          why: "Переписали число 3 как логарифм.",
        },
        {
          text: String.raw`\(x>\left(\frac12\right)^3=\frac18\).`,
          why: "Знак меняется; x > 0.",
        },
      ],
      answer: String.raw`\(x>\frac18\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите неравенство \(\log_2(x-1)+\log_2(x-3)<3\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x>1\), \(x>3\), то есть \(x>3\).`,
          why: "Аргументы положительны.",
        },
        {
          text: String.raw`\(\log_2((x-1)(x-3))<3\).`,
          why: "Свойство суммы логарифмов.",
        },
        {
          text: String.raw`\((x-1)(x-3)<2^3=8\).`,
          why: "Основание 2 > 1, знак сохраняется.",
        },
        {
          text: String.raw`\(x^2-4x-5<0\Rightarrow (x-5)(x+1)<0\Rightarrow -1<x<5\).`,
          why: "Решили квадратное неравенство.",
        },
        {
          text: String.raw`С учётом \(x>3\): \(3<x<5\).`,
          why: "Пересечение с ОДЗ.",
        },
      ],
      answer: String.raw`\((3;5)\)`,
    },
  ],

  problems: [
    {
      id: "inl2-1",
      statement: String.raw`Решите неравенство \(\log_2 x>3\).`,
      hints: [
        "Основание 2 > 1.",
        String.raw`\(x>2^3\).`,
      ],
      answer: String.raw`\(x>8\)`,
      check: ["x>8"],
      solution: [
        { t: "formula", latex: String.raw`\log_2x>3\Rightarrow x>8.` },
      ],
    },
    {
      id: "inl2-2",
      statement: String.raw`Решите неравенство \(\log_3 x<2\).`,
      hints: [
        "Основание 3 > 1.",
        String.raw`\(0<x<3^2\).`,
      ],
      answer: String.raw`\(0<x<9\)`,
      check: ["0<x<9", "0 < x < 9"],
      solution: [
        { t: "formula", latex: String.raw`\log_3x<2\Rightarrow 0<x<9.` },
      ],
    },
    {
      id: "inl2-3",
      statement: String.raw`Решите неравенство \(\log_{1/2}x>2\).`,
      hints: [
        "Основание 1/2 < 1.",
        String.raw`\(0<x<\left(\frac12\right)^2\).`,
      ],
      answer: String.raw`\(0<x<\frac14\)`,
      check: ["0<x<1/4", "0<x<0.25", "0<x<0,25"],
      solution: [
        { t: "formula", latex: String.raw`\log_{1/2}x>2\Rightarrow 0<x<\frac14.` },
      ],
    },
    {
      id: "inl2-4",
      statement: String.raw`Решите неравенство \(\log_{1/3}x<1\).`,
      hints: [
        "Основание 1/3 < 1.",
        String.raw`\(x>\left(\frac13\right)^1\).`,
      ],
      answer: String.raw`\(x>\frac13\)`,
      check: ["x>1/3", "x>0.333"],
      solution: [
        { t: "formula", latex: String.raw`\log_{1/3}x<1\Rightarrow x>\frac13.` },
      ],
    },
    {
      id: "inl2-5",
      statement: String.raw`Решите неравенство \(\log_2(x-1)>1\).`,
      hints: [
        "ОДЗ: x > 1.",
        String.raw`\(x-1>2\).`,
      ],
      answer: String.raw`\(x>3\)`,
      check: ["x>3"],
      solution: [
        { t: "formula", latex: String.raw`x-1>2\Rightarrow x>3.` },
      ],
    },
    {
      id: "inl2-6",
      statement: String.raw`Решите неравенство \(\log_3(x+2)<2\).`,
      hints: [
        "ОДЗ: x > −2.",
        String.raw`\(0<x+2<9\).`,
      ],
      answer: String.raw`\(-2<x<7\)`,
      check: ["-2<x<7", "−2<x<7"],
      solution: [
        { t: "formula", latex: String.raw`\log_3(x+2)<2\Rightarrow 0<x+2<9\Rightarrow -2<x<7.` },
      ],
    },
    {
      id: "inl2-7",
      statement: String.raw`Решите неравенство \(\log_{1/2}(x-1)>1\).`,
      hints: [
        "ОДЗ: x > 1.",
        "Основание 1/2 < 1.",
        String.raw`\(0<x-1<\frac12\).`,
      ],
      answer: String.raw`\(1<x<\frac32\)`,
      check: ["1<x<3/2", "1<x<1.5", "1<x<1,5"],
      solution: [
        { t: "formula", latex: String.raw`\log_{1/2}(x-1)>1\Rightarrow 0<x-1<\frac12\Rightarrow 1<x<\frac32.` },
      ],
    },
    {
      id: "inl2-8",
      statement: String.raw`Решите неравенство \(\log_2(x-1)+\log_2(x-2)>1\).`,
      hints: [
        "ОДЗ: x > 2.",
        String.raw`\(\log_2((x-1)(x-2))>1\).`,
      ],
      answer: String.raw`\(x>3\)`,
      check: ["x>3"],
      solution: [
        { t: "formula", latex: String.raw`(x-1)(x-2)>2\Rightarrow x^2-3x>0\Rightarrow x<0\ \vee\ x>3.` },
        { t: "p", text: String.raw`С учётом \(x>2\): \(x>3\).` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают поменять знак неравенства при основании 0 < a < 1.",
    "Не учитывают ОДЗ: аргумент логарифма должен быть положительным.",
    "Переходят к степени, но не проверяют знак и ограничения.",
    "При сумме логарифмов забывают, что оба аргумента положительны.",
    String.raw`Путают \(\log_a x>b\) с \(x<b^a\).`,
    "Не учитывают строгость неравенства при записи ответа.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["a > 1", String.raw`\(\log_a x>b\Leftrightarrow x>a^b\)`],
      ["0 < a < 1", String.raw`\(\log_a x>b\Leftrightarrow 0<x<a^b\)`],
      ["a > 1", String.raw`\(\log_a x<b\Leftrightarrow 0<x<a^b\)`],
      ["0 < a < 1", String.raw`\(\log_a x<b\Leftrightarrow x>a^b\)`],
      ["Сравнение при a > 1", String.raw`\(\log_a f>\log_a g\Leftrightarrow f>g>0\)`],
      ["Сравнение при 0 < a < 1", String.raw`\(\log_a f>\log_a g\Leftrightarrow 0<f<g\)`],
      ["ОДЗ", String.raw`аргумент \(>0\), основание \(>0\), основание \(\ne1\)`],
      ["Замена", String.raw`\(t=\log_a f(x)\)`],
    ],
  },

  cards: [
    {
      id: "inl2-card-1",
      front: String.raw`Как решить \(\log_2 x>3\)?`,
      back: "x > 2³ = 8.",
    },
    {
      id: "inl2-card-2",
      front: String.raw`Как решить \(\log_{1/2}x>3\)?`,
      back: "0 < x < (1/2)³ = 1/8.",
    },
    {
      id: "inl2-card-3",
      front: "Какая ОДЗ у логарифма?",
      back: "Аргумент больше 0, основание > 0 и ≠ 1.",
    },
  ],

  related: ["math-eq-logarithmic", "math-ineq-exponential", "math-log-def"],
};
