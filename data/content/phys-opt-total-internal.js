/* ============================================================
   Тема «Полное внутреннее отражение».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-total-internal",

  theory: [
    { t: "h", text: "Полное внутреннее отражение" },
    {
      t: "definition",
      term: "Полное внутреннее отражение",
      text: "Явление, при котором свет, идущий из оптически более плотной среды в менее плотную, полностью отражается от границы раздела.",
    },
    {
      t: "law",
      title: "Полное внутреннее отражение",
      statement: "Полное внутреннее отражение возможно при переходе света из оптически более плотной среды в оптически менее плотную при угле падения больше предельного.",
      formula: String.raw`n_1>n_2`,
      conditions: "Переход из более плотной среды в менее плотную.",
      meaning: "При превышении предельного угла преломлённый луч отсутствует.",
    },
    {
      t: "formula",
      latex: String.raw`n_1>n_2`,
      caption: "Условие полного отражения",
      variables: String.raw`\(n_1\) — показатель первой среды, \(n_2\) — второй.`,
      conditions: "Полное внутреннее отражение.",
      example: String.raw`Стекло — воздух.`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha_0=\frac{n_2}{n_1}`,
      caption: "Предельный угол",
      variables: String.raw`\(\alpha_0\) — предельный угол.`,
      conditions: "Полное внутреннее отражение.",
      example: String.raw`\(n_1=1{,}5\), \(n_2=1\): \(\alpha_0\approx41{,}8^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`n_1\sin\alpha_0=n_2`,
      caption: "Через закон Снеллиуса",
      variables: String.raw`\(n_1,n_2\) — показатели.`,
      conditions: "Предельный угол.",
      example: "При угле преломления 90°.",
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha_0=\frac1n`,
      caption: "Для границы с воздухом",
      variables: String.raw`\(n\) — показатель среды.`,
      conditions: "Вторая среда — воздух.",
      example: String.raw`\(n=2\): \(\alpha_0=30^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha_0=\arcsin\frac{n_2}{n_1}`,
      caption: "Предельный угол",
      variables: String.raw`\(\alpha_0\) — угол.`,
      conditions: "Полное внутреннее отражение.",
      example: String.raw`\(\arcsin(1/1{,}5)\approx41{,}8^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha_0=\arcsin\frac1n`,
      caption: "Для воздуха",
      variables: String.raw`\(n\) — показатель среды.`,
      conditions: "Вторая среда — воздух.",
      example: String.raw`\(\arcsin(1/2)=30^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`n=\frac1{\sin\alpha_0}`,
      caption: "Показатель через предельный угол",
      variables: String.raw`\(n\) — показатель среды.`,
      conditions: "Вторая среда — воздух.",
      example: String.raw`\(\alpha_0=45^\circ\): \(n\approx1{,}41\).`,
    },
    {
      t: "formula",
      latex: String.raw`n_2=n_1\sin\alpha_0`,
      caption: "Показатель второй среды",
      variables: String.raw`\(n_1\) — показатель первой среды.`,
      conditions: "Предельный угол.",
      example: String.raw`\(n_2=1\cdot\sin\alpha_0\).`,
    },
    {
      t: "formula",
      latex: String.raw`n_1=\frac{n_2}{\sin\alpha_0}`,
      caption: "Показатель первой среды",
      variables: String.raw`\(n_2\) — показатель второй среды.`,
      conditions: "Предельный угол.",
      example: String.raw`\(n_1=1/\sin\alpha_0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha_0=\frac1n`,
      caption: "Основная формула",
      variables: String.raw`\(n\) — показатель среды.`,
      conditions: "Граница с воздухом.",
      example: String.raw`Предельный угол для среды.`,
    },
    {
      t: "law",
      title: "Предельный угол",
      statement: "Предельный угол полного внутреннего отражения определяется показателями преломления сред.",
      formula: String.raw`\sin\alpha_0=\frac{n_2}{n_1}`,
      conditions: "Полное внутреннее отражение.",
      meaning: "При угле больше предельного свет полностью отражается.",
    },
    {
      t: "derivation",
      title: "Предельный угол",
      open: true,
      blocks: [
        { t: "p", text: "При предельном угле угол преломления равен 90°." },
        { t: "formula", latex: String.raw`n_1\sin\alpha_0=n_2\sin90^\circ.` },
        { t: "formula", latex: String.raw`\sin\alpha_0=\frac{n_2}{n_1}.` },
      ],
    },
    {
      t: "theorem",
      title: "Предельный угол",
      statement: String.raw`\(\sin\alpha_0=n_2/n_1\).`,
      conditions: "Полное внутреннее отражение.",
      proof: [
        { t: "p", text: "При предельном угле преломлённый луч скользит по границе." },
        { t: "p", text: "Угол преломления равен 90°, его синус равен 1." },
      ],
    },
    {
      t: "svg",
      title: "Полное внутреннее отражение",
      caption: "При угле больше предельного свет полностью отражается.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Полное внутреннее отражение">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="140" x2="500" y2="140"/>
    <line x1="280" y1="60" x2="280" y2="220"/>
    <line x1="200" y1="200" x2="280" y2="140"/>
    <line x1="280" y1="140" x2="360" y2="200"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="170" y="220">α</text>
    <text x="350" y="220">α</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Полное внутреннее отражение используется в световодах, призмах и оптических приборах. Предельный угол зависит от показателей преломления сред.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Из более плотной среды свет может отражаться полностью.",
    blocks: [
      {
        t: "p",
        text: "Для стекла предельный угол около 42°.",
      },
      {
        t: "p",
        text: "При большем угле свет не выходит из стекла.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Показатель преломления стекла \(1{,}5\). Найдите предельный угол для границы с воздухом.`,
      steps: [
        {
          text: String.raw`\(\sin\alpha_0=1/n\).`,
          why: "Формула предельного угла.",
        },
        {
          text: String.raw`\(\alpha_0\approx41{,}8^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: "≈41,8°",
    },
    {
      title: "Средний пример",
      statement: String.raw`Показатель преломления среды \(2\). Найдите предельный угол для границы с воздухом.`,
      steps: [
        {
          text: String.raw`\(\sin\alpha_0=1/2\).`,
          why: "Формула предельного угла.",
        },
        {
          text: String.raw`\(\alpha_0=30^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: "30°",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Показатель преломления стекла \(1{,}5\), показатель воздуха \(1\). Найдите предельный угол.`,
      steps: [
        {
          text: String.raw`\(\sin\alpha_0=1/1{,}5\).`,
          why: "Формула предельного угла.",
        },
        {
          text: String.raw`\(\alpha_0\approx41{,}8^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: "≈41,8°",
    },
  ],

  problems: [
    {
      id: "phti-1",
      statement: String.raw`Показатель преломления стекла \(1{,}5\). Найдите предельный угол для границы с воздухом.`,
      hints: [
        String.raw`\(\sin\alpha_0=1/n\).`,
        "Ответ ≈41,8°.",
      ],
      answer: "≈41,8°",
      check: ["41.8", "41,8", "41.8°", "41,8°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha_0\approx41{,}8^\circ.` },
      ],
    },
    {
      id: "phti-2",
      statement: String.raw`Показатель преломления среды \(2\). Найдите предельный угол.`,
      hints: [
        String.raw`\(\sin\alpha_0=1/2\).`,
        "Ответ 30°.",
      ],
      answer: "30°",
      check: ["30", "30°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha_0=30^\circ.` },
      ],
    },
    {
      id: "phti-3",
      statement: String.raw`Предельный угол \(45^\circ\). Найдите показатель преломления среды (вторая среда — воздух).`,
      hints: [
        String.raw`\(n=1/\sin\alpha_0\).`,
        "Ответ ≈1,41.",
      ],
      answer: "≈1,41",
      check: ["1.41", "1,41", "1.414", "1,414"],
      solution: [
        { t: "formula", latex: String.raw`n\approx1{,}41.` },
      ],
    },
    {
      id: "phti-4",
      statement: String.raw`Показатель преломления стекла \(1{,}5\). Найдите предельный угол.`,
      hints: [
        String.raw`\(\sin\alpha_0=1/1{,}5\).`,
        "Ответ ≈41,8°.",
      ],
      answer: "≈41,8°",
      check: ["41.8", "41,8", "41.8°", "41,8°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha_0\approx41{,}8^\circ.` },
      ],
    },
    {
      id: "phti-5",
      statement: String.raw`Показатель преломления среды \(2\). Найдите предельный угол.`,
      hints: [
        String.raw`\(\sin\alpha_0=1/2\).`,
        "Ответ 30°.",
      ],
      answer: "30°",
      check: ["30", "30°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha_0=30^\circ.` },
      ],
    },
    {
      id: "phti-6",
      statement: String.raw`Синус предельного угла равен \(0{,}5\). Найдите предельный угол.`,
      hints: [
        String.raw`\(\alpha_0=\arcsin0{,}5\).`,
        "Ответ 30°.",
      ],
      answer: "30°",
      check: ["30", "30°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha_0=30^\circ.` },
      ],
    },
    {
      id: "phti-7",
      statement: String.raw`Предельный угол \(45^\circ\). Найдите показатель преломления.`,
      hints: [
        String.raw`\(n=1/\sin45^\circ\).`,
        "Ответ ≈1,41.",
      ],
      answer: "≈1,41",
      check: ["1.41", "1,41", "1.414", "1,414"],
      solution: [
        { t: "formula", latex: String.raw`n\approx1{,}41.` },
      ],
    },
    {
      id: "phti-8",
      statement: String.raw`Показатель преломления среды \(1{,}5\). Найдите предельный угол (округлите до целых градусов).`,
      hints: [
        String.raw`\(\sin\alpha_0=1/1{,}5\).`,
        "Ответ 42°.",
      ],
      answer: "42°",
      check: ["42", "42°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha_0\approx42^\circ.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что полное отражение возможно при переходе из менее плотной среды в более плотную.",
    "Путают предельный угол с углом отражения.",
    "Неверно применяют формулу sin α₀ = 1/n.",
    "Забывают, что при предельном угле угол преломления равен 90°.",
    "Путают показатели преломления сред.",
    "Ошибаются в вычислении арксинуса.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Условие", String.raw`\(n_1>n_2\)`],
      ["Предельный угол", String.raw`\(\sin\alpha_0=n_2/n_1\)`],
      ["Закон Снеллиуса", String.raw`\(n_1\sin\alpha_0=n_2\)`],
      ["Для воздуха", String.raw`\(\sin\alpha_0=1/n\)`],
      ["Показатель через угол", String.raw`\(n=1/\sin\alpha_0\)`],
      ["Предельный угол", String.raw`\(\alpha_0=\arcsin(n_2/n_1)\)`],
      ["Для воздуха", String.raw`\(\alpha_0=\arcsin(1/n)\)`],
      ["Вторая среда", String.raw`\(n_2=n_1\sin\alpha_0\)`],
    ],
  },

  cards: [
    {
      id: "phti-card-1",
      front: "Условие полного внутреннего отражения?",
      back: "n₁ > n₂.",
    },
    {
      id: "phti-card-2",
      front: "Предельный угол?",
      back: "sin α₀ = n₂/n₁.",
    },
    {
      id: "phti-card-3",
      front: "Для границы с воздухом?",
      back: "sin α₀ = 1/n.",
    },
  ],

  related: ["phys-opt-reflection", "phys-opt-lenses", "phys-opt-dispersion"],
};
