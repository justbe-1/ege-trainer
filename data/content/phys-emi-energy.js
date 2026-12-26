/* ============================================================
   Тема «Энергия магнитного поля».
   Раздел: Электромагнитная индукция (физика).
   ============================================================ */

export default {
  id: "phys-emi-energy",

  theory: [
    { t: "h", text: "Энергия магнитного поля" },
    {
      t: "definition",
      term: "Энергия магнитного поля",
      text: "Энергия, сосредоточенная в магнитном поле катушки с током.",
    },
    {
      t: "law",
      title: "Энергия магнитного поля",
      statement: "Энергия магнитного поля катушки пропорциональна её индуктивности и квадрату силы тока.",
      formula: String.raw`W=\frac{LI^2}{2}`,
      conditions: "Катушка с током.",
      meaning: "Энергия магнитного поля зависит от тока и индуктивности.",
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{LI^2}{2}`,
      caption: "Энергия магнитного поля",
      variables: String.raw`\(L\) — индуктивность, \(I\) — сила тока.`,
      conditions: "Катушка.",
      example: String.raw`\(L=2\), \(I=3\): \(W=9\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{\Phi I}{2}`,
      caption: "Через поток и ток",
      variables: String.raw`\(\Phi\) — магнитный поток.`,
      conditions: "Катушка.",
      example: String.raw`\(\Phi=6\), \(I=3\): \(W=9\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{\Phi^2}{2L}`,
      caption: "Через поток и индуктивность",
      variables: String.raw`\(\Phi\) — поток, \(L\) — индуктивность.`,
      conditions: "Катушка.",
      example: String.raw`\(\Phi=6\), \(L=2\): \(W=9\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`L=\frac{2W}{I^2}`,
      caption: "Индуктивность",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Катушка.",
      example: String.raw`\(W=9\), \(I=3\): \(L=2\) Гн.`,
    },
    {
      t: "formula",
      latex: String.raw`I=\sqrt{\frac{2W}{L}}`,
      caption: "Сила тока",
      variables: String.raw`\(W\) — энергия.`,
      conditions: "Катушка.",
      example: String.raw`\(W=2\), \(L=4\): \(I=1\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`\Phi=LI`,
      caption: "Магнитный поток",
      variables: String.raw`\(L\) — индуктивность, \(I\) — ток.`,
      conditions: "Катушка.",
      example: String.raw`\(L=2\), \(I=3\): \(\Phi=6\) Вб.`,
    },
    { t: "h", text: "Плотность энергии" },
    {
      t: "definition",
      term: "Объёмная плотность энергии",
      text: "Энергия магнитного поля, приходящаяся на единицу объёма.",
    },
    {
      t: "formula",
      latex: String.raw`w=\frac{B^2}{2\mu_0}`,
      caption: "Плотность энергии в вакууме",
      variables: String.raw`\(B\) — индукция, \(\mu_0\) — магнитная постоянная.`,
      conditions: "Вакуум.",
      example: String.raw`\(w=B^2/(2\mu_0)\).`,
    },
    {
      t: "formula",
      latex: String.raw`w=\frac{B^2}{2\mu_0\mu}`,
      caption: "Плотность энергии в среде",
      variables: String.raw`\(\mu\) — магнитная проницаемость среды.`,
      conditions: "Среда.",
      example: String.raw`Энергия поля в среде.`,
    },
    {
      t: "formula",
      latex: String.raw`W=wV`,
      caption: "Энергия через плотность",
      variables: String.raw`\(V\) — объём поля.`,
      conditions: "Однородное поле.",
      example: String.raw`Энергия поля в объёме.`,
    },
    {
      t: "formula",
      latex: String.raw`\mu_0=4\pi\cdot10^{-7}`,
      caption: "Магнитная постоянная",
      variables: String.raw`\(\mu_0\) — магнитная постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(\mu_0\approx4\pi\cdot10^{-7}\) Гн/м.`,
    },
    {
      t: "law",
      title: "Плотность энергии",
      statement: "Объёмная плотность энергии магнитного поля пропорциональна квадрату магнитной индукции.",
      formula: String.raw`w=\frac{B^2}{2\mu_0}`,
      conditions: "Вакуум.",
      meaning: "Энергия распределена в пространстве, где есть поле.",
    },
    {
      t: "derivation",
      title: "Энергия магнитного поля",
      open: true,
      blocks: [
        { t: "p", text: "При увеличении тока от 0 до I поле совершает работу." },
        { t: "p", text: "ЭДС самоиндукции пропорциональна скорости изменения тока." },
        { t: "formula", latex: String.raw`W=\frac{LI^2}{2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Энергия магнитного поля",
      statement: String.raw`\(W=LI^2/2\).`,
      conditions: "Катушка с током.",
      proof: [
        { t: "p", text: "Энергия равна работе по созданию тока." },
        { t: "p", text: "Работа пропорциональна L и I²." },
      ],
    },
    {
      t: "svg",
      title: "Магнитное поле катушки",
      caption: "Энергия сосредоточена в магнитном поле катушки с током.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Магнитное поле катушки">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <path d="M 160 140 Q 180 90 200 140 Q 220 90 240 140 Q 260 90 280 140 Q 300 90 320 140"/>
    <line x1="120" y1="140" x2="160" y2="140"/>
    <line x1="320" y1="140" x2="380" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="250" y="110">W</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Энергия магнитного поля катушки равна LI²/2. Плотность энергии поля определяется индукцией и магнитной проницаемостью среды.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Катушка с током хранит энергию в магнитном поле.",
    blocks: [
      {
        t: "p",
        text: "Энергия катушки: W = LI²/2.",
      },
      {
        t: "p",
        text: "При увеличении тока энергия растёт.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Индуктивность \(2\) Гн, сила тока \(3\) А. Найдите энергию магнитного поля.`,
      steps: [
        {
          text: String.raw`\(W=LI^2/2\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(W=2\cdot9/2=9\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "9 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Магнитный поток \(6\) Вб, сила тока \(3\) А. Найдите энергию.`,
      steps: [
        {
          text: String.raw`\(W=\Phi I/2\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(W=6\cdot3/2=9\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "9 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Магнитный поток \(6\) Вб, индуктивность \(2\) Гн. Найдите энергию.`,
      steps: [
        {
          text: String.raw`\(W=\Phi^2/(2L)\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(W=36/4=9\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "9 Дж",
    },
  ],

  problems: [
    {
      id: "phemie-1",
      statement: String.raw`Индуктивность \(2\) Гн, сила тока \(3\) А. Найдите энергию магнитного поля.`,
      hints: [
        String.raw`\(W=LI^2/2\).`,
        "Ответ 9 Дж.",
      ],
      answer: "9 Дж",
      check: ["9", "9Дж", "9 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=9.` },
      ],
    },
    {
      id: "phemie-2",
      statement: String.raw`Магнитный поток \(6\) Вб, сила тока \(3\) А. Найдите энергию.`,
      hints: [
        String.raw`\(W=\Phi I/2\).`,
        "Ответ 9 Дж.",
      ],
      answer: "9 Дж",
      check: ["9", "9Дж", "9 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=9.` },
      ],
    },
    {
      id: "phemie-3",
      statement: String.raw`Магнитный поток \(6\) Вб, индуктивность \(2\) Гн. Найдите энергию.`,
      hints: [
        String.raw`\(W=\Phi^2/(2L)\).`,
        "Ответ 9 Дж.",
      ],
      answer: "9 Дж",
      check: ["9", "9Дж", "9 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=9.` },
      ],
    },
    {
      id: "phemie-4",
      statement: String.raw`Индуктивность \(2\) Гн, сила тока \(4\) А. Найдите энергию.`,
      hints: [
        String.raw`\(2\cdot16/2\).`,
        "Ответ 16 Дж.",
      ],
      answer: "16 Дж",
      check: ["16", "16Дж", "16 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=16.` },
      ],
    },
    {
      id: "phemie-5",
      statement: String.raw`Магнитный поток \(4\) Вб, сила тока \(2\) А. Найдите энергию.`,
      hints: [
        String.raw`\(4\cdot2/2\).`,
        "Ответ 4 Дж.",
      ],
      answer: "4 Дж",
      check: ["4", "4Дж", "4 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=4.` },
      ],
    },
    {
      id: "phemie-6",
      statement: String.raw`Энергия \(2\) Дж, индуктивность \(4\) Гн. Найдите силу тока.`,
      hints: [
        String.raw`\(I=\sqrt{2W/L}\).`,
        "Ответ 1 А.",
      ],
      answer: "1 А",
      check: ["1", "1А", "1 А"],
      solution: [
        { t: "formula", latex: String.raw`I=1.` },
      ],
    },
    {
      id: "phemie-7",
      statement: String.raw`Энергия \(2\) Дж, магнитный поток \(4\) Вб. Найдите индуктивность.`,
      hints: [
        String.raw`\(L=\Phi^2/(2W)\).`,
        "Ответ 4 Гн.",
      ],
      answer: "4 Гн",
      check: ["4", "4Гн", "4 Гн"],
      solution: [
        { t: "formula", latex: String.raw`L=4.` },
      ],
    },
    {
      id: "phemie-8",
      statement: String.raw`Индуктивность \(5\) Гн, сила тока \(2\) А. Найдите энергию.`,
      hints: [
        String.raw`\(5\cdot4/2\).`,
        "Ответ 10 Дж.",
      ],
      answer: "10 Дж",
      check: ["10", "10Дж", "10 Дж"],
      solution: [
        { t: "formula", latex: String.raw`W=10.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают коэффициент 1/2.",
    "Путают индуктивность и поток.",
    "Неверно применяют формулу через поток.",
    "Считают, что энергия зависит от напряжения.",
    "Путают плотность энергии и энергию.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия катушки", String.raw`\(W=LI^2/2\)`],
      ["Через поток и ток", String.raw`\(W=\Phi I/2\)`],
      ["Через поток и L", String.raw`\(W=\Phi^2/(2L)\)`],
      ["Индуктивность", String.raw`\(L=2W/I^2\)`],
      ["Ток", String.raw`\(I=\sqrt{2W/L}\)`],
      ["Плотность энергии", String.raw`\(w=B^2/(2\mu_0)\)`],
      ["В среде", String.raw`\(w=B^2/(2\mu_0\mu)\)`],
      ["Через объём", String.raw`\(W=wV\)`],
    ],
  },

  cards: [
    {
      id: "phemie-card-1",
      front: "Энергия магнитного поля?",
      back: "W = LI²/2.",
    },
    {
      id: "phemie-card-2",
      front: "Плотность энергии поля?",
      back: "w = B²/(2μ₀).",
    },
    {
      id: "phemie-card-3",
      front: "Энергия через поток и ток?",
      back: "W = ΦI/2.",
    },
  ],

  related: ["phys-emi-self", "phys-emi-faraday", "phys-mag-field"],
};
