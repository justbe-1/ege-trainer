/* ============================================================
   Тема «Бесконечно убывающая геометрическая прогрессия».
   Раздел: Последовательности и прогрессии (математика).
   ============================================================ */

export default {
  id: "math-progressions-infinite-geometric",

  theory: [
    { t: "h", text: "Бесконечно убывающая геометрическая прогрессия" },
    {
      t: "definition",
      term: "Бесконечно убывающая геометрическая прогрессия",
      text: String.raw`Геометрическая прогрессия со знаменателем \(q\), для которого \(|q|<1\).`,
    },
    {
      t: "p",
      text: "При |q| < 1 члены прогрессии стремятся к нулю, а сумма всё большего числа членов приближается к конечному числу.",
    },
    {
      t: "formula",
      latex: String.raw`|q|<1`,
      caption: "Условие сходимости",
      variables: String.raw`\(q\) — знаменатель прогрессии.`,
      conditions: "Именно при |q| < 1 существует конечная сумма бесконечной прогрессии.",
      example: String.raw`\(q=\frac12\): прогрессия \(1,\frac12,\frac14,\ldots\) убывает.`,
    },
    {
      t: "formula",
      latex: String.raw`b_n=b_1q^{n-1}`,
      caption: "Формула n-го члена",
      variables: String.raw`\(b_1\) — первый член, \(q\) — знаменатель.`,
      conditions: String.raw`\(b_1\) и \(q\) — заданные числа.`,
      example: String.raw`\(b_1=8\), \(q=\frac12\): \(b_3=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`S_n=\frac{b_1(1-q^n)}{1-q},\quad q\ne1`,
      caption: "Сумма первых n членов",
      variables: String.raw`\(b_1\) — первый член.`,
      conditions: String.raw`\(q\ne1\).`,
      example: String.raw`\(b_1=1\), \(q=\frac12\): \(S_4=1{,}875\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty} q^n=0,\quad |q|<1`,
      caption: "Степени q стремятся к нулю",
      variables: String.raw`\(q\) — знаменатель.`,
      conditions: String.raw`\(|q|<1\).`,
      example: String.raw`\(\left(\frac12\right)^n\to0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty} b_n=0,\quad |q|<1`,
      caption: "Члены прогрессии стремятся к нулю",
      variables: String.raw`\(b_n=b_1q^{n-1}\).`,
      conditions: String.raw`\(|q|<1\).`,
      example: String.raw`\(8,\ 4,\ 2,\ 1,\ \ldots\to0\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\lim_{n\to\infty}S_n=\frac{b_1}{1-q}`,
      caption: "Сумма бесконечной прогрессии",
      variables: String.raw`\(b_1\) — первый член, \(|q|<1\).`,
      conditions: String.raw`\(|q|<1\).`,
      example: String.raw`\(b_1=8\), \(q=\frac12\): \(S=16\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\sum_{n=1}^{\infty}b_1q^{n-1}=\frac{b_1}{1-q}`,
      caption: "Бесконечная сумма",
      variables: String.raw`\(|q|<1\).`,
      conditions: String.raw`\(|q|<1\).`,
      example: String.raw`\(1+\frac12+\frac14+\ldots=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`|q|\ge1,\quad b_1\ne0`,
      caption: "Расходимость",
      variables: String.raw`\(b_1\ne0\).`,
      conditions: "При |q| ≥ 1 члены не стремятся к нулю; сумма расходится.",
      example: String.raw`\(1+2+4+8+\ldots\) не имеет конечной суммы.`,
    },
    {
      t: "formula",
      latex: String.raw`b_1=S(1-q)`,
      caption: "Первый член через сумму",
      variables: String.raw`\(S\) — сумма, \(|q|<1\).`,
      conditions: String.raw`\(|q|<1\).`,
      example: String.raw`\(S=16\), \(q=\frac12\): \(b_1=8\).`,
    },
    {
      t: "formula",
      latex: String.raw`q=1-\frac{b_1}{S}`,
      caption: "Знаменатель через сумму",
      variables: String.raw`\(S\ne0\).`,
      conditions: String.raw`\(S\ne0\), \(|q|<1\).`,
      example: String.raw`\(b_1=8\), \(S=16\): \(q=\frac12\).`,
    },
    {
      t: "theorem",
      title: "Сходимость степеней q",
      statement: String.raw`При \(|q|<1\): \(\lim_{n\to\infty}q^n=0\).`,
      conditions: String.raw`\(|q|<1\).`,
      proof: [
        { t: "p", text: String.raw`Если \(0<q<1\), то последовательность \(q^n\) убывает и ограничена снизу нулём; её предел существует и равен 0.` },
        { t: "p", text: String.raw`Если \(-1<q<0\), то \(|q^n|=|q|^n\to0\), значит и \(q^n\to0\).` },
      ],
    },
    {
      t: "theorem",
      title: "Сумма бесконечно убывающей геометрической прогрессии",
      statement: String.raw`При \(|q|<1\): \(S=\frac{b_1}{1-q}\).`,
      conditions: String.raw`\(|q|<1\).`,
      proof: [
        { t: "formula", latex: String.raw`S_n=\frac{b_1(1-q^n)}{1-q}.` },
        { t: "p", text: String.raw`При \(n\to\infty\) \(q^n\to0\), поэтому \(S_n\to\frac{b_1}{1-q}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Расходимость при |q| ≥ 1",
      statement: String.raw`Если \(|q|\ge1\) и \(b_1\ne0\), то конечной суммы бесконечной прогрессии не существует.`,
      conditions: String.raw`\(|q|\ge1\), \(b_1\ne0\).`,
      proof: [
        { t: "p", text: String.raw`При \(|q|\ge1\) члены \(b_n=b_1q^{n-1}\) не стремятся к нулю по модулю.` },
        { t: "p", text: "Необходимое условие сходимости (стремление членов к нулю) не выполняется, поэтому сумма расходится." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Частичные суммы \(1+\frac12+\frac14+\ldots\)`,
      options: {
        data: [
          { fn: "2" },
          { points: [[1, 1], [2, 1.5], [3, 1.75], [4, 1.875], [5, 1.9375], [6, 1.96875]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [0, 7],
        yDomain: [0, 2.2],
      },
    },
    {
      t: "p",
      text: "Бесконечно убывающие прогрессии применяются при обращении периодических дробей, в задачах на предельный рост и в геометрии. Главное условие — |q| < 1.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Если знаменатель по модулю меньше 1, члены прогрессии становятся всё меньше, а их сумма приближается к числу b₁/(1 − q).",
    blocks: [
      {
        t: "p",
        text: "Пример: 8 + 4 + 2 + 1 + ... каждый раз делим на 2; сумма равна 8/(1 − 1/2) = 16.",
      },
      {
        t: "p",
        text: "Если |q| ≥ 1, члены не уменьшаются к нулю, и конечной суммы нет.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите сумму бесконечной геометрической прогрессии с \(b_1=8\), \(q=\frac12\).`,
      steps: [
        {
          text: String.raw`\(|q|=\frac12<1\) — сумма существует.`,
          why: "Проверка условия.",
        },
        {
          text: String.raw`\(S=\frac{b_1}{1-q}=\frac8{1-\frac12}=16\).`,
          why: "Формула суммы.",
        },
      ],
      answer: "16",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите сумму бесконечной геометрической прогрессии с \(b_1=3\), \(q=-\frac13\).`,
      steps: [
        {
          text: String.raw`\(|q|=\frac13<1\) — сумма существует.`,
          why: "Проверка условия.",
        },
        {
          text: String.raw`\(S=\frac3{1+\frac13}=\frac94\).`,
          why: "Подставили в формулу.",
        },
      ],
      answer: String.raw`\(\frac94\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Запишите бесконечную периодическую дробь 0,454545… в виде обыкновенной.",
      steps: [
        {
          text: "0,454545… = 0,45 + 0,0045 + ...",
          why: "Представили как геометрическую прогрессию.",
        },
        {
          text: String.raw`\(b_1=0{,}45\), \(q=0{,}01\).`,
          why: "Каждый следующий блок сдвинут на два знака.",
        },
        {
          text: String.raw`\(S=\frac{0{,}45}{1-0{,}01}=\frac{45}{99}=\frac5{11}\).`,
          why: "Формула суммы.",
        },
      ],
      answer: String.raw`\(\frac5{11}\)`,
    },
  ],

  problems: [
    {
      id: "ginf-1",
      statement: String.raw`Найдите сумму бесконечной геометрической прогрессии с \(b_1=4\), \(q=\frac12\).`,
      hints: [
        String.raw`\(|q|<1\).`,
        String.raw`\(S=\frac{b_1}{1-q}\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac4{1-\frac12}=8.` },
      ],
    },
    {
      id: "ginf-2",
      statement: String.raw`Найдите сумму бесконечной геометрической прогрессии с \(b_1=9\), \(q=\frac13\).`,
      hints: [
        String.raw`\(|q|<1\).`,
        String.raw`\(\frac9{1-\frac13}\).`,
      ],
      answer: String.raw`\(\frac{27}{2}\)`,
      check: ["27/2", "13.5", "13,5"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac9{1-\frac13}=\frac{27}{2}.` },
      ],
    },
    {
      id: "ginf-3",
      statement: String.raw`Найдите сумму бесконечной геометрической прогрессии с \(b_1=6\), \(q=-\frac12\).`,
      hints: [
        String.raw`\(|q|<1\).`,
        String.raw`\(\frac6{1+\frac12}\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac6{1+\frac12}=4.` },
      ],
    },
    {
      id: "ginf-4",
      statement: String.raw`Найдите сумму бесконечной геометрической прогрессии с \(b_1=10\), \(q=0{,}9\).`,
      hints: [
        String.raw`\(|q|<1\).`,
        String.raw`\(\frac{10}{1-0{,}9}\).`,
      ],
      answer: "100",
      check: ["100"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{10}{1-0{,}9}=100.` },
      ],
    },
    {
      id: "ginf-5",
      statement: String.raw`Найдите сумму \(1+\frac12+\frac14+\frac18+\ldots\).`,
      hints: [
        String.raw`\(b_1=1\), \(q=\frac12\).`,
        String.raw`\(\frac1{1-\frac12}\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac1{1-\frac12}=2.` },
      ],
    },
    {
      id: "ginf-6",
      statement: String.raw`Найдите сумму \(2-1+\frac12-\frac14+\ldots\).`,
      hints: [
        String.raw`\(b_1=2\), \(q=-\frac12\).`,
        String.raw`\(\frac2{1+\frac12}\).`,
      ],
      answer: String.raw`\(\frac43\)`,
      check: ["4/3", "1.333", "1,333"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac2{1+\frac12}=\frac43.` },
      ],
    },
    {
      id: "ginf-7",
      statement: "Запишите бесконечную дробь 0,333… в виде обыкновенной.",
      hints: [
        String.raw`\(0{,}333\ldots=0{,}3+0{,}03+\ldots\).`,
        String.raw`\(b_1=0{,}3\), \(q=0{,}1\).`,
      ],
      answer: String.raw`\(\frac13\)`,
      check: ["1/3"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{0{,}3}{1-0{,}1}=\frac13.` },
      ],
    },
    {
      id: "ginf-8",
      statement: "Запишите бесконечную дробь 0,272727… в виде обыкновенной.",
      hints: [
        String.raw`\(b_1=0{,}27\), \(q=0{,}01\).`,
        String.raw`\(\frac{27}{99}\).`,
      ],
      answer: String.raw`\(\frac3{11}\)`,
      check: ["3/11", "27/99"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{0{,}27}{1-0{,}01}=\frac{27}{99}=\frac3{11}.` },
      ],
    },
  ],

  commonMistakes: [
    "Не проверяют условие |q| < 1.",
    String.raw`Путают \(q\) и \(1-q\) в знаменателе формулы суммы.`,
    String.raw`Берут \(b_1\) вместо \(b_n\) или наоборот.`,
    "Считают, что сумма существует при любом q.",
    "Ошибаются со знаком q: при q < 0 знаменатель 1 − q больше 1.",
    "Переводят периодическую дробь без учёта периода (q — степень 10, равная длине периода).",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Условие", String.raw`\(|q|<1\)`],
      ["Сумма", String.raw`\(S=\frac{b_1}{1-q}\)`],
      ["Первый член", String.raw`\(b_1=S(1-q)\)`],
      ["Знаменатель", String.raw`\(q=1-\frac{b_1}{S}\)`],
      ["n-й член", String.raw`\(b_n=b_1q^{n-1}\)`],
      ["Предел членов", String.raw`\(b_n\to0\) при \(|q|<1\)`],
      ["Расходимость", String.raw`\(|q|\ge1\) — конечной суммы нет`],
      ["Периодическая дробь", "Сумма геометрической прогрессии с q = 10⁻ᵏ"],
    ],
  },

  cards: [
    {
      id: "ginf-card-1",
      front: "При каком условии сумма бесконечной геометрической прогрессии существует?",
      back: "При |q| < 1.",
    },
    {
      id: "ginf-card-2",
      front: "Формула суммы бесконечной геометрической прогрессии?",
      back: "S = b₁ / (1 − q).",
    },
    {
      id: "ginf-card-3",
      front: "Чему равно 1 + 1/2 + 1/4 + …?",
      back: "2.",
    },
  ],

  related: ["math-num-progressions", "math-sequences-limit", "math-comp-fractions"],
};
