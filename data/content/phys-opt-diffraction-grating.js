/* ============================================================
   Тема «Дифракционная решётка».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-diffraction-grating",

  theory: [
    { t: "h", text: "Дифракционная решётка" },
    {
      t: "definition",
      term: "Дифракционная решётка",
      text: "Система большого числа узких параллельных щелей, используемая для разложения света в спектр.",
    },
    {
      t: "definition",
      term: "Период решётки",
      text: "Сумма ширины щели и ширины непрозрачного промежутка.",
    },
    {
      t: "law",
      title: "Дифракционная решётка",
      statement: "Условие главного максимума: произведение периода решётки на синус угла равно произведению порядка максимума на длину волны.",
      formula: String.raw`d\sin\varphi=k\lambda`,
      conditions: "Дифракционная решётка.",
      meaning: "Позволяет определять длину волны по углу максимума.",
    },
    {
      t: "formula",
      latex: String.raw`d\sin\varphi=k\lambda`,
      caption: "Условие главного максимума",
      variables: String.raw`\(d\) — период, \(\varphi\) — угол, \(k\) — порядок, \(\lambda\) — длина волны.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(d=2\cdot10^{-6}\), \(k=1\), \(\lambda=0{,}5\cdot10^{-6}\): \(\sin\varphi=0{,}25\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\varphi=\frac{k\lambda}{d}`,
      caption: "Синус угла",
      variables: String.raw`\(d\) — период решётки.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(\sin\varphi=0{,}25\).`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{k\lambda}{\sin\varphi}`,
      caption: "Период решётки",
      variables: String.raw`\(k\) — порядок.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(d=2\cdot10^{-6}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{d\sin\varphi}{\lambda}`,
      caption: "Порядок максимума",
      variables: String.raw`\(d\) — период.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(k=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{d\sin\varphi}{k}`,
      caption: "Длина волны",
      variables: String.raw`\(d\) — период.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(\lambda=0{,}5\cdot10^{-6}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`d=a+b`,
      caption: "Период решётки",
      variables: String.raw`\(a\) — ширина щели, \(b\) — ширина промежутка.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`Период равен сумме ширины щели и промежутка.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac1N`,
      caption: "Период через число штрихов",
      variables: String.raw`\(N\) — число штрихов на единицу длины.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(N=500\) мм⁻¹: \(d=2\cdot10^{-6}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`N=\frac1d`,
      caption: "Число штрихов",
      variables: String.raw`\(d\) — период.`,
      conditions: "Дифракционная решётка.",
      example: String.raw`\(d=2\cdot10^{-6}\): \(N=5\cdot10^5\) м⁻¹.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac c\nu`,
      caption: "Длина волны",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Вакуум.",
      example: String.raw`\(\lambda=c/\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`c=\lambda\nu`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c=3\cdot10^8\) м/с.`,
    },
    {
      t: "law",
      title: "Условие максимума",
      statement: "Главные максимумы наблюдаются при разности хода, кратной длине волны.",
      formula: String.raw`d\sin\varphi=k\lambda`,
      conditions: "Дифракционная решётка.",
      meaning: "Порядок максимума — целое число.",
    },
    {
      t: "derivation",
      title: "Условие главного максимума",
      open: true,
      blocks: [
        { t: "p", text: "Разность хода волн от соседних щелей равна d sin φ." },
        { t: "p", text: "Для максимума разность хода кратна длине волны." },
        { t: "formula", latex: String.raw`d\sin\varphi=k\lambda.` },
      ],
    },
    {
      t: "theorem",
      title: "Условие главного максимума",
      statement: String.raw`\(d\sin\varphi=k\lambda\).`,
      conditions: "Дифракционная решётка.",
      proof: [
        { t: "p", text: "Волны от соседних щелей приходят в фазе." },
        { t: "p", text: "Разность хода равна kλ." },
      ],
    },
    {
      t: "svg",
      title: "Дифракционная решётка",
      caption: "Щели решётки дают систему максимумов.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Дифракционная решётка">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="80" width="320" height="40"/>
    <line x1="220" y1="80" x2="220" y2="120"/>
    <line x1="260" y1="80" x2="260" y2="120"/>
    <line x1="300" y1="80" x2="300" y2="120"/>
    <line x1="340" y1="80" x2="340" y2="120"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="250" y="70">d</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Дифракционная решётка разлагает свет в спектр. Положение максимумов определяется формулой d sin φ = kλ.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Решётка — много щелей, которые дают яркие максимумы.",
    blocks: [
      {
        t: "p",
        text: "Для d = 2 · 10⁻⁶ м, k = 1, λ = 0,5 · 10⁻⁶ м: sin φ = 0,25.",
      },
      {
        t: "p",
        text: "Чем больше период, тем меньше угол.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      steps: [
        {
          text: String.raw`\(\sin\varphi=k\lambda/d\).`,
          why: "Условие максимума.",
        },
        {
          text: String.raw`\(\sin\varphi=0{,}25\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,25",
    },
    {
      title: "Средний пример",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(2\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      steps: [
        {
          text: String.raw`\(2\cdot0{,}5/2\).`,
          why: "Условие максимума.",
        },
        {
          text: String.raw`\(\sin\varphi=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(10^{-6}\) м. Найдите синус угла.`,
      steps: [
        {
          text: String.raw`\(1\cdot1/2\).`,
          why: "Условие максимума.",
        },
        {
          text: String.raw`\(\sin\varphi=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
  ],

  problems: [
    {
      id: "phog-1",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(\sin\varphi=k\lambda/d\).`,
        "Ответ 0,25.",
      ],
      answer: "0,25",
      check: ["0.25", "0,25"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}25.` },
      ],
    },
    {
      id: "phog-2",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(2\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(2\cdot0{,}5/2\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}5.` },
      ],
    },
    {
      id: "phog-3",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(1\cdot1/2\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}5.` },
      ],
    },
    {
      id: "phog-4",
      statement: String.raw`Период решётки \(4\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(0{,}5/4\).`,
        "Ответ 0,125.",
      ],
      answer: "0,125",
      check: ["0.125", "0,125"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}125.` },
      ],
    },
    {
      id: "phog-5",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(3\), длина волны \(0{,}5\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(3\cdot0{,}5/2\).`,
        "Ответ 0,75.",
      ],
      answer: "0,75",
      check: ["0.75", "0,75"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}75.` },
      ],
    },
    {
      id: "phog-6",
      statement: String.raw`Число штрихов решётки \(500\) мм⁻¹. Найдите период решётки.`,
      hints: [
        String.raw`\(d=1/N\).`,
        "Ответ 2·10⁻⁶ м.",
      ],
      answer: "2·10⁻⁶ м",
      check: ["2e-6", "2*10^-6", "2·10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`d=2\cdot10^{-6}.` },
      ],
    },
    {
      id: "phog-7",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), синус угла \(0{,}25\). Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=d\sin\varphi/k\).`,
        "Ответ 0,5·10⁻⁶ м.",
      ],
      answer: "0,5·10⁻⁶ м",
      check: ["5e-7", "5*10^-7", "0.5e-6", "0,5·10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=0{,}5\cdot10^{-6}.` },
      ],
    },
    {
      id: "phog-8",
      statement: String.raw`Период решётки \(2\cdot10^{-6}\) м, порядок \(1\), длина волны \(0{,}8\cdot10^{-6}\) м. Найдите синус угла.`,
      hints: [
        String.raw`\(0{,}8/2\).`,
        "Ответ 0,4.",
      ],
      answer: "0,4",
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`\sin\varphi=0{,}4.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают период решётки и длину волны.",
    "Забывают, что k — целое число.",
    "Неверно применяют формулу d sin φ = kλ.",
    "Считают, что период и число штрихов — одно и то же.",
    "Не учитывают максимальный порядок максимума.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Условие максимума", String.raw`\(d\sin\varphi=k\lambda\)`],
      ["Синус угла", String.raw`\(\sin\varphi=k\lambda/d\)`],
      ["Период", String.raw`\(d=k\lambda/\sin\varphi\)`],
      ["Порядок", String.raw`\(k=d\sin\varphi/\lambda\)`],
      ["Длина волны", String.raw`\(\lambda=d\sin\varphi/k\)`],
      ["Период", String.raw`\(d=a+b\)`],
      ["Число штрихов", String.raw`\(d=1/N\)`],
      ["Длина волны", String.raw`\(\lambda=c/\nu\)`],
    ],
  },

  cards: [
    {
      id: "phog-card-1",
      front: "Условие максимума решётки?",
      back: "d sin φ = kλ.",
    },
    {
      id: "phog-card-2",
      front: "Период решётки?",
      back: "d = a + b.",
    },
    {
      id: "phog-card-3",
      front: "Синус угла?",
      back: "sin φ = kλ/d.",
    },
  ],

  related: ["phys-opt-interference", "phys-opt-dispersion", "phys-emo-waves"],
};
