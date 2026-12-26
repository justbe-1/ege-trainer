/* ============================================================
   Тема «Линзы и построение изображений».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-lenses",

  theory: [
    { t: "h", text: "Линзы" },
    {
      t: "definition",
      term: "Линза",
      text: "Прозрачное тело, ограниченное сферическими поверхностями, преломляющее свет.",
    },
    {
      t: "definition",
      term: "Собирающая линза",
      text: "Линза, толще в центре, чем у краёв; параллельные лучи собираются в фокусе.",
    },
    {
      t: "definition",
      term: "Рассеивающая линза",
      text: "Линза, тоньше в центре, чем у краёв; параллельные лучи расходятся.",
    },
    {
      t: "law",
      title: "Собирающая линза",
      statement: "Параллельные лучи после собирающей линзы пересекаются в фокусе; оптическая сила положительна.",
      formula: String.raw`D>0`,
      conditions: "Собирающая линза.",
      meaning: "Фокус действительный.",
    },
    {
      t: "law",
      title: "Рассеивающая линза",
      statement: "Параллельные лучи после рассеивающей линзы расходятся; их продолжения пересекаются в мнимом фокусе; оптическая сила отрицательна.",
      formula: String.raw`D<0`,
      conditions: "Рассеивающая линза.",
      meaning: "Фокус мнимый.",
    },
    {
      t: "formula",
      latex: String.raw`D=\frac1F`,
      caption: "Оптическая сила",
      variables: String.raw`\(D\) — оптическая сила, \(F\) — фокусное расстояние.`,
      conditions: "Линза.",
      example: String.raw`\(F=0{,}1\): \(D=10\) дптр.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac1D`,
      caption: "Фокусное расстояние",
      variables: String.raw`\(D\) — оптическая сила.`,
      conditions: "Линза.",
      example: String.raw`\(D=5\): \(F=0{,}2\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`D=D_1+D_2`,
      caption: "Сумма оптических сил",
      variables: String.raw`\(D_1,D_2\) — оптические силы линз.`,
      conditions: "Тонкие линзы в контакте.",
      example: String.raw`\(D_1=3\), \(D_2=2\): \(D=5\) дптр.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac1F=\frac1d+\frac1f`,
      caption: "Формула тонкой линзы",
      variables: String.raw`\(d\) — расстояние до предмета, \(f\) — до изображения.`,
      conditions: "Тонкая линза.",
      example: String.raw`\(d=0{,}3\), \(f=0{,}6\): \(F=0{,}2\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`f=\frac{Fd}{d-F}`,
      caption: "Расстояние до изображения",
      variables: String.raw`\(F\) — фокусное расстояние.`,
      conditions: "Тонкая линза.",
      example: String.raw`\(F=0{,}2\), \(d=0{,}4\): \(f=0{,}4\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{Ff}{f-F}`,
      caption: "Расстояние до предмета",
      variables: String.raw`\(f\) — расстояние до изображения.`,
      conditions: "Тонкая линза.",
      example: String.raw`\(F=0{,}2\), \(f=0{,}4\): \(d=0{,}4\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\Gamma=\frac fd`,
      caption: "Увеличение",
      variables: String.raw`\(\Gamma\) — увеличение.`,
      conditions: "Линза.",
      example: String.raw`\(f=0{,}4\), \(d=0{,}2\): \(\Gamma=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Gamma=\frac Hh`,
      caption: "Увеличение через высоты",
      variables: String.raw`\(H\) — высота изображения, \(h\) — высота предмета.`,
      conditions: "Линза.",
      example: String.raw`\(H=0{,}4\), \(h=0{,}2\): \(\Gamma=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`H=\Gamma h`,
      caption: "Высота изображения",
      variables: String.raw`\(\Gamma\) — увеличение.`,
      conditions: "Линза.",
      example: String.raw`\(\Gamma=2\), \(h=0{,}2\): \(H=0{,}4\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`D>0`,
      caption: "Собирающая линза",
      variables: String.raw`\(D\) — оптическая сила.`,
      conditions: "Собирающая линза.",
      example: String.raw`Положительная оптическая сила.`,
    },
    {
      t: "formula",
      latex: String.raw`D<0`,
      caption: "Рассеивающая линза",
      variables: String.raw`\(D\) — оптическая сила.`,
      conditions: "Рассеивающая линза.",
      example: String.raw`Отрицательная оптическая сила.`,
    },
    {
      t: "derivation",
      title: "Оптическая сила",
      open: true,
      blocks: [
        { t: "p", text: "Оптическая сила — величина, обратная фокусному расстоянию." },
        { t: "formula", latex: String.raw`D=\frac1F.` },
        { t: "p", text: "При контакте тонких линз оптические силы складываются." },
      ],
    },
    {
      t: "theorem",
      title: "Оптическая сила",
      statement: String.raw`\(D=1/F\).`,
      conditions: "Линза.",
      proof: [
        { t: "p", text: "Оптическая сила характеризует преломляющую способность линзы." },
        { t: "p", text: "Чем меньше фокусное расстояние, тем больше оптическая сила." },
      ],
    },
    {
      t: "svg",
      title: "Линза",
      caption: "Собирающая линза собирает параллельные лучи в фокусе.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Линза">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <ellipse cx="280" cy="140" rx="30" ry="80"/>
    <line x1="120" y1="140" x2="460" y2="140"/>
    <line x1="180" y1="90" x2="280" y2="140"/>
    <line x1="180" y1="190" x2="280" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="140">F</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Линзы бывают собирающими и рассеивающими. Оптическая сила равна обратному фокусному расстоянию и измеряется в диоптриях.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем короче фокус, тем «сильнее» линза.",
    blocks: [
      {
        t: "p",
        text: "Фокусное расстояние 0,1 м — оптическая сила 1/0,1 = 10 дптр.",
      },
      {
        t: "p",
        text: "Собирающая линза толще в центре, рассеивающая — тоньше.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Фокусное расстояние собирающей линзы \(0{,}1\) м. Найдите оптическую силу.`,
      steps: [
        {
          text: String.raw`\(D=1/F\).`,
          why: "Оптическая сила.",
        },
        {
          text: String.raw`\(D=10\) дптр.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 дптр",
    },
    {
      title: "Средний пример",
      statement: String.raw`Фокусное расстояние линзы \(0{,}25\) м. Найдите оптическую силу.`,
      steps: [
        {
          text: String.raw`\(D=1/0{,}25\).`,
          why: "Оптическая сила.",
        },
        {
          text: String.raw`\(D=4\) дптр.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 дптр",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Оптическая сила линзы \(5\) дптр. Найдите фокусное расстояние.`,
      steps: [
        {
          text: String.raw`\(F=1/D\).`,
          why: "Фокусное расстояние.",
        },
        {
          text: String.raw`\(F=0{,}2\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,2 м",
    },
  ],

  problems: [
    {
      id: "phol-1",
      statement: String.raw`Фокусное расстояние собирающей линзы \(0{,}1\) м. Найдите оптическую силу.`,
      hints: [
        String.raw`\(D=1/F\).`,
        "Ответ 10 дптр.",
      ],
      answer: "10 дптр",
      check: ["10", "10дптр", "10 дптр"],
      solution: [
        { t: "formula", latex: String.raw`D=10.` },
      ],
    },
    {
      id: "phol-2",
      statement: String.raw`Фокусное расстояние линзы \(0{,}25\) м. Найдите оптическую силу.`,
      hints: [
        String.raw`\(1/0{,}25\).`,
        "Ответ 4 дптр.",
      ],
      answer: "4 дптр",
      check: ["4", "4дптр", "4 дптр"],
      solution: [
        { t: "formula", latex: String.raw`D=4.` },
      ],
    },
    {
      id: "phol-3",
      statement: String.raw`Оптическая сила линзы \(5\) дптр. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(F=1/D\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}2.` },
      ],
    },
    {
      id: "phol-4",
      statement: String.raw`Оптическая сила линзы \(2\) дптр. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(F=1/2\).`,
        "Ответ 0,5 м.",
      ],
      answer: "0,5 м",
      check: ["0.5", "0,5", "0.5м", "0,5 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}5.` },
      ],
    },
    {
      id: "phol-5",
      statement: String.raw`Фокусное расстояние линзы \(0{,}5\) м. Найдите оптическую силу.`,
      hints: [
        String.raw`\(D=1/0{,}5\).`,
        "Ответ 2 дптр.",
      ],
      answer: "2 дптр",
      check: ["2", "2дптр", "2 дптр"],
      solution: [
        { t: "formula", latex: String.raw`D=2.` },
      ],
    },
    {
      id: "phol-6",
      statement: String.raw`Оптические силы двух тонких линз \(3\) дптр и \(2\) дптр. Найдите оптическую силу системы.`,
      hints: [
        String.raw`\(D=D_1+D_2\).`,
        "Ответ 5 дптр.",
      ],
      answer: "5 дптр",
      check: ["5", "5дптр", "5 дптр"],
      solution: [
        { t: "formula", latex: String.raw`D=5.` },
      ],
    },
    {
      id: "phol-7",
      statement: String.raw`Оптическая сила системы \(5\) дптр. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(F=1/5\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}2.` },
      ],
    },
    {
      id: "phol-8",
      statement: String.raw`Высота изображения \(0{,}4\) м, высота предмета \(0{,}2\) м. Найдите увеличение.`,
      hints: [
        String.raw`\(\Gamma=H/h\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\Gamma=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают собирающую и рассеивающую линзы.",
    "Забывают перевести фокусное расстояние в метры.",
    "Считают оптическую силу отрицательной для собирающей линзы.",
    "Неверно складывают оптические силы.",
    "Путают увеличение и высоту изображения.",
    "Ошибаются в построении изображений.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Оптическая сила", String.raw`\(D=1/F\)`],
      ["Фокусное расстояние", String.raw`\(F=1/D\)`],
      ["Система линз", String.raw`\(D=D_1+D_2\)`],
      ["Формула линзы", String.raw`\(1/F=1/d+1/f\)`],
      ["Расстояние до изображения", String.raw`\(f=Fd/(d-F)\)`],
      ["Расстояние до предмета", String.raw`\(d=Ff/(f-F)\)`],
      ["Увеличение", String.raw`\(\Gamma=f/d=H/h\)`],
      ["Высота изображения", String.raw`\(H=\Gamma h\)`],
    ],
  },

  cards: [
    {
      id: "phol-card-1",
      front: "Оптическая сила?",
      back: "D = 1/F.",
    },
    {
      id: "phol-card-2",
      front: "Собирающая линза?",
      back: "Толще в центре.",
    },
    {
      id: "phol-card-3",
      front: "Система тонких линз?",
      back: "D = D₁ + D₂.",
    },
  ],

  related: ["phys-opt-thin-lens", "phys-opt-reflection", "phys-opt-interference"],
};
