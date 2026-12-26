/* ============================================================
   Тема «Предел последовательности».
   Раздел: Последовательности и прогрессии (математика).
   ============================================================ */

export default {
  id: "math-sequences-limit",

  theory: [
    { t: "h", text: "Предел последовательности" },
    {
      t: "definition",
      term: "Предел последовательности",
      text: String.raw`Число \(a\) называют пределом последовательности \(a_n\), если для любого \(\varepsilon>0\) найдётся номер \(N\), начиная с которого все члены отличаются от \(a\) меньше чем на \(\varepsilon\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}a_n=a\Leftrightarrow\forall\varepsilon>0\ \exists N\ \forall n>N:\ |a_n-a|<\varepsilon`,
      caption: "Определение предела",
      variables: String.raw`\(a_n\) — последовательность, \(a\) — число.`,
      conditions: "Номер N зависит от ε.",
      example: String.raw`\(\lim_{n\to\infty}\frac1n=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}c=c`,
      caption: "Предел постоянной",
      variables: String.raw`\(c\) — число.`,
      conditions: "Постоянная последовательность имеет предел, равный этой постоянной.",
      example: String.raw`\(5,5,5,\ldots\to5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}\frac1n=0`,
      caption: "Предел 1/n",
      variables: String.raw`\(n\in\mathbb{N}\).`,
      conditions: "Основной предел для вычисления рациональных выражений.",
      example: String.raw`\(1,\frac12,\frac13,\ldots\to0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}(a_n\pm b_n)=\lim a_n\pm\lim b_n`,
      caption: "Предел суммы и разности",
      variables: String.raw`\(a_n,b_n\) — сходящиеся последовательности.`,
      conditions: "Оба предела существуют и конечны.",
      example: String.raw`\(\lim(\frac1n+\frac2n)=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}(a_nb_n)=\lim a_n\cdot\lim b_n`,
      caption: "Предел произведения",
      variables: String.raw`\(a_n,b_n\) — сходящиеся последовательности.`,
      conditions: "Оба предела существуют и конечны.",
      example: String.raw`\(\lim\frac1n\cdot\frac{n}{n+1}=0\cdot1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}\frac{a_n}{b_n}=\frac{\lim a_n}{\lim b_n},\quad \lim b_n\ne0`,
      caption: "Предел частного",
      variables: String.raw`\(a_n,b_n\) — сходящиеся последовательности.`,
      conditions: String.raw`\(\lim b_n\ne0\).`,
      example: String.raw`\(\lim\frac{n+1}{n}=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}ca_n=c\lim a_n`,
      caption: "Постоянный множитель",
      variables: String.raw`\(c\) — число.`,
      conditions: "Предел aₙ существует.",
      example: String.raw`\(\lim\frac3n=3\cdot0=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}q^n=0,\quad |q|<1`,
      caption: "Предел степенной последовательности",
      variables: String.raw`\(q\) — число.`,
      conditions: String.raw`\(|q|<1\).`,
      example: String.raw`\(\left(\frac12\right)^n\to0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}\frac{a_kn^k+\ldots}{b_kn^k+\ldots}=\frac{a_k}{b_k},\quad a_k\ne0,\ b_k\ne0`,
      caption: "Предел рационального выражения",
      variables: String.raw`\(k\) — старшая степень.`,
      conditions: "Старшие степени числителя и знаменателя одинаковы.",
      example: String.raw`\(\lim\frac{3n^2+2n}{n^2+5}=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{n\to\infty}q^n=\infty,\quad q>1`,
      caption: "Неограниченный рост",
      variables: String.raw`\(q>1\).`,
      conditions: "Последовательность неограниченно возрастает; конечного предела нет.",
      example: String.raw`\(2^n\to\infty\).`,
    },
    {
      t: "definition",
      term: "Бесконечно малая последовательность",
      text: String.raw`Последовательность, предел которой равен нулю: \(\lim_{n\to\infty}a_n=0\).`,
    },
    {
      t: "definition",
      term: "Бесконечно большая последовательность",
      text: String.raw`Последовательность, для которой \(|a_n|\to\infty\).`,
    },
    {
      t: "formula",
      latex: String.raw`a_n\to0\Leftrightarrow\frac1{|a_n|}\to\infty`,
      caption: "Связь малых и больших",
      variables: String.raw`\(a_n\ne0\).`,
      conditions: "Если члены не равны нулю.",
      example: String.raw`\(\frac1n\to0\), а \(n\to\infty\).`,
    },
    {
      t: "theorem",
      title: "Единственность предела",
      statement: "Сходящаяся последовательность имеет только один предел.",
      conditions: "Предел существует.",
      proof: [
        { t: "p", text: "Предположим, что a и b — два разных предела." },
        { t: "p", text: "Для достаточно больших n одновременно |aₙ − a| < ε и |aₙ − b| < ε, поэтому |a − b| < 2ε для любого ε, откуда a = b." },
      ],
    },
    {
      t: "theorem",
      title: "Арифметические свойства пределов",
      statement: "Предел суммы, разности, произведения и частного сходящихся последовательностей равен соответственно сумме, разности, произведению и частному их пределов при условии, что предел знаменателя не равен нулю.",
      conditions: "Все пределы конечны; для частного предел знаменателя не равен нулю.",
      proof: [
        { t: "p", text: "Для суммы: |(aₙ + bₙ) − (A + B)| ≤ |aₙ − A| + |bₙ − B|, и обе разности можно сделать сколь угодно малыми." },
        { t: "p", text: "Для произведения используют ограниченность сходящейся последовательности и оценку |aₙbₙ − AB| ≤ |aₙ − A||bₙ| + |A||bₙ − B|." },
        { t: "p", text: "Для частного дополнительно учитывают, что знаменатель отделён от нуля при больших n." },
      ],
    },
    {
      t: "theorem",
      title: "Предел 1/n",
      statement: String.raw`\(\lim_{n\to\infty}\frac1n=0\).`,
      conditions: String.raw`\(n\in\mathbb{N}\).`,
      proof: [
        { t: "p", text: String.raw`Для любого \(\varepsilon>0\) выберем \(N>\frac1\varepsilon\).` },
        { t: "p", text: String.raw`Тогда при \(n>N\): \(\frac1n<\frac1N<\varepsilon\), значит \(|a_n-0|<\varepsilon\).` },
      ],
    },
    {
      t: "theorem",
      title: "Предел qⁿ при |q| < 1",
      statement: String.raw`При \(|q|<1\): \(\lim_{n\to\infty}q^n=0\).`,
      conditions: String.raw`\(|q|<1\).`,
      proof: [
        { t: "p", text: String.raw`Если \(0<q<1\), то \(q^n\) убывает и ограничена снизу нулём, её предел равен 0.` },
        { t: "p", text: String.raw`Если \(-1<q<0\), то \(|q^n|=|q|^n\to0\), значит и \(q^n\to0\).` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Последовательность \(a_n=1+\frac1n\)`,
      options: {
        data: [
          { fn: "1" },
          { points: [[1, 2], [2, 1.5], [3, 1.3333], [4, 1.25], [5, 1.2], [6, 1.1667], [7, 1.1429], [8, 1.125]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [0, 9],
        yDomain: [0, 2.2],
      },
    },
    {
      t: "p",
      text: "Пределы последовательностей используются в математическом анализе, при исследовании рядов и в задачах на бесконечно убывающие прогрессии. Для рациональных выражений от n делят числитель и знаменатель на старшую степень n.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Предел последовательности — это число, к которому её члены стремятся при росте номера.",
    blocks: [
      {
        t: "p",
        text: "Последовательность 1, 1/2, 1/3, 1/4, ... стремится к нулю: чем больше номер, тем меньше число.",
      },
      {
        t: "p",
        text: "Если в выражении от n степени одинаковы, предел равен отношению старших коэффициентов. Например, (3n² + 2n)/(n² + 5) → 3.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac1n\).`,
      steps: [
        {
          text: "При увеличении n знаменатель растёт, дробь уменьшается.",
          why: "Числитель постоянен.",
        },
        {
          text: String.raw`\(\lim\frac1n=0\).`,
          why: "Основной предел.",
        },
      ],
      answer: "0",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{2n+1}{n+3}\).`,
      steps: [
        {
          text: "Разделим числитель и знаменатель на n.",
          why: "Старшая степень n.",
        },
        {
          text: String.raw`\(\frac{2+\frac1n}{1+\frac3n}\).`,
          why: "Получили выражения, стремящиеся к нулю.",
        },
        {
          text: String.raw`\(\frac{2+0}{1+0}=2\).`,
          why: "Предел.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{3n^2+2n}{n^2+5}\).`,
      steps: [
        {
          text: "Старшие степени одинаковы (n²).",
          why: "Можно взять отношение коэффициентов.",
        },
        {
          text: String.raw`\(\frac{3}{1}=3\).`,
          why: "Предел рационального выражения.",
        },
      ],
      answer: "3",
    },
  ],

  problems: [
    {
      id: "seqlim-1",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac1n\).`,
      hints: [
        "Дробь уменьшается при росте n.",
        "Основной предел равен 0.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`\lim_{n\to\infty}\frac1n=0.` },
      ],
    },
    {
      id: "seqlim-2",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{n+1}{n}\).`,
      hints: [
        "Разделите на n.",
        String.raw`\(1+\frac1n\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{n+1}{n}=\lim\left(1+\frac1n\right)=1.` },
      ],
    },
    {
      id: "seqlim-3",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{2n+3}{n+1}\).`,
      hints: [
        "Разделите числитель и знаменатель на n.",
        String.raw`\(\frac{2+\frac3n}{1+\frac1n}\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\frac{2+0}{1+0}=2.` },
      ],
    },
    {
      id: "seqlim-4",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{3n^2+n}{n^2+2}\).`,
      hints: [
        "Старшие степени одинаковы.",
        "Отношение коэффициентов при n².",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{3n^2+n}{n^2+2}=\frac31=3.` },
      ],
    },
    {
      id: "seqlim-5",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\left(\frac13\right)^n\).`,
      hints: [
        String.raw`\(\left|\frac13\right|<1\).`,
        "Степени стремятся к 0.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`\lim\left(\frac13\right)^n=0.` },
      ],
    },
    {
      id: "seqlim-6",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{n^2-1}{2n^2+n}\).`,
      hints: [
        "Старшие степени одинаковы.",
        "Отношение коэффициентов при n².",
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{n^2-1}{2n^2+n}=\frac12.` },
      ],
    },
    {
      id: "seqlim-7",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{5}{n^2}\).`,
      hints: [
        "Числитель постоянен.",
        String.raw`\(n^2\to\infty\).`,
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac5{n^2}=0.` },
      ],
    },
    {
      id: "seqlim-8",
      statement: String.raw`Вычислите \(\lim_{n\to\infty}\frac{2n^2-3n+1}{4n^2+2}\).`,
      hints: [
        "Старшие степени одинаковы.",
        "Отношение коэффициентов при n².",
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{2n^2-3n+1}{4n^2+2}=\frac24=\frac12.` },
      ],
    },
  ],

  commonMistakes: [
    "Подставляют n = ∞ как обычное число и получают неопределённости.",
    "Делит на неверную степень n при вычислении предела рационального выражения.",
    "Считают, что qⁿ → 0 при любом q; это верно только при |q| < 1.",
    "Применяют правило предела частного, когда предел знаменателя равен нулю.",
    "Путают бесконечно малую и бесконечно большую последовательности.",
    "Забывают модуль в определении предела: |aₙ − a| < ε.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Определение", String.raw`\(\forall\varepsilon>0\ \exists N:\ |a_n-a|<\varepsilon\)`],
      ["Постоянная", String.raw`\(\lim c=c\)`],
      ["1/n", String.raw`\(\lim\frac1n=0\)`],
      ["Сумма", String.raw`\(\lim(a_n\pm b_n)=\lim a_n\pm\lim b_n\)`],
      ["Произведение", String.raw`\(\lim(a_nb_n)=\lim a_n\cdot\lim b_n\)`],
      ["Частное", String.raw`\(\lim\frac{a_n}{b_n}=\frac{\lim a_n}{\lim b_n}\)`],
      ["Степень", String.raw`\(\lim q^n=0\) при \(|q|<1\)`],
      ["Рациональное выражение", "Отношение старших коэффициентов"],
    ],
  },

  cards: [
    {
      id: "seqlim-card-1",
      front: "Чему равен предел 1/n?",
      back: "0.",
    },
    {
      id: "seqlim-card-2",
      front: "При каком условии qⁿ → 0?",
      back: "При |q| < 1.",
    },
    {
      id: "seqlim-card-3",
      front: "Как вычислить предел (3n² + 2n)/(n² + 5)?",
      back: "Отношение старших коэффициентов: 3/1 = 3.",
    },
  ],

  related: ["math-num-progressions", "math-progressions-infinite-geometric", "math-limits-function"],
};
