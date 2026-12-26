/* ============================================================
   Тема «Основные тригонометрические тождества».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-identity",

  theory: [
    { t: "h", text: "Основное тригонометрическое тождество" },
    {
      t: "definition",
      term: "Тригонометрическое тождество",
      text: "Равенство, верное для всех допустимых значений входящих в него углов.",
    },
    {
      t: "formula",
      latex: String.raw`\sin^2\alpha+\cos^2\alpha=1`,
      caption: "Основное тригонометрическое тождество",
      variables: String.raw`\(\alpha\) — любой угол.`,
      conditions: "Следует из уравнения единичной окружности.",
      example: String.raw`\(\sin^2 30^\circ+\cos^2 30^\circ=\frac14+\frac34=1\).`,
    },
    {
      t: "theorem",
      title: "Основное тригонометрическое тождество",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin^2\alpha+\cos^2\alpha=1\).`,
      conditions: String.raw`\(\alpha\) — любой угол.`,
      proof: [
        { t: "p", text: String.raw`Точка единичной окружности, соответствующая углу \(\alpha\), имеет координаты \(x=\cos\alpha\), \(y=\sin\alpha\).` },
        { t: "p", text: String.raw`Уравнение единичной окружности: \(x^2+y^2=1\). Подставляем координаты:` },
        { t: "formula", latex: String.raw`\sin^2\alpha+\cos^2\alpha=1.` },
      ],
    },
    {
      t: "p",
      text: String.raw`Из основного тождества выражают одну функцию через другую: \(\sin^2\alpha=1-\cos^2\alpha\), \(\cos^2\alpha=1-\sin^2\alpha\). При извлечении корня знак выбирают по четверти.`,
    },
    { t: "h", text: "Тангенс и котангенс через синус и косинус" },
    {
      t: "formula",
      latex: String.raw`\tan\alpha=\frac{\sin\alpha}{\cos\alpha}`,
      caption: "Тангенс",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      example: String.raw`\(\tan30^\circ=\frac{1/2}{\sqrt3/2}=\frac1{\sqrt3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cot\alpha=\frac{\cos\alpha}{\sin\alpha}`,
      caption: "Котангенс",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\sin\alpha\ne0\).`,
      example: String.raw`\(\cot60^\circ=\frac{1/2}{\sqrt3/2}=\frac1{\sqrt3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\alpha\cdot\cot\alpha=1`,
      caption: "Произведение тангенса и котангенса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\sin\alpha\ne0\), \(\cos\alpha\ne0\).`,
      example: String.raw`\(\tan45^\circ\cdot\cot45^\circ=1\).`,
    },
    { t: "h", text: "Тождества с тангенсом и котангенсом" },
    {
      t: "formula",
      latex: String.raw`1+\tan^2\alpha=\frac{1}{\cos^2\alpha}`,
      caption: "Связь тангенса и косинуса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      example: String.raw`\(1+\tan^2 45^\circ=1+1=2=\frac{1}{\cos^2 45^\circ}\).`,
    },
    {
      t: "theorem",
      title: "Тождество с тангенсом",
      statement: String.raw`Для любого угла \(\alpha\), при котором \(\cos\alpha\ne0\): \(1+\tan^2\alpha=\frac{1}{\cos^2\alpha}\).`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      proof: [
        { t: "formula", latex: String.raw`1+\tan^2\alpha=1+\frac{\sin^2\alpha}{\cos^2\alpha}=\frac{\cos^2\alpha+\sin^2\alpha}{\cos^2\alpha}=\frac{1}{\cos^2\alpha}.` },
      ],
    },
    {
      t: "formula",
      latex: String.raw`1+\cot^2\alpha=\frac{1}{\sin^2\alpha}`,
      caption: "Связь котангенса и синуса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\sin\alpha\ne0\).`,
      example: String.raw`\(1+\cot^2 45^\circ=2=\frac{1}{\sin^2 45^\circ}\).`,
    },
    {
      t: "theorem",
      title: "Тождество с котангенсом",
      statement: String.raw`Для любого угла \(\alpha\), при котором \(\sin\alpha\ne0\): \(1+\cot^2\alpha=\frac{1}{\sin^2\alpha}\).`,
      conditions: String.raw`\(\sin\alpha\ne0\).`,
      proof: [
        { t: "formula", latex: String.raw`1+\cot^2\alpha=1+\frac{\cos^2\alpha}{\sin^2\alpha}=\frac{\sin^2\alpha+\cos^2\alpha}{\sin^2\alpha}=\frac{1}{\sin^2\alpha}.` },
      ],
    },
    { t: "h", text: "Выражение синуса и косинуса" },
    {
      t: "formula",
      latex: String.raw`\sin^2\alpha=1-\cos^2\alpha`,
      caption: "Синус через косинус",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Следствие основного тождества.",
      example: String.raw`\(\sin^2\alpha=1-\cos^2\alpha\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos^2\alpha=1-\sin^2\alpha`,
      caption: "Косинус через синус",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Следствие основного тождества.",
      example: String.raw`\(\cos^2\alpha=1-\sin^2\alpha\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha=\pm\sqrt{1-\cos^2\alpha}`,
      caption: "Синус по косинусу",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Знак выбирается по четверти, в которой находится угол.",
      example: String.raw`Если \(\cos\alpha=-\frac35\) и \(\alpha\) во II четверти, то \(\sin\alpha=\frac45\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\alpha=\pm\sqrt{1-\sin^2\alpha}`,
      caption: "Косинус по синусу",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Знак выбирается по четверти.",
      example: String.raw`Если \(\sin\alpha=\frac35\) и \(\alpha\) в I четверти, то \(\cos\alpha=\frac45\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos^2\alpha=\frac{1}{1+\tan^2\alpha}`,
      caption: "Косинус через тангенс",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      example: String.raw`При \(\tan\alpha=2\): \(\cos^2\alpha=\frac15\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin^2\alpha=\frac{\tan^2\alpha}{1+\tan^2\alpha}`,
      caption: "Синус через тангенс",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      example: String.raw`При \(\tan\alpha=2\): \(\sin^2\alpha=\frac45\).`,
    },
    {
      t: "note",
      kind: "warn",
      text: "При извлечении квадратного корня нельзя забывать знак ±: он зависит от четверти. Например, sin α может быть положительным во II четверти и отрицательным в III.",
    },
    {
      t: "svg",
      title: "Прямоугольный треугольник и основное тождество",
      caption: String.raw`В прямоугольном треугольнике с гипотенузой 1 катеты равны \(\cos\alpha\) и \(\sin\alpha\); по теореме Пифагора \(\cos^2\alpha+\sin^2\alpha=1\).`,
      svg: String.raw`<svg viewBox="0 0 520 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Прямоугольный треугольник с катетами косинус и синус">
  <line x1="80" y1="310" x2="340" y2="310" stroke="currentColor" stroke-width="2"/>
  <line x1="340" y1="310" x2="340" y2="160" stroke="currentColor" stroke-width="2"/>
  <line x1="80" y1="310" x2="340" y2="160" stroke="currentColor" stroke-width="2"/>
  <path d="M 320 310 L 320 290 L 340 290" fill="none" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="210" y="335">cos α</text>
    <text x="360" y="240">sin α</text>
    <text x="200" y="235">1</text>
    <text x="120" y="302">α</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Основные тождества применяются для упрощения тригонометрических выражений, нахождения значений функций по одной известной и для доказательства других формул.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Основное тождество — это теорема Пифагора для единичной окружности.",
    blocks: [
      {
        t: "p",
        text: "Точка единичной окружности имеет координаты (cos α; sin α). Так как она лежит на окружности радиуса 1, cos²α + sin²α = 1.",
      },
      {
        t: "p",
        text: "Тангенс — это sinα / cosα, котангенс — cosα / sinα. Если разделить основное тождество на cos²α или sin²α, получаются тождества с тангенсом и котангенсом.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Дано \(\sin\alpha=\frac35\), угол \(\alpha\) в I четверти. Найдите \(\cos\alpha\).`,
      steps: [
        {
          text: String.raw`Из основного тождества: \(\cos^2\alpha=1-\sin^2\alpha\).`,
          why: "Выразили квадрат косинуса через синус.",
        },
        {
          text: String.raw`\(\cos^2\alpha=1-\frac{9}{25}=\frac{16}{25}\).`,
          why: "Подставили значение синуса.",
        },
        {
          text: String.raw`В I четверти \(\cos\alpha>0\), поэтому \(\cos\alpha=\frac45\).`,
          why: "Знак выбирается по четверти.",
        },
      ],
      answer: String.raw`\(\frac45\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Упростите \(\frac{1-\cos^2\alpha}{\sin\alpha}\) при \(\sin\alpha\ne0\).`,
      steps: [
        {
          text: String.raw`\(1-\cos^2\alpha=\sin^2\alpha\).`,
          why: "Основное тождество.",
        },
        {
          text: String.raw`\(\frac{\sin^2\alpha}{\sin\alpha}=\sin\alpha\).`,
          why: "Сократили на sin α при условии sin α ≠ 0.",
        },
      ],
      answer: String.raw`\(\sin\alpha\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Известно, что \(\tan\alpha=-2\), а угол \(\alpha\) находится во II четверти. Найдите \(\cos\alpha\).`,
      steps: [
        {
          text: String.raw`Из тождества \(1+\tan^2\alpha=\frac1{\cos^2\alpha}\) получаем \(\cos^2\alpha=\frac1{1+\tan^2\alpha}\).`,
          why: "Выразили квадрат косинуса через тангенс.",
        },
        {
          text: String.raw`\(\tan^2\alpha=4\), значит \(\cos^2\alpha=\frac15\).`,
          why: "Подставили значение тангенса.",
        },
        {
          text: String.raw`Во II четверти \(\cos\alpha<0\), поэтому \(\cos\alpha=-\frac1{\sqrt5}=-\frac{\sqrt5}{5}\).`,
          why: "Выбрали знак по четверти.",
        },
      ],
      answer: String.raw`\(-\frac{\sqrt5}{5}\)`,
    },
  ],

  problems: [
    {
      id: "tri-1",
      statement: String.raw`Дано \(\sin\alpha=\frac5{13}\), угол \(\alpha\) в I четверти. Найдите \(\cos\alpha\).`,
      hints: [
        String.raw`\(\cos^2\alpha=1-\sin^2\alpha\).`,
        "В I четверти косинус положителен.",
      ],
      answer: String.raw`\(\frac{12}{13}\)`,
      check: ["12/13"],
      solution: [
        { t: "formula", latex: String.raw`\cos\alpha=\sqrt{1-\frac{25}{169}}=\sqrt{\frac{144}{169}}=\frac{12}{13}.` },
      ],
    },
    {
      id: "tri-2",
      statement: String.raw`Дано \(\cos\alpha=-\frac35\), угол \(\alpha\) во II четверти. Найдите \(\sin\alpha\).`,
      hints: [
        String.raw`\(\sin^2\alpha=1-\cos^2\alpha\).`,
        "Во II четверти синус положителен.",
      ],
      answer: String.raw`\(\frac45\)`,
      check: ["4/5", "0.8", "0,8"],
      solution: [
        { t: "formula", latex: String.raw`\sin\alpha=\sqrt{1-\frac{9}{25}}=\frac45.` },
      ],
    },
    {
      id: "tri-3",
      statement: String.raw`Упростите \(1-\sin^2\alpha\).`,
      hints: [
        "Основное тождество.",
        String.raw`\(1-\sin^2\alpha=\cos^2\alpha\).`,
      ],
      answer: String.raw`\(\cos^2\alpha\)`,
      check: ["cos^2a", "cos²a", "cos^2α", "cos2a", "cos^2 α"],
      solution: [
        { t: "formula", latex: String.raw`1-\sin^2\alpha=\cos^2\alpha.` },
      ],
    },
    {
      id: "tri-4",
      statement: String.raw`Вычислите \(1+\tan^2 30^\circ\).`,
      hints: [
        String.raw`\(\tan30^\circ=\frac1{\sqrt3}\).`,
        String.raw`\(\tan^2 30^\circ=\frac13\).`,
      ],
      answer: String.raw`\(\frac43\)`,
      check: ["4/3"],
      solution: [
        { t: "formula", latex: String.raw`1+\tan^2 30^\circ=1+\frac13=\frac43.` },
      ],
    },
    {
      id: "tri-5",
      statement: String.raw`Упростите \(\tan\alpha\cdot\cot\alpha\).`,
      hints: [
        String.raw`\(\cot\alpha=\frac1{\tan\alpha}\).`,
        "Произведение взаимно обратных величин.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\tan\alpha\cdot\cot\alpha=1.` },
      ],
    },
    {
      id: "tri-6",
      statement: String.raw`Упростите \(\frac{\sin^2\alpha}{1-\cos\alpha}\) при \(\cos\alpha\ne1\).`,
      hints: [
        "Разложите sin²α как 1 − cos²α.",
        String.raw`\(1-\cos^2\alpha=(1-\cos\alpha)(1+\cos\alpha)\).`,
      ],
      answer: String.raw`\(1+\cos\alpha\)`,
      check: ["1+cosa", "1+cosα", "1+cos a", "1+cos α"],
      solution: [
        { t: "formula", latex: String.raw`\frac{\sin^2\alpha}{1-\cos\alpha}=\frac{1-\cos^2\alpha}{1-\cos\alpha}=1+\cos\alpha.` },
      ],
    },
    {
      id: "tri-7",
      statement: String.raw`Найдите \(\sin\alpha\), если \(\cos\alpha=\frac5{13}\) и \(\alpha\) в IV четверти.`,
      hints: [
        String.raw`\(\sin^2\alpha=1-\cos^2\alpha\).`,
        "В IV четверти синус отрицателен.",
      ],
      answer: String.raw`\(-\frac{12}{13}\)`,
      check: ["-12/13", "−12/13"],
      solution: [
        { t: "formula", latex: String.raw`\sin\alpha=-\sqrt{1-\frac{25}{169}}=-\frac{12}{13}.` },
      ],
    },
    {
      id: "tri-8",
      statement: String.raw`Известно, что \(\tan\alpha=2\), а угол \(\alpha\) находится в I четверти. Найдите \(\cos\alpha\).`,
      hints: [
        String.raw`\(\cos^2\alpha=\frac1{1+\tan^2\alpha}\).`,
        "В I четверти косинус положителен.",
      ],
      answer: String.raw`\(\frac{\sqrt5}{5}\)`,
      check: ["sqrt(5)/5", "√5/5", "1/sqrt(5)", "1/√5", "5^(1/2)/5"],
      solution: [
        { t: "formula", latex: String.raw`\cos^2\alpha=\frac1{1+4}=\frac15,\qquad \cos\alpha=\frac1{\sqrt5}=\frac{\sqrt5}{5}.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают знак ± при извлечении корня: \(\sin\alpha=\pm\sqrt{1-\cos^2\alpha}\), знак зависит от четверти.`,
    String.raw`Путают тангенс и котангенс: \(\tan\alpha=\frac{\sin\alpha}{\cos\alpha}\), \(\cot\alpha=\frac{\cos\alpha}{\sin\alpha}\).`,
    String.raw`Путают тождества \(1+\tan^2\alpha=\frac1{\cos^2\alpha}\) и \(1+\tan^2\alpha=\frac1{\sin^2\alpha}\).`,
    "Считают, что sin²α + cos²α = 1 только для острых углов. На самом деле — для любого угла.",
    String.raw`Забывают, что тангенс не определён при \(\cos\alpha=0\), а котангенс — при \(\sin\alpha=0\).`,
    "Не учитывают четверть при выборе знака синуса или косинуса.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Тождество", "Запись"],
    rows: [
      ["Основное", String.raw`\(\sin^2\alpha+\cos^2\alpha=1\)`],
      ["Тангенс", String.raw`\(\tan\alpha=\frac{\sin\alpha}{\cos\alpha}\)`],
      ["Котангенс", String.raw`\(\cot\alpha=\frac{\cos\alpha}{\sin\alpha}\)`],
      ["Произведение", String.raw`\(\tan\alpha\cdot\cot\alpha=1\)`],
      ["Тангенс и косинус", String.raw`\(1+\tan^2\alpha=\frac1{\cos^2\alpha}\)`],
      ["Котангенс и синус", String.raw`\(1+\cot^2\alpha=\frac1{\sin^2\alpha}\)`],
      ["Синус через косинус", String.raw`\(\sin^2\alpha=1-\cos^2\alpha\)`],
      ["Косинус через синус", String.raw`\(\cos^2\alpha=1-\sin^2\alpha\)`],
    ],
  },

  cards: [
    {
      id: "tri-card-1",
      front: "Основное тригонометрическое тождество?",
      back: "sin²α + cos²α = 1.",
    },
    {
      id: "tri-card-2",
      front: "Как выразить тангенс через синус и косинус?",
      back: "tan α = sin α / cos α при cos α ≠ 0.",
    },
    {
      id: "tri-card-3",
      front: "Чему равно 1 + tan²α?",
      back: "1 / cos²α при cos α ≠ 0.",
    },
  ],

  related: ["math-trig-basics", "math-trig-reduction", "math-trig-addition"],
};
