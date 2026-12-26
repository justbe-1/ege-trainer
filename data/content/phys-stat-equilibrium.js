/* ============================================================
   Тема «Условия равновесия».
   Раздел: Статика и гидростатика (физика).
   ============================================================ */

export default {
  id: "phys-stat-equilibrium",

  theory: [
    { t: "h", text: "Условия равновесия" },
    {
      t: "definition",
      term: "Равновесие",
      text: "Состояние тела, при котором оно покоится или движется равномерно и прямолинейно.",
    },
    {
      t: "law",
      title: "Условия равновесия",
      statement: "Для равновесия тела необходимо, чтобы векторная сумма всех сил и сумма моментов всех сил были равны нулю.",
      formula: String.raw`\sum \vec F_i=0,\quad \sum M_i=0`,
      conditions: "Инерциальная система отсчёта.",
      meaning: "Силы уравновешивают друг друга, и тело не получает вращения.",
    },
    {
      t: "formula",
      latex: String.raw`\sum \vec F_i=0`,
      caption: "Равновесие сил",
      variables: String.raw`\(\vec F_i\) — действующие силы.`,
      conditions: "Тело в равновесии.",
      example: String.raw`Силы 5 Н влево и 5 Н вправо.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum F_x=0`,
      caption: "Проекция на ось Ox",
      variables: String.raw`\(F_x\) — проекции сил.`,
      conditions: "Равновесие по горизонтали.",
      example: String.raw`Сумма проекций равна нулю.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum F_y=0`,
      caption: "Проекция на ось Oy",
      variables: String.raw`\(F_y\) — проекции сил.`,
      conditions: "Равновесие по вертикали.",
      example: String.raw`Реакция опоры уравновешивает тяжесть.`,
    },
    { t: "h", text: "Момент силы" },
    {
      t: "definition",
      term: "Момент силы",
      text: "Величина, равная произведению силы на плечо.",
    },
    {
      t: "formula",
      latex: String.raw`\vec M=\vec r\times\vec F`,
      caption: "Момент силы как вектор",
      variables: String.raw`\(\vec r\) — радиус-вектор точки приложения.`,
      conditions: "Векторное произведение.",
      example: String.raw`Момент направлен перпендикулярно плоскости.`,
    },
    {
      t: "formula",
      latex: String.raw`M=Fl`,
      caption: "Момент силы",
      variables: String.raw`\(F\) — сила, \(l\) — плечо.`,
      conditions: "Плечо — расстояние от оси до линии действия силы.",
      example: String.raw`\(F=10\), \(l=2\): \(M=20\) Н·м.`,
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
      variables: String.raw`Моменты по часовой и против часовой стрелки.`,
      conditions: "Тело в равновесии.",
      example: String.raw`Сумма моментов равна нулю.`,
    },
    {
      t: "formula",
      latex: String.raw`F_1l_1=F_2l_2`,
      caption: "Рычаг",
      variables: String.raw`\(F_1,F_2\) — силы, \(l_1,l_2\) — их плечи.`,
      conditions: "Рычаг в равновесии.",
      example: String.raw`\(10\cdot2=5\cdot4\).`,
    },
    { t: "h", text: "Центр масс и устойчивость" },
    {
      t: "formula",
      latex: String.raw`x_c=\frac{\sum m_ix_i}{\sum m_i}`,
      caption: "Координата центра масс",
      variables: String.raw`\(m_i\) — массы, \(x_i\) — координаты.`,
      conditions: "Система материальных точек.",
      example: String.raw`Средневзвешенная координата.`,
    },
    {
      t: "formula",
      latex: String.raw`y_c=\frac{\sum m_iy_i}{\sum m_i}`,
      caption: "Вторая координата центра масс",
      variables: String.raw`\(y_i\) — координаты по оси Oy.`,
      conditions: "Система материальных точек.",
      example: String.raw`Центр масс находится в средневзвешенной точке.`,
    },
    {
      t: "formula",
      latex: String.raw`\vec r_c=\frac{\sum m_i\vec r_i}{\sum m_i}`,
      caption: "Радиус-вектор центра масс",
      variables: String.raw`\(\vec r_i\) — радиус-векторы точек.`,
      conditions: "Система материальных точек.",
      example: String.raw`Центр масс — средневзвешенная точка.`,
    },
    {
      t: "law",
      title: "Устойчивость",
      statement: "Равновесие устойчиво, если при малом отклонении возникают силы, возвращающие тело в исходное положение.",
      formula: String.raw`x_c\in S_{\mathrm{support}}`,
      conditions: "Тело на опоре.",
      meaning: "Чем ниже центр масс и шире опора, тем устойчивее тело.",
    },
    {
      t: "derivation",
      title: "Условие равновесия рычага",
      open: true,
      blocks: [
        { t: "p", text: "Рычаг находится в равновесии, если сумма моментов сил равна нулю." },
        { t: "formula", latex: String.raw`F_1l_1=F_2l_2.` },
        { t: "p", text: "Моменты противоположны по направлению, поэтому их модули равны." },
      ],
    },
    {
      t: "theorem",
      title: "Равновесие рычага",
      statement: String.raw`Рычаг находится в равновесии, если произведения сил на их плечи равны: \(F_1l_1=F_2l_2\).`,
      conditions: "Рычаг невесом, ось закреплена.",
      proof: [
        { t: "p", text: "Сумма моментов относительно оси равна нулю." },
        { t: "p", text: "Моменты сил направлены в противоположные стороны." },
        { t: "p", text: "Следовательно, их модули равны." },
      ],
    },
    {
      t: "svg",
      title: "Равновесие рычага",
      caption: "Произведения сил на плечи равны.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Равновесие рычага">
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
      text: "Тело находится в равновесии, если равны нулю и векторная сумма сил, и сумма моментов сил. Для рычага это даёт правило F₁l₁ = F₂l₂.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Равновесие — когда силы не сдвигают тело и не вращают его.",
    blocks: [
      {
        t: "p",
        text: "Силы 5 Н влево и 5 Н вправо дают равнодействующую 0.",
      },
      {
        t: "p",
        text: "Рычаг в равновесии, если силы уравновешивают друг друга по моменту.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "На тело действуют силы 5 Н влево и 5 Н вправо. Найдите равнодействующую.",
      steps: [
        {
          text: "Силы направлены в противоположные стороны.",
          why: "Равнодействующая — разность.",
        },
        {
          text: "5 − 5 = 0.",
          why: "Тело в равновесии.",
        },
      ],
      answer: "0",
    },
    {
      title: "Средний пример",
      statement: "На тело действуют силы 3 Н влево и 7 Н вправо. Найдите модуль равнодействующей.",
      steps: [
        {
          text: "7 − 3 = 4.",
          why: "Вычитание противоположных сил.",
        },
        {
          text: "Равнодействующая 4 Н вправо.",
          why: "Направление большей силы.",
        },
      ],
      answer: "4 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Рычаг: сила 10 Н на плече 2 м уравновешивает силу на плече 4 м. Найдите вторую силу.",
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
  ],

  problems: [
    {
      id: "phse-1",
      statement: "На тело действуют силы 5 Н влево и 5 Н вправо. Найдите равнодействующую.",
      hints: [
        "Силы противоположны.",
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0", "ноль"],
      solution: [
        { t: "p", text: "Равнодействующая равна нулю." },
      ],
    },
    {
      id: "phse-2",
      statement: "На тело действуют силы 3 Н влево и 7 Н вправо. Найдите модуль равнодействующей.",
      hints: [
        String.raw`\(7-3\).`,
        "Ответ 4 Н.",
      ],
      answer: "4 Н",
      check: ["4", "4Н", "4 Н"],
      solution: [
        { t: "formula", latex: String.raw`7-3=4.` },
      ],
    },
    {
      id: "phse-3",
      statement: "На тело действуют силы 10 Н влево и 4 Н вправо. Найдите модуль равнодействующей.",
      hints: [
        String.raw`\(10-4\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`10-4=6.` },
      ],
    },
    {
      id: "phse-4",
      statement: "Найдите момент силы 10 Н, если плечо равно 2 м.",
      hints: [
        String.raw`\(M=Fl\).`,
        "Ответ 20 Н·м.",
      ],
      answer: "20 Н·м",
      check: ["20", "20Н·м", "20 Н·м"],
      solution: [
        { t: "formula", latex: String.raw`M=10\cdot2=20.` },
      ],
    },
    {
      id: "phse-5",
      statement: "Рычаг: сила 10 Н на плече 2 м уравновешивает силу на плече 4 м. Найдите вторую силу.",
      hints: [
        String.raw`\(F_1l_1=F_2l_2\).`,
        String.raw`\(F_2=10\cdot2/4=5\).`,
      ],
      answer: "5 Н",
      check: ["5", "5Н", "5 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=5.` },
      ],
    },
    {
      id: "phse-6",
      statement: "Тело покоится. Чему равна равнодействующая действующих на него сил?",
      hints: [
        "Равновесие.",
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0", "ноль"],
      solution: [
        { t: "p", text: "Равнодействующая равна нулю." },
      ],
    },
    {
      id: "phse-7",
      statement: "На тело действуют момент 30 Н·м по часовой стрелке и 20 Н·м против часовой стрелки. Найдите модуль результирующего момента.",
      hints: [
        "Вычтите моменты.",
        "Ответ 10 Н·м.",
      ],
      answer: "10 Н·м",
      check: ["10", "10Н·м", "10 Н·м"],
      solution: [
        { t: "formula", latex: String.raw`30-20=10.` },
      ],
    },
    {
      id: "phse-8",
      statement: "На тело действуют две перпендикулярные силы 8 Н и 6 Н. Найдите модуль равнодействующей.",
      hints: [
        String.raw`\(\sqrt{8^2+6^2}\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`R=\sqrt{8^2+6^2}=10.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что одного равенства нулю сил достаточно для равновесия.",
    "Забывают про момент силы.",
    "Неверно определяют плечо силы.",
    "Путают направление моментов по и против часовой стрелки.",
    "Считают, что центр масс всегда совпадает с центром фигуры.",
    "Не учитывают устойчивость тела.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Силы", String.raw`\(\sum \vec F_i=0\)`],
      ["По осям", String.raw`\(\sum F_x=0,\ \sum F_y=0\)`],
      ["Моменты", String.raw`\(\sum M_i=0\)`],
      ["Момент силы", String.raw`\(M=Fl\)`],
      ["Правило моментов", String.raw`\(\sum M_{\mathrm{cw}}=\sum M_{\mathrm{ccw}}\)`],
      ["Рычаг", String.raw`\(F_1l_1=F_2l_2\)`],
      ["Центр масс", String.raw`\(x_c=\frac{\sum m_ix_i}{\sum m_i}\)`],
      ["Устойчивость", "Центр масс над опорой"],
    ],
  },

  cards: [
    {
      id: "phse-card-1",
      front: "Условие равновесия?",
      back: "Сумма сил и сумма моментов равны нулю.",
    },
    {
      id: "phse-card-2",
      front: "Момент силы?",
      back: "M = Fl.",
    },
    {
      id: "phse-card-3",
      front: "Условие равновесия рычага?",
      back: "F₁l₁ = F₂l₂.",
    },
  ],

  related: ["phys-dyn-newton", "phys-stat-torque", "phys-stat-hydrostatics"],
};
