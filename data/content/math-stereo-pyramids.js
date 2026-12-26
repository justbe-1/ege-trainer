/* ============================================================
   Тема «Пирамида».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-pyramids",

  theory: [
    { t: "h", text: "Пирамида" },
    {
      t: "definition",
      term: "Пирамида",
      text: "Многогранник, одна грань которого — многоугольник, а остальные грани — треугольники с общей вершиной.",
    },
    {
      t: "formula",
      latex: String.raw`V=\frac13S_{\mathrm{base}}h`,
      caption: "Объём пирамиды",
      variables: String.raw`\(S_{\mathrm{base}}\) — площадь основания, \(h\) — высота.`,
      conditions: "Любая пирамида.",
      example: String.raw`\(S=12\), \(h=6\): \(V=24\).`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{3V}{S_{\mathrm{base}}}`,
      caption: "Высота через объём",
      variables: String.raw`\(V\) — объём.`,
      conditions: "Любая пирамида.",
      example: String.raw`\(V=30\), \(S=10\): \(h=9\).`,
    },
    { t: "h", text: "Правильная пирамида" },
    {
      t: "definition",
      term: "Правильная пирамида",
      text: "Пирамида, основание которой — правильный многоугольник, а вершина проецируется в его центр.",
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{lat}}=\frac12P_{\mathrm{base}}l`,
      caption: "Боковая поверхность",
      variables: String.raw`\(P_{\mathrm{base}}\) — периметр основания, \(l\) — апофема.`,
      conditions: "Правильная пирамида.",
      example: String.raw`\(P=16\), \(l=5\): \(S_{\mathrm{lat}}=40\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{full}}=S_{\mathrm{base}}+S_{\mathrm{lat}}`,
      caption: "Полная поверхность",
      variables: String.raw`\(S_{\mathrm{base}}\) — площадь основания.`,
      conditions: "Любая пирамида.",
      example: String.raw`\(S_{\mathrm{base}}=16\), \(S_{\mathrm{lat}}=40\): \(S_{\mathrm{full}}=56\).`,
    },
    {
      t: "formula",
      latex: String.raw`l=\sqrt{h^2+r^2}`,
      caption: "Апофема правильной пирамиды",
      variables: String.raw`\(h\) — высота, \(r\) — радиус вписанной окружности основания.`,
      conditions: "Правильная пирамида.",
      example: String.raw`\(h=4\), \(r=3\): \(l=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{lat}}=\frac12nal`,
      caption: "Боковая поверхность через сторону основания",
      variables: String.raw`\(n\) — число сторон, \(a\) — сторона, \(l\) — апофема.`,
      conditions: "Правильная пирамида.",
      example: String.raw`Квадратная пирамида: \(n=4\).`,
    },
    { t: "h", text: "Усечённая пирамида" },
    {
      t: "definition",
      term: "Усечённая пирамида",
      text: "Часть пирамиды между основанием и плоскостью, параллельной ему.",
    },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{trunc}}=\frac h3\left(S_1+S_2+\sqrt{S_1S_2}\right)`,
      caption: "Объём усечённой пирамиды",
      variables: String.raw`\(S_1,S_2\) — площади оснований, \(h\) — высота.`,
      conditions: "Усечённая пирамида.",
      example: String.raw`\(S_1=9\), \(S_2=16\), \(h=3\): \(V=37\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{lat}}=\frac12(P_1+P_2)l`,
      caption: "Боковая поверхность правильной усечённой пирамиды",
      variables: String.raw`\(P_1,P_2\) — периметры оснований, \(l\) — апофема.`,
      conditions: "Правильная усечённая пирамида.",
      example: String.raw`\(P_1=16\), \(P_2=24\), \(l=5\): \(S_{\mathrm{lat}}=100\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_{\mathrm{full}}=S_1+S_2+S_{\mathrm{lat}}`,
      caption: "Полная поверхность усечённой пирамиды",
      variables: String.raw`\(S_1,S_2\) — площади оснований.`,
      conditions: "Усечённая пирамида.",
      example: String.raw`\(S_1=9\), \(S_2=16\), \(S_{\mathrm{lat}}=100\): \(S_{\mathrm{full}}=125\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{tetra}}=\frac{a^3}{6\sqrt2}`,
      caption: "Объём правильного тетраэдра",
      variables: String.raw`\(a\) — ребро.`,
      conditions: "Правильный тетраэдр.",
      example: String.raw`\(a=6\): \(V=18\sqrt2\).`,
    },
    {
      t: "theorem",
      title: "Объём пирамиды",
      statement: String.raw`\(V=\frac13S_{\mathrm{base}}h\).`,
      conditions: "S — площадь основания, h — высота.",
      proof: [
        { t: "p", text: "Пирамиду можно разбить на треугольные пирамиды; объём каждой равен трети произведения площади основания на высоту." },
        { t: "p", text: "Суммирование по разбиению даёт общую формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Боковая поверхность правильной пирамиды",
      statement: String.raw`\(S_{\mathrm{lat}}=\frac12P_{\mathrm{base}}l\).`,
      conditions: "Правильная пирамида, l — апофема.",
      proof: [
        { t: "p", text: "Боковые грани — равные равнобедренные треугольники с основанием a и высотой l." },
        { t: "p", text: "Сумма их площадей равна половине произведения периметра основания на апофему." },
      ],
    },
    {
      t: "theorem",
      title: "Объём усечённой пирамиды",
      statement: String.raw`\(V=\frac h3(S_1+S_2+\sqrt{S_1S_2})\).`,
      conditions: "S₁, S₂ — площади оснований.",
      proof: [
        { t: "p", text: "Усечённую пирамиду рассматривают как разность двух пирамид с общей вершиной." },
        { t: "p", text: "После подстановки высот и площадей получается данная формула." },
      ],
    },
    {
      t: "svg",
      title: "Пирамида",
      caption: "Высота h — расстояние от вершины до плоскости основания; апофема l — высота боковой грани.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Пирамида">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="280,40 100,250 460,250"/>
    <line x1="280" y1="40" x2="280" y2="250" stroke-dasharray="6 6"/>
    <line x1="280" y1="40" x2="170" y2="250" stroke-dasharray="6 6"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="32">S</text>
    <text x="85" y="268">A</text>
    <text x="455" y="268">B</text>
    <text x="290" y="190">h</text>
    <text x="205" y="170">l</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Пирамиды и усечённые пирамиды применяются в задачах на объёмы и площади. Для правильной пирамиды важно использовать апофему, а не боковое ребро.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Объём пирамиды — треть произведения площади основания на высоту; у правильной пирамиды боковая поверхность считается через апофему.",
    blocks: [
      {
        t: "p",
        text: "Пирамида с основанием 12 и высотой 6 имеет объём 24.",
      },
      {
        t: "p",
        text: "Для правильной пирамиды боковая поверхность равна половине периметра основания на апофему.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите объём пирамиды с площадью основания 12 и высотой 6.`,
      steps: [
        {
          text: String.raw`\(V=\frac13Sh\).`,
          why: "Формула объёма.",
        },
        {
          text: String.raw`\(V=24\).`,
          why: "Вычисление.",
        },
      ],
      answer: "24",
    },
    {
      title: "Средний пример",
      statement: String.raw`В правильной четырёхугольной пирамиде сторона основания равна 4, апофема равна 5. Найдите боковую и полную поверхность.`,
      steps: [
        {
          text: String.raw`\(P=4\cdot4=16\).`,
          why: "Периметр основания.",
        },
        {
          text: String.raw`\(S_{\mathrm{lat}}=\frac12\cdot16\cdot5=40\).`,
          why: "Формула боковой поверхности.",
        },
        {
          text: String.raw`\(S_{\mathrm{base}}=16\), значит \(S_{\mathrm{full}}=56\).`,
          why: "Полная поверхность.",
        },
      ],
      answer: String.raw`\(S_{\mathrm{lat}}=40\), \(S_{\mathrm{full}}=56\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите объём усечённой пирамиды с площадями оснований 9 и 16 и высотой 3.`,
      steps: [
        {
          text: String.raw`\(V=\frac h3(S_1+S_2+\sqrt{S_1S_2})\).`,
          why: "Формула объёма.",
        },
        {
          text: String.raw`\(V=1\cdot(9+16+12)=37\).`,
          why: "Вычисление.",
        },
      ],
      answer: "37",
    },
  ],

  problems: [
    {
      id: "pyr-1",
      statement: String.raw`Найдите объём пирамиды с площадью основания 15 и высотой 3.`,
      hints: [
        String.raw`\(V=\frac13Sh\).`,
        "Ответ 15.",
      ],
      answer: "15",
      check: ["15"],
      solution: [
        { t: "formula", latex: String.raw`V=15.` },
      ],
    },
    {
      id: "pyr-2",
      statement: String.raw`Найдите объём пирамиды с площадью основания 9 и высотой 4.`,
      hints: [
        String.raw`\(V=\frac13\cdot9\cdot4\).`,
        "Ответ 12.",
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`V=12.` },
      ],
    },
    {
      id: "pyr-3",
      statement: String.raw`В правильной четырёхугольной пирамиде сторона основания равна 4, апофема равна 5. Найдите боковую поверхность.`,
      hints: [
        String.raw`\(S_{\mathrm{lat}}=\frac12Pl\).`,
        String.raw`\(P=16\).`,
      ],
      answer: "40",
      check: ["40"],
      solution: [
        { t: "formula", latex: String.raw`S_{\mathrm{lat}}=40.` },
      ],
    },
    {
      id: "pyr-4",
      statement: String.raw`В правильной четырёхугольной пирамиде сторона основания равна 4, апофема равна 5. Найдите полную поверхность.`,
      hints: [
        String.raw`\(S_{\mathrm{base}}=16\).`,
        String.raw`\(S_{\mathrm{full}}=16+40=56\).`,
      ],
      answer: "56",
      check: ["56"],
      solution: [
        { t: "formula", latex: String.raw`S_{\mathrm{full}}=56.` },
      ],
    },
    {
      id: "pyr-5",
      statement: String.raw`Найдите объём усечённой пирамиды с площадями оснований 9 и 16 и высотой 3.`,
      hints: [
        String.raw`\(V=\frac h3(S_1+S_2+\sqrt{S_1S_2})\).`,
        String.raw`\(V=37\).`,
      ],
      answer: "37",
      check: ["37"],
      solution: [
        { t: "formula", latex: String.raw`V=37.` },
      ],
    },
    {
      id: "pyr-6",
      statement: String.raw`Объём пирамиды равен 30, площадь основания равна 10. Найдите высоту.`,
      hints: [
        String.raw`\(h=\frac{3V}{S}\).`,
        "Ответ 9.",
      ],
      answer: "9",
      check: ["9"],
      solution: [
        { t: "formula", latex: String.raw`h=9.` },
      ],
    },
    {
      id: "pyr-7",
      statement: String.raw`В правильной четырёхугольной пирамиде высота равна 4, сторона основания равна 6. Найдите апофему.`,
      hints: [
        String.raw`\(l=\sqrt{h^2+r^2}\).`,
        String.raw`\(r=3\), \(l=\sqrt{16+9}=5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`l=5.` },
      ],
    },
    {
      id: "pyr-8",
      statement: String.raw`В правильной четырёхугольной пирамиде высота равна 4, сторона основания равна 6. Найдите боковую поверхность.`,
      hints: [
        String.raw`\(l=5\), \(P=24\).`,
        String.raw`\(S_{\mathrm{lat}}=\frac12\cdot24\cdot5=60\).`,
      ],
      answer: "60",
      check: ["60"],
      solution: [
        { t: "formula", latex: String.raw`S_{\mathrm{lat}}=60.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают высоту пирамиды с боковым ребром.",
    "В правильной пирамиде используют боковое ребро вместо апофемы в формуле боковой поверхности.",
    "Забывают умножить площадь основания на 1/3 в формуле объёма.",
    "Путают формулы объёма пирамиды и призмы.",
    "Ошибаются в формуле объёма усечённой пирамиды, забывая квадратный корень.",
    "Не проверяют, что пирамида правильная, перед использованием формулы с апофемой.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Объём", String.raw`\(V=\frac13S_{\mathrm{base}}h\)`],
      ["Высота", String.raw`\(h=\frac{3V}{S_{\mathrm{base}}}\)`],
      ["Боковая поверхность", String.raw`\(S_{\mathrm{lat}}=\frac12P_{\mathrm{base}}l\)`],
      ["Полная поверхность", String.raw`\(S_{\mathrm{full}}=S_{\mathrm{base}}+S_{\mathrm{lat}}\)`],
      ["Апофема", String.raw`\(l=\sqrt{h^2+r^2}\)`],
      ["Усечённая пирамида", String.raw`\(V=\frac h3(S_1+S_2+\sqrt{S_1S_2})\)`],
      ["Боковая усечённой", String.raw`\(S_{\mathrm{lat}}=\frac12(P_1+P_2)l\)`],
      ["Полная усечённой", String.raw`\(S_{\mathrm{full}}=S_1+S_2+S_{\mathrm{lat}}\)`],
    ],
  },

  cards: [
    {
      id: "pyr-card-1",
      front: "Объём пирамиды?",
      back: "V = Sосн · h / 3.",
    },
    {
      id: "pyr-card-2",
      front: "Боковая поверхность правильной пирамиды?",
      back: "Sбок = ½ · Pосн · l.",
    },
    {
      id: "pyr-card-3",
      front: "Объём усечённой пирамиды?",
      back: "V = h/3 · (S₁ + S₂ + √(S₁S₂)).",
    },
  ],

  related: ["math-stereo-prisms", "math-stereo-round", "math-plan-triangle-area"],
};
