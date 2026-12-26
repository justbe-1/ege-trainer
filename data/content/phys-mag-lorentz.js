/* ============================================================
   Тема «Сила Лоренца».
   Раздел: Магнетизм (физика).
   ============================================================ */

export default {
  id: "phys-mag-lorentz",

  theory: [
    { t: "h", text: "Сила Лоренца" },
    {
      t: "definition",
      term: "Сила Лоренца",
      text: "Сила, с которой магнитное поле действует на движущийся электрический заряд.",
    },
    {
      t: "law",
      title: "Сила Лоренца",
      statement: "Сила Лоренца равна произведению заряда, скорости, магнитной индукции и синуса угла между скоростью и полем.",
      formula: String.raw`F=qvB\sin\alpha`,
      conditions: "Заряд в магнитном поле.",
      meaning: "Сила максимальна при перпендикулярном движении.",
    },
    {
      t: "formula",
      latex: String.raw`F=qvB\sin\alpha`,
      caption: "Сила Лоренца",
      variables: String.raw`\(q\) — заряд, \(v\) — скорость, \(B\) — индукция, \(\alpha\) — угол.`,
      conditions: "Заряд в поле.",
      example: String.raw`\(q=2\), \(v=3\), \(B=1\): \(F=6\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=qvB`,
      caption: "Скорость перпендикулярна полю",
      variables: String.raw`\(q\) — заряд, \(v\) — скорость, \(B\) — индукция.`,
      conditions: String.raw`\(\alpha=90^\circ\).`,
      example: String.raw`\(2\cdot3\cdot1=6\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=0`,
      caption: "Движение вдоль поля",
      variables: String.raw`\(F\) — сила Лоренца.`,
      conditions: String.raw`\(\alpha=0^\circ\).`,
      example: String.raw`Поле не действует на заряд.`,
    },
    {
      t: "formula",
      latex: String.raw`B=\frac{F}{qv\sin\alpha}`,
      caption: "Индукция через силу",
      variables: String.raw`\(F\) — сила Лоренца.`,
      conditions: "Заряд в поле.",
      example: String.raw`\(F=6\), \(q=2\), \(v=3\): \(B=1\) Тл.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{F}{qB\sin\alpha}`,
      caption: "Скорость",
      variables: String.raw`\(F\) — сила Лоренца.`,
      conditions: "Заряд в поле.",
      example: String.raw`\(F=6\), \(q=2\), \(B=1\): \(v=3\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`q=\frac{F}{vB\sin\alpha}`,
      caption: "Заряд",
      variables: String.raw`\(F\) — сила Лоренца.`,
      conditions: "Заряд в поле.",
      example: String.raw`\(F=6\), \(v=3\), \(B=1\): \(q=2\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`A=0`,
      caption: "Работа силы Лоренца",
      variables: String.raw`\(A\) — работа.`,
      conditions: "Магнитное поле.",
      example: String.raw`Сила Лоренца не совершает работу.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{N}=1\ \mathrm{C\cdot m/s\cdot T}`,
      caption: "Единица силы",
      variables: String.raw`Ньютон — единица силы.`,
      conditions: "СИ.",
      example: String.raw`Единица силы Лоренца.`,
    },
    {
      t: "formula",
      latex: String.raw`F=qvB\sin90^\circ`,
      caption: "Максимальная сила",
      variables: String.raw`\(q\) — заряд, \(v\) — скорость.`,
      conditions: "Перпендикулярное движение.",
      example: String.raw`\(\sin90^\circ=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`F=qvB\sin\alpha`,
      caption: "Общая формула",
      variables: String.raw`\(\alpha\) — угол между скоростью и полем.`,
      conditions: "Заряд в магнитном поле.",
      example: String.raw`Сила зависит от угла.`,
    },
    {
      t: "law",
      title: "Правило левой руки",
      statement: "Линии магнитной индукции входят в ладонь левой руки, четыре пальца направлены по скорости положительного заряда, а большой палец указывает направление силы Лоренца.",
      formula: String.raw`F=qvB\sin\alpha`,
      conditions: "Движущийся заряд.",
      meaning: "Для отрицательного заряда направление силы противоположно.",
    },
    {
      t: "derivation",
      title: "Сила Лоренца",
      open: true,
      blocks: [
        { t: "p", text: "Сила пропорциональна заряду, скорости и индукции." },
        { t: "p", text: "При угле α учитывается синус." },
        { t: "formula", latex: String.raw`F=qvB\sin\alpha.` },
      ],
    },
    {
      t: "theorem",
      title: "Сила Лоренца",
      statement: String.raw`\(F=qvB\sin\alpha\).`,
      conditions: "Заряд в магнитном поле.",
      proof: [
        { t: "p", text: "Сила максимальна при перпендикулярном движении." },
        { t: "p", text: "При движении вдоль поля сила равна нулю." },
      ],
    },
    {
      t: "svg",
      title: "Сила Лоренца",
      caption: "Сила перпендикулярна скорости и магнитной индукции.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сила Лоренца">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="100" y1="80" x2="460" y2="80"/>
    <line x1="100" y1="140" x2="460" y2="140"/>
    <line x1="100" y1="200" x2="460" y2="200"/>
    <circle cx="280" cy="140" r="14"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="470" y="85">B</text>
    <text x="300" y="125">v</text>
    <text x="295" y="175">F</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Сила Лоренца действует на движущийся заряд в магнитном поле. Она перпендикулярна скорости и не совершает работы, поэтому скорость заряда по модулю не меняется.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Быстрее заряд и сильнее поле — больше сила.",
    blocks: [
      {
        t: "p",
        text: "Заряд 2 Кл на скорости 3 м/с в поле 1 Тл: сила 2 · 3 · 1 = 6 Н.",
      },
      {
        t: "p",
        text: "Сила перпендикулярна скорости.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Заряд \(2\) Кл движется со скоростью \(3\) м/с в поле \(1\) Тл (перпендикулярно). Найдите силу Лоренца.`,
      steps: [
        {
          text: String.raw`\(F=qvB\).`,
          why: "Сила Лоренца.",
        },
        {
          text: String.raw`\(F=2\cdot3\cdot1=6\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "6 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Заряд \(1\) Кл движется со скоростью \(4\) м/с в поле \(2\) Тл. Найдите силу Лоренца.`,
      steps: [
        {
          text: String.raw`\(F=1\cdot4\cdot2\).`,
          why: "Сила Лоренца.",
        },
        {
          text: String.raw`\(F=8\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "8 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Заряд \(2\) Кл движется со скоростью \(5\) м/с в поле \(1\) Тл. Найдите силу Лоренца.`,
      steps: [
        {
          text: String.raw`\(F=2\cdot5\cdot1\).`,
          why: "Сила Лоренца.",
        },
        {
          text: String.raw`\(F=10\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 Н",
    },
  ],

  problems: [
    {
      id: "phml-1",
      statement: String.raw`Заряд \(2\) Кл движется со скоростью \(3\) м/с в поле \(1\) Тл (перпендикулярно). Найдите силу Лоренца.`,
      hints: [
        String.raw`\(F=qvB\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=6.` },
      ],
    },
    {
      id: "phml-2",
      statement: String.raw`Заряд \(1\) Кл движется со скоростью \(4\) м/с в поле \(2\) Тл. Найдите силу Лоренца.`,
      hints: [
        String.raw`\(F=1\cdot4\cdot2\).`,
        "Ответ 8 Н.",
      ],
      answer: "8 Н",
      check: ["8", "8Н", "8 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=8.` },
      ],
    },
    {
      id: "phml-3",
      statement: String.raw`Заряд \(2\) Кл движется со скоростью \(5\) м/с в поле \(1\) Тл. Найдите силу Лоренца.`,
      hints: [
        String.raw`\(F=2\cdot5\cdot1\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=10.` },
      ],
    },
    {
      id: "phml-4",
      statement: String.raw`Заряд \(3\) Кл движется со скоростью \(2\) м/с в поле \(1\) Тл. Найдите силу Лоренца.`,
      hints: [
        String.raw`\(F=3\cdot2\cdot1\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=6.` },
      ],
    },
    {
      id: "phml-5",
      statement: String.raw`Заряд \(1\) Кл движется со скоростью \(10\) м/с в поле \(1\) Тл. Найдите силу Лоренца.`,
      hints: [
        String.raw`\(F=1\cdot10\cdot1\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=10.` },
      ],
    },
    {
      id: "phml-6",
      statement: String.raw`Заряд \(2\) Кл, скорость \(3\) м/с, поле \(1\) Тл, угол \(30^\circ\). Найдите силу Лоренца.`,
      hints: [
        String.raw`\(F=qvB\sin30^\circ\).`,
        "Ответ 3 Н.",
      ],
      answer: "3 Н",
      check: ["3", "3Н", "3 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=3.` },
      ],
    },
    {
      id: "phml-7",
      statement: String.raw`Сила Лоренца \(6\) Н, заряд \(2\) Кл, скорость \(3\) м/с. Найдите индукцию (скорость перпендикулярна полю).`,
      hints: [
        String.raw`\(B=F/(qv)\).`,
        "Ответ 1 Тл.",
      ],
      answer: "1 Тл",
      check: ["1", "1Тл", "1 Тл"],
      solution: [
        { t: "formula", latex: String.raw`B=1.` },
      ],
    },
    {
      id: "phml-8",
      statement: String.raw`Заряд \(2\) Кл, скорость \(4\) м/с, поле \(2\) Тл. Найдите силу Лоренца.`,
      hints: [
        String.raw`\(F=2\cdot4\cdot2\).`,
        "Ответ 16 Н.",
      ],
      answer: "16 Н",
      check: ["16", "16Н", "16 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=16.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают синус угла между скоростью и полем.",
    "Неверно определяют направление силы по правилу левой руки.",
    "Путают силу Лоренца и силу Ампера.",
    "Считают, что сила Лоренца совершает работу.",
    "Считают, что сила максимальна при движении вдоль поля.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сила Лоренца", String.raw`\(F=qvB\sin\alpha\)`],
      ["Перпендикулярно", String.raw`\(F=qvB\)`],
      ["Вдоль поля", String.raw`\(F=0\)`],
      ["Индукция", String.raw`\(B=F/(qv\sin\alpha)\)`],
      ["Скорость", String.raw`\(v=F/(qB\sin\alpha)\)`],
      ["Заряд", String.raw`\(q=F/(vB\sin\alpha)\)`],
      ["Работа", String.raw`\(A=0\)`],
      ["Максимальная сила", String.raw`\(F=qvB\sin90^\circ\)`],
    ],
  },

  cards: [
    {
      id: "phml-card-1",
      front: "Сила Лоренца?",
      back: "F = qvB sin α.",
    },
    {
      id: "phml-card-2",
      front: "Сила Лоренца зависит от?",
      back: "Заряда, скорости, индукции, угла.",
    },
    {
      id: "phml-card-3",
      front: "Работа силы Лоренца?",
      back: "Равна нулю.",
    },
  ],

  related: ["phys-mag-ampere", "phys-mag-particles", "phys-el-coulomb"],
};
