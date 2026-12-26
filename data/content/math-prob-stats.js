/* ============================================================
   Тема «Статистические характеристики».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-stats",

  theory: [
    { t: "h", text: "Среднее арифметическое" },
    {
      t: "definition",
      term: "Среднее арифметическое",
      text: String.raw`Сумма значений, делённая на их количество: \(\bar x=\frac{x_1+\ldots+x_n}{n}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar x=\frac{x_1+x_2+\ldots+x_n}{n}`,
      caption: "Среднее арифметическое",
      variables: String.raw`\(x_i\) — значения, \(n\) — их число.`,
      conditions: "Набор данных.",
      example: String.raw`2, 4, 6: \(\bar x=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar x=\frac{x_1f_1+\ldots+x_mf_m}{f_1+\ldots+f_m}`,
      caption: "Взвешенное среднее",
      variables: String.raw`\(f_i\) — частоты.`,
      conditions: "Данные заданы с частотами.",
      example: String.raw`2 с частотой 3 и 5 с частотой 2: \(\bar x=3{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar x=\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}`,
      caption: "Среднее двух групп",
      variables: String.raw`\(n_i\) — размеры групп, \(\bar x_i\) — их средние.`,
      conditions: "Две группы данных.",
      example: String.raw`Группы 10 и 20 со средними 4 и 7: среднее 6.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_{i=1}^{n}(x_i-\bar x)=0`,
      caption: "Свойство отклонений",
      variables: String.raw`\(\bar x\) — среднее.`,
      conditions: "Сумма отклонений от среднего равна нулю.",
      example: String.raw`Для 2, 4, 6: \((-2)+0+2=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar{x+c}=\bar x+c`,
      caption: "Сдвиг данных",
      variables: String.raw`\(c\) — число.`,
      conditions: "Прибавление константы ко всем значениям.",
      example: String.raw`\(2,4,6\to3,5,7\): среднее \(4\to5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\overline{kx}=k\bar x`,
      caption: "Масштабирование данных",
      variables: String.raw`\(k\) — число.`,
      conditions: "Умножение всех значений на k.",
      example: String.raw`\(2,4,6\to4,8,12\): среднее \(4\to8\).`,
    },
    { t: "h", text: "Медиана, мода, размах" },
    {
      t: "definition",
      term: "Медиана",
      text: "Среднее число упорядоченного ряда; для чётного числа элементов — полусумма двух средних.",
    },
    {
      t: "formula",
      latex: String.raw`Me=x_{\frac{n+1}{2}}`,
      caption: "Медиана при нечётном n",
      variables: String.raw`\(x_{(k)}\) — k-й элемент упорядоченного ряда.`,
      conditions: "n нечётно.",
      example: String.raw`1, 3, 5, 7, 9: \(Me=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`Me=\frac{x_{\frac n2}+x_{\frac n2+1}}{2}`,
      caption: "Медиана при чётном n",
      variables: String.raw`\(x_{(k)}\) — k-й элемент упорядоченного ряда.`,
      conditions: "n чётно.",
      example: String.raw`2, 4, 6, 8: \(Me=5\).`,
    },
    {
      t: "definition",
      term: "Мода",
      text: "Значение, встречающееся в наборе чаще других.",
    },
    {
      t: "formula",
      latex: String.raw`Mo=x_i,\quad f_i=\max_j f_j`,
      caption: "Мода",
      variables: String.raw`\(f_i\) — частота значения \(x_i\).`,
      conditions: "Мода может быть не единственной.",
      example: String.raw`1, 2, 2, 3, 3, 3, 4: мода 3.`,
    },
    {
      t: "formula",
      latex: String.raw`R=x_{\max}-x_{\min}`,
      caption: "Размах",
      variables: String.raw`\(x_{\max},x_{\min}\) — наибольшее и наименьшее значения.`,
      conditions: "Размах показывает ширину ряда.",
      example: String.raw`3, 7, 2, 10: \(R=8\).`,
    },
    {
      t: "theorem",
      title: "Свойства среднего",
      statement: String.raw`Среднее сдвигается на ту же константу, а при умножении на k — умножается на k.`,
      conditions: "Любой набор данных.",
      proof: [
        { t: "p", text: "Следует из линейности суммы и деления на n." },
      ],
    },
    {
      t: "theorem",
      title: "Сумма отклонений от среднего",
      statement: String.raw`\(\sum(x_i-\bar x)=0\).`,
      conditions: "Среднее арифметическое.",
      proof: [
        { t: "p", text: "Сумма отклонений равна сумме x_i минус n·x̄." },
        { t: "p", text: "По определению среднего это равно 0." },
      ],
    },
    {
      t: "theorem",
      title: "Медиана",
      statement: "Медиана делит упорядоченный ряд на две части равного объёма.",
      conditions: "Ряд упорядочен по возрастанию.",
      proof: [
        { t: "p", text: "При нечётном n медиана — центральный элемент." },
        { t: "p", text: "При чётном n — полусумма двух центральных элементов." },
      ],
    },
    {
      t: "svg",
      title: "Точечная диаграмма",
      caption: "Для ряда 1, 2, 2, 3, 5, 7, 8 медиана равна 3, среднее равно 4.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Точечная диаграмма">
  <g fill="currentColor">
    <circle cx="100" cy="230" r="10"/>
    <circle cx="145" cy="230" r="10"/><circle cx="145" cy="205" r="10"/>
    <circle cx="190" cy="230" r="10"/>
    <circle cx="235" cy="230" r="10"/>
    <circle cx="280" cy="230" r="10"/>
    <circle cx="325" cy="230" r="10"/>
    <circle cx="370" cy="230" r="10"/>
  </g>
  <g stroke="currentColor" stroke-width="2" stroke-dasharray="5 5">
    <line x1="190" y1="80" x2="190" y2="270"/>
    <line x1="235" y1="80" x2="235" y2="270"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="165" y="65">Me=3</text>
    <text x="220" y="65">x̄=4</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Статистические характеристики используются для описания данных: среднее показывает типичное значение, медиана устойчива к выбросам, мода — наиболее частое значение, размах — ширину ряда.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Среднее — «ровно», медиана — «середина», мода — «чаще всего», размах — «ширина».",
    blocks: [
      {
        t: "p",
        text: "Для 2, 4, 6 среднее равно 4. Для 2, 4, 6, 8 медиана — 5.",
      },
      {
        t: "p",
        text: "Мода — самое частое значение; размах = максимум − минимум.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Найдите среднее арифметическое чисел 2, 4, 6.",
      steps: [
        {
          text: "Сумма равна 12.",
          why: "2 + 4 + 6 = 12.",
        },
        {
          text: String.raw`\(\bar x=12/3=4\).`,
          why: "Деление на количество.",
        },
      ],
      answer: "4",
    },
    {
      title: "Средний пример",
      statement: "Найдите медиану набора 2, 8, 4, 6.",
      steps: [
        {
          text: "Упорядочим: 2, 4, 6, 8.",
          why: "Сортировка.",
        },
        {
          text: String.raw`\(Me=(4+6)/2=5\).`,
          why: "Полусумма двух средних.",
        },
      ],
      answer: "5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Среднее пяти чисел равно 6, сумма четырёх из них равна 23. Найдите пятое число.",
      steps: [
        {
          text: "Сумма всех пяти равна 30.",
          why: "5 · 6 = 30.",
        },
        {
          text: "Пятое число равно 30 − 23 = 7.",
          why: "Вычитание.",
        },
      ],
      answer: "7",
    },
  ],

  problems: [
    {
      id: "stat-1",
      statement: "Найдите среднее арифметическое чисел 2, 4, 6.",
      hints: [
        "Сумма 12, количество 3.",
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\bar x=4.` },
      ],
    },
    {
      id: "stat-2",
      statement: "Найдите среднее арифметическое чисел 1, 3, 5, 7.",
      hints: [
        "Сумма 16, количество 4.",
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\bar x=4.` },
      ],
    },
    {
      id: "stat-3",
      statement: "Найдите медиану набора 1, 3, 5, 7, 9.",
      hints: [
        "Ряд уже упорядочен.",
        "Средний элемент 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "p", text: "Медиана равна 5." },
      ],
    },
    {
      id: "stat-4",
      statement: "Найдите медиану набора 2, 8, 4, 6.",
      hints: [
        "Упорядочьте: 2, 4, 6, 8.",
        String.raw`\((4+6)/2=5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`Me=5.` },
      ],
    },
    {
      id: "stat-5",
      statement: "Найдите моду набора 1, 2, 2, 3, 3, 3, 4.",
      hints: [
        "Чаще всего встречается 3.",
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "p", text: "Мода равна 3." },
      ],
    },
    {
      id: "stat-6",
      statement: "Найдите размах набора 3, 7, 2, 10.",
      hints: [
        "Максимум 10, минимум 2.",
        "Размах 8.",
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`R=10-2=8.` },
      ],
    },
    {
      id: "stat-7",
      statement: "Значение 2 встречается 3 раза, значение 5 — 2 раза. Найдите среднее.",
      hints: [
        String.raw`\(\frac{2\cdot3+5\cdot2}{5}\).`,
        String.raw`\(\frac{16}{5}=3{,}2\).`,
      ],
      answer: String.raw`\(3{,}2\)`,
      check: ["3.2", "3,2", "16/5"],
      solution: [
        { t: "formula", latex: String.raw`\bar x=3{,}2.` },
      ],
    },
    {
      id: "stat-8",
      statement: "Среднее пяти чисел равно 6, сумма четырёх из них равна 23. Найдите пятое число.",
      hints: [
        String.raw`Сумма всех чисел \(5\cdot6=30\).`,
        String.raw`\(30-23=7\).`,
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "formula", latex: String.raw`x=7.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают разделить сумму на количество.",
    "Считают медиану без упорядочивания ряда.",
    "При чётном числе элементов берут один из средних элементов, а не полусумму.",
    "Путают моду и медиану.",
    "Считают размах как сумму, а не разность.",
    "При вычислении взвешенного среднего забывают учесть частоты.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Характеристика", "Формула"],
    rows: [
      ["Среднее", String.raw`\(\bar x=\frac{x_1+\ldots+x_n}{n}\)`],
      ["Взвешенное", String.raw`\(\frac{\sum x_if_i}{\sum f_i}\)`],
      ["Медиана (n нечётно)", String.raw`\(x_{(n+1)/2}\)`],
      ["Медиана (n чётно)", String.raw`\(\frac{x_{n/2}+x_{n/2+1}}2\)`],
      ["Мода", "Наиболее частое значение"],
      ["Размах", String.raw`\(x_{\max}-x_{\min}\)`],
      ["Сдвиг", String.raw`\(\bar{x+c}=\bar x+c\)`],
      ["Масштаб", String.raw`\(\overline{kx}=k\bar x\)`],
    ],
  },

  cards: [
    {
      id: "stat-card-1",
      front: "Среднее арифметическое?",
      back: "Сумма / количество.",
    },
    {
      id: "stat-card-2",
      front: "Размах?",
      back: "Максимум минус минимум.",
    },
    {
      id: "stat-card-3",
      front: "Как найти медиану при чётном числе элементов?",
      back: "Полусумма двух средних элементов упорядоченного ряда.",
    },
  ],

  related: ["math-prob-classical", "math-prob-theorems", "math-comp-arithmetic"],
};
