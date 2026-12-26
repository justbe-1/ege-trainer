/* ============================================================
   Тема «Углы в окружности».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-inscribed-angles",

  theory: [
    { t: "h", text: "Центральные и вписанные углы" },
    {
      t: "definition",
      term: "Центральный угол",
      text: "Угол с вершиной в центре окружности.",
    },
    {
      t: "definition",
      term: "Вписанный угол",
      text: "Угол, вершина которого лежит на окружности, а стороны пересекают окружность.",
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\frac12\beta`,
      caption: "Вписанный и центральный угол",
      variables: String.raw`\(\alpha\) — вписанный угол, \(\beta\) — центральный угол на ту же дугу.`,
      conditions: "Оба угла опираются на одну дугу.",
      example: String.raw`\(\beta=120^\circ\Rightarrow\alpha=60^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=2\alpha`,
      caption: "Центральный через вписанный",
      variables: String.raw`\(\beta\) — центральный, \(\alpha\) — вписанный.`,
      conditions: "Одна и та же дуга.",
      example: String.raw`\(\alpha=40^\circ\Rightarrow\beta=80^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha=90^\circ`,
      caption: "Угол, опирающийся на диаметр",
      variables: String.raw`\(\alpha\) — вписанный угол.`,
      conditions: "Стороны угла проходят через концы диаметра.",
      example: String.raw`Угол в полуокружности прямой.`,
    },
    {
      t: "theorem",
      title: "Теорема о вписанном угле",
      statement: String.raw`Вписанный угол равен половине центрального угла, опирающегося на ту же дугу.`,
      conditions: "Вершина угла лежит на окружности.",
      proof: [
        { t: "p", text: "Проведём диаметр через вершину вписанного угла." },
        { t: "p", text: "Получаются два равнобедренных треугольника; их внешние углы равны сумме равных углов при основании." },
        { t: "p", text: "Отсюда вписанный угол равен половине дуги." },
      ],
    },
    { t: "h", text: "Углы между хордами и секущими" },
    {
      t: "formula",
      latex: String.raw`\alpha=\frac12\left(\overset{\frown}{AB}+\overset{\frown}{CD}\right)`,
      caption: "Угол между пересекающимися хордами",
      variables: String.raw`\(\alpha\) — угол между хордами.`,
      conditions: "Хорды пересекаются внутри окружности.",
      example: String.raw`Дуги \(80^\circ\) и \(60^\circ\): \(\alpha=70^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\frac12\left(\overset{\frown}{AB}-\overset{\frown}{CD}\right)`,
      caption: "Угол между двумя секущими",
      variables: String.raw`\(\alpha\) — угол при внешней точке.`,
      conditions: "Секущие выходят из одной точки вне окружности.",
      example: String.raw`Дуги \(100^\circ\) и \(40^\circ\): \(\alpha=30^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\frac12\overset{\frown}{AB}`,
      caption: "Угол между касательной и хордой",
      variables: String.raw`\(\alpha\) — угол между касательной и хордой.`,
      conditions: "Касательная и хорда имеют общий конец.",
      example: String.raw`Дуга \(120^\circ\): \(\alpha=60^\circ\).`,
    },
    { t: "h", text: "Степень точки и теорема о касательной и секущей" },
    {
      t: "formula",
      latex: String.raw`PT^2=PA\cdot PB`,
      caption: "Касательная и секущая",
      variables: String.raw`\(PT\) — касательная, \(PAB\) — секущая.`,
      conditions: "Точка P вне окружности.",
      example: String.raw`\(PT=6\), \(PA=4\): \(PB=9\).`,
    },
    {
      t: "formula",
      latex: String.raw`PA\cdot PB=PC\cdot PD`,
      caption: "Две секущие",
      variables: String.raw`\(PAB\) и \(PCD\) — секущие.`,
      conditions: "Точка P вне окружности.",
      example: String.raw`\(PA=3\), \(PB=12\), \(PC=4\): \(PD=9\).`,
    },
    {
      t: "formula",
      latex: String.raw`PA\cdot PB=PC\cdot PD`,
      caption: "Пересекающиеся хорды",
      variables: String.raw`\(P\) — точка пересечения хорд.`,
      conditions: "Точка P внутри окружности.",
      example: String.raw`\(PA=2\), \(PB=6\), \(PC=3\): \(PD=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Pi=d^2-R^2`,
      caption: "Степень точки",
      variables: String.raw`\(d\) — расстояние от точки до центра, \(R\) — радиус.`,
      conditions: "Для точки вне окружности степень положительна.",
      example: String.raw`\(R=5\), \(d=7\): \(\Pi=24\).`,
    },
    {
      t: "theorem",
      title: "Теорема о касательной и секущей",
      statement: String.raw`Если из точки P проведены касательная PT и секущая PAB, то \(PT^2=PA\cdot PB\).`,
      conditions: "P — внешняя точка.",
      proof: [
        { t: "p", text: "Треугольники PAT и PTB подобны по углу P и углу между касательной и хордой." },
        { t: "p", text: String.raw`Из подобия \(PT/PA=PB/PT\), откуда \(PT^2=PA\cdot PB\).` },
      ],
    },
    {
      t: "svg",
      title: "Вписанный и центральный углы",
      caption: "Оба угла опираются на дугу AB; вписанный угол равен половине центрального.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Вписанный и центральный углы">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="150" r="110"/>
    <polygon points="170,150 280,40 390,150"/>
  </g>
  <circle cx="280" cy="150" r="4" fill="currentColor"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="175">O</text>
    <text x="155" y="146">A</text>
    <text x="270" y="32">B</text>
    <text x="398" y="146">C</text>
    <text x="185" y="120">45°</text>
    <text x="275" y="118">90°</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Углы в окружности, степень точки и теорема о касательной и секущей используются в задачах на окружности и подобие треугольников. Важно различать внутренние и внешние точки.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Вписанный угол равен половине дуги, на которую он опирается; угол на диаметре — прямой.",
    blocks: [
      {
        t: "p",
        text: "Если дуга 100°, вписанный угол 50°, а центральный 100°.",
      },
      {
        t: "p",
        text: "Из внешней точки произведения отрезков секущих равны; для касательной квадрат отрезка равен произведению секущей.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вписанный угол опирается на дугу \(120^\circ\). Найдите этот угол.`,
      steps: [
        {
          text: String.raw`\(\alpha=\frac12\overset{\frown}{AB}\).`,
          why: "Свойство вписанного угла.",
        },
        {
          text: String.raw`\(\alpha=60^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(60^\circ\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Из точки вне окружности проведены две секущие, дуги равны \(100^\circ\) и \(40^\circ\). Найдите угол между секущими.`,
      steps: [
        {
          text: String.raw`\(\alpha=\frac12(100^\circ-40^\circ)\).`,
          why: "Формула угла между секущими.",
        },
        {
          text: String.raw`\(\alpha=30^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(30^\circ\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Из точки P к окружности проведены касательная \(PT=6\) и секущая \(PAB\), где \(PA=4\). Найдите \(PB\).`,
      steps: [
        {
          text: String.raw`\(PT^2=PA\cdot PB\).`,
          why: "Теорема о касательной и секущей.",
        },
        {
          text: String.raw`\(36=4\cdot PB\Rightarrow PB=9\).`,
          why: "Вычисление.",
        },
      ],
      answer: "9",
    },
  ],

  problems: [
    {
      id: "ang-1",
      statement: String.raw`Вписанный угол опирается на дугу \(140^\circ\). Найдите этот угол.`,
      hints: [
        "Вписанный угол в два раза меньше дуги.",
        String.raw`\(140/2=70\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha=70^\circ.` },
      ],
    },
    {
      id: "ang-2",
      statement: String.raw`Центральный угол равен \(110^\circ\). Найдите вписанный угол на ту же дугу.`,
      hints: [
        String.raw`\(\alpha=\beta/2\).`,
        String.raw`\(110/2=55\).`,
      ],
      answer: String.raw`\(55^\circ\)`,
      check: ["55", "55°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha=55^\circ.` },
      ],
    },
    {
      id: "ang-3",
      statement: String.raw`Из точки P проведены касательная \(PT=4\) и секущая \(PAB\), где \(PA=2\). Найдите \(PB\).`,
      hints: [
        String.raw`\(PT^2=PA\cdot PB\).`,
        String.raw`\(16=2\cdot PB\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`PB=8.` },
      ],
    },
    {
      id: "ang-4",
      statement: String.raw`Из точки P проведены две секущие: \(PA=3\), \(PB=12\), \(PC=4\). Найдите \(PD\).`,
      hints: [
        String.raw`\(PA\cdot PB=PC\cdot PD\).`,
        String.raw`\(3\cdot12=4\cdot PD\).`,
      ],
      answer: "9",
      check: ["9"],
      solution: [
        { t: "formula", latex: String.raw`PD=9.` },
      ],
    },
    {
      id: "ang-5",
      statement: String.raw`Хорды окружности пересекаются в точке P. \(PA=2\), \(PB=6\), \(PC=3\). Найдите \(PD\).`,
      hints: [
        String.raw`\(PA\cdot PB=PC\cdot PD\).`,
        String.raw`\(2\cdot6=3\cdot PD\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`PD=4.` },
      ],
    },
    {
      id: "ang-6",
      statement: String.raw`Из точки вне окружности проведены две секущие; дуги равны \(120^\circ\) и \(40^\circ\). Найдите угол между секущими.`,
      hints: [
        String.raw`\(\alpha=\frac12(120^\circ-40^\circ)\).`,
        String.raw`\(\alpha=40^\circ\).`,
      ],
      answer: String.raw`\(40^\circ\)`,
      check: ["40", "40°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha=40^\circ.` },
      ],
    },
    {
      id: "ang-7",
      statement: String.raw`Две хорды пересекаются внутри окружности; дуги между их концами равны \(80^\circ\) и \(60^\circ\). Найдите угол между хордами.`,
      hints: [
        String.raw`\(\alpha=\frac12(80^\circ+60^\circ)\).`,
        String.raw`\(\alpha=70^\circ\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha=70^\circ.` },
      ],
    },
    {
      id: "ang-8",
      statement: String.raw`Вписанный угол равен \(35^\circ\). Найдите центральный угол на ту же дугу.`,
      hints: [
        String.raw`\(\beta=2\alpha\).`,
        String.raw`\(\beta=70^\circ\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "formula", latex: String.raw`\beta=70^\circ.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают вписанный угол равным дуге, а не её половине.",
    "Путают центральный и вписанный углы.",
    "Применяют формулу для угла между секущими без вычитания дуг.",
    "Путают внутреннюю и внешнюю точку в теореме о произведении отрезков.",
    String.raw`Забывают, что \(PT^2=PA\cdot PB\), а не \(PT=PA\cdot PB\).`,
    "Не проверяют, что угол опирается на диаметр, когда делают вывод о 90°.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Вписанный", String.raw`\(\alpha=\frac12\beta\)`],
      ["Центральный", String.raw`\(\beta=2\alpha\)`],
      ["На диаметр", String.raw`\(\alpha=90^\circ\)`],
      ["Между хордами", String.raw`\(\alpha=\frac12(\overset{\frown}{AB}+\overset{\frown}{CD})\)`],
      ["Между секущими", String.raw`\(\alpha=\frac12(\overset{\frown}{AB}-\overset{\frown}{CD})\)`],
      ["Касательная и хорда", String.raw`\(\alpha=\frac12\overset{\frown}{AB}\)`],
      ["Касательная и секущая", String.raw`\(PT^2=PA\cdot PB\)`],
      ["Две секущие", String.raw`\(PA\cdot PB=PC\cdot PD\)`],
      ["Хорды", String.raw`\(PA\cdot PB=PC\cdot PD\)`],
    ],
  },

  cards: [
    {
      id: "ang-card-1",
      front: "Чему равен вписанный угол?",
      back: "Половине центрального угла на ту же дугу.",
    },
    {
      id: "ang-card-2",
      front: "Чему равен вписанный угол, опирающийся на диаметр?",
      back: "90°.",
    },
    {
      id: "ang-card-3",
      front: "Теорема о касательной и секущей?",
      back: "PT² = PA·PB.",
    },
  ],

  related: ["math-plan-circles", "math-plan-inscribed-quadrilaterals", "math-plan-triangles"],
};
