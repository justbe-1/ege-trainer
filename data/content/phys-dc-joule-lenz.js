/* ============================================================
   Тема «Закон Джоуля–Ленца».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-joule-lenz",

  theory: [
    { t: "h", text: "Закон Джоуля–Ленца" },
    {
      t: "definition",
      term: "Закон Джоуля–Ленца",
      text: "Количество теплоты, выделяющееся в проводнике при прохождении тока, пропорционально квадрату силы тока, сопротивлению и времени.",
    },
    {
      t: "law",
      title: "Закон Джоуля–Ленца",
      statement: "Количество теплоты, выделяемое проводником с током, равно произведению квадрата силы тока, сопротивления и времени.",
      formula: String.raw`Q=I^2Rt`,
      conditions: "Постоянный ток, неподвижный проводник.",
      meaning: "Тепловое действие тока.",
    },
    {
      t: "formula",
      latex: String.raw`Q=I^2Rt`,
      caption: "Закон Джоуля–Ленца",
      variables: String.raw`\(I\) — сила тока, \(R\) — сопротивление, \(t\) — время.`,
      conditions: "Проводник с током.",
      example: String.raw`\(I=2\), \(R=5\), \(t=10\): \(Q=200\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=UIt`,
      caption: "Через напряжение",
      variables: String.raw`\(U\) — напряжение.`,
      conditions: "Участок цепи.",
      example: String.raw`\(U=10\), \(I=2\), \(t=5\): \(Q=100\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=\frac{U^2t}{R}`,
      caption: "Через сопротивление",
      variables: String.raw`\(U\) — напряжение.`,
      conditions: "Участок цепи.",
      example: String.raw`\(U=12\), \(R=4\), \(t=10\): \(Q=360\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=Pt`,
      caption: "Через мощность",
      variables: String.raw`\(P\) — мощность.`,
      conditions: "Постоянная мощность.",
      example: String.raw`\(P=100\), \(t=60\): \(Q=6000\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`P=UI`,
      caption: "Мощность",
      variables: String.raw`\(U\) — напряжение.`,
      conditions: "Участок цепи.",
      example: String.raw`\(P=UI\).`,
    },
    {
      t: "formula",
      latex: String.raw`P=I^2R`,
      caption: "Мощность через ток",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Участок цепи.",
      example: String.raw`\(P=I^2R\).`,
    },
    {
      t: "formula",
      latex: String.raw`P=\frac{U^2}{R}`,
      caption: "Мощность через напряжение",
      variables: String.raw`\(U\) — напряжение.`,
      conditions: "Участок цепи.",
      example: String.raw`\(P=U^2/R\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q=A`,
      caption: "Теплота и работа",
      variables: String.raw`\(A\) — работа тока.`,
      conditions: "Чисто резистивный проводник.",
      example: String.raw`Вся работа переходит в теплоту.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{J}=1\ \mathrm{W\cdot s}`,
      caption: "Единица теплоты",
      variables: String.raw`Джоуль — единица энергии.`,
      conditions: "СИ.",
      example: String.raw`\(1\) Вт за \(1\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=I^2Rt`,
      caption: "Основная формула",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Постоянный ток.",
      example: String.raw`Квадратичная зависимость от тока.`,
    },
    {
      t: "law",
      title: "Тепловое действие тока",
      statement: "При прохождении тока проводник нагревается, потому что энергия электрического поля переходит во внутреннюю энергию проводника.",
      formula: String.raw`Q=I^2Rt`,
      conditions: "Проводник с током.",
      meaning: "На этом основано действие нагревательных приборов.",
    },
    {
      t: "derivation",
      title: "Закон Джоуля–Ленца",
      open: true,
      blocks: [
        { t: "p", text: "При токе I за время t через сечение проходит заряд q = It." },
        { t: "p", text: "Работа тока: A = qU = UIt." },
        { t: "formula", latex: String.raw`Q=UIt=I^2Rt.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон Джоуля–Ленца",
      statement: String.raw`\(Q=I^2Rt=UIt=U^2t/R\).`,
      conditions: "Постоянный ток.",
      proof: [
        { t: "p", text: "Работа тока равна UIt." },
        { t: "p", text: "По закону Ома U = IR." },
        { t: "p", text: "Подстановка даёт Q = I²Rt." },
      ],
    },
    {
      t: "svg",
      title: "Нагревательный элемент",
      caption: "При прохождении тока проводник нагревается.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Нагревательный элемент">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="110" width="320" height="60"/>
    <line x1="160" y1="110" x2="160" y2="90"/>
    <line x1="200" y1="110" x2="200" y2="90"/>
    <line x1="240" y1="110" x2="240" y2="90"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="260" y="80">Q = I²Rt</text>
    <text x="250" y="220">нагреватель</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Закон Джоуля–Ленца описывает тепловое действие тока. Количество теплоты растёт с квадратом силы тока, сопротивлением и временем.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Ток нагревает проводник. Чем больше ток и сопротивление, тем сильнее нагрев.",
    blocks: [
      {
        t: "p",
        text: "Q = I²Rt.",
      },
      {
        t: "p",
        text: "На этом работают обогреватели и предохранители.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сила тока \(2\) А, сопротивление \(5\) Ом, время \(10\) с. Найдите теплоту.`,
      steps: [
        {
          text: String.raw`\(Q=I^2Rt\).`,
          why: "Закон Джоуля–Ленца.",
        },
        {
          text: String.raw`\(Q=4\cdot5\cdot10=200\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "200 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Напряжение \(10\) В, сила тока \(2\) А, время \(5\) с. Найдите теплоту.`,
      steps: [
        {
          text: String.raw`\(Q=UIt\).`,
          why: "Формула теплоты.",
        },
        {
          text: String.raw`\(Q=10\cdot2\cdot5=100\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "100 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Напряжение \(12\) В, сопротивление \(4\) Ом, время \(10\) с. Найдите теплоту.`,
      steps: [
        {
          text: String.raw`\(Q=U^2t/R\).`,
          why: "Формула теплоты.",
        },
        {
          text: String.raw`\(Q=360\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "360 Дж",
    },
  ],

  problems: [
    {
      id: "phjl-1",
      statement: String.raw`Сила тока \(2\) А, сопротивление \(5\) Ом, время \(10\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=I^2Rt\).`,
        "Ответ 200 Дж.",
      ],
      answer: "200 Дж",
      check: ["200", "200Дж", "200 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=200.` },
      ],
    },
    {
      id: "phjl-2",
      statement: String.raw`Напряжение \(10\) В, сила тока \(2\) А, время \(5\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=UIt\).`,
        "Ответ 100 Дж.",
      ],
      answer: "100 Дж",
      check: ["100", "100Дж", "100 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=100.` },
      ],
    },
    {
      id: "phjl-3",
      statement: String.raw`Напряжение \(12\) В, сопротивление \(4\) Ом, время \(10\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=U^2t/R\).`,
        "Ответ 360 Дж.",
      ],
      answer: "360 Дж",
      check: ["360", "360Дж", "360 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=360.` },
      ],
    },
    {
      id: "phjl-4",
      statement: String.raw`Сила тока \(3\) А, сопротивление \(2\) Ом, время \(5\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=9\cdot2\cdot5\).`,
        "Ответ 90 Дж.",
      ],
      answer: "90 Дж",
      check: ["90", "90Дж", "90 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=90.` },
      ],
    },
    {
      id: "phjl-5",
      statement: String.raw`Напряжение \(20\) В, сила тока \(2\) А, время \(10\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=20\cdot2\cdot10\).`,
        "Ответ 400 Дж.",
      ],
      answer: "400 Дж",
      check: ["400", "400Дж", "400 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=400.` },
      ],
    },
    {
      id: "phjl-6",
      statement: String.raw`Напряжение \(10\) В, сопротивление \(5\) Ом, время \(10\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=10^2\cdot10/5\).`,
        "Ответ 200 Дж.",
      ],
      answer: "200 Дж",
      check: ["200", "200Дж", "200 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=200.` },
      ],
    },
    {
      id: "phjl-7",
      statement: String.raw`Мощность \(100\) Вт, время \(60\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=Pt\).`,
        "Ответ 6000 Дж.",
      ],
      answer: "6000 Дж",
      check: ["6000", "6000Дж", "6000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=6000.` },
      ],
    },
    {
      id: "phjl-8",
      statement: String.raw`Сила тока \(2\) А, сопротивление \(10\) Ом, время \(5\) с. Найдите теплоту.`,
      hints: [
        String.raw`\(Q=4\cdot10\cdot5\).`,
        "Ответ 200 Дж.",
      ],
      answer: "200 Дж",
      check: ["200", "200Дж", "200 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=200.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают возвести ток в квадрат.",
    "Путают работу тока и теплоту.",
    "Не учитывают время.",
    "Неверно применяют формулу Q = U²t/R.",
    "Считают, что теплота пропорциональна току, а не его квадрату.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Джоуля–Ленца", String.raw`\(Q=I^2Rt\)`],
      ["Через напряжение", String.raw`\(Q=UIt\)`],
      ["Через сопротивление", String.raw`\(Q=U^2t/R\)`],
      ["Через мощность", String.raw`\(Q=Pt\)`],
      ["Мощность", String.raw`\(P=UI\)`],
      ["Мощность через ток", String.raw`\(P=I^2R\)`],
      ["Мощность через напряжение", String.raw`\(P=U^2/R\)`],
      ["Теплота и работа", String.raw`\(Q=A\)`],
    ],
  },

  cards: [
    {
      id: "phjl-card-1",
      front: "Закон Джоуля–Ленца?",
      back: "Q = I²Rt.",
    },
    {
      id: "phjl-card-2",
      front: "Теплота через напряжение?",
      back: "Q = UIt.",
    },
    {
      id: "phjl-card-3",
      front: "Теплота через мощность?",
      back: "Q = Pt.",
    },
  ],

  related: ["phys-dc-power", "phys-thermo-heat", "phys-dc-ohm"],
};
