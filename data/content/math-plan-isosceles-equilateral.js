/* ============================================================
   Тема «Равнобедренный и равносторонний треугольники».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-isosceles-equilateral",

  theory: [
    { t: "h", text: "Равнобедренный треугольник" },
    {
      t: "definition",
      term: "Равнобедренный треугольник",
      text: "Треугольник, у которого две стороны равны; равные стороны называют боковыми, третью — основанием.",
    },
    {
      t: "formula",
      latex: String.raw`\angle B=\angle C`,
      caption: "Углы при основании",
      variables: String.raw`\(B,C\) — углы при основании.`,
      conditions: String.raw`\(AB=AC\).`,
      example: String.raw`\(B=C=70^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\angle B=\angle C\Rightarrow AB=AC`,
      caption: "Признак равнобедренного треугольника",
      variables: String.raw`\(B,C\) — углы треугольника.`,
      conditions: "Равные углы при основании.",
      example: String.raw`Если \(B=C=60^\circ\), то \(AB=AC\).`,
    },
    {
      t: "formula",
      latex: String.raw`AD\perp BC,\quad BD=DC`,
      caption: "Медиана, высота и биссектриса из вершины",
      variables: String.raw`\(D\) — точка на основании.`,
      conditions: String.raw`\(AB=AC\).`,
      example: String.raw`В равнобедренном треугольнике высота из вершины делит основание пополам.`,
    },
    {
      t: "formula",
      latex: String.raw`h=\sqrt{a^2-\frac{b^2}{4}}`,
      caption: "Высота к основанию",
      variables: String.raw`\(a\) — боковая сторона, \(b\) — основание.`,
      conditions: "Равнобедренный треугольник.",
      example: String.raw`\(a=5\), \(b=6\): \(h=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac b2\sqrt{a^2-\frac{b^2}{4}}`,
      caption: "Площадь равнобедренного треугольника",
      variables: String.raw`\(a\) — боковая сторона, \(b\) — основание.`,
      conditions: "Любой равнобедренный треугольник.",
      example: String.raw`\(a=5\), \(b=6\): \(S=12\).`,
    },
    { t: "h", text: "Равносторонний треугольник" },
    {
      t: "definition",
      term: "Равносторонний треугольник",
      text: "Треугольник, у которого все три стороны равны.",
    },
    {
      t: "formula",
      latex: String.raw`\angle A=\angle B=\angle C=60^\circ`,
      caption: "Углы равностороннего треугольника",
      variables: String.raw`\(A,B,C\) — углы.`,
      conditions: "Все стороны равны.",
      example: String.raw`Каждый угол равен \(60^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{a\sqrt3}{2}`,
      caption: "Высота равностороннего треугольника",
      variables: String.raw`\(a\) — сторона.`,
      conditions: "Все стороны равны.",
      example: String.raw`\(a=4\): \(h=2\sqrt3\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac{a^2\sqrt3}{4}`,
      caption: "Площадь равностороннего треугольника",
      variables: String.raw`\(a\) — сторона.`,
      conditions: "Все стороны равны.",
      example: String.raw`\(a=4\): \(S=4\sqrt3\).`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac{a}{\sqrt3}`,
      caption: "Радиус описанной окружности",
      variables: String.raw`\(a\) — сторона.`,
      conditions: "Равносторонний треугольник.",
      example: String.raw`\(a=6\): \(R=2\sqrt3\).`,
    },
    {
      t: "formula",
      latex: String.raw`r=\frac{a}{2\sqrt3}`,
      caption: "Радиус вписанной окружности",
      variables: String.raw`\(a\) — сторона.`,
      conditions: "Равносторонний треугольник.",
      example: String.raw`\(a=6\): \(r=\sqrt3\).`,
    },
    {
      t: "theorem",
      title: "Углы при основании равнобедренного треугольника",
      statement: String.raw`Если \(AB=AC\), то \(\angle B=\angle C\).`,
      conditions: "Треугольник ABC равнобедренный.",
      proof: [
        { t: "p", text: "Проведём высоту AD из вершины A к основанию BC." },
        { t: "p", text: "Прямоугольные треугольники ABD и ACD равны по гипотенузе AB = AC и общему катету AD." },
        { t: "p", text: "Значит, углы при основании равны." },
      ],
    },
    {
      t: "theorem",
      title: "Признак равнобедренного треугольника",
      statement: String.raw`Если \(\angle B=\angle C\), то \(AB=AC\).`,
      conditions: "B и C — углы при основании BC.",
      proof: [
        { t: "p", text: "Проведём высоту AD. Треугольники ABD и ACD имеют равные углы B и C, прямые углы при D и общую сторону AD." },
        { t: "p", text: "По стороне и двум прилежащим углам они равны, откуда AB = AC." },
      ],
    },
    {
      t: "theorem",
      title: "Медиана, высота и биссектриса из вершины",
      statement: "В равнобедренном треугольнике медиана, биссектриса и высота, проведённые из вершины к основанию, совпадают.",
      conditions: "Треугольник равнобедренный, AB = AC.",
      proof: [
        { t: "p", text: "Треугольники ABD и ACD равны по трём сторонам при D — середине BC." },
        { t: "p", text: "Значит, AD перпендикулярна BC и делит угол A пополам." },
      ],
    },
    {
      t: "theorem",
      title: "Формулы равностороннего треугольника",
      statement: String.raw`\(h=\frac{a\sqrt3}{2}\), \(S=\frac{a^2\sqrt3}{4}\).`,
      conditions: "Все стороны равны a.",
      proof: [
        { t: "p", text: "Высота делит равносторонний треугольник на два прямоугольных с гипотенузой a и катетом a/2." },
        { t: "formula", latex: String.raw`h=\sqrt{a^2-\frac{a^2}{4}}=\frac{a\sqrt3}{2}.` },
        { t: "formula", latex: String.raw`S=\frac12 a h=\frac{a^2\sqrt3}{4}.` },
      ],
    },
    {
      t: "svg",
      title: "Равнобедренный треугольник",
      caption: "AB = AC; высота AD делит основание BC пополам и углы при основании равны.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Равнобедренный треугольник с высотой">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="280,40 110,260 450,260"/>
    <line x1="280" y1="40" x2="280" y2="260"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="270" y="32">A</text>
    <text x="92" y="278">B</text>
    <text x="460" y="278">C</text>
    <text x="288" y="278">D</text>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="170" y="135">AB = AC</text>
    <text x="300" y="175">AD — высота</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Свойства равнобедренного и равностороннего треугольников применяются в задачах на углы, площади, радиусы окружностей и в стереометрии. Важно помнить, что высота из вершины равнобедренного треугольника является также медианой и биссектрисой.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "У равнобедренного треугольника две стороны равны и углы при основании равны; у равностороннего равны все три стороны и все углы по 60°.",
    blocks: [
      {
        t: "p",
        text: "Высота из вершины равнобедренного треугольника делит основание пополам. Это помогает находить высоту и площадь по теореме Пифагора.",
      },
      {
        t: "p",
        text: "Для равностороннего треугольника со стороной a: высота a√3/2, площадь a²√3/4.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Угол при вершине равнобедренного треугольника равен \(40^\circ\). Найдите углы при основании.`,
      steps: [
        {
          text: "Углы при основании равны.",
          why: "Свойство равнобедренного треугольника.",
        },
        {
          text: String.raw`\(\frac{180^\circ-40^\circ}{2}=70^\circ\).`,
          why: "Сумма углов треугольника.",
        },
      ],
      answer: String.raw`\(70^\circ\) и \(70^\circ\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`В равнобедренном треугольнике боковая сторона равна 5, основание равно 6. Найдите высоту к основанию и площадь.`,
      steps: [
        {
          text: String.raw`\(h=\sqrt{5^2-3^2}=4\).`,
          why: "Высота делит основание пополам.",
        },
        {
          text: String.raw`\(S=\frac12\cdot6\cdot4=12\).`,
          why: "Площадь через основание и высоту.",
        },
      ],
      answer: String.raw`\(h=4\), \(S=12\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Найдите площадь равностороннего треугольника со стороной 6.",
      steps: [
        {
          text: String.raw`\(S=\frac{a^2\sqrt3}{4}\).`,
          why: "Формула площади равностороннего треугольника.",
        },
        {
          text: String.raw`\(S=\frac{36\sqrt3}{4}=9\sqrt3\).`,
          why: "Подставили a = 6.",
        },
      ],
      answer: String.raw`\(9\sqrt3\)`,
    },
  ],

  problems: [
    {
      id: "pliso-1",
      statement: String.raw`Угол при основании равнобедренного треугольника равен \(50^\circ\). Найдите угол при вершине.`,
      hints: [
        "Углы при основании равны.",
        String.raw`\(180-50-50=80\).`,
      ],
      answer: String.raw`\(80^\circ\)`,
      check: ["80", "80°"],
      solution: [
        { t: "formula", latex: String.raw`180^\circ-50^\circ-50^\circ=80^\circ.` },
      ],
    },
    {
      id: "pliso-2",
      statement: String.raw`Угол при вершине равнобедренного треугольника равен \(100^\circ\). Найдите угол при основании.`,
      hints: [
        String.raw`\((180-100)/2=40\).`,
        "Углы при основании равны.",
      ],
      answer: String.raw`\(40^\circ\)`,
      check: ["40", "40°"],
      solution: [
        { t: "formula", latex: String.raw`\frac{180^\circ-100^\circ}{2}=40^\circ.` },
      ],
    },
    {
      id: "pliso-3",
      statement: String.raw`В равнобедренном треугольнике боковая сторона равна 5, основание равно 8. Найдите площадь.`,
      hints: [
        String.raw`\(h=\sqrt{5^2-4^2}=3\).`,
        String.raw`\(S=\frac12\cdot8\cdot3=12\).`,
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`S=12.` },
      ],
    },
    {
      id: "pliso-4",
      statement: String.raw`В равнобедренном треугольнике боковая сторона равна 13, основание равно 10. Найдите площадь.`,
      hints: [
        String.raw`\(h=\sqrt{13^2-5^2}=12\).`,
        String.raw`\(S=\frac12\cdot10\cdot12=60\).`,
      ],
      answer: "60",
      check: ["60"],
      solution: [
        { t: "formula", latex: String.raw`S=60.` },
      ],
    },
    {
      id: "pliso-5",
      statement: "Найдите высоту равностороннего треугольника со стороной 4.",
      hints: [
        String.raw`\(h=\frac{a\sqrt3}{2}\).`,
        String.raw`\(h=2\sqrt3\).`,
      ],
      answer: String.raw`\(2\sqrt3\)`,
      check: ["2sqrt(3)", "2√3", "2*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`h=\frac{4\sqrt3}{2}=2\sqrt3.` },
      ],
    },
    {
      id: "pliso-6",
      statement: "Найдите площадь равностороннего треугольника со стороной 4.",
      hints: [
        String.raw`\(S=\frac{a^2\sqrt3}{4}\).`,
        String.raw`\(S=4\sqrt3\).`,
      ],
      answer: String.raw`\(4\sqrt3\)`,
      check: ["4sqrt(3)", "4√3", "4*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{16\sqrt3}{4}=4\sqrt3.` },
      ],
    },
    {
      id: "pliso-7",
      statement: "Найдите радиус описанной окружности равностороннего треугольника со стороной 6.",
      hints: [
        String.raw`\(R=\frac{a}{\sqrt3}\).`,
        String.raw`\(R=2\sqrt3\).`,
      ],
      answer: String.raw`\(2\sqrt3\)`,
      check: ["2sqrt(3)", "2√3", "2*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`R=\frac6{\sqrt3}=2\sqrt3.` },
      ],
    },
    {
      id: "pliso-8",
      statement: "Найдите радиус вписанной окружности равностороннего треугольника со стороной 6.",
      hints: [
        String.raw`\(r=\frac{a}{2\sqrt3}\).`,
        String.raw`\(r=\sqrt3\).`,
      ],
      answer: String.raw`\(\sqrt3\)`,
      check: ["sqrt(3)", "√3"],
      solution: [
        { t: "formula", latex: String.raw`r=\frac6{2\sqrt3}=\sqrt3.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают равнобедренным треугольник с двумя равными углами, но не сторонами (это признак, но нужно правильно применять).",
    "Путают основание и боковую сторону.",
    "Забывают, что в равностороннем треугольнике все углы 60°.",
    "Считают высоту равностороннего треугольника равной стороне.",
    "Ошибаются в коэффициентах формул радиуса: R = a/√3, r = a/(2√3).",
    "Не проверяют, что равные стороны действительно прилежат к вершине, из которой проводят высоту.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Фигура", "Формула"],
    rows: [
      ["Равнобедренный", String.raw`Углы при основании равны`],
      ["Равнобедренный", String.raw`Высота делит основание пополам`],
      ["Высота", String.raw`\(h=\sqrt{a^2-b^2/4}\)`],
      ["Площадь", String.raw`\(S=\frac b2\sqrt{a^2-b^2/4}\)`],
      ["Равносторонний", String.raw`Все углы \(60^\circ\)`],
      ["Высота", String.raw`\(h=\frac{a\sqrt3}{2}\)`],
      ["Площадь", String.raw`\(S=\frac{a^2\sqrt3}{4}\)`],
      ["Радиусы", String.raw`\(R=\frac a{\sqrt3}\), \(r=\frac a{2\sqrt3}\)`],
    ],
  },

  cards: [
    {
      id: "pliso-card-1",
      front: "Какие углы равны в равнобедренном треугольнике?",
      back: "Углы при основании.",
    },
    {
      id: "pliso-card-2",
      front: "Чему равна площадь равностороннего треугольника со стороной a?",
      back: "a²√3/4.",
    },
    {
      id: "pliso-card-3",
      front: "Чему равна высота равностороннего треугольника?",
      back: "a√3/2.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-right-triangle", "math-plan-triangle-area"],
};
