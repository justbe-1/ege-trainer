/* ============================================================
   Тема «Медианы, биссектрисы, высоты и замечательные точки».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-triangle-elements",

  theory: [
    { t: "h", text: "Медиана" },
    { t: "definition", term: "Медиана", text: "Отрезок, соединяющий вершину треугольника с серединой противолежащей стороны." },
    {
      t: "formula",
      latex: String.raw`m_a=\frac12\sqrt{2b^2+2c^2-a^2}`,
      caption: "Длина медианы к стороне a",
      variables: String.raw`\(a,b,c\) — стороны треугольника.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=5\), \(b=6\), \(c=7\): \(m_a=\frac{\sqrt{145}}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`AG=\frac23m_a`,
      caption: "Медиана и центроид",
      variables: String.raw`\(G\) — точка пересечения медиан.`,
      conditions: "Медианы пересекаются в одной точке.",
      example: String.raw`\(m_a=12\Rightarrow AG=8\).`,
    },
    { t: "h", text: "Биссектриса" },
    { t: "definition", term: "Биссектриса", text: "Луч, делящий угол пополам; в треугольнике — отрезок от вершины до противоположной стороны." },
    {
      t: "formula",
      latex: String.raw`\frac{BD}{DC}=\frac{AB}{AC}`,
      caption: "Свойство биссектрисы",
      variables: String.raw`\(D\) — точка на стороне BC.`,
      conditions: "AD — биссектриса угла A.",
      example: String.raw`\(AB=6\), \(AC=4\), \(BC=10\): \(BD=6\), \(DC=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`l_a=\sqrt{bc\left(1-\frac{a^2}{(b+c)^2}\right)}`,
      caption: "Длина биссектрисы",
      variables: String.raw`\(l_a\) — биссектриса из угла A.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=5\), \(b=6\), \(c=7\): \(l_a\) вычисляется по формуле.`,
    },
    { t: "h", text: "Высота" },
    { t: "definition", term: "Высота", text: "Перпендикуляр, опущенный из вершины треугольника на прямую, содержащую противоположную сторону." },
    {
      t: "formula",
      latex: String.raw`h_a=\frac{2S}{a}`,
      caption: "Высота через площадь",
      variables: String.raw`\(S\) — площадь, \(a\) — сторона.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(S=24\), \(a=8\): \(h_a=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12ah_a`,
      caption: "Площадь через основание и высоту",
      variables: String.raw`\(a\) — основание, \(h_a\) — высота.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=8\), \(h_a=6\): \(S=24\).`,
    },
    { t: "h", text: "Замечательные точки" },
    { t: "definition", term: "Центроид", text: "Точка пересечения медиан треугольника; делит каждую медиану в отношении 2:1, считая от вершины." },
    { t: "definition", term: "Инцентр", text: "Точка пересечения биссектрис; центр вписанной окружности." },
    { t: "definition", term: "Ортоцентр", text: "Точка пересечения высот треугольника." },
    {
      t: "formula",
      latex: String.raw`r=\frac{S}{p}`,
      caption: "Радиус вписанной окружности",
      variables: String.raw`\(p\) — полупериметр.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(S=24\), \(p=12\): \(r=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac{abc}{4S}`,
      caption: "Радиус описанной окружности",
      variables: String.raw`\(a,b,c\) — стороны.`,
      conditions: "Любой треугольник.",
      example: String.raw`Треугольник 3, 4, 5: \(R=\frac52\).`,
    },
    { t: "h", text: "Средняя линия" },
    { t: "formula", latex: String.raw`MN=\frac12BC`, caption: "Длина средней линии", variables: String.raw`\(M,N\) — середины сторон AB и AC.`, conditions: "MN — средняя линия.", example: String.raw`\(BC=14\Rightarrow MN=7\).` },
    { t: "formula", latex: String.raw`MN\parallel BC`, caption: "Параллельность средней линии", variables: String.raw`\(M,N\) — середины сторон.`, conditions: "Средняя линия параллельна третьей стороне.", example: String.raw`MN ∥ BC.` },
    {
      t: "theorem",
      title: "Медианы и центроид",
      statement: "Медианы треугольника пересекаются в одной точке и делятся ею в отношении 2:1, считая от вершины.",
      conditions: "Любой треугольник.",
      proof: [
        { t: "p", text: "Можно провести координатное доказательство: взять вершины A, B, C и найти точку пересечения двух медиан." },
        { t: "p", text: "Её координаты равны среднему координат вершин; та же точка лежит и на третьей медиане." },
        { t: "p", text: "Расстояние от вершины до центра составляет 2/3 медианы." },
      ],
    },
    {
      t: "theorem",
      title: "Свойство биссектрисы",
      statement: String.raw`Биссектриса угла A делит сторону BC в отношении \(BD:DC=AB:AC\).`,
      conditions: "AD — биссектриса.",
      proof: [
        { t: "p", text: "Треугольники ABD и ACD имеют общую высоту из A, поэтому их площади относятся как BD:DC." },
        { t: "p", text: "С другой стороны, их площади относятся как AB:AC, поскольку угол при A разделён пополам и общий множитель sin(A/2) сокращается." },
        { t: "p", text: "Следовательно, BD:DC = AB:AC." },
      ],
    },
    {
      t: "theorem",
      title: "Высоты и ортоцентр",
      statement: "Высоты треугольника (или их продолжения) пересекаются в одной точке — ортоцентре.",
      conditions: "Любой треугольник.",
      proof: [
        { t: "p", text: "Через вершины проводят прямые, параллельные противоположным сторонам; получают треугольник, для которого высоты исходного являются серединными перпендикулярами." },
        { t: "p", text: "Серединные перпендикуляры пересекаются в одной точке, значит, высоты тоже." },
      ],
    },
    {
      t: "theorem",
      title: "Средняя линия",
      statement: "Средняя линия параллельна третьей стороне и равна её половине.",
      conditions: "M и N — середины двух сторон.",
      proof: [
        { t: "p", text: "Треугольник AMN подобен ABC с коэффициентом 1/2." },
        { t: "p", text: "Отсюда MN ∥ BC и MN = BC/2." },
      ],
    },
    {
      t: "svg",
      title: "Медианы и центроид",
      caption: "Медианы пересекаются в центроиде G; AG : GM = 2 : 1.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Треугольник с медианами и центроидом">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="280,30 70,260 490,260"/>
    <line x1="280" y1="30" x2="280" y2="260"/>
    <line x1="70" y1="260" x2="385" y2="145"/>
    <line x1="490" y1="260" x2="175" y2="145"/>
  </g>
  <circle cx="280" cy="183" r="5" fill="currentColor"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="270" y="22">A</text>
    <text x="52" y="278">B</text>
    <text x="495" y="278">C</text>
    <text x="290" y="192">G</text>
    <text x="285" y="275">M</text>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="300" y="80">AG : GM = 2 : 1</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Медианы, биссектрисы, высоты и средние линии используются при решении задач на площади, подобие и окружности. Замечательные точки помогают находить центры вписанной и описанной окружностей.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Медиана идёт к середине стороны, биссектриса делит угол, высота перпендикулярна стороне.",
    blocks: [
      {
        t: "p",
        text: "Все три медианы пересекаются в центроиде, который делит каждую медиану как 2:1 от вершины. Все три биссектрисы пересекаются в центре вписанной окружности.",
      },
      {
        t: "p",
        text: "Высоты пересекаются в ортоцентре, а средняя линия параллельна стороне и равна её половине.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Медиана треугольника равна 12. Найдите отрезки, на которые центроид делит медиану.",
      steps: [
        {
          text: String.raw`\(AG=\frac23\cdot12=8\).`,
          why: "Центроид делит медиану 2:1 от вершины.",
        },
        {
          text: String.raw`\(GM=12-8=4\).`,
          why: "Остаток медианы.",
        },
      ],
      answer: String.raw`\(AG=8\), \(GM=4\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`В треугольнике \(AB=6\), \(AC=4\), \(BC=10\). Биссектриса из A пересекает BC в точке D. Найдите BD.`,
      steps: [
        {
          text: String.raw`\(\frac{BD}{DC}=\frac{6}{4}=\frac32\).`,
          why: "Свойство биссектрисы.",
        },
        {
          text: String.raw`\(BD+DC=10\), значит \(BD=6\), \(DC=4\).`,
          why: "Решили пропорцию.",
        },
      ],
      answer: "6",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Площадь треугольника равна 24, одна из сторон равна 8. Найдите высоту, проведённую к этой стороне.`,
      steps: [
        {
          text: String.raw`\(S=\frac12ah_a\).`,
          why: "Формула площади.",
        },
        {
          text: String.raw`\(24=\frac12\cdot8\cdot h_a\Rightarrow h_a=6\).`,
          why: "Вычисление.",
        },
      ],
      answer: "6",
    },
  ],

  problems: [
    {
      id: "plte-1",
      statement: "Медиана треугольника равна 9. Найдите расстояние от вершины до центроида.",
      hints: [
        String.raw`\(AG=\frac23m_a\).`,
        String.raw`\(AG=6\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`AG=\frac23\cdot9=6.` },
      ],
    },
    {
      id: "plte-2",
      statement: String.raw`Расстояние от вершины до центроида равно 4. Найдите оставшуюся часть медианы.`,
      hints: [
        "Центроид делит медиану 2:1.",
        String.raw`\(GM=AG/2=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`GM=\frac{AG}{2}=2.` },
      ],
    },
    {
      id: "plte-3",
      statement: String.raw`В треугольнике \(AB=8\), \(AC=6\), \(BC=14\). Биссектриса из A пересекает BC в D. Найдите BD.`,
      hints: [
        String.raw`\(BD:DC=8:6=4:3\).`,
        String.raw`\(BD=\frac47\cdot14=8\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`BD=8.` },
      ],
    },
    {
      id: "plte-4",
      statement: "Площадь треугольника равна 20, сторона равна 5. Найдите высоту к этой стороне.",
      hints: [
        String.raw`\(h=2S/a\).`,
        String.raw`\(h=40/5=8\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`h=8.` },
      ],
    },
    {
      id: "plte-5",
      statement: "Средняя линия треугольника равна 7. Найдите параллельную ей сторону.",
      hints: [
        String.raw`\(MN=\frac12BC\).`,
        String.raw`\(BC=14\).`,
      ],
      answer: "14",
      check: ["14"],
      solution: [
        { t: "formula", latex: String.raw`BC=14.` },
      ],
    },
    {
      id: "plte-6",
      statement: String.raw`В треугольнике стороны равны 5, 6 и 7. Найдите медиану к стороне 5.`,
      hints: [
        String.raw`\(m_a=\frac12\sqrt{2b^2+2c^2-a^2}\).`,
        String.raw`\(m_a=\frac{\sqrt{145}}2\).`,
      ],
      answer: String.raw`\(\frac{\sqrt{145}}2\)`,
      check: ["sqrt(145)/2", "√145/2", "√(145)/2"],
      solution: [
        { t: "formula", latex: String.raw`m_a=\frac12\sqrt{72+98-25}=\frac{\sqrt{145}}2.` },
      ],
    },
    {
      id: "plte-7",
      statement: String.raw`Площадь треугольника равна 24, полупериметр равен 12. Найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(r=S/p\).`,
        String.raw`\(r=24/12=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`r=2.` },
      ],
    },
    {
      id: "plte-8",
      statement: "В прямоугольном треугольнике гипотенуза равна 10. Найдите медиану, проведённую к гипотенузе.",
      hints: [
        "В прямоугольном треугольнике медиана к гипотенузе равна её половине.",
        String.raw`\(m=5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`m=\frac{10}{2}=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают медиану, биссектрису и высоту.",
    "Считают, что медиана делит угол пополам.",
    "Забывают, что центроид делит медиану в отношении 2:1 от вершины.",
    "Неверно применяют свойство биссектрисы: путают стороны с отрезками.",
    "Считают среднюю линию равной стороне, а не её половине.",
    "Считают, что все замечательные точки совпадают в любом треугольнике.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Элемент", "Формула/свойство"],
    rows: [
      ["Медиана", String.raw`\(m_a=\frac12\sqrt{2b^2+2c^2-a^2}\)`],
      ["Центроид", String.raw`\(AG:GM=2:1\)`],
      ["Биссектриса", String.raw`\(BD:DC=AB:AC\)`],
      ["Высота", String.raw`\(h_a=2S/a\)`],
      ["Площадь", String.raw`\(S=\frac12ah_a\)`],
      ["Средняя линия", String.raw`\(MN=\frac12BC\)`],
      ["Вписанная", String.raw`\(r=S/p\)`],
      ["Описанная", String.raw`\(R=abc/(4S)\)`],
    ],
  },

  cards: [
    {
      id: "plte-card-1",
      front: "Что такое медиана треугольника?",
      back: "Отрезок от вершины к середине противоположной стороны.",
    },
    {
      id: "plte-card-2",
      front: "В каком отношении центроид делит медиану?",
      back: "2:1, считая от вершины.",
    },
    {
      id: "plte-card-3",
      front: "Чему равен радиус вписанной окружности?",
      back: "r = S/p, где p — полупериметр.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-right-triangle", "math-plan-triangle-area"],
};
