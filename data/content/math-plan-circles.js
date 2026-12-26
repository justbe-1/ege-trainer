/* ============================================================
   Тема «Вписанные и описанные окружности».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-circles",

  theory: [
    { t: "h", text: "Описанная окружность" },
    {
      t: "definition",
      term: "Описанная окружность треугольника",
      text: "Окружность, проходящая через все три вершины треугольника; её центр — точка пересечения серединных перпендикуляров.",
    },
    {
      t: "formula",
      latex: String.raw`R=\frac{abc}{4S}`,
      caption: "Радиус описанной окружности",
      variables: String.raw`\(a,b,c\) — стороны, \(S\) — площадь.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(3,4,5\), \(S=6\): \(R=\frac52\).`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac{a}{2\sin A}`,
      caption: "Через сторону и угол",
      variables: String.raw`\(A\) — угол, противолежащий стороне a.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=8\), \(\sin A=\frac12\): \(R=8\).`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac c2`,
      caption: "Прямоугольный треугольник",
      variables: String.raw`\(c\) — гипотенуза.`,
      conditions: "Треугольник прямоугольный.",
      example: String.raw`\(c=10\): \(R=5\).`,
    },
    { t: "h", text: "Вписанная окружность" },
    {
      t: "definition",
      term: "Вписанная окружность треугольника",
      text: "Окружность, касающаяся всех трёх сторон треугольника; её центр — точка пересечения биссектрис.",
    },
    {
      t: "formula",
      latex: String.raw`r=\frac Sp`,
      caption: "Радиус вписанной окружности",
      variables: String.raw`\(S\) — площадь, \(p\) — полупериметр.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(S=24\), \(p=12\): \(r=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`r=\frac{a+b-c}{2}`,
      caption: "Прямоугольный треугольник",
      variables: String.raw`\(a,b\) — катеты, \(c\) — гипотенуза.`,
      conditions: "Треугольник прямоугольный.",
      example: String.raw`\(3,4,5\): \(r=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`r=\frac{2S}{P}`,
      caption: "Через периметр",
      variables: String.raw`\(P\) — периметр.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(S=24\), \(P=24\): \(r=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=pr`,
      caption: "Площадь через вписанную окружность",
      variables: String.raw`\(p\) — полупериметр.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(p=12\), \(r=2\): \(S=24\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac{abc}{4R}`,
      caption: "Площадь через описанную окружность",
      variables: String.raw`\(R\) — радиус описанной окружности.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(3,4,5\), \(R=\frac52\): \(S=6\).`,
    },
    { t: "h", text: "Окружность и круг" },
    {
      t: "formula",
      latex: String.raw`C=2\pi r`,
      caption: "Длина окружности",
      variables: String.raw`\(r\) — радиус.`,
      conditions: "Окружность радиуса r.",
      example: String.raw`\(r=5\): \(C=10\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\pi r^2`,
      caption: "Площадь круга",
      variables: String.raw`\(r\) — радиус.`,
      conditions: "Круг радиуса r.",
      example: String.raw`\(r=3\): \(S=9\pi\).`,
    },
    {
      t: "theorem",
      title: "Радиус описанной окружности",
      statement: String.raw`\(R=\frac{abc}{4S}\).`,
      conditions: "S — площадь треугольника.",
      proof: [
        { t: "p", text: String.raw`Из теоремы синусов \(a=2R\sin A\).` },
        { t: "p", text: String.raw`Площадь \(S=\frac12bc\sin A\); подстановка sin A даёт \(R=\frac{abc}{4S}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Радиус вписанной окружности",
      statement: String.raw`\(r=\frac Sp\).`,
      conditions: "p — полупериметр.",
      proof: [
        { t: "p", text: "Соединим центр вписанной окружности с вершинами; треугольник разбивается на три с высотами r." },
        { t: "formula", latex: String.raw`S=\frac12ar+\frac12br+\frac12cr=pr.` },
        { t: "p", text: String.raw`Отсюда \(r=S/p\).` },
      ],
    },
    {
      t: "theorem",
      title: "Окружности прямоугольного треугольника",
      statement: String.raw`\(R=\frac c2\), \(r=\frac{a+b-c}{2}\).`,
      conditions: "a,b — катеты, c — гипотенуза.",
      proof: [
        { t: "p", text: "Центр описанной окружности — середина гипотенузы." },
        { t: "p", text: String.raw`Из \(S=pr\) и \(S=\frac12ab\) получается \(r=\frac{a+b-c}{2}\).` },
      ],
    },
    {
      t: "svg",
      title: "Описанная окружность треугольника",
      caption: "Центр O — пересечение серединных перпендикуляров; радиус R описанной окружности.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Описанная окружность треугольника">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="150" r="120"/>
    <polygon points="175,210 385,210 280,56"/>
    <line x1="280" y1="150" x2="280" y2="56"/>
  </g>
  <circle cx="280" cy="150" r="4" fill="currentColor"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="175">O</text>
    <text x="265" y="45">A</text>
    <text x="155" y="228">B</text>
    <text x="395" y="228">C</text>
    <text x="290" y="105">R</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Формулы радиусов вписанной и описанной окружностей применяются в задачах на треугольники, площади и окружности. Для прямоугольного треугольника полезно помнить частные формулы R = c/2 и r = (a+b−c)/2.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Описанная окружность проходит через все вершины треугольника, вписанная — касается всех сторон.",
    blocks: [
      {
        t: "p",
        text: "Центр описанной окружности — пересечение серединных перпендикуляров, центр вписанной — пересечение биссектрис.",
      },
      {
        t: "p",
        text: "Для прямоугольного треугольника описанная окружность имеет диаметр, равный гипотенузе.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В прямоугольном треугольнике с катетами 3 и 4 найдите радиусы описанной и вписанной окружностей.`,
      steps: [
        {
          text: String.raw`\(c=5\).`,
          why: "Теорема Пифагора.",
        },
        {
          text: String.raw`\(R=\frac c2=\frac52\).`,
          why: "Гипотенуза — диаметр описанной окружности.",
        },
        {
          text: String.raw`\(r=\frac{3+4-5}{2}=1\).`,
          why: "Формула вписанной окружности.",
        },
      ],
      answer: String.raw`\(R=\frac52\), \(r=1\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Площадь треугольника равна 24, полупериметр равен 12. Найдите радиус вписанной окружности.`,
      steps: [
        {
          text: String.raw`\(r=\frac Sp\).`,
          why: "Формула радиуса.",
        },
        {
          text: String.raw`\(r=\frac{24}{12}=2\).`,
          why: "Вычисление.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`В прямоугольном треугольнике катеты равны 6 и 8. Найдите радиусы описанной и вписанной окружностей.`,
      steps: [
        {
          text: String.raw`\(c=\sqrt{36+64}=10\).`,
          why: "Теорема Пифагора.",
        },
        {
          text: String.raw`\(R=5\), \(r=\frac{6+8-10}{2}=2\).`,
          why: "Формулы радиусов.",
        },
      ],
      answer: String.raw`\(R=5\), \(r=2\)`,
    },
  ],

  problems: [
    {
      id: "cir-1",
      statement: String.raw`Гипотенуза прямоугольного треугольника равна 10. Найдите радиус описанной окружности.`,
      hints: [
        String.raw`\(R=c/2\).`,
        String.raw`\(R=5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`R=\frac{10}{2}=5.` },
      ],
    },
    {
      id: "cir-2",
      statement: String.raw`В прямоугольном треугольнике катеты равны 3 и 4. Найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(c=5\).`,
        String.raw`\(r=(3+4-5)/2=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`r=1.` },
      ],
    },
    {
      id: "cir-3",
      statement: String.raw`Треугольник со сторонами 6, 8 и 10 является прямоугольным. Найдите радиус описанной окружности.`,
      hints: [
        "Гипотенуза — диаметр.",
        String.raw`\(R=10/2=5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`R=5.` },
      ],
    },
    {
      id: "cir-4",
      statement: String.raw`В прямоугольном треугольнике с катетами 5 и 12 найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(c=13\).`,
        String.raw`\(r=(5+12-13)/2=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`r=2.` },
      ],
    },
    {
      id: "cir-5",
      statement: String.raw`Площадь треугольника равна 24, полупериметр равен 12. Найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(r=S/p\).`,
        String.raw`\(r=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`r=2.` },
      ],
    },
    {
      id: "cir-6",
      statement: String.raw`Треугольник со сторонами 13, 14 и 15 имеет площадь 84. Найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(p=21\).`,
        String.raw`\(r=84/21=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`r=4.` },
      ],
    },
    {
      id: "cir-7",
      statement: String.raw`Найдите длину окружности радиуса 5.`,
      hints: [
        String.raw`\(C=2\pi r\).`,
        String.raw`\(C=10\pi\).`,
      ],
      answer: String.raw`\(10\pi\)`,
      check: ["10pi", "10π"],
      solution: [
        { t: "formula", latex: String.raw`C=10\pi.` },
      ],
    },
    {
      id: "cir-8",
      statement: String.raw`В прямоугольном треугольнике с катетами 5 и 12 найдите радиус описанной окружности.`,
      hints: [
        String.raw`\(c=13\).`,
        String.raw`\(R=13/2=6{,}5\).`,
      ],
      answer: String.raw`\(6{,}5\)`,
      check: ["6.5", "6,5", "13/2"],
      solution: [
        { t: "formula", latex: String.raw`R=6{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают радиусы вписанной и описанной окружностей в формулах.",
    String.raw`Применяют \(R=c/2\) к непрямоугольному треугольнику.`,
    "Забывают, что центр описанной окружности — пересечение серединных перпендикуляров, а не биссектрис.",
    String.raw`Ошибаются в формуле \(r=S/p\), используя периметр вместо полупериметра.`,
    String.raw`Путают длину окружности \(2\pi r\) и площадь круга \(\pi r^2\).`,
    "Не проверяют, что треугольник прямоугольный, перед использованием частных формул.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Описанная", String.raw`\(R=\frac{abc}{4S}\)`],
      ["Описанная", String.raw`\(R=\frac a{2\sin A}\)`],
      ["Прямоугольный", String.raw`\(R=\frac c2\)`],
      ["Вписанная", String.raw`\(r=\frac Sp\)`],
      ["Прямоугольный", String.raw`\(r=\frac{a+b-c}{2}\)`],
      ["Площадь", String.raw`\(S=pr\)`],
      ["Площадь", String.raw`\(S=\frac{abc}{4R}\)`],
      ["Окружность", String.raw`\(C=2\pi r\)`],
      ["Круг", String.raw`\(S=\pi r^2\)`],
    ],
  },

  cards: [
    {
      id: "cir-card-1",
      front: "Чему равен радиус описанной окружности прямоугольного треугольника?",
      back: "R = c/2, где c — гипотенуза.",
    },
    {
      id: "cir-card-2",
      front: "Чему равен радиус вписанной окружности треугольника?",
      back: "r = S/p.",
    },
    {
      id: "cir-card-3",
      front: "Чему равна длина окружности радиуса r?",
      back: "2πr.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-inscribed-quadrilaterals", "math-plan-right-triangle"],
};
