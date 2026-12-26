/* ============================================================
   Тема «Площади треугольников».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-triangle-area",

  theory: [
    { t: "h", text: "Площадь через основание и высоту" },
    {
      t: "definition",
      term: "Площадь треугольника",
      text: "Величина, показывающая часть плоскости, занимаемую треугольником.",
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12ah_a`,
      caption: "Основание и высота",
      variables: String.raw`\(a\) — основание, \(h_a\) — высота к нему.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=8\), \(h=5\): \(S=20\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12ab`,
      caption: "Прямоугольный треугольник",
      variables: String.raw`\(a,b\) — катеты.`,
      conditions: "Треугольник прямоугольный.",
      example: String.raw`\(a=5\), \(b=12\): \(S=30\).`,
    },
    { t: "h", text: "Через две стороны и угол" },
    {
      t: "formula",
      latex: String.raw`S=\frac12ab\sin C`,
      caption: "Стороны a, b и угол C",
      variables: String.raw`\(C\) — угол между a и b.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=6\), \(b=8\), \(C=30^\circ\): \(S=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12bc\sin A`,
      caption: "Стороны b, c и угол A",
      variables: String.raw`\(A\) — угол между b и c.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(b=6\), \(c=8\), \(A=30^\circ\): \(S=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12ac\sin B`,
      caption: "Стороны a, c и угол B",
      variables: String.raw`\(B\) — угол между a и c.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=6\), \(c=8\), \(B=30^\circ\): \(S=12\).`,
    },
    { t: "h", text: "Формула Герона" },
    {
      t: "formula",
      latex: String.raw`p=\frac{a+b+c}{2}`,
      caption: "Полупериметр",
      variables: String.raw`\(a,b,c\) — стороны.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(13,14,15\): \(p=21\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\sqrt{p(p-a)(p-b)(p-c)}`,
      caption: "Формула Герона",
      variables: String.raw`\(p\) — полупериметр.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(13,14,15\): \(S=84\).`,
    },
    { t: "h", text: "Через радиусы окружностей" },
    {
      t: "formula",
      latex: String.raw`S=\frac{abc}{4R}`,
      caption: "Через радиус описанной окружности",
      variables: String.raw`\(R\) — радиус описанной окружности.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(3,4,5\), \(R=\frac52\): \(S=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=pr`,
      caption: "Через радиус вписанной окружности",
      variables: String.raw`\(p\) — полупериметр, \(r\) — радиус вписанной окружности.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(p=12\), \(r=2\): \(S=24\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=2R^2\sin A\sin B\sin C`,
      caption: "Через углы и радиус описанной окружности",
      variables: String.raw`\(R\) — радиус описанной окружности.`,
      conditions: "Любой треугольник.",
      example: String.raw`Равносторонний: \(S=\frac{a^2\sqrt3}{4}\).`,
    },
    {
      t: "theorem",
      title: "Площадь через основание и высоту",
      statement: String.raw`\(S=\frac12ah_a\).`,
      conditions: "h — высота к стороне a.",
      proof: [
        { t: "p", text: "Достроим треугольник до параллелограмма с тем же основанием и высотой." },
        { t: "p", text: "Площадь параллелограмма равна ah; треугольник составляет его половину." },
      ],
    },
    {
      t: "theorem",
      title: "Формула Герона",
      statement: String.raw`\(S=\sqrt{p(p-a)(p-b)(p-c)}\), \(p=\frac{a+b+c}{2}\).`,
      conditions: "a, b, c — стороны треугольника.",
      proof: [
        { t: "p", text: String.raw`Из теоремы косинусов находят cos C, затем sin C и подставляют в \(S=\frac12ab\sin C\).` },
        { t: "p", text: String.raw`После алгебраических преобразований получается \(\sqrt{p(p-a)(p-b)(p-c)}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Площадь через две стороны и угол",
      statement: String.raw`\(S=\frac12ab\sin C\).`,
      conditions: "C — угол между a и b.",
      proof: [
        { t: "p", text: "Высота, опущенная на сторону a, равна b sin C." },
        { t: "formula", latex: String.raw`S=\frac12 a\cdot b\sin C.` },
      ],
    },
    {
      t: "theorem",
      title: "Площадь через радиусы окружностей",
      statement: String.raw`\(S=\frac{abc}{4R}\), \(S=pr\).`,
      conditions: "R и r — радиусы описанной и вписанной окружностей.",
      proof: [
        { t: "p", text: String.raw`Из \(S=\frac12ab\sin C\) и \(c=2R\sin C\) получается \(S=\frac{abc}{4R}\).` },
        { t: "p", text: "Разбиение треугольника на три с основанием p и высотой r даёт S = pr." },
      ],
    },
    {
      t: "svg",
      title: "Треугольник, основание и высота",
      caption: "Площадь равна половине произведения основания на высоту.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Треугольник с основанием и высотой">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="280,50 70,260 490,260"/>
    <line x1="280" y1="50" x2="280" y2="260" stroke-dasharray="6 6"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="270" y="42">A</text>
    <text x="52" y="278">B</text>
    <text x="495" y="278">C</text>
    <text x="288" y="278">D</text>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="250" y="160">h</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Площади треугольников используются в геометрии, тригонометрии и прикладных задачах. Выбор формулы зависит от известных данных: сторон, высоты, угла или радиусов окружностей.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Площадь треугольника — половина произведения основания на высоту; есть формулы и для сторон и углов.",
    blocks: [
      {
        t: "p",
        text: "Если известны все три стороны, используют формулу Герона: полупериметр p, затем корень из p(p−a)(p−b)(p−c).",
      },
      {
        t: "p",
        text: "Если известны две стороны и угол между ними, площадь равна половине произведения сторон на синус угла.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите площадь треугольника с основанием 8 и высотой 5.`,
      steps: [
        {
          text: String.raw`\(S=\frac12ah\).`,
          why: "Формула площади.",
        },
        {
          text: String.raw`\(S=\frac12\cdot8\cdot5=20\).`,
          why: "Подставили значения.",
        },
      ],
      answer: "20",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите площадь треугольника со сторонами 13, 14 и 15.`,
      steps: [
        {
          text: String.raw`\(p=\frac{13+14+15}{2}=21\).`,
          why: "Полупериметр.",
        },
        {
          text: String.raw`\(S=\sqrt{21\cdot8\cdot7\cdot6}=84\).`,
          why: "Формула Герона.",
        },
      ],
      answer: "84",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите площадь треугольника со сторонами 6 и 8, если угол между ними равен \(30^\circ\).`,
      steps: [
        {
          text: String.raw`\(S=\frac12ab\sin C\).`,
          why: "Формула площади.",
        },
        {
          text: String.raw`\(S=\frac12\cdot6\cdot8\cdot\frac12=12\).`,
          why: "Вычисление.",
        },
      ],
      answer: "12",
    },
  ],

  problems: [
    {
      id: "pta-1",
      statement: String.raw`Найдите площадь треугольника с основанием 10 и высотой 4.`,
      hints: [
        String.raw`\(S=\frac12ah\).`,
        String.raw`\(S=20\).`,
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac12\cdot10\cdot4=20.` },
      ],
    },
    {
      id: "pta-2",
      statement: String.raw`Найдите площадь треугольника с основанием 6 и высотой 9.`,
      hints: [
        String.raw`\(S=\frac12\cdot6\cdot9\).`,
        String.raw`\(S=27\).`,
      ],
      answer: "27",
      check: ["27"],
      solution: [
        { t: "formula", latex: String.raw`S=27.` },
      ],
    },
    {
      id: "pta-3",
      statement: String.raw`Найдите площадь прямоугольного треугольника с катетами 5 и 12.`,
      hints: [
        String.raw`\(S=\frac12ab\).`,
        String.raw`\(S=30\).`,
      ],
      answer: "30",
      check: ["30"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac12\cdot5\cdot12=30.` },
      ],
    },
    {
      id: "pta-4",
      statement: String.raw`Найдите площадь треугольника со сторонами 13, 14 и 15.`,
      hints: [
        String.raw`\(p=21\).`,
        String.raw`\(S=\sqrt{21\cdot8\cdot7\cdot6}=84\).`,
      ],
      answer: "84",
      check: ["84"],
      solution: [
        { t: "formula", latex: String.raw`S=84.` },
      ],
    },
    {
      id: "pta-5",
      statement: String.raw`Найдите площадь треугольника со сторонами 5 и 7, если угол между ними равен \(60^\circ\).`,
      hints: [
        String.raw`\(S=\frac12\cdot5\cdot7\cdot\sin60^\circ\).`,
        String.raw`\(S=\frac{35\sqrt3}{4}\).`,
      ],
      answer: String.raw`\(\frac{35\sqrt3}{4}\)`,
      check: ["35sqrt(3)/4", "35√3/4", "35*sqrt(3)/4"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{35\sqrt3}{4}.` },
      ],
    },
    {
      id: "pta-6",
      statement: String.raw`Найдите площадь треугольника со сторонами 6 и 10, если угол между ними равен \(30^\circ\).`,
      hints: [
        String.raw`\(S=\frac12\cdot6\cdot10\cdot\frac12\).`,
        "Ответ 15.",
      ],
      answer: "15",
      check: ["15"],
      solution: [
        { t: "formula", latex: String.raw`S=15.` },
      ],
    },
    {
      id: "pta-7",
      statement: String.raw`Площадь треугольника равна 24, полупериметр равен 12. Найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(S=pr\).`,
        String.raw`\(r=24/12=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`r=2.` },
      ],
    },
    {
      id: "pta-8",
      statement: String.raw`Площадь треугольника со сторонами 3, 4 и 5 равна 6. Найдите радиус описанной окружности.`,
      hints: [
        String.raw`\(S=\frac{abc}{4R}\).`,
        String.raw`\(R=\frac{60}{24}=\frac52\).`,
      ],
      answer: String.raw`\(\frac52\)`,
      check: ["5/2", "2.5", "2,5"],
      solution: [
        { t: "formula", latex: String.raw`R=\frac{abc}{4S}=\frac{60}{24}=\frac52.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают разделить произведение сторон на 2 в формуле площади.",
    "Используют формулу Герона с периметром вместо полупериметра.",
    "Берут синус не того угла: угол должен быть между выбранными сторонами.",
    "Путают радиус вписанной и описанной окружностей в формулах площади.",
    "Не проверяют, что стороны удовлетворяют неравенству треугольника.",
    "В прямоугольном треугольнике путают катеты с гипотенузой.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Формула", "Запись"],
    rows: [
      ["Основание и высота", String.raw`\(S=\frac12ah\)`],
      ["Прямоугольный", String.raw`\(S=\frac12ab\)`],
      ["Две стороны и угол", String.raw`\(S=\frac12ab\sin C\)`],
      ["Полупериметр", String.raw`\(p=\frac{a+b+c}{2}\)`],
      ["Герон", String.raw`\(S=\sqrt{p(p-a)(p-b)(p-c)}\)`],
      ["Через R", String.raw`\(S=\frac{abc}{4R}\)`],
      ["Через r", String.raw`\(S=pr\)`],
      ["Через углы и R", String.raw`\(S=2R^2\sin A\sin B\sin C\)`],
    ],
  },

  cards: [
    {
      id: "pta-card-1",
      front: "Формула площади треугольника через основание и высоту?",
      back: "S = ½ah.",
    },
    {
      id: "pta-card-2",
      front: "Запишите формулу Герона.",
      back: "S = √(p(p−a)(p−b)(p−c)), p — полупериметр.",
    },
    {
      id: "pta-card-3",
      front: "Формула площади через две стороны и угол?",
      back: "S = ½ab sin C.",
    },
  ],

  related: ["math-plan-triangle-theorems", "math-plan-right-triangle", "math-plan-quadrilaterals"],
};
