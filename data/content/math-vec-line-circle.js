/* ============================================================
   Тема «Уравнения прямой и окружности».
   Раздел: Векторы и координаты (математика).
   ============================================================ */

export default {
  id: "math-vec-line-circle",

  theory: [
    { t: "h", text: "Уравнение окружности" },
    {
      t: "formula",
      latex: String.raw`(x-a)^2+(y-b)^2=R^2`,
      caption: "Уравнение окружности",
      variables: String.raw`\((a;b)\) — центр, \(R\) — радиус.`,
      conditions: String.raw`\(R>0\).`,
      example: String.raw`\((x-2)^2+(y+3)^2=9\): центр \((2;-3)\), \(R=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2+y^2+Dx+Ey+F=0`,
      caption: "Общее уравнение окружности",
      variables: String.raw`\(D,E,F\) — коэффициенты.`,
      conditions: String.raw`\(D^2+E^2-4F>0\).`,
      example: String.raw`\(x^2+y^2-2x+4y-4=0\).`,
    },
    {
      t: "theorem",
      title: "Уравнение окружности",
      statement: "Окружность с центром (a; b) и радиусом R задаётся уравнением (x − a)² + (y − b)² = R².",
      conditions: "R > 0.",
      proof: [
        { t: "p", text: "Точка (x; y) лежит на окружности тогда и только тогда, когда расстояние до центра равно R." },
        { t: "formula", latex: String.raw`\sqrt{(x-a)^2+(y-b)^2}=R.` },
        { t: "p", text: "Возведение в квадрат даёт уравнение." },
      ],
    },
    { t: "h", text: "Уравнение прямой" },
    {
      t: "formula",
      latex: String.raw`Ax+By+C=0`,
      caption: "Общее уравнение прямой",
      variables: String.raw`\(A,B,C\) — коэффициенты.`,
      conditions: "A и B не равны нулю одновременно.",
      example: String.raw`\(2x-3y+1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=kx+b`,
      caption: "Уравнение с угловым коэффициентом",
      variables: String.raw`\(k\) — угловой коэффициент, \(b\) — ордината пересечения с Oy.`,
      conditions: "Прямая не вертикальна.",
      example: String.raw`\(y=2x-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y-y_0=k(x-x_0)`,
      caption: "Прямая через точку с угловым коэффициентом",
      variables: String.raw`\((x_0;y_0)\) — точка.`,
      conditions: "Прямая не вертикальна.",
      example: String.raw`Через (1;2) с k=3: \(y-2=3(x-1)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{y-y_1}{y_2-y_1}=\frac{x-x_1}{x_2-x_1}`,
      caption: "Прямая через две точки",
      variables: String.raw`\((x_1;y_1)\), \((x_2;y_2)\) — точки.`,
      conditions: String.raw`\(x_1\ne x_2\), \(y_1\ne y_2\).`,
      example: String.raw`\((1;2)\), \((3;6)\): \(\frac{y-2}{4}=\frac{x-1}{2}\).`,
    },
    { t: "h", text: "Расстояние от точки до прямой" },
    {
      t: "formula",
      latex: String.raw`d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}`,
      caption: "Расстояние от точки до прямой",
      variables: String.raw`\((x_0;y_0)\) — точка, \(Ax+By+C=0\) — прямая.`,
      conditions: String.raw`\(A^2+B^2\ne0\).`,
      example: String.raw`\((1;2)\) и \(3x+4y-5=0\): \(d=\frac65\).`,
    },
    { t: "h", text: "Прямая и окружность" },
    {
      t: "formula",
      latex: String.raw`d=R`,
      caption: "Касание",
      variables: String.raw`\(d\) — расстояние от центра до прямой.`,
      conditions: "Прямая касается окружности.",
      example: String.raw`Окружность \(x^2+y^2=25\) и \(y=5\): \(d=5=R\).`,
    },
    {
      t: "formula",
      latex: String.raw`d<R`,
      caption: "Две точки пересечения",
      variables: String.raw`\(d\) — расстояние от центра до прямой.`,
      conditions: "Прямая пересекает окружность.",
      example: String.raw`\(x^2+y^2=25\) и \(x=0\): две точки.`,
    },
    {
      t: "formula",
      latex: String.raw`d>R`,
      caption: "Нет общих точек",
      variables: String.raw`\(d\) — расстояние от центра до прямой.`,
      conditions: "Прямая не пересекает окружность.",
      example: String.raw`\(x^2+y^2=4\) и \(y=3\): нет точек.`,
    },
    {
      t: "theorem",
      title: "Расстояние от точки до прямой",
      statement: String.raw`\(d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}\).`,
      conditions: "Прямая Ax + By + C = 0, точка (x₀; y₀).",
      proof: [
        { t: "p", text: "Перпендикуляр из точки к прямой имеет направление нормали (A; B)." },
        { t: "p", text: "Длина проекции на нормаль равна модулю левой части, делённому на длину нормали." },
      ],
    },
    {
      t: "theorem",
      title: "Взаимное расположение прямой и окружности",
      statement: "Прямая и окружность имеют две общие точки при d < R, одну при d = R и ни одной при d > R.",
      conditions: "d — расстояние от центра до прямой.",
      proof: [
        { t: "p", text: "Сравнивают расстояние от центра до прямой с радиусом." },
        { t: "p", text: "При равенстве прямая касается окружности, при меньшем — пересекает." },
      ],
    },
    {
      t: "svg",
      title: "Касательная к окружности",
      caption: "Расстояние от центра до касательной равно радиусу: d = R.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Окружность и касательная">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="160" r="100"/>
    <line x1="90" y1="60" x2="470" y2="60"/>
    <line x1="280" y1="160" x2="280" y2="60" stroke-dasharray="6 6"/>
  </g>
  <circle cx="280" cy="160" r="4" fill="currentColor"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="185">O</text>
    <text x="288" y="115">R</text>
    <text x="380" y="52">d = R</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Уравнения прямой и окружности используются в координатной геометрии, задачах на касание и пересечение, а также при решении систем уравнений. Важно правильно определять центр и радиус окружности.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Уравнение окружности показывает центр и радиус; уравнение прямой — её наклон и положение.",
    blocks: [
      {
        t: "p",
        text: "В (x − 2)² + (y + 3)² = 9 центр (2; −3), радиус 3. Знаки в скобках противоположны координатам центра.",
      },
      {
        t: "p",
        text: "Расстояние от точки до прямой находят по формуле с модулем и корнем.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите центр и радиус окружности \((x-2)^2+(y+3)^2=9\).`,
      steps: [
        {
          text: String.raw`Сравниваем с \((x-a)^2+(y-b)^2=R^2\).`,
          why: "Стандартный вид.",
        },
        {
          text: String.raw`\(a=2\), \(b=-3\), \(R=3\).`,
          why: "Чтение коэффициентов.",
        },
      ],
      answer: String.raw`центр \((2;-3)\), \(R=3\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите расстояние от точки \((1;2)\) до прямой \(3x+4y-5=0\).`,
      steps: [
        {
          text: String.raw`\(d=\frac{|3\cdot1+4\cdot2-5|}{\sqrt{3^2+4^2}}\).`,
          why: "Формула расстояния.",
        },
        {
          text: String.raw`\(d=\frac6{5}\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac65\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите уравнение прямой, проходящей через точки \((1;2)\) и \((3;6)\).`,
      steps: [
        {
          text: String.raw`\(k=\frac{6-2}{3-1}=2\).`,
          why: "Угловой коэффициент.",
        },
        {
          text: String.raw`\(y-2=2(x-1)\Rightarrow y=2x\).`,
          why: "Уравнение прямой.",
        },
      ],
      answer: String.raw`\(y=2x\)`,
    },
  ],

  problems: [
    {
      id: "vlin-1",
      statement: String.raw`Найдите радиус окружности \(x^2+y^2=25\).`,
      hints: [
        String.raw`\(R^2=25\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`R=5.` },
      ],
    },
    {
      id: "vlin-2",
      statement: String.raw`Найдите радиус окружности \(x^2+y^2=16\).`,
      hints: [
        String.raw`\(R^2=16\).`,
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`R=4.` },
      ],
    },
    {
      id: "vlin-3",
      statement: String.raw`Найдите центр окружности \((x-2)^2+(y+3)^2=9\).`,
      hints: [
        "Знаки в скобках противоположны координатам центра.",
        String.raw`\((2;-3)\).`,
      ],
      answer: String.raw`\((2;-3)\)`,
      check: ["(2;-3)", "(2,-3)", "(2;−3)"],
      solution: [
        { t: "formula", latex: String.raw`(2;-3).` },
      ],
    },
    {
      id: "vlin-4",
      statement: String.raw`Найдите радиус окружности \((x-1)^2+(y-1)^2=4\).`,
      hints: [
        String.raw`\(R^2=4\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`R=2.` },
      ],
    },
    {
      id: "vlin-5",
      statement: String.raw`Найдите расстояние от точки \((1;2)\) до прямой \(3x+4y-5=0\).`,
      hints: [
        String.raw`\(d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}\).`,
        String.raw`\(\frac{|3+8-5|}{5}=\frac65\).`,
      ],
      answer: String.raw`\(\frac65\)`,
      check: ["6/5", "1.2", "1,2"],
      solution: [
        { t: "formula", latex: String.raw`d=\frac65.` },
      ],
    },
    {
      id: "vlin-6",
      statement: String.raw`Найдите расстояние от точки \((2;3)\) до прямой \(3x+4y-5=0\).`,
      hints: [
        String.raw`\(\frac{|6+12-5|}{5}\).`,
        String.raw`\(\frac{13}{5}\).`,
      ],
      answer: String.raw`\(\frac{13}{5}\)`,
      check: ["13/5", "2.6", "2,6"],
      solution: [
        { t: "formula", latex: String.raw`d=\frac{13}{5}.` },
      ],
    },
    {
      id: "vlin-7",
      statement: String.raw`Найдите уравнение прямой, проходящей через точки \((1;2)\) и \((3;6)\).`,
      hints: [
        String.raw`\(k=\frac{6-2}{3-1}=2\).`,
        String.raw`\(y-2=2(x-1)\).`,
      ],
      answer: String.raw`\(y=2x\)`,
      check: ["y=2x", "y=2*x"],
      solution: [
        { t: "formula", latex: String.raw`y=2x.` },
      ],
    },
    {
      id: "vlin-8",
      statement: String.raw`Сколько общих точек имеют окружность \(x^2+y^2=25\) и прямая \(y=5\)?`,
      hints: [
        "Расстояние от центра до прямой равно 5.",
        "Радиус тоже 5 — касание.",
      ],
      answer: "Одну",
      check: ["1", "одну", "одна", "касание"],
      solution: [
        { t: "p", text: "d = R = 5, прямая касается окружности в одной точке." },
      ],
    },
  ],

  commonMistakes: [
    "Путают знаки координат центра: в (x − a)² центр имеет координату a, в (y + b)² — координату −b.",
    "Забывают, что радиус — корень из правой части уравнения.",
    "Неверно подставляют коэффициенты в формулу расстояния от точки до прямой.",
    String.raw`Забывают модуль в числителе формулы расстояния.`,
    "Считают, что прямая и окружность всегда имеют две общие точки.",
    "Путают уравнение окружности с уравнением прямой.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Объект", "Формула"],
    rows: [
      ["Окружность", String.raw`\((x-a)^2+(y-b)^2=R^2\)`],
      ["Общее уравнение окружности", String.raw`\(x^2+y^2+Dx+Ey+F=0\)`],
      ["Прямая", String.raw`\(Ax+By+C=0\)`],
      ["С угловым коэффициентом", String.raw`\(y=kx+b\)`],
      ["Через точку", String.raw`\(y-y_0=k(x-x_0)\)`],
      ["Через две точки", String.raw`\(\frac{y-y_1}{y_2-y_1}=\frac{x-x_1}{x_2-x_1}\)`],
      ["Расстояние", String.raw`\(d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}\)`],
      ["Касание", String.raw`\(d=R\)`],
    ],
  },

  cards: [
    {
      id: "vlin-card-1",
      front: "Уравнение окружности с центром (a; b) и радиусом R?",
      back: "(x − a)² + (y − b)² = R².",
    },
    {
      id: "vlin-card-2",
      front: "Как найти радиус окружности x² + y² = 25?",
      back: "R = √25 = 5.",
    },
    {
      id: "vlin-card-3",
      front: "Формула расстояния от точки до прямой?",
      back: "|Ax₀ + By₀ + C| / √(A² + B²).",
    },
  ],

  related: ["math-vec-coordinates", "math-eq-systems", "math-func-linear-quad"],
};
