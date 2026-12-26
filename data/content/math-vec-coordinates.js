/* ============================================================
   Тема «Координаты векторов».
   Раздел: Векторы и координаты (математика).
   ============================================================ */

export default {
  id: "math-vec-coordinates",

  theory: [
    { t: "h", text: "Координаты вектора" },
    {
      t: "formula",
      latex: String.raw`\overrightarrow{AB}=(x_B-x_A;\ y_B-y_A)`,
      caption: "Координаты вектора по точкам",
      variables: String.raw`\(A(x_A;y_A)\), \(B(x_B;y_B)\).`,
      conditions: "Вектор направлен от A к B.",
      example: String.raw`\(A(1;2)\), \(B(4;6)\): \(\overrightarrow{AB}=(3;4)\).`,
    },
    {
      t: "formula",
      latex: String.raw`M=\left(\frac{x_A+x_B}{2};\ \frac{y_A+y_B}{2}\right)`,
      caption: "Середина отрезка",
      variables: String.raw`\(M\) — середина AB.`,
      conditions: "A и B — концы отрезка.",
      example: String.raw`\(A(2;4)\), \(B(6;8)\): \(M(4;6)\).`,
    },
    {
      t: "formula",
      latex: String.raw`|AB|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}`,
      caption: "Расстояние между точками",
      variables: String.raw`\(A,B\) — точки.`,
      conditions: "Расстояние неотрицательно.",
      example: String.raw`\(A(0;0)\), \(B(3;4)\): \(|AB|=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`|\vec a|=\sqrt{x^2+y^2}`,
      caption: "Длина вектора",
      variables: String.raw`\(\vec a=(x;y)\).`,
      conditions: "Вектор задан координатами.",
      example: String.raw`\(\vec a(3;4)\): \(|\vec a|=5\).`,
    },
    { t: "h", text: "Действия с векторами в координатах" },
    {
      t: "formula",
      latex: String.raw`\vec a+\vec b=(x_1+x_2;\ y_1+y_2)`,
      caption: "Сумма",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Покоординатное сложение.",
      example: String.raw`\((2;3)+(1;4)=(3;7)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a-\vec b=(x_1-x_2;\ y_1-y_2)`,
      caption: "Разность",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Покоординатное вычитание.",
      example: String.raw`\((5;2)-(1;2)=(4;0)\).`,
    },
    {
      t: "formula",
      latex: String.raw`k\vec a=(kx;\ ky)`,
      caption: "Умножение на число",
      variables: String.raw`\(k\) — число.`,
      conditions: "Умножение покоординатное.",
      example: String.raw`\(2(2;5)=(4;10)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a=\vec b\Leftrightarrow x_1=x_2,\ y_1=y_2`,
      caption: "Равенство векторов",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Равны соответствующие координаты.",
      example: String.raw`\((2;3)=(2;3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`M=\left(\frac{x_1+\lambda x_2}{1+\lambda};\ \frac{y_1+\lambda y_2}{1+\lambda}\right)`,
      caption: "Деление отрезка в отношении",
      variables: String.raw`\(AM:MB=\lambda:1\).`,
      conditions: String.raw`\(\lambda>0\).`,
      example: String.raw`\(A(0;0)\), \(B(3;6)\), \(\lambda=2\): \(M(2;4)\).`,
    },
    {
      t: "formula",
      latex: String.raw`P'=P+\vec a`,
      caption: "Перенос точки на вектор",
      variables: String.raw`\(\vec a=(a;b)\).`,
      conditions: "Точка P(x; y) переходит в P'(x+a; y+b).",
      example: String.raw`\((2;5)+(-1;4)=(1;9)\).`,
    },
    {
      t: "theorem",
      title: "Координаты вектора",
      statement: String.raw`\(\overrightarrow{AB}=(x_B-x_A;\ y_B-y_A)\).`,
      conditions: "A и B — концы направленного отрезка.",
      proof: [
        { t: "p", text: "Проекция вектора на ось Ox равна разности абсцисс конца и начала." },
        { t: "p", text: "Аналогично для оси Oy." },
      ],
    },
    {
      t: "theorem",
      title: "Середина отрезка",
      statement: String.raw`Координаты середины отрезка равны средним арифметическим координат концов.`,
      conditions: "A и B — концы отрезка.",
      proof: [
        { t: "p", text: "Середина делит отрезок в отношении 1:1." },
        { t: "p", text: "Подстановка λ = 1 в формулу деления отрезка даёт средние арифметические." },
      ],
    },
    {
      t: "theorem",
      title: "Расстояние между точками",
      statement: String.raw`\(|AB|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}\).`,
      conditions: "A и B — точки плоскости.",
      proof: [
        { t: "p", text: "Вектор AB является гипотенузой прямоугольного треугольника с катетами Δx и Δy." },
        { t: "p", text: "По теореме Пифагора получаем формулу." },
      ],
    },
    {
      t: "svg",
      title: "Вектор на координатной плоскости",
      caption: "Координаты вектора AB равны разности координат конца и начала.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Вектор AB на координатной плоскости">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <line x1="40" y1="250" x2="520" y2="250"/>
    <line x1="60" y1="280" x2="60" y2="30"/>
  </g>
  <g stroke="currentColor" stroke-width="2" fill="none" marker-end="url(#arr)">
    <line x1="150" y1="190" x2="350" y2="80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="135" y="212">A</text>
    <text x="355" y="78">B</text>
    <text x="230" y="125">AB</text>
    <text x="530" y="255">x</text>
    <text x="45" y="30">y</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Координатный метод позволяет вычислять длины, расстояния и середины отрезков, а также выполнять действия с векторами. Важно не путать координаты точки и координаты вектора.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Координаты вектора — это координаты конца минус координаты начала.",
    blocks: [
      {
        t: "p",
        text: "Из A(1;2) в B(4;6) ведёт вектор (3;4); его длина 5.",
      },
      {
        t: "p",
        text: "Середина отрезка — среднее арифметическое координат его концов.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите координаты вектора \(\overrightarrow{AB}\) и его длину, если \(A(1;2)\), \(B(4;6)\).`,
      steps: [
        {
          text: String.raw`\(\overrightarrow{AB}=(4-1;6-2)=(3;4)\).`,
          why: "Разность координат.",
        },
        {
          text: String.raw`\(|\overrightarrow{AB}|=\sqrt{3^2+4^2}=5\).`,
          why: "Формула длины.",
        },
      ],
      answer: String.raw`\((3;4)\), длина 5`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите середину отрезка с концами \(A(2;4)\) и \(B(6;8)\).`,
      steps: [
        {
          text: String.raw`\(M=\left(\frac{2+6}{2};\frac{4+8}{2}\right)\).`,
          why: "Формула середины.",
        },
        {
          text: String.raw`\(M(4;6)\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\((4;6)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите расстояние между точками \(A(-1;2)\) и \(B(2;6)\).`,
      steps: [
        {
          text: String.raw`\(|AB|=\sqrt{(2+1)^2+(6-2)^2}\).`,
          why: "Формула расстояния.",
        },
        {
          text: String.raw`\(\sqrt{9+16}=5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "5",
    },
  ],

  problems: [
    {
      id: "vecc-1",
      statement: String.raw`Найдите координаты вектора \(\overrightarrow{AB}\), если \(A(1;2)\), \(B(4;6)\).`,
      hints: [
        String.raw`\((x_B-x_A;y_B-y_A)\).`,
        String.raw`\((3;4)\).`,
      ],
      answer: String.raw`\((3;4)\)`,
      check: ["(3;4)", "3;4"],
      solution: [
        { t: "formula", latex: String.raw`\overrightarrow{AB}=(3;4).` },
      ],
    },
    {
      id: "vecc-2",
      statement: String.raw`Найдите координаты вектора \(\overrightarrow{AB}\), если \(A(1;1)\), \(B(4;3)\).`,
      hints: [
        String.raw`\((4-1;3-1)\).`,
        String.raw`\((3;2)\).`,
      ],
      answer: String.raw`\((3;2)\)`,
      check: ["(3;2)", "3;2"],
      solution: [
        { t: "formula", latex: String.raw`\overrightarrow{AB}=(3;2).` },
      ],
    },
    {
      id: "vecc-3",
      statement: String.raw`Найдите координаты середины отрезка с концами \(A(2;4)\) и \(B(6;8)\).`,
      hints: [
        String.raw`\(\left(\frac{x_A+x_B}{2};\frac{y_A+y_B}{2}\right)\).`,
        String.raw`\((4;6)\).`,
      ],
      answer: String.raw`\((4;6)\)`,
      check: ["(4;6)", "4;6"],
      solution: [
        { t: "formula", latex: String.raw`M=(4;6).` },
      ],
    },
    {
      id: "vecc-4",
      statement: String.raw`Найдите расстояние между точками \(A(0;0)\) и \(B(3;4)\).`,
      hints: [
        String.raw`\(\sqrt{3^2+4^2}\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`|AB|=5.` },
      ],
    },
    {
      id: "vecc-5",
      statement: String.raw`Найдите расстояние между точками \(A(-1;2)\) и \(B(2;6)\).`,
      hints: [
        String.raw`\(\sqrt{3^2+4^2}\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`|AB|=5.` },
      ],
    },
    {
      id: "vecc-6",
      statement: String.raw`Найдите координаты середины отрезка с концами \(A(1;1)\) и \(B(5;3)\).`,
      hints: [
        String.raw`\(\left(\frac{1+5}{2};\frac{1+3}{2}\right)\).`,
        String.raw`\((3;2)\).`,
      ],
      answer: String.raw`\((3;2)\)`,
      check: ["(3;2)", "3;2"],
      solution: [
        { t: "formula", latex: String.raw`M=(3;2).` },
      ],
    },
    {
      id: "vecc-7",
      statement: String.raw`Точка M делит отрезок AB в отношении \(AM:MB=2:1\), где \(A(0;0)\), \(B(3;6)\). Найдите координаты M.`,
      hints: [
        String.raw`\(M=\left(\frac{x_1+\lambda x_2}{1+\lambda};\frac{y_1+\lambda y_2}{1+\lambda}\right)\).`,
        String.raw`\(\lambda=2\): \(M(2;4)\).`,
      ],
      answer: String.raw`\((2;4)\)`,
      check: ["(2;4)", "2;4"],
      solution: [
        { t: "formula", latex: String.raw`M=(2;4).` },
      ],
    },
    {
      id: "vecc-8",
      statement: String.raw`Найдите длину вектора \(\overrightarrow{AB}\), если \(A(1;2)\), \(B(4;6)\).`,
      hints: [
        String.raw`\(\overrightarrow{AB}=(3;4)\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`|\overrightarrow{AB}|=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Вычитают координаты конца из координат начала, а не наоборот.",
    "Путают координаты точки и координаты вектора.",
    "Ошибаются в знаке при вычислении разности координат.",
    String.raw`Забывают извлечь корень в формуле расстояния.`,
    "Неверно применяют формулу деления отрезка в отношении.",
    "Считают, что расстояние между точками может быть отрицательным.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Понятие", "Формула"],
    rows: [
      ["Вектор AB", String.raw`\((x_B-x_A;y_B-y_A)\)`],
      ["Середина", String.raw`\(\left(\frac{x_A+x_B}{2};\frac{y_A+y_B}{2}\right)\)`],
      ["Расстояние", String.raw`\(\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}\)`],
      ["Длина", String.raw`\(\sqrt{x^2+y^2}\)`],
      ["Сумма", String.raw`\((x_1+x_2;y_1+y_2)\)`],
      ["Разность", String.raw`\((x_1-x_2;y_1-y_2)\)`],
      ["Умножение", String.raw`\(k\vec a=(kx;ky)\)`],
      ["Деление отрезка", String.raw`\(\left(\frac{x_1+\lambda x_2}{1+\lambda};\frac{y_1+\lambda y_2}{1+\lambda}\right)\)`],
    ],
  },

  cards: [
    {
      id: "vecc-card-1",
      front: "Как найти координаты вектора AB?",
      back: "Из координат конца B вычесть координаты начала A.",
    },
    {
      id: "vecc-card-2",
      front: "Как найти середину отрезка?",
      back: "Средние арифметические координат концов.",
    },
    {
      id: "vecc-card-3",
      front: "Формула расстояния между точками?",
      back: "√((x₂−x₁)² + (y₂−y₁)²).",
    },
  ],

  related: ["math-vec-operations", "math-vec-dot-product", "math-vec-line-circle"],
};
