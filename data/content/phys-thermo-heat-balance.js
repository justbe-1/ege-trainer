/* ============================================================
   Тема «Уравнение теплового баланса».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-heat-balance",

  theory: [
    { t: "h", text: "Теплообмен" },
    {
      t: "definition",
      term: "Теплообмен",
      text: "Процесс передачи энергии от более нагретого тела к менее нагретому без совершения работы.",
    },
    {
      t: "law",
      title: "Уравнение теплового баланса",
      statement: "В замкнутой системе суммарное количество теплоты, отданное одними телами, равно количеству теплоты, полученному другими.",
      formula: String.raw`Q_{\mathrm{given}}=Q_{\mathrm{received}}`,
      conditions: "Замкнутая система, теплообмен без потерь.",
      meaning: "Энергия не исчезает, а переходит от одних тел к другим.",
    },
    {
      t: "formula",
      latex: String.raw`Q_{\mathrm{given}}=Q_{\mathrm{received}}`,
      caption: "Уравнение теплового баланса",
      variables: String.raw`\(Q_{\mathrm{given}}\) — отданная теплота, \(Q_{\mathrm{received}}\) — полученная.`,
      conditions: "Теплообмен.",
      example: String.raw`Горячая вода отдаёт теплоту холодной.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum Q_i=0`,
      caption: "Алгебраическая сумма",
      variables: String.raw`\(Q_i\) — теплоты тел с учётом знака.`,
      conditions: "Замкнутая система.",
      example: String.raw`Отданная теплота отрицательна, полученная положительна.`,
    },
    {
      t: "formula",
      latex: String.raw`c_1m_1(t_1-t)=c_2m_2(t-t_2)`,
      caption: "Смешивание двух жидкостей",
      variables: String.raw`\(t_1\) — температура горячей, \(t_2\) — холодной, \(t\) — конечная.`,
      conditions: "Без фазовых переходов.",
      example: String.raw`\(1\) кг при \(80^\circ\mathrm{C}\) и \(1\) кг при \(20^\circ\mathrm{C}\): \(t=50^\circ\mathrm{C}\).`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac{c_1m_1t_1+c_2m_2t_2}{c_1m_1+c_2m_2}`,
      caption: "Конечная температура",
      variables: String.raw`\(c_i\) — удельные теплоёмкости.`,
      conditions: "Смешивание без потерь.",
      example: String.raw`\(t=(4200\cdot1\cdot80+4200\cdot1\cdot20)/(8400)=50\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q=cm\Delta T`,
      caption: "Количество теплоты",
      variables: String.raw`\(c\) — удельная теплоёмкость.`,
      conditions: "Нагревание или охлаждение.",
      example: String.raw`\(Q=4200\cdot1\cdot30=126000\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`Q=\lambda m`,
      caption: "Теплота плавления",
      variables: String.raw`\(\lambda\) — удельная теплота плавления.`,
      conditions: "Плавление.",
      example: String.raw`\(Q=\lambda m\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q=Lm`,
      caption: "Теплота парообразования",
      variables: String.raw`\(L\) — удельная теплота парообразования.`,
      conditions: "Парообразование.",
      example: String.raw`\(Q=Lm\).`,
    },
    {
      t: "formula",
      latex: String.raw`c_1m_1(t_1-t)=c_2m_2(t-t_2)+Lm`,
      caption: "Смешивание с парообразованием",
      variables: String.raw`\(L\) — удельная теплота парообразования.`,
      conditions: "Часть воды испаряется.",
      example: String.raw`Теплота горячей воды идёт на нагрев и испарение.`,
    },
    {
      t: "formula",
      latex: String.raw`C_1(t_1-t)=C_2(t-t_2)`,
      caption: "Через теплоёмкости",
      variables: String.raw`\(C_i\) — теплоёмкости тел.`,
      conditions: "Смешивание.",
      example: String.raw`\(C=cm\).`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac{C_1t_1+C_2t_2}{C_1+C_2}`,
      caption: "Конечная температура",
      variables: String.raw`\(C_i\) — теплоёмкости.`,
      conditions: "Без фазовых переходов.",
      example: String.raw`Средневзвешенная температура.`,
    },
    {
      t: "law",
      title: "Теплообмен",
      statement: "При теплообмене энергия переходит от более горячего тела к более холодному до выравнивания температур.",
      formula: String.raw`Q_{\mathrm{given}}=Q_{\mathrm{received}}`,
      conditions: "Замкнутая система.",
      meaning: "Конечная температура устанавливается из баланса теплоты.",
    },
    {
      t: "derivation",
      title: "Конечная температура смеси",
      open: true,
      blocks: [
        { t: "p", text: "Горячая вода отдаёт: Q₁ = c₁m₁(t₁ − t)." },
        { t: "p", text: "Холодная получает: Q₂ = c₂m₂(t − t₂)." },
        { t: "formula", latex: String.raw`c_1m_1(t_1-t)=c_2m_2(t-t_2).` },
        { t: "formula", latex: String.raw`t=\frac{c_1m_1t_1+c_2m_2t_2}{c_1m_1+c_2m_2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Уравнение теплового баланса",
      statement: String.raw`\(Q_{\mathrm{given}}=Q_{\mathrm{received}}\).`,
      conditions: "Замкнутая система.",
      proof: [
        { t: "p", text: "В замкнутой системе энергия не исчезает." },
        { t: "p", text: "Отданная теплота равна полученной." },
      ],
    },
    {
      t: "svg",
      title: "Смешивание воды",
      caption: "Горячая вода отдаёт теплоту холодной до выравнивания температур.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Смешивание воды">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="90" y="80" width="120" height="120"/>
    <rect x="350" y="80" width="120" height="120"/>
    <line x1="210" y1="140" x2="350" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="120" y="235">горячая</text>
    <text x="380" y="235">холодная</text>
    <text x="250" y="130">Q</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Уравнение теплового баланса применяют при смешивании жидкостей, теплообмене тел и фазовых переходах. Отданная теплота равна полученной.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Горячая вода отдаёт тепло холодной, пока температуры не сравняются.",
    blocks: [
      {
        t: "p",
        text: "1 кг воды при 80 °C и 1 кг при 20 °C дают 50 °C.",
      },
      {
        t: "p",
        text: "Теплота горячей воды равна теплоте, полученной холодной.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Смешали \(1\) кг воды при \(80^\circ\mathrm{C}\) и \(1\) кг воды при \(20^\circ\mathrm{C}\). Найдите конечную температуру.`,
      steps: [
        {
          text: String.raw`\(t=(c_1m_1t_1+c_2m_2t_2)/(c_1m_1+c_2m_2)\).`,
          why: "Уравнение теплового баланса.",
        },
        {
          text: String.raw`\(t=(80+20)/2=50^\circ\mathrm{C}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "50 °C",
    },
    {
      title: "Средний пример",
      statement: String.raw`Смешали \(2\) кг воды при \(60^\circ\mathrm{C}\) и \(1\) кг воды при \(30^\circ\mathrm{C}\). Найдите конечную температуру.`,
      steps: [
        {
          text: String.raw`\(t=(2\cdot60+1\cdot30)/3\).`,
          why: "Уравнение теплового баланса.",
        },
        {
          text: String.raw`\(t=50^\circ\mathrm{C}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "50 °C",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Смешали \(1\) кг воды при \(100^\circ\mathrm{C}\) и \(2\) кг воды при \(20^\circ\mathrm{C}\). Найдите конечную температуру.`,
      steps: [
        {
          text: String.raw`\(t=(1\cdot100+2\cdot20)/3\).`,
          why: "Уравнение теплового баланса.",
        },
        {
          text: String.raw`\(t\approx46{,}7^\circ\mathrm{C}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "≈46,7 °C",
    },
  ],

  problems: [
    {
      id: "phtb-1",
      statement: String.raw`Смешали \(1\) кг воды при \(80^\circ\mathrm{C}\) и \(1\) кг воды при \(20^\circ\mathrm{C}\). Найдите конечную температуру.`,
      hints: [
        String.raw`\(t=(cmt_1+cmt_2)/(2cm)\).`,
        "Ответ 50 °C.",
      ],
      answer: "50 °C",
      check: ["50", "50°C", "50 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=50.` },
      ],
    },
    {
      id: "phtb-2",
      statement: String.raw`Смешали \(2\) кг воды при \(60^\circ\mathrm{C}\) и \(1\) кг воды при \(30^\circ\mathrm{C}\). Найдите конечную температуру.`,
      hints: [
        String.raw`\(t=(2\cdot60+1\cdot30)/3\).`,
        "Ответ 50 °C.",
      ],
      answer: "50 °C",
      check: ["50", "50°C", "50 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=50.` },
      ],
    },
    {
      id: "phtb-3",
      statement: String.raw`Смешали \(1\) кг воды при \(100^\circ\mathrm{C}\) и \(2\) кг воды при \(20^\circ\mathrm{C}\). Найдите конечную температуру.`,
      hints: [
        String.raw`\(t=(100+40)/3\).`,
        "Ответ ≈46,7 °C.",
      ],
      answer: "≈46,7 °C",
      check: ["46.7", "46,7", "46.7°C", "46,7 °C"],
      solution: [
        { t: "formula", latex: String.raw`t\approx46{,}7.` },
      ],
    },
    {
      id: "phtb-4",
      statement: String.raw`Смешали \(1\) кг воды при \(90^\circ\mathrm{C}\) и \(1\) кг воды при \(10^\circ\mathrm{C}\). Найдите конечную температуру.`,
      hints: [
        String.raw`\((90+10)/2\).`,
        "Ответ 50 °C.",
      ],
      answer: "50 °C",
      check: ["50", "50°C", "50 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=50.` },
      ],
    },
    {
      id: "phtb-5",
      statement: String.raw`Смешали \(2\) кг воды при \(80^\circ\mathrm{C}\) и \(3\) кг воды при \(30^\circ\mathrm{C}\). Найдите конечную температуру.`,
      hints: [
        String.raw`\(t=(2\cdot80+3\cdot30)/5\).`,
        "Ответ 50 °C.",
      ],
      answer: "50 °C",
      check: ["50", "50°C", "50 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=50.` },
      ],
    },
    {
      id: "phtb-6",
      statement: String.raw`Вода массой \(1\) кг остыла с \(80^\circ\mathrm{C}\) до \(50^\circ\mathrm{C}\) (\(c=4200\)). Какое количество теплоты она отдала?`,
      hints: [
        String.raw`\(Q=cm\Delta T\).`,
        String.raw`\(4200\cdot1\cdot30=126000\).`,
      ],
      answer: "126000 Дж",
      check: ["126000", "126000Дж", "126000 Дж"],
      solution: [
        { t: "formula", latex: String.raw`Q=126000.` },
      ],
    },
    {
      id: "phtb-7",
      statement: String.raw`Смешали \(1\) кг воды при \(100^\circ\mathrm{C}\) и \(1\) кг воды при \(0^\circ\mathrm{C}\). Найдите конечную температуру.`,
      hints: [
        String.raw`\((100+0)/2\).`,
        "Ответ 50 °C.",
      ],
      answer: "50 °C",
      check: ["50", "50°C", "50 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=50.` },
      ],
    },
    {
      id: "phtb-8",
      statement: String.raw`Смешали \(2\) кг воды при \(80^\circ\mathrm{C}\) и \(1\) кг воды при \(20^\circ\mathrm{C}\). Найдите конечную температуру.`,
      hints: [
        String.raw`\(t=(2\cdot80+1\cdot20)/3\).`,
        "Ответ 60 °C.",
      ],
      answer: "60 °C",
      check: ["60", "60°C", "60 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=60.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что конечная температура равна среднему арифметическому температур.",
    "Забывают учитывать массы и теплоёмкости.",
    "Путают отданную и полученную теплоту.",
    "Не учитывают фазовые переходы.",
    "Ошибаются в знаках теплоты.",
    "Не проверяют, что конечная температура между начальными.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Тепловой баланс", String.raw`\(Q_{\mathrm{given}}=Q_{\mathrm{received}}\)`],
      ["Сумма", String.raw`\(\sum Q_i=0\)`],
      ["Смешивание", String.raw`\(c_1m_1(t_1-t)=c_2m_2(t-t_2)\)`],
      ["Конечная температура", String.raw`\(t=(c_1m_1t_1+c_2m_2t_2)/(c_1m_1+c_2m_2)\)`],
      ["Теплота", String.raw`\(Q=cm\Delta T\)`],
      ["Плавление", String.raw`\(Q=\lambda m\)`],
      ["Парообразование", String.raw`\(Q=Lm\)`],
      ["Через теплоёмкости", String.raw`\(t=(C_1t_1+C_2t_2)/(C_1+C_2)\)`],
    ],
  },

  cards: [
    {
      id: "phtb-card-1",
      front: "Уравнение теплового баланса?",
      back: "Qотданное = Qполученное.",
    },
    {
      id: "phtb-card-2",
      front: "Конечная температура смеси?",
      back: "t = (c₁m₁t₁ + c₂m₂t₂)/(c₁m₁ + c₂m₂).",
    },
    {
      id: "phtb-card-3",
      front: "Отданная теплота?",
      back: "Q = cm(t₁ − t).",
    },
  ],

  related: ["phys-thermo-heat", "phys-thermo-transitions", "phys-thermo-first-law"],
};
