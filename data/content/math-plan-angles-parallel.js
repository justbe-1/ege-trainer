/* ============================================================
   Тема «Углы. Параллельные прямые».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-angles-parallel",

  theory: [
    { t: "h", text: "Углы" },
    { t: "definition", term: "Угол", text: "Фигура, образованная двумя лучами с общей вершиной." },
    { t: "p", text: "Углы бывают острыми (меньше 90°), прямыми (90°), тупыми (от 90° до 180°), развёрнутыми (180°)." },
    {
      t: "formula",
      latex: String.raw`0^\circ<\alpha<90^\circ`,
      caption: "Острый угол",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Градусная мера меньше 90°.",
      example: String.raw`\(30^\circ\), \(45^\circ\), \(60^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`90^\circ<\alpha<180^\circ`,
      caption: "Тупой угол",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Градусная мера между 90° и 180°.",
      example: String.raw`\(120^\circ\), \(135^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha+\beta=180^\circ`,
      caption: "Смежные углы",
      variables: String.raw`\(\alpha,\beta\) — смежные углы.`,
      conditions: "Их сумма равна развёрнутому углу.",
      example: String.raw`\(120^\circ\) и \(60^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\beta`,
      caption: "Вертикальные углы",
      variables: String.raw`\(\alpha,\beta\) — вертикальные углы.`,
      conditions: "Вертикальные углы равны.",
      example: String.raw`При пересечении прямых противоположные углы равны.`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha+\beta+\gamma+\delta=360^\circ`,
      caption: "Полный угол",
      variables: String.raw`\(\alpha,\beta,\gamma,\delta\) — углы вокруг точки.`,
      conditions: "Сумма углов вокруг одной точки.",
      example: String.raw`Четыре прямых угла дают \(360^\circ\).`,
    },
    { t: "h", text: "Параллельные прямые и секущая" },
    { t: "definition", term: "Параллельные прямые", text: "Прямые на плоскости, которые не пересекаются." },
    { t: "definition", term: "Секущая", text: "Прямая, пересекающая две другие прямые." },
    {
      t: "formula",
      latex: String.raw`a\parallel b\Rightarrow\alpha=\beta`,
      caption: "Соответственные углы",
      variables: String.raw`\(\alpha,\beta\) — соответственные углы.`,
      conditions: "При параллельных прямых и секущей.",
      example: String.raw`\(\alpha=70^\circ\Rightarrow\beta=70^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\parallel b\Rightarrow\alpha=\beta`,
      caption: "Накрест лежащие углы",
      variables: String.raw`\(\alpha,\beta\) — накрест лежащие.`,
      conditions: "При параллельных прямых.",
      example: String.raw`\(\alpha=65^\circ\Rightarrow\beta=65^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\parallel b\Rightarrow\alpha+\beta=180^\circ`,
      caption: "Односторонние углы",
      variables: String.raw`\(\alpha,\beta\) — внутренние односторонние.`,
      conditions: "При параллельных прямых.",
      example: String.raw`\(\alpha=110^\circ\Rightarrow\beta=70^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\beta\Rightarrow a\parallel b`,
      caption: "Признак параллельности по соответственным",
      variables: String.raw`\(\alpha,\beta\) — соответственные.`,
      conditions: "Если соответственные углы равны, прямые параллельны.",
      example: String.raw`Равные соответственные углы — признак параллельности.`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\beta\Rightarrow a\parallel b`,
      caption: "Признак по накрест лежащим",
      variables: String.raw`\(\alpha,\beta\) — накрест лежащие.`,
      conditions: "Если накрест лежащие равны, прямые параллельны.",
      example: String.raw`Равные накрест лежащие — признак параллельности.`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha+\beta=180^\circ\Rightarrow a\parallel b`,
      caption: "Признак по односторонним",
      variables: String.raw`\(\alpha,\beta\) — односторонние.`,
      conditions: "Если сумма односторонних равна 180°, прямые параллельны.",
      example: String.raw`Сумма 180° — признак параллельности.`,
    },
    {
      t: "theorem",
      title: "Смежные углы",
      statement: String.raw`Сумма смежных углов равна \(180^\circ\).`,
      conditions: "Углы имеют общую сторону, а другие стороны — противоположные лучи.",
      proof: [
        { t: "p", text: "Вместе смежные углы образуют развёрнутый угол." },
        { t: "p", text: "Развёрнутый угол равен 180°." },
      ],
    },
    {
      t: "theorem",
      title: "Вертикальные углы",
      statement: "Вертикальные углы равны.",
      conditions: "Углы образованы пересечением двух прямых.",
      proof: [
        { t: "p", text: "Каждый из двух вертикальных углов смежен с одним и тем же углом." },
        { t: "p", text: "Если α + γ = 180° и β + γ = 180°, то α = β." },
      ],
    },
    {
      t: "theorem",
      title: "Признаки параллельности прямых",
      statement: "Если соответственные углы равны, или накрест лежащие равны, или сумма односторонних равна 180°, то прямые параллельны.",
      conditions: "Две прямые и секущая.",
      proof: [
        { t: "p", text: "Равенство соответственных или накрест лежащих углов исключает пересечение прямых." },
        { t: "p", text: "Сумма односторонних 180° также соответствует параллельности." },
      ],
    },
    {
      t: "svg",
      title: "Параллельные прямые и секущая",
      caption: "При a ∥ b соответственные углы равны, накрест лежащие равны, односторонние в сумме дают 180°.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Параллельные прямые и секущая">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="50" y1="90" x2="520" y2="90"/>
    <line x1="50" y1="190" x2="520" y2="190"/>
    <line x1="150" y1="40" x2="400" y2="250"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="430" y="82">a</text>
    <text x="430" y="182">b</text>
    <text x="405" y="250">c</text>
    <text x="190" y="78">1</text>
    <text x="220" y="78">2</text>
    <text x="190" y="222">3</text>
    <text x="220" y="222">4</text>
    <text x="310" y="82">5</text>
    <text x="340" y="82">6</text>
    <text x="310" y="222">7</text>
    <text x="340" y="222">8</text>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="160" y="140">a ∥ b</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Признаки параллельности и свойства углов при параллельных прямых используются в геометрии при доказательствах и вычислении углов. Важно правильно определять вид пары углов: соответственные, накрест лежащие или односторонние.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Смежные углы в сумме дают 180°, вертикальные равны; при параллельных прямых и секущей есть три полезных равенства.",
    blocks: [
      {
        t: "p",
        text: "Если две параллельные прямые пересечены секущей, соответственные и накрест лежащие углы равны, а односторонние в сумме равны 180°.",
      },
      {
        t: "p",
        text: "Те же утверждения в обратную сторону — признаки параллельности.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Один из смежных углов равен \(120^\circ\). Найдите второй.`,
      steps: [
        {
          text: String.raw`\(\alpha+\beta=180^\circ\).`,
          why: "Свойство смежных углов.",
        },
        {
          text: String.raw`\(\beta=180^\circ-120^\circ=60^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(60^\circ\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`При пересечении двух прямых один из вертикальных углов равен \(75^\circ\). Найдите второй вертикальный.`,
      steps: [
        {
          text: "Вертикальные углы равны.",
          why: "Свойство вертикальных углов.",
        },
        {
          text: String.raw`Искомый угол равен \(75^\circ\).`,
          why: "Ответ.",
        },
      ],
      answer: String.raw`\(75^\circ\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Прямые \(a\) и \(b\) параллельны, секущая образует с прямой \(a\) угол \(65^\circ\). Найдите внутренний односторонний угол с прямой \(b\).`,
      steps: [
        {
          text: String.raw`Односторонние углы в сумме дают \(180^\circ\).`,
          why: "Свойство параллельных прямых.",
        },
        {
          text: String.raw`\(180^\circ-65^\circ=115^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(115^\circ\)`,
    },
  ],

  problems: [
    {
      id: "angpar-1",
      statement: String.raw`Один из смежных углов равен \(130^\circ\). Найдите второй.`,
      hints: [
        String.raw`Сумма смежных \(180^\circ\).`,
        String.raw`\(180-130=50\).`,
      ],
      answer: String.raw`\(50^\circ\)`,
      check: ["50", "50°"],
      solution: [
        { t: "formula", latex: String.raw`180^\circ-130^\circ=50^\circ.` },
      ],
    },
    {
      id: "angpar-2",
      statement: String.raw`При пересечении двух прямых один из вертикальных углов равен \(40^\circ\). Найдите второй вертикальный.`,
      hints: [
        "Вертикальные углы равны.",
        String.raw`\(40^\circ\).`,
      ],
      answer: String.raw`\(40^\circ\)`,
      check: ["40", "40°"],
      solution: [
        { t: "p", text: String.raw`Вертикальные углы равны, значит \(40^\circ\).` },
      ],
    },
    {
      id: "angpar-3",
      statement: String.raw`Прямые \(a\) и \(b\) параллельны. Соответственный угол равен \(70^\circ\). Найдите второй соответственный.`,
      hints: [
        "При параллельных прямых соответственные равны.",
        String.raw`\(70^\circ\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "p", text: String.raw`Соответственные углы равны: \(70^\circ\).` },
      ],
    },
    {
      id: "angpar-4",
      statement: String.raw`Прямые \(a\) и \(b\) параллельны. Накрест лежащий угол равен \(65^\circ\). Найдите второй накрест лежащий.`,
      hints: [
        "Накрест лежащие равны.",
        String.raw`\(65^\circ\).`,
      ],
      answer: String.raw`\(65^\circ\)`,
      check: ["65", "65°"],
      solution: [
        { t: "p", text: String.raw`Накрест лежащие углы равны: \(65^\circ\).` },
      ],
    },
    {
      id: "angpar-5",
      statement: String.raw`Прямые \(a\) и \(b\) параллельны. Один из внутренних односторонних углов равен \(110^\circ\). Найдите второй.`,
      hints: [
        "Сумма односторонних 180°.",
        String.raw`\(180-110=70\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "formula", latex: String.raw`180^\circ-110^\circ=70^\circ.` },
      ],
    },
    {
      id: "angpar-6",
      statement: String.raw`Как называется угол величиной \(95^\circ\)?`,
      hints: [
        "Сравните с 90° и 180°.",
        "Он больше прямого, но меньше развёрнутого.",
      ],
      answer: "Тупой",
      check: ["тупой", "тупой угол"],
      solution: [
        { t: "p", text: "Угол больше 90° и меньше 180°, значит тупой." },
      ],
    },
    {
      id: "angpar-7",
      statement: String.raw`Если \(a\parallel b\) и \(b\parallel c\), верно ли, что \(a\parallel c\)?`,
      hints: [
        "Параллельность транзитивна.",
        "Да, верно.",
      ],
      answer: "Да",
      check: ["да", "верно", "yes"],
      solution: [
        { t: "p", text: "Две прямые, параллельные третьей, параллельны между собой." },
      ],
    },
    {
      id: "angpar-8",
      statement: String.raw`Прямые \(a\) и \(b\) параллельны. Один из внутренних односторонних углов равен \(35^\circ\). Найдите второй.`,
      hints: [
        "Сумма односторонних 180°.",
        String.raw`\(180-35=145\).`,
      ],
      answer: String.raw`\(145^\circ\)`,
      check: ["145", "145°"],
      solution: [
        { t: "formula", latex: String.raw`180^\circ-35^\circ=145^\circ.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают смежные и вертикальные углы.",
    "Считают, что соответственные углы в сумме дают 180°, а не равны.",
    "Путают накрест лежащие и односторонние углы.",
    "Забывают, что равенство соответственных или накрест лежащих — признак параллельности.",
    "Ошибаются в арифметике при вычитании из 180°.",
    "Считают, что вертикальные углы могут быть разными.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Углы", "Свойство"],
    rows: [
      ["Смежные", String.raw`\(\alpha+\beta=180^\circ\)`],
      ["Вертикальные", String.raw`\(\alpha=\beta\)`],
      ["Соответственные", "Равны при параллельных"],
      ["Накрест лежащие", "Равны при параллельных"],
      ["Односторонние", String.raw`Сумма \(180^\circ\)`],
      ["Признак", "Равенство соответственных/накрест лежащих"],
      ["Признак", String.raw`Сумма односторонних \(180^\circ\)`],
      ["Вокруг точки", String.raw`\(360^\circ\)`],
    ],
  },

  cards: [
    {
      id: "angpar-card-1",
      front: "Чему равна сумма смежных углов?",
      back: "180°.",
    },
    {
      id: "angpar-card-2",
      front: "Какие углы равны при параллельных прямых и секущей?",
      back: "Соответственные и накрест лежащие; односторонние в сумме дают 180°.",
    },
    {
      id: "angpar-card-3",
      front: "Признак параллельности по односторонним углам?",
      back: "Сумма односторонних углов равна 180°.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-triangle-theorems", "math-plan-circles"],
};
