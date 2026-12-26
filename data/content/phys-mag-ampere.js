/* ============================================================
   Тема «Сила Ампера».
   Раздел: Магнетизм (физика).
   ============================================================ */

export default {
  id: "phys-mag-ampere",

  theory: [
    { t: "h", text: "Сила Ампера" },
    {
      t: "definition",
      term: "Сила Ампера",
      text: "Сила, с которой магнитное поле действует на проводник с током.",
    },
    {
      t: "law",
      title: "Сила Ампера",
      statement: "Сила Ампера пропорциональна магнитной индукции, силе тока, длине проводника и синусу угла между током и полем.",
      formula: String.raw`F=BIL\sin\alpha`,
      conditions: "Проводник с током в магнитном поле.",
      meaning: "Максимальна при перпендикулярном расположении проводника и поля.",
    },
    {
      t: "formula",
      latex: String.raw`F=BIL\sin\alpha`,
      caption: "Сила Ампера",
      variables: String.raw`\(B\) — индукция, \(I\) — ток, \(L\) — длина, \(\alpha\) — угол.`,
      conditions: "Проводник в поле.",
      example: String.raw`\(B=2\), \(I=3\), \(L=1\), \(\alpha=90^\circ\): \(F=6\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=BIL`,
      caption: "Проводник перпендикулярен полю",
      variables: String.raw`\(B\) — индукция, \(I\) — ток, \(L\) — длина.`,
      conditions: String.raw`\(\alpha=90^\circ\).`,
      example: String.raw`\(2\cdot3\cdot1=6\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=BIL\sin90^\circ`,
      caption: "Максимальная сила",
      variables: String.raw`\(B\) — индукция, \(I\) — ток, \(L\) — длина.`,
      conditions: "Проводник перпендикулярен полю.",
      example: String.raw`\(\sin90^\circ=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`F=0`,
      caption: "Проводник вдоль поля",
      variables: String.raw`\(F\) — сила Ампера.`,
      conditions: String.raw`\(\alpha=0^\circ\).`,
      example: String.raw`Поле не действует на проводник.`,
    },
    {
      t: "formula",
      latex: String.raw`B=\frac{F}{IL\sin\alpha}`,
      caption: "Индукция через силу",
      variables: String.raw`\(F\) — сила Ампера.`,
      conditions: "Проводник с током.",
      example: String.raw`\(F=6\), \(I=3\), \(L=1\): \(B=2\) Тл.`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac{F}{BL\sin\alpha}`,
      caption: "Сила тока",
      variables: String.raw`\(F\) — сила Ампера.`,
      conditions: "Проводник в поле.",
      example: String.raw`\(F=6\), \(B=2\), \(L=1\): \(I=3\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`L=\frac{F}{BI\sin\alpha}`,
      caption: "Длина проводника",
      variables: String.raw`\(F\) — сила Ампера.`,
      conditions: "Проводник в поле.",
      example: String.raw`\(F=6\), \(B=2\), \(I=3\): \(L=1\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{\mu_0I_1I_2l}{2\pi d}`,
      caption: "Сила между параллельными токами",
      variables: String.raw`\(I_1,I_2\) — токи, \(d\) — расстояние.`,
      conditions: "Параллельные провода.",
      example: String.raw`Провода притягиваются или отталкиваются.`,
    },
    {
      t: "formula",
      latex: String.raw`B=\frac{\mu_0I}{2\pi r}`,
      caption: "Поле прямого провода",
      variables: String.raw`\(r\) — расстояние до провода.`,
      conditions: "Бесконечный прямой провод.",
      example: String.raw`Поле вокруг провода.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{N}=1\ \mathrm{A\cdot T\cdot m}`,
      caption: "Единица силы",
      variables: String.raw`Ньютон — единица силы.`,
      conditions: "СИ.",
      example: String.raw`Единица силы Ампера.`,
    },
    {
      t: "law",
      title: "Правило левой руки",
      statement: "Если линии магнитной индукции входят в ладонь левой руки, а четыре пальца направлены по току, то отставленный большой палец указывает направление силы Ампера.",
      formula: String.raw`F=BIL\sin\alpha`,
      conditions: "Проводник с током в поле.",
      meaning: "Правило определяет направление силы.",
    },
    {
      t: "derivation",
      title: "Сила Ампера",
      open: true,
      blocks: [
        { t: "p", text: "Сила пропорциональна индукции, току и длине проводника." },
        { t: "p", text: "При угле α учитывается синус." },
        { t: "formula", latex: String.raw`F=BIL\sin\alpha.` },
      ],
    },
    {
      t: "theorem",
      title: "Сила Ампера",
      statement: String.raw`\(F=BIL\sin\alpha\).`,
      conditions: "Проводник с током в магнитном поле.",
      proof: [
        { t: "p", text: "Сила максимальна при перпендикулярном поле." },
        { t: "p", text: "При параллельном поле сила равна нулю." },
      ],
    },
    {
      t: "svg",
      title: "Проводник в магнитном поле",
      caption: "Сила Ампера направлена перпендикулярно току и полю.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Проводник в магнитном поле">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="100" y1="80" x2="460" y2="80"/>
    <line x1="100" y1="140" x2="460" y2="140"/>
    <line x1="100" y1="200" x2="460" y2="200"/>
    <rect x="200" y="130" width="160" height="20"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="470" y="85">B</text>
    <text x="250" y="120">I</text>
    <text x="280" y="175">F</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Сила Ампера действует на проводник с током в магнитном поле. Её направление определяют по правилу левой руки, а модуль — по формуле F = BIL sin α.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Сильнее поле и ток — сильнее выталкивает проводник.",
    blocks: [
      {
        t: "p",
        text: "При B = 2 Тл, I = 3 А, L = 1 м сила 2 · 3 · 1 = 6 Н.",
      },
      {
        t: "p",
        text: "Направление силы определяют по правилу левой руки.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Проводник с током \(3\) А длиной \(1\) м находится в поле \(2\) Тл (перпендикулярно). Найдите силу Ампера.`,
      steps: [
        {
          text: String.raw`\(F=BIL\).`,
          why: "Сила Ампера.",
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
      statement: String.raw`Проводник с током \(4\) А длиной \(2\) м в поле \(0{,}5\) Тл. Найдите силу Ампера.`,
      steps: [
        {
          text: String.raw`\(F=0{,}5\cdot4\cdot2\).`,
          why: "Сила Ампера.",
        },
        {
          text: String.raw`\(F=4\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Проводник с током \(5\) А длиной \(2\) м в поле \(1\) Тл. Найдите силу Ампера.`,
      steps: [
        {
          text: String.raw`\(F=1\cdot5\cdot2\).`,
          why: "Сила Ампера.",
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
      id: "phma-1",
      statement: String.raw`Проводник с током \(3\) А длиной \(1\) м находится в поле \(2\) Тл (перпендикулярно). Найдите силу Ампера.`,
      hints: [
        String.raw`\(F=BIL\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=6.` },
      ],
    },
    {
      id: "phma-2",
      statement: String.raw`Проводник с током \(4\) А длиной \(2\) м в поле \(0{,}5\) Тл. Найдите силу Ампера.`,
      hints: [
        String.raw`\(F=0{,}5\cdot4\cdot2\).`,
        "Ответ 4 Н.",
      ],
      answer: "4 Н",
      check: ["4", "4Н", "4 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=4.` },
      ],
    },
    {
      id: "phma-3",
      statement: String.raw`Проводник с током \(5\) А длиной \(2\) м в поле \(1\) Тл. Найдите силу Ампера.`,
      hints: [
        String.raw`\(F=1\cdot5\cdot2\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=10.` },
      ],
    },
    {
      id: "phma-4",
      statement: String.raw`Проводник с током \(2\) А длиной \(1\) м в поле \(2\) Тл. Найдите силу Ампера.`,
      hints: [
        String.raw`\(F=2\cdot2\cdot1\).`,
        "Ответ 4 Н.",
      ],
      answer: "4 Н",
      check: ["4", "4Н", "4 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=4.` },
      ],
    },
    {
      id: "phma-5",
      statement: String.raw`Проводник с током \(1\) А длиной \(2\) м в поле \(3\) Тл. Найдите силу Ампера.`,
      hints: [
        String.raw`\(F=3\cdot1\cdot2\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=6.` },
      ],
    },
    {
      id: "phma-6",
      statement: String.raw`Индукция \(2\) Тл, ток \(3\) А, длина \(1\) м, угол \(30^\circ\). Найдите силу Ампера.`,
      hints: [
        String.raw`\(F=BIL\sin30^\circ\).`,
        String.raw`\(2\cdot3\cdot1\cdot0{,}5=3\).`,
      ],
      answer: "3 Н",
      check: ["3", "3Н", "3 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=3.` },
      ],
    },
    {
      id: "phma-7",
      statement: String.raw`Сила Ампера \(6\) Н, ток \(3\) А, длина \(1\) м, поле перпендикулярно. Найдите индукцию.`,
      hints: [
        String.raw`\(B=F/(IL)\).`,
        "Ответ 2 Тл.",
      ],
      answer: "2 Тл",
      check: ["2", "2Тл", "2 Тл"],
      solution: [
        { t: "formula", latex: String.raw`B=2.` },
      ],
    },
    {
      id: "phma-8",
      statement: String.raw`Индукция \(1\) Тл, ток \(2\) А, длина \(3\) м. Найдите силу Ампера.`,
      hints: [
        String.raw`\(F=1\cdot2\cdot3\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=6.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают синус угла между током и полем.",
    "Неверно определяют направление силы по правилу левой руки.",
    "Путают индукцию и силу.",
    "Считают, что сила максимальна при параллельном поле.",
    "Путают силу Ампера и силу Лоренца.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сила Ампера", String.raw`\(F=BIL\sin\alpha\)`],
      ["Перпендикулярно", String.raw`\(F=BIL\)`],
      ["Вдоль поля", String.raw`\(F=0\)`],
      ["Индукция", String.raw`\(B=F/(IL\sin\alpha)\)`],
      ["Ток", String.raw`\(I=F/(BL\sin\alpha)\)`],
      ["Длина", String.raw`\(L=F/(BI\sin\alpha)\)`],
      ["Параллельные токи", String.raw`\(F=\mu_0I_1I_2l/(2\pi d)\)`],
      ["Поле провода", String.raw`\(B=\mu_0I/(2\pi r)\)`],
    ],
  },

  cards: [
    {
      id: "phma-card-1",
      front: "Сила Ампера?",
      back: "F = BIL sin α.",
    },
    {
      id: "phma-card-2",
      front: "Правило левой руки?",
      back: "Линии в ладонь, пальцы по току, большой палец — сила.",
    },
    {
      id: "phma-card-3",
      front: "Когда сила максимальна?",
      back: "Когда проводник перпендикулярен полю.",
    },
  ],

  related: ["phys-mag-field", "phys-mag-lorentz", "phys-dc-ohm"],
};
