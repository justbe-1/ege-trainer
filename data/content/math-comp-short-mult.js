/* ============================================================
   Тема «Формулы сокращённого умножения».
   Раздел: Выражения (математика).
   ============================================================ */

export default {
  id: "math-comp-short-mult",

  theory: [
    { t: "h", text: "Что такое формулы сокращённого умножения" },
    {
      t: "p",
      text: "Формулы сокращённого умножения — это тождества, которые позволяют быстрее раскрывать скобки и раскладывать выражения на множители без длинного перемножения.",
    },
    {
      t: "definition",
      term: "Тождество",
      text: "Равенство, верное при любых допустимых значениях входящих в него переменных.",
    },
    {
      t: "definition",
      term: "Формула сокращённого умножения",
      text: "Тождество, которое заменяет громоздкое умножение многочленов готовым результатом.",
    },
    { t: "h", text: "Квадрат суммы и квадрат разности" },
    {
      t: "formula",
      latex: String.raw`(a+b)^2=a^2+2ab+b^2`,
      caption: "Квадрат суммы",
      variables: String.raw`\(a,b\) — любые числа или выражения.`,
      conditions: "Формула верна для любых допустимых значений переменных.",
      example: String.raw`\((x+3)^2=x^2+6x+9\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a-b)^2=a^2-2ab+b^2`,
      caption: "Квадрат разности",
      variables: String.raw`\(a,b\) — любые числа или выражения.`,
      conditions: "Среднее слагаемое берётся со знаком минус.",
      example: String.raw`\((2x-1)^2=4x^2-4x+1\).`,
    },
    {
      t: "svg",
      title: "Площадь квадрата со стороной a + b",
      caption: String.raw`Квадрат со стороной \(a+b\) состоит из двух квадратов и двух прямоугольников: \((a+b)^2=a^2+2ab+b^2\).`,
      svg: String.raw`<svg viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Квадрат со стороной a плюс b, разбитый на части">
  <rect class="area-left" x="80" y="50" width="150" height="150" rx="0"/>
  <rect class="area-right" x="230" y="50" width="100" height="150" rx="0"/>
  <rect class="area-right" x="80" y="200" width="150" height="100" rx="0"/>
  <rect class="area-left" x="230" y="200" width="100" height="100" rx="0"/>
  <g class="area-label" font-family="Inter Variable, Inter, sans-serif" font-size="21" text-anchor="middle">
    <text x="155" y="132">a²</text>
    <text x="280" y="132">ab</text>
    <text x="155" y="256">ab</text>
    <text x="280" y="256">b²</text>
  </g>
  <g class="dim-label" font-family="Inter Variable, Inter, sans-serif" font-size="17" text-anchor="middle">
    <text x="155" y="34">a</text>
    <text x="280" y="34">b</text>
    <text x="60" y="132">a</text>
    <text x="60" y="256">b</text>
  </g>
</svg>`,
    },
    {
      t: "theorem",
      title: "Квадрат суммы и квадрат разности",
      statement: String.raw`Для любых чисел \(a,b\): \((a+b)^2=a^2+2ab+b^2\) и \((a-b)^2=a^2-2ab+b^2\).`,
      conditions: String.raw`\(a,b\) — числа или выражения, для которых определены все действия.`,
      proof: [
        { t: "p", text: String.raw`Раскроем произведение по распределительному свойству:` },
        { t: "formula", latex: String.raw`(a+b)^2=(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2.` },
        { t: "p", text: String.raw`Аналогично для разности:` },
        { t: "formula", latex: String.raw`(a-b)^2=(a-b)(a-b)=a^2-ab-ba+b^2=a^2-2ab+b^2.` },
      ],
    },
    { t: "h", text: "Разность квадратов" },
    {
      t: "formula",
      latex: String.raw`a^2-b^2=(a-b)(a+b)`,
      caption: "Разность квадратов",
      variables: String.raw`\(a,b\) — любые числа или выражения.`,
      conditions: "Позволяет разложить разность квадратов на два множителя.",
      example: String.raw`\(x^2-49=(x-7)(x+7)\).`,
    },
    {
      t: "theorem",
      title: "Разность квадратов",
      statement: String.raw`Для любых чисел \(a\) и \(b\): \(a^2-b^2=(a-b)(a+b)\).`,
      conditions: String.raw`\(a,b\) — числа или выражения.`,
      proof: [
        { t: "p", text: String.raw`Перемножим правую часть:` },
        { t: "formula", latex: String.raw`(a-b)(a+b)=a^2+ab-ba-b^2=a^2-b^2.` },
      ],
    },
    { t: "h", text: "Куб суммы и куб разности" },
    {
      t: "formula",
      latex: String.raw`(a+b)^3=a^3+3a^2b+3ab^2+b^3`,
      caption: "Куб суммы",
      variables: String.raw`\(a,b\) — любые числа или выражения.`,
      conditions: "Все знаки в правой части положительные.",
      example: String.raw`\((x+2)^3=x^3+6x^2+12x+8\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a-b)^3=a^3-3a^2b+3ab^2-b^3`,
      caption: "Куб разности",
      variables: String.raw`\(a,b\) — любые числа или выражения.`,
      conditions: "Знаки чередуются: плюс, минус, плюс, минус.",
      example: String.raw`\((x-1)^3=x^3-3x^2+3x-1\).`,
    },
    {
      t: "theorem",
      title: "Куб суммы и куб разности",
      statement: String.raw`Для любых чисел \(a,b\): \((a+b)^3=a^3+3a^2b+3ab^2+b^3\) и \((a-b)^3=a^3-3a^2b+3ab^2-b^3\).`,
      conditions: String.raw`\(a,b\) — числа или выражения.`,
      proof: [
        { t: "p", text: String.raw`Используем формулу квадрата суммы:` },
        { t: "formula", latex: String.raw`(a+b)^3=(a+b)(a+b)^2=(a+b)(a^2+2ab+b^2).` },
        { t: "p", text: String.raw`Раскроем скобки и приведём подобные слагаемые:` },
        { t: "formula", latex: String.raw`=a^3+2a^2b+ab^2+ba^2+2ab^2+b^3=a^3+3a^2b+3ab^2+b^3.` },
        { t: "p", text: String.raw`Для разности достаточно заменить \(b\) на \(-b\):` },
        { t: "formula", latex: String.raw`(a-b)^3=(a+(-b))^3=a^3-3a^2b+3ab^2-b^3.` },
      ],
    },
    { t: "h", text: "Сумма и разность кубов" },
    {
      t: "formula",
      latex: String.raw`a^3+b^3=(a+b)(a^2-ab+b^2)`,
      caption: "Сумма кубов",
      variables: String.raw`\(a,b\) — любые числа или выражения.`,
      conditions: "Второй множитель — неполный квадрат разности, знак перед ab отрицательный.",
      example: String.raw`\(x^3+8=(x+2)(x^2-2x+4)\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^3-b^3=(a-b)(a^2+ab+b^2)`,
      caption: "Разность кубов",
      variables: String.raw`\(a,b\) — любые числа или выражения.`,
      conditions: "Второй множитель — неполный квадрат суммы, знак перед ab положительный.",
      example: String.raw`\(27x^3-1=(3x-1)(9x^2+3x+1)\).`,
    },
    {
      t: "theorem",
      title: "Сумма и разность кубов",
      statement: String.raw`Для любых чисел \(a,b\): \(a^3+b^3=(a+b)(a^2-ab+b^2)\) и \(a^3-b^3=(a-b)(a^2+ab+b^2)\).`,
      conditions: String.raw`\(a,b\) — числа или выражения.`,
      proof: [
        { t: "p", text: String.raw`Перемножим правую часть первой формулы:` },
        { t: "formula", latex: String.raw`(a+b)(a^2-ab+b^2)=a^3-a^2b+ab^2+ba^2-ab^2+b^3=a^3+b^3.` },
        { t: "p", text: String.raw`Аналогично для разности:` },
        { t: "formula", latex: String.raw`(a-b)(a^2+ab+b^2)=a^3+a^2b+ab^2-ba^2-ab^2-b^3=a^3-b^3.` },
      ],
    },
    { t: "h", text: "Дополнительные тождества" },
    {
      t: "formula",
      latex: String.raw`(a+b+c)^2=a^2+b^2+c^2+2ab+2ac+2bc`,
      caption: "Квадрат суммы трёх выражений",
      variables: String.raw`\(a,b,c\) — любые числа или выражения.`,
      conditions: "Квадраты всех слагаемых и удвоенные попарные произведения.",
      example: String.raw`\((x+y+1)^2=x^2+y^2+1+2xy+2x+2y\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^2+b^2=(a+b)^2-2ab`,
      caption: "Связь суммы квадратов и квадрата суммы",
      variables: String.raw`\(a,b\) — числа или выражения.`,
      conditions: "Выражение не является разложением на множители.",
      example: String.raw`\(a^2+b^2=(a+b)^2-2ab\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a+b)^2-(a-b)^2=4ab`,
      caption: "Разность квадратов суммы и разности",
      variables: String.raw`\(a,b\) — числа или выражения.`,
      conditions: "Позволяет быстро преобразовывать выражения.",
      example: String.raw`\((x+3)^2-(x-3)^2=4\cdot x\cdot3=12x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a+b)^2+(a-b)^2=2(a^2+b^2)`,
      caption: "Сумма квадратов суммы и разности",
      variables: String.raw`\(a,b\) — числа или выражения.`,
      conditions: "Выражение верно для любых a и b.",
      example: String.raw`\((x+2)^2+(x-2)^2=2(x^2+4)\).`,
    },
    { t: "h", text: "Применение для разложения на множители" },
    {
      t: "olist",
      items: [
        "Сначала выносят общий множитель, если он есть.",
        "Затем смотрят, можно ли применить формулу сокращённого умножения.",
        String.raw`Для разности квадратов используют формулу \(a^2-b^2=(a-b)(a+b)\).`,
        "Для суммы и разности кубов применяют соответствующие формулы.",
        "Проверяют результат обратным умножением.",
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Частые ошибки: \((a+b)^2=a^2+b^2\), потеря среднего слагаемого \(2ab\) и путаница знаков при возведении в куб.`,
    },
    {
      t: "p",
      text: "Формулы сокращённого умножения используются при разложении многочленов, сокращении дробей, решении уравнений и преобразовании выражений с тождествами.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Формулы сокращённого умножения — это готовые результаты раскрытия скобок.",
    blocks: [
      {
        t: "p",
        text: "Квадрат суммы можно увидеть на площади: квадрат со стороной a + b состоит из квадратов a² и b² и двух прямоугольников ab. Поэтому (a+b)² = a² + 2ab + b².",
      },
      {
        t: "p",
        text: "Разность квадратов раскладывается на произведение суммы и разности: a² − b² = (a − b)(a + b).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Раскройте скобки: \((x+4)^2\).`,
      steps: [
        {
          text: String.raw`Используем формулу \((a+b)^2=a^2+2ab+b^2\) с \(a=x\), \(b=4\).`,
          why: "Формула квадрата суммы применима к любым выражениям.",
        },
        {
          text: String.raw`\(x^2+2\cdot x\cdot4+4^2=x^2+8x+16\).`,
          why: "Подставили значения и вычислили.",
        },
      ],
      answer: String.raw`\(x^2+8x+16\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(101\cdot99\).`,
      steps: [
        {
          text: String.raw`Представим числа в виде \(100+1\) и \(100-1\).`,
          why: "Это удобно для применения разности квадратов.",
        },
        {
          text: String.raw`\((100+1)(100-1)=100^2-1^2\).`,
          why: String.raw`Формула \((a+b)(a-b)=a^2-b^2\).`,
        },
        {
          text: String.raw`\(100^2-1=10000-1=9999\).`,
          why: "Вычислили значение.",
        },
      ],
      answer: "9999",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Упростите выражение \(\frac{x^2-9}{x^2+6x+9}\) при \(x\ne-3\).`,
      steps: [
        {
          text: String.raw`Разложим числитель как разность квадратов: \(x^2-9=(x-3)(x+3)\).`,
          why: "Формула разности квадратов.",
        },
        {
          text: String.raw`Знаменатель — квадрат суммы: \(x^2+6x+9=(x+3)^2\).`,
          why: "Формула квадрата суммы.",
        },
        {
          text: String.raw`Получаем \(\frac{(x-3)(x+3)}{(x+3)^2}\).`,
          why: "Подставили разложения в дробь.",
        },
        {
          text: String.raw`Сокращаем на \(x+3\) при \(x\ne-3\): \(\frac{x-3}{x+3}\).`,
          why: String.raw`На ноль делить нельзя, поэтому условие \(x\ne-3\) важно.`,
        },
      ],
      answer: String.raw`\(\frac{x-3}{x+3}\)`,
    },
  ],

  problems: [
    {
      id: "sm-1",
      statement: String.raw`Раскройте скобки: \((a+5)^2\).`,
      hints: [
        String.raw`Используйте \((a+b)^2=a^2+2ab+b^2\).`,
        String.raw`Здесь \(a=a\), \(b=5\).`,
      ],
      answer: String.raw`\(a^2+10a+25\)`,
      check: ["a^2+10a+25", "a2+10a+25"],
      solution: [
        { t: "formula", latex: String.raw`(a+5)^2=a^2+2\cdot a\cdot5+5^2=a^2+10a+25.` },
      ],
    },
    {
      id: "sm-2",
      statement: String.raw`Раскройте скобки: \((2x-3)^2\).`,
      hints: [
        String.raw`Используйте \((a-b)^2=a^2-2ab+b^2\).`,
        String.raw`Здесь \(a=2x\), \(b=3\).`,
      ],
      answer: String.raw`\(4x^2-12x+9\)`,
      check: ["4x^2-12x+9", "4x2-12x+9"],
      solution: [
        { t: "formula", latex: String.raw`(2x-3)^2=(2x)^2-2\cdot2x\cdot3+3^2=4x^2-12x+9.` },
      ],
    },
    {
      id: "sm-3",
      statement: String.raw`Разложите на множители: \(x^2-49\).`,
      hints: [
        "Это разность квадратов.",
        String.raw`\(49=7^2\).`,
      ],
      answer: String.raw`\((x-7)(x+7)\)`,
      check: ["(x-7)(x+7)", "(x-7)*(x+7)", "(x+7)(x-7)"],
      solution: [
        { t: "formula", latex: String.raw`x^2-49=x^2-7^2=(x-7)(x+7).` },
      ],
    },
    {
      id: "sm-4",
      statement: String.raw`Раскройте скобки: \((x+2)^3\).`,
      hints: [
        String.raw`Используйте \((a+b)^3=a^3+3a^2b+3ab^2+b^3\).`,
        String.raw`Здесь \(a=x\), \(b=2\).`,
      ],
      answer: String.raw`\(x^3+6x^2+12x+8\)`,
      check: ["x^3+6x^2+12x+8", "x3+6x2+12x+8"],
      solution: [
        { t: "formula", latex: String.raw`(x+2)^3=x^3+3\cdot x^2\cdot2+3\cdot x\cdot4+8=x^3+6x^2+12x+8.` },
      ],
    },
    {
      id: "sm-5",
      statement: String.raw`Разложите на множители: \(x^3+8\).`,
      hints: [
        "Это сумма кубов.",
        String.raw`\(8=2^3\).`,
      ],
      answer: String.raw`\((x+2)(x^2-2x+4)\)`,
      check: ["(x+2)(x^2-2x+4)", "(x+2)(x2-2x+4)", "(x+2)*(x^2-2x+4)"],
      solution: [
        { t: "formula", latex: String.raw`x^3+8=x^3+2^3=(x+2)(x^2-2x+4).` },
      ],
    },
    {
      id: "sm-6",
      statement: String.raw`Разложите на множители: \(27x^3-1\).`,
      hints: [
        "Это разность кубов.",
        String.raw`\(27x^3=(3x)^3\), а \(1=1^3\).`,
      ],
      answer: String.raw`\((3x-1)(9x^2+3x+1)\)`,
      check: ["(3x-1)(9x^2+3x+1)", "(3x-1)(9x2+3x+1)", "(3x-1)*(9x^2+3x+1)"],
      solution: [
        { t: "formula", latex: String.raw`27x^3-1=(3x)^3-1^3=(3x-1)(9x^2+3x+1).` },
      ],
    },
    {
      id: "sm-7",
      statement: String.raw`Упростите выражение: \((x-3)(x+3)-(x-2)^2\).`,
      hints: [
        "Примените разность квадратов и квадрат разности.",
        String.raw`\((x-3)(x+3)=x^2-9\), \((x-2)^2=x^2-4x+4\).`,
      ],
      answer: "4x−13",
      check: ["4x-13", "4x−13", "4х-13"],
      solution: [
        { t: "formula", latex: String.raw`(x-3)(x+3)-(x-2)^2=(x^2-9)-(x^2-4x+4)=4x-13.` },
      ],
    },
    {
      id: "sm-8",
      statement: String.raw`Вычислите \(101^2-99^2\) рациональным способом.`,
      hints: [
        "Примените разность квадратов.",
        String.raw`\(101^2-99^2=(101-99)(101+99)\).`,
      ],
      answer: "400",
      check: ["400"],
      solution: [
        { t: "formula", latex: String.raw`101^2-99^2=(101-99)(101+99)=2\cdot200=400.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают среднее слагаемое: \((a+b)^2\) записывают как \(a^2+b^2\).`,
    String.raw`Теряют удвоенное произведение в квадрате разности: \((a-b)^2=a^2-2ab+b^2\), а не \(a^2-2ab-b^2\).`,
    "Путают разность квадратов с квадратом разности: a² − b² и (a − b)² — разные выражения.",
    String.raw`В формуле суммы кубов пишут \(a^3+b^3=(a+b)(a^2-2ab+b^2)\) или берут неполный квадрат с плюсом.`,
    String.raw`Считают, что \(a^2+b^2=(a+b)(a-b)\). Это не так: справа стоит разность квадратов.`,
    "При разложении на множители не выносят общий множитель и сразу применяют формулу, из-за чего выражение остаётся неполным.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Формула", "Запись"],
    rows: [
      ["Квадрат суммы", String.raw`\((a+b)^2=a^2+2ab+b^2\)`],
      ["Квадрат разности", String.raw`\((a-b)^2=a^2-2ab+b^2\)`],
      ["Разность квадратов", String.raw`\(a^2-b^2=(a-b)(a+b)\)`],
      ["Куб суммы", String.raw`\((a+b)^3=a^3+3a^2b+3ab^2+b^3\)`],
      ["Куб разности", String.raw`\((a-b)^3=a^3-3a^2b+3ab^2-b^3\)`],
      ["Сумма кубов", String.raw`\(a^3+b^3=(a+b)(a^2-ab+b^2)\)`],
      ["Разность кубов", String.raw`\(a^3-b^3=(a-b)(a^2+ab+b^2)\)`],
      ["Квадрат трёх слагаемых", String.raw`\((a+b+c)^2=a^2+b^2+c^2+2ab+2ac+2bc\)`],
    ],
  },

  cards: [
    {
      id: "sm-card-1",
      front: "Формула квадрата суммы?",
      back: "(a + b)² = a² + 2ab + b².",
    },
    {
      id: "sm-card-2",
      front: "Формула разности квадратов?",
      back: "a² − b² = (a − b)(a + b).",
    },
    {
      id: "sm-card-3",
      front: "Формулы суммы и разности кубов?",
      back: "a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²).",
    },
  ],

  related: ["math-expressions-polynomials", "math-comp-rational", "math-comp-fractions"],
};
