/* ============================================================
   Тема «Зеркала».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-mirrors",

  theory: [
    { t: "h", text: "Плоское зеркало" },
    {
      t: "definition",
      term: "Плоское зеркало",
      text: "Зеркало с плоской отражающей поверхностью.",
    },
    {
      t: "law",
      title: "Плоское зеркало",
      statement: "Изображение предмета в плоском зеркале мнимое, прямое, равное по размерам и расположено на таком же расстоянии за зеркалом, на каком предмет находится перед ним.",
      formula: String.raw`f=-d`,
      conditions: "Плоское зеркало.",
      meaning: "Изображение симметрично предмету.",
    },
    {
      t: "formula",
      latex: String.raw`f=-d`,
      caption: "Расстояние до изображения",
      variables: String.raw`\(d\) — расстояние до предмета, \(f\) — до изображения.`,
      conditions: "Плоское зеркало.",
      example: String.raw`\(d=2\): изображение на \(2\) м за зеркалом.`,
    },
    {
      t: "formula",
      latex: String.raw`H=h`,
      caption: "Размер изображения",
      variables: String.raw`\(h\) — высота предмета, \(H\) — высота изображения.`,
      conditions: "Плоское зеркало.",
      example: String.raw`Изображение в натуральную величину.`,
    },
    { t: "h", text: "Сферические зеркала" },
    {
      t: "definition",
      term: "Сферическое зеркало",
      text: "Зеркало, отражающая поверхность которого является частью сферы.",
    },
    {
      t: "formula",
      latex: String.raw`F=\frac R2`,
      caption: "Фокусное расстояние",
      variables: String.raw`\(R\) — радиус кривизны зеркала.`,
      conditions: "Сферическое зеркало.",
      example: String.raw`\(R=0{,}4\): \(F=0{,}2\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`R=2F`,
      caption: "Радиус кривизны",
      variables: String.raw`\(F\) — фокусное расстояние.`,
      conditions: "Сферическое зеркало.",
      example: String.raw`\(F=0{,}5\): \(R=1\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`D=\frac1F`,
      caption: "Оптическая сила",
      variables: String.raw`\(D\) — оптическая сила.`,
      conditions: "Зеркало.",
      example: String.raw`\(F=0{,}5\): \(D=2\) дптр.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac1F=\frac1d+\frac1f`,
      caption: "Формула сферического зеркала",
      variables: String.raw`\(d\) — расстояние до предмета, \(f\) — до изображения.`,
      conditions: "Сферическое зеркало.",
      example: String.raw`\(F=0{,}2\), \(d=0{,}3\): \(f=0{,}6\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{df}{d+f}`,
      caption: "Фокусное расстояние",
      variables: String.raw`\(d,f\) — расстояния.`,
      conditions: "Сферическое зеркало.",
      example: String.raw`\(d=0{,}3\), \(f=0{,}6\): \(F=0{,}2\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`f=\frac{Fd}{d-F}`,
      caption: "Расстояние до изображения",
      variables: String.raw`\(F\) — фокусное расстояние.`,
      conditions: "Сферическое зеркало.",
      example: String.raw`\(F=0{,}2\), \(d=0{,}3\): \(f=0{,}6\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{Ff}{f-F}`,
      caption: "Расстояние до предмета",
      variables: String.raw`\(f\) — расстояние до изображения.`,
      conditions: "Сферическое зеркало.",
      example: String.raw`\(F=0{,}2\), \(f=0{,}6\): \(d=0{,}3\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\Gamma=\frac Hh`,
      caption: "Линейное увеличение",
      variables: String.raw`\(H\) — высота изображения, \(h\) — высота предмета.`,
      conditions: "Зеркало.",
      example: String.raw`\(H=0{,}6\), \(h=0{,}3\): \(\Gamma=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Gamma=\frac fd`,
      caption: "Увеличение через расстояния",
      variables: String.raw`\(f\) — расстояние до изображения.`,
      conditions: "Сферическое зеркало.",
      example: String.raw`\(f=0{,}6\), \(d=0{,}3\): \(\Gamma=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`H=\Gamma h`,
      caption: "Высота изображения",
      variables: String.raw`\(\Gamma\) — увеличение.`,
      conditions: "Зеркало.",
      example: String.raw`\(\Gamma=2\), \(h=0{,}3\): \(H=0{,}6\) м.`,
    },
    {
      t: "law",
      title: "Сферическое зеркало",
      statement: "Фокусное расстояние сферического зеркала равно половине радиуса его кривизны.",
      formula: String.raw`F=\frac R2`,
      conditions: "Сферическое зеркало.",
      meaning: "Фокус находится посередине между центром и вершиной зеркала.",
    },
    {
      t: "derivation",
      title: "Формула сферического зеркала",
      open: true,
      blocks: [
        { t: "p", text: "Построение изображения в сферическом зеркале даёт подобие треугольников." },
        { t: "p", text: "Отношение расстояний связано с фокусным расстоянием." },
        { t: "formula", latex: String.raw`\frac1F=\frac1d+\frac1f.` },
      ],
    },
    {
      t: "theorem",
      title: "Формула сферического зеркала",
      statement: String.raw`\(1/F=1/d+1/f\).`,
      conditions: "Сферическое зеркало.",
      proof: [
        { t: "p", text: "Из подобия треугольников следует соотношение расстояний." },
        { t: "p", text: "С учётом знаков получается формула зеркала." },
      ],
    },
    {
      t: "svg",
      title: "Сферическое зеркало",
      caption: "Лучи, параллельные оси, собираются в фокусе.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сферическое зеркало">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <path d="M 380 60 Q 300 140 380 220"/>
    <line x1="120" y1="140" x2="360" y2="140"/>
    <line x1="160" y1="90" x2="360" y2="140"/>
    <line x1="160" y1="190" x2="360" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="150" y="70">F</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Плоское зеркало даёт мнимое прямое изображение. Сферическое зеркало может давать действительное или мнимое изображение; его фокусное расстояние равно половине радиуса кривизны.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Плоское зеркало показывает изображение на том же расстоянии за собой.",
    blocks: [
      {
        t: "p",
        text: "Изображение в плоском зеркале мнимое, прямое, в натуральную величину.",
      },
      {
        t: "p",
        text: "У сферического зеркала фокус на половине радиуса.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Предмет находится на расстоянии \(2\) м от плоского зеркала. На каком расстоянии за зеркалом его изображение?`,
      steps: [
        {
          text: String.raw`\(f=-d\).`,
          why: "Плоское зеркало.",
        },
        {
          text: "Изображение на 2 м за зеркалом.",
          why: "Симметрия.",
        },
      ],
      answer: "2 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Радиус кривизны сферического зеркала \(0{,}4\) м. Найдите фокусное расстояние.`,
      steps: [
        {
          text: String.raw`\(F=R/2\).`,
          why: "Формула сферического зеркала.",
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
      statement: String.raw`Фокусное расстояние \(0{,}2\) м, предмет на \(0{,}3\) м. Найдите расстояние до изображения.`,
      steps: [
        {
          text: String.raw`\(f=Fd/(d-F)\).`,
          why: "Формула зеркала.",
        },
        {
          text: String.raw`\(f=0{,}6\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,6 м",
    },
  ],

  problems: [
    {
      id: "phmir-1",
      statement: String.raw`Предмет находится на расстоянии \(2\) м от плоского зеркала. На каком расстоянии за зеркалом его изображение?`,
      hints: [
        String.raw`\(f=-d\).`,
        "Ответ 2 м.",
      ],
      answer: "2 м",
      check: ["2", "2м", "2 м"],
      solution: [
        { t: "formula", latex: String.raw`f=-2.` },
      ],
    },
    {
      id: "phmir-2",
      statement: String.raw`Радиус кривизны сферического зеркала \(0{,}4\) м. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(F=R/2\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}2.` },
      ],
    },
    {
      id: "phmir-3",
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
    {
      id: "phmir-4",
      statement: String.raw`Радиус кривизны сферического зеркала \(1\) м. Найдите фокусное расстояние.`,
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
      id: "phmir-5",
      statement: String.raw`Фокусное расстояние \(0{,}5\) м. Найдите оптическую силу.`,
      hints: [
        String.raw`\(D=1/F\).`,
        "Ответ 2 дптр.",
      ],
      answer: "2 дптр",
      check: ["2", "2дптр", "2 дптр"],
      solution: [
        { t: "formula", latex: String.raw`D=2.` },
      ],
    },
    {
      id: "phmir-6",
      statement: String.raw`Высота изображения \(0{,}6\) м, высота предмета \(0{,}3\) м. Найдите увеличение.`,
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
    {
      id: "phmir-7",
      statement: String.raw`Фокусное расстояние \(0{,}1\) м, предмет на \(0{,}2\) м. Найдите расстояние до изображения.`,
      hints: [
        String.raw`\(f=Fd/(d-F)\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`f=0{,}2.` },
      ],
    },
    {
      id: "phmir-8",
      statement: String.raw`Радиус кривизны сферического зеркала \(0{,}8\) м. Найдите фокусное расстояние.`,
      hints: [
        String.raw`\(F=0{,}8/2\).`,
        "Ответ 0,4 м.",
      ],
      answer: "0,4 м",
      check: ["0.4", "0,4", "0.4м", "0,4 м"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}4.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают изображение в плоском зеркале действительным.",
    "Путают расстояние до предмета и до изображения.",
    "Забывают, что фокус зеркала на половине радиуса.",
    "Неверно применяют формулу зеркала.",
    "Путают собирающее и рассеивающее зеркало.",
    "Ошибаются в знаках при построении.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Плоское зеркало", String.raw`\(f=-d\)`],
      ["Размер", String.raw`\(H=h\)`],
      ["Фокус", String.raw`\(F=R/2\)`],
      ["Радиус", String.raw`\(R=2F\)`],
      ["Оптическая сила", String.raw`\(D=1/F\)`],
      ["Формула зеркала", String.raw`\(1/F=1/d+1/f\)`],
      ["Фокус через d и f", String.raw`\(F=df/(d+f)\)`],
      ["Увеличение", String.raw`\(\Gamma=H/h=f/d\)`],
    ],
  },

  cards: [
    {
      id: "phmir-card-1",
      front: "Изображение в плоском зеркале?",
      back: "Мнимое, прямое, в натуральную величину.",
    },
    {
      id: "phmir-card-2",
      front: "Фокус сферического зеркала?",
      back: "F = R/2.",
    },
    {
      id: "phmir-card-3",
      front: "Формула сферического зеркала?",
      back: "1/F = 1/d + 1/f.",
    },
  ],

  related: ["phys-opt-reflection", "phys-opt-lenses", "phys-opt-thin-lens"],
};
