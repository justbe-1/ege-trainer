/* ============================================================
   Тема «Задачи на смеси, сплавы и растворы».
   Раздел: Текстовые задачи (математика).
   ============================================================ */

export default {
  id: "math-word-mixtures",

  theory: [
    { t: "h", text: "Концентрация" },
    {
      t: "definition",
      term: "Концентрация",
      text: String.raw`Отношение массы растворённого вещества к массе всего раствора: \(c=m_1/m\).`,
    },
    {
      t: "formula",
      latex: String.raw`c=\frac{m_1}{m}`,
      caption: "Концентрация",
      variables: String.raw`\(m_1\) — масса вещества, \(m\) — масса раствора.`,
      conditions: String.raw`\(m>0\).`,
      example: String.raw`30 г соли в 200 г раствора: \(c=0{,}15\).`,
    },
    {
      t: "formula",
      latex: String.raw`m_1=cm`,
      caption: "Масса вещества",
      variables: String.raw`\(c\) — концентрация, \(m\) — масса раствора.`,
      conditions: "Из определения концентрации.",
      example: String.raw`\(500\cdot0{,}2=100\) г.`,
    },
    {
      t: "formula",
      latex: String.raw`m=\frac{m_1}{c}`,
      caption: "Масса раствора",
      variables: String.raw`\(m_1\) — масса вещества, \(c\) — концентрация.`,
      conditions: String.raw`\(c>0\).`,
      example: String.raw`\(60/0{,}2=300\) г.`,
    },
    {
      t: "formula",
      latex: String.raw`p=100c`,
      caption: "Концентрация в процентах",
      variables: String.raw`\(p\) — процент, \(c\) — доля.`,
      conditions: "Для записи в процентах.",
      example: String.raw`\(c=0{,}15\): \(p=15\%\).`,
    },
    { t: "h", text: "Смешивание растворов и сплавов" },
    {
      t: "formula",
      latex: String.raw`m_{\mathrm{mix}}=m_1+m_2`,
      caption: "Масса смеси",
      variables: String.raw`\(m_1,m_2\) — массы частей.`,
      conditions: "При смешивании массы складываются.",
      example: String.raw`\(100+200=300\) г.`,
    },
    {
      t: "formula",
      latex: String.raw`m_{\mathrm{solute}}=c_1m_1+c_2m_2`,
      caption: "Масса вещества в смеси",
      variables: String.raw`\(c_1,c_2\) — концентрации.`,
      conditions: "Масса вещества сохраняется.",
      example: String.raw`\(100\cdot0{,}1+200\cdot0{,}25=60\) г.`,
    },
    {
      t: "formula",
      latex: String.raw`c_{\mathrm{mix}}=\frac{c_1m_1+c_2m_2}{m_1+m_2}`,
      caption: "Концентрация смеси",
      variables: String.raw`\(c_1,c_2\) — концентрации, \(m_1,m_2\) — массы.`,
      conditions: "Два раствора.",
      example: String.raw`\((10+50)/300=0{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`c_{\mathrm{new}}=\frac{c_1m_1}{m_1+m_{\mathrm{water}}}`,
      caption: "Разбавление водой",
      variables: String.raw`\(m_{\mathrm{water}}\) — добавленная вода.`,
      conditions: "Масса вещества не меняется.",
      example: String.raw`\(60/300=0{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`c_{\mathrm{new}}=\frac{c_1m_1+m_{\mathrm{pure}}}{m_1+m_{\mathrm{pure}}}`,
      caption: "Добавление чистого вещества",
      variables: String.raw`\(m_{\mathrm{pure}}\) — добавленное вещество.`,
      conditions: "Добавляют вещество без растворителя.",
      example: String.raw`\((20+50)/250=0{,}28\).`,
    },
    {
      t: "formula",
      latex: String.raw`c_1m_1=c_2m_2`,
      caption: "Сохранение вещества",
      variables: String.raw`\(c_1,m_1\) — исходные; \(c_2,m_2\) — после разбавления.`,
      conditions: "Добавляется только растворитель.",
      example: String.raw`\(0{,}3\cdot200=0{,}2\cdot300\).`,
    },
    {
      t: "theorem",
      title: "Определение концентрации",
      statement: String.raw`\(c=m_1/m\).`,
      conditions: "Раствор или сплав.",
      proof: [
        { t: "p", text: "Концентрация — доля вещества в общей массе." },
      ],
    },
    {
      t: "theorem",
      title: "Концентрация смеси",
      statement: String.raw`\(c_{\mathrm{mix}}=\frac{c_1m_1+c_2m_2}{m_1+m_2}\).`,
      conditions: "Смешиваются два раствора.",
      proof: [
        { t: "p", text: "Масса вещества в смеси равна сумме масс вещества в частях." },
        { t: "p", text: "Масса смеси равна сумме масс частей." },
        { t: "p", text: "Деление даёт формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Сохранение растворённого вещества",
      statement: String.raw`При разбавлении водой \(c_1m_1=c_2m_2\).`,
      conditions: "Добавляется только вода.",
      proof: [
        { t: "p", text: "Масса вещества не изменяется." },
        { t: "p", text: "Значит, произведение концентрации на массу раствора сохраняется." },
      ],
    },
    {
      t: "svg",
      title: "Смешивание растворов",
      caption: "Массы вещества складываются, массы растворов — тоже.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Смешивание растворов">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="80" y="120" width="120" height="120" rx="10"/>
    <rect x="240" y="120" width="120" height="120" rx="10"/>
    <rect x="400" y="140" width="100" height="120" rx="10"/>
    <line x1="140" y1="120" x2="140" y2="240"/>
    <line x1="300" y1="120" x2="300" y2="240"/>
    <line x1="450" y1="140" x2="450" y2="260"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="95" y="105">10%</text>
    <text x="255" y="105">25%</text>
    <text x="415" y="125">смесь</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "В задачах на смеси важно отдельно считать массу вещества и массу раствора. При смешивании эти массы складываются; при разбавлении масса вещества сохраняется.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Концентрация — это доля вещества в растворе. При смешивании складываем массу вещества и массу раствора.",
    blocks: [
      {
        t: "p",
        text: "20%-й раствор: в 100 г раствора 20 г вещества. В 500 г — 100 г.",
      },
      {
        t: "p",
        text: "Смешали 100 г 10% и 200 г 25% — вещества 10 + 50 = 60 г, раствора 300 г, концентрация 20%.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "В 200 г раствора содержится 30 г соли. Найдите концентрацию в процентах.",
      steps: [
        {
          text: String.raw`\(c=\frac{30}{200}=0{,}15\).`,
          why: "Определение концентрации.",
        },
        {
          text: String.raw`\(p=15\%\).`,
          why: "Перевод в проценты.",
        },
      ],
      answer: "15%",
    },
    {
      title: "Средний пример",
      statement: "Сколько граммов соли содержится в 500 г 20%-го раствора?",
      steps: [
        {
          text: String.raw`\(c=0{,}2\).`,
          why: "Проценты в долю.",
        },
        {
          text: String.raw`\(m_1=0{,}2\cdot500=100\) г.`,
          why: "Масса вещества.",
        },
      ],
      answer: "100 г",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Смешали 100 г 10%-го и 200 г 25%-го раствора. Найдите концентрацию полученной смеси.",
      steps: [
        {
          text: String.raw`Масса вещества: \(100\cdot0{,}1+200\cdot0{,}25=60\) г.`,
          why: "Сумма масс вещества.",
        },
        {
          text: String.raw`Масса смеси: \(300\) г, \(c=60/300=0{,}2=20\%\).`,
          why: "Формула концентрации смеси.",
        },
      ],
      answer: "20%",
    },
  ],

  problems: [
    {
      id: "mix-1",
      statement: "В 200 г раствора содержится 30 г соли. Найдите концентрацию раствора в процентах.",
      hints: [
        String.raw`\(30/200\).`,
        "Ответ 15%.",
      ],
      answer: "15%",
      check: ["15", "15%", "15 %"],
      solution: [
        { t: "formula", latex: String.raw`c=15\%.` },
      ],
    },
    {
      id: "mix-2",
      statement: "Сколько граммов соли содержится в 500 г 20%-го раствора?",
      hints: [
        String.raw`\(0{,}2\cdot500\).`,
        "Ответ 100 г.",
      ],
      answer: "100 г",
      check: ["100", "100г", "100 г"],
      solution: [
        { t: "formula", latex: String.raw`m_1=100.` },
      ],
    },
    {
      id: "mix-3",
      statement: "Смешали 100 г 10%-го и 200 г 25%-го раствора. Сколько граммов соли в полученной смеси?",
      hints: [
        String.raw`\(100\cdot0{,}1+200\cdot0{,}25\).`,
        "Ответ 60 г.",
      ],
      answer: "60 г",
      check: ["60", "60г", "60 г"],
      solution: [
        { t: "formula", latex: String.raw`m_1=60.` },
      ],
    },
    {
      id: "mix-4",
      statement: "Сколько граммов воды надо добавить к 200 г 30%-го раствора, чтобы получить 20%-й раствор?",
      hints: [
        "Соли 60 г.",
        String.raw`\(60/0{,}2=300\), добавить 100 г.`,
      ],
      answer: "100 г",
      check: ["100", "100г", "100 г"],
      solution: [
        { t: "formula", latex: String.raw`m_{\mathrm{water}}=100.` },
      ],
    },
    {
      id: "mix-5",
      statement: "В сплаве содержится 15% меди. Сколько граммов меди в 400 г сплава?",
      hints: [
        String.raw`\(400\cdot0{,}15\).`,
        "Ответ 60 г.",
      ],
      answer: "60 г",
      check: ["60", "60г", "60 г"],
      solution: [
        { t: "formula", latex: String.raw`m=60.` },
      ],
    },
    {
      id: "mix-6",
      statement: "Смешали 300 г 20%-го и 200 г 50%-го раствора. Найдите концентрацию смеси в процентах.",
      hints: [
        String.raw`Вещества \(60+100=160\) г, масса 500 г.`,
        String.raw`\(160/500=0{,}32=32\%\).`,
      ],
      answer: "32%",
      check: ["32", "32%", "32 %"],
      solution: [
        { t: "formula", latex: String.raw`c=32\%.` },
      ],
    },
    {
      id: "mix-7",
      statement: "К 200 г 10%-го раствора добавили 50 г соли. Найдите концентрацию нового раствора в процентах.",
      hints: [
        String.raw`Было 20 г соли, стало 70 г, масса 250 г.`,
        String.raw`\(70/250=0{,}28=28\%\).`,
      ],
      answer: "28%",
      check: ["28", "28%", "28 %"],
      solution: [
        { t: "formula", latex: String.raw`c=28\%.` },
      ],
    },
    {
      id: "mix-8",
      statement: "К 400 г 20%-го раствора добавили 100 г воды. Найдите концентрацию нового раствора в процентах.",
      hints: [
        "Соли 80 г, масса 500 г.",
        String.raw`\(80/500=0{,}16=16\%\).`,
      ],
      answer: "16%",
      check: ["16", "16%", "16 %"],
      solution: [
        { t: "formula", latex: String.raw`c=16\%.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают концентрации вместо масс вещества.",
    "Забывают, что при смешивании складываются и массы растворов.",
    "Считают, что при разбавлении меняется масса растворённого вещества.",
    "Путают массу вещества и массу раствора.",
    "Ошибаются в переводе процентов в долю.",
    "Не учитывают добавленную воду или чистое вещество в общей массе.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Концентрация", String.raw`\(c=m_1/m\)`],
      ["Масса вещества", String.raw`\(m_1=cm\)`],
      ["Масса раствора", String.raw`\(m=m_1/c\)`],
      ["Проценты", String.raw`\(p=100c\)`],
      ["Масса смеси", String.raw`\(m_1+m_2\)`],
      ["Вещество в смеси", String.raw`\(c_1m_1+c_2m_2\)`],
      ["Концентрация смеси", String.raw`\(\frac{c_1m_1+c_2m_2}{m_1+m_2}\)`],
      ["Разбавление", String.raw`\(\frac{c_1m_1}{m_1+m_{\mathrm{water}}}\)`],
      ["Сохранение вещества", String.raw`\(c_1m_1=c_2m_2\)`],
    ],
  },

  cards: [
    {
      id: "mix-card-1",
      front: "Концентрация раствора?",
      back: "Масса вещества / масса раствора.",
    },
    {
      id: "mix-card-2",
      front: String.raw`20% — это какая доля?`,
      back: String.raw`\(0{,}2=1/5\).`,
    },
    {
      id: "mix-card-3",
      front: "Масса вещества в растворе?",
      back: "Концентрация × масса раствора.",
    },
  ],

  related: ["math-word-percent", "math-comp-fractions", "math-eq-rational"],
};
