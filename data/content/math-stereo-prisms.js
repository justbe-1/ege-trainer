/* ============================================================
   Тема «Призма и параллелепипед».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-prisms",

  theory: [
    { t: "h", text: "Призма" },
    {
      t: "definition",
      term: "Призма",
      text: "Многогранник с двумя равными параллельными основаниями и боковыми гранями-параллелограммами.",
    },
    {
      t: "definition",
      term: "Прямая и наклонная призма",
      text: "Прямая призма имеет боковые рёбра, перпендикулярные основаниям; наклонная — нет.",
    },
    {
      t: "formula",
      latex: String.raw`V=S_{\mathrm{base}}h`,
      caption: "Объём призмы",
      variables: String.raw`\(S_{\mathrm{base}}\) — площадь основания, \(h\) — высота.`,
      conditions: "Высота — расстояние между плоскостями оснований.",
      example: String.raw`\(S_{\mathrm{base}}=12\), \(h=5\): \(V=60\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{lat}}=P_{\mathrm{base}}h`,
      caption: "Боковая поверхность прямой призмы",
      variables: String.raw`\(P_{\mathrm{base}}\) — периметр основания.`,
      conditions: "Призма прямая.",
      example: String.raw`\(P=10\), \(h=4\): \(S_{\mathrm{lat}}=40\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{full}}=2S_{\mathrm{base}}+S_{\mathrm{lat}}`,
      caption: "Полная поверхность призмы",
      variables: String.raw`\(S_{\mathrm{base}}\) — площадь основания.`,
      conditions: "Любая призма.",
      example: String.raw`\(S_{\mathrm{base}}=12\), \(S_{\mathrm{lat}}=40\): \(S_{\mathrm{full}}=64\).`,
    },
    {
      t: "formula",
      latex: String.raw`h=l\sin\alpha`,
      caption: "Высота наклонной призмы",
      variables: String.raw`\(l\) — боковое ребро, \(\alpha\) — угол ребра с плоскостью основания.`,
      conditions: "Наклонная призма.",
      example: String.raw`\(l=10\), \(\alpha=30^\circ\): \(h=5\).`,
    },
    { t: "h", text: "Параллелепипед" },
    {
      t: "definition",
      term: "Параллелепипед",
      text: "Призма, основанием которой является параллелограмм.",
    },
    {
      t: "formula",
      latex: String.raw`V=abc`,
      caption: "Объём прямоугольного параллелепипеда",
      variables: String.raw`\(a,b,c\) — измерения.`,
      conditions: "Прямоугольный параллелепипед.",
      example: String.raw`\(2,3,4\): \(V=24\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=2(ab+bc+ac)`,
      caption: "Полная поверхность прямоугольного параллелепипеда",
      variables: String.raw`\(a,b,c\) — измерения.`,
      conditions: "Прямоугольный параллелепипед.",
      example: String.raw`\(2,3,4\): \(S=52\).`,
    },
    {
      t: "formula",
      latex: String.raw`d^2=a^2+b^2+c^2`,
      caption: "Диагональ прямоугольного параллелепипеда",
      variables: String.raw`\(d\) — диагональ.`,
      conditions: "Прямоугольный параллелепипед.",
      example: String.raw`\(3,4,12\): \(d=13\).`,
    },
    {
      t: "formula",
      latex: String.raw`V=a^3`,
      caption: "Объём куба",
      variables: String.raw`\(a\) — ребро.`,
      conditions: "Куб.",
      example: String.raw`\(a=3\): \(V=27\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=6a^2`,
      caption: "Полная поверхность куба",
      variables: String.raw`\(a\) — ребро.`,
      conditions: "Куб.",
      example: String.raw`\(a=3\): \(S=54\).`,
    },
    {
      t: "formula",
      latex: String.raw`d=a\sqrt3`,
      caption: "Диагональ куба",
      variables: String.raw`\(a\) — ребро.`,
      conditions: "Куб.",
      example: String.raw`\(a=3\): \(d=3\sqrt3\).`,
    },
    {
      t: "theorem",
      title: "Объём призмы",
      statement: String.raw`\(V=S_{\mathrm{base}}h\).`,
      conditions: "S — площадь основания, h — высота.",
      proof: [
        { t: "p", text: "Призму можно разбить на треугольные призмы; объём каждой равен площади основания на высоту." },
      ],
    },
    {
      t: "theorem",
      title: "Боковая поверхность прямой призмы",
      statement: String.raw`\(S_{\mathrm{lat}}=P_{\mathrm{base}}h\).`,
      conditions: "Призма прямая.",
      proof: [
        { t: "p", text: "Боковые грани — прямоугольники с высотой h и сторонами основания." },
        { t: "p", text: "Сумма их площадей равна периметру основания, умноженному на h." },
      ],
    },
    {
      t: "theorem",
      title: "Диагональ прямоугольного параллелепипеда",
      statement: String.raw`\(d^2=a^2+b^2+c^2\).`,
      conditions: "Прямоугольный параллелепипед.",
      proof: [
        { t: "p", text: "Диагональ основания равна √(a²+b²)." },
        { t: "p", text: "Пространственная диагональ — гипотенуза треугольника с этой диагональю и ребром c." },
      ],
    },
    {
      t: "svg",
      title: "Прямоугольный параллелепипед",
      caption: "Измерения a, b, c; объём равен abc.",
      svg: String.raw`<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Прямоугольный параллелепипед">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="150,240 150,100 470,100 470,240"/>
    <polygon points="150,240 430,240 470,200 190,200"/>
    <polygon points="190,200 470,200 470,60 190,60"/>
    <line x1="470" y1="100" x2="470" y2="240"/>
    <line x1="470" y1="60" x2="470" y2="200"/>
    <line x1="150" y1="100" x2="470" y2="100"/>
    <line x1="190" y1="60" x2="470" y2="60"/>
    <line x1="470" y1="100" x2="470" y2="200"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="300" y="260">a</text>
    <text x="130" y="175">b</text>
    <text x="330" y="170">c</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Призмы и параллелепипеды — основные многогранники в стереометрии. Для них важно различать высоту и боковое ребро, а также правильно выбирать основание.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Объём призмы — площадь основания на высоту; у прямоугольного параллелепипеда его ребра просто перемножают.",
    blocks: [
      {
        t: "p",
        text: "Для коробки 2 × 3 × 4 объём равен 24, а полная поверхность — 2(6 + 12 + 8) = 52.",
      },
      {
        t: "p",
        text: "У куба со стороной 3 объём 27, поверхность 54, диагональ 3√3.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите объём призмы с площадью основания 12 и высотой 5.`,
      steps: [
        {
          text: String.raw`\(V=S_{\mathrm{base}}h\).`,
          why: "Формула объёма.",
        },
        {
          text: String.raw`\(V=12\cdot5=60\).`,
          why: "Вычисление.",
        },
      ],
      answer: "60",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите объём и полную поверхность прямоугольного параллелепипеда с измерениями 2, 3 и 4.`,
      steps: [
        {
          text: String.raw`\(V=abc=24\).`,
          why: "Формула объёма.",
        },
        {
          text: String.raw`\(S=2(ab+bc+ac)=2(6+12+8)=52\).`,
          why: "Формула поверхности.",
        },
      ],
      answer: String.raw`\(V=24\), \(S=52\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите объём куба с ребром 3.`,
      steps: [
        {
          text: String.raw`\(V=a^3\).`,
          why: "Формула объёма куба.",
        },
        {
          text: String.raw`\(V=27\).`,
          why: "Вычисление.",
        },
      ],
      answer: "27",
    },
  ],

  problems: [
    {
      id: "prism-1",
      statement: String.raw`Найдите объём призмы с площадью основания 10 и высотой 4.`,
      hints: [
        String.raw`\(V=Sh\).`,
        "Ответ 40.",
      ],
      answer: "40",
      check: ["40"],
      solution: [
        { t: "formula", latex: String.raw`V=40.` },
      ],
    },
    {
      id: "prism-2",
      statement: String.raw`Найдите объём треугольной призмы с площадью основания 6 и высотой 7.`,
      hints: [
        String.raw`\(V=Sh\).`,
        "Ответ 42.",
      ],
      answer: "42",
      check: ["42"],
      solution: [
        { t: "formula", latex: String.raw`V=42.` },
      ],
    },
    {
      id: "prism-3",
      statement: String.raw`Найдите объём прямоугольного параллелепипеда с рёбрами 2, 3 и 4.`,
      hints: [
        String.raw`\(V=abc\).`,
        "Ответ 24.",
      ],
      answer: "24",
      check: ["24"],
      solution: [
        { t: "formula", latex: String.raw`V=24.` },
      ],
    },
    {
      id: "prism-4",
      statement: String.raw`Найдите полную поверхность прямоугольного параллелепипеда с рёбрами 2, 3 и 4.`,
      hints: [
        String.raw`\(S=2(ab+bc+ac)\).`,
        String.raw`\(2(6+12+8)=52\).`,
      ],
      answer: "52",
      check: ["52"],
      solution: [
        { t: "formula", latex: String.raw`S=52.` },
      ],
    },
    {
      id: "prism-5",
      statement: "Найдите объём куба с ребром 3.",
      hints: [
        String.raw`\(V=a^3\).`,
        "Ответ 27.",
      ],
      answer: "27",
      check: ["27"],
      solution: [
        { t: "formula", latex: String.raw`V=27.` },
      ],
    },
    {
      id: "prism-6",
      statement: "Найдите полную поверхность куба с ребром 3.",
      hints: [
        String.raw`\(S=6a^2\).`,
        "Ответ 54.",
      ],
      answer: "54",
      check: ["54"],
      solution: [
        { t: "formula", latex: String.raw`S=54.` },
      ],
    },
    {
      id: "prism-7",
      statement: "Найдите диагональ куба с ребром 3.",
      hints: [
        String.raw`\(d=a\sqrt3\).`,
        String.raw`\(3\sqrt3\).`,
      ],
      answer: String.raw`\(3\sqrt3\)`,
      check: ["3sqrt(3)", "3√3", "3*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`d=3\sqrt3.` },
      ],
    },
    {
      id: "prism-8",
      statement: String.raw`Найдите диагональ прямоугольного параллелепипеда с рёбрами 1, 2 и 2.`,
      hints: [
        String.raw`\(d^2=a^2+b^2+c^2\).`,
        String.raw`\(\sqrt{1+4+4}=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`d=3.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают высоту призмы с боковым ребром в наклонной призме.",
    "Считают, что у любой призмы боковая поверхность равна периметру основания на высоту.",
    "Забывают удвоить площадь основания в формуле полной поверхности.",
    "Путают объём параллелепипеда с площадью поверхности.",
    "Неверно применяют формулу диагонали прямоугольного параллелепипеда.",
    "Считают, что у наклонной призмы высота равна боковому ребру.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Фигура", "Формула"],
    rows: [
      ["Призма", String.raw`\(V=S_{\mathrm{base}}h\)`],
      ["Прямая призма", String.raw`\(S_{\mathrm{lat}}=P_{\mathrm{base}}h\)`],
      ["Полная поверхность", String.raw`\(S_{\mathrm{full}}=2S_{\mathrm{base}}+S_{\mathrm{lat}}\)`],
      ["Наклонная призма", String.raw`\(h=l\sin\alpha\)`],
      ["Параллелепипед", String.raw`\(V=abc\)`],
      ["Поверхность", String.raw`\(S=2(ab+bc+ac)\)`],
      ["Диагональ", String.raw`\(d^2=a^2+b^2+c^2\)`],
      ["Куб", String.raw`\(V=a^3\), \(S=6a^2\)`],
      ["Диагональ куба", String.raw`\(d=a\sqrt3\)`],
    ],
  },

  cards: [
    {
      id: "prism-card-1",
      front: "Объём призмы?",
      back: "V = Sосн · h.",
    },
    {
      id: "prism-card-2",
      front: "Объём куба?",
      back: "V = a³.",
    },
    {
      id: "prism-card-3",
      front: "Диагональ прямоугольного параллелепипеда?",
      back: "√(a² + b² + c²).",
    },
  ],

  related: ["math-stereo-pyramids", "math-stereo-sections", "math-plan-quadrilaterals"],
};
