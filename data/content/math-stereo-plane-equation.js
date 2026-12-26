/* ============================================================
   Тема «Уравнение плоскости. Метод координат».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-plane-equation",

  theory: [
    { t: "h", text: "Уравнение плоскости" },
    {
      t: "definition",
      term: "Уравнение плоскости",
      text: String.raw`Уравнение \(Ax+By+Cz+D=0\), которому удовлетворяют координаты всех точек плоскости.`,
    },
    {
      t: "formula",
      latex: String.raw`Ax+By+Cz+D=0`,
      caption: "Общее уравнение плоскости",
      variables: String.raw`\(A,B,C,D\) — коэффициенты.`,
      conditions: "A, B, C не равны нулю одновременно.",
      example: String.raw`\(x+2y+2z-9=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec n=(A;B;C)`,
      caption: "Нормальный вектор",
      variables: String.raw`\(\vec n\) — вектор, перпендикулярный плоскости.`,
      conditions: "Коэффициенты при x, y, z — координаты нормали.",
      example: String.raw`Для \(x+2y+2z-9=0\): \(\vec n=(1;2;2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`A(x-x_0)+B(y-y_0)+C(z-z_0)=0`,
      caption: "Плоскость через точку с нормалью",
      variables: String.raw`\((x_0;y_0;z_0)\) — точка, \((A;B;C)\) — нормаль.`,
      conditions: "Заданы точка и нормальный вектор.",
      example: String.raw`\((1;2;3)\), \(\vec n=(1;-1;2)\): \(x-y+2z-5=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec n=\overrightarrow{AB}\times\overrightarrow{AC}`,
      caption: "Нормаль по трём точкам",
      variables: String.raw`\(A,B,C\) — три точки плоскости.`,
      conditions: "Точки не лежат на одной прямой.",
      example: String.raw`Векторное произведение даёт нормаль.`,
    },
    {
      t: "formula",
      latex: String.raw`\begin{vmatrix}x-x_1&y-y_1&z-z_1\\x_2-x_1&y_2-y_1&z_2-z_1\\x_3-x_1&y_3-y_1&z_3-z_1\end{vmatrix}=0`,
      caption: "Уравнение плоскости через три точки",
      variables: String.raw`\(A(x_1;y_1;z_1)\), \(B(x_2;y_2;z_2)\), \(C(x_3;y_3;z_3)\).`,
      conditions: "Точки не коллинеарны.",
      example: String.raw`Определитель раскрывается в уравнение плоскости.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac xa+\frac yb+\frac zc=1`,
      caption: "Уравнение плоскости в отрезках",
      variables: String.raw`\(a,b,c\) — точки пересечения с осями.`,
      conditions: String.raw`\(a,b,c\ne0\).`,
      example: String.raw`\(a=1,b=1,c=1\): \(x+y+z=1\).`,
    },
    { t: "h", text: "Углы и расстояния" },
    {
      t: "formula",
      latex: String.raw`d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}`,
      caption: "Расстояние от точки до плоскости",
      variables: String.raw`\(P(x_0;y_0;z_0)\), плоскость \(Ax+By+Cz+D=0\).`,
      conditions: String.raw`\(A^2+B^2+C^2\ne0\).`,
      example: String.raw`\((1;2;3)\) и \(x+2y+2z-9=0\): \(d=\frac23\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}`,
      caption: "Угол между плоскостями",
      variables: String.raw`\(\vec n_1,\vec n_2\) — нормали плоскостей.`,
      conditions: "Нормали ненулевые.",
      example: String.raw`\((1;1;0)\) и \((1;0;0)\): \(\varphi=45^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec n_1\cdot\vec n_2=0`,
      caption: "Перпендикулярные плоскости",
      variables: String.raw`\(\vec n_1,\vec n_2\) — нормали.`,
      conditions: "Скалярное произведение нормалей равно нулю.",
      example: String.raw`\((1;0;0)\) и \((0;1;0)\): плоскости перпендикулярны.`,
    },
    {
      t: "formula",
      latex: String.raw`\vec n_1\parallel\vec n_2`,
      caption: "Параллельные плоскости",
      variables: String.raw`\(\vec n_1,\vec n_2\) — нормали.`,
      conditions: "Нормали коллинеарны.",
      example: String.raw`\(z=0\) и \(z=5\): нормали \((0;0;1)\) и \((0;0;1)\).`,
    },
    {
      t: "theorem",
      title: "Уравнение плоскости",
      statement: String.raw`Плоскость с нормалью \(\vec n=(A;B;C)\), проходящая через точку \(A(x_0;y_0;z_0)\), задаётся уравнением \(A(x-x_0)+B(y-y_0)+C(z-z_0)=0\).`,
      conditions: "Нормаль ненулевая.",
      proof: [
        { t: "p", text: "Вектор от точки A до любой точки X плоскости перпендикулярен нормали." },
        { t: "p", text: "Их скалярное произведение равно нулю; это и есть уравнение." },
      ],
    },
    {
      t: "theorem",
      title: "Расстояние от точки до плоскости",
      statement: String.raw`\(d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}\).`,
      conditions: "Плоскость Ax + By + Cz + D = 0.",
      proof: [
        { t: "p", text: "Расстояние равно модулю проекции вектора от точки до любой точки плоскости на нормаль." },
        { t: "p", text: "Вычисление проекции даёт формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Угол между плоскостями",
      statement: String.raw`\(\cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}\).`,
      conditions: "n₁, n₂ — нормали плоскостей.",
      proof: [
        { t: "p", text: "Угол между плоскостями равен острому углу между нормалями." },
        { t: "p", text: "Модуль скалярного произведения даёт косинус острого угла." },
      ],
    },
    {
      t: "theorem",
      title: "Перпендикулярность плоскостей",
      statement: String.raw`\(\alpha\perp\beta\Leftrightarrow\vec n_1\cdot\vec n_2=0\).`,
      conditions: "n₁, n₂ — нормали.",
      proof: [
        { t: "p", text: "Перпендикулярные плоскости имеют перпендикулярные нормали." },
        { t: "p", text: "Скалярное произведение перпендикулярных векторов равно нулю." },
      ],
    },
    {
      t: "svg",
      title: "Плоскость и нормальный вектор",
      caption: "Нормальный вектор n перпендикулярен плоскости α.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Плоскость и нормальный вектор">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="100,190 400,150 480,260 180,300"/>
    <line x1="280" y1="150" x2="280" y2="40"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="288" y="45">n</text>
    <text x="400" y="285">α</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Уравнение плоскости и метод координат позволяют вычислять углы и расстояния в пространстве. Важно правильно находить нормальный вектор и следить за знаками в формулах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Плоскость задаётся уравнением Ax + By + Cz + D = 0, а вектор (A; B; C) перпендикулярен ей.",
    blocks: [
      {
        t: "p",
        text: "Чтобы составить уравнение плоскости через точку, подставьте её координаты в уравнение с известной нормалью.",
      },
      {
        t: "p",
        text: "Расстояние от точки до плоскости вычисляют по формуле с модулем и корнем из суммы квадратов коэффициентов нормали.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Составьте уравнение плоскости, проходящей через точку \(A(1;2;3)\) с нормалью \(\vec n(1;-1;2)\).`,
      steps: [
        {
          text: String.raw`\(1(x-1)-1(y-2)+2(z-3)=0\).`,
          why: "Формула плоскости через точку.",
        },
        {
          text: String.raw`\(x-y+2z-5=0\).`,
          why: "Раскрыли скобки.",
        },
      ],
      answer: String.raw`\(x-y+2z-5=0\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите расстояние от точки \((1;2;3)\) до плоскости \(x+2y+2z-9=0\).`,
      steps: [
        {
          text: String.raw`\(d=\frac{|1+4+6-9|}{\sqrt{1+4+4}}\).`,
          why: "Формула расстояния.",
        },
        {
          text: String.raw`\(d=\frac23\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac23\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((1;1;0)\) и \((1;0;0)\).`,
      steps: [
        {
          text: String.raw`\(\vec n_1\cdot\vec n_2=1\).`,
          why: "Скалярное произведение.",
        },
        {
          text: String.raw`\(\cos\varphi=\frac1{\sqrt2}\Rightarrow\varphi=45^\circ\).`,
          why: "Формула угла.",
        },
      ],
      answer: String.raw`\(45^\circ\)`,
    },
  ],

  problems: [
    {
      id: "stplane-1",
      statement: String.raw`Составьте уравнение плоскости, проходящей через точку \((1;2;3)\) с нормалью \((1;-1;2)\).`,
      hints: [
        String.raw`\(A(x-x_0)+B(y-y_0)+C(z-z_0)=0\).`,
        String.raw`\(x-y+2z-5=0\).`,
      ],
      answer: String.raw`\(x-y+2z-5=0\)`,
      check: ["x-y+2z-5=0", "x−y+2z−5=0", "x-y+2z-5=0"],
      solution: [
        { t: "formula", latex: String.raw`x-y+2z-5=0.` },
      ],
    },
    {
      id: "stplane-2",
      statement: String.raw`Составьте уравнение плоскости, проходящей через начало координат с нормалью \((2;-3;1)\).`,
      hints: [
        "D = 0, так как плоскость через начало координат.",
        String.raw`\(2x-3y+z=0\).`,
      ],
      answer: String.raw`\(2x-3y+z=0\)`,
      check: ["2x-3y+z=0", "2x−3y+z=0"],
      solution: [
        { t: "formula", latex: String.raw`2x-3y+z=0.` },
      ],
    },
    {
      id: "stplane-3",
      statement: String.raw`Найдите расстояние от точки \((1;2;3)\) до плоскости \(x+2y+2z-9=0\).`,
      hints: [
        String.raw`\(d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}\).`,
        String.raw`\(d=\frac23\).`,
      ],
      answer: String.raw`\(\frac23\)`,
      check: ["2/3", "0.667", "0,667"],
      solution: [
        { t: "formula", latex: String.raw`d=\frac23.` },
      ],
    },
    {
      id: "stplane-4",
      statement: String.raw`Найдите расстояние от начала координат до плоскости \(2x+2y+z-6=0\).`,
      hints: [
        String.raw`\(d=\frac{|0+0+0-6|}{\sqrt{4+4+1}}\).`,
        String.raw`\(d=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`d=2.` },
      ],
    },
    {
      id: "stplane-5",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((1;0;0)\) и \((0;1;0)\).`,
      hints: [
        "Нормали перпендикулярны.",
        String.raw`\(90^\circ\).`,
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=90^\circ.` },
      ],
    },
    {
      id: "stplane-6",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((1;1;0)\) и \((1;0;0)\).`,
      hints: [
        String.raw`\(\cos\varphi=\frac{1}{\sqrt2}\).`,
        String.raw`\(45^\circ\).`,
      ],
      answer: String.raw`\(45^\circ\)`,
      check: ["45", "45°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=45^\circ.` },
      ],
    },
    {
      id: "stplane-7",
      statement: String.raw`При каком \(x\) плоскости с нормалями \((1;2;3)\) и \((2;x;0)\) перпендикулярны?`,
      hints: [
        "Скалярное произведение нормалей равно нулю.",
        String.raw`\(2+2x=0\Rightarrow x=-1\).`,
      ],
      answer: "−1",
      check: ["-1", "−1"],
      solution: [
        { t: "formula", latex: String.raw`x=-1.` },
      ],
    },
    {
      id: "stplane-8",
      statement: String.raw`Составьте уравнение плоскости, проходящей через точки \(A(1;0;0)\), \(B(0;1;0)\), \(C(0;0;1)\).`,
      hints: [
        "Плоскость в отрезках: x/a + y/b + z/c = 1.",
        String.raw`\(x+y+z=1\).`,
      ],
      answer: String.raw`\(x+y+z=1\)`,
      check: ["x+y+z=1", "x+y+z=1"],
      solution: [
        { t: "formula", latex: String.raw`x+y+z=1.` },
      ],
    },
  ],

  commonMistakes: [
    "Неверно определяют нормальный вектор по уравнению плоскости.",
    "Забывают, что в уравнении плоскости все три коэффициента не могут быть нулевыми.",
    "Ошибаются в знаке при подстановке координат точки в уравнение.",
    "Путают угол между плоскостями с углом между нормалями без учёта модуля.",
    "Неверно применяют формулу расстояния от точки до плоскости.",
    "Считают, что параллельные плоскости всегда совпадают.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Плоскость", String.raw`\(Ax+By+Cz+D=0\)`],
      ["Нормаль", String.raw`\(\vec n=(A;B;C)\)`],
      ["Через точку", String.raw`\(A(x-x_0)+B(y-y_0)+C(z-z_0)=0\)`],
      ["Нормаль по точкам", String.raw`\(\vec n=\overrightarrow{AB}\times\overrightarrow{AC}\)`],
      ["В отрезках", String.raw`\(\frac xa+\frac yb+\frac zc=1\)`],
      ["Расстояние", String.raw`\(d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}\)`],
      ["Угол", String.raw`\(\cos\varphi=\frac{|n_1\cdot n_2|}{|n_1||n_2|}\)`],
      ["Перпендикулярность", String.raw`\(\vec n_1\cdot\vec n_2=0\)`],
    ],
  },

  cards: [
    {
      id: "stplane-card-1",
      front: "Общее уравнение плоскости?",
      back: "Ax + By + Cz + D = 0.",
    },
    {
      id: "stplane-card-2",
      front: "Какой вектор является нормалью к плоскости Ax + By + Cz + D = 0?",
      back: "(A; B; C).",
    },
    {
      id: "stplane-card-3",
      front: "Как найти угол между плоскостями?",
      back: "Через угол между нормалями: cos φ = |n₁·n₂|/(|n₁||n₂|).",
    },
  ],

  related: ["math-stereo-angles", "math-stereo-coordinates", "math-vec-dot-product"],
};
