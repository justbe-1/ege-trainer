/* ============================================================
   Тема «Закон Кулона».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-coulomb",

  theory: [
    { t: "h", text: "Закон Кулона" },
    {
      t: "law",
      title: "Закон Кулона",
      statement: "Сила взаимодействия двух точечных зарядов прямо пропорциональна произведению модулей зарядов и обратно пропорциональна квадрату расстояния между ними.",
      formula: String.raw`F=k\frac{q_1q_2}{r^2}`,
      conditions: "Точечные заряды в вакууме.",
      meaning: "Одноимённые заряды отталкиваются, разноимённые притягиваются.",
    },
    {
      t: "formula",
      latex: String.raw`F=k\frac{q_1q_2}{r^2}`,
      caption: "Закон Кулона",
      variables: String.raw`\(q_1,q_2\) — заряды, \(r\) — расстояние.`,
      conditions: "Вакуум, точечные заряды.",
      example: String.raw`\(q_1=q_2=1\) мкКл, \(r=1\) м: \(F=9\cdot10^{-3}\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=k\frac{q_1q_2}{\varepsilon r^2}`,
      caption: "В среде",
      variables: String.raw`\(\varepsilon\) — диэлектрическая проницаемость среды.`,
      conditions: "Однородная среда.",
      example: String.raw`В воде сила меньше, чем в вакууме.`,
    },
    {
      t: "formula",
      latex: String.raw`k=9\cdot10^9`,
      caption: "Электрическая постоянная",
      variables: String.raw`\(k\) — коэффициент пропорциональности.`,
      conditions: "СИ.",
      example: String.raw`\(k=9\cdot10^9\) Н·м²/Кл².`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{1}{4\pi\varepsilon_0}`,
      caption: "Через электрическую постоянную",
      variables: String.raw`\(\varepsilon_0\) — электрическая постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(\varepsilon_0\approx8{,}85\cdot10^{-12}\) Ф/м.`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon_0=8{,}85\cdot10^{-12}`,
      caption: "Электрическая постоянная",
      variables: String.raw`\(\varepsilon_0\) — постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(\varepsilon_0\approx8{,}85\cdot10^{-12}\) Ф/м.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{1}{4\pi\varepsilon_0\varepsilon}\frac{q_1q_2}{r^2}`,
      caption: "Полная запись",
      variables: String.raw`\(\varepsilon\) — проницаемость среды.`,
      conditions: "Среда.",
      example: String.raw`Формула Кулона в среде.`,
    },
    {
      t: "formula",
      latex: String.raw`r=\sqrt{\frac{kq_1q_2}{F}}`,
      caption: "Расстояние",
      variables: String.raw`\(F\) — сила взаимодействия.`,
      conditions: "Вакуум.",
      example: String.raw`Расстояние через силу.`,
    },
    {
      t: "formula",
      latex: String.raw`q=\sqrt{\frac{Fr^2}{k}}`,
      caption: "Заряд",
      variables: String.raw`\(F\) — сила.`,
      conditions: "Равные заряды в вакууме.",
      example: String.raw`Заряд через силу и расстояние.`,
    },
    {
      t: "formula",
      latex: String.raw`F=qE`,
      caption: "Сила в электрическом поле",
      variables: String.raw`\(E\) — напряжённость поля.`,
      conditions: "Заряд в поле.",
      example: String.raw`Сила, действующая на заряд.`,
    },
    {
      t: "formula",
      latex: String.raw`E=k\frac{q}{\varepsilon r^2}`,
      caption: "Напряжённость поля точечного заряда",
      variables: String.raw`\(q\) — заряд, \(r\) — расстояние.`,
      conditions: "Точечный заряд.",
      example: String.raw`Поле точечного заряда.`,
    },
    {
      t: "law",
      title: "Диэлектрическая проницаемость",
      statement: "Сила взаимодействия зарядов в среде уменьшается в ε раз по сравнению с вакуумом.",
      formula: String.raw`F=\frac{F_{\mathrm{vac}}}{\varepsilon}`,
      conditions: "Однородная среда.",
      meaning: "Среда ослабляет электрическое взаимодействие.",
    },
    {
      t: "derivation",
      title: "Связь коэффициента k и электрической постоянной",
      open: true,
      blocks: [
        { t: "p", text: "В системе СИ коэффициент Кулона выражается через электрическую постоянную." },
        { t: "formula", latex: String.raw`k=\frac{1}{4\pi\varepsilon_0}.` },
        { t: "p", text: "Подстановка ε₀ даёт k ≈ 9·10⁹ Н·м²/Кл²." },
      ],
    },
    {
      t: "theorem",
      title: "Закон Кулона",
      statement: String.raw`\(F=kq_1q_2/r^2\).`,
      conditions: "Точечные заряды в вакууме.",
      proof: [
        { t: "p", text: "Сила пропорциональна произведению зарядов." },
        { t: "p", text: "Сила обратно пропорциональна квадрату расстояния." },
      ],
    },
    {
      t: "svg",
      title: "Взаимодействие зарядов",
      caption: "Одноимённые заряды отталкиваются, разноимённые притягиваются.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Взаимодействие зарядов">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="200" cy="140" r="40"/>
    <circle cx="360" cy="140" r="40"/>
    <line x1="240" y1="140" x2="320" y2="140"/>
    <line x1="150" y1="140" x2="100" y2="140"/>
    <line x1="410" y1="140" x2="460" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="22">
    <text x="190" y="148">+</text>
    <text x="350" y="148">+</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Закон Кулона описывает взаимодействие точечных зарядов. Сила направлена вдоль линии, соединяющей заряды, и зависит от среды.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Дальше раздвинул заряды — слабее взаимодействие, причём в квадрате расстояния.",
    blocks: [
      {
        t: "p",
        text: "При увеличении расстояния в 2 раза сила падает в 4 раза.",
      },
      {
        t: "p",
        text: "k = 9·10⁹ Н·м²/Кл².",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Два заряда по \(1\) мкКл находятся на расстоянии \(1\) м (\(k=9\cdot10^9\)). Найдите силу.`,
      steps: [
        {
          text: String.raw`\(F=kq_1q_2/r^2\).`,
          why: "Закон Кулона.",
        },
        {
          text: String.raw`\(F=9\cdot10^9\cdot10^{-12}=9\cdot10^{-3}\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "9 мН",
    },
    {
      title: "Средний пример",
      statement: String.raw`Заряды \(2\) мкКл и \(3\) мкКл на расстоянии \(1\) м (\(k=9\cdot10^9\)). Найдите силу.`,
      steps: [
        {
          text: String.raw`\(F=9\cdot10^9\cdot6\cdot10^{-12}\).`,
          why: "Закон Кулона.",
        },
        {
          text: String.raw`\(F=54\cdot10^{-3}\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "54 мН",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Во сколько раз изменится сила взаимодействия при увеличении расстояния в \(2\) раза?`,
      steps: [
        {
          text: String.raw`\(F\sim1/r^2\).`,
          why: "Закон Кулона.",
        },
        {
          text: "Сила уменьшится в 4 раза.",
          why: "Квадратичная зависимость.",
        },
      ],
      answer: "Уменьшится в 4 раза",
    },
  ],

  problems: [
    {
      id: "phelc-1",
      statement: String.raw`Два заряда по \(1\) мкКл находятся на расстоянии \(1\) м (\(k=9\cdot10^9\)). Найдите силу (в мН).`,
      hints: [
        String.raw`\(F=kq_1q_2/r^2\).`,
        "Ответ 9 мН.",
      ],
      answer: "9 мН",
      check: ["9", "9мН", "9 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=9\cdot10^{-3}.` },
      ],
    },
    {
      id: "phelc-2",
      statement: String.raw`Заряды \(2\) мкКл и \(3\) мкКл на расстоянии \(1\) м (\(k=9\cdot10^9\)). Найдите силу (в мН).`,
      hints: [
        String.raw`\(F=9\cdot10^9\cdot6\cdot10^{-12}\).`,
        "Ответ 54 мН.",
      ],
      answer: "54 мН",
      check: ["54", "54мН", "54 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=54\cdot10^{-3}.` },
      ],
    },
    {
      id: "phelc-3",
      statement: String.raw`Заряды по \(1\) мкКл на расстоянии \(3\) м (\(k=9\cdot10^9\)). Найдите силу (в мН).`,
      hints: [
        String.raw`\(F=9\cdot10^9\cdot10^{-12}/9\).`,
        "Ответ 1 мН.",
      ],
      answer: "1 мН",
      check: ["1", "1мН", "1 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=10^{-3}.` },
      ],
    },
    {
      id: "phelc-4",
      statement: String.raw`Заряды \(1\) мкКл и \(2\) мкКл на расстоянии \(1\) м (\(k=9\cdot10^9\)). Найдите силу (в мН).`,
      hints: [
        String.raw`\(F=9\cdot10^9\cdot2\cdot10^{-12}\).`,
        "Ответ 18 мН.",
      ],
      answer: "18 мН",
      check: ["18", "18мН", "18 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=18\cdot10^{-3}.` },
      ],
    },
    {
      id: "phelc-5",
      statement: "Во сколько раз изменится сила взаимодействия зарядов при увеличении расстояния в 2 раза?",
      hints: [
        "Сила уменьшится.",
        "В 4 раза.",
      ],
      answer: "Уменьшится в 4 раза",
      check: ["4", "в 4 раза", "уменьшится в 4 раза"],
      solution: [
        { t: "p", text: "Сила уменьшится в 4 раза." },
      ],
    },
    {
      id: "phelc-6",
      statement: String.raw`Два заряда по \(1\) мкКл находятся в среде с \(\varepsilon=2\) на расстоянии \(1\) м. Найдите силу (в мН).`,
      hints: [
        String.raw`\(F=kq_1q_2/(\varepsilon r^2)\).`,
        "Ответ 4,5 мН.",
      ],
      answer: "4,5 мН",
      check: ["4.5", "4,5", "4.5мН", "4,5 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=4{,}5\cdot10^{-3}.` },
      ],
    },
    {
      id: "phelc-7",
      statement: String.raw`Два заряда по \(1\) мкКл находятся на расстоянии \(2\) м (\(k=9\cdot10^9\)). Найдите силу (в мН).`,
      hints: [
        String.raw`\(F=9\cdot10^9\cdot10^{-12}/4\).`,
        "Ответ 2,25 мН.",
      ],
      answer: "2,25 мН",
      check: ["2.25", "2,25", "2.25мН", "2,25 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=2{,}25\cdot10^{-3}.` },
      ],
    },
    {
      id: "phelc-8",
      statement: String.raw`Заряды \(1\) мкКл и \(4\) мкКл находятся на расстоянии \(2\) м (\(k=9\cdot10^9\)). Найдите силу (в мН).`,
      hints: [
        String.raw`\(F=9\cdot10^9\cdot4\cdot10^{-12}/4\).`,
        "Ответ 9 мН.",
      ],
      answer: "9 мН",
      check: ["9", "9мН", "9 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=9\cdot10^{-3}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают возвести расстояние в квадрат.",
    "Путают знаки зарядов.",
    "Не учитывают диэлектрическую проницаемость.",
    "Ошибаются в переводе микрокулонов.",
    "Считают, что сила зависит от знака зарядов по модулю.",
    "Путают коэффициент k и электрическую постоянную.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Кулона", String.raw`\(F=kq_1q_2/r^2\)`],
      ["В среде", String.raw`\(F=kq_1q_2/(\varepsilon r^2)\)`],
      ["Коэффициент", String.raw`\(k=9\cdot10^9\)`],
      ["Через постоянную", String.raw`\(k=1/(4\pi\varepsilon_0)\)`],
      ["Электрическая постоянная", String.raw`\(\varepsilon_0=8{,}85\cdot10^{-12}\)`],
      ["Расстояние", String.raw`\(r=\sqrt{kq_1q_2/F}\)`],
      ["Сила в поле", String.raw`\(F=qE\)`],
      ["Поле точечного заряда", String.raw`\(E=kq/(\varepsilon r^2)\)`],
    ],
  },

  cards: [
    {
      id: "phelc-card-1",
      front: "Закон Кулона?",
      back: "F = kq₁q₂/r².",
    },
    {
      id: "phelc-card-2",
      front: "k = ?",
      back: "9·10⁹ Н·м²/Кл².",
    },
    {
      id: "phelc-card-3",
      front: "Сила в среде?",
      back: "F = kq₁q₂/(εr²).",
    },
  ],

  related: ["phys-el-field", "phys-el-dielectrics", "phys-meth-units"],
};
