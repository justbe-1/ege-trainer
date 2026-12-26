/* ============================================================
   Тема «Формула тонкой линзы».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-thin-lens",

  theory: [
    { t: "h", text: "Формула тонкой линзы" },
    {
      t: "definition",
      term: "Формула тонкой линзы",
      text: "Соотношение между фокусным расстоянием линзы, расстоянием от предмета до линзы и расстоянием от линзы до изображения.",
    },
    {
      t: "law",
      title: "Формула тонкой линзы",
      statement: "Сумма обратных расстояний от предмета до линзы и от линзы до изображения равна обратному фокусному расстоянию.",
      formula: String.raw`\frac1F=\frac1d+\frac1f`,
      conditions: "Тонкая линза, действительное изображение.",
      meaning: "Связывает три расстояния.",
    },
    {
      t: "formula",
      latex: String.raw`\frac1F=\frac1d+\frac1f`,
      caption: "Формула тонкой линзы",
      variables: String.raw`\(F\) — фокусное расстояние, \(d\) — расстояние до предмета, \(f\) — до изображения.`,
      conditions: "Тонкая линза.",
      example: String.raw`\(d=0{,}3\), \(f=0{,}6\): \(F=0{,}2\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{df}{d+f}`,
      caption: "Фокусное расстояние",
      variables: String.raw`\(d,f\) — расстояния.`,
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
      latex: String.raw`D=\frac1F`,
      caption: "Оптическая сила",
      variables: String.raw`\(D\) — оптическая сила.`,
      conditions: "Линза.",
      example: String.raw`\(F=0{,}2\): \(D=5\) дптр.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac1D`,
      caption: "Фокусное расстояние",
      variables: String.raw`\(D\) — оптическая сила.`,
      conditions: "Линза.",
      example: String.raw`\(D=10\): \(F=0{,}1\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\Gamma=\frac fd`,
      caption: "Линейное увеличение",
      variables: String.raw`\(\Gamma\) — увеличение.`,
      conditions: "Тонкая линза.",
      example: String.raw`\(f=0{,}4\), \(d=0{,}2\): \(\Gamma=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Gamma=\frac Hh`,
      caption: "Увеличение через высоты",
      variables: String.raw`\(H\) — высота изображения, \(h\) — высота предмета.`,
      conditions: "Тонкая линза.",
      example: String.raw`\(H=0{,}4\), \(h=0{,}2\): \(\Gamma=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`H=\Gamma h`,
      caption: "Высота изображения",
      variables: String.raw`\(\Gamma\) — увеличение.`,
      conditions: "Тонкая линза.",
      example: String.raw`\(\Gamma=2\), \(h=0{,}2\): \(H=0{,}4\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac1F=\frac1d-\frac1f`,
      caption: "Мнимое изображение",
      variables: String.raw`\(f\) — расстояние до мнимого изображения.`,
      conditions: "Рассеивающая линза или мнимое изображение.",
      example: String.raw`Знак меняется для мнимого изображения.`,
    },
    {
      t: "law",
      title: "Увеличение линзы",
      statement: "Линейное увеличение равно отношению расстояния до изображения к расстоянию до предмета.",
      formula: String.raw`\Gamma=\frac fd`,
      conditions: "Тонкая линза.",
      meaning: "Увеличение показывает, во сколько раз изображение больше предмета.",
    },
    {
      t: "derivation",
      title: "Формула тонкой линзы",
      open: true,
      blocks: [
        { t: "p", text: "Построение изображения даёт подобные треугольники." },
        { t: "p", text: "Отношение сторон связано с расстояниями d и f." },
        { t: "formula", latex: String.raw`\frac1F=\frac1d+\frac1f.` },
      ],
    },
    {
      t: "theorem",
      title: "Формула тонкой линзы",
      statement: String.raw`\(1/F=1/d+1/f\).`,
      conditions: "Тонкая линза.",
      proof: [
        { t: "p", text: "Из подобия треугольников следует соотношение расстояний." },
        { t: "p", text: "С учётом знаков получается формула линзы." },
      ],
    },
    {
      t: "svg",
      title: "Тонкая линза",
      caption: "Изображение строится с помощью лучей, проходящих через фокус и оптический центр.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Тонкая линза">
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
      text: "Формула тонкой линзы связывает фокусное расстояние, расстояние до предмета и расстояние до изображения. Увеличение равно отношению этих расстояний.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Три расстояния связаны одной формулой.",
    blocks: [
      {
        t: "p",
        text: "Предмет на 0,3 м, изображение на 0,6 м: 1/F = 1/0,3 + 1/0,6 = 5, значит F = 0,2 м.",
      },
      {
        t: "p",
        text: "Увеличение: Γ = f/d.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Предмет на расстоянии \(0{,}3\) м от линзы, изображение — на \(0{,}6\) м. Найдите фокусное расстояние.`,
      steps: [
        {
          text: String.raw`\(1/F=1/d+1/f\).`,
          why: "Формула тонкой линзы.",
        },
        {
          text: String.raw`\(F=0{,}2\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,2 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Предмет на \(0{,}4\) м, изображение на \(0{,}4\) м. Найдите фокусное расстояние.`,
      steps: [
        {
          text: String.raw`\(1/F=1/0{,}4+1/0{,}4\).`,
          why: "Формула тонкой линзы.",
        },
        {
          text: String.raw`\(F=0{,}2\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,2 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Предмет на \(0{,}6\) м, изображение на \(0{,}3\) м. Найдите фокусное расстояние.`,
      steps: [
        {
          text: String.raw`\(1/F=1/0{,}6+1/0{,}3\).`,
          why: "Формула тонкой линзы.",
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
      id: "phtl-1",
      statement: String.raw`Предмет на расстоянии \(0{,}3\) м от линзы, изображение — на \(0{,}6\) м. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(1/F=1/d+1/f\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}2.` },
      ],
    },
    {
      id: "phtl-2",
      statement: String.raw`Предмет на \(0{,}4\) м, изображение на \(0{,}4\) м. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(1/0{,}4+1/0{,}4\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}2.` },
      ],
    },
    {
      id: "phtl-3",
      statement: String.raw`Предмет на \(0{,}6\) м, изображение на \(0{,}3\) м. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(1/0{,}6+1/0{,}3\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}2.` },
      ],
    },
    {
      id: "phtl-4",
      statement: String.raw`Фокусное расстояние \(0{,}2\) м, предмет на \(0{,}4\) м. Найдите расстояние до изображения.`,
      hints: [
        String.raw`\(f=Fd/(d-F)\).`,
        "Ответ 0,4 м.",
      ],
      answer: "0,4 м",
      check: ["0.4", "0,4", "0.4м", "0,4 м"],
      solution: [
        { t: "formula", latex: String.raw`f=0{,}4.` },
      ],
    },
    {
      id: "phtl-5",
      statement: String.raw`Фокусное расстояние \(0{,}1\) м, предмет на \(0{,}3\) м. Найдите расстояние до изображения.`,
      hints: [
        String.raw`\(f=Fd/(d-F)\).`,
        "Ответ 0,15 м.",
      ],
      answer: "0,15 м",
      check: ["0.15", "0,15", "0.15м", "0,15 м"],
      solution: [
        { t: "formula", latex: String.raw`f=0{,}15.` },
      ],
    },
    {
      id: "phtl-6",
      statement: String.raw`Расстояние до изображения \(0{,}4\) м, расстояние до предмета \(0{,}2\) м. Найдите увеличение.`,
      hints: [
        String.raw`\(\Gamma=f/d\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\Gamma=2.` },
      ],
    },
    {
      id: "phtl-7",
      statement: String.raw`Предмет на \(0{,}3\) м, изображение на \(0{,}6\) м. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(F=df/(d+f)\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}2.` },
      ],
    },
    {
      id: "phtl-8",
      statement: String.raw`Фокусное расстояние \(0{,}2\) м, предмет на \(0{,}3\) м. Найдите расстояние до изображения.`,
      hints: [
        String.raw`\(f=Fd/(d-F)\).`,
        "Ответ 0,6 м.",
      ],
      answer: "0,6 м",
      check: ["0.6", "0,6", "0.6м", "0,6 м"],
      solution: [
        { t: "formula", latex: String.raw`f=0{,}6.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают d и f.",
    "Забывают перевести сантиметры в метры.",
    "Считают, что формула тонкой линзы не зависит от знаков.",
    "Неверно вычисляют увеличение.",
    "Путают мнимое и действительное изображение.",
    "Ошибаются в единицах оптической силы.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Формула линзы", String.raw`\(1/F=1/d+1/f\)`],
      ["Фокус", String.raw`\(F=df/(d+f)\)`],
      ["Изображение", String.raw`\(f=Fd/(d-F)\)`],
      ["Предмет", String.raw`\(d=Ff/(f-F)\)`],
      ["Оптическая сила", String.raw`\(D=1/F\)`],
      ["Фокус через D", String.raw`\(F=1/D\)`],
      ["Увеличение", String.raw`\(\Gamma=f/d\)`],
      ["Мнимое изображение", String.raw`\(1/F=1/d-1/f\)`],
    ],
  },

  cards: [
    {
      id: "phtl-card-1",
      front: "Формула тонкой линзы?",
      back: "1/F = 1/d + 1/f.",
    },
    {
      id: "phtl-card-2",
      front: "Фокусное расстояние через d и f?",
      back: "F = df/(d + f).",
    },
    {
      id: "phtl-card-3",
      front: "Увеличение линзы?",
      back: "Γ = f/d = H/h.",
    },
  ],

  related: ["phys-opt-lenses", "phys-opt-reflection", "phys-opt-mirrors"],
};
