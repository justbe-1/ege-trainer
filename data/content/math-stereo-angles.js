/* ============================================================
   Тема «Углы и расстояния в пространстве».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-angles",

  theory: [
    { t: "h", text: "Угол между прямыми" },
    {
      t: "definition",
      term: "Угол между прямыми в пространстве",
      text: "Угол между их параллельными копиями, проведёнными через одну точку; выбирается меньший из смежных углов.",
    },
    {
      t: "formula",
      latex: String.raw`\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}`,
      caption: "Угол между прямыми через направляющие векторы",
      variables: String.raw`\(\vec a,\vec b\) — направляющие векторы прямых.`,
      conditions: "Формула даёт острый угол между прямыми.",
      example: String.raw`Направления \((1;0;0)\) и \((0;1;0)\): \(\varphi=90^\circ\).`,
    },
    { t: "h", text: "Угол между прямой и плоскостью" },
    {
      t: "definition",
      term: "Угол между прямой и плоскостью",
      text: "Угол между прямой и её проекцией на плоскость.",
    },
    {
      t: "formula",
      latex: String.raw`\sin\varphi=\frac{|\vec a\cdot\vec n|}{|\vec a||\vec n|}`,
      caption: "Через направляющий вектор и нормаль",
      variables: String.raw`\(\vec a\) — направляющий вектор прямой, \(\vec n\) — нормаль к плоскости.`,
      conditions: "φ — угол между прямой и плоскостью.",
      example: String.raw`Прямая перпендикулярна плоскости: \(\sin\varphi=1\), \(\varphi=90^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=0^\circ`,
      caption: "Прямая параллельна плоскости или лежит в ней",
      variables: String.raw`\(\varphi\) — угол между прямой и плоскостью.`,
      conditions: "Прямая не пересекает плоскость под углом.",
      example: String.raw`Прямая в плоскости: \(\varphi=0^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=90^\circ`,
      caption: "Прямая перпендикулярна плоскости",
      variables: String.raw`\(\varphi\) — угол между прямой и плоскостью.`,
      conditions: "Прямая перпендикулярна всем прямым плоскости.",
      example: String.raw`Столб перпендикулярен полу.`,
    },
    { t: "h", text: "Расстояние от точки до плоскости" },
    {
      t: "definition",
      term: "Расстояние от точки до плоскости",
      text: "Длина перпендикуляра, проведённого из точки к плоскости.",
    },
    {
      t: "formula",
      latex: String.raw`d=PH,\quad PH\perp\alpha`,
      caption: "Определение",
      variables: String.raw`\(P\) — точка, \(H\) — основание перпендикуляра.`,
      conditions: "H лежит в плоскости α.",
      example: String.raw`Если \(PH=5\), расстояние равно 5.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}`,
      caption: "Расстояние по координатам",
      variables: String.raw`\(P(x_0;y_0;z_0)\), плоскость \(Ax+By+Cz+D=0\).`,
      conditions: "A² + B² + C² ≠ 0.",
      example: String.raw`\((1;2;3)\) и \(x+2y+2z-9=0\): \(d=\frac23\).`,
    },
    { t: "h", text: "Расстояние между скрещивающимися прямыми" },
    {
      t: "definition",
      term: "Общий перпендикуляр",
      text: "Отрезок, перпендикулярный обеим скрещивающимся прямым и соединяющий их.",
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{|(\vec a\times\vec b)\cdot(P-Q)|}{|\vec a\times\vec b|}`,
      caption: "Расстояние между скрещивающимися прямыми",
      variables: String.raw`\(\vec a,\vec b\) — направляющие, \(P,Q\) — точки на прямых.`,
      conditions: "Прямые скрещиваются.",
      example: String.raw`Смешанное произведение даёт объём параллелепипеда.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{|D_1-D_2|}{\sqrt{A^2+B^2+C^2}}`,
      caption: "Расстояние между параллельными плоскостями",
      variables: String.raw`\(Ax+By+Cz+D_1=0\), \(Ax+By+Cz+D_2=0\).`,
      conditions: "Плоскости параллельны.",
      example: String.raw`\(z=0\) и \(z=5\): \(d=5\).`,
    },
    { t: "h", text: "Диагональ прямоугольного параллелепипеда" },
    {
      t: "formula",
      latex: String.raw`d=\sqrt{a^2+b^2+c^2}`,
      caption: "Диагональ прямоугольного параллелепипеда",
      variables: String.raw`\(a,b,c\) — измерения.`,
      conditions: "Прямоугольный параллелепипед.",
      example: String.raw`\(3,4,12\): \(d=13\).`,
    },
    {
      t: "formula",
      latex: String.raw`d=a\sqrt3`,
      caption: "Диагональ куба",
      variables: String.raw`\(a\) — ребро куба.`,
      conditions: "Куб с ребром a.",
      example: String.raw`\(a=1\): \(d=\sqrt3\).`,
    },
    {
      t: "theorem",
      title: "Угол между прямыми",
      statement: String.raw`\(\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}\).`,
      conditions: "Направляющие векторы не нулевые.",
      proof: [
        { t: "p", text: "Переносят прямые в одну точку; угол между ними равен углу между направляющими векторами." },
        { t: "p", text: "Модуль скалярного произведения даёт острый угол." },
      ],
    },
    {
      t: "theorem",
      title: "Угол между прямой и плоскостью",
      statement: String.raw`\(\sin\varphi=\frac{|\vec a\cdot\vec n|}{|\vec a||\vec n|}\).`,
      conditions: "a — направляющий вектор прямой, n — нормаль плоскости.",
      proof: [
        { t: "p", text: "Угол между прямой и её проекцией дополняет до 90° угол между прямой и нормалью." },
        { t: "p", text: "Синус исходного угла равен косинусу угла с нормалью." },
      ],
    },
    {
      t: "theorem",
      title: "Расстояние от точки до плоскости",
      statement: String.raw`\(d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}\).`,
      conditions: "Плоскость Ax + By + Cz + D = 0.",
      proof: [
        { t: "p", text: "Расстояние равно проекции вектора от точки до любой точки плоскости на нормаль." },
        { t: "p", text: "Модуль этой проекции даёт формулу." },
      ],
    },
    {
      t: "svg",
      title: "Угол между прямой и плоскостью",
      caption: "φ — угол между наклонной PA и её проекцией HA на плоскость α.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Угол между прямой и плоскостью">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="100,200 400,160 480,260 180,300"/>
    <line x1="250" y1="50" x2="420" y2="205"/>
    <line x1="250" y1="50" x2="250" y2="225" stroke-dasharray="6 6"/>
    <line x1="250" y1="225" x2="420" y2="205"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="230" y="42">P</text>
    <text x="428" y="210">A</text>
    <text x="240" y="240">H</text>
    <text x="335" y="215">φ</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Углы и расстояния в пространстве вычисляются через векторы и координаты. Важно различать расстояние от точки до плоскости и расстояние между скрещивающимися прямыми.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Угол между прямой и плоскостью — это угол между прямой и её проекцией; расстояние от точки до плоскости — длина перпендикуляра.",
    blocks: [
      {
        t: "p",
        text: "Диагональ прямоугольного параллелепипеда находится как корень из суммы квадратов трёх измерений.",
      },
      {
        t: "p",
        text: "Для скрещивающихся прямых расстояние равно длине их общего перпендикуляра.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите угол между прямыми с направляющими векторами \((1;0;0)\) и \((0;1;0)\).`,
      steps: [
        {
          text: String.raw`\(\vec a\cdot\vec b=0\).`,
          why: "Скалярное произведение.",
        },
        {
          text: String.raw`\(\cos\varphi=0\Rightarrow\varphi=90^\circ\).`,
          why: "Угол между прямыми.",
        },
      ],
      answer: String.raw`\(90^\circ\)`,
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
      statement: "Найдите диагональ прямоугольного параллелепипеда с измерениями 3, 4 и 12.",
      steps: [
        {
          text: String.raw`\(d=\sqrt{3^2+4^2+12^2}\).`,
          why: "Формула диагонали.",
        },
        {
          text: String.raw`\(d=\sqrt{169}=13\).`,
          why: "Вычисление.",
        },
      ],
      answer: "13",
    },
  ],

  problems: [
    {
      id: "sdia-1",
      statement: String.raw`Найдите угол между прямыми с направляющими векторами \((1;1;0)\) и \((1;-1;0)\).`,
      hints: [
        String.raw`\(\vec a\cdot\vec b=1-1=0\).`,
        "Угол 90°.",
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=90^\circ.` },
      ],
    },
    {
      id: "sdia-2",
      statement: String.raw`Найдите угол между прямыми с направляющими векторами \((1;0;0)\) и \((1;1;0)\).`,
      hints: [
        String.raw`\(\cos\varphi=\frac{1}{\sqrt2}\).`,
        String.raw`\(\varphi=45^\circ\).`,
      ],
      answer: String.raw`\(45^\circ\)`,
      check: ["45", "45°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=45^\circ.` },
      ],
    },
    {
      id: "sdia-3",
      statement: String.raw`Найдите расстояние от точки \((1;2;3)\) до плоскости \(x+2y+2z-9=0\).`,
      hints: [
        String.raw`\(d=\frac{|1+4+6-9|}{3}\).`,
        String.raw`\(d=\frac23\).`,
      ],
      answer: String.raw`\(\frac23\)`,
      check: ["2/3", "0.667", "0,667"],
      solution: [
        { t: "formula", latex: String.raw`d=\frac23.` },
      ],
    },
    {
      id: "sdia-4",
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
      id: "sdia-5",
      statement: String.raw`Найдите диагональ прямоугольного параллелепипеда с измерениями 2, 3 и 6.`,
      hints: [
        String.raw`\(\sqrt{4+9+36}\).`,
        "Ответ 7.",
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "formula", latex: String.raw`d=7.` },
      ],
    },
    {
      id: "sdia-6",
      statement: String.raw`Найдите диагональ куба с ребром 1.`,
      hints: [
        String.raw`\(\sqrt{1+1+1}\).`,
        String.raw`\(\sqrt3\).`,
      ],
      answer: String.raw`\(\sqrt3\)`,
      check: ["sqrt(3)", "√3", "sqrt3"],
      solution: [
        { t: "formula", latex: String.raw`d=\sqrt3.` },
      ],
    },
    {
      id: "sdia-7",
      statement: String.raw`Прямая имеет направляющий вектор \((0;0;1)\), плоскость задана уравнением \(z=0\). Найдите угол между прямой и плоскостью.`,
      hints: [
        "Прямая перпендикулярна плоскости z = 0.",
        String.raw`\(\varphi=90^\circ\).`,
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=90^\circ.` },
      ],
    },
    {
      id: "sdia-8",
      statement: String.raw`Найдите расстояние от точки \((1;0;0)\) до плоскости \(x=3\).`,
      hints: [
        "Это расстояние между точкой и плоскостью x = 3.",
        "Оно равно 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`d=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают взять модуль скалярного произведения при нахождении угла между прямыми.",
    "Путают синус и косинус в формуле угла между прямой и плоскостью.",
    "Неверно выбирают нормаль к плоскости.",
    "Забывают, что расстояние — величина неотрицательная.",
    "Путают расстояние между скрещивающимися прямыми с расстояние между параллельными.",
    "Ошибаются в знаке в формуле расстояния от точки до плоскости.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Ситуация", "Формула"],
    rows: [
      ["Угол между прямыми", String.raw`\(\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}\)`],
      ["Прямая и плоскость", String.raw`\(\sin\varphi=\frac{|\vec a\cdot\vec n|}{|\vec a||\vec n|}\)`],
      ["Точка и плоскость", String.raw`\(d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}\)`],
      ["Параллельные плоскости", String.raw`\(d=\frac{|D_1-D_2|}{\sqrt{A^2+B^2+C^2}}\)`],
      ["Скрещивающиеся", String.raw`\(d=\frac{|(a\times b)\cdot(P-Q)|}{|a\times b|}\)`],
      ["Диагональ", String.raw`\(d=\sqrt{a^2+b^2+c^2}\)`],
      ["Куб", String.raw`\(d=a\sqrt3\)`],
      ["Прямая параллельна", String.raw`\(\varphi=0^\circ\)`],
    ],
  },

  cards: [
    {
      id: "sdia-card-1",
      front: "Как найти угол между прямой и плоскостью?",
      back: "Через синус: sin φ = |a·n|/(|a||n|).",
    },
    {
      id: "sdia-card-2",
      front: "Диагональ прямоугольного параллелепипеда?",
      back: "√(a² + b² + c²).",
    },
    {
      id: "sdia-card-3",
      front: "Чему равно расстояние от точки до плоскости?",
      back: "|Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²).",
    },
  ],

  related: ["math-stereo-perpendicular", "math-stereo-dihedral", "math-vec-operations"],
};
