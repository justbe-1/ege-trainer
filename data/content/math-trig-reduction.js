/* ============================================================
   Тема «Формулы приведения».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-reduction",

  theory: [
    { t: "h", text: "Что такое формулы приведения" },
    {
      t: "definition",
      term: "Формулы приведения",
      text: "Тождества, которые позволяют выразить тригонометрическую функцию угла вида π/2 ± α, π ± α, 3π/2 ± α, 2π ± α через функцию острого угла α.",
    },
    {
      t: "p",
      text: "Угол α в формулах приведения считают острым. Знак результата определяют по четверти, в которой находится исходный угол, а название функции — по правилу: если угол содержит нечётное число π/2, функция меняется на кофункцию; если чётное — не меняется.",
    },
    {
      t: "olist",
      items: [
        "Определяют четверть исходного угла.",
        "Устанавливают знак исходной функции в этой четверти.",
        "Смотрят на вид угла: π/2 ± α или 3π/2 ± α — функция меняется на кофункцию; π ± α или 2π ± α — не меняется.",
        "Записывают результат с найденным знаком и при необходимости применяют периодичность.",
      ],
    },
    { t: "h", text: "Формулы для углов π/2 ± α" },
    {
      t: "formula",
      latex: String.raw`\sin\left(\frac\pi2-\alpha\right)=\cos\alpha,\quad \cos\left(\frac\pi2-\alpha\right)=\sin\alpha,\quad \tan\left(\frac\pi2-\alpha\right)=\cot\alpha,\quad \cot\left(\frac\pi2-\alpha\right)=\tan\alpha`,
      caption: "Приведение угла π/2 − α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\sin(90^\circ-30^\circ)=\cos30^\circ=\frac{\sqrt3}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\left(\frac\pi2+\alpha\right)=\cos\alpha,\quad \cos\left(\frac\pi2+\alpha\right)=-\sin\alpha,\quad \tan\left(\frac\pi2+\alpha\right)=-\cot\alpha,\quad \cot\left(\frac\pi2+\alpha\right)=-\tan\alpha`,
      caption: "Приведение угла π/2 + α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\cos(90^\circ+30^\circ)=-\sin30^\circ=-\frac12\).`,
    },
    { t: "h", text: "Формулы для углов π ± α" },
    {
      t: "formula",
      latex: String.raw`\sin(\pi-\alpha)=\sin\alpha,\quad \cos(\pi-\alpha)=-\cos\alpha,\quad \tan(\pi-\alpha)=-\tan\alpha,\quad \cot(\pi-\alpha)=-\cot\alpha`,
      caption: "Приведение угла π − α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\sin150^\circ=\sin30^\circ=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(\pi+\alpha)=-\sin\alpha,\quad \cos(\pi+\alpha)=-\cos\alpha,\quad \tan(\pi+\alpha)=\tan\alpha,\quad \cot(\pi+\alpha)=\cot\alpha`,
      caption: "Приведение угла π + α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\cos240^\circ=-\cos60^\circ=-\frac12\).`,
    },
    { t: "h", text: "Формулы для углов 3π/2 ± α" },
    {
      t: "formula",
      latex: String.raw`\sin\left(\frac{3\pi}{2}-\alpha\right)=-\cos\alpha,\quad \cos\left(\frac{3\pi}{2}-\alpha\right)=-\sin\alpha,\quad \tan\left(\frac{3\pi}{2}-\alpha\right)=\cot\alpha,\quad \cot\left(\frac{3\pi}{2}-\alpha\right)=\tan\alpha`,
      caption: "Приведение угла 3π/2 − α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\sin270^\circ=\sin(270^\circ-0^\circ)=-\cos0^\circ=-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\left(\frac{3\pi}{2}+\alpha\right)=-\cos\alpha,\quad \cos\left(\frac{3\pi}{2}+\alpha\right)=\sin\alpha,\quad \tan\left(\frac{3\pi}{2}+\alpha\right)=-\cot\alpha,\quad \cot\left(\frac{3\pi}{2}+\alpha\right)=-\tan\alpha`,
      caption: "Приведение угла 3π/2 + α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\cos(270^\circ+30^\circ)=\sin30^\circ=\frac12\).`,
    },
    { t: "h", text: "Формулы для углов 2π ± α" },
    {
      t: "formula",
      latex: String.raw`\sin(2\pi-\alpha)=-\sin\alpha,\quad \cos(2\pi-\alpha)=\cos\alpha,\quad \tan(2\pi-\alpha)=-\tan\alpha,\quad \cot(2\pi-\alpha)=-\cot\alpha`,
      caption: "Приведение угла 2π − α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\sin(360^\circ-30^\circ)=-\sin30^\circ=-\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(2\pi+\alpha)=\sin\alpha,\quad \cos(2\pi+\alpha)=\cos\alpha,\quad \tan(2\pi+\alpha)=\tan\alpha,\quad \cot(2\pi+\alpha)=\cot\alpha`,
      caption: "Приведение угла 2π + α",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\sin(360^\circ+30^\circ)=\sin30^\circ=\frac12\).`,
    },
    { t: "h", text: "Дополнительные следствия" },
    {
      t: "formula",
      latex: String.raw`\sin(-\alpha)=-\sin\alpha,\quad \cos(-\alpha)=\cos\alpha,\quad \tan(-\alpha)=-\tan\alpha,\quad \cot(-\alpha)=-\cot\alpha`,
      caption: "Приведение отрицательного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\cos(-60^\circ)=\cos60^\circ=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(\alpha+2\pi k)=\sin\alpha,\quad \cos(\alpha+2\pi k)=\cos\alpha,\quad \tan(\alpha+\pi k)=\tan\alpha,\quad \cot(\alpha+\pi k)=\cot\alpha`,
      caption: "Периодичность",
      variables: String.raw`\(\alpha\) — угол, \(k\in\mathbb{Z}\).`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\sin390^\circ=\sin(30^\circ+360^\circ)=\sin30^\circ=\frac12\).`,
    },
    {
      t: "theorem",
      title: "Формулы приведения для π ± α",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin(\pi-\alpha)=\sin\alpha\), \(\cos(\pi-\alpha)=-\cos\alpha\), а также \(\sin(\pi+\alpha)=-\sin\alpha\), \(\cos(\pi+\alpha)=-\cos\alpha\).`,
      conditions: String.raw`\(\alpha\) — любой угол.`,
      proof: [
        { t: "p", text: String.raw`Точка \(P(\cos\alpha;\sin\alpha)\) единичной окружности при замене \(\alpha\) на \(\pi-\alpha\) переходит в точку, симметричную относительно оси Oy: координаты меняются на \((-x;y)\).` },
        { t: "formula", latex: String.raw`\sin(\pi-\alpha)=\sin\alpha,\qquad \cos(\pi-\alpha)=-\cos\alpha.` },
        { t: "p", text: String.raw`При замене на \(\pi+\alpha\) точка переходит в центрально-симметричную: \((-x;-y)\).` },
        { t: "formula", latex: String.raw`\sin(\pi+\alpha)=-\sin\alpha,\qquad \cos(\pi+\alpha)=-\cos\alpha.` },
      ],
    },
    {
      t: "theorem",
      title: "Формулы приведения для π/2 ± α",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin(\frac\pi2-\alpha)=\cos\alpha\), \(\cos(\frac\pi2-\alpha)=\sin\alpha\), \(\sin(\frac\pi2+\alpha)=\cos\alpha\), \(\cos(\frac\pi2+\alpha)=-\sin\alpha\).`,
      conditions: String.raw`\(\alpha\) — любой угол.`,
      proof: [
        { t: "p", text: String.raw`Поворот на \(\frac\pi2-\alpha\) меняет координаты точки местами: \((\cos\alpha;\sin\alpha)\mapsto(\sin\alpha;\cos\alpha)\).` },
        { t: "p", text: String.raw`Поворот на \(\frac\pi2+\alpha\) даёт точку \((-\sin\alpha;\cos\alpha)\).` },
        { t: "formula", latex: String.raw`\sin\left(\frac\pi2+\alpha\right)=\cos\alpha,\qquad \cos\left(\frac\pi2+\alpha\right)=-\sin\alpha.` },
      ],
    },
    {
      t: "note",
      kind: "tip",
      text: "Мнемоника: при углах π/2 и 3π/2 функция меняется на кофункцию, при π и 2π — нет. Знак всегда берут по четверти исходного угла.",
    },
    {
      t: "svg",
      title: "Приведение угла из II четверти",
      caption: String.raw`Точка \(P\) соответствует углу \(\beta=\pi-\alpha\). Её ордината равна \(\sin\alpha\), а абсцисса равна \(-\cos\alpha\); знак определяется второй четвертью.`,
      svg: String.raw`<svg viewBox="0 0 500 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Угол во второй четверти на единичной окружности">
  <line x1="60" y1="220" x2="440" y2="220" stroke="currentColor" stroke-width="2"/>
  <line x1="230" y1="55" x2="230" y2="390" stroke="currentColor" stroke-width="2"/>
  <polygon points="452,220 440,214 440,226" fill="currentColor"/>
  <polygon points="230,47 224,59 236,59" fill="currentColor"/>
  <circle cx="230" cy="220" r="140" fill="none" stroke="currentColor" stroke-width="2"/>
  <line class="dim-line" x1="230" y1="220" x2="109" y2="150"/>
  <line class="dim-line" x1="109" y1="150" x2="109" y2="220" stroke-dasharray="5 5"/>
  <line class="dim-line" x1="109" y1="150" x2="230" y2="150" stroke-dasharray="5 5"/>
  <circle class="numeric-point" cx="109" cy="150" r="6"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="90" y="136">P</text>
    <text x="240" y="185">β</text>
    <text x="160" y="238">α</text>
    <text x="150" y="112">II</text>
    <text x="452" y="210">x</text>
    <text x="242" y="62">y</text>
  </g>
</svg>`,
    },
    {
      t: "olist",
      items: [
        "Выделяют угол вида π/2 ± α, π ± α, 3π/2 ± α или 2π ± α.",
        "Определяют четверть исходного угла и знак исходной функции в ней.",
        "Меняют функцию на кофункцию, если угол содержит нечётное π/2.",
        "Записывают формулу и проверяют знак на конкретном простом угле.",
      ],
    },
    {
      t: "p",
      text: "Формулы приведения позволяют сводить значения тригонометрических функций любых углов к табличным значениям острых углов. Они используются при решении уравнений и неравенств и в преобразованиях выражений.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Формулы приведения — это повороты точки на единичной окружности.",
    blocks: [
      {
        t: "p",
        text: "Если в угле есть π/2 или 3π/2, синус меняется на косинус, а тангенс — на котангенс. Если π или 2π — функция остаётся прежней.",
      },
      {
        t: "p",
        text: "Знак выбирают по четверти исходного угла: сначала определяют, где находится угол, и только потом записывают формулу.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\sin150^\circ\).`,
      steps: [
        {
          text: String.raw`\(150^\circ=180^\circ-30^\circ\), это II четверть.`,
          why: "Угол вида 180° − α.",
        },
        {
          text: String.raw`Синус во II четверти положителен, функция не меняется: \(\sin(180^\circ-30^\circ)=\sin30^\circ\).`,
          why: "Формула приведения для π − α.",
        },
        {
          text: String.raw`\(\sin30^\circ=\frac12\).`,
          why: "Табличное значение.",
        },
      ],
      answer: String.raw`\(\frac12\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\cos240^\circ\).`,
      steps: [
        {
          text: String.raw`\(240^\circ=180^\circ+60^\circ\), это III четверть.`,
          why: "Угол вида 180° + α.",
        },
        {
          text: String.raw`Косинус в III четверти отрицателен, функция не меняется: \(\cos(180^\circ+60^\circ)=-\cos60^\circ\).`,
          why: "Формула приведения для π + α.",
        },
        {
          text: String.raw`\(-\cos60^\circ=-\frac12\).`,
          why: "Табличное значение.",
        },
      ],
      answer: String.raw`\(-\frac12\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\cos\frac{5\pi}{6}\).`,
      steps: [
        {
          text: String.raw`\(\frac{5\pi}{6}=\pi-\frac{\pi}{6}\).`,
          why: "Представили угол в виде π − α.",
        },
        {
          text: String.raw`\(\cos(\pi-\frac\pi6)=-\cos\frac\pi6\).`,
          why: "Формула приведения для π − α.",
        },
        {
          text: String.raw`\(-\cos\frac\pi6=-\frac{\sqrt3}{2}\).`,
          why: "Табличное значение.",
        },
      ],
      answer: String.raw`\(-\frac{\sqrt3}{2}\)`,
    },
  ],

  problems: [
    {
      id: "trr-1",
      statement: String.raw`Вычислите \(\sin150^\circ\).`,
      hints: [
        String.raw`\(150^\circ=180^\circ-30^\circ\).`,
        "Синус во II четверти положителен.",
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\sin150^\circ=\sin30^\circ=\frac12.` },
      ],
    },
    {
      id: "trr-2",
      statement: String.raw`Вычислите \(\cos240^\circ\).`,
      hints: [
        String.raw`\(240^\circ=180^\circ+60^\circ\).`,
        "Косинус в III четверти отрицателен.",
      ],
      answer: String.raw`\(-\frac12\)`,
      check: ["-1/2", "-0.5", "−1/2", "−0.5", "-0,5", "−0,5"],
      solution: [
        { t: "formula", latex: String.raw`\cos240^\circ=-\cos60^\circ=-\frac12.` },
      ],
    },
    {
      id: "trr-3",
      statement: String.raw`Вычислите \(\tan225^\circ\).`,
      hints: [
        String.raw`\(225^\circ=180^\circ+45^\circ\).`,
        "Тангенс в III четверти положителен.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\tan225^\circ=\tan45^\circ=1.` },
      ],
    },
    {
      id: "trr-4",
      statement: String.raw`Вычислите \(\sin300^\circ\).`,
      hints: [
        String.raw`\(300^\circ=360^\circ-60^\circ\).`,
        "Синус в IV четверти отрицателен.",
      ],
      answer: String.raw`\(-\frac{\sqrt3}{2}\)`,
      check: ["-sqrt(3)/2", "−sqrt(3)/2", "-√3/2", "−√3/2", "-sqrt3/2"],
      solution: [
        { t: "formula", latex: String.raw`\sin300^\circ=-\sin60^\circ=-\frac{\sqrt3}{2}.` },
      ],
    },
    {
      id: "trr-5",
      statement: String.raw`Вычислите \(\cos120^\circ\).`,
      hints: [
        String.raw`\(120^\circ=180^\circ-60^\circ\).`,
        "Косинус во II четверти отрицателен.",
      ],
      answer: String.raw`\(-\frac12\)`,
      check: ["-1/2", "-0.5", "−1/2", "−0.5", "-0,5", "−0,5"],
      solution: [
        { t: "formula", latex: String.raw`\cos120^\circ=-\cos60^\circ=-\frac12.` },
      ],
    },
    {
      id: "trr-6",
      statement: String.raw`Упростите \(\sin\left(\frac\pi2+\alpha\right)\).`,
      hints: [
        "Угол содержит π/2, функция меняется на кофункцию.",
        String.raw`\(\sin(\frac\pi2+\alpha)=\cos\alpha\).`,
      ],
      answer: String.raw`\(\cos\alpha\)`,
      check: ["cos a", "cosα", "cos a", "cosα", "cosа"],
      solution: [
        { t: "formula", latex: String.raw`\sin\left(\frac\pi2+\alpha\right)=\cos\alpha.` },
      ],
    },
    {
      id: "trr-7",
      statement: String.raw`Вычислите \(\cos\frac{7\pi}{6}\).`,
      hints: [
        String.raw`\(\frac{7\pi}{6}=\pi+\frac{\pi}{6}\).`,
        "Косинус в III четверти отрицателен.",
      ],
      answer: String.raw`\(-\frac{\sqrt3}{2}\)`,
      check: ["-sqrt(3)/2", "−sqrt(3)/2", "-√3/2", "−√3/2", "-sqrt3/2"],
      solution: [
        { t: "formula", latex: String.raw`\cos\frac{7\pi}{6}=-\cos\frac{\pi}{6}=-\frac{\sqrt3}{2}.` },
      ],
    },
    {
      id: "trr-8",
      statement: String.raw`Упростите \(\sin\left(\frac\pi2+\alpha\right)-\cos(\pi-\alpha)\).`,
      hints: [
        String.raw`\(\sin(\frac\pi2+\alpha)=\cos\alpha\).`,
        String.raw`\(\cos(\pi-\alpha)=-\cos\alpha\).`,
      ],
      answer: String.raw`\(2\cos\alpha\)`,
      check: ["2cosa", "2cosα", "2 cos α", "2cos a"],
      solution: [
        { t: "formula", latex: String.raw`\sin\left(\frac\pi2+\alpha\right)-\cos(\pi-\alpha)=\cos\alpha-(-\cos\alpha)=2\cos\alpha.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что при π/2 и 3π/2 функция меняется на кофункцию, а при π и 2π — нет.",
    "Неверно определяют знак: знак берут по четверти исходного угла, а не по знаку α.",
    String.raw`Путают \(\sin(\pi-\alpha)\) и \(\sin(\pi+\alpha)\): в первом случае знак плюс, во втором — минус.`,
    String.raw`Ошибаются в знаках для 3π/2 ± α: там и синус, и косинус меняют функцию и знак.`,
    "Применяют правило, считая α произвольным, хотя для определения знака α считают острым.",
    "Забывают про область определения тангенса и котангенса.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Угол", "Правило"],
    rows: [
      ["π/2 ± α", "sin ↔ cos, tg ↔ ctg; знак по четверти"],
      ["π ± α", "Функция не меняется; знак по четверти"],
      ["3π/2 ± α", "sin ↔ cos, tg ↔ ctg; знак по четверти"],
      ["2π ± α", "Функция не меняется; используется периодичность"],
      ["π − α", String.raw`\(\sin(\pi-\alpha)=\sin\alpha\), \(\cos(\pi-\alpha)=-\cos\alpha\)`],
      ["π + α", String.raw`\(\sin(\pi+\alpha)=-\sin\alpha\), \(\cos(\pi+\alpha)=-\cos\alpha\)`],
      ["2π − α", String.raw`\(\sin(2\pi-\alpha)=-\sin\alpha\), \(\cos(2\pi-\alpha)=\cos\alpha\)`],
    ],
  },

  cards: [
    {
      id: "trr-card-1",
      front: "Когда функция меняется на кофункцию?",
      back: "При углах π/2 ± α и 3π/2 ± α.",
    },
    {
      id: "trr-card-2",
      front: "Как определить знак в формуле приведения?",
      back: "По четверти, в которой находится исходный угол.",
    },
    {
      id: "trr-card-3",
      front: "Чему равно sin(π − α)?",
      back: "sin α.",
    },
  ],

  related: ["math-trig-basics", "math-trig-identity", "math-trig-addition"],
};
