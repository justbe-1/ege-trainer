/* ============================================================
   Тема «Давление света».
   Раздел: Квантовая физика (физика).
   ============================================================ */

export default {
  id: "phys-quant-light-pressure",

  theory: [
    { t: "h", text: "Давление света" },
    {
      t: "definition",
      term: "Давление света",
      text: "Давление, оказываемое электромагнитным излучением на поверхность тела.",
    },
    {
      t: "law",
      title: "Давление света",
      statement: "Давление света на поверхность равно отношению интенсивности света к скорости света при полном поглощении.",
      formula: String.raw`p=\frac Ic`,
      conditions: "Полное поглощение.",
      meaning: "Свет оказывает давление на тела.",
    },
    {
      t: "formula",
      latex: String.raw`p=\frac Ic`,
      caption: "Полное поглощение",
      variables: String.raw`\(I\) — интенсивность, \(c\) — скорость света.`,
      conditions: "Поверхность поглощает свет.",
      example: String.raw`\(I=300\) Вт/м²: \(p=10^{-6}\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac{2I}{c}`,
      caption: "Полное отражение",
      variables: String.raw`\(I\) — интенсивность.`,
      conditions: "Зеркальная поверхность.",
      example: String.raw`\(I=150\) Вт/м²: \(p=10^{-6}\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac{(1+\rho)I}{c}`,
      caption: "Частичное отражение",
      variables: String.raw`\(\rho\) — коэффициент отражения.`,
      conditions: "Реальная поверхность.",
      example: String.raw`\(\rho=1\): \(p=2I/c\).`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac PS`,
      caption: "Интенсивность",
      variables: String.raw`\(P\) — мощность, \(S\) — площадь.`,
      conditions: "Однородный поток.",
      example: String.raw`\(P=300\), \(S=1\): \(I=300\) Вт/м².`,
    },
    {
      t: "formula",
      latex: String.raw`F=pS`,
      caption: "Сила давления",
      variables: String.raw`\(p\) — давление, \(S\) — площадь.`,
      conditions: "Поверхность.",
      example: String.raw`\(p=10^{-6}\), \(S=2\): \(F=2\cdot10^{-6}\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`E=pc`,
      caption: "Энергия и импульс",
      variables: String.raw`\(p\) — импульс.`,
      conditions: "Фотон.",
      example: String.raw`\(E=pc\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac h\lambda`,
      caption: "Импульс фотона",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Фотон.",
      example: String.raw`\(p=h/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac{2P}{cS}`,
      caption: "Через мощность",
      variables: String.raw`\(P\) — мощность, \(S\) — площадь.`,
      conditions: "Полное отражение.",
      example: String.raw`\(p=2P/(cS)\).`,
    },
    {
      t: "formula",
      latex: String.raw`P=IS`,
      caption: "Мощность",
      variables: String.raw`\(I\) — интенсивность.`,
      conditions: "Однородный поток.",
      example: String.raw`\(P=IS\).`,
    },
    {
      t: "law",
      title: "Фотонная теория",
      statement: "Свет состоит из фотонов, каждый из которых обладает импульсом; при отражении импульс передаётся поверхности.",
      formula: String.raw`p=\frac h\lambda`,
      conditions: "Фотон.",
      meaning: "Давление света объясняется передачей импульса фотонов.",
    },
    {
      t: "derivation",
      title: "Давление света",
      open: true,
      blocks: [
        { t: "p", text: "При отражении импульс фотона меняется на противоположный." },
        { t: "p", text: "Переданный импульс равен 2p." },
        { t: "formula", latex: String.raw`p_{\mathrm{light}}=\frac{2I}{c}.` },
      ],
    },
    {
      t: "theorem",
      title: "Давление света",
      statement: String.raw`\(p=I/c\) при поглощении, \(p=2I/c\) при отражении.`,
      conditions: "Свет на поверхность.",
      proof: [
        { t: "p", text: "Фотон несёт импульс p = E/c." },
        { t: "p", text: "При поглощении передаётся импульс фотона, при отражении — удвоенный." },
      ],
    },
    {
      t: "svg",
      title: "Давление света",
      caption: "Фотоны передают импульс поверхности.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Давление света">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="300" y2="140"/>
    <line x1="300" y1="100" x2="300" y2="180"/>
    <line x1="300" y1="140" x2="420" y2="100"/>
    <line x1="300" y1="140" x2="420" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="180" y="125">hν</text>
    <text x="310" y="95">поток</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Давление света объясняется передачей импульса фотонов. При поглощении оно равно I/c, при зеркальном отражении — 2I/c.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Свет толкает поверхность, хотя это очень слабое давление.",
    blocks: [
      {
        t: "p",
        text: "При интенсивности 300 Вт/м² давление около 10⁻⁶ Па.",
      },
      {
        t: "p",
        text: "Зеркало испытывает вдвое большее давление.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Интенсивность света \(300\) Вт/м², поверхность полностью поглощает свет. Найдите давление.`,
      steps: [
        {
          text: String.raw`\(p=I/c\).`,
          why: "Полное поглощение.",
        },
        {
          text: String.raw`\(p=10^{-6}\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "10⁻⁶ Па",
    },
    {
      title: "Средний пример",
      statement: String.raw`Интенсивность \(150\) Вт/м², поверхность полностью отражает свет. Найдите давление.`,
      steps: [
        {
          text: String.raw`\(p=2I/c\).`,
          why: "Полное отражение.",
        },
        {
          text: String.raw`\(p=10^{-6}\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "10⁻⁶ Па",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Интенсивность \(3\cdot10^8\) Вт/м², полное поглощение. Найдите давление.`,
      steps: [
        {
          text: String.raw`\(p=I/c\).`,
          why: "Полное поглощение.",
        },
        {
          text: String.raw`\(p=1\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 Па",
    },
  ],

  problems: [
    {
      id: "phlp-1",
      statement: String.raw`Интенсивность света \(300\) Вт/м², поверхность полностью поглощает свет. Найдите давление.`,
      hints: [
        String.raw`\(p=I/c\).`,
        "Ответ 10⁻⁶ Па.",
      ],
      answer: "10⁻⁶ Па",
      check: ["1e-6", "10^-6", "10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`p=10^{-6}.` },
      ],
    },
    {
      id: "phlp-2",
      statement: String.raw`Интенсивность \(150\) Вт/м², поверхность полностью отражает свет. Найдите давление.`,
      hints: [
        String.raw`\(p=2I/c\).`,
        "Ответ 10⁻⁶ Па.",
      ],
      answer: "10⁻⁶ Па",
      check: ["1e-6", "10^-6", "10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`p=10^{-6}.` },
      ],
    },
    {
      id: "phlp-3",
      statement: String.raw`Интенсивность \(3\cdot10^8\) Вт/м², полное поглощение. Найдите давление.`,
      hints: [
        String.raw`\(p=I/c\).`,
        "Ответ 1 Па.",
      ],
      answer: "1 Па",
      check: ["1", "1Па", "1 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=1.` },
      ],
    },
    {
      id: "phlp-4",
      statement: String.raw`Интенсивность \(600\) Вт/м², полное поглощение. Найдите давление.`,
      hints: [
        String.raw`\(p=600/c\).`,
        "Ответ 2·10⁻⁶ Па.",
      ],
      answer: "2·10⁻⁶ Па",
      check: ["2e-6", "2*10^-6", "2·10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`p=2\cdot10^{-6}.` },
      ],
    },
    {
      id: "phlp-5",
      statement: String.raw`Интенсивность \(300\) Вт/м², полное отражение. Найдите давление.`,
      hints: [
        String.raw`\(p=2I/c\).`,
        "Ответ 2·10⁻⁶ Па.",
      ],
      answer: "2·10⁻⁶ Па",
      check: ["2e-6", "2*10^-6", "2·10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`p=2\cdot10^{-6}.` },
      ],
    },
    {
      id: "phlp-6",
      statement: String.raw`Давление \(10^{-6}\) Па, площадь \(2\) м². Найдите силу давления.`,
      hints: [
        String.raw`\(F=pS\).`,
        "Ответ 2·10⁻⁶ Н.",
      ],
      answer: "2·10⁻⁶ Н",
      check: ["2e-6", "2*10^-6", "2·10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`F=2\cdot10^{-6}.` },
      ],
    },
    {
      id: "phlp-7",
      statement: String.raw`Мощность \(300\) Вт, площадь \(1\) м². Найдите интенсивность.`,
      hints: [
        String.raw`\(I=P/S\).`,
        "Ответ 300 Вт/м².",
      ],
      answer: "300 Вт/м²",
      check: ["300", "300Вт/м²", "300 Вт/м²"],
      solution: [
        { t: "formula", latex: String.raw`I=300.` },
      ],
    },
    {
      id: "phlp-8",
      statement: String.raw`Интенсивность \(1{,}5\cdot10^8\) Вт/м², полное отражение. Найдите давление.`,
      hints: [
        String.raw`\(p=2I/c\).`,
        "Ответ 1 Па.",
      ],
      answer: "1 Па",
      check: ["1", "1Па", "1 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=1.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают коэффициент 2 при отражении.",
    "Путают интенсивность и мощность.",
    "Считают, что давление света не зависит от отражения.",
    "Неверно применяют формулу p = I/c.",
    "Путают давление и силу.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Поглощение", String.raw`\(p=I/c\)`],
      ["Отражение", String.raw`\(p=2I/c\)`],
      ["Частичное отражение", String.raw`\(p=(1+\rho)I/c\)`],
      ["Интенсивность", String.raw`\(I=P/S\)`],
      ["Сила", String.raw`\(F=pS\)`],
      ["Энергия и импульс", String.raw`\(E=pc\)`],
      ["Импульс фотона", String.raw`\(p=h/\lambda\)`],
      ["Мощность", String.raw`\(P=IS\)`],
    ],
  },

  cards: [
    {
      id: "phlp-card-1",
      front: "Давление при поглощении?",
      back: "p = I/c.",
    },
    {
      id: "phlp-card-2",
      front: "Давление при отражении?",
      back: "p = 2I/c.",
    },
    {
      id: "phlp-card-3",
      front: "Почему свет оказывает давление?",
      back: "Фотоны передают импульс.",
    },
  ],

  related: ["phys-quant-photon", "phys-quant-photoeffect", "phys-srt-energy"],
};
