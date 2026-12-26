/* ============================================================
   Тема «Цилиндр, конус, шар».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-round",

  theory: [
    { t: "h", text: "Цилиндр" },
    {
      t: "definition",
      term: "Цилиндр",
      text: "Тело, полученное вращением прямоугольника вокруг одной из его сторон.",
    },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{cyl}}=\pi r^2h`,
      caption: "Объём цилиндра",
      variables: String.raw`\(r\) — радиус основания, \(h\) — высота.`,
      conditions: "Круговой цилиндр.",
      example: String.raw`\(r=2\), \(h=3\): \(V=12\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{lat,cyl}}=2\pi rh`,
      caption: "Боковая поверхность цилиндра",
      variables: String.raw`\(r\) — радиус, \(h\) — высота.`,
      conditions: "Круговой цилиндр.",
      example: String.raw`\(r=2\), \(h=3\): \(S_{\mathrm{lat}}=12\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{full,cyl}}=2\pi r(r+h)`,
      caption: "Полная поверхность цилиндра",
      variables: String.raw`\(r\) — радиус, \(h\) — высота.`,
      conditions: "Круговой цилиндр.",
      example: String.raw`\(r=2\), \(h=3\): \(S_{\mathrm{full}}=20\pi\).`,
    },
    { t: "h", text: "Конус" },
    {
      t: "definition",
      term: "Конус",
      text: "Тело, полученное вращением прямоугольного треугольника вокруг одного из катетов.",
    },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{cone}}=\frac13\pi r^2h`,
      caption: "Объём конуса",
      variables: String.raw`\(r\) — радиус основания, \(h\) — высота.`,
      conditions: "Круговой конус.",
      example: String.raw`\(r=3\), \(h=4\): \(V=12\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{lat,cone}}=\pi rl`,
      caption: "Боковая поверхность конуса",
      variables: String.raw`\(l\) — образующая.`,
      conditions: "Круговой конус.",
      example: String.raw`\(r=3\), \(l=5\): \(S_{\mathrm{lat}}=15\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{full,cone}}=\pi r(r+l)`,
      caption: "Полная поверхность конуса",
      variables: String.raw`\(r\) — радиус, \(l\) — образующая.`,
      conditions: "Круговой конус.",
      example: String.raw`\(r=3\), \(l=5\): \(S_{\mathrm{full}}=24\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`l=\sqrt{r^2+h^2}`,
      caption: "Образующая конуса",
      variables: String.raw`\(r\) — радиус, \(h\) — высота.`,
      conditions: "Круговой конус.",
      example: String.raw`\(r=3\), \(h=4\): \(l=5\).`,
    },
    { t: "h", text: "Усечённый конус" },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{trunc}}=\frac13\pi h(R^2+Rr+r^2)`,
      caption: "Объём усечённого конуса",
      variables: String.raw`\(R,r\) — радиусы оснований, \(h\) — высота.`,
      conditions: "Усечённый круговой конус.",
      example: String.raw`\(R=3\), \(r=1\), \(h=4\): \(V=\frac{52\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{lat,trunc}}=\pi(R+r)l`,
      caption: "Боковая поверхность усечённого конуса",
      variables: String.raw`\(R,r\) — радиусы, \(l\) — образующая.`,
      conditions: "Усечённый круговой конус.",
      example: String.raw`\(R=3\), \(r=1\), \(l=5\): \(S_{\mathrm{lat}}=20\pi\).`,
    },
    { t: "h", text: "Шар и сфера" },
    {
      t: "definition",
      term: "Шар и сфера",
      text: "Шар — множество точек на расстоянии не больше R от центра; сфера — его поверхность.",
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{sphere}}=4\pi R^2`,
      caption: "Площадь сферы",
      variables: String.raw`\(R\) — радиус.`,
      conditions: "Сфера радиуса R.",
      example: String.raw`\(R=3\): \(S=36\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{ball}}=\frac43\pi R^3`,
      caption: "Объём шара",
      variables: String.raw`\(R\) — радиус.`,
      conditions: "Шар радиуса R.",
      example: String.raw`\(R=3\): \(V=36\pi\).`,
    },
    {
      t: "theorem",
      title: "Объём цилиндра",
      statement: String.raw`\(V=\pi r^2h\).`,
      conditions: "r — радиус, h — высота.",
      proof: [
        { t: "p", text: "Цилиндр — тело вращения прямоугольника; площадь основания πr², высота h." },
        { t: "p", text: "Объём равен площади основания на высоту." },
      ],
    },
    {
      t: "theorem",
      title: "Объём конуса",
      statement: String.raw`\(V=\frac13\pi r^2h\).`,
      conditions: "r — радиус, h — высота.",
      proof: [
        { t: "p", text: "Конус занимает треть цилиндра с тем же основанием и высотой." },
        { t: "p", text: "Это следует из принципа Кавальери или интегрирования." },
      ],
    },
    {
      t: "theorem",
      title: "Объём шара",
      statement: String.raw`\(V=\frac43\pi R^3\).`,
      conditions: "R — радиус.",
      proof: [
        { t: "p", text: "Шар получается вращением полукруга вокруг диаметра." },
        { t: "p", text: "Интегрирование по сечениям даёт формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Объём усечённого конуса",
      statement: String.raw`\(V=\frac13\pi h(R^2+Rr+r^2)\).`,
      conditions: "R, r — радиусы оснований, h — высота.",
      proof: [
        { t: "p", text: "Усечённый конус — разность двух подобных конусов." },
        { t: "p", text: "После подстановки высот получается формула." },
      ],
    },
    {
      t: "svg",
      title: "Цилиндр",
      caption: "Цилиндр радиуса r и высоты h.",
      svg: String.raw`<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Цилиндр">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <ellipse cx="280" cy="80" rx="120" ry="35"/>
    <ellipse cx="280" cy="260" rx="120" ry="35"/>
    <line x1="160" y1="80" x2="160" y2="260"/>
    <line x1="400" y1="80" x2="400" y2="260"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="175">h</text>
    <text x="335" y="95">r</text>
    <text x="130" y="310">r</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Цилиндр, конус и шар — основные тела вращения. Формулы объёма и площади поверхности применяются в задачах на комбинации тел и в прикладных расчётах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Цилиндр — это круглая призма, конус — треть цилиндра, а шар — тело вращения полукруга.",
    blocks: [
      {
        t: "p",
        text: "Объём цилиндра πr²h, конуса — втрое меньше, шара — 4/3πR³.",
      },
      {
        t: "p",
        text: "Площадь сферы равна 4πR²; боковая поверхность конуса равна πrl, где l — образующая.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите объём цилиндра с радиусом 2 и высотой 3.`,
      steps: [
        {
          text: String.raw`\(V=\pi r^2h\).`,
          why: "Формула объёма.",
        },
        {
          text: String.raw`\(V=\pi\cdot4\cdot3=12\pi\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(12\pi\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите объём и боковую поверхность конуса с радиусом 3 и высотой 4.`,
      steps: [
        {
          text: String.raw`\(l=\sqrt{3^2+4^2}=5\).`,
          why: "Образующая.",
        },
        {
          text: String.raw`\(V=\frac13\pi\cdot9\cdot4=12\pi\).`,
          why: "Объём.",
        },
        {
          text: String.raw`\(S_{\mathrm{lat}}=\pi\cdot3\cdot5=15\pi\).`,
          why: "Боковая поверхность.",
        },
      ],
      answer: String.raw`\(V=12\pi\), \(S_{\mathrm{lat}}=15\pi\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Найдите площадь сферы и объём шара радиуса 3.",
      steps: [
        {
          text: String.raw`\(S=4\pi R^2=36\pi\).`,
          why: "Площадь сферы.",
        },
        {
          text: String.raw`\(V=\frac43\pi R^3=36\pi\).`,
          why: "Объём шара.",
        },
      ],
      answer: String.raw`\(S=36\pi\), \(V=36\pi\)`,
    },
  ],

  problems: [
    {
      id: "round-1",
      statement: String.raw`Найдите объём цилиндра с радиусом 2 и высотой 3.`,
      hints: [
        String.raw`\(V=\pi r^2h\).`,
        String.raw`\(12\pi\).`,
      ],
      answer: String.raw`\(12\pi\)`,
      check: ["12pi", "12π"],
      solution: [
        { t: "formula", latex: String.raw`V=12\pi.` },
      ],
    },
    {
      id: "round-2",
      statement: String.raw`Найдите боковую поверхность цилиндра с радиусом 2 и высотой 3.`,
      hints: [
        String.raw`\(S=2\pi rh\).`,
        String.raw`\(12\pi\).`,
      ],
      answer: String.raw`\(12\pi\)`,
      check: ["12pi", "12π"],
      solution: [
        { t: "formula", latex: String.raw`S=12\pi.` },
      ],
    },
    {
      id: "round-3",
      statement: String.raw`Найдите полную поверхность цилиндра с радиусом 2 и высотой 3.`,
      hints: [
        String.raw`\(S=2\pi r(r+h)\).`,
        String.raw`\(20\pi\).`,
      ],
      answer: String.raw`\(20\pi\)`,
      check: ["20pi", "20π"],
      solution: [
        { t: "formula", latex: String.raw`S=20\pi.` },
      ],
    },
    {
      id: "round-4",
      statement: String.raw`Найдите объём конуса с радиусом 3 и высотой 4.`,
      hints: [
        String.raw`\(V=\frac13\pi r^2h\).`,
        String.raw`\(12\pi\).`,
      ],
      answer: String.raw`\(12\pi\)`,
      check: ["12pi", "12π"],
      solution: [
        { t: "formula", latex: String.raw`V=12\pi.` },
      ],
    },
    {
      id: "round-5",
      statement: String.raw`Найдите образующую конуса с радиусом 3 и высотой 4.`,
      hints: [
        String.raw`\(l=\sqrt{3^2+4^2}\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`l=5.` },
      ],
    },
    {
      id: "round-6",
      statement: String.raw`Найдите боковую поверхность конуса с радиусом 3 и высотой 4.`,
      hints: [
        String.raw`\(l=5\).`,
        String.raw`\(S=\pi rl=15\pi\).`,
      ],
      answer: String.raw`\(15\pi\)`,
      check: ["15pi", "15π"],
      solution: [
        { t: "formula", latex: String.raw`S=15\pi.` },
      ],
    },
    {
      id: "round-7",
      statement: "Найдите площадь сферы радиуса 3.",
      hints: [
        String.raw`\(S=4\pi R^2\).`,
        String.raw`\(36\pi\).`,
      ],
      answer: String.raw`\(36\pi\)`,
      check: ["36pi", "36π"],
      solution: [
        { t: "formula", latex: String.raw`S=36\pi.` },
      ],
    },
    {
      id: "round-8",
      statement: "Найдите объём шара радиуса 3.",
      hints: [
        String.raw`\(V=\frac43\pi R^3\).`,
        String.raw`\(36\pi\).`,
      ],
      answer: String.raw`\(36\pi\)`,
      check: ["36pi", "36π"],
      solution: [
        { t: "formula", latex: String.raw`V=36\pi.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают радиус и диаметр в формулах.",
    "Забывают множитель 1/3 в объёме конуса.",
    "Путают боковую и полную поверхность цилиндра и конуса.",
    String.raw`Используют высоту вместо образующей в формуле боковой поверхности конуса.`,
    "Путают площадь сферы и объём шара.",
    "Ошибаются в формуле объёма усечённого конуса.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Тело", "Формула"],
    rows: [
      ["Цилиндр, объём", String.raw`\(\pi r^2h\)`],
      ["Цилиндр, боковая", String.raw`\(2\pi rh\)`],
      ["Цилиндр, полная", String.raw`\(2\pi r(r+h)\)`],
      ["Конус, объём", String.raw`\(\frac13\pi r^2h\)`],
      ["Конус, боковая", String.raw`\(\pi rl\)`],
      ["Конус, полная", String.raw`\(\pi r(r+l)\)`],
      ["Образующая", String.raw`\(l=\sqrt{r^2+h^2}\)`],
      ["Усечённый конус", String.raw`\(V=\frac13\pi h(R^2+Rr+r^2)\)`],
      ["Сфера", String.raw`\(S=4\pi R^2\)`],
      ["Шар", String.raw`\(V=\frac43\pi R^3\)`],
    ],
  },

  cards: [
    {
      id: "round-card-1",
      front: "Объём цилиндра?",
      back: "πr²h.",
    },
    {
      id: "round-card-2",
      front: "Объём шара?",
      back: "4/3 πR³.",
    },
    {
      id: "round-card-3",
      front: "Площадь сферы?",
      back: "4πR².",
    },
  ],

  related: ["math-plan-circles", "math-stereo-prisms", "math-stereo-pyramids"],
};
