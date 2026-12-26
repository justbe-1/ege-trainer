/* ============================================================
   Тема «Четырёхугольники».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-quadrilaterals",

  theory: [
    { t: "h", text: "Общие свойства" },
    {
      t: "definition",
      term: "Четырёхугольник",
      text: "Фигура из четырёх точек и четырёх соединяющих их отрезков.",
    },
    {
      t: "formula",
      latex: String.raw`\alpha+\beta+\gamma+\delta=360^\circ`,
      caption: "Сумма углов четырёхугольника",
      variables: String.raw`\(\alpha,\beta,\gamma,\delta\) — углы.`,
      conditions: "Любой выпуклый четырёхугольник.",
      example: String.raw`Квадрат: \(4\cdot90^\circ=360^\circ\).`,
    },
    { t: "h", text: "Параллелограмм" },
    {
      t: "definition",
      term: "Параллелограмм",
      text: "Четырёхугольник, у которого противоположные стороны попарно параллельны.",
    },
    { t: "p", text: "Противоположные стороны и углы параллелограмма равны, диагонали точкой пересечения делятся пополам." },
    {
      t: "formula",
      latex: String.raw`S=ah`,
      caption: "Площадь параллелограмма",
      variables: String.raw`\(a\) — основание, \(h\) — высота.`,
      conditions: "Любой параллелограмм.",
      example: String.raw`\(a=8\), \(h=5\): \(S=40\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=ab\sin\alpha`,
      caption: "Площадь через стороны и угол",
      variables: String.raw`\(a,b\) — стороны, \(\alpha\) — угол между ними.`,
      conditions: "Параллелограмм.",
      example: String.raw`\(a=6\), \(b=8\), \(\alpha=30^\circ\): \(S=24\).`,
    },
    { t: "h", text: "Ромб" },
    {
      t: "definition",
      term: "Ромб",
      text: "Параллелограмм, у которого все стороны равны.",
    },
    { t: "p", text: "Диагонали ромба перпендикулярны и делят углы пополам." },
    {
      t: "formula",
      latex: String.raw`S=\frac12d_1d_2`,
      caption: "Площадь ромба через диагонали",
      variables: String.raw`\(d_1,d_2\) — диагонали.`,
      conditions: "Любой ромб.",
      example: String.raw`\(d_1=6\), \(d_2=8\): \(S=24\).`,
    },
    { t: "h", text: "Прямоугольник и квадрат" },
    {
      t: "definition",
      term: "Прямоугольник",
      text: "Параллелограмм, у которого все углы прямые.",
    },
    {
      t: "formula",
      latex: String.raw`S=ab`,
      caption: "Площадь прямоугольника",
      variables: String.raw`\(a,b\) — стороны.`,
      conditions: "Прямоугольник.",
      example: String.raw`\(a=6\), \(b=8\): \(S=48\).`,
    },
    {
      t: "formula",
      latex: String.raw`d=\sqrt{a^2+b^2}`,
      caption: "Диагональ прямоугольника",
      variables: String.raw`\(d\) — диагональ.`,
      conditions: "Прямоугольник.",
      example: String.raw`\(6,8\): \(d=10\).`,
    },
    {
      t: "definition",
      term: "Квадрат",
      text: "Прямоугольник, у которого все стороны равны.",
    },
    {
      t: "formula",
      latex: String.raw`S=a^2`,
      caption: "Площадь квадрата",
      variables: String.raw`\(a\) — сторона.`,
      conditions: "Квадрат.",
      example: String.raw`\(a=9\): \(S=81\).`,
    },
    {
      t: "formula",
      latex: String.raw`d=a\sqrt2`,
      caption: "Диагональ квадрата",
      variables: String.raw`\(d\) — диагональ.`,
      conditions: "Квадрат.",
      example: String.raw`\(a=6\): \(d=6\sqrt2\).`,
    },
    { t: "h", text: "Трапеция" },
    {
      t: "definition",
      term: "Трапеция",
      text: "Четырёхугольник, у которого две стороны параллельны, а две другие — нет.",
    },
    {
      t: "formula",
      latex: String.raw`S=\frac{a+b}{2}h`,
      caption: "Площадь трапеции",
      variables: String.raw`\(a,b\) — основания, \(h\) — высота.`,
      conditions: "Любая трапеция.",
      example: String.raw`\(a=4\), \(b=6\), \(h=5\): \(S=25\).`,
    },
    {
      t: "formula",
      latex: String.raw`m=\frac{a+b}{2}`,
      caption: "Средняя линия трапеции",
      variables: String.raw`\(a,b\) — основания.`,
      conditions: "Средняя линия параллельна основаниям.",
      example: String.raw`\(a=4\), \(b=6\): \(m=5\).`,
    },
    {
      t: "theorem",
      title: "Свойства параллелограмма",
      statement: "Противоположные стороны и углы параллелограмма равны, а диагонали точкой пересечения делятся пополам.",
      conditions: "Четырёхугольник — параллелограмм.",
      proof: [
        { t: "p", text: "Диагональ разбивает параллелограмм на два равных треугольника по стороне и двум прилежащим углам." },
        { t: "p", text: "Отсюда равенство противоположных сторон и углов. Диагонали делятся пополам по равенству треугольников." },
      ],
    },
    {
      t: "theorem",
      title: "Площадь параллелограмма",
      statement: String.raw`\(S=ah\).`,
      conditions: "a — основание, h — высота.",
      proof: [
        { t: "p", text: "Отрежем треугольник с одной стороны и переставим его с другой стороны." },
        { t: "p", text: "Параллелограмм превращается в прямоугольник с тем же основанием и высотой." },
      ],
    },
    {
      t: "theorem",
      title: "Диагонали ромба",
      statement: "Диагонали ромба перпендикулярны и делят его углы пополам.",
      conditions: "Четырёхугольник — ромб.",
      proof: [
        { t: "p", text: "Диагонали ромба делятся точкой пересечения пополам; треугольники с равными сторонами равнобедренные." },
        { t: "p", text: "Медиана равнобедренного треугольника к основанию является высотой и биссектрисой." },
      ],
    },
    {
      t: "theorem",
      title: "Площадь трапеции",
      statement: String.raw`\(S=\frac{a+b}{2}h\).`,
      conditions: "a, b — основания, h — высота.",
      proof: [
        { t: "p", text: "Разрежем трапецию на два треугольника диагональю." },
        { t: "p", text: String.raw`Их площади равны \(ah/2\) и \(bh/2\); сумма даёт формулу.` },
      ],
    },
    {
      t: "svg",
      title: "Параллелограмм",
      caption: "Площадь параллелограмма равна произведению основания на высоту.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Параллелограмм с основанием и высотой">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="80,220 330,220 430,70 180,70"/>
    <line x1="180" y1="70" x2="180" y2="220" stroke-dasharray="6 6"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="65" y="242">A</text>
    <text x="338" y="242">B</text>
    <text x="438" y="64">C</text>
    <text x="172" y="60">D</text>
    <text x="170" y="152">h</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Свойства и площади четырёхугольников используются в планиметрии и стереометрии. Важно различать параллелограмм, ромб, прямоугольник, квадрат и трапецию и применять соответствующие формулы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "У каждого четырёхугольника — свои свойства и формула площади.",
    blocks: [
      {
        t: "p",
        text: "Параллелограмм: площадь основание на высоту. Ромб: половина произведения диагоналей. Прямоугольник: произведение сторон. Квадрат: сторона в квадрате. Трапеция: полусумма оснований на высоту.",
      },
      {
        t: "p",
        text: "Противоположные стороны и углы параллелограмма равны, а диагонали делятся пополам. Диагонали ромба перпендикулярны.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите площадь параллелограмма с основанием 8 и высотой 5.`,
      steps: [
        {
          text: String.raw`\(S=ah\).`,
          why: "Формула площади.",
        },
        {
          text: String.raw`\(S=8\cdot5=40\).`,
          why: "Подставили значения.",
        },
      ],
      answer: "40",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите площадь ромба с диагоналями 6 и 8.`,
      steps: [
        {
          text: String.raw`\(S=\frac12d_1d_2\).`,
          why: "Формула площади ромба.",
        },
        {
          text: String.raw`\(S=\frac12\cdot6\cdot8=24\).`,
          why: "Вычисление.",
        },
      ],
      answer: "24",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите площадь трапеции с основаниями 4 и 6 и высотой 5.`,
      steps: [
        {
          text: String.raw`\(S=\frac{a+b}{2}h\).`,
          why: "Формула площади трапеции.",
        },
        {
          text: String.raw`\(S=\frac{4+6}{2}\cdot5=25\).`,
          why: "Вычисление.",
        },
      ],
      answer: "25",
    },
  ],

  problems: [
    {
      id: "quad-1",
      statement: String.raw`Найдите площадь параллелограмма с основанием 8 и высотой 5.`,
      hints: [
        String.raw`\(S=ah\).`,
        "Ответ 40.",
      ],
      answer: "40",
      check: ["40"],
      solution: [
        { t: "formula", latex: String.raw`S=40.` },
      ],
    },
    {
      id: "quad-2",
      statement: String.raw`Найдите площадь параллелограмма со сторонами 6 и 8 и углом \(30^\circ\).`,
      hints: [
        String.raw`\(S=ab\sin\alpha\).`,
        String.raw`\(6\cdot8\cdot\frac12=24\).`,
      ],
      answer: "24",
      check: ["24"],
      solution: [
        { t: "formula", latex: String.raw`S=24.` },
      ],
    },
    {
      id: "quad-3",
      statement: String.raw`Найдите площадь ромба с диагоналями 10 и 12.`,
      hints: [
        String.raw`\(S=\frac12d_1d_2\).`,
        "Ответ 60.",
      ],
      answer: "60",
      check: ["60"],
      solution: [
        { t: "formula", latex: String.raw`S=60.` },
      ],
    },
    {
      id: "quad-4",
      statement: String.raw`Найдите диагональ прямоугольника со сторонами 6 и 8.`,
      hints: [
        String.raw`\(d=\sqrt{a^2+b^2}\).`,
        String.raw`\(\sqrt{36+64}=10\).`,
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`d=10.` },
      ],
    },
    {
      id: "quad-5",
      statement: String.raw`Найдите площадь квадрата со стороной 9.`,
      hints: [
        String.raw`\(S=a^2\).`,
        "Ответ 81.",
      ],
      answer: "81",
      check: ["81"],
      solution: [
        { t: "formula", latex: String.raw`S=81.` },
      ],
    },
    {
      id: "quad-6",
      statement: String.raw`Найдите площадь квадрата с диагональю 6.`,
      hints: [
        "Площадь через диагональ: d²/2.",
        String.raw`\(36/2=18\).`,
      ],
      answer: "18",
      check: ["18"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{6^2}{2}=18.` },
      ],
    },
    {
      id: "quad-7",
      statement: String.raw`Найдите площадь трапеции с основаниями 4 и 6 и высотой 5.`,
      hints: [
        String.raw`\(S=\frac{a+b}{2}h\).`,
        "Ответ 25.",
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{4+6}{2}\cdot5=25.` },
      ],
    },
    {
      id: "quad-8",
      statement: String.raw`Найдите площадь трапеции с основаниями 5 и 9 и высотой 4.`,
      hints: [
        String.raw`\(S=\frac{5+9}{2}\cdot4\).`,
        "Ответ 28.",
      ],
      answer: "28",
      check: ["28"],
      solution: [
        { t: "formula", latex: String.raw`S=28.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают формулы площади параллелограмма, ромба и трапеции.",
    "Считают, что любой четырёхугольник с равными диагоналями — прямоугольник.",
    "Забывают, что диагонали ромба перпендикулярны, но не всегда равны.",
    "Считают квадрат частным случаем ромба и прямоугольника, но путают формулы.",
    "Используют полусумму оснований для параллелограмма.",
    "Не проверяют, что основания трапеции параллельны.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Фигура", "Формула"],
    rows: [
      ["Сумма углов", String.raw`\(360^\circ\)`],
      ["Параллелограмм", String.raw`\(S=ah\)`],
      ["Параллелограмм", String.raw`\(S=ab\sin\alpha\)`],
      ["Ромб", String.raw`\(S=\frac12d_1d_2\)`],
      ["Прямоугольник", String.raw`\(S=ab\)`],
      ["Диагональ прямоугольника", String.raw`\(d=\sqrt{a^2+b^2}\)`],
      ["Квадрат", String.raw`\(S=a^2\)`],
      ["Диагональ квадрата", String.raw`\(d=a\sqrt2\)`],
      ["Трапеция", String.raw`\(S=\frac{a+b}{2}h\)`],
      ["Средняя линия", String.raw`\(m=\frac{a+b}{2}\)`],
    ],
  },

  cards: [
    {
      id: "quad-card-1",
      front: "Площадь параллелограмма?",
      back: "S = ah.",
    },
    {
      id: "quad-card-2",
      front: "Площадь ромба через диагонали?",
      back: "S = d₁d₂/2.",
    },
    {
      id: "quad-card-3",
      front: "Площадь трапеции?",
      back: "S = (a+b)h/2.",
    },
  ],

  related: ["math-plan-triangle-area", "math-plan-inscribed-quadrilaterals", "math-plan-circles"],
};
