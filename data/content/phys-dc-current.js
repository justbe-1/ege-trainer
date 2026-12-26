/* ============================================================
   Тема «Сила тока. Напряжение».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-current",

  theory: [
    { t: "h", text: "Сила тока" },
    {
      t: "definition",
      term: "Сила тока",
      text: "Заряд, проходящий через поперечное сечение проводника за единицу времени.",
    },
    {
      t: "law",
      title: "Сила тока",
      statement: "Сила тока равна отношению заряда, прошедшего через проводник, ко времени его прохождения.",
      formula: String.raw`I=\frac qt`,
      conditions: "Постоянный ток.",
      meaning: "Ток измеряется в амперах.",
    },
    {
      t: "formula",
      latex: String.raw`I=\frac qt`,
      caption: "Сила тока",
      variables: String.raw`\(q\) — заряд, \(t\) — время.`,
      conditions: "Постоянный ток.",
      example: String.raw`\(q=10\), \(t=2\): \(I=5\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`q=It`,
      caption: "Заряд",
      variables: String.raw`\(I\) — сила тока, \(t\) — время.`,
      conditions: "Постоянный ток.",
      example: String.raw`\(I=2\), \(t=5\): \(q=10\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac qI`,
      caption: "Время",
      variables: String.raw`\(q\) — заряд, \(I\) — сила тока.`,
      conditions: "Постоянный ток.",
      example: String.raw`\(q=10\), \(I=2\): \(t=5\) с.`,
    },
    { t: "h", text: "Напряжение" },
    {
      t: "definition",
      term: "Напряжение",
      text: "Работа электрического поля по перемещению единичного положительного заряда.",
    },
    {
      t: "formula",
      latex: String.raw`U=\frac Aq`,
      caption: "Напряжение",
      variables: String.raw`\(A\) — работа поля, \(q\) — заряд.`,
      conditions: "Участок цепи.",
      example: String.raw`\(A=100\), \(q=20\): \(U=5\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`A=qU`,
      caption: "Работа тока",
      variables: String.raw`\(q\) — заряд, \(U\) — напряжение.`,
      conditions: "Участок цепи.",
      example: String.raw`\(q=20\), \(U=5\): \(A=100\) Дж.`,
    },
    { t: "h", text: "Закон Ома" },
    {
      t: "law",
      title: "Закон Ома",
      statement: "Сила тока на участке цепи прямо пропорциональна напряжению и обратно пропорциональна сопротивлению.",
      formula: String.raw`I=\frac UR`,
      conditions: "Постоянный ток.",
      meaning: "Ток растёт с напряжением и падает с сопротивлением.",
    },
    {
      t: "formula",
      latex: String.raw`I=\frac UR`,
      caption: "Закон Ома",
      variables: String.raw`\(U\) — напряжение, \(R\) — сопротивление.`,
      conditions: "Участок цепи.",
      example: String.raw`\(U=12\), \(R=4\): \(I=3\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`U=IR`,
      caption: "Напряжение",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Закон Ома.",
      example: String.raw`\(I=2\), \(R=5\): \(U=10\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac UI`,
      caption: "Сопротивление",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Закон Ома.",
      example: String.raw`\(U=12\), \(I=3\): \(R=4\) Ом.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{A}=1\ \mathrm{C/s}`,
      caption: "Единица силы тока",
      variables: String.raw`Ампер — единица силы тока.`,
      conditions: "СИ.",
      example: String.raw`1 Кл за 1 с.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{V}=1\ \mathrm{J/C}`,
      caption: "Единица напряжения",
      variables: String.raw`Вольт — единица напряжения.`,
      conditions: "СИ.",
      example: String.raw`1 Дж на 1 Кл.`,
    },
    {
      t: "law",
      title: "Направление тока",
      statement: "За направление тока принимают направление движения положительных зарядов.",
      formula: String.raw`I=\frac qt`,
      conditions: "Проводник.",
      meaning: "В металлах электроны движутся против направления тока.",
    },
    {
      t: "derivation",
      title: "Заряд через силу тока",
      open: true,
      blocks: [
        { t: "p", text: "Сила тока — заряд за единицу времени." },
        { t: "formula", latex: String.raw`I=\frac qt.` },
        { t: "p", text: "Умножая на время, получаем q = It." },
      ],
    },
    {
      t: "theorem",
      title: "Закон Ома",
      statement: String.raw`\(I=U/R\).`,
      conditions: "Участок цепи.",
      proof: [
        { t: "p", text: "Ток пропорционален напряжению." },
        { t: "p", text: "Ток обратно пропорционален сопротивлению." },
      ],
    },
    {
      t: "svg",
      title: "Электрическая цепь",
      caption: "Ток течёт от положительного полюса к отрицательному через нагрузку.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Электрическая цепь">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="80" width="360" height="120"/>
    <line x1="240" y1="80" x2="240" y2="40"/>
    <line x1="320" y1="80" x2="320" y2="40"/>
    <circle cx="280" cy="200" r="20"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="260" y="30">источник</text>
    <text x="265" y="255">лампа</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Сила тока равна заряду, прошедшему за единицу времени. Напряжение — работа поля на единицу заряда. Для участка цепи выполняется закон Ома I = U/R.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Сила тока — сколько заряда проходит за секунду. Напряжение — сколько энергии на единицу заряда.",
    blocks: [
      {
        t: "p",
        text: "Заряд 10 Кл за 2 с — ток 5 А.",
      },
      {
        t: "p",
        text: "Закон Ома: I = U/R.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Заряд \(10\) Кл проходит за \(2\) с. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=q/t\).`,
          why: "Определение силы тока.",
        },
        {
          text: String.raw`\(I=10/2=5\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 А",
    },
    {
      title: "Средний пример",
      statement: String.raw`Сила тока \(2\) А, время \(5\) с. Найдите заряд.`,
      steps: [
        {
          text: String.raw`\(q=It\).`,
          why: "Формула заряда.",
        },
        {
          text: String.raw`\(q=2\cdot5=10\) Кл.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 Кл",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Работа поля \(100\) Дж, заряд \(20\) Кл. Найдите напряжение.`,
      steps: [
        {
          text: String.raw`\(U=A/q\).`,
          why: "Определение напряжения.",
        },
        {
          text: String.raw`\(U=100/20=5\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 В",
    },
  ],

  problems: [
    {
      id: "phdcc-1",
      statement: String.raw`Заряд \(10\) Кл проходит за \(2\) с. Найдите силу тока.`,
      hints: [
        String.raw`\(I=q/t\).`,
        "Ответ 5 А.",
      ],
      answer: "5 А",
      check: ["5", "5А", "5 А"],
      solution: [
        { t: "formula", latex: String.raw`I=5.` },
      ],
    },
    {
      id: "phdcc-2",
      statement: String.raw`Сила тока \(2\) А, время \(5\) с. Найдите заряд.`,
      hints: [
        String.raw`\(q=It\).`,
        "Ответ 10 Кл.",
      ],
      answer: "10 Кл",
      check: ["10", "10Кл", "10 Кл"],
      solution: [
        { t: "formula", latex: String.raw`q=10.` },
      ],
    },
    {
      id: "phdcc-3",
      statement: String.raw`Работа поля \(100\) Дж, заряд \(20\) Кл. Найдите напряжение.`,
      hints: [
        String.raw`\(U=A/q\).`,
        "Ответ 5 В.",
      ],
      answer: "5 В",
      check: ["5", "5В", "5 В"],
      solution: [
        { t: "formula", latex: String.raw`U=5.` },
      ],
    },
    {
      id: "phdcc-4",
      statement: String.raw`Сила тока \(3\) А, время \(4\) с. Найдите заряд.`,
      hints: [
        String.raw`\(q=3\cdot4\).`,
        "Ответ 12 Кл.",
      ],
      answer: "12 Кл",
      check: ["12", "12Кл", "12 Кл"],
      solution: [
        { t: "formula", latex: String.raw`q=12.` },
      ],
    },
    {
      id: "phdcc-5",
      statement: String.raw`Заряд \(6\) Кл проходит за \(2\) с. Найдите силу тока.`,
      hints: [
        String.raw`\(I=6/2\).`,
        "Ответ 3 А.",
      ],
      answer: "3 А",
      check: ["3", "3А", "3 А"],
      solution: [
        { t: "formula", latex: String.raw`I=3.` },
      ],
    },
    {
      id: "phdcc-6",
      statement: String.raw`Напряжение \(12\) В, сопротивление \(4\) Ом. Найдите силу тока.`,
      hints: [
        String.raw`\(I=U/R\).`,
        "Ответ 3 А.",
      ],
      answer: "3 А",
      check: ["3", "3А", "3 А"],
      solution: [
        { t: "formula", latex: String.raw`I=3.` },
      ],
    },
    {
      id: "phdcc-7",
      statement: String.raw`Сила тока \(2\) А, сопротивление \(5\) Ом. Найдите напряжение.`,
      hints: [
        String.raw`\(U=IR\).`,
        "Ответ 10 В.",
      ],
      answer: "10 В",
      check: ["10", "10В", "10 В"],
      solution: [
        { t: "formula", latex: String.raw`U=10.` },
      ],
    },
    {
      id: "phdcc-8",
      statement: String.raw`Заряд \(8\) Кл проходит за \(4\) с. Найдите силу тока.`,
      hints: [
        String.raw`\(I=8/4\).`,
        "Ответ 2 А.",
      ],
      answer: "2 А",
      check: ["2", "2А", "2 А"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают силу тока и напряжение.",
    "Считают, что ток измеряется в вольтах.",
    "Забывают, что направление тока — движение положительных зарядов.",
    "Путают заряд и силу тока.",
    "Неверно применяют закон Ома.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сила тока", String.raw`\(I=q/t\)`],
      ["Заряд", String.raw`\(q=It\)`],
      ["Время", String.raw`\(t=q/I\)`],
      ["Напряжение", String.raw`\(U=A/q\)`],
      ["Работа тока", String.raw`\(A=qU\)`],
      ["Закон Ома", String.raw`\(I=U/R\)`],
      ["Напряжение", String.raw`\(U=IR\)`],
      ["Сопротивление", String.raw`\(R=U/I\)`],
    ],
  },

  cards: [
    {
      id: "phdcc-card-1",
      front: "Сила тока?",
      back: "I = q/t.",
    },
    {
      id: "phdcc-card-2",
      front: "Напряжение?",
      back: "U = A/q.",
    },
    {
      id: "phdcc-card-3",
      front: "Закон Ома?",
      back: "I = U/R.",
    },
  ],

  related: ["phys-dc-ohm", "phys-dc-power", "phys-el-work"],
};
