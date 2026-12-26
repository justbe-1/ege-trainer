/* ============================================================
   Тема «Математическое ожидание».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-expectation",

  theory: [
    { t: "h", text: "Случайная величина" },
    {
      t: "definition",
      term: "Дискретная случайная величина",
      text: "Величина, принимающая конечное или счётное множество значений с определёнными вероятностями.",
    },
    {
      t: "definition",
      term: "Математическое ожидание",
      text: String.raw`Среднее значение случайной величины: \(M(X)=\sum x_ip_i\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(X)=\sum_{i}x_ip_i`,
      caption: "Определение",
      variables: String.raw`\(x_i\) — значения, \(p_i\) — их вероятности.`,
      conditions: "Случайная величина дискретна, ряд сходится.",
      example: String.raw`\(x=1,2,3\) с вероятностями \(0{,}2;0{,}5;0{,}3\): \(M=2{,}1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_i p_i=1`,
      caption: "Сумма вероятностей",
      variables: String.raw`\(p_i\) — вероятности значений.`,
      conditions: "Полная группа значений случайной величины.",
      example: String.raw`\(0{,}2+0{,}5+0{,}3=1\).`,
    },
    { t: "h", text: "Свойства математического ожидания" },
    {
      t: "formula",
      latex: String.raw`M(c)=c`,
      caption: "Ожидание константы",
      variables: String.raw`\(c\) — число.`,
      conditions: "Постоянная случайная величина.",
      example: String.raw`\(M(5)=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(X+c)=M(X)+c`,
      caption: "Сдвиг",
      variables: String.raw`\(c\) — число.`,
      conditions: "Добавление константы к случайной величине.",
      example: String.raw`\(M(X+2)=M(X)+2\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(kX)=kM(X)`,
      caption: "Умножение на число",
      variables: String.raw`\(k\) — число.`,
      conditions: "Линейность ожидания.",
      example: String.raw`\(M(3X)=3M(X)\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(X+Y)=M(X)+M(Y)`,
      caption: "Ожидание суммы",
      variables: String.raw`\(X,Y\) — случайные величины.`,
      conditions: "Для любых случайных величин.",
      example: String.raw`\(M(X+Y)=M(X)+M(Y)\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(X-Y)=M(X)-M(Y)`,
      caption: "Ожидание разности",
      variables: String.raw`\(X,Y\) — случайные величины.`,
      conditions: "Следует из линейности.",
      example: String.raw`\(M(X-Y)=M(X)-M(Y)\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(XY)=M(X)M(Y)`,
      caption: "Ожидание произведения",
      variables: String.raw`\(X,Y\) — независимые случайные величины.`,
      conditions: "Независимость.",
      example: String.raw`Для независимых \(X,Y\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(X)=p`,
      caption: "Индикатор события",
      variables: String.raw`\(p\) — вероятность события.`,
      conditions: "X равна 1 при наступлении события и 0 иначе.",
      example: String.raw`\(p=0{,}3\): \(M=0{,}3\).`,
    },
    {
      t: "formula",
      latex: String.raw`M(X)=np`,
      caption: "Биномиальная случайная величина",
      variables: String.raw`\(n\) — число испытаний, \(p\) — вероятность успеха.`,
      conditions: "Схема Бернулли.",
      example: String.raw`\(n=10\), \(p=0{,}3\): \(M=3\).`,
    },
    {
      t: "theorem",
      title: "Смысл математического ожидания",
      statement: "Математическое ожидание — среднее взвешенное значений случайной величины с весами-вероятностями.",
      conditions: "Дискретная случайная величина.",
      proof: [
        { t: "p", text: "Каждое значение берётся с весом, равным его вероятности." },
        { t: "p", text: "Сумма весов равна 1, поэтому это среднее значение." },
      ],
    },
    {
      t: "theorem",
      title: "Линейность математического ожидания",
      statement: String.raw`\(M(X+Y)=M(X)+M(Y)\), \(M(kX)=kM(X)\).`,
      conditions: "Любые случайные величины с конечным ожиданием.",
      proof: [
        { t: "p", text: "Подставляют определения и перегруппировывают суммы." },
        { t: "p", text: "Свойства следуют из линейности суммирования." },
      ],
    },
    {
      t: "theorem",
      title: "Ожидание произведения независимых величин",
      statement: String.raw`\(M(XY)=M(X)M(Y)\) для независимых X и Y.`,
      conditions: "X и Y независимы.",
      proof: [
        { t: "p", text: "Совместные вероятности равны произведениям вероятностей." },
        { t: "p", text: "Двойная сумма раскладывается в произведение сумм." },
      ],
    },
    {
      t: "svg",
      title: "Математическое ожидание как центр распределения",
      caption: "Математическое ожидание — среднее значение случайной величины.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Математическое ожидание">
  <g fill="currentColor">
    <rect x="110" y="220" width="70" height="40"/>
    <rect x="250" y="160" width="70" height="100"/>
    <rect x="390" y="200" width="70" height="60"/>
  </g>
  <g stroke="currentColor" stroke-width="2" stroke-dasharray="6 6" fill="none">
    <line x1="290" y1="100" x2="290" y2="280"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="145" y="295">1</text>
    <text x="285" y="295">2</text>
    <text x="425" y="295">3</text>
    <text x="300" y="95">M = 2,1</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Математическое ожидание применяется для оценки среднего результата, в финансовых и игровых задачах, а также в вероятностных моделях. Важно различать ожидание и наиболее вероятное значение.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Математическое ожидание — среднее значение случайной величины: каждое значение умножаем на его вероятность и складываем.",
    blocks: [
      {
        t: "p",
        text: "Если значения 1, 2, 3 встречаются с вероятностями 0,2, 0,5, 0,3, то ожидание равно 2,1.",
      },
      {
        t: "p",
        text: "Ожидание константы равно ей самой; постоянный множитель выносится, а ожидание суммы равно сумме ожиданий.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Случайная величина \(X\) принимает значения 1, 2, 3 с вероятностями \(0{,}2\), \(0{,}5\), \(0{,}3\). Найдите \(M(X)\).`,
      steps: [
        {
          text: String.raw`\(M(X)=1\cdot0{,}2+2\cdot0{,}5+3\cdot0{,}3\).`,
          why: "Определение ожидания.",
        },
        {
          text: String.raw`\(M(X)=2{,}1\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(2{,}1\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`В схеме Бернулли \(n=10\), \(p=0{,}3\). Найдите математическое ожидание числа успехов.`,
      steps: [
        {
          text: String.raw`\(M(X)=np\).`,
          why: "Ожидание биномиальной величины.",
        },
        {
          text: String.raw`\(M(X)=3\).`,
          why: "Вычисление.",
        },
      ],
      answer: "3",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Приз 100 рублей выигрывают с вероятностью 0,1, иначе выигрыш 0. Найдите ожидаемый выигрыш.",
      steps: [
        {
          text: String.raw`\(M=100\cdot0{,}1+0\cdot0{,}9\).`,
          why: "Определение ожидания.",
        },
        {
          text: String.raw`\(M=10\).`,
          why: "Вычисление.",
        },
      ],
      answer: "10",
    },
  ],

  problems: [
    {
      id: "mexp-1",
      statement: String.raw`Случайная величина \(X\) принимает значения 1, 2, 3 с вероятностями \(0{,}2\), \(0{,}5\), \(0{,}3\). Найдите \(M(X)\).`,
      hints: [
        String.raw`\(\sum x_ip_i\).`,
        String.raw`\(2{,}1\).`,
      ],
      answer: String.raw`\(2{,}1\)`,
      check: ["2.1", "2,1", "21/10"],
      solution: [
        { t: "formula", latex: String.raw`M(X)=2{,}1.` },
      ],
    },
    {
      id: "mexp-2",
      statement: String.raw`Случайная величина \(X\) принимает значения 0, 1, 2 с вероятностями \(0{,}3\), \(0{,}4\), \(0{,}3\). Найдите \(M(X)\).`,
      hints: [
        String.raw`\(0\cdot0{,}3+1\cdot0{,}4+2\cdot0{,}3\).`,
        String.raw`\(1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`M(X)=1.` },
      ],
    },
    {
      id: "mexp-3",
      statement: String.raw`Случайная величина \(X\) принимает значения 10 и 20 с вероятностями \(0{,}4\) и \(0{,}6\). Найдите \(M(X)\).`,
      hints: [
        String.raw`\(10\cdot0{,}4+20\cdot0{,}6\).`,
        String.raw`\(16\).`,
      ],
      answer: "16",
      check: ["16"],
      solution: [
        { t: "formula", latex: String.raw`M(X)=16.` },
      ],
    },
    {
      id: "mexp-4",
      statement: String.raw`Индикатор события равен 1 с вероятностью \(0{,}3\) и 0 иначе. Найдите его ожидание.`,
      hints: [
        String.raw`\(M(X)=p\).`,
        String.raw`\(0{,}3\).`,
      ],
      answer: String.raw`\(0{,}3\)`,
      check: ["0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`M(X)=0{,}3.` },
      ],
    },
    {
      id: "mexp-5",
      statement: String.raw`В схеме Бернулли \(n=20\), \(p=0{,}2\). Найдите ожидаемое число успехов.`,
      hints: [
        String.raw`\(M=np\).`,
        String.raw`\(4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`M(X)=4.` },
      ],
    },
    {
      id: "mexp-6",
      statement: String.raw`Случайная величина \(X\) принимает значения \(-1, 0, 1\) с вероятностями \(0{,}2\), \(0{,}5\), \(0{,}3\). Найдите \(M(X)\).`,
      hints: [
        String.raw`\(-1\cdot0{,}2+0\cdot0{,}5+1\cdot0{,}3\).`,
        String.raw`\(0{,}1\).`,
      ],
      answer: String.raw`\(0{,}1\)`,
      check: ["0.1", "0,1"],
      solution: [
        { t: "formula", latex: String.raw`M(X)=0{,}1.` },
      ],
    },
    {
      id: "mexp-7",
      statement: "Приз 100 рублей выигрывают с вероятностью 0,1, иначе выигрыш 0. Найдите ожидаемый выигрыш.",
      hints: [
        String.raw`\(100\cdot0{,}1\).`,
        "Ответ 10.",
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`M=10.` },
      ],
    },
    {
      id: "mexp-8",
      statement: "Игральный кубик бросают один раз. Найдите математическое ожидание выпавшего числа.",
      hints: [
        "Каждое число от 1 до 6 имеет вероятность 1/6.",
        String.raw`\(M=\frac{1+2+3+4+5+6}{6}=3{,}5\).`,
      ],
      answer: String.raw`\(3{,}5\)`,
      check: ["3.5", "3,5", "7/2"],
      solution: [
        { t: "formula", latex: String.raw`M=3{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают умножить значения на вероятности.",
    "Путают математическое ожидание с наиболее вероятным значением.",
    "Неверно применяют свойство линейности.",
    "Считают, что M(XY)=M(X)M(Y) всегда, а не только для независимых величин.",
    "Складывают вероятности вместо значений, умноженных на вероятности.",
    "Ошибаются в знаках для отрицательных значений случайной величины.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Определение", String.raw`\(M(X)=\sum x_ip_i\)`],
      ["Сумма вероятностей", String.raw`\(\sum p_i=1\)`],
      ["Константа", String.raw`\(M(c)=c\)`],
      ["Сдвиг", String.raw`\(M(X+c)=M(X)+c\)`],
      ["Множитель", String.raw`\(M(kX)=kM(X)\)`],
      ["Сумма", String.raw`\(M(X+Y)=M(X)+M(Y)\)`],
      ["Произведение", String.raw`\(M(XY)=M(X)M(Y)\)`],
      ["Бернулли", String.raw`\(M(X)=p\)`],
      ["Биномиальное", String.raw`\(M(X)=np\)`],
    ],
  },

  cards: [
    {
      id: "mexp-card-1",
      front: "Определение математического ожидания?",
      back: "M(X) = Σ xᵢpᵢ.",
    },
    {
      id: "mexp-card-2",
      front: "Чему равно ожидание биномиальной величины?",
      back: "np.",
    },
    {
      id: "mexp-card-3",
      front: "Чему равно ожидание константы?",
      back: "c.",
    },
  ],

  related: ["math-prob-bernoulli", "math-prob-variance", "math-prob-stats"],
};
