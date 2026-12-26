/* ============================================================
   Тема «Тригонометрические функции, единичная окружность
   и таблица значений».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-basics",

  theory: [
    { t: "h", text: "Единичная окружность и радианная мера" },
    {
      t: "definition",
      term: "Единичная окружность",
      text: String.raw`Окружность радиуса 1 с центром в начале координат. Точка единичной окружности имеет координаты \((x;y)\), где \(x^2+y^2=1\).`,
    },
    {
      t: "p",
      text: "Угол в стандартном положении откладывается от положительного направления оси Ox против часовой стрелки. Каждому углу соответствует точка на единичной окружности.",
    },
    {
      t: "definition",
      term: "Радианная мера угла",
      text: String.raw`Угол в 1 радиан опирается на дугу единичной окружности длины 1. Полный оборот равен \(2\pi\) радиан.`,
    },
    {
      t: "formula",
      latex: String.raw`180^\circ=\pi`,
      caption: "Связь градусов и радиан",
      variables: "—",
      conditions: String.raw`\(\pi\) радиан = \(180^\circ\).`,
      example: String.raw`\(90^\circ=\frac{\pi}{2}\), \(60^\circ=\frac{\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha_{rad}=\frac{\pi}{180}\alpha_{deg}`,
      caption: "Перевод градусов в радианы",
      variables: String.raw`\(\alpha_{deg}\) — угол в градусах, \(\alpha_{rad}\) — в радианах.`,
      conditions: "Умножаем градусную меру на π/180.",
      example: String.raw`\(30^\circ=\frac{\pi}{180}\cdot30=\frac{\pi}{6}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha_{deg}=\frac{180}{\pi}\alpha_{rad}`,
      caption: "Перевод радиан в градусы",
      variables: String.raw`\(\alpha_{rad}\) — угол в радианах, \(\alpha_{deg}\) — в градусах.`,
      conditions: "Умножаем радианную меру на 180/π.",
      example: String.raw`\(\frac{\pi}{4}=\frac{180}{\pi}\cdot\frac{\pi}{4}=45^\circ\).`,
    },
    { t: "h", text: "Синус, косинус, тангенс и котангенс" },
    {
      t: "definition",
      term: "Синус и косинус",
      text: String.raw`Для точки \(P(x;y)\) единичной окружности, соответствующей углу \(\alpha\): \(\sin\alpha=y\), \(\cos\alpha=x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha=y,\qquad \cos\alpha=x`,
      caption: "Координаты точки единичной окружности",
      variables: String.raw`\(P(x;y)\) — точка единичной окружности.`,
      conditions: "Угол α задаёт точку P; координата y — синус, координата x — косинус.",
      example: String.raw`Точка \((0;1)\) соответствует углу \(90^\circ\): \(\sin90^\circ=1\), \(\cos90^\circ=0\).`,
    },
    {
      t: "definition",
      term: "Тангенс и котангенс",
      text: String.raw`Тангенс угла — отношение синуса к косинусу, котангенс — отношение косинуса к синусу.`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\alpha=\frac{\sin\alpha}{\cos\alpha}`,
      caption: "Тангенс",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      example: String.raw`\(\tan45^\circ=\frac{\sin45^\circ}{\cos45^\circ}=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cot\alpha=\frac{\cos\alpha}{\sin\alpha}`,
      caption: "Котангенс",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\sin\alpha\ne0\).`,
      example: String.raw`\(\cot30^\circ=\frac{\cos30^\circ}{\sin30^\circ}=\sqrt3\).`,
    },
    { t: "h", text: "Основные тождества" },
    {
      t: "formula",
      latex: String.raw`\sin^2\alpha+\cos^2\alpha=1`,
      caption: "Основное тригонометрическое тождество",
      variables: String.raw`\(\alpha\) — любой угол.`,
      conditions: "Следует из уравнения единичной окружности.",
      example: String.raw`\(\sin^2 30^\circ+\cos^2 30^\circ=\frac14+\frac34=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\alpha\cdot\cot\alpha=1`,
      caption: "Произведение тангенса и котангенса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\sin\alpha\ne0\), \(\cos\alpha\ne0\).`,
      example: String.raw`\(\tan45^\circ\cdot\cot45^\circ=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(-\alpha)=-\sin\alpha,\qquad \cos(-\alpha)=\cos\alpha`,
      caption: "Чётность и нечётность",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Косинус — чётная функция, синус — нечётная.",
      example: String.raw`\(\sin(-30^\circ)=-\frac12\), \(\cos(-60^\circ)=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(\alpha+2\pi)=\sin\alpha,\qquad \cos(\alpha+2\pi)=\cos\alpha`,
      caption: "Периодичность синуса и косинуса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Полный оборот возвращает точку на единичной окружности в исходное положение.",
      example: String.raw`\(\sin(\alpha+2\pi)=\sin\alpha\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan(\alpha+\pi)=\tan\alpha,\qquad \cot(\alpha+\pi)=\cot\alpha`,
      caption: "Периодичность тангенса и котангенса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Там, где функции определены.",
      example: String.raw`\(\tan(\alpha+\pi)=\tan\alpha\).`,
    },
    {
      t: "formula",
      latex: String.raw`-1\le\sin\alpha\le1,\qquad -1\le\cos\alpha\le1`,
      caption: "Ограничения синуса и косинуса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Координаты точки единичной окружности лежат от −1 до 1.",
      example: String.raw`Синус и косинус не могут быть равны 2.`,
    },
    {
      t: "theorem",
      title: "Основное тригонометрическое тождество",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin^2\alpha+\cos^2\alpha=1\).`,
      conditions: String.raw`\(\alpha\) — любой угол.`,
      proof: [
        { t: "p", text: String.raw`Точка единичной окружности имеет координаты \(x=\cos\alpha\), \(y=\sin\alpha\).` },
        { t: "p", text: String.raw`Уравнение единичной окружности: \(x^2+y^2=1\). Подставляем координаты:` },
        { t: "formula", latex: String.raw`\cos^2\alpha+\sin^2\alpha=1.` },
      ],
    },
    {
      t: "theorem",
      title: "Знаки тригонометрических функций по четвертям",
      statement: String.raw`В I четверти все функции положительны; во II sin>0, cos<0, tan<0, cot<0; в III sin<0, cos<0, tan>0, cot>0; в IV sin<0, cos>0, tan<0, cot<0.`,
      conditions: "Там, где тангенс и котангенс определены.",
      proof: [
        { t: "p", text: String.raw`На единичной окружности \(\cos\alpha=x\), \(\sin\alpha=y\). Знаки x и y определяются четвертью.` },
        { t: "p", text: String.raw`Далее \(\tan\alpha=\frac{\sin\alpha}{\cos\alpha}\), \(\cot\alpha=\frac{\cos\alpha}{\sin\alpha}\); знак отношения определяется знаками числителя и знаменателя.` },
      ],
    },
    {
      t: "theorem",
      title: "Периодичность синуса и косинуса",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin(\alpha+2\pi)=\sin\alpha\) и \(\cos(\alpha+2\pi)=\cos\alpha\).`,
      conditions: String.raw`\(\alpha\) — любой угол.`,
      proof: [
        { t: "p", text: "Прибавление 2π соответствует полному обороту по единичной окружности." },
        { t: "p", text: "Точка возвращается в исходное положение, поэтому её координаты x и y не меняются, то есть синус и косинус сохраняются." },
      ],
    },
    { t: "h", text: "Табличные значения" },
    {
      t: "p",
      text: String.raw`Табличные углы: \(0^\circ=0\), \(30^\circ=\frac{\pi}{6}\), \(45^\circ=\frac{\pi}{4}\), \(60^\circ=\frac{\pi}{3}\), \(90^\circ=\frac{\pi}{2}\).`,
    },
    {
      t: "table",
      head: [String.raw`\(\alpha\)`, String.raw`\(0\)`, String.raw`\(\frac{\pi}{6}\)`, String.raw`\(\frac{\pi}{4}\)`, String.raw`\(\frac{\pi}{3}\)`, String.raw`\(\frac{\pi}{2}\)`],
      rows: [
        [String.raw`\(\sin\alpha\)`, String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(\frac{\sqrt2}{2}\)`, String.raw`\(\frac{\sqrt3}{2}\)`, String.raw`\(1\)`],
        [String.raw`\(\cos\alpha\)`, String.raw`\(1\)`, String.raw`\(\frac{\sqrt3}{2}\)`, String.raw`\(\frac{\sqrt2}{2}\)`, String.raw`\(\frac12\)`, String.raw`\(0\)`],
        [String.raw`\(\tan\alpha\)`, String.raw`\(0\)`, String.raw`\(\frac{\sqrt3}{3}\)`, String.raw`\(1\)`, String.raw`\(\sqrt3\)`, "—"],
        [String.raw`\(\cot\alpha\)`, "—", String.raw`\(\sqrt3\)`, String.raw`\(1\)`, String.raw`\(\frac{\sqrt3}{3}\)`, String.raw`\(0\)`],
      ],
    },
    {
      t: "note",
      kind: "tip",
      text: String.raw`Для синуса удобно запоминать ряд \(\frac{\sqrt0}{2},\frac{\sqrt1}{2},\frac{\sqrt2}{2},\frac{\sqrt3}{2},\frac{\sqrt4}{2}\) для углов \(0^\circ,30^\circ,45^\circ,60^\circ,90^\circ\). Косинус идёт в обратном порядке.`,
    },
    { t: "h", text: "Знаки функций по четвертям" },
    {
      t: "table",
      head: ["Четверть", "sin", "cos", "tan", "cot"],
      rows: [
        [String.raw`I (0^\circ;90^\circ)`, "+", "+", "+", "+"],
        [String.raw`II (90^\circ;180^\circ)`, "+", "−", "−", "−"],
        [String.raw`III (180^\circ;270^\circ)`, "−", "−", "+", "+"],
        [String.raw`IV (270^\circ;360^\circ)`, "−", "+", "−", "−"],
      ],
    },
    {
      t: "svg",
      title: "Единичная окружность",
      caption: String.raw`Точка \(P\) единичной окружности имеет координаты \((\cos\alpha;\sin\alpha)\); радиус окружности равен 1.`,
      svg: String.raw`<svg viewBox="0 0 520 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Единичная окружность и координаты точки">
  <line x1="70" y1="250" x2="446" y2="250" stroke="currentColor" stroke-width="2"/>
  <line x1="260" y1="60" x2="260" y2="440" stroke="currentColor" stroke-width="2"/>
  <polygon points="458,250 446,244 446,256" fill="currentColor"/>
  <polygon points="260,52 254,64 266,64" fill="currentColor"/>
  <circle cx="260" cy="250" r="150" fill="none" stroke="currentColor" stroke-width="2"/>
  <line class="dim-line" x1="260" y1="250" x2="366" y2="144"/>
  <line class="dim-line" x1="366" y1="144" x2="366" y2="250" stroke-dasharray="5 5"/>
  <line class="dim-line" x1="366" y1="144" x2="260" y2="144" stroke-dasharray="5 5"/>
  <circle class="numeric-point" cx="366" cy="144" r="6"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="425" y="242">0°</text>
    <text x="275" y="88">90°</text>
    <text x="96" y="242">180°</text>
    <text x="275" y="432">270°</text>
    <text x="465" y="245">x</text>
    <text x="270" y="68">y</text>
  </g>
  <text x="378" y="132" fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14" text-anchor="start">P(cos α; sin α)</text>
  <text x="300" y="236" fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">α</text>
</svg>`,
    },
    {
      t: "p",
      text: "Единичная окружность связывает геометрию угла с координатами sin и cos и позволяет определять знаки функций по четвертям. Эти знания используются в формулах приведения, тригонометрических тождествах и при решении уравнений.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "На единичной окружности синус и косинус — это просто координаты точки.",
    blocks: [
      {
        t: "p",
        text: "Если точка единичной окружности имеет координаты (x; y), то cos α = x, sin α = y. Например, точке (0; 1) соответствует угол 90°, поэтому sin 90° = 1, cos 90° = 0.",
      },
      {
        t: "p",
        text: "Тангенс — это sin/cos, котангенс — cos/sin. Знаки функций зависят от четверти, в которой находится точка.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\sin30^\circ+\cos60^\circ\).`,
      steps: [
        {
          text: "По таблице sin 30° = 1/2.",
          why: "Табличное значение.",
        },
        {
          text: "cos 60° = 1/2.",
          why: "Табличное значение.",
        },
        {
          text: "1/2 + 1/2 = 1.",
          why: "Сложили значения.",
        },
      ],
      answer: "1",
    },
    {
      title: "Средний пример",
      statement: String.raw`Переведите \(150^\circ\) в радианы.`,
      steps: [
        {
          text: String.raw`\(\alpha_{rad}=\frac{\pi}{180}\cdot150\).`,
          why: "Формула перевода градусов в радианы.",
        },
        {
          text: String.raw`\(\frac{150}{180}\pi=\frac56\pi\).`,
          why: "Сократили дробь.",
        },
      ],
      answer: String.raw`\(\frac{5\pi}{6}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Точка единичной окружности имеет координаты \(\left(-\frac35;\frac45\right)\). Найдите \(\sin\alpha\), \(\cos\alpha\) и \(\tan\alpha\).`,
      steps: [
        {
          text: String.raw`\(\cos\alpha=x=-\frac35\), \(\sin\alpha=y=\frac45\).`,
          why: "На единичной окружности x = cos α, y = sin α.",
        },
        {
          text: String.raw`\(\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{4/5}{-3/5}=-\frac43\).`,
          why: "Тангенс — отношение синуса к косинусу.",
        },
        {
          text: "Точка находится во II четверти: sin > 0, cos < 0, tan < 0.",
          why: "Это согласуется со знаками найденных значений.",
        },
      ],
      answer: String.raw`\(\sin\alpha=\frac45\), \(\cos\alpha=-\frac35\), \(\tan\alpha=-\frac43\)`,
    },
  ],

  problems: [
    {
      id: "trig-1",
      statement: String.raw`Вычислите \(\sin30^\circ\).`,
      hints: [
        "Используйте таблицу значений.",
        String.raw`\(\sin30^\circ=\frac12\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\sin30^\circ=\frac12.` },
      ],
    },
    {
      id: "trig-2",
      statement: String.raw`Вычислите \(\cos60^\circ\).`,
      hints: [
        "Табличное значение косинуса.",
        String.raw`\(\cos60^\circ=\frac12\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\cos60^\circ=\frac12.` },
      ],
    },
    {
      id: "trig-3",
      statement: String.raw`Вычислите \(\tan45^\circ\).`,
      hints: [
        "Тангенс — отношение синуса к косинусу.",
        String.raw`\(\frac{\sqrt2/2}{\sqrt2/2}=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\tan45^\circ=1.` },
      ],
    },
    {
      id: "trig-4",
      statement: String.raw`Вычислите \(\cot30^\circ\).`,
      hints: [
        "Котангенс — отношение косинуса к синусу.",
        String.raw`\(\frac{\sqrt3/2}{1/2}=\sqrt3\).`,
      ],
      answer: String.raw`\(\sqrt3\)`,
      check: ["sqrt(3)", "√3", "√(3)", "sqrt3"],
      solution: [
        { t: "formula", latex: String.raw`\cot30^\circ=\sqrt3.` },
      ],
    },
    {
      id: "trig-5",
      statement: String.raw`Вычислите \(\sin90^\circ+\cos0^\circ\).`,
      hints: [
        "sin 90° = 1, cos 0° = 1.",
        "Сложите значения.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\sin90^\circ+\cos0^\circ=1+1=2.` },
      ],
    },
    {
      id: "trig-6",
      statement: String.raw`Переведите \(60^\circ\) в радианы.`,
      hints: [
        String.raw`\(60^\circ=\frac{\pi}{180}\cdot60\).`,
        String.raw`\(\frac{60}{180}=\frac13\).`,
      ],
      answer: String.raw`\(\frac{\pi}{3}\)`,
      check: ["pi/3", "π/3", "pi/3rad", "π/3рад"],
      solution: [
        { t: "formula", latex: String.raw`60^\circ=\frac{\pi}{180}\cdot60=\frac{\pi}{3}.` },
      ],
    },
    {
      id: "trig-7",
      statement: String.raw`В какой четверти находится угол \(200^\circ\)?`,
      hints: [
        "Границы четвертей: 0°, 90°, 180°, 270°, 360°.",
        "200° больше 180°, но меньше 270°.",
      ],
      answer: "III",
      check: ["iii", "3", "третья"],
      solution: [
        { t: "p", text: "Угол 200° лежит между 180° и 270°, значит это III четверть." },
      ],
    },
    {
      id: "trig-8",
      statement: String.raw`Точка единичной окружности имеет координаты \(\left(-\frac5{13};\frac{12}{13}\right)\). Найдите \(\tan\alpha\).`,
      hints: [
        String.raw`\(\cos\alpha=-\frac5{13}\), \(\sin\alpha=\frac{12}{13}\).`,
        String.raw`\(\tan\alpha=\frac{\sin\alpha}{\cos\alpha}\).`,
      ],
      answer: String.raw`\(-\frac{12}{5}\)`,
      check: ["-12/5", "−12/5", "-2.4", "−2,4", "-2,4"],
      solution: [
        { t: "formula", latex: String.raw`\tan\alpha=\frac{12/13}{-5/13}=-\frac{12}{5}.` },
      ],
    },
  ],

  commonMistakes: [
    "Меняют местами синус и косинус: на единичной окружности cos α = x, sin α = y.",
    String.raw`Считают, что \(\tan90^\circ\) существует. При \(90^\circ\) \(\cos90^\circ=0\), поэтому тангенс не определён.`,
    "Путают радианы и градусы: 1 радиан — не 1 градус.",
    String.raw`Неверно определяют знаки по четвертям: во II четверти косинус отрицателен, а синус положителен.`,
    String.raw`Считают, что синус и косинус могут быть больше 1. На единичной окружности их значения лежат от −1 до 1.`,
    String.raw`Забывают основное тождество \(\sin^2\alpha+\cos^2\alpha=1\) и не используют его при вычислениях.`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Градусы и радианы", String.raw`\(180^\circ=\pi\), \(\alpha_{rad}=\frac{\pi}{180}\alpha_{deg}\)`],
      ["Координаты на окружности", String.raw`\(\cos\alpha=x\), \(\sin\alpha=y\)`],
      ["Тангенс", String.raw`\(\tan\alpha=\frac{\sin\alpha}{\cos\alpha}\)`],
      ["Котангенс", String.raw`\(\cot\alpha=\frac{\cos\alpha}{\sin\alpha}\)`],
      ["Основное тождество", String.raw`\(\sin^2\alpha+\cos^2\alpha=1\)`],
      ["Чётность", String.raw`\(\sin(-\alpha)=-\sin\alpha\), \(\cos(-\alpha)=\cos\alpha\)`],
      ["Периодичность", String.raw`\(\sin(\alpha+2\pi)=\sin\alpha\), \(\cos(\alpha+2\pi)=\cos\alpha\)`],
      ["Ограничения", String.raw`\(-1\le\sin\alpha\le1\), \(-1\le\cos\alpha\le1\)`],
    ],
  },

  cards: [
    {
      id: "trig-card-1",
      front: "Что такое sin α и cos α на единичной окружности?",
      back: "Это координаты точки: cos α = x, sin α = y.",
    },
    {
      id: "trig-card-2",
      front: "Каково основное тригонометрическое тождество?",
      back: "sin²α + cos²α = 1.",
    },
    {
      id: "trig-card-3",
      front: "Чему равен tan α?",
      back: "tan α = sin α / cos α при cos α ≠ 0.",
    },
  ],

  related: ["math-trig-identity", "math-func-trig-graphs", "math-numbers-modulus"],
};
