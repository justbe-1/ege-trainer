/* ============================================================
   Тема «Правило Ленца».
   Раздел: Электромагнитная индукция (физика).
   ============================================================ */

export default {
  id: "phys-emi-lenz",

  theory: [
    { t: "h", text: "Правило Ленца" },
    {
      t: "definition",
      term: "Правило Ленца",
      text: "Индукционный ток направлен так, что создаваемое им магнитное поле противодействует изменению магнитного потока, вызвавшего этот ток.",
    },
    {
      t: "law",
      title: "Правило Ленца",
      statement: "Индукционный ток противодействует изменению магнитного потока через контур.",
      formula: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}`,
      conditions: "Изменение магнитного потока.",
      meaning: "Знак минус в законе Фарадея отражает правило Ленца.",
    },
    {
      t: "formula",
      latex: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}`,
      caption: "Закон Фарадея с учётом знака",
      variables: String.raw`\(\Delta\Phi\) — изменение потока.`,
      conditions: "Контур.",
      example: String.raw`Знак минус связан с правилом Ленца.`,
    },
    {
      t: "formula",
      latex: String.raw`\Phi=BS\cos\alpha`,
      caption: "Магнитный поток",
      variables: String.raw`\(B\) — индукция, \(S\) — площадь, \(\alpha\) — угол.`,
      conditions: "Однородное поле.",
      example: String.raw`При увеличении B поток растёт.`,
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
      latex: String.raw`\mathcal{E}=N\frac{|\Delta\Phi|}{\Delta t}`,
      caption: "ЭДС в катушке",
      variables: String.raw`\(N\) — число витков.`,
      conditions: "Катушка.",
      example: String.raw`ЭДС пропорциональна числу витков.`,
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
      latex: String.raw`\Delta\Phi=\Phi_2-\Phi_1`,
      caption: "Изменение потока",
      variables: String.raw`\(\Phi_1,\Phi_2\) — потоки.`,
      conditions: "Контур.",
      example: String.raw`\(6-2=4\) Вб.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{Wb}=1\ \mathrm{T\cdot m^2}`,
      caption: "Единица потока",
      variables: String.raw`Вебер — единица потока.`,
      conditions: "СИ.",
      example: String.raw`Поток поля 1 Тл через 1 м².`,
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
      latex: String.raw`A=q\mathcal{E}`,
      caption: "Работа индукционного поля",
      variables: String.raw`\(q\) — заряд, \(\mathcal{E}\) — ЭДС.`,
      conditions: "Индукционный ток.",
      example: String.raw`Работа поля на заряд.`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac{\mathcal{E}}{R}`,
      caption: "Индукционный ток",
      variables: String.raw`\(R\) — сопротивление контура.`,
      conditions: "Замкнутый контур.",
      example: String.raw`Ток зависит от ЭДС и сопротивления.`,
    },
    {
      t: "law",
      title: "Закон Фарадея",
      statement: "ЭДС индукции равна скорости изменения магнитного потока с учётом знака.",
      formula: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}`,
      conditions: "Изменение потока.",
      meaning: "Индукционный ток противодействует изменению потока.",
    },
    {
      t: "derivation",
      title: "Правило Ленца",
      open: true,
      blocks: [
        { t: "p", text: "При увеличении потока индукционный ток создаёт поле против внешнего." },
        { t: "p", text: "При уменьшении потока индукционное поле поддерживает его." },
        { t: "formula", latex: String.raw`\mathcal{E}=-\frac{\Delta\Phi}{\Delta t}.` },
      ],
    },
    {
      t: "theorem",
      title: "Правило Ленца",
      statement: "Индукционный ток противодействует изменению магнитного потока.",
      conditions: "Изменение потока через контур.",
      proof: [
        { t: "p", text: "Индукционный ток создаёт собственное магнитное поле." },
        { t: "p", text: "Это поле направлено против изменения внешнего потока." },
      ],
    },
    {
      t: "svg",
      title: "Правило Ленца",
      caption: "При увеличении внешнего потока индукционное поле направлено навстречу.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Правило Ленца">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="140" r="80"/>
    <line x1="200" y1="100" x2="200" y2="180"/>
    <line x1="360" y1="100" x2="360" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="210" y="90">Φ</text>
    <text x="345" y="90">B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Правило Ленца определяет направление индукционного тока: он всегда противодействует причине, его вызвавшей. Это следствие закона сохранения энергии.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Индукционный ток «сопротивляется» переменам.",
    blocks: [
      {
        t: "p",
        text: "Если поток увеличивается, индукционный ток создаёт поле навстречу.",
      },
      {
        t: "p",
        text: "Если поток уменьшается — поддерживает его.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Магнитный поток через контур увеличивается. Как направлено индукционное поле?",
      steps: [
        {
          text: "По правилу Ленца ток противодействует изменению.",
          why: "Правило Ленца.",
        },
        {
          text: "Поле направлено против внешнего.",
          why: "Поток растёт.",
        },
      ],
      answer: "Против внешнего поля",
    },
    {
      title: "Средний пример",
      statement: "Магнитный поток через контур уменьшается. Как направлено индукционное поле?",
      steps: [
        {
          text: "Ток поддерживает убывающий поток.",
          why: "Правило Ленца.",
        },
        {
          text: "Поле совпадает с внешним.",
          why: "Поток уменьшается.",
        },
      ],
      answer: "Совпадает с внешним полем",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Магнитный поток изменился на \(4\) Вб за \(2\) с. Найдите модуль ЭДС индукции.`,
      steps: [
        {
          text: String.raw`\(\mathcal{E}=|\Delta\Phi|/\Delta t\).`,
          why: "Закон Фарадея.",
        },
        {
          text: String.raw`\(\mathcal{E}=2\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 В",
    },
  ],

  problems: [
    {
      id: "phil-1",
      statement: String.raw`Магнитный поток увеличился на \(4\) Вб за \(2\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(\mathcal{E}=|\Delta\Phi|/\Delta t\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=2.` },
      ],
    },
    {
      id: "phil-2",
      statement: String.raw`Магнитный поток уменьшился на \(6\) Вб за \(3\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(6/3\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=2.` },
      ],
    },
    {
      id: "phil-3",
      statement: String.raw`Магнитный поток изменился на \(10\) Вб за \(5\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(10/5\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=2.` },
      ],
    },
    {
      id: "phil-4",
      statement: String.raw`Магнитный поток изменился на \(12\) Вб за \(4\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(12/4\).`,
        "Ответ 3 В.",
      ],
      answer: "3 В",
      check: ["3", "3В", "3 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=3.` },
      ],
    },
    {
      id: "phil-5",
      statement: String.raw`Магнитный поток изменился на \(9\) Вб за \(3\) с. Найдите модуль ЭДС индукции.`,
      hints: [
        String.raw`\(9/3\).`,
        "Ответ 3 В.",
      ],
      answer: "3 В",
      check: ["3", "3В", "3 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=3.` },
      ],
    },
    {
      id: "phil-6",
      statement: "Магнитный поток через контур увеличивается. Как направлено индукционное поле?",
      hints: [
        "Против внешнего.",
        "Правило Ленца.",
      ],
      answer: "Против внешнего поля",
      check: ["против", "против внешнего", "навстречу"],
      solution: [
        { t: "p", text: "Индукционное поле направлено против внешнего." },
      ],
    },
    {
      id: "phil-7",
      statement: "Магнитный поток через контур уменьшается. Как направлено индукционное поле?",
      hints: [
        "Совпадает с внешним.",
        "Правило Ленца.",
      ],
      answer: "Совпадает с внешним полем",
      check: ["совпадает", "по направлению", "поддерживает"],
      solution: [
        { t: "p", text: "Индукционное поле совпадает с внешним." },
      ],
    },
    {
      id: "phil-8",
      statement: String.raw`Магнитный поток изменился на \(6\) Вб за \(2\) с. Найдите модуль ЭДС.`,
      hints: [
        String.raw`\(6/2\).`,
        "Ответ 3 В.",
      ],
      answer: "3 В",
      check: ["3", "3В", "3 В"],
      solution: [
        { t: "formula", latex: String.raw`\mathcal{E}=3.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что индукционный ток совпадает с изменением потока.",
    "Забывают, что при увеличении потока поле направлено против.",
    "Считают, что правило Ленца нарушает закон сохранения энергии.",
    "Путают направление поля и направление тока.",
    "Не учитывают знак в законе Фарадея.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Правило Ленца", "Ток противодействует изменению потока"],
      ["Закон Фарадея", String.raw`\(\mathcal{E}=-\Delta\Phi/\Delta t\)`],
      ["Магнитный поток", String.raw`\(\Phi=BS\cos\alpha\)`],
      ["Поле перпендикулярно", String.raw`\(\Phi=BS\)`],
      ["Катушка", String.raw`\(\mathcal{E}=N|\Delta\Phi|/\Delta t\)`],
      ["Движущийся проводник", String.raw`\(\mathcal{E}=Bvl\)`],
      ["Изменение потока", String.raw`\(\Delta\Phi=\Phi_2-\Phi_1\)`],
      ["Ток", String.raw`\(I=\mathcal{E}/R\)`],
    ],
  },

  cards: [
    {
      id: "phil-card-1",
      front: "Правило Ленца?",
      back: "Индукционный ток противодействует изменению потока.",
    },
    {
      id: "phil-card-2",
      front: "Поток увеличивается → индукционное поле?",
      back: "Направлено навстречу.",
    },
    {
      id: "phil-card-3",
      front: "Поток уменьшается → индукционное поле?",
      back: "Совпадает с внешним.",
    },
  ],

  related: ["phys-emi-faraday", "phys-emi-self", "phys-mag-particles"],
};
