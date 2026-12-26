/* ============================================================
   Тема «Скалярное произведение».
   Раздел: Векторы и координаты (математика).
   ============================================================ */

export default {
  id: "math-vec-dot-product",

  theory: [
    { t: "h", text: "Определение скалярного произведения" },
    {
      t: "definition",
      term: "Скалярное произведение",
      text: String.raw`Число, равное произведению длин векторов на косинус угла между ними.`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi`,
      caption: "Определение",
      variables: String.raw`\(\varphi\) — угол между векторами.`,
      conditions: "Векторы ненулевые.",
      example: String.raw`\(|\vec a|=2\), \(|\vec b|=3\), \(\varphi=60^\circ\): \(\vec a\cdot\vec b=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a\cdot\vec b=x_1x_2+y_1y_2`,
      caption: "Через координаты",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Векторы заданы координатами.",
      example: String.raw`\((2;3)\cdot(1;2)=8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a\cdot\vec a=|\vec a|^2`,
      caption: "Квадрат длины",
      variables: String.raw`\(\vec a\) — вектор.`,
      conditions: "Скалярный квадрат равен квадрату длины.",
      example: String.raw`\((3;4)\cdot(3;4)=25\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a\cdot\vec b=\vec b\cdot\vec a`,
      caption: "Коммутативность",
      variables: String.raw`\(\vec a,\vec b\) — векторы.`,
      conditions: "Скалярное произведение симметрично.",
      example: String.raw`\((2;3)\cdot(1;2)=(1;2)\cdot(2;3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\lambda\vec a)\cdot\vec b=\lambda(\vec a\cdot\vec b)`,
      caption: "Постоянный множитель",
      variables: String.raw`\(\lambda\) — число.`,
      conditions: "Скалярное произведение линейно.",
      example: String.raw`\((2\vec a)\cdot\vec b=2(\vec a\cdot\vec b)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\vec a+\vec b)\cdot\vec c=\vec a\cdot\vec c+\vec b\cdot\vec c`,
      caption: "Распределительность",
      variables: String.raw`\(\vec a,\vec b,\vec c\) — векторы.`,
      conditions: "Дистрибутивность.",
      example: String.raw`\((\vec a+\vec b)\cdot\vec c=\vec a\cdot\vec c+\vec b\cdot\vec c\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a\cdot\vec b=\frac12\left(|\vec a+\vec b|^2-|\vec a|^2-|\vec b|^2\right)`,
      caption: "Через длину суммы",
      variables: String.raw`\(\vec a,\vec b\) — векторы.`,
      conditions: "Следует из формулы квадрата суммы.",
      example: String.raw`Позволяет найти скалярное произведение по длинам.`,
    },
    { t: "h", text: "Угол и перпендикулярность" },
    {
      t: "formula",
      latex: String.raw`\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}`,
      caption: "Косинус угла между векторами",
      variables: String.raw`\(\varphi\) — угол между векторами.`,
      conditions: String.raw`\(\vec a\ne0\), \(\vec b\ne0\).`,
      example: String.raw`\(\vec a\cdot\vec b=0\Rightarrow\cos\varphi=0\Rightarrow\varphi=90^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a\perp\vec b\Leftrightarrow\vec a\cdot\vec b=0`,
      caption: "Условие перпендикулярности",
      variables: String.raw`\(\vec a,\vec b\) — ненулевые векторы.`,
      conditions: "Скалярное произведение равно нулю.",
      example: String.raw`\((2;3)\) и \((3;-2)\): \(6-6=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_1x_2+y_1y_2=0`,
      caption: "Перпендикулярность в координатах",
      variables: String.raw`\(\vec a=(x_1;y_1)\), \(\vec b=(x_2;y_2)\).`,
      conditions: "Ненулевые векторы.",
      example: String.raw`\((2;3)\) и \((x;-4)\): \(2x-12=0\Rightarrow x=6\).`,
    },
    {
      t: "theorem",
      title: "Координатная формула скалярного произведения",
      statement: String.raw`\(\vec a\cdot\vec b=x_1x_2+y_1y_2\).`,
      conditions: "Векторы заданы координатами.",
      proof: [
        { t: "p", text: String.raw`Раскрывают \((\vec a\cdot\vec b)\) через координатные орты.` },
        { t: "p", text: String.raw`Используют \(\vec i\cdot\vec i=\vec j\cdot\vec j=1\), \(\vec i\cdot\vec j=0\).` },
        { t: "p", text: "Получают сумму произведений одноимённых координат." },
      ],
    },
    {
      t: "theorem",
      title: "Угол между векторами",
      statement: String.raw`\(\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}\).`,
      conditions: String.raw`\(\vec a\ne0\), \(\vec b\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Из определения \(\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi\).` },
        { t: "p", text: "Деление на произведение длин даёт формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Перпендикулярность векторов",
      statement: String.raw`\(\vec a\perp\vec b\Leftrightarrow\vec a\cdot\vec b=0\).`,
      conditions: String.raw`\(\vec a\ne0\), \(\vec b\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Если векторы перпендикулярны, \(\varphi=90^\circ\) и косинус равен нулю.` },
        { t: "p", text: "Обратно, если скалярное произведение равно нулю, косинус равен нулю, значит угол 90°." },
      ],
    },
    {
      t: "svg",
      title: "Угол между векторами",
      caption: "Скалярное произведение равно |a||b|cos φ.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Угол между векторами">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="2" fill="none" marker-end="url(#arr)">
    <line x1="120" y1="220" x2="400" y2="220"/>
    <line x1="120" y1="220" x2="300" y2="80"/>
  </g>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <path d="M 180 220 A 60 60 0 0 0 185 195"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="405" y="226">a</text>
    <text x="305" y="74">b</text>
    <text x="200" y="208">φ</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Скалярное произведение применяется для нахождения углов, длин и условий перпендикулярности, а также в физике при вычислении работы. В координатах оно вычисляется особенно просто.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Скалярное произведение — это число; через координаты оно равно сумме произведений соответствующих координат.",
    blocks: [
      {
        t: "p",
        text: "Для (2;3) и (1;2): 2·1 + 3·2 = 8. Если результат 0, векторы перпендикулярны.",
      },
      {
        t: "p",
        text: "Угол между векторами находят через косинус: cos φ = (a·b)/(|a||b|).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(2;3)\) и \(\vec b(1;2)\).`,
      steps: [
        {
          text: String.raw`\(\vec a\cdot\vec b=x_1x_2+y_1y_2\).`,
          why: "Координатная формула.",
        },
        {
          text: String.raw`\(2\cdot1+3\cdot2=8\).`,
          why: "Вычисление.",
        },
      ],
      answer: "8",
    },
    {
      title: "Средний пример",
      statement: String.raw`Векторы \(\vec a(2;3)\) и \(\vec b(x;-4)\) перпендикулярны. Найдите \(x\).`,
      steps: [
        {
          text: String.raw`\(\vec a\cdot\vec b=0\).`,
          why: "Условие перпендикулярности.",
        },
        {
          text: String.raw`\(2x+3\cdot(-4)=0\Rightarrow x=6\).`,
          why: "Вычисление.",
        },
      ],
      answer: "6",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(1;2)\) и \(\vec b(3;4)\).`,
      steps: [
        {
          text: String.raw`\(\vec a\cdot\vec b=1\cdot3+2\cdot4\).`,
          why: "Координатная формула.",
        },
        {
          text: String.raw`\(3+8=11\).`,
          why: "Вычисление.",
        },
      ],
      answer: "11",
    },
  ],

  problems: [
    {
      id: "dot-1",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(2;3)\) и \(\vec b(1;2)\).`,
      hints: [
        String.raw`\(x_1x_2+y_1y_2\).`,
        "Ответ 8.",
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`\vec a\cdot\vec b=8.` },
      ],
    },
    {
      id: "dot-2",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(1;4)\) и \(\vec b(2;3)\).`,
      hints: [
        String.raw`\(1\cdot2+4\cdot3\).`,
        "Ответ 14.",
      ],
      answer: "14",
      check: ["14"],
      solution: [
        { t: "formula", latex: String.raw`\vec a\cdot\vec b=14.` },
      ],
    },
    {
      id: "dot-3",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(3;1)\) и \(\vec b(2;5)\).`,
      hints: [
        String.raw`\(3\cdot2+1\cdot5\).`,
        "Ответ 11.",
      ],
      answer: "11",
      check: ["11"],
      solution: [
        { t: "formula", latex: String.raw`\vec a\cdot\vec b=11.` },
      ],
    },
    {
      id: "dot-4",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(5;0)\) и \(\vec b(0;7)\).`,
      hints: [
        String.raw`\(5\cdot0+0\cdot7\).`,
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`\vec a\cdot\vec b=0.` },
      ],
    },
    {
      id: "dot-5",
      statement: String.raw`Векторы \(\vec a(2;3)\) и \(\vec b(x;6)\) перпендикулярны. Найдите \(x\).`,
      hints: [
        String.raw`\(2x+18=0\).`,
        String.raw`\(x=-9\).`,
      ],
      answer: "−9",
      check: ["-9", "−9"],
      solution: [
        { t: "formula", latex: String.raw`x=-9.` },
      ],
    },
    {
      id: "dot-6",
      statement: String.raw`Векторы \(\vec a(4;-2)\) и \(\vec b(x;3)\) перпендикулярны. Найдите \(x\).`,
      hints: [
        String.raw`\(4x-6=0\).`,
        String.raw`\(x=1{,}5\).`,
      ],
      answer: String.raw`\(1{,}5\)`,
      check: ["1.5", "1,5", "3/2"],
      solution: [
        { t: "formula", latex: String.raw`x=1{,}5.` },
      ],
    },
    {
      id: "dot-7",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(1;2)\) и \(\vec b(3;4)\).`,
      hints: [
        String.raw`\(1\cdot3+2\cdot4\).`,
        "Ответ 11.",
      ],
      answer: "11",
      check: ["11"],
      solution: [
        { t: "formula", latex: String.raw`\vec a\cdot\vec b=11.` },
      ],
    },
    {
      id: "dot-8",
      statement: String.raw`Найдите скалярное произведение векторов \(\vec a(2;-1)\) и \(\vec b(3;4)\).`,
      hints: [
        String.raw`\(2\cdot3+(-1)\cdot4\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\vec a\cdot\vec b=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что скалярное произведение — число, а не вектор.",
    "Складывают координаты вместо произведений.",
    "Ошибаются в знаке при умножении отрицательных координат.",
    "Считают, что скалярное произведение равно нулю при параллельных векторах.",
    "Забывают проверить, что векторы ненулевые, при делении на длины.",
    "Путают условие перпендикулярности с условием коллинеарности.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Определение", String.raw`\(\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi\)`],
      ["Координаты", String.raw`\(x_1x_2+y_1y_2\)`],
      ["Квадрат длины", String.raw`\(\vec a\cdot\vec a=|\vec a|^2\)`],
      ["Косинус угла", String.raw`\(\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}\)`],
      ["Перпендикулярность", String.raw`\(\vec a\cdot\vec b=0\)`],
      ["В координатах", String.raw`\(x_1x_2+y_1y_2=0\)`],
      ["Постоянный множитель", String.raw`\((\lambda\vec a)\cdot\vec b=\lambda(\vec a\cdot\vec b)\)`],
      ["Распределительность", String.raw`\((\vec a+\vec b)\cdot\vec c=\vec a\cdot\vec c+\vec b\cdot\vec c\)`],
    ],
  },

  cards: [
    {
      id: "dot-card-1",
      front: "Как вычислить скалярное произведение в координатах?",
      back: "x₁x₂ + y₁y₂.",
    },
    {
      id: "dot-card-2",
      front: "Условие перпендикулярности векторов?",
      back: "Их скалярное произведение равно нулю.",
    },
    {
      id: "dot-card-3",
      front: "Чему равно a·a?",
      back: "|a|².",
    },
  ],

  related: ["math-vec-operations", "math-vec-coordinates", "math-vec-line-circle"],
};
