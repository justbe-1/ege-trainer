/* ============================================================
   Тема «Векторы на плоскости».
   Раздел: Векторы и координаты (математика).
   ============================================================ */

export default {
  id: "math-vec-operations",

  theory: [
    { t: "h", text: "Понятие вектора" },
    {
      t: "definition",
      term: "Вектор",
      text: "Направленный отрезок; характеризуется длиной и направлением.",
    },
    {
      t: "definition",
      term: "Нулевой вектор",
      text: "Вектор, начало и конец которого совпадают; его длина равна нулю.",
    },
    {
      t: "definition",
      term: "Коллинеарные векторы",
      text: "Векторы, лежащие на одной прямой или на параллельных прямых.",
    },
    {
      t: "formula",
      latex: String.raw`\vec a=(x;y)`,
      caption: "Координаты вектора",
      variables: String.raw`\(x,y\) — координаты.`,
      conditions: "Вектор задан в координатной плоскости.",
      example: String.raw`\(\vec a(2;3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`-\vec a=(-x;-y)`,
      caption: "Противоположный вектор",
      variables: String.raw`\(\vec a=(x;y)\).`,
      conditions: "Имеет ту же длину, противоположное направление.",
      example: String.raw`\(\vec a(2;3)\Rightarrow-\vec a(-2;-3)\).`,
    },
    { t: "h", text: "Сложение и вычитание" },
    {
      t: "formula",
      latex: String.raw`\vec a+\vec b=(x_1+x_2;\ y_1+y_2)`,
      caption: "Сумма векторов",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Сложение покоординатное.",
      example: String.raw`\((2;3)+(1;4)=(3;7)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a-\vec b=(x_1-x_2;\ y_1-y_2)`,
      caption: "Разность векторов",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Вычитание покоординатное.",
      example: String.raw`\((5;2)-(1;2)=(4;0)\).`,
    },
    {
      t: "formula",
      latex: String.raw`|\vec a+\vec b|\le|\vec a|+|\vec b|`,
      caption: "Неравенство треугольника",
      variables: String.raw`\(\vec a,\vec b\) — векторы.`,
      conditions: "Равенство достигается для сонаправленных векторов.",
      example: String.raw`Длина суммы не превосходит суммы длин.`,
    },
    { t: "h", text: "Умножение на число и длина" },
    {
      t: "formula",
      latex: String.raw`k\vec a=(kx;\ ky)`,
      caption: "Умножение на число",
      variables: String.raw`\(k\) — число.`,
      conditions: "При k > 0 направление сохраняется, при k < 0 — меняется.",
      example: String.raw`\(2(2;5)=(4;10)\).`,
    },
    {
      t: "formula",
      latex: String.raw`|\vec a|=\sqrt{x^2+y^2}`,
      caption: "Длина вектора",
      variables: String.raw`\(\vec a=(x;y)\).`,
      conditions: "Длина неотрицательна.",
      example: String.raw`\(|(3;4)|=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a=k\vec b`,
      caption: "Коллинеарность",
      variables: String.raw`\(k\) — число.`,
      conditions: "Векторы коллинеарны.",
      example: String.raw`\((2;3)\) и \((4;6)\): k=2.`,
    },
    {
      t: "formula",
      latex: String.raw`x_1y_2=x_2y_1`,
      caption: "Коллинеарность в координатах",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Оба вектора ненулевые.",
      example: String.raw`\((2;3)\) и \((x;6)\): \(2\cdot6=3x\Rightarrow x=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec e=\frac{\vec a}{|\vec a|}`,
      caption: "Единичный вектор",
      variables: String.raw`\(\vec a\ne0\).`,
      conditions: "Сонаправлен с a и имеет длину 1.",
      example: String.raw`Для \((3;4)\): \(\vec e=(0{,}6;0{,}8)\).`,
    },
    {
      t: "theorem",
      title: "Правило сложения векторов",
      statement: "Сумма векторов находится по правилу треугольника или параллелограмма; в координатах складываются соответствующие координаты.",
      conditions: "Векторы заданы.",
      proof: [
        { t: "p", text: "Если вектор b отложить от конца вектора a, то вектор из начала a в конец b — сумма." },
        { t: "p", text: "В координатах проекции суммы равны суммам проекций." },
      ],
    },
    {
      t: "theorem",
      title: "Свойства умножения на число",
      statement: "Умножение вектора на число покоординатно; длина умножается на модуль числа.",
      conditions: "k — число.",
      proof: [
        { t: "p", text: "Координаты вектора умножаются на k." },
        { t: "p", text: String.raw`\(|k\vec a|=\sqrt{(kx)^2+(ky)^2}=|k||\vec a|\).` },
      ],
    },
    {
      t: "theorem",
      title: "Длина вектора",
      statement: String.raw`\(|\vec a|=\sqrt{x^2+y^2}\).`,
      conditions: "Вектор задан координатами.",
      proof: [
        { t: "p", text: "Вектор является гипотенузой прямоугольного треугольника с катетами |x| и |y|." },
        { t: "p", text: "По теореме Пифагора получаем формулу." },
      ],
    },
    {
      t: "svg",
      title: "Сложение векторов по правилу треугольника",
      caption: "Вектор a + b соединяет начало a с концом b.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сложение векторов">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="2" fill="none" marker-end="url(#arr)">
    <line x1="70" y1="210" x2="240" y2="120"/>
    <line x1="240" y1="120" x2="430" y2="210"/>
    <line x1="70" y1="210" x2="430" y2="210" stroke-dasharray="0"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="145" y="150">a</text>
    <text x="340" y="150">b</text>
    <text x="245" y="232">a + b</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Векторы используются в физике, геометрии и координатном методе. Важно различать координаты вектора и координаты точки, а также помнить, что при умножении на отрицательное число направление меняется.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Вектор — стрелка с длиной и направлением; координаты складываются и вычитаются покоординатно.",
    blocks: [
      {
        t: "p",
        text: "Сумма (2;3) и (1;4) равна (3;7). Разность (5;2) и (1;2) равна (4;0). Умножение на 2 удваивает обе координаты.",
      },
      {
        t: "p",
        text: "Длина вектора — корень из суммы квадратов координат: для (3;4) это 5.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Даны векторы \(\vec a(2;3)\) и \(\vec b(1;4)\). Найдите сумму.`,
      steps: [
        {
          text: String.raw`\(\vec a+\vec b=(x_1+x_2;y_1+y_2)\).`,
          why: "Покоординатное сложение.",
        },
        {
          text: String.raw`\((2+1;3+4)=(3;7)\).`,
          why: "Подставили координаты.",
        },
      ],
      answer: String.raw`\((3;7)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите длину вектора \(\vec a(3;4)\).`,
      steps: [
        {
          text: String.raw`\(|\vec a|=\sqrt{x^2+y^2}\).`,
          why: "Формула длины.",
        },
        {
          text: String.raw`\(\sqrt{9+16}=5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Векторы \(\vec a(2;3)\) и \(\vec b(x;6)\) коллинеарны. Найдите \(x\).`,
      steps: [
        {
          text: String.raw`\(x_1y_2=x_2y_1\).`,
          why: "Условие коллинеарности.",
        },
        {
          text: String.raw`\(2\cdot6=3x\Rightarrow x=4\).`,
          why: "Вычисление.",
        },
      ],
      answer: "4",
    },
  ],

  problems: [
    {
      id: "veco-1",
      statement: String.raw`Даны векторы \(\vec a(2;3)\) и \(\vec b(1;4)\). Найдите \(\vec a+\vec b\).`,
      hints: [
        String.raw`\((x_1+x_2;y_1+y_2)\).`,
        String.raw`\((3;7)\).`,
      ],
      answer: String.raw`\((3;7)\)`,
      check: ["(3;7)", "3;7"],
      solution: [
        { t: "formula", latex: String.raw`\vec a+\vec b=(3;7).` },
      ],
    },
    {
      id: "veco-2",
      statement: String.raw`Даны векторы \(\vec a(5;2)\) и \(\vec b(1;2)\). Найдите \(\vec a-\vec b\).`,
      hints: [
        String.raw`\((x_1-x_2;y_1-y_2)\).`,
        String.raw`\((4;0)\).`,
      ],
      answer: String.raw`\((4;0)\)`,
      check: ["(4;0)", "4;0"],
      solution: [
        { t: "formula", latex: String.raw`\vec a-\vec b=(4;0).` },
      ],
    },
    {
      id: "veco-3",
      statement: String.raw`Дан вектор \(\vec a(2;-1)\). Найдите \(3\vec a\).`,
      hints: [
        String.raw`\(k\vec a=(kx;ky)\).`,
        String.raw`\((6;-3)\).`,
      ],
      answer: String.raw`\((6;-3)\)`,
      check: ["(6;-3)", "(6,-3)", "(6;−3)"],
      solution: [
        { t: "formula", latex: String.raw`3\vec a=(6;-3).` },
      ],
    },
    {
      id: "veco-4",
      statement: String.raw`Найдите длину вектора \(\vec a(6;8)\).`,
      hints: [
        String.raw`\(|\vec a|=\sqrt{x^2+y^2}\).`,
        String.raw`\(\sqrt{36+64}=10\).`,
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`|\vec a|=10.` },
      ],
    },
    {
      id: "veco-5",
      statement: String.raw`Найдите длину вектора \(\vec a(3;4)\).`,
      hints: [
        String.raw`\(\sqrt{9+16}\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`|\vec a|=5.` },
      ],
    },
    {
      id: "veco-6",
      statement: String.raw`Векторы \(\vec a(2;3)\) и \(\vec b(x;6)\) коллинеарны. Найдите \(x\).`,
      hints: [
        String.raw`\(x_1y_2=x_2y_1\).`,
        String.raw`\(2\cdot6=3x\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`x=4.` },
      ],
    },
    {
      id: "veco-7",
      statement: String.raw`Векторы \(\vec a(4;-2)\) и \(\vec b(6;x)\) коллинеарны. Найдите \(x\).`,
      hints: [
        String.raw`\(4x=(-2)\cdot6\).`,
        String.raw`\(x=-3\).`,
      ],
      answer: "−3",
      check: ["-3", "−3"],
      solution: [
        { t: "formula", latex: String.raw`x=-3.` },
      ],
    },
    {
      id: "veco-8",
      statement: String.raw`Даны векторы \(\vec a(1;2)\) и \(\vec b(3;4)\). Найдите \(2\vec a-\vec b\).`,
      hints: [
        String.raw`\(2\vec a=(2;4)\).`,
        String.raw`\((2-3;4-4)=(-1;0)\).`,
      ],
      answer: String.raw`\((-1;0)\)`,
      check: ["(-1;0)", "(−1;0)", "(-1,0)"],
      solution: [
        { t: "formula", latex: String.raw`2\vec a-\vec b=(-1;0).` },
      ],
    },
  ],

  commonMistakes: [
    "При умножении на отрицательное число забывают поменять знак обеих координат.",
    "Считают, что длина вектора может быть отрицательной.",
    "Путают координаты вектора и координаты точки.",
    String.raw`Забывают условие коллинеарности \(x_1y_2=x_2y_1\).`,
    "Складывают длины векторов вместо координат.",
    "Считают, что любой вектор равен своему противоположному.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Операция", "Формула"],
    rows: [
      ["Сумма", String.raw`\((x_1+x_2;y_1+y_2)\)`],
      ["Разность", String.raw`\((x_1-x_2;y_1-y_2)\)`],
      ["Умножение", String.raw`\(k\vec a=(kx;ky)\)`],
      ["Длина", String.raw`\(\sqrt{x^2+y^2}\)`],
      ["Неравенство", String.raw`\(|\vec a+\vec b|\le|\vec a|+|\vec b|\)`],
      ["Коллинеарность", String.raw`\(x_1y_2=x_2y_1\)`],
      ["Единичный", String.raw`\(\vec a/|\vec a|\)`],
      ["Противоположный", String.raw`\((-x;-y)\)`],
    ],
  },

  cards: [
    {
      id: "veco-card-1",
      front: "Как сложить векторы в координатах?",
      back: "Сложить соответствующие координаты.",
    },
    {
      id: "veco-card-2",
      front: "Как найти длину вектора (x; y)?",
      back: "√(x² + y²).",
    },
    {
      id: "veco-card-3",
      front: "Условие коллинеарности векторов?",
      back: "x₁y₂ = x₂y₁.",
    },
  ],

  related: ["math-vec-coordinates", "math-vec-dot-product", "math-plan-transformations"],
};
