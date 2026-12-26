/* ============================================================
   Тема «Векторы и координаты в пространстве».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-coordinates",

  theory: [
    { t: "h", text: "Пространственная система координат" },
    {
      t: "definition",
      term: "Пространственная система координат",
      text: "Три взаимно перпендикулярные оси Ox, Oy, Oz с общим началом координат.",
    },
    {
      t: "formula",
      latex: String.raw`A(x;y;z)`,
      caption: "Координаты точки",
      variables: String.raw`\(x,y,z\) — координаты точки.`,
      conditions: "Точка задана в пространстве.",
      example: String.raw`\(A(1;2;3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\overrightarrow{AB}=(x_B-x_A;\ y_B-y_A;\ z_B-z_A)`,
      caption: "Координаты вектора",
      variables: String.raw`\(A(x_A;y_A;z_A)\), \(B(x_B;y_B;z_B)\).`,
      conditions: "Вектор направлен от A к B.",
      example: String.raw`\(A(1;2;3)\), \(B(4;6;3)\): \(\overrightarrow{AB}=(3;4;0)\).`,
    },
    {
      t: "formula",
      latex: String.raw`|\vec a|=\sqrt{x^2+y^2+z^2}`,
      caption: "Длина вектора",
      variables: String.raw`\(\vec a=(x;y;z)\).`,
      conditions: "Вектор задан координатами.",
      example: String.raw`\(|(1;2;2)|=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|AB|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}`,
      caption: "Расстояние между точками",
      variables: String.raw`\(A,B\) — точки.`,
      conditions: "Расстояние неотрицательно.",
      example: String.raw`\(A(1;2;3)\), \(B(4;6;3)\): \(|AB|=5\).`,
    },
    { t: "h", text: "Действия с векторами" },
    {
      t: "formula",
      latex: String.raw`\vec a+\vec b=(x_1+x_2;\ y_1+y_2;\ z_1+z_2)`,
      caption: "Сумма",
      variables: String.raw`\(\vec a=(x_1;y_1;z_1)\), \(\vec b=(x_2;y_2;z_2)\).`,
      conditions: "Покоординатное сложение.",
      example: String.raw`\((1;2;3)+(4;5;6)=(5;7;9)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a-\vec b=(x_1-x_2;\ y_1-y_2;\ z_1-z_2)`,
      caption: "Разность",
      variables: String.raw`\(\vec a=(x_1;y_1;z_1)\), \(\vec b=(x_2;y_2;z_2)\).`,
      conditions: "Покоординатное вычитание.",
      example: String.raw`\((4;6;3)-(1;2;3)=(3;4;0)\).`,
    },
    {
      t: "formula",
      latex: String.raw`k\vec a=(kx;\ ky;\ kz)`,
      caption: "Умножение на число",
      variables: String.raw`\(k\) — число.`,
      conditions: "Умножение покоординатное.",
      example: String.raw`\(2(1;2;3)=(2;4;6)\).`,
    },
    { t: "h", text: "Скалярное произведение" },
    {
      t: "formula",
      latex: String.raw`\vec a\cdot\vec b=x_1x_2+y_1y_2+z_1z_2`,
      caption: "Скалярное произведение",
      variables: String.raw`\(\vec a=(x_1;y_1;z_1)\), \(\vec b=(x_2;y_2;z_2)\).`,
      conditions: "Векторы заданы координатами.",
      example: String.raw`\((1;2;3)\cdot(4;5;6)=32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}`,
      caption: "Угол между векторами",
      variables: String.raw`\(\varphi\) — угол между векторами.`,
      conditions: String.raw`\(\vec a\ne0\), \(\vec b\ne0\).`,
      example: String.raw`\(\cos\varphi=\frac{32}{\sqrt{14}\sqrt{77}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a\perp\vec b\Leftrightarrow\vec a\cdot\vec b=0`,
      caption: "Перпендикулярность",
      variables: String.raw`\(\vec a,\vec b\) — векторы.`,
      conditions: "Скалярное произведение равно нулю.",
      example: String.raw`\((1;2;3)\) и \((3;-3;1)\): \(3-6+3=0\).`,
    },
    {
      t: "theorem",
      title: "Расстояние между точками в пространстве",
      statement: String.raw`\(|AB|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}\).`,
      conditions: "A и B — точки пространства.",
      proof: [
        { t: "p", text: "Длина вектора AB равна корню из суммы квадратов его координат." },
        { t: "p", text: "Координаты вектора — разности координат конца и начала." },
      ],
    },
    {
      t: "theorem",
      title: "Скалярное произведение в координатах",
      statement: String.raw`\(\vec a\cdot\vec b=x_1x_2+y_1y_2+z_1z_2\).`,
      conditions: "Векторы заданы в пространственной системе координат.",
      proof: [
        { t: "p", text: "Раскрывают произведение через координатные орты." },
        { t: "p", text: "Скалярные произведения разных ортов равны нулю, одинаковых — единице." },
      ],
    },
    {
      t: "theorem",
      title: "Угол между векторами в пространстве",
      statement: String.raw`\(\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}\).`,
      conditions: "Векторы ненулевые.",
      proof: [
        { t: "p", text: "Из определения скалярного произведения через угол." },
        { t: "p", text: "Деление на произведение длин даёт косинус угла." },
      ],
    },
    {
      t: "svg",
      title: "Пространственная система координат",
      caption: "Точка A имеет координаты (x; y; z).",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Пространственная система координат">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="200" y1="240" x2="480" y2="240"/>
    <line x1="200" y1="240" x2="200" y2="50"/>
    <line x1="200" y1="240" x2="70" y2="300"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="490" y="246">x</text>
    <text x="188" y="42">y</text>
    <text x="50" y="315">z</text>
    <text x="330" y="210">A(x; y; z)</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Координаты и векторы в пространстве позволяют решать задачи на расстояния, углы и взаимное расположение прямых и плоскостей. Важно не путать координаты точки и координаты вектора.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "В пространстве у точки три координаты; вектор задаётся тремя числами, а длина считается через корень из суммы квадратов.",
    blocks: [
      {
        t: "p",
        text: "Расстояние между точками — это длина вектора между ними.",
      },
      {
        t: "p",
        text: "Скалярное произведение в пространстве равно сумме произведений трёх соответствующих координат.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите координаты вектора \(\overrightarrow{AB}\) и его длину, если \(A(1;2;3)\), \(B(4;6;3)\).`,
      steps: [
        {
          text: String.raw`\(\overrightarrow{AB}=(3;4;0)\).`,
          why: "Разность координат.",
        },
        {
          text: String.raw`\(|\overrightarrow{AB}|=\sqrt{9+16}=5\).`,
          why: "Формула длины.",
        },
      ],
      answer: String.raw`\((3;4;0)\), длина 5`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите длину вектора \(\vec a(1;2;2)\).`,
      steps: [
        {
          text: String.raw`\(|\vec a|=\sqrt{1+4+4}\).`,
          why: "Формула длины.",
        },
        {
          text: String.raw`\(|\vec a|=3\).`,
          why: "Вычисление.",
        },
      ],
      answer: "3",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(1;2;3)\) и \(\vec b(4;5;6)\).`,
      steps: [
        {
          text: String.raw`\(\vec a\cdot\vec b=1\cdot4+2\cdot5+3\cdot6\).`,
          why: "Координатная формула.",
        },
        {
          text: String.raw`\(4+10+18=32\).`,
          why: "Вычисление.",
        },
      ],
      answer: "32",
    },
  ],

  problems: [
    {
      id: "stcoord-1",
      statement: String.raw`Найдите координаты вектора \(\overrightarrow{AB}\), если \(A(1;2;3)\), \(B(4;6;3)\).`,
      hints: [
        String.raw`\((x_B-x_A;y_B-y_A;z_B-z_A)\).`,
        String.raw`\((3;4;0)\).`,
      ],
      answer: String.raw`\((3;4;0)\)`,
      check: ["(3;4;0)", "(3,4,0)", "(3;4;0)"],
      solution: [
        { t: "formula", latex: String.raw`\overrightarrow{AB}=(3;4;0).` },
      ],
    },
    {
      id: "stcoord-2",
      statement: String.raw`Найдите длину вектора \(\vec a(1;2;2)\).`,
      hints: [
        String.raw`\(\sqrt{1+4+4}\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`|\vec a|=3.` },
      ],
    },
    {
      id: "stcoord-3",
      statement: String.raw`Найдите расстояние между точками \(A(0;0;0)\) и \(B(1;2;2)\).`,
      hints: [
        String.raw`\(\sqrt{1+4+4}\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`|AB|=3.` },
      ],
    },
    {
      id: "stcoord-4",
      statement: String.raw`Найдите сумму векторов \(\vec a(1;2;3)\) и \(\vec b(4;5;6)\).`,
      hints: [
        "Сложите соответствующие координаты.",
        String.raw`\((5;7;9)\).`,
      ],
      answer: String.raw`\((5;7;9)\)`,
      check: ["(5;7;9)", "(5,7,9)"],
      solution: [
        { t: "formula", latex: String.raw`\vec a+\vec b=(5;7;9).` },
      ],
    },
    {
      id: "stcoord-5",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(1;2;3)\) и \(\vec b(4;5;6)\).`,
      hints: [
        String.raw`\(x_1x_2+y_1y_2+z_1z_2\).`,
        "Ответ 32.",
      ],
      answer: "32",
      check: ["32"],
      solution: [
        { t: "formula", latex: String.raw`\vec a\cdot\vec b=32.` },
      ],
    },
    {
      id: "stcoord-6",
      statement: String.raw`Векторы \(\vec a(1;2;3)\) и \(\vec b(x;1;1)\) перпендикулярны. Найдите \(x\).`,
      hints: [
        String.raw`\(x+2+3=0\).`,
        String.raw`\(x=-5\).`,
      ],
      answer: "−5",
      check: ["-5", "−5"],
      solution: [
        { t: "formula", latex: String.raw`x=-5.` },
      ],
    },
    {
      id: "stcoord-7",
      statement: String.raw`Найдите координаты середины отрезка с концами \(A(0;0;0)\) и \(B(2;4;6)\).`,
      hints: [
        "Средние арифметические координат.",
        String.raw`\((1;2;3)\).`,
      ],
      answer: String.raw`\((1;2;3)\)`,
      check: ["(1;2;3)", "(1,2,3)"],
      solution: [
        { t: "formula", latex: String.raw`M=(1;2;3).` },
      ],
    },
    {
      id: "stcoord-8",
      statement: String.raw`Найдите расстояние между точками \(A(1;2;3)\) и \(B(4;6;3)\).`,
      hints: [
        String.raw`\(\overrightarrow{AB}=(3;4;0)\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`|AB|=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают координаты точки и координаты вектора.",
    "Ошибаются в знаке при вычитании координат.",
    "Забывают третью координату в формулах длины и расстояния.",
    "Считают, что скалярное произведение в пространстве имеет только два слагаемых.",
    "Неверно определяют перпендикулярность: путают нулевое скалярное произведение с равенством координат.",
    "Путают расстояние между точками с длиной вектора, направленного в обратную сторону.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Понятие", "Формула"],
    rows: [
      ["Вектор AB", String.raw`\((x_B-x_A;y_B-y_A;z_B-z_A)\)`],
      ["Длина", String.raw`\(\sqrt{x^2+y^2+z^2}\)`],
      ["Расстояние", String.raw`\(\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}\)`],
      ["Сумма", String.raw`\((x_1+x_2;y_1+y_2;z_1+z_2)\)`],
      ["Разность", String.raw`\((x_1-x_2;y_1-y_2;z_1-z_2)\)`],
      ["Умножение", String.raw`\(k\vec a=(kx;ky;kz)\)`],
      ["Скалярное", String.raw`\(x_1x_2+y_1y_2+z_1z_2\)`],
      ["Перпендикулярность", String.raw`\(\vec a\cdot\vec b=0\)`],
    ],
  },

  cards: [
    {
      id: "stcoord-card-1",
      front: "Как найти координаты вектора AB?",
      back: "Вычесть координаты A из координат B.",
    },
    {
      id: "stcoord-card-2",
      front: "Как найти длину вектора (x; y; z)?",
      back: "√(x² + y² + z²).",
    },
    {
      id: "stcoord-card-3",
      front: "Как вычислить скалярное произведение в пространстве?",
      back: "x₁x₂ + y₁y₂ + z₁z₂.",
    },
  ],

  related: ["math-vec-operations", "math-vec-coordinates", "math-stereo-angles"],
};
