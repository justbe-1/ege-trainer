/* ============================================================
   Тема «Лазер».
   Раздел: Квантовая физика (физика).
   ============================================================ */

export default {
  id: "phys-quant-laser",

  theory: [
    { t: "h", text: "Лазер" },
    {
      t: "definition",
      term: "Лазер",
      text: "Источник когерентного монохроматического излучения, основанный на вынужденном излучении.",
    },
    {
      t: "definition",
      term: "Вынужденное излучение",
      text: "Излучение фотона атомом под действием внешнего фотона той же частоты.",
    },
    {
      t: "law",
      title: "Лазер",
      statement: "Лазер создаёт когерентное, монохроматическое и узконаправленное излучение.",
      formula: String.raw`E=h\nu`,
      conditions: "Лазер.",
      meaning: "Излучение когерентно и монохроматично.",
    },
    {
      t: "law",
      title: "Индуцированное излучение",
      statement: "Падающий фотон вызывает переход атома с верхнего уровня на нижний с испусканием второго фотона той же частоты и фазы.",
      formula: String.raw`h\nu=E_2-E_1`,
      conditions: "Индуцированное излучение.",
      meaning: "Число фотонов увеличивается.",
    },
    {
      t: "formula",
      latex: String.raw`E=h\nu`,
      caption: "Энергия фотона",
      variables: String.raw`\(h\) — постоянная Планка, \(\nu\) — частота.`,
      conditions: "Фотон.",
      example: String.raw`\(E=h\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`h\nu=E_2-E_1`,
      caption: "Энергия перехода",
      variables: String.raw`\(E_2,E_1\) — уровни энергии.`,
      conditions: "Излучение атома.",
      example: String.raw`\(E_2-E_1=2\) эВ: \(\lambda\approx620\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{E_2-E_1}{h}`,
      caption: "Частота",
      variables: String.raw`\(E_2,E_1\) — уровни.`,
      conditions: "Излучение атома.",
      example: String.raw`\(\nu=(E_2-E_1)/h\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{hc}{E_2-E_1}`,
      caption: "Длина волны",
      variables: String.raw`\(E_2,E_1\) — уровни.`,
      conditions: "Излучение атома.",
      example: String.raw`\(E_2-E_1=2\) эВ: \(\lambda\approx620\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`E_2-E_1=\frac{hc}{\lambda}`,
      caption: "Энергия перехода через длину волны",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Излучение атома.",
      example: String.raw`\(\lambda=620\) нм: \(E_2-E_1\approx2\) эВ.`,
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
      latex: String.raw`c=\lambda\nu`,
      caption: "Скорость света",
      variables: String.raw`\(\lambda\) — длина волны, \(\nu\) — частота.`,
      conditions: "Вакуум.",
      example: String.raw`\(c=\lambda\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`h=6{,}6\cdot10^{-34}`,
      caption: "Постоянная Планка",
      variables: String.raw`\(h\) — постоянная Планка.`,
      conditions: "СИ.",
      example: String.raw`\(h\approx6{,}6\cdot10^{-34}\) Дж·с.`,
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
      latex: String.raw`I=\frac PS`,
      caption: "Интенсивность",
      variables: String.raw`\(P\) — мощность, \(S\) — площадь.`,
      conditions: "Пучок лазера.",
      example: String.raw`\(I=P/S\).`,
    },
    {
      t: "derivation",
      title: "Длина волны излучения",
      open: true,
      blocks: [
        { t: "p", text: "Энергия перехода равна энергии фотона." },
        { t: "formula", latex: String.raw`h\nu=E_2-E_1.` },
        { t: "formula", latex: String.raw`\lambda=\frac{hc}{E_2-E_1}.` },
      ],
    },
    {
      t: "theorem",
      title: "Индуцированное излучение",
      statement: "Фотон вызывает испускание второго фотона той же частоты и фазы.",
      conditions: "Индуцированное излучение.",
      proof: [
        { t: "p", text: "Атом переходит с верхнего уровня на нижний." },
        { t: "p", text: "Разность энергий выделяется в виде фотона." },
      ],
    },
    {
      t: "svg",
      title: "Лазер",
      caption: "В активной среде происходит вынужденное излучение, усиливаемое резонатором.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Лазер">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="160" y="110" width="240" height="60"/>
    <line x1="100" y1="140" x2="160" y2="140"/>
    <line x1="400" y1="140" x2="460" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="180" y="95">активная среда</text>
    <text x="410" y="125">луч</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Лазер основан на вынужденном излучении. Его излучение когерентно, монохроматично и узконаправленно.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Лазер даёт очень ровный и яркий луч одного цвета.",
    blocks: [
      {
        t: "p",
        text: "Переход 2 эВ даёт свет длиной волны около 620 нм.",
      },
      {
        t: "p",
        text: "Лазеры применяют в медицине, связи и технике.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Энергия перехода \(2\) эВ. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=hc/(E_2-E_1)\).`,
          why: "Формула длины волны.",
        },
        {
          text: String.raw`\(\lambda\approx620\) нм.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈620 нм",
    },
    {
      title: "Средний пример",
      statement: String.raw`Энергия перехода \(3\) эВ. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=hc/(E_2-E_1)\).`,
          why: "Формула длины волны.",
        },
        {
          text: String.raw`\(\lambda\approx414\) нм.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈414 нм",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Энергия перехода \(1{,}9\) эВ. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=hc/(E_2-E_1)\).`,
          why: "Формула длины волны.",
        },
        {
          text: String.raw`\(\lambda\approx653\) нм.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈653 нм",
    },
  ],

  problems: [
    {
      id: "phlas-1",
      statement: String.raw`Энергия перехода \(2\) эВ. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=hc/(E_2-E_1)\).`,
        "Ответ ≈620 нм.",
      ],
      answer: "≈620 нм",
      check: ["620", "620нм", "620 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx620.` },
      ],
    },
    {
      id: "phlas-2",
      statement: String.raw`Энергия перехода \(3\) эВ. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=1240/3\).`,
        "Ответ ≈414 нм.",
      ],
      answer: "≈414 нм",
      check: ["414", "414нм", "414 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx414.` },
      ],
    },
    {
      id: "phlas-3",
      statement: String.raw`Энергия перехода \(1{,}9\) эВ. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=1240/1{,}9\).`,
        "Ответ ≈653 нм.",
      ],
      answer: "≈653 нм",
      check: ["653", "653нм", "653 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx653.` },
      ],
    },
    {
      id: "phlas-4",
      statement: String.raw`Длина волны \(620\) нм. Найдите энергию перехода (в эВ).`,
      hints: [
        String.raw`\(E=hc/\lambda\).`,
        "Ответ 2 эВ.",
      ],
      answer: "2 эВ",
      check: ["2", "2эВ", "2 эВ"],
      solution: [
        { t: "formula", latex: String.raw`E\approx2.` },
      ],
    },
    {
      id: "phlas-5",
      statement: String.raw`Длина волны \(414\) нм. Найдите энергию перехода (в эВ).`,
      hints: [
        String.raw`\(1240/414\).`,
        "Ответ 3 эВ.",
      ],
      answer: "3 эВ",
      check: ["3", "3эВ", "3 эВ"],
      solution: [
        { t: "formula", latex: String.raw`E\approx3.` },
      ],
    },
    {
      id: "phlas-6",
      statement: String.raw`Мощность лазера \(2\) Вт, площадь пучка \(2\) м². Найдите интенсивность.`,
      hints: [
        String.raw`\(I=P/S\).`,
        "Ответ 1 Вт/м².",
      ],
      answer: "1 Вт/м²",
      check: ["1", "1Вт/м²", "1 Вт/м²"],
      solution: [
        { t: "formula", latex: String.raw`I=1.` },
      ],
    },
    {
      id: "phlas-7",
      statement: String.raw`Мощность лазера \(4\) Вт, площадь пучка \(2\) м². Найдите интенсивность.`,
      hints: [
        String.raw`\(I=4/2\).`,
        "Ответ 2 Вт/м².",
      ],
      answer: "2 Вт/м²",
      check: ["2", "2Вт/м²", "2 Вт/м²"],
      solution: [
        { t: "formula", latex: String.raw`I=2.` },
      ],
    },
    {
      id: "phlas-8",
      statement: String.raw`Энергия перехода \(2{,}5\) эВ. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=1240/2{,}5\).`,
        "Ответ ≈496 нм.",
      ],
      answer: "≈496 нм",
      check: ["496", "496нм", "496 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda\approx496.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают вынужденное и спонтанное излучение.",
    "Считают, что лазер излучает некогерентно.",
    "Забывают, что энергия перехода равна энергии фотона.",
    "Неверно переводят эВ в Дж.",
    "Путают длину волны и частоту.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Энергия перехода", String.raw`\(h\nu=E_2-E_1\)`],
      ["Частота", String.raw`\(\nu=(E_2-E_1)/h\)`],
      ["Длина волны", String.raw`\(\lambda=hc/(E_2-E_1)\)`],
      ["Энергия через длину", String.raw`\(E_2-E_1=hc/\lambda\)`],
      ["Импульс фотона", String.raw`\(p=h/\lambda\)`],
      ["Скорость света", String.raw`\(c=\lambda\nu\)`],
      ["Интенсивность", String.raw`\(I=P/S\)`],
    ],
  },

  cards: [
    {
      id: "phlas-card-1",
      front: "Лазер?",
      back: "Источник когерентного монохроматического излучения.",
    },
    {
      id: "phlas-card-2",
      front: "Вынужденное излучение?",
      back: "Испускание фотона под действием внешнего фотона.",
    },
    {
      id: "phlas-card-3",
      front: "Длина волны перехода?",
      back: "λ = hc/(E₂ − E₁).",
    },
  ],

  related: ["phys-quant-photon", "phys-atom-bohr", "phys-atom-spectra"],
};
