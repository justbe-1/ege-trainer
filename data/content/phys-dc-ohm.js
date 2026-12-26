/* ============================================================
   Тема «Закон Ома для участка цепи».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-ohm",

  theory: [
    { t: "h", text: "Закон Ома" },
    {
      t: "law",
      title: "Закон Ома для участка цепи",
      statement: "Сила тока на участке цепи прямо пропорциональна напряжению на этом участке и обратно пропорциональна его сопротивлению.",
      formula: String.raw`I=\frac UR`,
      conditions: "Постоянный ток, участок цепи.",
      meaning: "Ток растёт с напряжением и падает с сопротивлением.",
    },
    {
      t: "formula",
      latex: String.raw`I=\frac UR`,
      caption: "Закон Ома",
      variables: String.raw`\(I\) — сила тока, \(U\) — напряжение, \(R\) — сопротивление.`,
      conditions: "Участок цепи.",
      example: String.raw`\(U=10\), \(R=5\): \(I=2\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`U=IR`,
      caption: "Напряжение",
      variables: String.raw`\(I\) — сила тока, \(R\) — сопротивление.`,
      conditions: "Участок цепи.",
      example: String.raw`\(I=3\), \(R=4\): \(U=12\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac UI`,
      caption: "Сопротивление",
      variables: String.raw`\(U\) — напряжение, \(I\) — сила тока.`,
      conditions: "Участок цепи.",
      example: String.raw`\(U=20\), \(I=4\): \(R=5\) Ом.`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac{\Delta U}{\Delta I}`,
      caption: "Сопротивление по графику",
      variables: String.raw`\(\Delta U,\Delta I\) — изменения напряжения и тока.`,
      conditions: "Линейная вольт-амперная характеристика.",
      example: String.raw`Наклон графика I(U).`,
    },
    { t: "h", text: "Сопротивление проводника" },
    {
      t: "formula",
      latex: String.raw`R=\rho\frac lS`,
      caption: "Сопротивление проводника",
      variables: String.raw`\(\rho\) — удельное сопротивление, \(l\) — длина, \(S\) — сечение.`,
      conditions: "Однородный проводник.",
      example: String.raw`Чем длиннее провод, тем больше сопротивление.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac{RS}{l}`,
      caption: "Удельное сопротивление",
      variables: String.raw`\(R\) — сопротивление.`,
      conditions: "Однородный проводник.",
      example: String.raw`Удельное сопротивление материала.`,
    },
    {
      t: "formula",
      latex: String.raw`G=\frac1R`,
      caption: "Проводимость",
      variables: String.raw`\(G\) — проводимость.`,
      conditions: "Участок цепи.",
      example: String.raw`Проводимость обратна сопротивлению.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \Omega=1\ \mathrm{V/A}`,
      caption: "Единица сопротивления",
      variables: String.raw`Ом — единица сопротивления.`,
      conditions: "СИ.",
      example: String.raw`1 В на 1 А.`,
    },
    {
      t: "formula",
      latex: String.raw`U=\frac Aq`,
      caption: "Напряжение через работу",
      variables: String.raw`\(A\) — работа поля, \(q\) — заряд.`,
      conditions: "Участок цепи.",
      example: String.raw`Напряжение — работа на единицу заряда.`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac qt`,
      caption: "Сила тока",
      variables: String.raw`\(q\) — заряд, \(t\) — время.`,
      conditions: "Постоянный ток.",
      example: String.raw`Заряд за единицу времени.`,
    },
    {
      t: "law",
      title: "Сопротивление",
      statement: "Сопротивление проводника прямо пропорционально его длине и обратно пропорционально площади поперечного сечения.",
      formula: String.raw`R=\rho\frac lS`,
      conditions: "Однородный проводник.",
      meaning: "Сопротивление зависит от материала и размеров.",
    },
    {
      t: "derivation",
      title: "Закон Ома",
      open: true,
      blocks: [
        { t: "p", text: "Сопротивление определяется как R = U/I." },
        { t: "formula", latex: String.raw`I=\frac UR.` },
        { t: "p", text: "При постоянном сопротивлении ток пропорционален напряжению." },
      ],
    },
    {
      t: "theorem",
      title: "Закон Ома",
      statement: String.raw`\(I=U/R\).`,
      conditions: "Участок цепи.",
      proof: [
        { t: "p", text: "Ток прямо пропорционален напряжению." },
        { t: "p", text: "Ток обратно пропорционален сопротивлению." },
      ],
    },
    {
      t: "svg",
      title: "Вольт-амперная характеристика",
      caption: "Для линейного проводника ток прямо пропорционален напряжению.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Вольт-амперная характеристика">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="230" x2="500" y2="230"/>
    <line x1="80" y1="230" x2="80" y2="50"/>
    <line x1="100" y1="210" x2="460" y2="70"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="235">U</text>
    <text x="50" y="50">I</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Закон Ома связывает силу тока, напряжение и сопротивление участка цепи. Сопротивление проводника зависит от его длины, сечения и материала.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Больше напряжение — больше ток; больше сопротивление — меньше ток.",
    blocks: [
      {
        t: "p",
        text: "При 10 В на 5 Ом ток 10/5 = 2 А.",
      },
      {
        t: "p",
        text: "U = IR, R = U/I.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Напряжение \(10\) В, сопротивление \(5\) Ом. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=U/R\).`,
          why: "Закон Ома.",
        },
        {
          text: String.raw`\(I=10/5=2\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 А",
    },
    {
      title: "Средний пример",
      statement: String.raw`Сила тока \(3\) А, сопротивление \(4\) Ом. Найдите напряжение.`,
      steps: [
        {
          text: String.raw`\(U=IR\).`,
          why: "Закон Ома.",
        },
        {
          text: String.raw`\(U=3\cdot4=12\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "12 В",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Напряжение \(20\) В, сила тока \(4\) А. Найдите сопротивление.`,
      steps: [
        {
          text: String.raw`\(R=U/I\).`,
          why: "Закон Ома.",
        },
        {
          text: String.raw`\(R=20/4=5\) Ом.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 Ом",
    },
  ],

  problems: [
    {
      id: "phom-1",
      statement: String.raw`Напряжение \(10\) В, сопротивление \(5\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=U/R\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
    {
      id: "phom-2",
      statement: String.raw`Сила тока \(3\) А, сопротивление \(4\) Ом. Найдите напряжение.`,
      hints: [
        String.raw`\(U=IR\).`,
        "Ответ 12 В.",
      ],
      answer: "12 В",
      check: ["12", "12В", "12 В"],
      solution: [
        { t: "formula", latex: String.raw`U=12.` },
      ],
    },
    {
      id: "phom-3",
      statement: String.raw`Напряжение \(20\) В, сила тока \(4\) А. Найдите сопротивление.`,
      hints: [
        String.raw`\(R=U/I\).`,
        "Ответ 5 Ом.",
      ],
      answer: "5 Ом",
      check: ["5", "5Ом", "5 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=5.` },
      ],
    },
    {
      id: "phom-4",
      statement: String.raw`Напряжение \(6\) В, сопротивление \(3\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=6/3\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
    {
      id: "phom-5",
      statement: String.raw`Сила тока \(2\) А, напряжение \(10\) В. Найдите сопротивление.`,
      hints: [
        String.raw`\(R=10/2\).`,
        "Ответ 5 Ом.",
      ],
      answer: "5 Ом",
      check: ["5", "5Ом", "5 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=5.` },
      ],
    },
    {
      id: "phom-6",
      statement: String.raw`Напряжение \(15\) В, сопротивление \(3\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=15/3\).`,
        "Ответ 5 А.",
      ],
      answer: "5 А",
      check: ["5", "5А", "5 А"],
      solution: [
        { t: "formula", latex: String.raw`I=5.` },
      ],
    },
    {
      id: "phom-7",
      statement: String.raw`Сила тока \(2\) А, сопротивление \(10\) Ом. Найдите напряжение.`,
      hints: [
        String.raw`\(U=2\cdot10\).`,
        "Ответ 20 В.",
      ],
      answer: "20 В",
      check: ["20", "20В", "20 В"],
      solution: [
        { t: "formula", latex: String.raw`U=20.` },
      ],
    },
    {
      id: "phom-8",
      statement: String.raw`Напряжение \(12\) В, сопротивление \(3\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=12/3\).`,
        "Ответ 4 А.",
      ],
      answer: "4 А",
      check: ["4", "4А", "4 А"],
      solution: [
        { t: "formula", latex: String.raw`I=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают напряжение и силу тока.",
    "Неверно применяют формулу закона Ома.",
    "Забывают перевести единицы измерения.",
    "Считают, что сопротивление зависит от напряжения.",
    "Путают последовательное и параллельное соединение.",
    "Ошибаются в единицах сопротивления.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Ома", String.raw`\(I=U/R\)`],
      ["Напряжение", String.raw`\(U=IR\)`],
      ["Сопротивление", String.raw`\(R=U/I\)`],
      ["Сопротивление проводника", String.raw`\(R=\rho l/S\)`],
      ["Удельное сопротивление", String.raw`\(\rho=RS/l\)`],
      ["Проводимость", String.raw`\(G=1/R\)`],
      ["Единица", String.raw`\(1\ \Omega=1\ \mathrm{V/A}\)`],
      ["Напряжение", String.raw`\(U=A/q\)`],
    ],
  },

  cards: [
    {
      id: "phom-card-1",
      front: "Закон Ома?",
      back: "I = U/R.",
    },
    {
      id: "phom-card-2",
      front: "Напряжение через I и R?",
      back: "U = IR.",
    },
    {
      id: "phom-card-3",
      front: "Сопротивление проводника?",
      back: "R = ρl/S.",
    },
  ],

  related: ["phys-dc-connections", "phys-dc-power", "phys-el-field"],
};
