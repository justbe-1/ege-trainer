/* ============================================================
   Тема «Рычаг».
   Раздел: Статика и гидростатика (физика).
   ============================================================ */

export default {
  id: "phys-stat-lever",

  theory: [
    { t: "h", text: "Рычаг" },
    {
      t: "definition",
      term: "Рычаг",
      text: "Твёрдое тело, способное вращаться вокруг неподвижной оси.",
    },
    {
      t: "definition",
      term: "Плечо силы",
      text: "Кратчайшее расстояние от оси вращения до линии действия силы.",
    },
    {
      t: "law",
      title: "Условие равновесия рычага",
      statement: "Рычаг находится в равновесии, если момент силы, вращающей его по часовой стрелке, равен моменту силы, вращающей против часовой стрелки.",
      formula: String.raw`F_1l_1=F_2l_2`,
      conditions: "Рычаг невесом, ось закреплена.",
      meaning: "Во сколько раз одно плечо больше другого, во столько раз меньше соответствующая сила.",
    },
    {
      t: "formula",
      latex: String.raw`F_1l_1=F_2l_2`,
      caption: "Условие равновесия рычага",
      variables: String.raw`\(F_1,F_2\) — силы, \(l_1,l_2\) — плечи.`,
      conditions: "Рычаг в равновесии.",
      example: String.raw`\(10\cdot2=5\cdot4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{F_1}{F_2}=\frac{l_2}{l_1}`,
      caption: "Отношение сил и плеч",
      variables: String.raw`\(F_i\) — силы, \(l_i\) — плечи.`,
      conditions: "Равновесие рычага.",
      example: String.raw`\(F_1/F_2=l_2/l_1\).`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{F_2}{F_1}=\frac{l_1}{l_2}`,
      caption: "Выигрыш в силе",
      variables: String.raw`\(k\) — выигрыш в силе.`,
      conditions: "Рычаг в равновесии.",
      example: String.raw`\(l_1=3\), \(l_2=1\): \(k=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{s_1}{s_2}=\frac{l_1}{l_2}`,
      caption: "Отношение перемещений",
      variables: String.raw`\(s_1,s_2\) — перемещения концов.`,
      conditions: "Малый поворот рычага.",
      example: String.raw`Перемещения пропорциональны плечам.`,
    },
    {
      t: "law",
      title: "Золотое правило механики",
      statement: "Во сколько раз рычаг даёт выигрыш в силе, во столько же раз он проигрывает в перемещении.",
      formula: String.raw`F_1s_1=F_2s_2`,
      conditions: "Идеальный рычаг без трения.",
      meaning: "Выигрыша в работе рычаг не даёт.",
    },
    {
      t: "formula",
      latex: String.raw`F_1s_1=F_2s_2`,
      caption: "Равенство работ",
      variables: String.raw`\(s_i\) — перемещения.`,
      conditions: "Идеальный механизм.",
      example: String.raw`Работа не меняется.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{A_{\mathrm{useful}}}{A_{\mathrm{total}}}`,
      caption: "КПД рычага",
      variables: String.raw`\(A_{\mathrm{useful}}\) — полезная работа.`,
      conditions: "Реальный механизм.",
      example: String.raw`КПД меньше 100% из-за трения.`,
    },
    {
      t: "formula",
      latex: String.raw`A_{\mathrm{useful}}=F_2h`,
      caption: "Полезная работа",
      variables: String.raw`\(F_2\) — нагрузка, \(h\) — высота подъёма.`,
      conditions: "Подъём груза рычагом.",
      example: String.raw`\(F_2=20\), \(h=0{,}5\): \(A_{\mathrm{useful}}=10\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A_{\mathrm{total}}=F_1s_1`,
      caption: "Затраченная работа",
      variables: String.raw`\(F_1\) — усилие, \(s_1\) — перемещение.`,
      conditions: "Работа на длинном плече.",
      example: String.raw`Затраченная работа больше полезной.`,
    },
    {
      t: "formula",
      latex: String.raw`M_1=M_2`,
      caption: "Равенство моментов",
      variables: String.raw`\(M_1,M_2\) — моменты сил.`,
      conditions: "Рычаг в равновесии.",
      example: String.raw`Моменты противоположны по направлению.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum M_i=0`,
      caption: "Сумма моментов",
      variables: String.raw`\(M_i\) — моменты сил.`,
      conditions: "Равновесие рычага.",
      example: String.raw`Сумма моментов относительно оси равна нулю.`,
    },
    {
      t: "derivation",
      title: "Выигрыш в силе",
      open: true,
      blocks: [
        { t: "p", text: "Из условия равновесия F₁l₁ = F₂l₂." },
        { t: "formula", latex: String.raw`k=\frac{F_2}{F_1}=\frac{l_1}{l_2}.` },
        { t: "p", text: "Чем больше плечо усилия по сравнению с плечом нагрузки, тем больше выигрыш в силе." },
      ],
    },
    {
      t: "theorem",
      title: "Условие равновесия рычага",
      statement: String.raw`Рычаг в равновесии, если \(F_1l_1=F_2l_2\).`,
      conditions: "Ось закреплена, рычаг невесом.",
      proof: [
        { t: "p", text: "Сумма моментов относительно оси равна нулю." },
        { t: "p", text: "Моменты направлены противоположно, поэтому F₁l₁ = F₂l₂." },
      ],
    },
    {
      t: "svg",
      title: "Рычаг",
      caption: "Чем длиннее плечо усилия, тем меньше нужна сила.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Рычаг">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="480" y2="140"/>
    <polygon points="280,130 295,175 265,175"/>
    <line x1="150" y1="140" x2="150" y2="230"/>
    <line x1="430" y1="140" x2="430" y2="230"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="140" y="250">F₁</text>
    <text x="420" y="250">F₂</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Рычаг даёт выигрыш в силе, но не в работе. При наличии трения часть затраченной работы переходит во внутреннюю энергию.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Рычаг — это палка с осью. Чем длиннее плечо, тем меньшей силой можно поднять груз.",
    blocks: [
      {
        t: "p",
        text: "Если плечо усилия в 2 раза больше плеча нагрузки, сила нужна в 2 раза меньше.",
      },
      {
        t: "p",
        text: "Но перемещение усилия при этом в 2 раза больше — работа не уменьшается.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Рычаг: сила \(10\) Н на плече \(2\) м уравновешивает силу на плече \(4\) м. Найдите вторую силу.`,
      steps: [
        {
          text: String.raw`\(F_1l_1=F_2l_2\).`,
          why: "Условие равновесия рычага.",
        },
        {
          text: String.raw`\(F_2=10\cdot2/4=5\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Рычаг: сила \(20\) Н на плече \(3\) м уравновешивает силу на плече \(1\) м. Найдите вторую силу.`,
      steps: [
        {
          text: String.raw`\(F_2=20\cdot3/1\).`,
          why: "Условие равновесия.",
        },
        {
          text: String.raw`\(F_2=60\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "60 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Рычаг имеет плечи \(l_1=2\) м и \(l_2=4\) м. Найдите выигрыш в силе.`,
      steps: [
        {
          text: String.raw`\(k=l_1/l_2\).`,
          why: "Выигрыш в силе.",
        },
        {
          text: String.raw`\(k=2/4=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
  ],

  problems: [
    {
      id: "phsl-1",
      statement: String.raw`Рычаг: сила \(10\) Н на плече \(2\) м уравновешивает силу на плече \(4\) м. Найдите вторую силу.`,
      hints: [
        String.raw`\(F_1l_1=F_2l_2\).`,
        "Ответ 5 Н.",
      ],
      answer: "5 Н",
      check: ["5", "5Н", "5 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=10\cdot2/4=5.` },
      ],
    },
    {
      id: "phsl-2",
      statement: String.raw`Рычаг: сила \(20\) Н на плече \(3\) м уравновешивает силу на плече \(1\) м. Найдите вторую силу.`,
      hints: [
        String.raw`\(F_2=20\cdot3/1\).`,
        "Ответ 60 Н.",
      ],
      answer: "60 Н",
      check: ["60", "60Н", "60 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=60.` },
      ],
    },
    {
      id: "phsl-3",
      statement: String.raw`Рычаг: сила \(5\) Н на плече \(4\) м уравновешивает силу на плече \(2\) м. Найдите вторую силу.`,
      hints: [
        String.raw`\(F_2=5\cdot4/2\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=10.` },
      ],
    },
    {
      id: "phsl-4",
      statement: String.raw`Рычаг: сила \(8\) Н на плече \(1{,}5\) м уравновешивает силу на плече \(0{,}5\) м. Найдите вторую силу.`,
      hints: [
        String.raw`\(F_2=8\cdot1{,}5/0{,}5\).`,
        "Ответ 24 Н.",
      ],
      answer: "24 Н",
      check: ["24", "24Н", "24 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=24.` },
      ],
    },
    {
      id: "phsl-5",
      statement: String.raw`Плечи рычага равны \(3\) м и \(1\) м. Найдите выигрыш в силе.`,
      hints: [
        String.raw`\(k=l_1/l_2\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`k=3.` },
      ],
    },
    {
      id: "phsl-6",
      statement: String.raw`Груз весом \(20\) Н поднят на высоту \(0{,}5\) м с помощью рычага. Найдите полезную работу.`,
      hints: [
        String.raw`\(A_{\mathrm{useful}}=F_2h\).`,
        "Ответ 10 Дж.",
      ],
      answer: "10 Дж",
      check: ["10", "10Дж", "10 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A_{\mathrm{useful}}=10.` },
      ],
    },
    {
      id: "phsl-7",
      statement: String.raw`Полезная работа \(100\) Дж, КПД рычага \(80\%\). Найдите затраченную работу.`,
      hints: [
        String.raw`\(A_{\mathrm{total}}=A_{\mathrm{useful}}/\eta\).`,
        "Ответ 125 Дж.",
      ],
      answer: "125 Дж",
      check: ["125", "125Дж", "125 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A_{\mathrm{total}}=125.` },
      ],
    },
    {
      id: "phsl-8",
      statement: String.raw`Рычаг: сила \(10\) Н на плече \(2\) м уравновешивает силу на плече \(4\) м. Найдите вторую силу.`,
      hints: [
        String.raw`\(F_2=10\cdot2/4\).`,
        "Ответ 5 Н.",
      ],
      answer: "5 Н",
      check: ["5", "5Н", "5 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают плечи сил.",
    "Считают, что рычаг даёт выигрыш в работе.",
    "Не учитывают трение и КПД.",
    "Неверно определяют, к какому плечу приложена сила.",
    "Считают, что выигрыш в силе всегда больше единицы.",
    "Забывают, что моменты противоположных направлений уравновешиваются.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Равновесие", String.raw`\(F_1l_1=F_2l_2\)`],
      ["Отношение сил", String.raw`\(F_1/F_2=l_2/l_1\)`],
      ["Выигрыш в силе", String.raw`\(k=l_1/l_2\)`],
      ["Отношение перемещений", String.raw`\(s_1/s_2=l_1/l_2\)`],
      ["Золотое правило", String.raw`\(F_1s_1=F_2s_2\)`],
      ["КПД", String.raw`\(\eta=A_{\mathrm{useful}}/A_{\mathrm{total}}\)`],
      ["Полезная работа", String.raw`\(A_{\mathrm{useful}}=F_2h\)`],
      ["Затраченная работа", String.raw`\(A_{\mathrm{total}}=F_1s_1\)`],
    ],
  },

  cards: [
    {
      id: "phsl-card-1",
      front: "Условие равновесия рычага?",
      back: "F₁l₁ = F₂l₂.",
    },
    {
      id: "phsl-card-2",
      front: "Выигрыш в силе?",
      back: "k = l₁/l₂.",
    },
    {
      id: "phsl-card-3",
      front: "Даёт ли рычаг выигрыш в работе?",
      back: "Нет, по золотому правилу механики.",
    },
  ],

  related: ["phys-stat-equilibrium", "phys-stat-torque", "phys-con-efficiency"],
};
