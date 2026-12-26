/* ============================================================
   Тема «Преобразования плоскости».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-transformations",

  theory: [
    { t: "h", text: "Преобразования плоскости" },
    {
      t: "definition",
      term: "Преобразование плоскости",
      text: "Правило, ставящее в соответствие каждой точке плоскости некоторую точку.",
    },
    {
      t: "definition",
      term: "Движение",
      text: "Преобразование, сохраняющее расстояния между точками.",
    },
    { t: "h", text: "Осевая и центральная симметрия" },
    {
      t: "formula",
      latex: String.raw`(x';y')=(x;-y)`,
      caption: "Симметрия относительно оси Ox",
      variables: String.raw`\((x;y)\) — исходная точка.`,
      conditions: "Ось симметрии — Ox.",
      example: String.raw`\((3;-2)\to(3;2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x';y')=(-x;y)`,
      caption: "Симметрия относительно оси Oy",
      variables: String.raw`\((x;y)\) — исходная точка.`,
      conditions: "Ось симметрии — Oy.",
      example: String.raw`\((3;-2)\to(-3;-2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x';y')=(-x;-y)`,
      caption: "Центральная симметрия относительно начала координат",
      variables: String.raw`\((x;y)\) — исходная точка.`,
      conditions: "Центр симметрии — начало координат.",
      example: String.raw`\((3;-2)\to(-3;2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x';y')=(2a-x;2b-y)`,
      caption: "Центральная симметрия относительно точки (a;b)",
      variables: String.raw`\((a;b)\) — центр симметрии.`,
      conditions: "Центр — точка (a; b).",
      example: String.raw`\((2;4)\) относительно \((1;1)\): \((0;-2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x';y')=(x;2b-y)`,
      caption: "Симметрия относительно прямой y = b",
      variables: String.raw`\(b\) — ордината оси симметрии.`,
      conditions: "Ось симметрии — горизонтальная прямая y = b.",
      example: String.raw`\((3;2)\) относительно \(y=1\): \((3;0)\).`,
    },
    { t: "h", text: "Поворот и параллельный перенос" },
    {
      t: "formula",
      latex: String.raw`(x';y')=(x\cos\alpha-y\sin\alpha;\ x\sin\alpha+y\cos\alpha)`,
      caption: "Поворот вокруг начала координат на угол α",
      variables: String.raw`\(\alpha\) — угол поворота.`,
      conditions: "Центр поворота — начало координат.",
      example: String.raw`\((2;0)\) на \(90^\circ\): \((0;2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x';y')=(x+a;y+b)`,
      caption: "Параллельный перенос",
      variables: String.raw`\((a;b)\) — вектор переноса.`,
      conditions: "Перенос на вектор (a; b).",
      example: String.raw`\((2;5)\) на \((-1;4)\): \((1;9)\).`,
    },
    { t: "h", text: "Гомотетия" },
    {
      t: "definition",
      term: "Гомотетия",
      text: "Преобразование, при котором точка X переходит в X' на луче OX (или противоположном) так, что OX'/OX = k.",
    },
    {
      t: "formula",
      latex: String.raw`X'=O+k(X-O)`,
      caption: "Гомотетия с центром O и коэффициентом k",
      variables: String.raw`\(k\) — коэффициент гомотетии.`,
      conditions: String.raw`\(k\ne0\).`,
      example: String.raw`Центр O(1;2), k=3, A(4;5): A'(10;11).`,
    },
    {
      t: "formula",
      latex: String.raw`A'B'=|k|AB`,
      caption: "Длины при гомотетии",
      variables: String.raw`\(k\) — коэффициент гомотетии.`,
      conditions: "Гомотетия с коэффициентом k.",
      example: String.raw`\(k=3\): длины увеличиваются в 3 раза.`,
    },
    {
      t: "formula",
      latex: String.raw`S'=k^2S`,
      caption: "Площади при гомотетии",
      variables: String.raw`\(S,S'\) — площади.`,
      conditions: "Гомотетия с коэффициентом k.",
      example: String.raw`\(k=3\): \(S'=9S\).`,
    },
    {
      t: "theorem",
      title: "Свойства осевой симметрии",
      statement: "Осевая симметрия является движением и сохраняет расстояния между точками.",
      conditions: "Симметрия относительно прямой.",
      proof: [
        { t: "p", text: "При отражении относительно прямой координата вдоль оси не меняется, а перпендикулярная координата меняет знак." },
        { t: "p", text: "Квадрат расстояния сохраняется." },
      ],
    },
    {
      t: "theorem",
      title: "Центральная симметрия как поворот",
      statement: "Центральная симметрия относительно точки является поворотом на 180°.",
      conditions: "Центр симметрии — центр поворота.",
      proof: [
        { t: "p", text: "Точка и её образ лежат на одной прямой с центром и на равных расстояниях от него." },
        { t: "p", text: "Это и есть поворот на 180°." },
      ],
    },
    {
      t: "theorem",
      title: "Свойства гомотетии",
      statement: "Гомотетия с коэффициентом k переводит отрезок в параллельный отрезок длины |k|AB и умножает площади на k².",
      conditions: String.raw`\(k\ne0\).`,
      proof: [
        { t: "p", text: "Векторы A'B' = k·AB, поэтому отрезки параллельны." },
        { t: "p", text: "Длины и площади масштабируются в |k| и k² раз." },
      ],
    },
    {
      t: "svg",
      title: "Осевая симметрия",
      caption: "Треугольники симметричны относительно вертикальной оси.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Осевая симметрия треугольника">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="280" y1="20" x2="280" y2="280" stroke-dasharray="6 6"/>
    <polygon points="150,80 150,200 230,140"/>
    <polygon points="410,80 410,200 330,140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="130" y="72">A</text>
    <text x="130" y="218">B</text>
    <text x="235" y="140">C</text>
    <text x="420" y="72">A'</text>
    <text x="420" y="218">B'</text>
    <text x="315" y="140">C'</text>
    <text x="288" y="30">l</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Преобразования плоскости используются при доказательстве свойств фигур, в задачах на симметрию и в координатной геометрии. Движения сохраняют расстояния, а гомотетия сохраняет форму и меняет размеры.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Преобразование плоскости переводит точки в новые точки; движение сохраняет расстояния.",
    blocks: [
      {
        t: "p",
        text: "Осевая симметрия — отражение относительно прямой, центральная — поворот на 180° вокруг точки.",
      },
      {
        t: "p",
        text: "Гомотетия увеличивает или уменьшает фигуру в k раз; длины умножаются на |k|, площади — на k².",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите координаты точки, симметричной точке \(A(3;-2)\) относительно начала координат.`,
      steps: [
        {
          text: String.raw`\((x';y')=(-x;-y)\).`,
          why: "Формула центральной симметрии.",
        },
        {
          text: String.raw`\(A'(-3;2)\).`,
          why: "Подставили координаты.",
        },
      ],
      answer: String.raw`\((-3;2)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Точку \(B(4;-1)\) перенесли на вектор \((-2;5)\). Найдите новые координаты.`,
      steps: [
        {
          text: String.raw`\((x';y')=(x+a;y+b)\).`,
          why: "Формула параллельного переноса.",
        },
        {
          text: String.raw`\(B'(2;4)\).`,
          why: "Подставили значения.",
        },
      ],
      answer: String.raw`\((2;4)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`При гомотетии с центром \(O(1;2)\) и коэффициентом 3 точка \(A(4;5)\) переходит в \(A'\). Найдите координаты \(A'\).`,
      steps: [
        {
          text: String.raw`\(A'=O+k(A-O)\).`,
          why: "Формула гомотетии.",
        },
        {
          text: String.raw`\(A'=(1;2)+3(3;3)=(10;11)\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\((10;11)\)`,
    },
  ],

  problems: [
    {
      id: "pltrans-1",
      statement: String.raw`Найдите координаты точки, симметричной точке \(A(5;-3)\) относительно начала координат.`,
      hints: [
        String.raw`\((x';y')=(-x;-y)\).`,
        String.raw`\((-5;3)\).`,
      ],
      answer: String.raw`\((-5;3)\)`,
      check: ["(-5;3)", "(-5,3)", "(−5;3)"],
      solution: [
        { t: "formula", latex: String.raw`A'(-5;3).` },
      ],
    },
    {
      id: "pltrans-2",
      statement: String.raw`Найдите координаты точки, симметричной точке \(A(2;4)\) относительно точки \((1;1)\).`,
      hints: [
        String.raw`\((x';y')=(2a-x;2b-y)\).`,
        String.raw`\((0;-2)\).`,
      ],
      answer: String.raw`\((0;-2)\)`,
      check: ["(0;-2)", "(0,-2)", "(0;−2)"],
      solution: [
        { t: "formula", latex: String.raw`A'(0;-2).` },
      ],
    },
    {
      id: "pltrans-3",
      statement: String.raw`Найдите координаты точки, симметричной точке \(A(3;-2)\) относительно оси Ox.`,
      hints: [
        String.raw`\((x';y')=(x;-y)\).`,
        String.raw`\((3;2)\).`,
      ],
      answer: String.raw`\((3;2)\)`,
      check: ["(3;2)", "(3,2)"],
      solution: [
        { t: "formula", latex: String.raw`A'(3;2).` },
      ],
    },
    {
      id: "pltrans-4",
      statement: String.raw`Найдите координаты точки, симметричной точке \(A(3;-2)\) относительно оси Oy.`,
      hints: [
        String.raw`\((x';y')=(-x;y)\).`,
        String.raw`\((-3;-2)\).`,
      ],
      answer: String.raw`\((-3;-2)\)`,
      check: ["(-3;-2)", "(-3,-2)", "(−3;−2)"],
      solution: [
        { t: "formula", latex: String.raw`A'(-3;-2).` },
      ],
    },
    {
      id: "pltrans-5",
      statement: String.raw`Точку \(A(2;5)\) перенесли на вектор \((-1;4)\). Найдите новые координаты.`,
      hints: [
        String.raw`\((x';y')=(x+a;y+b)\).`,
        String.raw`\((1;9)\).`,
      ],
      answer: String.raw`\((1;9)\)`,
      check: ["(1;9)", "(1,9)"],
      solution: [
        { t: "formula", latex: String.raw`A'(1;9).` },
      ],
    },
    {
      id: "pltrans-6",
      statement: String.raw`Точку \(A(2;0)\) повернули вокруг начала координат на \(90^\circ\). Найдите новые координаты.`,
      hints: [
        String.raw`\((x';y')=(x\cos\alpha-y\sin\alpha;\ x\sin\alpha+y\cos\alpha)\).`,
        String.raw`\(\cos90^\circ=0\), \(\sin90^\circ=1\).`,
      ],
      answer: String.raw`\((0;2)\)`,
      check: ["(0;2)", "(0,2)"],
      solution: [
        { t: "formula", latex: String.raw`A'(0;2).` },
      ],
    },
    {
      id: "pltrans-7",
      statement: String.raw`Гомотетия с центром в начале координат и коэффициентом 2 переводит точку \(A(3;-1)\) в \(A'\). Найдите координаты \(A'\).`,
      hints: [
        String.raw`\(A'=kA\) для центра в начале координат.`,
        String.raw`\((6;-2)\).`,
      ],
      answer: String.raw`\((6;-2)\)`,
      check: ["(6;-2)", "(6,-2)", "(6;−2)"],
      solution: [
        { t: "formula", latex: String.raw`A'(6;-2).` },
      ],
    },
    {
      id: "pltrans-8",
      statement: "Площадь треугольника равна 5. Найдите площадь треугольника, полученного гомотетией с коэффициентом 3.",
      hints: [
        String.raw`\(S'=k^2S\).`,
        String.raw`\(S'=9\cdot5=45\).`,
      ],
      answer: "45",
      check: ["45"],
      solution: [
        { t: "formula", latex: String.raw`S'=45.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают осевую и центральную симметрии.",
    "Неверно меняют знаки координат при отражении относительно осей.",
    "Забывают, что при центральной симметрии обе координаты меняют знак относительно центра.",
    "При гомотетии умножают площадь на k, а не на k².",
    "Считают, что гомотетия с отрицательным коэффициентом не сохраняет форму.",
    "Путают поворот по часовой стрелке и против часовой стрелки.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Преобразование", "Формула"],
    rows: [
      ["Симметрия Ox", String.raw`\((x;-y)\)`],
      ["Симметрия Oy", String.raw`\((-x;y)\)`],
      ["Центральная (O)", String.raw`\((-x;-y)\)`],
      ["Центральная (a;b)", String.raw`\((2a-x;2b-y)\)`],
      ["Поворот на α", String.raw`\((x\cos\alpha-y\sin\alpha;x\sin\alpha+y\cos\alpha)\)`],
      ["Перенос", String.raw`\((x+a;y+b)\)`],
      ["Гомотетия", String.raw`\(X'=O+k(X-O)\)`],
      ["Длины", String.raw`\(A'B'=|k|AB\)`],
      ["Площади", String.raw`\(S'=k^2S\)`],
    ],
  },

  cards: [
    {
      id: "pltrans-card-1",
      front: "Формула центральной симметрии относительно начала координат?",
      back: "(x; y) → (−x; −y).",
    },
    {
      id: "pltrans-card-2",
      front: "Как меняются площади при гомотетии с коэффициентом k?",
      back: "Умножаются на k².",
    },
    {
      id: "pltrans-card-3",
      front: "Чем является центральная симметрия?",
      back: "Поворотом на 180°.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-circles", "math-vec-operations"],
};
