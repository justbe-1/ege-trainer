/* ============================================================
   Тема «Правильные многоугольники».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-regular-polygons",

  theory: [
    { t: "h", text: "Правильный многоугольник" },
    {
      t: "definition",
      term: "Правильный многоугольник",
      text: "Выпуклый многоугольник, у которого все стороны и все углы равны.",
    },
    { t: "p", text: "Правильный n-угольник вписан в окружность и описан около окружности с тем же центром." },
    {
      t: "formula",
      latex: String.raw`\alpha=\frac{360^\circ}{n}`,
      caption: "Центральный угол",
      variables: String.raw`\(\alpha\) — центральный угол, \(n\) — число сторон.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Шестиугольник: \(\alpha=60^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=\frac{(n-2)180^\circ}{n}`,
      caption: "Внутренний угол",
      variables: String.raw`\(\beta\) — внутренний угол.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Шестиугольник: \(\beta=120^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=180^\circ-\frac{360^\circ}{n}`,
      caption: "Внутренний угол через центральный",
      variables: String.raw`\(\beta\) — внутренний угол.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Пятиугольник: \(\beta=108^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum\beta=(n-2)180^\circ`,
      caption: "Сумма внутренних углов",
      variables: String.raw`\(n\) — число сторон.`,
      conditions: "Любой выпуклый n-угольник.",
      example: String.raw`Пятиугольник: \(540^\circ\).`,
    },
    { t: "h", text: "Радиусы и сторона" },
    {
      t: "formula",
      latex: String.raw`a=2R\sin\frac{180^\circ}{n}`,
      caption: "Сторона через радиус описанной окружности",
      variables: String.raw`\(R\) — радиус описанной окружности.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Шестиугольник: \(a=R\).`,
    },
    {
      t: "formula",
      latex: String.raw`a=2r\tan\frac{180^\circ}{n}`,
      caption: "Сторона через радиус вписанной окружности",
      variables: String.raw`\(r\) — радиус вписанной окружности.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Шестиугольник: \(r=\frac{a\sqrt3}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`R^2=r^2+\left(\frac a2\right)^2`,
      caption: "Связь радиусов и стороны",
      variables: String.raw`\(R\) — описанная, \(r\) — вписанная.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Шестиугольник: \(R=a\), \(r=\frac{a\sqrt3}{2}\).`,
    },
    { t: "h", text: "Площадь" },
    {
      t: "formula",
      latex: String.raw`S=\frac12Pr=\frac12nar`,
      caption: "Площадь через периметр и радиус вписанной окружности",
      variables: String.raw`\(P=na\) — периметр, \(r\) — апофема.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Шестиугольник со стороной 6: \(S=54\sqrt3\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac{nR^2}{2}\sin\frac{360^\circ}{n}`,
      caption: "Площадь через радиус описанной окружности",
      variables: String.raw`\(R\) — радиус описанной окружности.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Квадрат: \(S=2R^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac{na^2}{4\tan\frac{180^\circ}{n}}`,
      caption: "Площадь через сторону",
      variables: String.raw`\(a\) — сторона.`,
      conditions: "Правильный n-угольник.",
      example: String.raw`Треугольник: \(S=\frac{a^2\sqrt3}{4}\).`,
    },
    {
      t: "theorem",
      title: "Сумма углов правильного многоугольника",
      statement: String.raw`Сумма внутренних углов n-угольника равна \((n-2)180^\circ\).`,
      conditions: "Выпуклый n-угольник.",
      proof: [
        { t: "p", text: "Многоугольник разбивают диагоналями на n − 2 треугольника." },
        { t: "p", text: "Сумма углов каждого треугольника 180°, поэтому общая сумма (n − 2)180°." },
      ],
    },
    {
      t: "theorem",
      title: "Связь стороны и радиусов",
      statement: String.raw`\(a=2R\sin\frac{180^\circ}{n}=2r\tan\frac{180^\circ}{n}\).`,
      conditions: "Правильный n-угольник.",
      proof: [
        { t: "p", text: "Радиусы к концам стороны образуют равнобедренный треугольник с углом 360°/n при центре." },
        { t: "p", text: "Опустив высоту (апофему), получают прямоугольный треугольник с половиной стороны." },
      ],
    },
    {
      t: "theorem",
      title: "Площадь правильного многоугольника",
      statement: String.raw`\(S=\frac12Pr=\frac12nar\).`,
      conditions: "P — периметр, r — радиус вписанной окружности.",
      proof: [
        { t: "p", text: "Многоугольник разбивается на n равных треугольников с основанием a и высотой r." },
        { t: "p", text: String.raw`Сумма их площадей равна \(n\cdot\frac12ar=\frac12Pr\).` },
      ],
    },
    {
      t: "svg",
      title: "Правильный шестиугольник",
      caption: "Шестиугольник вписан в окружность; его сторона равна радиусу описанной окружности.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Правильный шестиугольник в окружности">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="150" r="120"/>
    <polygon points="400,150 340,46 220,46 160,150 220,254 340,254"/>
    <line x1="280" y1="150" x2="400" y2="150"/>
  </g>
  <circle cx="280" cy="150" r="4" fill="currentColor"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="175">O</text>
    <text x="335" y="145">R</text>
    <text x="212" y="42">a</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Правильные многоугольники применяются в архитектуре, геометрии и задачах на окружности. Формулы углов, радиусов и площади позволяют вычислять их элементы через число сторон.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Правильный многоугольник — все стороны и углы равны; он вписан в окружность и описан около неё.",
    blocks: [
      {
        t: "p",
        text: "Центральный угол равен 360°/n, внутренний — 180°(n−2)/n. Для шестиугольника это 60° и 120°.",
      },
      {
        t: "p",
        text: "Площадь равна половине периметра на радиус вписанной окружности.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите внутренний и центральный углы правильного шестиугольника.`,
      steps: [
        {
          text: String.raw`\(\alpha=\frac{360^\circ}{6}=60^\circ\).`,
          why: "Центральный угол.",
        },
        {
          text: String.raw`\(\beta=\frac{(6-2)180^\circ}{6}=120^\circ\).`,
          why: "Внутренний угол.",
        },
      ],
      answer: String.raw`\(\beta=120^\circ\), \(\alpha=60^\circ\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите радиус вписанной окружности и площадь правильного шестиугольника со стороной 6.`,
      steps: [
        {
          text: String.raw`Для шестиугольника \(R=a=6\).`,
          why: "Сторона равна радиусу описанной окружности.",
        },
        {
          text: String.raw`\(r=\frac{a\sqrt3}{2}=3\sqrt3\).`,
          why: "Формула апофемы.",
        },
        {
          text: String.raw`\(S=\frac12Pr=\frac12\cdot36\cdot3\sqrt3=54\sqrt3\).`,
          why: "Площадь через периметр и апофему.",
        },
      ],
      answer: String.raw`\(r=3\sqrt3\), \(S=54\sqrt3\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Найдите площадь правильного треугольника со стороной 6.",
      steps: [
        {
          text: String.raw`\(S=\frac{a^2\sqrt3}{4}\).`,
          why: "Формула площади правильного треугольника.",
        },
        {
          text: String.raw`\(S=\frac{36\sqrt3}{4}=9\sqrt3\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(9\sqrt3\)`,
    },
  ],

  problems: [
    {
      id: "regpoly-1",
      statement: String.raw`Найдите внутренний угол правильного пятиугольника.`,
      hints: [
        String.raw`\(\beta=\frac{(n-2)180^\circ}{n}\).`,
        String.raw`\((5-2)\cdot180/5=108\).`,
      ],
      answer: String.raw`\(108^\circ\)`,
      check: ["108", "108°"],
      solution: [
        { t: "formula", latex: String.raw`\beta=108^\circ.` },
      ],
    },
    {
      id: "regpoly-2",
      statement: String.raw`Найдите внутренний угол правильного восьмиугольника.`,
      hints: [
        String.raw`\((8-2)\cdot180/8\).`,
        String.raw`\(135^\circ\).`,
      ],
      answer: String.raw`\(135^\circ\)`,
      check: ["135", "135°"],
      solution: [
        { t: "formula", latex: String.raw`\beta=135^\circ.` },
      ],
    },
    {
      id: "regpoly-3",
      statement: String.raw`Найдите центральный угол правильного шестиугольника.`,
      hints: [
        String.raw`\(360/6=60\).`,
        String.raw`\(60^\circ\).`,
      ],
      answer: String.raw`\(60^\circ\)`,
      check: ["60", "60°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha=60^\circ.` },
      ],
    },
    {
      id: "regpoly-4",
      statement: "Сторона правильного шестиугольника равна 6. Найдите радиус описанной окружности.",
      hints: [
        "Для правильного шестиугольника a = R.",
        String.raw`\(R=6\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`R=6.` },
      ],
    },
    {
      id: "regpoly-5",
      statement: "Сторона правильного шестиугольника равна 6. Найдите радиус вписанной окружности.",
      hints: [
        String.raw`\(r=\frac{a\sqrt3}{2}\).`,
        String.raw`\(3\sqrt3\).`,
      ],
      answer: String.raw`\(3\sqrt3\)`,
      check: ["3sqrt(3)", "3√3", "3*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`r=3\sqrt3.` },
      ],
    },
    {
      id: "regpoly-6",
      statement: "Сторона правильного шестиугольника равна 6. Найдите его площадь.",
      hints: [
        String.raw`\(S=\frac12Pr\).`,
        String.raw`\(P=36\), \(r=3\sqrt3\).`,
      ],
      answer: String.raw`\(54\sqrt3\)`,
      check: ["54sqrt(3)", "54√3", "54*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`S=54\sqrt3.` },
      ],
    },
    {
      id: "regpoly-7",
      statement: "Сторона правильного треугольника равна 6. Найдите радиус описанной окружности.",
      hints: [
        String.raw`Правильный треугольник: \(R=a/\sqrt3\).`,
        String.raw`\(6/\sqrt3=2\sqrt3\).`,
      ],
      answer: String.raw`\(2\sqrt3\)`,
      check: ["2sqrt(3)", "2√3", "2*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`R=2\sqrt3.` },
      ],
    },
    {
      id: "regpoly-8",
      statement: "Сторона правильного треугольника равна 6. Найдите его площадь.",
      hints: [
        String.raw`\(S=\frac{a^2\sqrt3}{4}\).`,
        String.raw`\(9\sqrt3\).`,
      ],
      answer: String.raw`\(9\sqrt3\)`,
      check: ["9sqrt(3)", "9√3", "9*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`S=9\sqrt3.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают центральный угол и внутренний угол.",
    String.raw`Считают сумму углов правильного n-угольника равной \(n\cdot180^\circ\).`,
    String.raw`Неверно применяют \(a=2R\sin(180^\circ/n)\): забывают про угол в градусах.`,
    "Путают радиусы вписанной и описанной окружностей.",
    String.raw`Забывают, что площадь через периметр равна \(\frac12Pr\).`,
    "Считают, что правильный шестиугольник имеет сторону, отличную от радиуса описанной окружности.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Элемент", "Формула"],
    rows: [
      ["Центральный угол", String.raw`\(\alpha=360^\circ/n\)`],
      ["Внутренний угол", String.raw`\(\beta=(n-2)180^\circ/n\)`],
      ["Сумма углов", String.raw`\((n-2)180^\circ\)`],
      ["Сторона через R", String.raw`\(a=2R\sin(180^\circ/n)\)`],
      ["Сторона через r", String.raw`\(a=2r\tan(180^\circ/n)\)`],
      ["Связь радиусов", String.raw`\(R^2=r^2+(a/2)^2\)`],
      ["Площадь", String.raw`\(S=\frac12Pr\)`],
      ["Шестиугольник", String.raw`\(a=R\), \(r=a\sqrt3/2\)`],
    ],
  },

  cards: [
    {
      id: "regpoly-card-1",
      front: "Чему равен внутренний угол правильного n-угольника?",
      back: "(n−2)·180°/n.",
    },
    {
      id: "regpoly-card-2",
      front: "Чему равен центральный угол правильного n-угольника?",
      back: "360°/n.",
    },
    {
      id: "regpoly-card-3",
      front: "Как найти площадь правильного многоугольника через периметр и апофему?",
      back: "S = ½Pr.",
    },
  ],

  related: ["math-plan-quadrilaterals", "math-plan-circles", "math-plan-inscribed-angles"],
};
