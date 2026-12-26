/* ============================================================
   Тема «Момент силы».
   Раздел: Статика и гидростатика (физика).
   ============================================================ */

export default {
  id: "phys-stat-torque",

  theory: [
    { t: "h", text: "Момент силы" },
    {
      t: "definition",
      term: "Момент силы",
      text: "Физическая величина, равная произведению силы на плечо — кратчайшее расстояние от оси вращения до линии действия силы.",
    },
    {
      t: "law",
      title: "Момент силы",
      statement: "Момент силы равен произведению модуля силы на плечо.",
      formula: String.raw`M=Fd`,
      conditions: "Сила и ось вращения.",
      meaning: "Момент показывает вращающее действие силы.",
    },
    {
      t: "formula",
      latex: String.raw`M=Fd`,
      caption: "Момент силы",
      variables: String.raw`\(F\) — сила, \(d\) — плечо.`,
      conditions: "Плечо перпендикулярно линии действия силы.",
      example: String.raw`\(F=10\), \(d=2\): \(M=20\) Н·м.`,
    },
    {
      t: "formula",
      latex: String.raw`M=Fl\sin\alpha`,
      caption: "Если сила приложена под углом",
      variables: String.raw`\(l\) — расстояние от оси до точки приложения, \(\alpha\) — угол между \(l\) и силой.`,
      conditions: "Сила приложена под углом к радиусу.",
      example: String.raw`\(F=10\), \(l=2\), \(\alpha=30^\circ\): \(M=10\) Н·м.`,
    },
    {
      t: "formula",
      latex: String.raw`d=l\sin\alpha`,
      caption: "Плечо силы",
      variables: String.raw`\(d\) — плечо, \(l\) — расстояние до точки приложения.`,
      conditions: "Угол α между радиусом и силой.",
      example: String.raw`Плечо — проекция радиуса на перпендикуляр.`,
    },
    {
      t: "formula",
      latex: String.raw`\vec M=\vec r\times\vec F`,
      caption: "Векторное выражение",
      variables: String.raw`\(\vec r\) — радиус-вектор точки приложения.`,
      conditions: "Векторное произведение.",
      example: String.raw`Момент направлен по правилу буравчика.`,
    },
    { t: "h", text: "Правило моментов" },
    {
      t: "law",
      title: "Правило моментов",
      statement: "Тело находится в равновесии, если сумма моментов сил, вращающих его по часовой стрелке, равна сумме моментов сил, вращающих против часовой стрелки.",
      formula: String.raw`\sum M_{\mathrm{cw}}=\sum M_{\mathrm{ccw}}`,
      conditions: "Тело в равновесии.",
      meaning: "Моменты противоположных направлений уравновешивают друг друга.",
    },
    {
      t: "formula",
      latex: String.raw`\sum M_i=0`,
      caption: "Равновесие моментов",
      variables: String.raw`\(M_i\) — моменты сил.`,
      conditions: "Тело в равновесии.",
      example: String.raw`Сумма моментов относительно оси равна нулю.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum M_{\mathrm{cw}}=\sum M_{\mathrm{ccw}}`,
      caption: "Правило моментов",
      variables: String.raw`Моменты по и против часовой стрелки.`,
      conditions: "Равновесие.",
      example: String.raw`\(10\cdot2=5\cdot4\).`,
    },
    {
      t: "formula",
      latex: String.raw`F_1l_1=F_2l_2`,
      caption: "Равновесие рычага",
      variables: String.raw`\(F_1,F_2\) — силы, \(l_1,l_2\) — плечи.`,
      conditions: "Рычаг в равновесии.",
      example: String.raw`\(10\cdot2=5\cdot4\).`,
    },
    {
      t: "formula",
      latex: String.raw`M=0`,
      caption: "Сила через ось",
      variables: String.raw`\(M\) — момент силы.`,
      conditions: "Линия действия проходит через ось вращения.",
      example: String.raw`Плечо равно нулю.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac Md`,
      caption: "Сила через момент",
      variables: String.raw`\(d\ne0\).`,
      conditions: "Момент и плечо известны.",
      example: String.raw`\(M=30\), \(d=3\): \(F=10\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac MF`,
      caption: "Плечо через момент",
      variables: String.raw`\(F\ne0\).`,
      conditions: "Момент и сила известны.",
      example: String.raw`\(M=20\), \(F=5\): \(d=4\) м.`,
    },
    {
      t: "derivation",
      title: "Плечо при силе под углом",
      open: true,
      blocks: [
        { t: "p", text: "Пусть сила приложена на расстоянии l от оси и образует с радиусом угол α." },
        { t: "p", text: "Кратчайшее расстояние от оси до линии действия силы — перпендикуляр." },
        { t: "formula", latex: String.raw`d=l\sin\alpha.` },
        { t: "formula", latex: String.raw`M=Fd=Fl\sin\alpha.` },
      ],
    },
    {
      t: "theorem",
      title: "Момент силы",
      statement: String.raw`Момент силы равен произведению силы на плечо: \(M=Fd\).`,
      conditions: "Плечо — перпендикуляр от оси до линии действия.",
      proof: [
        { t: "p", text: "Вращающее действие силы зависит от её модуля и расстояния до оси." },
        { t: "p", text: "Кратчайшее расстояние достигается на перпендикуляре." },
        { t: "p", text: "Поэтому M = Fd." },
      ],
    },
    {
      t: "svg",
      title: "Момент силы",
      caption: "Плечо d — перпендикуляр от оси вращения до линии действия силы.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Момент силы">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="200" x2="480" y2="140"/>
    <circle cx="280" cy="170" r="8"/>
    <line x1="280" y1="170" x2="400" y2="150"/>
    <line x1="400" y1="150" x2="460" y2="80"/>
    <line x1="400" y1="150" x2="400" y2="240" stroke-dasharray="5 5"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="320" y="145">l</text>
    <text x="430" y="75">F</text>
    <text x="410" y="225">d</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Момент силы зависит от модуля силы, плеча и направления силы. Для равновесия тела сумма моментов относительно любой оси должна быть равна нулю.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Момент — это «сила поворота»: чем длиннее плечо, тем легче повернуть.",
    blocks: [
      {
        t: "p",
        text: "Сила 10 Н на плече 2 м даёт момент 20 Н·м.",
      },
      {
        t: "p",
        text: "Если сила проходит через ось вращения, её момент равен нулю.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сила \(10\) Н приложена на расстоянии \(2\) м от оси вращения. Найдите момент силы.`,
      steps: [
        {
          text: String.raw`\(M=Fd\).`,
          why: "Формула момента.",
        },
        {
          text: String.raw`\(M=10\cdot2=20\) Н·м.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 Н·м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Момент силы равен \(30\) Н·м, плечо — \(3\) м. Найдите силу.`,
      steps: [
        {
          text: String.raw`\(F=M/d\).`,
          why: "Выражение силы.",
        },
        {
          text: String.raw`\(F=30/3=10\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Сила \(10\) Н приложена под углом \(30^\circ\) на расстоянии \(2\) м от оси. Найдите момент силы.`,
      steps: [
        {
          text: String.raw`\(M=Fl\sin\alpha\).`,
          why: "Формула для силы под углом.",
        },
        {
          text: String.raw`\(M=10\cdot2\cdot0{,}5=10\) Н·м.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 Н·м",
    },
  ],

  problems: [
    {
      id: "phst-1",
      statement: String.raw`Сила \(10\) Н приложена на расстоянии \(2\) м от оси вращения. Найдите момент силы.`,
      hints: [
        String.raw`\(M=Fd\).`,
        "Ответ 20 Н·м.",
      ],
      answer: "20 Н·м",
      check: ["20", "20Н·м", "20 Н·м"],
      solution: [
        { t: "formula", latex: String.raw`M=10\cdot2=20.` },
      ],
    },
    {
      id: "phst-2",
      statement: String.raw`Сила \(5\) Н приложена на плече \(3\) м. Найдите момент силы.`,
      hints: [
        String.raw`\(M=5\cdot3\).`,
        "Ответ 15 Н·м.",
      ],
      answer: "15 Н·м",
      check: ["15", "15Н·м", "15 Н·м"],
      solution: [
        { t: "formula", latex: String.raw`M=15.` },
      ],
    },
    {
      id: "phst-3",
      statement: String.raw`Момент силы равен \(30\) Н·м, плечо — \(3\) м. Найдите силу.`,
      hints: [
        String.raw`\(F=M/d\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=30/3=10.` },
      ],
    },
    {
      id: "phst-4",
      statement: String.raw`Сила \(8\) Н приложена на плече \(2\) м. Найдите момент силы.`,
      hints: [
        String.raw`\(M=8\cdot2\).`,
        "Ответ 16 Н·м.",
      ],
      answer: "16 Н·м",
      check: ["16", "16Н·м", "16 Н·м"],
      solution: [
        { t: "formula", latex: String.raw`M=16.` },
      ],
    },
    {
      id: "phst-5",
      statement: String.raw`Момент силы равен \(40\) Н·м, плечо — \(4\) м. Найдите силу.`,
      hints: [
        String.raw`\(F=40/4\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=10.` },
      ],
    },
    {
      id: "phst-6",
      statement: String.raw`Сила \(10\) Н приложена под углом \(30^\circ\) на расстоянии \(2\) м от оси. Найдите момент силы.`,
      hints: [
        String.raw`\(M=Fl\sin\alpha\).`,
        String.raw`\(10\cdot2\cdot0{,}5=10\).`,
      ],
      answer: "10 Н·м",
      check: ["10", "10Н·м", "10 Н·м"],
      solution: [
        { t: "formula", latex: String.raw`M=10.` },
      ],
    },
    {
      id: "phst-7",
      statement: String.raw`Момент силы равен \(20\) Н·м, сила — \(5\) Н. Найдите плечо.`,
      hints: [
        String.raw`\(d=M/F\).`,
        "Ответ 4 м.",
      ],
      answer: "4 м",
      check: ["4", "4м", "4 м"],
      solution: [
        { t: "formula", latex: String.raw`d=20/5=4.` },
      ],
    },
    {
      id: "phst-8",
      statement: String.raw`Сила \(10\) Н приложена на плече \(3\) м. Найдите момент силы.`,
      hints: [
        String.raw`\(M=10\cdot3\).`,
        "Ответ 30 Н·м.",
      ],
      answer: "30 Н·м",
      check: ["30", "30Н·м", "30 Н·м"],
      solution: [
        { t: "formula", latex: String.raw`M=30.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают плечо и расстояние до точки приложения.",
    "Не учитывают угол между силой и радиусом.",
    "Считают, что момент зависит только от силы.",
    "Неверно определяют знак момента.",
    "Считают, что сила, проходящая через ось, создаёт момент.",
    "Путают момент силы и момент инерции.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Момент", String.raw`\(M=Fd\)`],
      ["Под углом", String.raw`\(M=Fl\sin\alpha\)`],
      ["Плечо", String.raw`\(d=l\sin\alpha\)`],
      ["Векторно", String.raw`\(\vec M=\vec r\times\vec F\)`],
      ["Равновесие", String.raw`\(\sum M_i=0\)`],
      ["Правило моментов", String.raw`\(\sum M_{\mathrm{cw}}=\sum M_{\mathrm{ccw}}\)`],
      ["Рычаг", String.raw`\(F_1l_1=F_2l_2\)`],
      ["Сила через момент", String.raw`\(F=M/d\)`],
    ],
  },

  cards: [
    {
      id: "phst-card-1",
      front: "Момент силы?",
      back: "M = F · d.",
    },
    {
      id: "phst-card-2",
      front: "Плечо силы?",
      back: "Кратчайшее расстояние от оси до линии действия силы.",
    },
    {
      id: "phst-card-3",
      front: "Правило моментов?",
      back: "Сумма моментов по и против часовой стрелки равна.",
    },
  ],

  related: ["phys-stat-equilibrium", "phys-stat-hydrostatics", "phys-con-work-energy"],
};
