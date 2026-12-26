/* ============================================================
   Тема «Нормальное распределение».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-normal",

  theory: [
    { t: "h", text: "Нормальное распределение" },
    {
      t: "definition",
      term: "Нормальное распределение",
      text: String.raw`Непрерывное распределение с плотностью \(f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}`,
      caption: "Плотность нормального распределения",
      variables: String.raw`\(\mu\) — среднее, \(\sigma\) — среднее квадратическое отклонение.`,
      conditions: String.raw`\(\sigma>0\).`,
      example: String.raw`При \(\mu=0\), \(\sigma=1\) получается стандартное нормальное распределение.`,
    },
    {
      t: "formula",
      latex: String.raw`M(X)=\mu`,
      caption: "Математическое ожидание",
      variables: String.raw`\(\mu\) — параметр сдвига.`,
      conditions: "Нормальное распределение.",
      example: String.raw`\(\mu=100\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(X)=\sigma^2`,
      caption: "Дисперсия",
      variables: String.raw`\(\sigma\) — параметр масштаба.`,
      conditions: "Нормальное распределение.",
      example: String.raw`\(\sigma=15\): \(D=225\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sigma=\sqrt{D(X)}`,
      caption: "Среднее квадратическое отклонение",
      variables: String.raw`\(\sigma\) — стандартное отклонение.`,
      conditions: String.raw`\(\sigma>0\).`,
      example: String.raw`\(\sigma=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(\mu+x)=f(\mu-x)`,
      caption: "Симметрия кривой",
      variables: String.raw`\(\mu\) — центр.`,
      conditions: "Кривая Гаусса симметрична относительно x = μ.",
      example: String.raw`\(f(\mu+1)=f(\mu-1)\).`,
    },
    {
      t: "formula",
      latex: String.raw`x=\mu\pm\sigma`,
      caption: "Точки перегиба",
      variables: String.raw`\(\mu\) — среднее, \(\sigma\) — отклонение.`,
      conditions: "Точки перегиба кривой Гаусса.",
      example: String.raw`\(\mu=5\), \(\sigma=2\): \(x=3\) и \(x=7\).`,
    },
    { t: "h", text: "Правило трёх сигм" },
    {
      t: "formula",
      latex: String.raw`P(|X-\mu|<\sigma)\approx0{,}6827`,
      caption: "В пределах одного сигма",
      variables: String.raw`\(X\) — нормальная величина.`,
      conditions: "Приближённое значение.",
      example: String.raw`Около 68,3% значений.`,
    },
    {
      t: "formula",
      latex: String.raw`P(|X-\mu|<2\sigma)\approx0{,}9545`,
      caption: "В пределах двух сигм",
      variables: String.raw`\(X\) — нормальная величина.`,
      conditions: "Приближённое значение.",
      example: String.raw`Около 95,4% значений.`,
    },
    {
      t: "formula",
      latex: String.raw`P(|X-\mu|<3\sigma)\approx0{,}9973`,
      caption: "В пределах трёх сигм",
      variables: String.raw`\(X\) — нормальная величина.`,
      conditions: "Правило трёх сигм.",
      example: String.raw`Около 99,7% значений.`,
    },
    {
      t: "formula",
      latex: String.raw`Z=\frac{X-\mu}{\sigma}`,
      caption: "Стандартизация",
      variables: String.raw`\(Z\) — стандартная нормальная величина.`,
      conditions: "X имеет нормальное распределение.",
      example: String.raw`\(X=115\), \(\mu=100\), \(\sigma=15\): \(Z=1\).`,
    },
    {
      t: "theorem",
      title: "Свойства нормального распределения",
      statement: "Кривая нормального распределения симметрична относительно x = μ, имеет максимум в точке μ и точки перегиба при x = μ ± σ.",
      conditions: String.raw`\(\sigma>0\).`,
      proof: [
        { t: "p", text: String.raw`Плотность зависит от \((x-\mu)^2\), поэтому график симметричен.` },
        { t: "p", text: "Производная обращается в нуль при x = μ, а вторая производная меняет знак при x = μ ± σ." },
      ],
    },
    {
      t: "theorem",
      title: "Правило трёх сигм",
      statement: "Практически все значения нормально распределённой величины лежат в интервале (μ − 3σ; μ + 3σ).",
      conditions: "Нормальное распределение.",
      proof: [
        { t: "p", text: "Вероятность попадания в интервал μ ± 3σ приблизительно равна 0,9973." },
        { t: "p", text: "Вероятность выхода за этот интервал мала — около 0,0027." },
      ],
    },
    {
      t: "theorem",
      title: "Стандартизация",
      statement: String.raw`Если \(X\) имеет нормальное распределение с параметрами \(\mu\) и \(\sigma\), то \(Z=(X-\mu)/\sigma\) имеет стандартное нормальное распределение.`,
      conditions: String.raw`\(\sigma>0\).`,
      proof: [
        { t: "p", text: "Вычитание среднего сдвигает распределение в 0." },
        { t: "p", text: "Деление на σ делает дисперсию равной 1." },
      ],
    },
    {
      t: "graph",
      title: "Кривая Гаусса",
      options: {
        data: [{ fn: "0.3989422804*exp(-x^2/2)" }],
        xDomain: [-3, 3],
        yDomain: [0, 0.45],
      },
    },
    {
      t: "p",
      text: "Нормальное распределение используется в статистике, теории ошибок и задачах на вероятность. Правило трёх сигм позволяет оценивать диапазон значений около среднего.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Нормальное распределение — симметричная «колоколообразная» кривая с центром в среднем μ.",
    blocks: [
      {
        t: "p",
        text: "Почти все значения лежат в пределах трёх сигм от среднего: в интервале (μ − 3σ; μ + 3σ) находится около 99,7% данных.",
      },
      {
        t: "p",
        text: "Чем больше σ, тем шире и ниже кривая; чем меньше σ, тем уже и выше.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Нормальная величина имеет \(\mu=100\), \(\sigma=15\). Найдите вероятность попадания в интервал \(\mu\pm\sigma\).`,
      steps: [
        {
          text: "Это интервал от 85 до 115.",
          why: "μ − σ = 85, μ + σ = 115.",
        },
        {
          text: String.raw`Вероятность \(\approx0{,}6827\).`,
          why: "Правило одной сигмы.",
        },
      ],
      answer: String.raw`\(\approx0{,}6827\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Нормальная величина имеет \(\mu=0\), \(\sigma=1\). Найдите вероятность попадания в интервал \(\mu\pm2\sigma\).`,
      steps: [
        {
          text: String.raw`Это интервал \([-2;2]\).`,
          why: "Правило двух сигм.",
        },
        {
          text: String.raw`Вероятность \(\approx0{,}9545\).`,
          why: "Табличное значение.",
        },
      ],
      answer: String.raw`\(\approx0{,}9545\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Рост взрослых мужчин нормально распределён с \(\mu=170\) см и \(\sigma=10\) см. Найдите интервал \(\mu\pm3\sigma\).`,
      steps: [
        {
          text: String.raw`\(\mu-3\sigma=170-30=140\).`,
          why: "Нижняя граница.",
        },
        {
          text: String.raw`\(\mu+3\sigma=170+30=200\).`,
          why: "Верхняя граница.",
        },
      ],
      answer: "140–200 см",
    },
  ],

  problems: [
    {
      id: "normdist-1",
      statement: String.raw`Нормальная величина имеет \(\mu=100\), \(\sigma=15\). Найдите вероятность попадания в интервал \(\mu\pm\sigma\).`,
      hints: [
        "Правило одной сигмы.",
        String.raw`\(\approx0{,}6827\).`,
      ],
      answer: String.raw`\(\approx0{,}6827\)`,
      check: ["0.6827", "0,6827", "68.27", "68,27"],
      solution: [
        { t: "p", text: "Около 68,27% значений." },
      ],
    },
    {
      id: "normdist-2",
      statement: String.raw`Нормальная величина имеет \(\mu=0\), \(\sigma=1\). Найдите вероятность попадания в интервал \(\mu\pm2\sigma\).`,
      hints: [
        "Правило двух сигм.",
        String.raw`\(\approx0{,}9545\).`,
      ],
      answer: String.raw`\(\approx0{,}9545\)`,
      check: ["0.9545", "0,9545", "95.45", "95,45"],
      solution: [
        { t: "p", text: "Около 95,45% значений." },
      ],
    },
    {
      id: "normdist-3",
      statement: String.raw`Нормальная величина имеет \(\mu=50\), \(\sigma=5\). Найдите интервал \(\mu\pm3\sigma\).`,
      hints: [
        "3σ = 15.",
        String.raw`\(35\)–\(65\).`,
      ],
      answer: "35–65",
      check: ["35-65", "35–65", "от 35 до 65"],
      solution: [
        { t: "formula", latex: String.raw`50\pm3\cdot5=[35;65].` },
      ],
    },
    {
      id: "normdist-4",
      statement: String.raw`Нормальная величина имеет \(\mu=170\), \(\sigma=10\). Найдите интервал \(\mu\pm2\sigma\).`,
      hints: [
        "2σ = 20.",
        String.raw`\(150\)–\(190\).`,
      ],
      answer: "150–190",
      check: ["150-190", "150–190", "от 150 до 190"],
      solution: [
        { t: "formula", latex: String.raw`170\pm2\cdot10=[150;190].` },
      ],
    },
    {
      id: "normdist-5",
      statement: String.raw`Нормальная величина имеет \(\mu=0\), \(\sigma=1\). Найдите ось симметрии кривой Гаусса.`,
      hints: [
        "Кривая симметрична относительно x = μ.",
        String.raw`\(x=0\).`,
      ],
      answer: "x = 0",
      check: ["0", "x=0", "x = 0"],
      solution: [
        { t: "p", text: "Ось симметрии — x = μ = 0." },
      ],
    },
    {
      id: "normdist-6",
      statement: String.raw`Нормальная величина имеет \(\mu=5\), \(\sigma=2\). Найдите абсциссы точек перегиба.`,
      hints: [
        String.raw`\(x=\mu\pm\sigma\).`,
        String.raw`\(3\) и \(7\).`,
      ],
      answer: "3 и 7",
      check: ["3 и 7", "3,7", "3;7", "x=3 и x=7"],
      solution: [
        { t: "formula", latex: String.raw`x=5\pm2.` },
      ],
    },
    {
      id: "normdist-7",
      statement: String.raw`Нормальная величина имеет \(\mu=10\), \(\sigma=2\). Найдите интервал \(\mu\pm3\sigma\).`,
      hints: [
        "3σ = 6.",
        String.raw`\(4\)–\(16\).`,
      ],
      answer: "4–16",
      check: ["4-16", "4–16", "от 4 до 16"],
      solution: [
        { t: "formula", latex: String.raw`10\pm3\cdot2=[4;16].` },
      ],
    },
    {
      id: "normdist-8",
      statement: String.raw`Нормальная величина имеет \(\mu=170\), \(\sigma=10\). Найдите вероятность попадания в интервал \(\mu\pm3\sigma\).`,
      hints: [
        "Правило трёх сигм.",
        String.raw`\(\approx0{,}9973\).`,
      ],
      answer: String.raw`\(\approx0{,}9973\)`,
      check: ["0.9973", "0,9973", "99.73", "99,73"],
      solution: [
        { t: "p", text: "Около 99,73% значений." },
      ],
    },
  ],

  commonMistakes: [
    "Путают параметры μ и σ нормального распределения.",
    "Считают, что нормальное распределение задаёт вероятность одного значения, а не интервала.",
    "Забывают, что кривая симметрична относительно μ.",
    "Путают дисперсию σ² и стандартное отклонение σ.",
    "Неверно применяют правило трёх сигм.",
    "Считают, что нормальное распределение имеет конечные границы.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Плотность", String.raw`\(f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\)`],
      ["Среднее", String.raw`\(M(X)=\mu\)`],
      ["Дисперсия", String.raw`\(D(X)=\sigma^2\)`],
      ["Отклонение", String.raw`\(\sigma=\sqrt{D(X)}\)`],
      ["Симметрия", String.raw`\(x=\mu\)`],
      ["Перегибы", String.raw`\(x=\mu\pm\sigma\)`],
      ["1 сигма", String.raw`\(\approx68{,}27\%\)`],
      ["2 сигмы", String.raw`\(\approx95{,}45\%\)`],
      ["3 сигмы", String.raw`\(\approx99{,}73\%\)`],
    ],
  },

  cards: [
    {
      id: "normdist-card-1",
      front: "Что означает параметр μ в нормальном распределении?",
      back: "Математическое ожидание и центр симметрии.",
    },
    {
      id: "normdist-card-2",
      front: "Что означает параметр σ?",
      back: "Среднее квадратическое отклонение; дисперсия равна σ².",
    },
    {
      id: "normdist-card-3",
      front: "Правило трёх сигм?",
      back: "Около 99,7% значений лежат в интервале μ ± 3σ.",
    },
  ],

  related: ["math-prob-expectation", "math-prob-variance", "math-prob-stats"],
};
