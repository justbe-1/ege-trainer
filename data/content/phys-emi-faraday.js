/* ============================================================
   Тема «Магнитный поток и закон Фарадея».
   Раздел: Электромагнитная индукция (физика).
   ============================================================ */

export default {
  id: "phys-emi-faraday",

  theory: [
    { t: "h", text: "Магнитный поток" },
    {
      t: "definition",
      term: "Магнитный поток",
      text: "Произведение магнитной индукции на площадь контура и косинус угла между нормалью и полем.",
    },
    {
      t: "law",
      title: "Магнитный поток",
      statement: "Магнитный поток через контур равен произведению индукции, площади и косинуса угла.",
      formula: String.raw`\Phi=BS\cos\alpha`,
      conditions: "Однородное магнитное поле.",
      meaning: "Поток измеряется в веберах.",
    },
    {
      t: "formula",
      latex: String.raw`\Phi=BS\cos\alpha`,
      caption: "Магнитный поток",
      variables: String.raw`\(B\) — индукция, \(S\) — площадь, \(\alpha\) — угол.`,
      conditions: "Однородное поле.",
      example: String.raw`\(B=2\), \(S=3\), \(\alpha=0\): \(\Phi=6\) Вб.`,
    },
    {
      t: "formula",
      latex: String.raw`\Phi=BS`,
      caption: "Поле перпендикулярно площади",
      variables: String.raw`\(B\) — индукция, \(S\) — площадь.`,
      conditions: String.raw`\(\alpha=0\).`,
      example: String.raw`\(2\cdot3=6\) Вб.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{Wb}=1\ \mathrm{T\cdot m^2}`,
      caption: "Единица потока",
      variables: String.raw`Вебер — единица магнитного потока.`,
      conditions: "СИ.",
      example: String.raw`Поток поля 1 Тл через 1 м².`,
    },
    { t: "h", text: "Закон Фарадея" },
    {
      t: "law",
      title: "Закон Фарадея",
      statement: "ЭДС индукции равна скорости изменения магнитного потока через контур.",
      formula: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}`,
      conditions: "Замкнутый контур.",
      meaning: "Чем быстрее меняется поток, тем больше ЭДС.",
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}`,
      caption: "Закон Фарадея",
      variables: String.raw`\(\Delta\Phi\) — изменение потока, \(\Delta t\) — время.`,
      conditions: "Контур.",
      example: String.raw`Поток изменился на 2 Вб за 2 с: \(|\mathcal{E}|=1\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=\frac{|\Delta\Phi|}{\Delta t}`,
      caption: "Модуль ЭДС",
      variables: String.raw`\(\Delta\Phi\) — изменение потока.`,
      conditions: "Контур.",
      example: String.raw`\(|3-5|/2=1\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=N\frac{|\Delta\Phi|}{\Delta t}`,
      caption: "Для катушки",
      variables: String.raw`\(N\) — число витков.`,
      conditions: "Катушка.",
      example: String.raw`ЭДС пропорциональна числу витков.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\Phi=\Phi_2-\Phi_1`,
      caption: "Изменение потока",
      variables: String.raw`\(\Phi_1,\Phi_2\) — потоки.`,
      conditions: "Контур.",
      example: String.raw`\(6-2=4\) Вб.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=Bvl`,
      caption: "Движущийся проводник",
      variables: String.raw`\(B\) — индукция, \(v\) — скорость, \(l\) — длина.`,
      conditions: "Проводник движется перпендикулярно полю.",
      example: String.raw`\(B=1\), \(v=2\), \(l=1\): \(\mathcal{E}=2\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=Bvl\sin\alpha`,
      caption: "С учётом угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Проводник движется под углом.",
      example: String.raw`ЭДС зависит от угла.`,
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=\frac{\Delta\Phi}{\Delta t}`,
      caption: "Средняя ЭДС",
      variables: String.raw`\(\Delta\Phi\) — изменение потока.`,
      conditions: "Контур.",
      example: String.raw`Среднее значение ЭДС.`,
    },
    {
      t: "law",
      title: "ЭДС индукции",
      statement: "ЭДС индукции возникает при изменении магнитного потока через контур.",
      formula: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}`,
      conditions: "Изменение потока.",
      meaning: "Знак минус связан с правилом Ленца.",
    },
    {
      t: "derivation",
      title: "Закон Фарадея",
      open: true,
      blocks: [
        { t: "p", text: "Изменение потока создаёт ЭДС индукции." },
        { t: "formula", latex: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}.` },
        { t: "p", text: "Модуль ЭДС равен скорости изменения потока." },
      ],
    },
    {
      t: "theorem",
      title: "Закон Фарадея",
      statement: String.raw`\(\mathcal{E}=-d\Phi/dt\).`,
      conditions: "Изменение магнитного потока.",
      proof: [
        { t: "p", text: "ЭДС пропорциональна скорости изменения потока." },
        { t: "p", text: "Знак определяется правилом Ленца." },
      ],
    },
    {
      t: "svg",
      title: "Электромагнитная индукция",
      caption: "Изменение магнитного потока через контур создаёт ЭДС индукции.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Электромагнитная индукция">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="100" width="220" height="120"/>
    <line x1="120" y1="160" x2="340" y2="160"/>
    <line x1="380" y1="160" x2="460" y2="160"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="200" y="85">Φ</text>
    <text x="380" y="145">ℰ</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Магнитный поток через контур равен BS cos α. Закон Фарадея связывает ЭДС индукции со скоростью изменения потока.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Быстрее меняется поток — больше ЭДС.",
    blocks: [
      {
        t: "p",
        text: "Поток изменился на 2 Вб за 2 с: ЭДС 1 В.",
      },
      {
        t: "p",
        text: "Φ = BS cos α.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Магнитный поток через контур изменился с \(5\) Вб до \(3\) Вб за \(2\) с. Найдите модуль ЭДС индукции.`,
      steps: [
        {
          text: String.raw`\(\mathcal{E}=|\Delta\Phi|/\Delta t\).`,
          why: "Закон Фарадея.",
        },
        {
          text: String.raw`\(\mathcal{E}=|3-5|/2=1\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 В",
    },
    {
      title: "Средний пример",
      statement: String.raw`Магнитный поток изменился с \(10\) Вб до \(4\) Вб за \(3\) с. Найдите модуль ЭДС.`,
      steps: [
        {
          text: String.raw`\(\mathcal{E}=|4-10|/3\).`,
          why: "Закон Фарадея.",
        },
        {
          text: String.raw`\(\mathcal{E}=2\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 В",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Магнитный поток изменился с \(8\) Вб до \(2\) Вб за \(2\) с. Найдите модуль ЭДС.`,
      steps: [
        {
          text: String.raw`\(\mathcal{E}=|2-8|/2\).`,
          why: "Закон Фарадея.",
        },
        {
          text: String.raw`\(\mathcal{E}=3\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 В",
    },
  ],

  problems: [
    {
      id: "phif-1",
      statement: String.raw`Магнитный поток через контур изменился с \(5\) Вб до \(3\) Вб за \(2\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(\mathcal{E}=|\Delta\Phi|/\Delta t\).`,
        "Ответ 1 В.",
      ],
      answer: "1 В",
      check: ["1", "1В", "1 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=1.` },
      ],
    },
    {
      id: "phif-2",
      statement: String.raw`Магнитный поток изменился с \(10\) Вб до \(4\) Вб за \(3\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(|4-10|/3\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=2.` },
      ],
    },
    {
      id: "phif-3",
      statement: String.raw`Магнитный поток изменился с \(8\) Вб до \(2\) Вб за \(2\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(|2-8|/2\).`,
        "Ответ 3 В.",
      ],
      answer: "3 В",
      check: ["3", "3В", "3 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=3.` },
      ],
    },
    {
      id: "phif-4",
      statement: String.raw`Магнитный поток изменился с \(6\) Вб до \(0\) за \(3\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(|0-6|/3\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=2.` },
      ],
    },
    {
      id: "phif-5",
      statement: String.raw`Магнитное поле \(2\) Тл проходит перпендикулярно через площадку \(3\) м². Найдите магнитный поток.`,
      hints: [
        String.raw`\(\Phi=BS\).`,
        "Ответ 6 Вб.",
      ],
      answer: "6 Вб",
      check: ["6", "6Вб", "6 Вб"],
      solution: [
        { t: "formula", latex: String.raw`\Phi=6.` },
      ],
    },
    {
      id: "phif-6",
      statement: String.raw`Магнитный поток изменился с \(4\) Вб до \(0\) за \(2\) с. Найдите модуль ЭДС.`,
      hints: [
        String.raw`\(|0-4|/2\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=2.` },
      ],
    },
    {
      id: "phif-7",
      statement: String.raw`Магнитный поток изменился с \(9\) Вб до \(3\) Вб за \(2\) с. Найдите модуль ЭДС.`,
      hints: [
        String.raw`\(|3-9|/2\).`,
        "Ответ 3 В.",
      ],
      answer: "3 В",
      check: ["3", "3В", "3 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=3.` },
      ],
    },
    {
      id: "phif-8",
      statement: String.raw`Магнитное поле \(3\) Тл проходит перпендикулярно через площадку \(2\) м². Найдите магнитный поток.`,
      hints: [
        String.raw`\(\Phi=3\cdot2\).`,
        "Ответ 6 Вб.",
      ],
      answer: "6 Вб",
      check: ["6", "6Вб", "6 Вб"],
      solution: [
        { t: "formula", latex: String.raw`\Phi=6.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают модуль изменения потока.",
    "Путают магнитный поток и ЭДС.",
    "Не учитывают число витков.",
    "Считают, что ЭДС зависит только от потока, а не от времени.",
    "Неверно применяют правило Ленца.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Магнитный поток", String.raw`\(\Phi=BS\cos\alpha\)`],
      ["Перпендикулярно", String.raw`\(\Phi=BS\)`],
      ["Закон Фарадея", String.raw`\(\mathcal{E}=-\Delta\Phi/\Delta t\)`],
      ["Модуль ЭДС", String.raw`\(\mathcal{E}=|\Delta\Phi|/\Delta t\)`],
      ["Для катушки", String.raw`\(\mathcal{E}=N|\Delta\Phi|/\Delta t\)`],
      ["Движущийся проводник", String.raw`\(\mathcal{E}=Bvl\)`],
      ["Изменение потока", String.raw`\(\Delta\Phi=\Phi_2-\Phi_1\)`],
      ["Единица потока", String.raw`\(1\ \mathrm{Wb}=1\ \mathrm{T\cdot m^2}\)`],
    ],
  },

  cards: [
    {
      id: "phif-card-1",
      front: "Магнитный поток?",
      back: "Φ = BS cos α.",
    },
    {
      id: "phif-card-2",
      front: "Закон Фарадея?",
      back: "ℰ = −ΔΦ/Δt.",
    },
    {
      id: "phif-card-3",
      front: "ЭДС в катушке?",
      back: "ℰ = N ΔΦ/Δt.",
    },
  ],

  related: ["phys-emi-lenz", "phys-emi-self", "phys-mag-ampere"],
};
