/* ============================================================
   Тема «Релятивистский импульс».
   Раздел: Специальная теория относительности (физика).
   ============================================================ */

export default {
  id: "phys-srt-momentum",

  theory: [
    { t: "h", text: "Релятивистский импульс" },
    {
      t: "definition",
      term: "Релятивистский импульс",
      text: "Импульс тела, вычисляемый с учётом релятивистского множителя.",
    },
    {
      t: "law",
      title: "Релятивистский импульс",
      statement: "Импульс тела равен произведению релятивистского множителя, массы и скорости.",
      formula: String.raw`p=\gamma mv`,
      conditions: "СТО.",
      meaning: "При больших скоростях импульс растёт быстрее, чем mv.",
    },
    {
      t: "formula",
      latex: String.raw`p=\gamma mv`,
      caption: "Релятивистский импульс",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`\(v=0{,}6c\), \(\gamma=1{,}25\): \(p=0{,}75mc\).`,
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
      t: "formula",
      latex: String.raw`E^2=p^2c^2+m^2c^4`,
      caption: "Связь энергии и импульса",
      variables: String.raw`\(p\) — импульс.`,
      conditions: "СТО.",
      example: String.raw`\(E^2=p^2c^2+m^2c^4\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac{\sqrt{E^2-m^2c^4}}{c}`,
      caption: "Импульс через энергию",
      variables: String.raw`\(E\) — полная энергия.`,
      conditions: "СТО.",
      example: String.raw`\(p=\sqrt{E^2-m^2c^4}/c\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=\gamma mc^2`,
      caption: "Полная энергия",
      variables: String.raw`\(\gamma\) — множитель.`,
      conditions: "СТО.",
      example: String.raw`\(E=\gamma mc^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac Ec`,
      caption: "Безмассовая частица",
      variables: String.raw`\(E\) — энергия.`,
      conditions: String.raw`\(m=0\).`,
      example: String.raw`Для фотона \(p=E/c\).`,
    },
    {
      t: "formula",
      latex: String.raw`p\approx mv`,
      caption: "Классический предел",
      variables: String.raw`\(m\) — масса.`,
      conditions: String.raw`\(v\ll c\).`,
      example: String.raw`При малых скоростях.`,
    },
    {
      t: "formula",
      latex: String.raw`E_0=mc^2`,
      caption: "Энергия покоя",
      variables: String.raw`\(m\) — масса.`,
      conditions: "Покой.",
      example: String.raw`\(E_0=mc^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`pc=\sqrt{E^2-E_0^2}`,
      caption: "Через энергию покоя",
      variables: String.raw`\(E_0\) — энергия покоя.`,
      conditions: "СТО.",
      example: String.raw`Связь импульса и энергии.`,
    },
    {
      t: "law",
      title: "Связь импульса и энергии",
      statement: "Полная энергия и импульс связаны соотношением E² = p²c² + m²c⁴.",
      formula: String.raw`E^2=p^2c^2+m^2c^4`,
      conditions: "СТО.",
      meaning: "Для безмассовых частиц E = pc.",
    },
    {
      t: "derivation",
      title: "Релятивистский импульс",
      open: true,
      blocks: [
        { t: "p", text: "При больших скоростях классический импульс mv неточен." },
        { t: "p", text: "Вводится релятивистский множитель γ." },
        { t: "formula", latex: String.raw`p=\gamma mv.` },
      ],
    },
    {
      t: "theorem",
      title: "Связь импульса и энергии",
      statement: String.raw`\(E^2=p^2c^2+m^2c^4\).`,
      conditions: "СТО.",
      proof: [
        { t: "p", text: "E = γmc², p = γmv." },
        { t: "p", text: "Подстановка даёт E² = p²c² + m²c⁴." },
      ],
    },
    {
      t: "svg",
      title: "Импульс и энергия",
      caption: "Импульс и энергия связаны релятивистским соотношением.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Импульс и энергия">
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
      text: "Релятивистский импульс учитывает рост импульса при приближении скорости к скорости света. Он связан с полной энергией соотношением E² = p²c² + m²c⁴.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "На больших скоростях импульс больше обычного mv.",
    blocks: [
      {
        t: "p",
        text: "p = γmv.",
      },
      {
        t: "p",
        text: "Для фотона p = E/c.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Скорость \(0{,}6c\), масса \(m\). Найдите импульс.`,
      steps: [
        {
          text: String.raw`\(\gamma=1{,}25\).`,
          why: "Релятивистский множитель.",
        },
        {
          text: String.raw`\(p=1{,}25\cdot0{,}6mc=0{,}75mc\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,75mc",
    },
    {
      title: "Средний пример",
      statement: String.raw`Скорость \(0{,}8c\), масса \(m\). Найдите импульс.`,
      steps: [
        {
          text: String.raw`\(\gamma\approx1{,}67\).`,
          why: "Релятивистский множитель.",
        },
        {
          text: String.raw`\(p\approx1{,}33mc\).`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1,33mc",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Энергия фотона \(3\cdot10^{-19}\) Дж. Найдите импульс.`,
      steps: [
        {
          text: String.raw`\(p=E/c\).`,
          why: "Для безмассовой частицы.",
        },
        {
          text: String.raw`\(p=10^{-27}\) кг·м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "10⁻²⁷ кг·м/с",
    },
  ],

  problems: [
    {
      id: "phmomp-1",
      statement: String.raw`Скорость \(0{,}6c\), масса \(m\). Найдите импульс.`,
      hints: [
        String.raw`\(p=\gamma mv\).`,
        "Ответ 0,75mc.",
      ],
      answer: "0,75mc",
      check: ["0.75", "0,75", "0.75mc", "0,75mc"],
      solution: [
        { t: "formula", latex: String.raw`p=0{,}75mc.` },
      ],
    },
    {
      id: "phmomp-2",
      statement: String.raw`Скорость \(0{,}8c\), масса \(m\). Найдите импульс.`,
      hints: [
        String.raw`\(\gamma\approx1{,}67\).`,
        "Ответ ≈1,33mc.",
      ],
      answer: "≈1,33mc",
      check: ["1.33", "1,33", "1.33mc", "1,33mc"],
      solution: [
        { t: "formula", latex: String.raw`p\approx1{,}33mc.` },
      ],
    },
    {
      id: "phmomp-3",
      statement: String.raw`Энергия фотона \(3\cdot10^{-19}\) Дж. Найдите импульс.`,
      hints: [
        String.raw`\(p=E/c\).`,
        "Ответ 10⁻²⁷ кг·м/с.",
      ],
      answer: "10⁻²⁷ кг·м/с",
      check: ["1e-27", "10^-27", "10⁻²⁷"],
      solution: [
        { t: "formula", latex: String.raw`p=10^{-27}.` },
      ],
    },
    {
      id: "phmomp-4",
      statement: String.raw`Скорость \(0{,}6c\), масса \(2m\). Найдите импульс.`,
      hints: [
        String.raw`\(p=2\cdot0{,}75mc\).`,
        "Ответ 1,5mc.",
      ],
      answer: "1,5mc",
      check: ["1.5", "1,5", "1.5mc", "1,5mc"],
      solution: [
        { t: "formula", latex: String.raw`p=1{,}5mc.` },
      ],
    },
    {
      id: "phmomp-5",
      statement: String.raw`Скорость \(0{,}5c\), масса \(m\). Найдите \(\beta\).`,
      hints: [
        String.raw`\(\beta=v/c\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\beta=0{,}5.` },
      ],
    },
    {
      id: "phmomp-6",
      statement: String.raw`Скорость \(0{,}8c\), масса \(m\). Найдите \(\gamma\).`,
      hints: [
        String.raw`\(1/\sqrt{1-0{,}64}\).`,
        "Ответ ≈1,67.",
      ],
      answer: "≈1,67",
      check: ["1.67", "1,67", "1.667", "1,667"],
      solution: [
        { t: "formula", latex: String.raw`\gamma\approx1{,}67.` },
      ],
    },
    {
      id: "phmomp-7",
      statement: String.raw`Энергия покоя \(E_0\), полная энергия \(2E_0\). Найдите импульс.`,
      hints: [
        String.raw`\(E^2=p^2c^2+E_0^2\).`,
        "Ответ √3 E₀/c.",
      ],
      answer: "√3·E₀/c",
      check: ["sqrt3", "√3", "1.732"],
      solution: [
        { t: "formula", latex: String.raw`p=\sqrt3E_0/c.` },
      ],
    },
    {
      id: "phmomp-8",
      statement: String.raw`Скорость \(0{,}6c\), масса \(m\). Найдите \(\gamma\).`,
      hints: [
        String.raw`\(1/\sqrt{1-0{,}36}\).`,
        "Ответ 1,25.",
      ],
      answer: "1,25",
      check: ["1.25", "1,25"],
      solution: [
        { t: "formula", latex: String.raw`\gamma=1{,}25.` },
      ],
    },
  ],

  commonMistakes: [
    "Используют классическую формулу p = mv.",
    "Забывают релятивистский множитель.",
    "Считают, что импульс фотона равен mv.",
    "Путают импульс и энергию.",
    "Считают, что p может быть больше mc.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Импульс", String.raw`\(p=\gamma mv\)`],
      ["Множитель", String.raw`\(\gamma=1/\sqrt{1-v^2/c^2}\)`],
      ["Относительная скорость", String.raw`\(\beta=v/c\)`],
      ["Энергия и импульс", String.raw`\(E^2=p^2c^2+m^2c^4\)`],
      ["Импульс через энергию", String.raw`\(p=\sqrt{E^2-m^2c^4}/c\)`],
      ["Полная энергия", String.raw`\(E=\gamma mc^2\)`],
      ["Фотон", String.raw`\(p=E/c\)`],
      ["Классический предел", String.raw`\(p\approx mv\)`],
    ],
  },

  cards: [
    {
      id: "phmomp-card-1",
      front: "Релятивистский импульс?",
      back: "p = γmv.",
    },
    {
      id: "phmomp-card-2",
      front: "Импульс фотона?",
      back: "p = E/c.",
    },
    {
      id: "phmomp-card-3",
      front: "Связь энергии и импульса?",
      back: "E² = p²c² + m²c⁴.",
    },
  ],

  related: ["phys-srt-energy", "phys-srt-effects", "phys-quant-photon"],
};
