/* ============================================================
   Тема «Галактики. Закон Хаббла».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-galaxies",

  theory: [
    { t: "h", text: "Галактики" },
    {
      t: "definition",
      term: "Галактика",
      text: "Гравитационно связанная система звёзд, газа, пыли и тёмной материи.",
    },
    {
      t: "definition",
      term: "Закон Хаббла",
      text: "Скорость удаления галактики пропорциональна расстоянию до неё.",
    },
    {
      t: "law",
      title: "Галактики",
      statement: "Галактики бывают спиральными, эллиптическими и неправильными.",
      formula: String.raw`v=Hd`,
      conditions: "Далёкие галактики.",
      meaning: "Чем дальше галактика, тем быстрее она удаляется.",
    },
    {
      t: "law",
      title: "Закон Хаббла",
      statement: "Скорость удаления галактики пропорциональна расстоянию до неё с коэффициентом Хаббла.",
      formula: String.raw`v=Hd`,
      conditions: "Расширение Вселенной.",
      meaning: "Вселенная расширяется.",
    },
    {
      t: "formula",
      latex: String.raw`v=Hd`,
      caption: "Закон Хаббла",
      variables: String.raw`\(v\) — скорость удаления, \(H\) — постоянная Хаббла, \(d\) — расстояние.`,
      conditions: "Далёкие галактики.",
      example: String.raw`\(H=70\), \(d=100\) Мпк: \(v=7000\) км/с.`,
    },
    {
      t: "formula",
      latex: String.raw`H=\frac vd`,
      caption: "Постоянная Хаббла",
      variables: String.raw`\(v\) — скорость, \(d\) — расстояние.`,
      conditions: "Закон Хаббла.",
      example: String.raw`\(H=7000/100=70\).`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac vH`,
      caption: "Расстояние",
      variables: String.raw`\(H\) — постоянная Хаббла.`,
      conditions: "Закон Хаббла.",
      example: String.raw`\(d=14000/70=200\) Мпк.`,
    },
    {
      t: "formula",
      latex: String.raw`z=\frac{\Delta\lambda}{\lambda_0}`,
      caption: "Красное смещение",
      variables: String.raw`\(\lambda_0\) — длина волны в лаборатории, \(\Delta\lambda\) — сдвиг.`,
      conditions: "Спектр галактики.",
      example: String.raw`\(z=0{,}01\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=cz`,
      caption: "Скорость через красное смещение",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Малые красные смещения.",
      example: String.raw`\(v=3\cdot10^8\cdot0{,}01=3\cdot10^6\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac1H`,
      caption: "Время Хаббла",
      variables: String.raw`\(t\) — оценка возраста Вселенной.`,
      conditions: "Расширение Вселенной.",
      example: String.raw`При \(H\approx70\): \(t\approx14\) млрд лет.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{cz}{H}`,
      caption: "Расстояние по красному смещению",
      variables: String.raw`\(z\) — красное смещение.`,
      conditions: "Малые z.",
      example: String.raw`\(z=0{,}01\): \(d=3000/70\approx43\) Мпк.`,
    },
    {
      t: "formula",
      latex: String.raw`H\approx70`,
      caption: "Постоянная Хаббла",
      variables: String.raw`\(H\) — в км/(с·Мпк).`,
      conditions: "Современные оценки.",
      example: String.raw`\(H\approx70\) км/(с·Мпк).`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{Mpc}=3{,}09\cdot10^{22}`,
      caption: "Мегапарсек",
      variables: String.raw`\(1\) Мпк — единица расстояния.`,
      conditions: "Астрономия.",
      example: String.raw`\(1\) Мпк \(\approx3{,}09\cdot10^{22}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{pc}=3{,}26`,
      caption: "Парсек в световых годах",
      variables: String.raw`\(1\) пк — единица расстояния.`,
      conditions: "Астрономия.",
      example: String.raw`\(1\) пк \(\approx3{,}26\) светового года.`,
    },
    {
      t: "derivation",
      title: "Закон Хаббла",
      open: true,
      blocks: [
        { t: "p", text: "По красному смещению определяют скорость галактики." },
        { t: "p", text: "Наблюдения показывают пропорциональность скорости и расстояния." },
        { t: "formula", latex: String.raw`v=Hd.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон Хаббла",
      statement: String.raw`\(v=Hd\).`,
      conditions: "Далёкие галактики.",
      proof: [
        { t: "p", text: "Скорость удаления растёт с расстоянием." },
        { t: "p", text: "Коэффициент пропорциональности — постоянная Хаббла." },
      ],
    },
    {
      t: "svg",
      title: "Галактика",
      caption: "Спиральная галактика со звездами и газом.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Галактика">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <ellipse cx="280" cy="140" rx="180" ry="70"/>
    <ellipse cx="280" cy="140" rx="90" ry="35"/>
    <circle cx="280" cy="140" r="14"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="270" y="145">ядро</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Галактики — гигантские звёздные системы. По закону Хаббла скорость удаления галактики пропорциональна расстоянию, что говорит о расширении Вселенной.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем дальше галактика, тем быстрее она удаляется.",
    blocks: [
      {
        t: "p",
        text: "Закон Хаббла: v = Hd.",
      },
      {
        t: "p",
        text: "Вселенная расширяется.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`\(H=70\) км/(с·Мпк), расстояние \(100\) Мпк. Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=Hd\).`,
          why: "Закон Хаббла.",
        },
        {
          text: String.raw`\(v=7000\) км/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "7000 км/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`\(H=70\) км/(с·Мпк), скорость \(14000\) км/с. Найдите расстояние.`,
      steps: [
        {
          text: String.raw`\(d=v/H\).`,
          why: "Закон Хаббла.",
        },
        {
          text: String.raw`\(d=200\) Мпк.`,
          why: "Вычисление.",
        },
      ],
      answer: "200 Мпк",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Красное смещение \(z=0{,}01\). Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=cz\).`,
          why: "Формула скорости.",
        },
        {
          text: String.raw`\(v=3000\) км/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "3000 км/с",
    },
  ],

  problems: [
    {
      id: "phgal-1",
      statement: String.raw`\(H=70\) км/(с·Мпк), расстояние \(100\) Мпк. Найдите скорость.`,
      hints: [
        String.raw`\(v=Hd\).`,
        "Ответ 7000 км/с.",
      ],
      answer: "7000 км/с",
      check: ["7000", "7000км/с", "7000 км/с"],
      solution: [
        { t: "formula", latex: String.raw`v=7000.` },
      ],
    },
    {
      id: "phgal-2",
      statement: String.raw`\(H=70\) км/(с·Мпк), скорость \(14000\) км/с. Найдите расстояние.`,
      hints: [
        String.raw`\(d=v/H\).`,
        "Ответ 200 Мпк.",
      ],
      answer: "200 Мпк",
      check: ["200", "200Мпк", "200 Мпк"],
      solution: [
        { t: "formula", latex: String.raw`d=200.` },
      ],
    },
    {
      id: "phgal-3",
      statement: String.raw`Красное смещение \(z=0{,}01\). Найдите скорость.`,
      hints: [
        String.raw`\(v=cz\).`,
        "Ответ 3000 км/с.",
      ],
      answer: "3000 км/с",
      check: ["3000", "3000км/с", "3000 км/с"],
      solution: [
        { t: "formula", latex: String.raw`v=3000.` },
      ],
    },
    {
      id: "phgal-4",
      statement: String.raw`\(H=70\) км/(с·Мпк), расстояние \(200\) Мпк. Найдите скорость.`,
      hints: [
        String.raw`\(70\cdot200\).`,
        "Ответ 14000 км/с.",
      ],
      answer: "14000 км/с",
      check: ["14000", "14000км/с", "14000 км/с"],
      solution: [
        { t: "formula", latex: String.raw`v=14000.` },
      ],
    },
    {
      id: "phgal-5",
      statement: String.raw`Скорость \(6000\) км/с. Найдите красное смещение.`,
      hints: [
        String.raw`\(z=v/c\).`,
        "Ответ 0,02.",
      ],
      answer: "0,02",
      check: ["0.02", "0,02"],
      solution: [
        { t: "formula", latex: String.raw`z=0{,}02.` },
      ],
    },
    {
      id: "phgal-6",
      statement: String.raw`Красное смещение \(z=0{,}02\). Найдите скорость.`,
      hints: [
        String.raw`\(v=cz\).`,
        "Ответ 6000 км/с.",
      ],
      answer: "6000 км/с",
      check: ["6000", "6000км/с", "6000 км/с"],
      solution: [
        { t: "formula", latex: String.raw`v=6000.` },
      ],
    },
    {
      id: "phgal-7",
      statement: String.raw`\(H=70\) км/(с·Мпк), скорость \(21000\) км/с. Найдите расстояние.`,
      hints: [
        String.raw`\(21000/70\).`,
        "Ответ 300 Мпк.",
      ],
      answer: "300 Мпк",
      check: ["300", "300Мпк", "300 Мпк"],
      solution: [
        { t: "formula", latex: String.raw`d=300.` },
      ],
    },
    {
      id: "phgal-8",
      statement: String.raw`Постоянная Хаббла \(70\) км/(с·Мпк). Найдите время Хаббла в условных единицах (примерно).`,
      hints: [
        String.raw`\(t=1/H\).`,
        "Ответ около 14 млрд лет.",
      ],
      answer: "≈14 млрд лет",
      check: ["14", "14млрд", "14 млрд лет"],
      solution: [
        { t: "p", text: "Время Хаббла около 14 млрд лет." },
      ],
    },
  ],

  commonMistakes: [
    "Путают скорость удаления и расстояние.",
    "Неверно переводят Мпк в км.",
    "Считают, что Земля — центр расширения.",
    "Путают красное смещение и скорость.",
    "Считают, что закон Хаббла действует только для близких галактик.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Хаббла", String.raw`\(v=Hd\)`],
      ["Постоянная", String.raw`\(H=v/d\)`],
      ["Расстояние", String.raw`\(d=v/H\)`],
      ["Красное смещение", String.raw`\(z=\Delta\lambda/\lambda_0\)`],
      ["Скорость", String.raw`\(v=cz\)`],
      ["Время Хаббла", String.raw`\(t=1/H\)`],
      ["Расстояние по z", String.raw`\(d=cz/H\)`],
      ["Постоянная Хаббла", String.raw`\(H\approx70\)`],
    ],
  },

  cards: [
    {
      id: "phgal-card-1",
      front: "Закон Хаббла?",
      back: "v = Hd.",
    },
    {
      id: "phgal-card-2",
      front: "Красное смещение?",
      back: "z = Δλ/λ₀.",
    },
    {
      id: "phgal-card-3",
      front: "Постоянная Хаббла?",
      back: "≈70 км/(с·Мпк).",
    },
  ],

  related: ["phys-astro-solar-system", "phys-emo-waves", "phys-srt-energy"],
};
