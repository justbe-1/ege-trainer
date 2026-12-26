/* ============================================================
   Тема «Свойства функций».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-properties",

  theory: [
    { t: "h", text: "Чётность и нечётность" },
    {
      t: "definition",
      term: "Чётная функция",
      text: String.raw`Функция, для которой \(f(-x)=f(x)\) при всех x из области определения; область определения симметрична относительно нуля.`,
    },
    {
      t: "definition",
      term: "Нечётная функция",
      text: String.raw`Функция, для которой \(f(-x)=-f(x)\) при всех x из области определения; область определения симметрична относительно нуля.`,
    },
    {
      t: "formula",
      latex: String.raw`f(-x)=f(x)`,
      caption: "Чётная функция",
      variables: String.raw`\(x\in D(f)\), \(-x\in D(f)\).`,
      conditions: "График симметричен относительно оси Oy.",
      example: String.raw`\(f(x)=x^2\): \(f(-x)=(-x)^2=x^2=f(x)\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(-x)=-f(x)`,
      caption: "Нечётная функция",
      variables: String.raw`\(x\in D(f)\), \(-x\in D(f)\).`,
      conditions: "График симметричен относительно начала координат.",
      example: String.raw`\(f(x)=x^3\): \(f(-x)=(-x)^3=-x^3=-f(x)\).`,
    },
    { t: "h", text: "Периодичность" },
    {
      t: "definition",
      term: "Периодическая функция",
      text: String.raw`Функция, для которой существует число \(T>0\), такое что \(f(x+T)=f(x)\) при всех x из области определения.`,
    },
    {
      t: "formula",
      latex: String.raw`f(x+T)=f(x),\quad T>0`,
      caption: "Период функции",
      variables: String.raw`\(T\) — период.`,
      conditions: "Наименьший положительный период называют основным.",
      example: String.raw`\(\sin(x+2\pi)=\sin x\); период синуса \(2\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(x+2\pi)=\sin x,\quad \cos(x+2\pi)=\cos x`,
      caption: "Периоды синуса и косинуса",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Основной период 2π.",
      example: String.raw`\(\sin\frac\pi6=\sin\frac{13\pi}{6}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan(x+\pi)=\tan x,\quad \cot(x+\pi)=\cot x`,
      caption: "Периоды тангенса и котангенса",
      variables: String.raw`\(x\) — допустимые значения.`,
      conditions: "Основной период π.",
      example: String.raw`\(\tan\frac\pi4=\tan\frac{5\pi}{4}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(-x)=-\sin x,\quad \cos(-x)=\cos x`,
      caption: "Чётность и нечётность тригонометрических функций",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Синус нечётный, косинус чётный.",
      example: String.raw`\(\sin(-\frac\pi6)=-\frac12\).`,
    },
    { t: "h", text: "Монотонность" },
    {
      t: "definition",
      term: "Монотонная функция",
      text: "Функция, которая на промежутке только возрастает или только убывает.",
    },
    {
      t: "formula",
      latex: String.raw`x_1<x_2\Rightarrow f(x_1)<f(x_2)`,
      caption: "Возрастание",
      variables: String.raw`\(x_1,x_2\in D(f)\).`,
      conditions: "Функция возрастает на рассматриваемом промежутке.",
      example: String.raw`\(f(x)=2x+1\): при \(x_1<x_2\) \(f(x_1)<f(x_2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_1<x_2\Rightarrow f(x_1)>f(x_2)`,
      caption: "Убывание",
      variables: String.raw`\(x_1,x_2\in D(f)\).`,
      conditions: "Функция убывает на рассматриваемом промежутке.",
      example: String.raw`\(f(x)=-2x+1\): при \(x_1<x_2\) \(f(x_1)>f(x_2)\).`,
    },
    { t: "h", text: "Ограниченность" },
    {
      t: "formula",
      latex: String.raw`f(x)\le M`,
      caption: "Ограниченность сверху",
      variables: String.raw`\(M\) — число.`,
      conditions: "Для всех x из области определения.",
      example: String.raw`\(f(x)=-x^2\le0\), \(M=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(x)\ge m`,
      caption: "Ограниченность снизу",
      variables: String.raw`\(m\) — число.`,
      conditions: "Для всех x из области определения.",
      example: String.raw`\(f(x)=x^2\ge0\), \(m=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`|f(x)|\le M`,
      caption: "Ограниченная функция",
      variables: String.raw`\(M>0\).`,
      conditions: "Функция ограничена и сверху, и снизу.",
      example: String.raw`\(|\sin x|\le1\).`,
    },
    { t: "h", text: "Выпуклость" },
    {
      t: "definition",
      term: "Выпуклая вниз функция",
      text: "Функция, график которой лежит не выше отрезка, соединяющего любые две его точки, — выпуклая функция.",
    },
    {
      t: "definition",
      term: "Выпуклая вверх функция",
      text: "Функция, график которой лежит не ниже отрезка, соединяющего любые две его точки, — вогнутая функция.",
    },
    {
      t: "formula",
      latex: String.raw`f(\lambda x_1+(1-\lambda)x_2)\le\lambda f(x_1)+(1-\lambda)f(x_2)`,
      caption: "Выпуклость вниз",
      variables: String.raw`\(0\le\lambda\le1\).`,
      conditions: String.raw`Определение выпуклой функции; для дважды дифференцируемой — \(f''(x)\ge0\).`,
      example: String.raw`\(f(x)=x^2\) выпукла вниз на \(\mathbb{R}\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(\lambda x_1+(1-\lambda)x_2)\ge\lambda f(x_1)+(1-\lambda)f(x_2)`,
      caption: "Выпуклость вверх",
      variables: String.raw`\(0\le\lambda\le1\).`,
      conditions: String.raw`Для дважды дифференцируемой функции — \(f''(x)\le0\).`,
      example: String.raw`\(f(x)=-x^2\) выпукла вверх на \(\mathbb{R}\).`,
    },
    {
      t: "theorem",
      title: "Симметрия графика чётной и нечётной функции",
      statement: "График чётной функции симметричен относительно оси Oy; график нечётной функции симметричен относительно начала координат.",
      conditions: "Область определения симметрична относительно нуля.",
      proof: [
        { t: "p", text: String.raw`Если f чётная, то f(-x)=f(x): точки (x;f(x)) и (-x;f(x)) симметричны относительно Oy.` },
        { t: "p", text: String.raw`Если f нечётная, то f(-x)=-f(x): точки (x;f(x)) и (-x;-f(x)) симметричны относительно начала координат.` },
      ],
    },
    {
      t: "theorem",
      title: "Периоды периодической функции",
      statement: String.raw`Если \(T\) — период функции, то \(nT\) при любом целом \(n\ne0\) также является периодом.`,
      conditions: String.raw`\(T>0\).`,
      proof: [
        { t: "p", text: String.raw`Повторим равенство \(f(x+T)=f(x)\) \(n\) раз: \(f(x+nT)=f(x)\).` },
        { t: "p", text: "Для отрицательных n рассуждение аналогично." },
      ],
    },
    {
      t: "theorem",
      title: "Чётность суммы и произведения",
      statement: "Сумма чётных функций чётна, сумма нечётных нечётна. Произведение чётной и нечётной функций нечётно, произведение двух нечётных функций чётно.",
      conditions: "Области определения симметричны относительно нуля.",
      proof: [
        { t: "p", text: String.raw`Для чётных f и g: \(f(-x)+g(-x)=f(x)+g(x)\).` },
        { t: "p", text: String.raw`Для нечётных f и g: \(f(-x)g(-x)=(-f(x))(-g(x))=f(x)g(x)\).` },
        { t: "p", text: "Остальные случаи проверяются так же." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Чётная функция \(y=x^2\) и нечётная функция \(y=x^3\)`,
      options: {
        data: [
          { fn: "x^2" },
          { fn: "x^3" },
        ],
        xDomain: [-2, 2],
        yDomain: [-3, 3],
      },
    },
    {
      t: "p",
      text: "Свойства функций применяются при построении графиков, исследовании уравнений и неравенств, нахождении области определения и множества значений. Чётность и периодичность позволяют упрощать вычисления и сокращать перебор.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Свойства функции — это особенности её графика и поведения.",
    blocks: [
      {
        t: "p",
        text: "Чётная функция симметрична относительно оси y: f(−x)=f(x). Нечётная симметрична относительно начала координат: f(−x)=−f(x).",
      },
      {
        t: "p",
        text: "Периодическая функция повторяется через период; функция возрастает, если при движении вправо график идёт вверх.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Исследуйте на чётность функцию \(f(x)=x^4-2x^2\).`,
      steps: [
        {
          text: String.raw`\(f(-x)=(-x)^4-2(-x)^2=x^4-2x^2\).`,
          why: "Подставили −x.",
        },
        {
          text: String.raw`\(f(-x)=f(x)\).`,
          why: "Функция чётная.",
        },
      ],
      answer: "Чётная",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите наименьший положительный период функции \(y=\sin2x\).`,
      steps: [
        {
          text: String.raw`Для \(\sin(kx)\) период равен \(\frac{2\pi}{|k|}\).`,
          why: "Свойство тригонометрических функций.",
        },
        {
          text: String.raw`\(\frac{2\pi}{2}=\pi\).`,
          why: "Подставили k = 2.",
        },
      ],
      answer: String.raw`\(\pi\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите промежутки возрастания и убывания функции \(f(x)=x^2-4x+5\).`,
      steps: [
        {
          text: String.raw`\(f(x)=(x-2)^2+1\).`,
          why: "Выделили полный квадрат.",
        },
        {
          text: "Вершина параболы — точка x = 2.",
          why: "Наименьшее значение достигается при x = 2.",
        },
        {
          text: String.raw`Функция убывает на \((-\infty;2]\) и возрастает на \([2;+\infty)\).`,
          why: "Ветви параболы направлены вверх.",
        },
      ],
      answer: String.raw`убывает на \((-\infty;2]\), возрастает на \([2;+\infty)\)`,
    },
  ],

  problems: [
    {
      id: "fprop-1",
      statement: String.raw`Исследуйте на чётность функцию \(f(x)=x^3-x\).`,
      hints: [
        String.raw`Вычислите \(f(-x)\).`,
        String.raw`\(f(-x)=-x^3+x=-(x^3-x)\).`,
      ],
      answer: "Нечётная",
      check: ["нечетная", "нечётная", "odd"],
      solution: [
        { t: "p", text: String.raw`\(f(-x)=(-x)^3-(-x)=-x^3+x=-f(x)\), значит функция нечётная.` },
      ],
    },
    {
      id: "fprop-2",
      statement: String.raw`Исследуйте на чётность функцию \(f(x)=x^2+1\).`,
      hints: [
        String.raw`Вычислите \(f(-x)\).`,
        String.raw`\(f(-x)=(-x)^2+1=x^2+1\).`,
      ],
      answer: "Чётная",
      check: ["четная", "чётная", "even"],
      solution: [
        { t: "p", text: String.raw`\(f(-x)=x^2+1=f(x)\), значит функция чётная.` },
      ],
    },
    {
      id: "fprop-3",
      statement: String.raw`Найдите наименьший положительный период функции \(y=\sin4x\).`,
      hints: [
        "Период sin(kx) равен 2π/|k|.",
        String.raw`\(\frac{2\pi}{4}=\frac\pi2\).`,
      ],
      answer: String.raw`\(\frac\pi2\)`,
      check: ["pi/2", "π/2"],
      solution: [
        { t: "formula", latex: String.raw`T=\frac{2\pi}{4}=\frac\pi2.` },
      ],
    },
    {
      id: "fprop-4",
      statement: String.raw`Найдите наименьший положительный период функции \(y=\cos\frac{x}{2}\).`,
      hints: [
        "Период cos(kx) равен 2π/|k|.",
        String.raw`\(\frac{2\pi}{1/2}=4\pi\).`,
      ],
      answer: String.raw`\(4\pi\)`,
      check: ["4pi", "4π"],
      solution: [
        { t: "formula", latex: String.raw`T=\frac{2\pi}{1/2}=4\pi.` },
      ],
    },
    {
      id: "fprop-5",
      statement: String.raw`На каком промежутке функция \(f(x)=-2x+5\) убывает?`,
      hints: [
        "Это линейная функция с отрицательным угловым коэффициентом.",
        "Она убывает на всей области определения.",
      ],
      answer: String.raw`\((-\infty;+\infty)\)`,
      check: ["r", "на всей прямой", "(-inf;inf)", "(-∞;+∞)"],
      solution: [
        { t: "p", text: "Функция убывает на всей числовой прямой, так как k = −2 < 0." },
      ],
    },
    {
      id: "fprop-6",
      statement: String.raw`Найдите множество значений функции \(f(x)=x^2+1\).`,
      hints: [
        String.raw`\(x^2\ge0\).`,
        String.raw`\(f(x)\ge1\).`,
      ],
      answer: String.raw`\([1;+\infty)\)`,
      check: ["[1;inf)", "y>=1", "y≥1", "[1;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`E(f)=[1;+\infty).` },
      ],
    },
    {
      id: "fprop-7",
      statement: String.raw`На каком промежутке функция \(f(x)=x^2\) выпукла вниз?`,
      hints: [
        String.raw`\(f''(x)=2>0\).`,
        "Вторая производная положительна при всех x.",
      ],
      answer: String.raw`\((-\infty;+\infty)\)`,
      check: ["r", "на всей прямой", "(-inf;inf)", "(-∞;+∞)"],
      solution: [
        { t: "p", text: "f''(x) = 2 > 0 при всех x, поэтому функция выпукла вниз на всей числовой прямой." },
      ],
    },
    {
      id: "fprop-8",
      statement: String.raw`Найдите промежуток возрастания функции \(f(x)=x^2-4x+3\).`,
      hints: [
        "Вершина параболы: x = 2.",
        "Ветви направлены вверх.",
      ],
      answer: String.raw`\([2;+\infty)\)`,
      check: ["x>=2", "x≥2", "[2;inf)", "[2;+∞)"],
      solution: [
        { t: "p", text: "f(x) = (x − 2)² − 1; ветви параболы направлены вверх, вершина при x = 2, поэтому функция возрастает на [2; +∞)." },
      ],
    },
  ],

  commonMistakes: [
    "Проверяют чётность без проверки симметричности области определения.",
    String.raw`Считают, что \(f(-x)=-f(x)\) задаёт чётную функцию; это нечётность.`,
    String.raw`Путают период sin(kx): забывают модуль k.`,
    "Считают, что функция возрастает на всём промежутке, если производная положительна в одной точке.",
    "Путают ограниченность сверху и снизу.",
    "Неверно определяют выпуклость: график выпуклой вниз функции лежит не выше хорды.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Свойство", "Запись"],
    rows: [
      ["Чётная", String.raw`\(f(-x)=f(x)\)`],
      ["Нечётная", String.raw`\(f(-x)=-f(x)\)`],
      ["Период", String.raw`\(f(x+T)=f(x)\)`],
      ["Возрастает", String.raw`\(x_1<x_2\Rightarrow f(x_1)<f(x_2)\)`],
      ["Убывает", String.raw`\(x_1<x_2\Rightarrow f(x_1)>f(x_2)\)`],
      ["Ограничена", String.raw`\(|f(x)|\le M\)`],
      ["Выпукла вниз", "График не выше хорды"],
      ["Выпукла вверх", "График не ниже хорды"],
    ],
  },

  cards: [
    {
      id: "fprop-card-1",
      front: "Как проверить функцию на чётность?",
      back: "Сравнить f(−x) с f(x): равно — чётная, противоположно — нечётная.",
    },
    {
      id: "fprop-card-2",
      front: "Чему равен период sin(kx)?",
      back: "2π/|k|.",
    },
    {
      id: "fprop-card-3",
      front: "Что такое ограниченная функция?",
      back: "Существует M > 0, такое что |f(x)| ≤ M на всей области определения.",
    },
  ],

  related: ["math-func-def", "math-func-linear-quad", "math-func-power-exp-log"],
};
