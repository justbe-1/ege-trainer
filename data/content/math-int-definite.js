/* ============================================================
   Тема «Определённый интеграл».
   Раздел: Первообразная и интеграл (математика).
   ============================================================ */

export default {
  id: "math-int-definite",

  theory: [
    { t: "h", text: "Определённый интеграл" },
    {
      t: "definition",
      term: "Определённый интеграл",
      text: String.raw`Предел интегральных сумм при стремлении числа разбиений к бесконечности; для неотрицательной функции он равен площади под графиком.`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^n f(x_i)\Delta x`,
      caption: "Определение определённого интеграла",
      variables: String.raw`\([a;b]\) — отрезок, \(x_i\) — точки разбиения, \(\Delta x\) — длина части.`,
      conditions: "f непрерывна на [a; b].",
      example: String.raw`\(\int_0^2 2x\,dx=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^a f(x)\,dx=0`,
      caption: "Нулевой отрезок",
      variables: String.raw`\(a\) — число.`,
      conditions: "Верхний и нижний пределы совпадают.",
      example: String.raw`\(\int_3^3 x^2\,dx=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx`,
      caption: "Перестановка пределов",
      variables: String.raw`\(a,b\) — пределы.`,
      conditions: "Интеграл существует.",
      example: String.raw`\(\int_1^2 2x\,dx=3\), \(\int_2^1 2x\,dx=-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b(f(x)\pm g(x))\,dx=\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx`,
      caption: "Линейность: сумма и разность",
      variables: String.raw`\(f,g\) — интегрируемые функции.`,
      conditions: "Оба интеграла существуют.",
      example: String.raw`\(\int_0^1(x^2+1)\,dx=\frac13+1=\frac43\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b kf(x)\,dx=k\int_a^b f(x)\,dx`,
      caption: "Линейность: постоянный множитель",
      variables: String.raw`\(k\) — число.`,
      conditions: "Интеграл f существует.",
      example: String.raw`\(\int_0^1 3x^2\,dx=3\cdot\frac13=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx`,
      caption: "Аддитивность по отрезку",
      variables: String.raw`\(a\le c\le b\).`,
      conditions: "Интеграл существует.",
      example: String.raw`\(\int_0^2 2x\,dx=\int_0^1 2x\,dx+\int_1^2 2x\,dx=1+3=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(x)\le g(x)\Rightarrow\int_a^b f(x)\,dx\le\int_a^b g(x)\,dx`,
      caption: "Сравнение интегралов",
      variables: String.raw`\(a<b\).`,
      conditions: "Обе функции интегрируемы.",
      example: String.raw`\(x\le x+1\Rightarrow\int_0^1 x\,dx\le\int_0^1(x+1)\,dx\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(x)\ge0\Rightarrow\int_a^b f(x)\,dx\ge0`,
      caption: "Неотрицательная функция",
      variables: String.raw`\(a<b\).`,
      conditions: "Площадь под графиком неотрицательна.",
      example: String.raw`\(f(x)=x^2\): \(\int_0^1x^2\,dx=\frac13>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b f(x)\,dx=F(b)-F(a)`,
      caption: "Формула Ньютона–Лейбница",
      variables: String.raw`\(F\) — первообразная f.`,
      conditions: "f непрерывна на [a; b].",
      example: String.raw`\(\int_0^1 2x\,dx=x^2\big|_0^1=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b 1\,dx=b-a`,
      caption: "Интеграл единицы",
      variables: String.raw`\(a,b\) — пределы.`,
      conditions: "Геометрически — площадь прямоугольника.",
      example: String.raw`\(\int_0^3 1\,dx=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\int_a^b f(x)\,dx`,
      caption: "Площадь под графиком",
      variables: String.raw`\(f(x)\ge0\).`,
      conditions: "Функция неотрицательна на отрезке.",
      example: String.raw`\(f(x)=x^2\): \(S=\frac13\) на \([0;1]\).`,
    },
    {
      t: "theorem",
      title: "Определённый интеграл как площадь",
      statement: String.raw`Для \(f(x)\ge0\) на \([a;b]\) интеграл \(\int_a^b f(x)\,dx\) равен площади под графиком.`,
      conditions: "f непрерывна и неотрицательна на отрезке.",
      proof: [
        { t: "p", text: "Интегральная сумма приближает площадь ступенчатой фигуры." },
        { t: "p", text: "При измельчении разбиения ступенчатая фигура приближается к криволинейной трапеции." },
      ],
    },
    {
      t: "theorem",
      title: "Линейность и аддитивность определённого интеграла",
      statement: "Интеграл суммы равен сумме интегралов, постоянный множитель выносится, интеграл по целому отрезку равен сумме интегралов по частям.",
      conditions: "Функции интегрируемы на соответствующих отрезках.",
      proof: [
        { t: "p", text: "Свойства следуют из свойств пределов и интегральных сумм." },
        { t: "p", text: "При разбиении отрезка сумма интегралов по частям равна интегралу по объединению." },
      ],
    },
    {
      t: "theorem",
      title: "Оценка определённого интеграла",
      statement: String.raw`Если \(f(x)\le g(x)\) на \([a;b]\), то \(\int_a^b f(x)\,dx\le\int_a^b g(x)\,dx\).`,
      conditions: "Обе функции интегрируемы.",
      proof: [
        { t: "p", text: "Для каждой интегральной суммы слагаемые с f не больше соответствующих слагаемых с g." },
        { t: "p", text: "Переход к пределу сохраняет неравенство." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Площадь под графиком \(y=x^2\) на \([0;2]\)`,
      options: {
        data: [{ fn: "x^2" }],
        xDomain: [0, 2.2],
        yDomain: [0, 4.2],
      },
    },
    {
      t: "p",
      text: "Определённый интеграл применяется для вычисления площадей, объёмов, работы и других величин. Для вычисления используют свойства интеграла и формулу Ньютона–Лейбница.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Определённый интеграл — это число, которое показывает накопленную величину на отрезке.",
    blocks: [
      {
        t: "p",
        text: "Для неотрицательной функции это площадь под графиком. Если функция отрицательна, интеграл учитывает площадь со знаком минус.",
      },
      {
        t: "p",
        text: "Интеграл по отрезку равен сумме интегралов по частям; константу можно выносить за знак интеграла.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\int_0^2 2x\,dx\).`,
      steps: [
        {
          text: String.raw`Первообразная \(x^2\).`,
          why: "Табличная формула.",
        },
        {
          text: String.raw`\(x^2\big|_0^2=4-0=4\).`,
          why: "Подставили пределы.",
        },
      ],
      answer: "4",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\int_0^1(3x^2+2x)\,dx\).`,
      steps: [
        {
          text: String.raw`Первообразная \(x^3+x^2\).`,
          why: "Почленное интегрирование.",
        },
        {
          text: String.raw`\((x^3+x^2)\big|_0^1=2\).`,
          why: "Подставили пределы.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\int_1^2(x^2-1)\,dx\).`,
      steps: [
        {
          text: String.raw`Первообразная \(\frac{x^3}{3}-x\).`,
          why: "Степенная формула и интеграл единицы.",
        },
        {
          text: String.raw`\(\left(\frac83-2\right)-\left(\frac13-1\right)=\frac23+\frac23=\frac43\).`,
          why: "Подставили пределы.",
        },
      ],
      answer: String.raw`\(\frac43\)`,
    },
  ],

  problems: [
    {
      id: "dint-1",
      statement: String.raw`Вычислите \(\int_0^1 2x\,dx\).`,
      hints: [
        String.raw`Первообразная \(x^2\).`,
        String.raw`\(1^2-0^2\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`x^2\big|_0^1=1.` },
      ],
    },
    {
      id: "dint-2",
      statement: String.raw`Вычислите \(\int_0^2 2x\,dx\).`,
      hints: [
        String.raw`Первообразная \(x^2\).`,
        String.raw`\(4-0\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`x^2\big|_0^2=4.` },
      ],
    },
    {
      id: "dint-3",
      statement: String.raw`Вычислите \(\int_0^1 3x^2\,dx\).`,
      hints: [
        String.raw`Первообразная \(x^3\).`,
        String.raw`\(1-0\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`x^3\big|_0^1=1.` },
      ],
    },
    {
      id: "dint-4",
      statement: String.raw`Вычислите \(\int_1^2 2x\,dx\).`,
      hints: [
        String.raw`\(x^2\big|_1^2\).`,
        String.raw`\(4-1=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`x^2\big|_1^2=3.` },
      ],
    },
    {
      id: "dint-5",
      statement: String.raw`Вычислите \(\int_0^1(x^2+1)\,dx\).`,
      hints: [
        String.raw`\(\int x^2\,dx=\frac{x^3}{3}\).`,
        String.raw`\(\frac13+1\).`,
      ],
      answer: String.raw`\(\frac43\)`,
      check: ["4/3", "1.333", "1,333"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac{x^3}{3}+x\right)\Big|_0^1=\frac43.` },
      ],
    },
    {
      id: "dint-6",
      statement: String.raw`Вычислите \(\int_1^2(x^2-1)\,dx\).`,
      hints: [
        String.raw`Первообразная \(\frac{x^3}{3}-x\).`,
        String.raw`\(\left(\frac83-2\right)-\left(\frac13-1\right)\).`,
      ],
      answer: String.raw`\(\frac43\)`,
      check: ["4/3", "1.333", "1,333"],
      solution: [
        { t: "formula", latex: String.raw`\frac43.` },
      ],
    },
    {
      id: "dint-7",
      statement: String.raw`Вычислите \(\int_0^2(x+1)\,dx\).`,
      hints: [
        String.raw`Первообразная \(\frac{x^2}{2}+x\).`,
        String.raw`\(2+2=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac{x^2}{2}+x\right)\Big|_0^2=4.` },
      ],
    },
    {
      id: "dint-8",
      statement: String.raw`Вычислите \(\int_0^2(3x^2-2x)\,dx\).`,
      hints: [
        String.raw`Первообразная \(x^3-x^2\).`,
        String.raw`\((8-4)-0=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`(x^3-x^2)\big|_0^2=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Меняют пределы интегрирования без смены знака.",
    "Забывают подставить нижний предел и вычесть его.",
    "Считают, что интеграл отрицательной функции автоматически отрицателен без учёта площади.",
    "Не учитывают, что формула Ньютона–Лейбница требует непрерывности.",
    "Путают определённый интеграл с неопределённым и оставляют +C.",
    "Неверно расставляют пределы в первообразной.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Свойство", "Формула"],
    rows: [
      ["Нулевой отрезок", String.raw`\(\int_a^a f=0\)`],
      ["Перестановка", String.raw`\(\int_a^b f=-\int_b^a f\)`],
      ["Сумма", String.raw`\(\int(f\pm g)=\int f\pm\int g\)`],
      ["Множитель", String.raw`\(\int kf=k\int f\)`],
      ["Аддитивность", String.raw`\(\int_a^b=\int_a^c+\int_c^b\)`],
      ["Оценка", String.raw`\(f\le g\Rightarrow\int f\le\int g\)`],
      ["Единица", String.raw`\(\int_a^b 1\,dx=b-a\)`],
      ["Ньютон–Лейбниц", String.raw`\(\int_a^b f=F(b)-F(a)\)`],
    ],
  },

  cards: [
    {
      id: "dint-card-1",
      front: String.raw`Что такое \(\int_a^b f(x)\,dx\)?`,
      back: "Предел интегральных сумм; для f ≥ 0 — площадь под графиком.",
    },
    {
      id: "dint-card-2",
      front: String.raw`Чему равно \(\int_a^a f(x)\,dx\)?`,
      back: "0.",
    },
    {
      id: "dint-card-3",
      front: String.raw`Как поменять пределы интегрирования?`,
      back: "Поменять местами и изменить знак интеграла.",
    },
  ],

  related: ["math-int-antiderivative", "math-int-newton-leibniz", "math-int-area"],
};
