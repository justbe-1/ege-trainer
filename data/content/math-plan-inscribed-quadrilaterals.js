/* ============================================================
   Тема «Вписанные и описанные четырёхугольники».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-inscribed-quadrilaterals",

  theory: [
    { t: "h", text: "Вписанный четырёхугольник" },
    {
      t: "definition",
      term: "Вписанный четырёхугольник",
      text: "Четырёхугольник, все вершины которого лежат на одной окружности.",
    },
    {
      t: "formula",
      latex: String.raw`\angle A+\angle C=180^\circ`,
      caption: "Сумма противоположных углов",
      variables: String.raw`\(A,C\) — противоположные углы.`,
      conditions: "Четырёхугольник вписан в окружность.",
      example: String.raw`\(A=70^\circ\Rightarrow C=110^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\angle A+\angle C=180^\circ`,
      caption: "Признак вписанного четырёхугольника",
      variables: String.raw`\(A,C\) — противоположные углы.`,
      conditions: "Обратное утверждение для выпуклого четырёхугольника.",
      example: String.raw`Если \(A+C=180^\circ\), вершины лежат на одной окружности.`,
    },
    {
      t: "formula",
      latex: String.raw`\angle ABD=\angle ACD`,
      caption: "Углы на одну дугу",
      variables: String.raw`\(B,D\) — вершины.`,
      conditions: "ABCD вписан в окружность.",
      example: String.raw`Углы, опирающиеся на дугу AD, равны.`,
    },
    {
      t: "theorem",
      title: "Свойство вписанного четырёхугольника",
      statement: String.raw`В вписанном четырёхугольнике сумма противоположных углов равна \(180^\circ\).`,
      conditions: "Все вершины лежат на окружности.",
      proof: [
        { t: "p", text: "Угол A опирается на дугу BCD, угол C — на дугу BAD." },
        { t: "p", text: "Сумма дуг равна 360°, поэтому сумма вписанных углов равна 180°." },
      ],
    },
    { t: "h", text: "Описанный четырёхугольник" },
    {
      t: "definition",
      term: "Описанный четырёхугольник",
      text: "Четырёхугольник, все стороны которого касаются одной окружности.",
    },
    {
      t: "formula",
      latex: String.raw`AB+CD=BC+AD`,
      caption: "Суммы противоположных сторон",
      variables: String.raw`\(AB,BC,CD,AD\) — стороны.`,
      conditions: "В четырёхугольник вписана окружность.",
      example: String.raw`\(AB=3\), \(BC=4\), \(CD=5\Rightarrow AD=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`AB+CD=BC+AD`,
      caption: "Признак описанного четырёхугольника",
      variables: String.raw`\(AB,BC,CD,AD\) — стороны.`,
      conditions: "Обратное утверждение для выпуклого четырёхугольника.",
      example: String.raw`Равенство сумм — условие вписанной окружности.`,
    },
    {
      t: "theorem",
      title: "Свойство описанного четырёхугольника",
      statement: String.raw`Если в четырёхугольник вписана окружность, то \(AB+CD=BC+AD\).`,
      conditions: "Все стороны касаются окружности.",
      proof: [
        { t: "p", text: "Отрезки касательных из каждой вершины равны." },
        { t: "p", text: "Складывая равенства для четырёх вершин, получаем равенство сумм противоположных сторон." },
      ],
    },
    { t: "h", text: "Теорема Птолемея" },
    {
      t: "formula",
      latex: String.raw`AC\cdot BD=AB\cdot CD+BC\cdot AD`,
      caption: "Теорема Птолемея",
      variables: String.raw`\(AC,BD\) — диагонали.`,
      conditions: "ABCD — вписанный четырёхугольник.",
      example: String.raw`Стороны 3, 4, 5, 6: \(AC\cdot BD=39\).`,
    },
    {
      t: "formula",
      latex: String.raw`d_1d_2=ac+bd`,
      caption: "Теорема Птолемея в обозначениях сторон",
      variables: String.raw`\(a=AB\), \(b=BC\), \(c=CD\), \(d=DA\).`,
      conditions: "Четырёхугольник вписан в окружность.",
      example: String.raw`\(a=2\), \(b=3\), \(c=4\), \(d=5\): \(d_1d_2=23\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\sqrt{(p-a)(p-b)(p-c)(p-d)}`,
      caption: "Формула Брахмагупты",
      variables: String.raw`\(p\) — полупериметр.`,
      conditions: "Четырёхугольник вписан в окружность.",
      example: String.raw`Для квадрата со стороной 2: \(S=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=rs`,
      caption: "Площадь описанного четырёхугольника",
      variables: String.raw`\(r\) — радиус вписанной окружности, \(s\) — полупериметр.`,
      conditions: "В четырёхугольник вписана окружность.",
      example: String.raw`\(s=10\), \(r=3\): \(S=30\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12d_1d_2`,
      caption: "Площадь при перпендикулярных диагоналях",
      variables: String.raw`\(d_1,d_2\) — диагонали.`,
      conditions: "Диагонали взаимно перпендикулярны.",
      example: String.raw`Ромб с диагоналями 6 и 8: \(S=24\).`,
    },
    {
      t: "theorem",
      title: "Теорема Птолемея",
      statement: String.raw`Для вписанного четырёхугольника \(AC\cdot BD=AB\cdot CD+BC\cdot AD\).`,
      conditions: "ABCD вписан в окружность.",
      proof: [
        { t: "p", text: "На диагонали AC выбирают точку, для которой треугольники подобны треугольникам четырёхугольника." },
        { t: "p", text: "Из подобия получают два равенства, после сложения которых получается формула Птолемея." },
      ],
    },
    {
      t: "theorem",
      title: "Формула Брахмагупты",
      statement: String.raw`Площадь вписанного четырёхугольника равна \(\sqrt{(p-a)(p-b)(p-c)(p-d)}\).`,
      conditions: "Четырёхугольник вписан в окружность; p — полупериметр.",
      proof: [
        { t: "p", text: "Формула получается из выражения площади через стороны и углы с учётом равенства противоположных углов." },
        { t: "p", text: "При стягивании одной стороны в ноль получается формула Герона." },
      ],
    },
    {
      t: "svg",
      title: "Вписанный четырёхугольник",
      caption: "Вершины ABCD лежат на окружности: ∠A + ∠C = 180°, ∠B + ∠D = 180°.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Вписанный четырёхугольник">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="150" r="120"/>
    <polygon points="160,150 280,30 400,150 280,270"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="145" y="146">A</text>
    <text x="270" y="22">B</text>
    <text x="408" y="146">C</text>
    <text x="270" y="292">D</text>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="235" y="175">O</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Вписанные и описанные четырёхугольники встречаются в задачах на окружности и в стереометрии. Условия равенства сумм углов и сторон позволяют быстро проверять существование окружности.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Если четырёхугольник вписан в окружность, противоположные углы в сумме дают 180°. Если в него вписана окружность, суммы противоположных сторон равны.",
    blocks: [
      {
        t: "p",
        text: "Теорема Птолемея связывает диагонали вписанного четырёхугольника с его сторонами: произведение диагоналей равно сумме произведений противоположных сторон.",
      },
      {
        t: "p",
        text: "Формула Брахмагупты — аналог формулы Герона для вписанных четырёхугольников.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В вписанном четырёхугольнике \(ABCD\) угол \(A\) равен \(70^\circ\). Найдите угол \(C\).`,
      steps: [
        {
          text: String.raw`\(\angle A+\angle C=180^\circ\).`,
          why: "Свойство вписанного четырёхугольника.",
        },
        {
          text: String.raw`\(\angle C=110^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(110^\circ\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`В описанном четырёхугольнике \(AB=3\), \(BC=4\), \(CD=5\). Найдите \(AD\).`,
      steps: [
        {
          text: String.raw`\(AB+CD=BC+AD\).`,
          why: "Свойство описанного четырёхугольника.",
        },
        {
          text: String.raw`\(3+5=4+AD\Rightarrow AD=4\).`,
          why: "Вычисление.",
        },
      ],
      answer: "4",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`В вписанном четырёхугольнике \(ABCD\) угол \(A\) равен \(65^\circ\), угол \(B\) равен \(75^\circ\). Найдите угол \(C\).`,
      steps: [
        {
          text: String.raw`\(\angle C=180^\circ-\angle A\).`,
          why: "Противоположные углы.",
        },
        {
          text: String.raw`\(\angle C=115^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(115^\circ\)`,
    },
  ],

  problems: [
    {
      id: "insq-1",
      statement: String.raw`В вписанном четырёхугольнике \(ABCD\) угол \(A\) равен \(80^\circ\). Найдите угол \(C\).`,
      hints: [
        "Противоположные углы вписанного четырёхугольника в сумме 180°.",
        String.raw`\(180-80=100\).`,
      ],
      answer: String.raw`\(100^\circ\)`,
      check: ["100", "100°"],
      solution: [
        { t: "formula", latex: String.raw`\angle C=180^\circ-80^\circ=100^\circ.` },
      ],
    },
    {
      id: "insq-2",
      statement: String.raw`В вписанном четырёхугольнике \(ABCD\) угол \(B\) равен \(65^\circ\). Найдите угол \(D\).`,
      hints: [
        "Противоположные углы в сумме 180°.",
        String.raw`\(180-65=115\).`,
      ],
      answer: String.raw`\(115^\circ\)`,
      check: ["115", "115°"],
      solution: [
        { t: "formula", latex: String.raw`\angle D=115^\circ.` },
      ],
    },
    {
      id: "insq-3",
      statement: String.raw`В описанном четырёхугольнике \(AB=5\), \(BC=7\), \(CD=9\). Найдите \(AD\).`,
      hints: [
        String.raw`\(AB+CD=BC+AD\).`,
        String.raw`\(5+9=7+AD\).`,
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "formula", latex: String.raw`AD=7.` },
      ],
    },
    {
      id: "insq-4",
      statement: String.raw`В описанном четырёхугольнике \(AB=4\), \(BC=6\), \(CD=5\). Найдите \(AD\).`,
      hints: [
        String.raw`\(AB+CD=BC+AD\).`,
        String.raw`\(4+5=6+AD\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`AD=3.` },
      ],
    },
    {
      id: "insq-5",
      statement: String.raw`В вписанном четырёхугольнике \(AB=3\), \(BC=4\), \(CD=5\), \(AD=6\). Найдите произведение диагоналей \(AC\cdot BD\).`,
      hints: [
        String.raw`\(AC\cdot BD=AB\cdot CD+BC\cdot AD\).`,
        String.raw`\(3\cdot5+4\cdot6=39\).`,
      ],
      answer: "39",
      check: ["39"],
      solution: [
        { t: "formula", latex: String.raw`AC\cdot BD=39.` },
      ],
    },
    {
      id: "insq-6",
      statement: String.raw`В вписанном четырёхугольнике \(AB=2\), \(BC=3\), \(CD=4\), \(AD=5\). Найдите произведение диагоналей.`,
      hints: [
        "Теорема Птолемея.",
        String.raw`\(2\cdot4+3\cdot5=23\).`,
      ],
      answer: "23",
      check: ["23"],
      solution: [
        { t: "formula", latex: String.raw`AC\cdot BD=23.` },
      ],
    },
    {
      id: "insq-7",
      statement: "Периметр описанного четырёхугольника равен 20, площадь равна 30. Найдите радиус вписанной окружности.",
      hints: [
        String.raw`\(S=rs\), \(s\) — полупериметр.`,
        String.raw`\(r=30/10=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`r=3.` },
      ],
    },
    {
      id: "insq-8",
      statement: String.raw`В вписанном четырёхугольнике \(ABCD\) угол \(A\) равен \(65^\circ\), угол \(B\) равен \(75^\circ\). Найдите угол \(C\).`,
      hints: [
        String.raw`\(\angle C=180^\circ-\angle A\).`,
        String.raw`\(115^\circ\).`,
      ],
      answer: String.raw`\(115^\circ\)`,
      check: ["115", "115°"],
      solution: [
        { t: "formula", latex: String.raw`\angle C=115^\circ.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают условия: у вписанного в окружность четырёхугольника равны суммы углов, а у описанного — суммы сторон.`,
    "Считают, что вписанный четырёхугольник обязательно является прямоугольником.",
    "Не проверяют, что четырёхугольник выпуклый.",
    "Забывают, что теорема Птолемея применима только к вписанному четырёхугольнику.",
    "Ошибаются, используя формулу Брахмагупты для произвольного четырёхугольника.",
    "Считают, что из равенства сумм сторон следует равность всех сторон.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Ситуация", "Условие/формула"],
    rows: [
      ["Вписанный", String.raw`\(\angle A+\angle C=180^\circ\)`],
      ["Вписанный", String.raw`\(\angle B+\angle D=180^\circ\)`],
      ["Описанный", String.raw`\(AB+CD=BC+AD\)`],
      ["Птолемей", String.raw`\(AC\cdot BD=AB\cdot CD+BC\cdot AD\)`],
      ["Птолемей", String.raw`\(d_1d_2=ac+bd\)`],
      ["Брахмагупта", String.raw`\(S=\sqrt{(p-a)(p-b)(p-c)(p-d)}\)`],
      ["Описанный", String.raw`\(S=rs\)`],
      ["Перпендикулярные диагонали", String.raw`\(S=\frac12d_1d_2\)`],
    ],
  },

  cards: [
    {
      id: "insq-card-1",
      front: "Условие вписанного четырёхугольника?",
      back: "Сумма противоположных углов равна 180°.",
    },
    {
      id: "insq-card-2",
      front: "Условие описанного четырёхугольника?",
      back: "Суммы противоположных сторон равны.",
    },
    {
      id: "insq-card-3",
      front: "Запишите теорему Птолемея.",
      back: "AC·BD = AB·CD + BC·AD.",
    },
  ],

  related: ["math-plan-quadrilaterals", "math-plan-circles", "math-plan-triangle-area"],
};
