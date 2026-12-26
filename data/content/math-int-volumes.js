/* ============================================================
   Тема «Объёмы тел вращения».
   Раздел: Первообразная и интеграл (математика).
   ============================================================ */

export default {
  id: "math-int-volumes",

  theory: [
    { t: "h", text: "Тела вращения" },
    {
      t: "definition",
      term: "Тело вращения",
      text: "Фигура, полученная вращением плоской области вокруг прямой — оси вращения.",
    },
    {
      t: "formula",
      latex: String.raw`V_x=\pi\int_a^b f^2(x)\,dx`,
      caption: "Вращение вокруг оси Ox",
      variables: String.raw`\(f(x)\ge0\) на \([a;b]\).`,
      conditions: "f непрерывна и неотрицательна.",
      example: String.raw`\(y=x\) на \([0;2]\): \(V=\frac{8\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_y=\pi\int_c^d x^2(y)\,dy`,
      caption: "Вращение вокруг оси Oy",
      variables: String.raw`\(x(y)\ge0\) на \([c;d]\).`,
      conditions: "x(y) непрерывна и неотрицательна.",
      example: String.raw`\(x=y\) на \([0;2]\): \(V=\frac{8\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_x=\pi\int_a^b\left(f^2(x)-g^2(x)\right)\,dx`,
      caption: "Вращение области между графиками вокруг Ox",
      variables: String.raw`\(f(x)\ge g(x)\ge0\).`,
      conditions: "Внутренняя область между кривыми.",
      example: String.raw`Между \(y=2\) и \(y=1\) на \([0;3]\): \(V=9\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_y=\pi\int_c^d\left(x_2^2(y)-x_1^2(y)\right)\,dy`,
      caption: "Вращение области между графиками вокруг Oy",
      variables: String.raw`\(x_2(y)\ge x_1(y)\ge0\).`,
      conditions: "Вращение вокруг оси Oy.",
      example: String.raw`Между \(x=2\) и \(x=1\) на \([0;3]\): \(V=9\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_y=2\pi\int_a^b xf(x)\,dx`,
      caption: "Метод цилиндрических оболочек",
      variables: String.raw`\(f(x)\ge0\).`,
      conditions: "Вращение вокруг оси Oy.",
      example: String.raw`\(y=x\) на \([0;2]\): \(V=2\pi\int_0^2 x^2\,dx=\frac{16\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`V=\frac43\pi R^3`,
      caption: "Объём шара",
      variables: String.raw`\(R\) — радиус.`,
      conditions: "Шар радиуса R.",
      example: String.raw`\(R=3\): \(V=36\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`V=\frac13\pi R^2H`,
      caption: "Объём конуса",
      variables: String.raw`\(R\) — радиус основания, \(H\) — высота.`,
      conditions: "Круговой конус.",
      example: String.raw`\(R=3\), \(H=4\): \(V=12\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`V=\pi R^2H`,
      caption: "Объём цилиндра",
      variables: String.raw`\(R\) — радиус, \(H\) — высота.`,
      conditions: "Круговой цилиндр.",
      example: String.raw`\(R=2\), \(H=5\): \(V=20\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`V=\pi\int_{-R}^{R}(R^2-x^2)\,dx`,
      caption: "Шар как тело вращения",
      variables: String.raw`\(R\) — радиус.`,
      conditions: String.raw`Вращение полукруга \(y=\sqrt{R^2-x^2}\) вокруг Ox.`,
      example: String.raw`При \(R=2\): \(V=\frac{32\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`V=\pi\int_0^H\left(\frac{R}{H}x\right)^2dx`,
      caption: "Конус как тело вращения",
      variables: String.raw`\(R\) — радиус основания, \(H\) — высота.`,
      conditions: String.raw`Вращение прямой \(y=\frac R H x\) вокруг Ox.`,
      example: String.raw`\(R=2\), \(H=3\): \(V=4\pi\).`,
    },
    {
      t: "theorem",
      title: "Объём тела вращения вокруг оси Ox",
      statement: String.raw`Если \(f(x)\ge0\) непрерывна на \([a;b]\), то \(V_x=\pi\int_a^b f^2(x)\,dx\).`,
      conditions: "f неотрицательна.",
      proof: [
        { t: "p", text: "Сечение тела плоскостью, перпендикулярной Ox, — круг радиуса f(x)." },
        { t: "p", text: "Площадь сечения равна πf²(x); интегрирование площадей сечений даёт объём." },
      ],
    },
    {
      t: "theorem",
      title: "Объём тела вращения вокруг оси Oy",
      statement: String.raw`Если \(x(y)\ge0\) непрерывна на \([c;d]\), то \(V_y=\pi\int_c^d x^2(y)\,dy\).`,
      conditions: "x(y) неотрицательна.",
      proof: [
        { t: "p", text: "Сечение плоскостью, перпендикулярной Oy, — круг радиуса x(y)." },
        { t: "p", text: "Объём получается интегрированием площадей этих сечений по y." },
      ],
    },
    {
      t: "theorem",
      title: "Объём шара",
      statement: String.raw`Объём шара радиуса R равен \(\frac43\pi R^3\).`,
      conditions: "R > 0.",
      proof: [
        { t: "p", text: String.raw`Шар — тело вращения полукруга \(y=\sqrt{R^2-x^2}\) вокруг Ox.` },
        { t: "formula", latex: String.raw`V=\pi\int_{-R}^{R}(R^2-x^2)\,dx=\frac43\pi R^3.` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Полукруг \(y=\sqrt{4-x^2}\), вращение которого даёт шар`,
      options: {
        data: [{ fn: "sqrt(4-x^2)" }],
        xDomain: [-2.2, 2.2],
        yDomain: [0, 2.2],
      },
    },
    {
      t: "p",
      text: "Объёмы тел вращения применяются для вычисления объёмов шара, конуса, цилиндра и более сложных фигур. Важно правильно указать ось вращения и радиусы сечений.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "При вращении графика вокруг оси получается тело; его объём находят через интеграл от площади круговых сечений.",
    blocks: [
      {
        t: "p",
        text: String.raw`Вокруг оси Ox: \(V=\pi\int_a^b f^2(x)dx\). Вокруг оси Oy: \(V=\pi\int_c^d x^2(y)dy\).`,
      },
      {
        t: "p",
        text: "Если вращается область между двумя графиками, вычитают объём внутренней части.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите объём тела, полученного вращением \(y=x\) на \([0;2]\) вокруг оси Ox.`,
      steps: [
        {
          text: String.raw`\(V=\pi\int_0^2 x^2\,dx\).`,
          why: "Формула объёма.",
        },
        {
          text: String.raw`\(V=\pi\cdot\frac{x^3}{3}\big|_0^2=\frac{8\pi}{3}\).`,
          why: "Подстановка.",
        },
      ],
      answer: String.raw`\(\frac{8\pi}{3}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите объём тела, полученного вращением \(y=\sqrt x\) на \([0;4]\) вокруг оси Ox.`,
      steps: [
        {
          text: String.raw`\(V=\pi\int_0^4 x\,dx\).`,
          why: "Квадрат функции равен x.",
        },
        {
          text: String.raw`\(V=\pi\cdot\frac{x^2}{2}\big|_0^4=8\pi\).`,
          why: "Подстановка.",
        },
      ],
      answer: String.raw`\(8\pi\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Найдите объём шара радиуса 3.",
      steps: [
        {
          text: String.raw`\(V=\frac43\pi R^3\).`,
          why: "Формула шара.",
        },
        {
          text: String.raw`\(V=\frac43\pi\cdot27=36\pi\).`,
          why: "Подстановка R = 3.",
        },
      ],
      answer: String.raw`\(36\pi\)`,
    },
  ],

  problems: [
    {
      id: "volrot-1",
      statement: String.raw`Найдите объём тела вращения \(y=x\) на \([0;1]\) вокруг оси Ox.`,
      hints: [
        String.raw`\(V=\pi\int_0^1 x^2\,dx\).`,
        String.raw`\(\frac{\pi}{3}\).`,
      ],
      answer: String.raw`\(\frac{\pi}{3}\)`,
      check: ["pi/3", "π/3"],
      solution: [
        { t: "formula", latex: String.raw`V=\pi\cdot\frac13=\frac{\pi}{3}.` },
      ],
    },
    {
      id: "volrot-2",
      statement: String.raw`Найдите объём тела вращения \(y=x\) на \([0;2]\) вокруг оси Ox.`,
      hints: [
        String.raw`\(V=\pi\int_0^2 x^2\,dx\).`,
        String.raw`\(\frac{8\pi}{3}\).`,
      ],
      answer: String.raw`\(\frac{8\pi}{3}\)`,
      check: ["8pi/3", "8π/3"],
      solution: [
        { t: "formula", latex: String.raw`V=\frac{8\pi}{3}.` },
      ],
    },
    {
      id: "volrot-3",
      statement: String.raw`Найдите объём тела вращения \(y=\sqrt x\) на \([0;4]\) вокруг оси Ox.`,
      hints: [
        String.raw`\(V=\pi\int_0^4 x\,dx\).`,
        String.raw`\(8\pi\).`,
      ],
      answer: String.raw`\(8\pi\)`,
      check: ["8pi", "8π"],
      solution: [
        { t: "formula", latex: String.raw`V=8\pi.` },
      ],
    },
    {
      id: "volrot-4",
      statement: String.raw`Найдите объём тела вращения \(y=2\) на \([0;3]\) вокруг оси Ox.`,
      hints: [
        String.raw`\(V=\pi\int_0^3 4\,dx\).`,
        String.raw`\(12\pi\).`,
      ],
      answer: String.raw`\(12\pi\)`,
      check: ["12pi", "12π"],
      solution: [
        { t: "formula", latex: String.raw`V=12\pi.` },
      ],
    },
    {
      id: "volrot-5",
      statement: String.raw`Найдите объём тела вращения \(y=\frac1x\) на \([1;2]\) вокруг оси Ox.`,
      hints: [
        String.raw`\(V=\pi\int_1^2\frac{dx}{x^2}\).`,
        String.raw`\(V=\pi\left(-\frac1x\right)\big|_1^2=\frac\pi2\).`,
      ],
      answer: String.raw`\(\frac{\pi}{2}\)`,
      check: ["pi/2", "π/2"],
      solution: [
        { t: "formula", latex: String.raw`V=\frac{\pi}{2}.` },
      ],
    },
    {
      id: "volrot-6",
      statement: "Найдите объём шара радиуса 2.",
      hints: [
        String.raw`\(V=\frac43\pi R^3\).`,
        String.raw`\(\frac{32\pi}{3}\).`,
      ],
      answer: String.raw`\(\frac{32\pi}{3}\)`,
      check: ["32pi/3", "32π/3"],
      solution: [
        { t: "formula", latex: String.raw`V=\frac{32\pi}{3}.` },
      ],
    },
    {
      id: "volrot-7",
      statement: "Найдите объём конуса с радиусом основания 3 и высотой 4.",
      hints: [
        String.raw`\(V=\frac13\pi R^2H\).`,
        String.raw`\(\frac13\pi\cdot9\cdot4=12\pi\).`,
      ],
      answer: String.raw`\(12\pi\)`,
      check: ["12pi", "12π"],
      solution: [
        { t: "formula", latex: String.raw`V=12\pi.` },
      ],
    },
    {
      id: "volrot-8",
      statement: String.raw`Найдите объём тела вращения \(y=\sqrt x\) на \([0;9]\) вокруг оси Ox.`,
      hints: [
        String.raw`\(V=\pi\int_0^9 x\,dx\).`,
        String.raw`\(\frac{81\pi}{2}\).`,
      ],
      answer: String.raw`\(\frac{81\pi}{2}\)`,
      check: ["81pi/2", "81π/2"],
      solution: [
        { t: "formula", latex: String.raw`V=\frac{81\pi}{2}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают возвести функцию в квадрат под интегралом.",
    "Путают вращение вокруг Ox и Oy.",
    String.raw`При вращении области между графиками вычитают не квадраты, а сами функции.`,
    "Не проверяют неотрицательность функции на отрезке.",
    "Ошибаются в первообразной при вычислении объёма.",
    "Забывают умножить на π или теряют множитель 1/3 в формулах конуса и шара.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Тело", "Формула"],
    rows: [
      ["Вокруг Ox", String.raw`\(V=\pi\int_a^b f^2(x)\,dx\)`],
      ["Вокруг Oy", String.raw`\(V=\pi\int_c^d x^2(y)\,dy\)`],
      ["Между графиками", String.raw`\(V=\pi\int_a^b(f^2-g^2)\,dx\)`],
      ["Оболочки", String.raw`\(V=2\pi\int_a^b xf(x)\,dx\)`],
      ["Шар", String.raw`\(V=\frac43\pi R^3\)`],
      ["Конус", String.raw`\(V=\frac13\pi R^2H\)`],
      ["Цилиндр", String.raw`\(V=\pi R^2H\)`],
      ["Полукруг", String.raw`\(y=\sqrt{R^2-x^2}\)`],
    ],
  },

  cards: [
    {
      id: "volrot-card-1",
      front: "Формула объёма вращения вокруг оси Ox?",
      back: "V = π∫ₐᵇ f²(x) dx.",
    },
    {
      id: "volrot-card-2",
      front: "Чему равен объём шара радиуса R?",
      back: "4πR³/3.",
    },
    {
      id: "volrot-card-3",
      front: "Как найти объём между двумя графиками при вращении?",
      back: "π∫(f² − g²) dx, где f — внешний график.",
    },
  ],

  related: ["math-int-definite", "math-int-newton-leibniz", "math-int-area"],
};
