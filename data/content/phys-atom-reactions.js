/* ============================================================
   Тема «Ядерные реакции».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-reactions",

  theory: [
    { t: "h", text: "Ядерные реакции" },
    {
      t: "definition",
      term: "Ядерная реакция",
      text: "Превращение атомных ядер при их взаимодействии с частицами или друг с другом.",
    },
    {
      t: "law",
      title: "Ядерные реакции",
      statement: "В ядерных реакциях сохраняются суммарный заряд и суммарное массовое число.",
      formula: String.raw`A_1+A_2=A_3+A_4`,
      conditions: "Ядерная реакция.",
      meaning: "Баланс зарядов и нуклонов.",
    },
    {
      t: "formula",
      latex: String.raw`A_1+A_2=A_3+A_4`,
      caption: "Сохранение массового числа",
      variables: String.raw`\(A_i\) — массовые числа.`,
      conditions: "Ядерная реакция.",
      example: String.raw`Сумма массовых чисел сохраняется.`,
    },
    {
      t: "formula",
      latex: String.raw`Z_1+Z_2=Z_3+Z_4`,
      caption: "Сохранение заряда",
      variables: String.raw`\(Z_i\) — зарядовые числа.`,
      conditions: "Ядерная реакция.",
      example: String.raw`Сумма зарядов сохраняется.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta mc^2`,
      caption: "Энергия реакции",
      variables: String.raw`\(\Delta m\) — дефект массы.`,
      conditions: "Ядерная реакция.",
      example: String.raw`\(E=\Delta mc^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=\Delta m\cdot931{,}5`,
      caption: "Энергия в МэВ",
      variables: String.raw`\(\Delta m\) — в а.е.м.`,
      conditions: "Ядерная реакция.",
      example: String.raw`\(0{,}1\cdot931{,}5=93{,}15\) МэВ.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Z+N`,
      caption: "Массовое число",
      variables: String.raw`\(Z\) — протоны, \(N\) — нейтроны.`,
      conditions: "Ядро.",
      example: String.raw`\(A=Z+N\).`,
    },
    {
      t: "formula",
      latex: String.raw`N=A-Z`,
      caption: "Число нейтронов",
      variables: String.raw`\(A\) — массовое число.`,
      conditions: "Ядро.",
      example: String.raw`\(N=A-Z\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=mc^2`,
      caption: "Связь массы и энергии",
      variables: String.raw`\(m\) — масса.`,
      conditions: "СТО.",
      example: String.raw`\(E=mc^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{a.e.m.}=931{,}5\ \mathrm{MeV}`,
      caption: "Энергетический эквивалент",
      variables: String.raw`\(1\) а.е.м. — единица массы.`,
      conditions: "Ядро.",
      example: String.raw`\(1\) а.е.м. \(\approx931{,}5\) МэВ.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta m=(m_1+m_2)-(m_3+m_4)`,
      caption: "Дефект массы реакции",
      variables: String.raw`\(m_i\) — массы частиц.`,
      conditions: "Ядерная реакция.",
      example: String.raw`Разность масс до и после реакции.`,
    },
    {
      t: "formula",
      latex: String.raw`E=A E_{\mathrm{sp}}`,
      caption: "Энергия связи",
      variables: String.raw`\(E_{\mathrm{sp}}\) — удельная энергия.`,
      conditions: "Ядро.",
      example: String.raw`\(E=A E_{\mathrm{sp}}\).`,
    },
    {
      t: "law",
      title: "Сохранение заряда и массового числа",
      statement: "Сумма зарядовых и сумма массовых чисел частиц до реакции равны соответствующим суммам после реакции.",
      formula: String.raw`Z_1+Z_2=Z_3+Z_4`,
      conditions: "Ядерная реакция.",
      meaning: "Позволяет находить неизвестные частицы.",
    },
    {
      t: "derivation",
      title: "Энергия реакции",
      open: true,
      blocks: [
        { t: "p", text: "Масса частиц до и после реакции различна." },
        { t: "formula", latex: String.raw`\Delta m=(m_1+m_2)-(m_3+m_4).` },
        { t: "formula", latex: String.raw`E=\Delta mc^2.` },
      ],
    },
    {
      t: "theorem",
      title: "Сохранение массового числа и заряда",
      statement: String.raw`\(\sum A_{\mathrm{before}}=\sum A_{\mathrm{after}}\), \(\sum Z_{\mathrm{before}}=\sum Z_{\mathrm{after}}\).`,
      conditions: "Ядерная реакция.",
      proof: [
        { t: "p", text: "Число протонов и нейтронов сохраняется." },
        { t: "p", text: "Поэтому сохраняются массовое и зарядовое числа." },
      ],
    },
    {
      t: "svg",
      title: "Ядерная реакция",
      caption: "В реакции сохраняются заряд и массовое число.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ядерная реакция">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="160" cy="140" r="30"/>
    <circle cx="260" cy="140" r="14"/>
    <line x1="300" y1="140" x2="380" y2="140"/>
    <circle cx="420" cy="140" r="30"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="135" y="145">A</text>
    <text x="250" y="145">a</text>
    <text x="405" y="145">B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Ядерные реакции записывают с балансом массовых и зарядовых чисел. Энергия реакции определяется дефектом массы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Суммы чисел до и после реакции совпадают.",
    blocks: [
      {
        t: "p",
        text: "α-частица — это 2 протона и 2 нейтрона.",
      },
      {
        t: "p",
        text: "Протон имеет заряд +1.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Какой заряд у протона (в единицах элементарного заряда)?",
      steps: [
        {
          text: "Протон — ядро водорода.",
          why: "Определение.",
        },
        {
          text: "Заряд +1.",
          why: "Элементарный заряд.",
        },
      ],
      answer: "1",
    },
    {
      title: "Средний пример",
      statement: "Какой заряд у α-частицы (в единицах элементарного заряда)?",
      steps: [
        {
          text: "α-частица — ядро гелия.",
          why: "Определение.",
        },
        {
          text: "Заряд +2.",
          why: "Два протона.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Массовое число \(23\), зарядовое \(11\). Сколько нейтронов?`,
      steps: [
        {
          text: String.raw`\(N=A-Z\).`,
          why: "Формула нейтронов.",
        },
        {
          text: String.raw`\(N=23-11=12\).`,
          why: "Вычисление.",
        },
      ],
      answer: "12",
    },
  ],

  problems: [
    {
      id: "phar-1",
      statement: "Какой заряд у протона (в единицах элементарного заряда)?",
      hints: [
        "Протон — ядро водорода.",
        "Заряд +1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "p", text: "Протон имеет заряд +1." },
      ],
    },
    {
      id: "phar-2",
      statement: "Какой заряд у α-частицы (в единицах элементарного заряда)?",
      hints: [
        "α-частица — ядро гелия.",
        "Заряд +2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "p", text: "α-частица имеет заряд +2." },
      ],
    },
    {
      id: "phar-3",
      statement: String.raw`Массовое число \(23\), зарядовое \(11\). Сколько нейтронов?`,
      hints: [
        String.raw`\(N=A-Z\).`,
        "Ответ 12.",
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`N=12.` },
      ],
    },
    {
      id: "phar-4",
      statement: "Сколько нуклонов в α-частице?",
      hints: [
        "2 протона и 2 нейтрона.",
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "p", text: "α-частица: 2 протона + 2 нейтрона = 4 нуклона." },
      ],
    },
    {
      id: "phar-5",
      statement: String.raw`Массовое число \(14\), зарядовое \(6\). Сколько нейтронов?`,
      hints: [
        String.raw`\(14-6\).`,
        "Ответ 8.",
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`N=8.` },
      ],
    },
    {
      id: "phar-6",
      statement: String.raw`В реакции \(^{14}_7\mathrm{N}+^{1}_0\mathrm{n}\to X+^{1}_1\mathrm{H}\) найдите массовое число X.`,
      hints: [
        String.raw`\(14+1=A+1\).`,
        "Ответ 14.",
      ],
      answer: "14",
      check: ["14"],
      solution: [
        { t: "formula", latex: String.raw`A=14.` },
      ],
    },
    {
      id: "phar-7",
      statement: String.raw`В реакции \(^{14}_7\mathrm{N}+^{1}_0\mathrm{n}\to X+^{1}_1\mathrm{H}\) найдите зарядовое число X.`,
      hints: [
        String.raw`\(7+0=Z+1\).`,
        "Ответ 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`Z=6.` },
      ],
    },
    {
      id: "phar-8",
      statement: String.raw`Дефект массы реакции \(0{,}1\) а.е.м. Найдите энергию (в МэВ).`,
      hints: [
        String.raw`\(E=\Delta m\cdot931{,}5\).`,
        "Ответ 93,15 МэВ.",
      ],
      answer: "93,15 МэВ",
      check: ["93.15", "93,15", "93,15МэВ", "93,15 МэВ"],
      solution: [
        { t: "formula", latex: String.raw`E=93{,}15.` },
      ],
    },
  ],

  commonMistakes: [
    "Не сохраняют массовое число.",
    "Не сохраняют заряд.",
    "Путают протоны и нейтроны.",
    "Неверно записывают α-частицу.",
    "Забывают энергию реакции.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Массовое число", String.raw`\(A_1+A_2=A_3+A_4\)`],
      ["Заряд", String.raw`\(Z_1+Z_2=Z_3+Z_4\)`],
      ["Энергия реакции", String.raw`\(E=\Delta mc^2\)`],
      ["В МэВ", String.raw`\(E=\Delta m\cdot931{,}5\)`],
      ["Массовое число ядра", String.raw`\(A=Z+N\)`],
      ["Число нейтронов", String.raw`\(N=A-Z\)`],
      ["Связь массы и энергии", String.raw`\(E=mc^2\)`],
      ["Эквивалент", String.raw`\(1\) а.е.м. \(=931{,}5\) МэВ`],
    ],
  },

  cards: [
    {
      id: "phar-card-1",
      front: "α-частица?",
      back: "2 протона и 2 нейтрона.",
    },
    {
      id: "phar-card-2",
      front: "Что сохраняется в ядерной реакции?",
      back: "Заряд и массовое число.",
    },
    {
      id: "phar-card-3",
      front: "Энергия реакции?",
      back: "E = Δmc².",
    },
  ],

  related: ["phys-atom-mass-defect", "phys-atom-decay", "phys-atom-fission-fusion"],
};
