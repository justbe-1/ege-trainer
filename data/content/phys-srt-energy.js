/* ============================================================
   Тема «Релятивистские импульс и энергия».
   Раздел: Специальная теория относительности (физика).
   ============================================================ */

export default {
  id: "phys-srt-energy",

  theory: [
    { t: "h", text: "Энергия покоя" },
    {
      t: "definition",
      term: "Энергия покоя",
      text: "Энергия тела, находящегося в покое, равная произведению его массы на квадрат скорости света.",
    },
    {
      t: "law",
      title: "Энергия покоя",
      statement: "Энергия покоя тела равна произведению его массы на квадрат скорости света.",
      formula: String.raw`E_0=mc^2`,
      conditions: "Тело в покое.",
      meaning: "Масса и энергия связаны.",
    },
    {
      t: "formula",
      latex: String.raw`E_0=mc^2`,
      caption: "Энергия покоя",
      variables: String.raw`\(m\) — масса, \(c\) — скорость света.`,
      conditions: "Покой.",
      example: String.raw`\(m=2\) кг: \(E_0=1{,}8\cdot10^{17}\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\gamma mc^2`,
      caption: "Полная энергия",
      variables: String.raw`\(\gamma\) — релятивистский множитель.`,
      conditions: "СТО.",
      example: String.raw`\(E=\gamma E_0\).`,
    },
    {
      t: "formula",
      latex: String.raw`E^2=p^2c^2+m^2c^4`,
      caption: "Связь энергии и импульса",
      variables: String.raw`\(p\) — импульс.`,
      conditions: "СТО.",
      example: String.raw`\(E^2=p^2c^2+m^2c^4\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\gamma mv`,
      caption: "Релятивистский импульс",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`Импульс растёт быстрее, чем mv.`,
    },
    {
      t: "formula",
      latex: String.raw`E=E_0+K`,
      caption: "Полная энергия и кинетическая",
      variables: String.raw`\(K\) — кинетическая энергия.`,
      conditions: "СТО.",
      example: String.raw`\(K=E-E_0\).`,
    },
    {
      t: "formula",
      latex: String.raw`K=(\gamma-1)mc^2`,
      caption: "Кинетическая энергия",
      variables: String.raw`\(\gamma\) — множитель.`,
      conditions: "СТО.",
      example: String.raw`\(K=(\gamma-1)E_0\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=pc`,
      caption: "Энергия безмассовой частицы",
      variables: String.raw`\(p\) — импульс.`,
      conditions: "Безмассовая частица.",
      example: String.raw`Для фотона \(m=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac Ec`,
      caption: "Импульс фотона",
      variables: String.raw`\(E\) — энергия.`,
      conditions: "Безмассовая частица.",
      example: String.raw`\(p=E/c\).`,
    },
    {
      t: "formula",
      latex: String.raw`\gamma=\frac{1}{\sqrt{1-\frac{v^2}{c^2}}}`,
      caption: "Релятивистский множитель",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`\(\gamma\ge1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=\frac vc`,
      caption: "Относительная скорость",
      variables: String.raw`\(\beta\) — безразмерная скорость.`,
      conditions: "СТО.",
      example: String.raw`\(\beta=v/c\).`,
    },
    {
      t: "law",
      title: "Связь энергии и импульса",
      statement: "Полная энергия связана с импульсом и энергией покоя соотношением E² = p²c² + m²c⁴.",
      formula: String.raw`E^2=p^2c^2+m^2c^4`,
      conditions: "СТО.",
      meaning: "Для безмассовых частиц E = pc.",
    },
    {
      t: "derivation",
      title: "Энергия покоя",
      open: true,
      blocks: [
        { t: "p", text: "Масса и энергия связаны соотношением Эйнштейна." },
        { t: "formula", latex: String.raw`E_0=mc^2.` },
        { t: "p", text: "Энергия покоя выделяется при аннигиляции или ядерных реакциях." },
      ],
    },
    {
      t: "theorem",
      title: "Связь энергии и импульса",
      statement: String.raw`\(E^2=p^2c^2+m^2c^4\).`,
      conditions: "СТО.",
      proof: [
        { t: "p", text: "Полная энергия равна γmc²." },
        { t: "p", text: "Импульс равен γmv." },
        { t: "p", text: "Подстановка даёт E² = p²c² + m²c⁴." },
      ],
    },
    {
      t: "svg",
      title: "Энергия и импульс",
      caption: "Энергия и импульс связаны релятивистским соотношением.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Энергия и импульс">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="200" x2="480" y2="200"/>
    <line x1="80" y1="200" x2="80" y2="60"/>
    <path d="M 80 200 Q 220 60 460 60"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="485" y="205">p</text>
    <text x="50" y="60">E</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Энергия покоя тела равна mc². Полная энергия учитывает движение, а для безмассовых частиц энергия равна pc.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Даже в покое тело обладает огромной энергией.",
    blocks: [
      {
        t: "p",
        text: "Тело 2 кг обладает энергией покоя 2 · (3 · 10⁸)² = 18 · 10¹⁶ Дж.",
      },
      {
        t: "p",
        text: "Для фотона E = pc.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело массой \(2\) кг. Найдите энергию покоя (в \(10^{16}\) Дж).`,
      steps: [
        {
          text: String.raw`\(E_0=mc^2\).`,
          why: "Формула энергии покоя.",
        },
        {
          text: String.raw`\(E_0=18\cdot10^{16}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "18·10¹⁶ Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело массой \(1\) кг. Найдите энергию покоя.`,
      steps: [
        {
          text: String.raw`\(E_0=1\cdot(3\cdot10^8)^2\).`,
          why: "Формула энергии покоя.",
        },
        {
          text: String.raw`\(E_0=9\cdot10^{16}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "9·10¹⁶ Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тело массой \(0{,}5\) кг. Найдите энергию покоя.`,
      steps: [
        {
          text: String.raw`\(E_0=0{,}5\cdot9\cdot10^{16}\).`,
          why: "Формула энергии покоя.",
        },
        {
          text: String.raw`\(E_0=4{,}5\cdot10^{16}\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "4,5·10¹⁶ Дж",
    },
  ],

  problems: [
    {
      id: "phsr3-1",
      statement: String.raw`Тело массой \(2\) кг. Найдите энергию покоя (в \(10^{16}\) Дж).`,
      hints: [
        String.raw`\(E_0=mc^2\).`,
        "Ответ 18.",
      ],
      answer: "18·10¹⁶ Дж",
      check: ["18", "18e16", "18·10¹⁶"],
      solution: [
        { t: "formula", latex: String.raw`E_0=18\cdot10^{16}.` },
      ],
    },
    {
      id: "phsr3-2",
      statement: String.raw`Тело массой \(1\) кг. Найдите энергию покоя (в \(10^{16}\) Дж).`,
      hints: [
        String.raw`\(1\cdot9\cdot10^{16}\).`,
        "Ответ 9.",
      ],
      answer: "9·10¹⁶ Дж",
      check: ["9", "9e16", "9·10¹⁶"],
      solution: [
        { t: "formula", latex: String.raw`E_0=9\cdot10^{16}.` },
      ],
    },
    {
      id: "phsr3-3",
      statement: String.raw`Тело массой \(0{,}5\) кг. Найдите энергию покоя (в \(10^{16}\) Дж).`,
      hints: [
        String.raw`\(0{,}5\cdot9\cdot10^{16}\).`,
        "Ответ 4,5.",
      ],
      answer: "4,5·10¹⁶ Дж",
      check: ["4.5", "4,5", "4.5e16", "4,5·10¹⁶"],
      solution: [
        { t: "formula", latex: String.raw`E_0=4{,}5\cdot10^{16}.` },
      ],
    },
    {
      id: "phsr3-4",
      statement: String.raw`Тело массой \(3\) кг. Найдите энергию покоя (в \(10^{16}\) Дж).`,
      hints: [
        String.raw`\(3\cdot9\cdot10^{16}\).`,
        "Ответ 27.",
      ],
      answer: "27·10¹⁶ Дж",
      check: ["27", "27e16", "27·10¹⁶"],
      solution: [
        { t: "formula", latex: String.raw`E_0=27\cdot10^{16}.` },
      ],
    },
    {
      id: "phsr3-5",
      statement: String.raw`Тело массой \(4\) кг. Найдите энергию покоя (в \(10^{16}\) Дж).`,
      hints: [
        String.raw`\(4\cdot9\cdot10^{16}\).`,
        "Ответ 36.",
      ],
      answer: "36·10¹⁶ Дж",
      check: ["36", "36e16", "36·10¹⁶"],
      solution: [
        { t: "formula", latex: String.raw`E_0=36\cdot10^{16}.` },
      ],
    },
    {
      id: "phsr3-6",
      statement: "Для безмассовой частицы энергия и импульс связаны как...",
      hints: [
        "Масса равна нулю.",
        String.raw`\(E=pc\).`,
      ],
      answer: "E = pc",
      check: ["e=pc", "pc"],
      solution: [
        { t: "formula", latex: String.raw`E=pc.` },
      ],
    },
    {
      id: "phsr3-7",
      statement: String.raw`Тело массой \(1\) кг, \(\gamma=2\). Найдите кинетическую энергию (в \(10^{16}\) Дж).`,
      hints: [
        String.raw`\(K=(\gamma-1)mc^2\).`,
        "Ответ 9.",
      ],
      answer: "9·10¹⁶ Дж",
      check: ["9", "9e16", "9·10¹⁶"],
      solution: [
        { t: "formula", latex: String.raw`K=9\cdot10^{16}.` },
      ],
    },
    {
      id: "phsr3-8",
      statement: String.raw`Тело массой \(2\) кг, скорость \(0{,}6c\). Найдите полную энергию (в \(10^{16}\) Дж).`,
      hints: [
        String.raw`\(\gamma=1{,}25\).`,
        String.raw`\(E=\gamma mc^2\).`,
      ],
      answer: "22,5·10¹⁶ Дж",
      check: ["22.5", "22,5", "22.5e16", "22,5·10¹⁶"],
      solution: [
        { t: "formula", latex: String.raw`E=22{,}5\cdot10^{16}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают возвести скорость света в квадрат.",
    "Путают энергию покоя и полную энергию.",
    "Считают, что масса превращается в энергию при любых условиях.",
    "Путают импульс и энергию.",
    "Не учитывают релятивистский множитель.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия покоя", String.raw`\(E_0=mc^2\)`],
      ["Полная энергия", String.raw`\(E=\gamma mc^2\)`],
      ["Связь энергии и импульса", String.raw`\(E^2=p^2c^2+m^2c^4\)`],
      ["Импульс", String.raw`\(p=\gamma mv\)`],
      ["Полная энергия", String.raw`\(E=E_0+K\)`],
      ["Кинетическая энергия", String.raw`\(K=(\gamma-1)mc^2\)`],
      ["Безмассовая частица", String.raw`\(E=pc\)`],
      ["Импульс фотона", String.raw`\(p=E/c\)`],
    ],
  },

  cards: [
    {
      id: "phsr3-card-1",
      front: "Энергия покоя?",
      back: "E₀ = mc².",
    },
    {
      id: "phsr3-card-2",
      front: "c² = ?",
      back: "9 · 10¹⁶ м²/с².",
    },
    {
      id: "phsr3-card-3",
      front: "Для фотона?",
      back: "E = pc.",
    },
  ],

  related: ["phys-srt-postulates", "phys-srt-effects", "phys-quant-photon"],
};
