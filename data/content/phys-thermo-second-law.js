/* ============================================================
   Тема «Второе начало термодинамики».
   Раздел: Термодинамика (физика).
   ============================================================ */

export default {
  id: "phys-thermo-second-law",

  theory: [
    { t: "h", text: "Второе начало термодинамики" },
    {
      t: "definition",
      term: "Второе начало термодинамики",
      text: "Закон, согласно которому теплота самопроизвольно переходит только от более нагретого тела к менее нагретому.",
    },
    {
      t: "law",
      title: "Второе начало термодинамики",
      statement: "В замкнутой системе энтропия не убывает: самопроизвольные процессы необратимы.",
      formula: String.raw`\Delta S\ge0`,
      conditions: "Замкнутая система.",
      meaning: "Теплота не может самопроизвольно переходить от холодного тела к горячему.",
    },
    {
      t: "formula",
      latex: String.raw`\Delta S\ge0`,
      caption: "Изменение энтропии",
      variables: String.raw`\(\Delta S\) — изменение энтропии.`,
      conditions: "Замкнутая система.",
      example: String.raw`В необратимых процессах энтропия растёт.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta S=\frac QT`,
      caption: "Изменение энтропии",
      variables: String.raw`\(Q\) — теплота, \(T\) — абсолютная температура.`,
      conditions: "Обратимый изотермический процесс.",
      example: String.raw`\(Q=4200\), \(T=300\): \(\Delta S=14\) Дж/К.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta S=\int\frac{\mathrm{d}Q}{T}`,
      caption: "Общее определение",
      variables: String.raw`\(\mathrm{d}Q\) — элементарная теплота.`,
      conditions: "Обратимый процесс.",
      example: String.raw`Интеграл по процессу.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta S=\sum\Delta S_i`,
      caption: "Суммарное изменение",
      variables: String.raw`\(\Delta S_i\) — изменения энтропии частей.`,
      conditions: "Система из частей.",
      example: String.raw`Сумма изменений энтропии.`,
    },
    { t: "h", text: "Необратимость и тепловые машины" },
    {
      t: "definition",
      term: "Необратимость",
      text: "Свойство процессов, которые самопроизвольно идут только в одном направлении.",
    },
    {
      t: "formula",
      latex: String.raw`\eta<1`,
      caption: "КПД тепловой машины",
      variables: String.raw`\(\eta\) — КПД.`,
      conditions: "Реальная тепловая машина.",
      example: String.raw`КПД всегда меньше 100%.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta_{\max}=1-\frac{T_2}{T_1}`,
      caption: "Максимальный КПД",
      variables: String.raw`\(T_1\) — температура нагревателя, \(T_2\) — холодильника.`,
      conditions: "Цикл Карно.",
      example: String.raw`\(T_1=600\), \(T_2=300\): \(\eta_{\max}=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q_1>0`,
      caption: "Теплота нагревателя",
      variables: String.raw`\(Q_1\) — теплота от нагревателя.`,
      conditions: "Тепловая машина.",
      example: String.raw`Нагреватель отдаёт теплоту.`,
    },
    {
      t: "formula",
      latex: String.raw`Q_2>0`,
      caption: "Теплота холодильника",
      variables: String.raw`\(Q_2\) — теплота, отданная холодильнику.`,
      conditions: "Тепловая машина.",
      example: String.raw`Часть теплоты передаётся холодильнику.`,
    },
    {
      t: "formula",
      latex: String.raw`T_1>T_2`,
      caption: "Температуры",
      variables: String.raw`\(T_1\) — нагреватель, \(T_2\) — холодильник.`,
      conditions: "Тепловая машина.",
      example: String.raw`Нагреватель горячее холодильника.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Q_1-Q_2`,
      caption: "Работа тепловой машины",
      variables: String.raw`\(A\) — работа за цикл.`,
      conditions: "Тепловая машина.",
      example: String.raw`Работа равна разности теплот.`,
    },
    {
      t: "law",
      title: "Необратимость",
      statement: "Все самопроизвольные процессы в природе необратимы; для возврата системы в исходное состояние требуется внешняя работа.",
      formula: String.raw`\Delta S\ge0`,
      conditions: "Замкнутая система.",
      meaning: "Энтропия характеризует меру необратимости.",
    },
    {
      t: "derivation",
      title: "Изменение энтропии",
      open: true,
      blocks: [
        { t: "p", text: "Для обратимого процесса при температуре T." },
        { t: "formula", latex: String.raw`\Delta S=\frac QT.` },
        { t: "p", text: "Для замкнутой системы ΔS ≥ 0." },
      ],
    },
    {
      t: "theorem",
      title: "Второе начало термодинамики",
      statement: String.raw`В замкнутой системе \(\Delta S\ge0\).`,
      conditions: "Замкнутая система.",
      proof: [
        { t: "p", text: "Самопроизвольный теплообмен идёт от горячего к холодному." },
        { t: "p", text: "Обратный процесс самопроизвольно невозможен." },
        { t: "p", text: "Следовательно, энтропия не убывает." },
      ],
    },
    {
      t: "svg",
      title: "Теплота от горячего к холодному",
      caption: "Самопроизвольный теплообмен направлен от горячего тела к холодному.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Теплота от горячего к холодному">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="90" y="80" width="120" height="120"/>
    <rect x="350" y="80" width="120" height="120"/>
    <line x1="210" y1="140" x2="350" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="110" y="235">T₁ — горячее</text>
    <text x="370" y="235">T₂ — холодное</text>
    <text x="250" y="130">Q</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Второе начало термодинамики утверждает необратимость самопроизвольных процессов. Энтропия замкнутой системы не убывает, а КПД тепловой машины всегда меньше единицы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Тепло само переходит от горячего к холодному, но никогда наоборот.",
    blocks: [
      {
        t: "p",
        text: "Чай остывает, а не нагревается сам.",
      },
      {
        t: "p",
        text: "КПД тепловой машины всегда меньше 100%.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Теплота \(4200\) Дж передана при температуре \(300\) К. Найдите изменение энтропии.`,
      steps: [
        {
          text: String.raw`\(\Delta S=Q/T\).`,
          why: "Формула энтропии.",
        },
        {
          text: String.raw`\(\Delta S=4200/300=14\) Дж/К.`,
          why: "Вычисление.",
        },
      ],
      answer: "14 Дж/К",
    },
    {
      title: "Средний пример",
      statement: String.raw`Температура нагревателя \(600\) К, холодильника \(300\) К. Найдите максимальный КПД.`,
      steps: [
        {
          text: String.raw`\(\eta_{\max}=1-T_2/T_1\).`,
          why: "Формула Карно.",
        },
        {
          text: String.raw`\(\eta_{\max}=1-300/600=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Теплота \(8400\) Дж передана при температуре \(300\) К. Найдите изменение энтропии.`,
      steps: [
        {
          text: String.raw`\(\Delta S=8400/300\).`,
          why: "Формула энтропии.",
        },
        {
          text: String.raw`\(\Delta S=28\) Дж/К.`,
          why: "Вычисление.",
        },
      ],
      answer: "28 Дж/К",
    },
  ],

  problems: [
    {
      id: "phtsl-1",
      statement: String.raw`Теплота \(4200\) Дж передана при температуре \(300\) К. Найдите изменение энтропии.`,
      hints: [
        String.raw`\(\Delta S=Q/T\).`,
        "Ответ 14 Дж/К.",
      ],
      answer: "14 Дж/К",
      check: ["14", "14Дж/К", "14 Дж/К"],
      solution: [
        { t: "formula", latex: String.raw`\Delta S=14.` },
      ],
    },
    {
      id: "phtsl-2",
      statement: String.raw`Теплота \(8400\) Дж передана при температуре \(300\) К. Найдите изменение энтропии.`,
      hints: [
        String.raw`\(\Delta S=8400/300\).`,
        "Ответ 28 Дж/К.",
      ],
      answer: "28 Дж/К",
      check: ["28", "28Дж/К", "28 Дж/К"],
      solution: [
        { t: "formula", latex: String.raw`\Delta S=28.` },
      ],
    },
    {
      id: "phtsl-3",
      statement: String.raw`Температура нагревателя \(600\) К, холодильника \(300\) К. Найдите максимальный КПД.`,
      hints: [
        String.raw`\(\eta_{\max}=1-T_2/T_1\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5", "50", "50%"],
      solution: [
        { t: "formula", latex: String.raw`\eta_{\max}=0{,}5.` },
      ],
    },
    {
      id: "phtsl-4",
      statement: String.raw`Температура нагревателя \(800\) К, холодильника \(400\) К. Найдите максимальный КПД.`,
      hints: [
        String.raw`\(\eta_{\max}=1-400/800\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5", "50", "50%"],
      solution: [
        { t: "formula", latex: String.raw`\eta_{\max}=0{,}5.` },
      ],
    },
    {
      id: "phtsl-5",
      statement: String.raw`Температура нагревателя \(600\) К, холодильника \(200\) К. Найдите максимальный КПД.`,
      hints: [
        String.raw`\(\eta_{\max}=1-200/600\).`,
        "Ответ ≈0,667.",
      ],
      answer: "≈0,667",
      check: ["0.667", "0,667", "66.7", "66,7"],
      solution: [
        { t: "formula", latex: String.raw`\eta_{\max}\approx0{,}667.` },
      ],
    },
    {
      id: "phtsl-6",
      statement: String.raw`Теплота \(1000\) Дж передана при температуре \(500\) К. Найдите изменение энтропии.`,
      hints: [
        String.raw`\(\Delta S=1000/500\).`,
        "Ответ 2 Дж/К.",
      ],
      answer: "2 Дж/К",
      check: ["2", "2Дж/К", "2 Дж/К"],
      solution: [
        { t: "formula", latex: String.raw`\Delta S=2.` },
      ],
    },
    {
      id: "phtsl-7",
      statement: "Что можно сказать об изменении энтропии замкнутой системы?",
      hints: [
        "Энтропия не убывает.",
        "ΔS ≥ 0.",
      ],
      answer: "Энтропия не убывает",
      check: ["не убывает", "ΔS≥0", "delta s >= 0", "растёт"],
      solution: [
        { t: "p", text: "В замкнутой системе ΔS ≥ 0." },
      ],
    },
    {
      id: "phtsl-8",
      statement: String.raw`Температура нагревателя \(500\) К, холодильника \(250\) К. Найдите максимальный КПД.`,
      hints: [
        String.raw`\(\eta_{\max}=1-250/500\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5", "50", "50%"],
      solution: [
        { t: "formula", latex: String.raw`\eta_{\max}=0{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что теплота самопроизвольно переходит от холодного тела к горячему.",
    "Считают, что КПД тепловой машины может быть равен 100%.",
    "Путают энтропию и внутреннюю энергию.",
    "Не учитывают, что ΔS ≥ 0 для замкнутой системы.",
    "Ошибаются в температурах нагревателя и холодильника.",
    "Считают все процессы обратимыми.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энтропия замкнутой системы", String.raw`\(\Delta S\ge0\)`],
      ["Изменение энтропии", String.raw`\(\Delta S=Q/T\)`],
      ["Общее определение", String.raw`\(\Delta S=\int \mathrm{d}Q/T\)`],
      ["Сумма", String.raw`\(\Delta S=\sum\Delta S_i\)`],
      ["КПД", String.raw`\(\eta<1\)`],
      ["Максимальный КПД", String.raw`\(\eta_{\max}=1-T_2/T_1\)`],
      ["Работа машины", String.raw`\(A=Q_1-Q_2\)`],
      ["Температуры", String.raw`\(T_1>T_2\)`],
    ],
  },

  cards: [
    {
      id: "phtsl-card-1",
      front: "Второе начало термодинамики?",
      back: "Теплота самопроизвольно переходит от горячего к холодному; ΔS ≥ 0.",
    },
    {
      id: "phtsl-card-2",
      front: "Изменение энтропии?",
      back: "ΔS = Q/T.",
    },
    {
      id: "phtsl-card-3",
      front: "Максимальный КПД?",
      back: "ηmax = 1 − T₂/T₁.",
    },
  ],

  related: ["phys-thermo-first-law", "phys-thermo-cycles", "phys-thermo-carnot"],
};
