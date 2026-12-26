/* ============================================================
   Тема «Линейная и квадратичная функции».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-linear-quad",

  theory: [
    { t: "h", text: "Линейная функция" },
    {
      t: "definition",
      term: "Линейная функция",
      text: String.raw`Функция вида \(y=kx+b\), где \(k\) и \(b\) — числа.`,
    },
    {
      t: "formula",
      latex: String.raw`y=kx+b`,
      caption: "Линейная функция",
      variables: String.raw`\(k\) — угловой коэффициент, \(b\) — свободный член.`,
      conditions: String.raw`При \(k\ne0\) график — наклонная прямая.`,
      example: String.raw`\(y=2x+1\).`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{y_2-y_1}{x_2-x_1}`,
      caption: "Угловой коэффициент по двум точкам",
      variables: String.raw`\((x_1;y_1)\), \((x_2;y_2)\) — точки прямой.`,
      conditions: String.raw`\(x_1\ne x_2\).`,
      example: String.raw`Через (1;3) и (3;7): \(k=\frac{7-3}{3-1}=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`x=-\frac{b}{k},\quad k\ne0`,
      caption: "Нуль линейной функции",
      variables: String.raw`\(k\ne0\).`,
      conditions: "Точка пересечения с осью Ox.",
      example: String.raw`\(y=2x-6\Rightarrow x=3\).`,
    },
    {
      t: "p",
      text: "При k > 0 линейная функция возрастает, при k < 0 — убывает. При k = 0 график — горизонтальная прямая y = b.",
    },
    {
      t: "theorem",
      title: "Монотонность линейной функции",
      statement: String.raw`Функция \(y=kx+b\) возрастает при \(k>0\) и убывает при \(k<0\).`,
      conditions: String.raw`\(k\ne0\).`,
      proof: [
        { t: "formula", latex: String.raw`f(x_2)-f(x_1)=k(x_2-x_1).` },
        { t: "p", text: String.raw`Если \(x_2>x_1\) и \(k>0\), разность положительна — функция возрастает. При \(k<0\) разность отрицательна — функция убывает.` },
      ],
    },
    {
      t: "graph",
      title: String.raw`График линейной функции \(y=2x+1\)`,
      options: {
        data: [{ fn: "2*x+1" }],
        xDomain: [-3, 3],
        yDomain: [-5, 8],
      },
    },
    { t: "h", text: "Квадратичная функция" },
    {
      t: "definition",
      term: "Квадратичная функция",
      text: String.raw`Функция вида \(y=ax^2+bx+c\), где \(a\ne0\). Её график — парабола.`,
    },
    {
      t: "formula",
      latex: String.raw`y=ax^2+bx+c,\quad a\ne0`,
      caption: "Квадратичная функция",
      variables: String.raw`\(a,b,c\) — числа.`,
      conditions: String.raw`При \(a>0\) ветви параболы направлены вверх, при \(a<0\) — вниз.`,
      example: String.raw`\(y=x^2-4x+3\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_0=-\frac{b}{2a}`,
      caption: "Абсцисса вершины параболы",
      variables: String.raw`\(a\ne0\).`,
      conditions: "Ось симметрии параболы x = x₀.",
      example: String.raw`Для \(y=x^2-4x+3\): \(x_0=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`y_0=ax_0^2+bx_0+c=\frac{4ac-b^2}{4a}`,
      caption: "Ордината вершины",
      variables: String.raw`\(a\ne0\).`,
      conditions: "Значение функции в вершине.",
      example: String.raw`Для \(y=x^2-4x+3\): \(y_0=-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=a(x-x_0)^2+y_0`,
      caption: "Вершинная форма",
      variables: String.raw`\((x_0;y_0)\) — вершина.`,
      conditions: "Удобна для построения графика и исследования.",
      example: String.raw`\(x^2-4x+3=(x-2)^2-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`D=b^2-4ac`,
      caption: "Дискриминант",
      variables: String.raw`\(a\ne0\).`,
      conditions: "Определяет число нулей квадратичной функции.",
      example: String.raw`Для \(x^2-4x+3\): \(D=16-12=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_{1,2}=\frac{-b\pm\sqrt D}{2a},\quad D\ge0`,
      caption: "Нули квадратичной функции",
      variables: String.raw`\(a\ne0\).`,
      conditions: String.raw`При \(D<0\) действительных нулей нет.`,
      example: String.raw`\(x^2-4x+3=0\Rightarrow x=1,\ x=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca`,
      caption: "Теорема Виета",
      variables: String.raw`\(x_1,x_2\) — нули функции.`,
      conditions: String.raw`\(D\ge0\).`,
      example: String.raw`\(x^2-4x+3=0\): сумма 4, произведение 3.`,
    },
    {
      t: "formula",
      latex: String.raw`ax^2+bx+c=a(x-x_1)(x-x_2)`,
      caption: "Разложение квадратичной функции",
      variables: String.raw`\(x_1,x_2\) — нули.`,
      conditions: String.raw`\(D\ge0\).`,
      example: String.raw`\(x^2-4x+3=(x-1)(x-3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`a>0:\ f\downarrow\ (-\infty;x_0],\quad f\uparrow\ [x_0;+\infty)`,
      caption: "Монотонность при a > 0",
      variables: String.raw`\(x_0=-\frac{b}{2a}\).`,
      conditions: "Вершина — точка минимума.",
      example: String.raw`\(y=x^2\) убывает на \((-\infty;0]\), возрастает на \([0;+\infty)\).`,
    },
    {
      t: "formula",
      latex: String.raw`a<0:\ f\uparrow\ (-\infty;x_0],\quad f\downarrow\ [x_0;+\infty)`,
      caption: "Монотонность при a < 0",
      variables: String.raw`\(x_0=-\frac{b}{2a}\).`,
      conditions: "Вершина — точка максимума.",
      example: String.raw`\(y=-x^2\) возрастает на \((-\infty;0]\), убывает на \([0;+\infty)\).`,
    },
    {
      t: "theorem",
      title: "Вершина параболы",
      statement: String.raw`График функции \(y=ax^2+bx+c\) имеет вершину с абсциссой \(x_0=-\frac b{2a}\); функция представима в виде \(y=a(x-x_0)^2+y_0\).`,
      conditions: String.raw`\(a\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Выделим полный квадрат: \(ax^2+bx+c=a\left(x+\frac b{2a}\right)^2+\frac{4ac-b^2}{4a}\).` },
        { t: "p", text: String.raw`Следовательно, вершина имеет координаты \(x_0=-\frac b{2a}\), \(y_0=\frac{4ac-b^2}{4a}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Число нулей квадратичной функции",
      statement: String.raw`При \(D>0\) два нуля, при \(D=0\) один, при \(D<0\) действительных нулей нет.`,
      conditions: String.raw`\(a\ne0\), \(D=b^2-4ac\).`,
      proof: [
        { t: "p", text: String.raw`Нули — корни уравнения \(ax^2+bx+c=0\).` },
        { t: "p", text: String.raw`По формуле корней число действительных корней определяется знаком дискриминанта.` },
      ],
    },
    {
      t: "graph",
      title: String.raw`График \(y=x^2-4x+3\) с вершиной и нулями`,
      options: {
        data: [
          { fn: "x^2-4*x+3" },
          { points: [[1, 0], [3, 0], [2, -1]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-1, 5],
        yDomain: [-2, 8],
      },
    },
    {
      t: "p",
      text: "Линейная и квадратичная функции применяются в задачах на движение, площадь, оптимизацию и исследование графиков. Для параболы полезно сразу находить вершину, ось симметрии и нули.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Линейная функция — прямая, квадратичная — парабола.",
    blocks: [
      {
        t: "p",
        text: "В y = kx + b число k задаёт наклон, а b — точку пересечения с осью y. Если k > 0, прямая идёт вверх; если k < 0 — вниз.",
      },
      {
        t: "p",
        text: "У параболы y = ax² + bx + c вершина находится при x = −b/(2a). Если a > 0, ветви вверх, если a < 0 — вниз.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите угловой коэффициент прямой через точки \((1;3)\) и \((3;7)\).`,
      steps: [
        {
          text: String.raw`\(k=\frac{y_2-y_1}{x_2-x_1}\).`,
          why: "Формула углового коэффициента.",
        },
        {
          text: String.raw`\(k=\frac{7-3}{3-1}=\frac42=2\).`,
          why: "Подставили координаты.",
        },
      ],
      answer: "2",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите вершину и нули функции \(y=x^2-4x+3\).`,
      steps: [
        {
          text: String.raw`\(x_0=-\frac{-4}{2}=2\), \(y_0=4-8+3=-1\).`,
          why: "Координаты вершины.",
        },
        {
          text: String.raw`\(x^2-4x+3=0\Rightarrow (x-1)(x-3)=0\Rightarrow x=1,\ x=3\).`,
          why: "Нашли нули функции.",
        },
      ],
      answer: String.raw`вершина \((2;-1)\), нули \(1\) и \(3\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите множество значений функции \(y=x^2-4x+5\).`,
      steps: [
        {
          text: String.raw`\(y=(x-2)^2+1\).`,
          why: "Выделили полный квадрат.",
        },
        {
          text: String.raw`\((x-2)^2\ge0\), поэтому \(y\ge1\).`,
          why: "Квадрат неотрицателен.",
        },
      ],
      answer: String.raw`\([1;+\infty)\)`,
    },
  ],

  problems: [
    {
      id: "func-1",
      statement: String.raw`Найдите значение функции \(y=3x-2\) при \(x=5\).`,
      hints: [
        "Подставьте x = 5.",
        String.raw`\(3\cdot5-2\).`,
      ],
      answer: "13",
      check: ["13"],
      solution: [
        { t: "formula", latex: String.raw`y=3\cdot5-2=13.` },
      ],
    },
    {
      id: "func-2",
      statement: String.raw`Найдите угловой коэффициент прямой, проходящей через точки \((1;3)\) и \((3;7)\).`,
      hints: [
        String.raw`\(k=\frac{y_2-y_1}{x_2-x_1}\).`,
        String.raw`\(\frac{7-3}{3-1}\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`k=\frac{7-3}{3-1}=2.` },
      ],
    },
    {
      id: "func-3",
      statement: String.raw`Найдите нуль функции \(y=2x-6\).`,
      hints: [
        "Нуль функции — решение уравнения y = 0.",
        String.raw`\(2x-6=0\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`2x-6=0\Rightarrow x=3.` },
      ],
    },
    {
      id: "func-4",
      statement: String.raw`Найдите абсциссу вершины параболы \(y=x^2-4x+3\).`,
      hints: [
        String.raw`\(x_0=-\frac{b}{2a}\).`,
        String.raw`\(x_0=\frac42=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`x_0=-\frac{-4}{2}=2.` },
      ],
    },
    {
      id: "func-5",
      statement: String.raw`Найдите нули функции \(y=x^2-4x+3\).`,
      hints: [
        "Решите уравнение x² − 4x + 3 = 0.",
        String.raw`\((x-1)(x-3)=0\).`,
      ],
      answer: "1; 3",
      check: ["1,3", "1; 3", "1 и 3", "3, 1", "3; 1"],
      solution: [
        { t: "formula", latex: String.raw`x^2-4x+3=0\Rightarrow x=1,\ x=3.` },
      ],
    },
    {
      id: "func-6",
      statement: String.raw`Найдите ординату вершины параболы \(y=x^2-6x+5\).`,
      hints: [
        String.raw`\(x_0=3\).`,
        String.raw`\(y_0=9-18+5\).`,
      ],
      answer: "−4",
      check: ["-4", "−4"],
      solution: [
        { t: "formula", latex: String.raw`x_0=3,\quad y_0=9-18+5=-4.` },
      ],
    },
    {
      id: "func-7",
      statement: String.raw`Найдите наименьшее значение функции \(y=x^2-2x+3\).`,
      hints: [
        String.raw`Вершина при \(x=1\).`,
        String.raw`\(y(1)=1-2+3\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`y=(x-1)^2+2\Rightarrow y_{\min}=2.` },
      ],
    },
    {
      id: "func-8",
      statement: String.raw`Найдите наименьшее значение функции \(y=x^2-4x+5\).`,
      hints: [
        String.raw`Вершина при \(x=2\).`,
        String.raw`\(y(2)=4-8+5\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`y=(x-2)^2+1\Rightarrow y_{\min}=1.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают \(k\) и \(b\): \(k\) — угловой коэффициент, \(b\) — пересечение с осью Oy.`,
    String.raw`Ошибаются в знаке при вычислении \(x_0=-\frac b{2a}\).`,
    "Считают, что направление ветвей зависит от b или c, а не от a.",
    "Путают знак дискриминанта с числом нулей.",
    String.raw`Переворачивают формулу углового коэффициента: \(\frac{x_2-x_1}{y_2-y_1}\).`,
    "Берут абсциссу вершины вместо ординаты или наоборот.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Функция", "Формула"],
    rows: [
      ["Линейная", String.raw`\(y=kx+b\)`],
      ["Угловой коэффициент", String.raw`\(k=\frac{y_2-y_1}{x_2-x_1}\)`],
      ["Нуль линейной", String.raw`\(x=-\frac bk\)`],
      ["Квадратичная", String.raw`\(y=ax^2+bx+c\)`],
      ["Вершина", String.raw`\(x_0=-\frac b{2a}\)`],
      ["Ордината вершины", String.raw`\(y_0=\frac{4ac-b^2}{4a}\)`],
      ["Дискриминант", String.raw`\(D=b^2-4ac\)`],
      ["Нули", String.raw`\(x_{1,2}=\frac{-b\pm\sqrt D}{2a}\)`],
      ["Виета", String.raw`\(x_1+x_2=-\frac ba\), \(x_1x_2=\frac ca\)`],
    ],
  },

  cards: [
    {
      id: "func-card-1",
      front: String.raw`Что означает \(k\) в \(y=kx+b\)?`,
      back: "Угловой коэффициент — задаёт наклон и направление прямой.",
    },
    {
      id: "func-card-2",
      front: "Формула абсциссы вершины параболы?",
      back: "x₀ = −b/(2a).",
    },
    {
      id: "func-card-3",
      front: "Когда парабола направлена ветвями вверх?",
      back: "Когда a > 0.",
    },
  ],

  related: ["math-func-def", "math-func-properties", "math-func-transforms"],
};
