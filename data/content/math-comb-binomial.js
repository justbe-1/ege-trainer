/* ============================================================
   Тема «Бином Ньютона».
   Раздел: Комбинаторика (математика).
   ============================================================ */

export default {
  id: "math-comb-binomial",

  theory: [
    { t: "h", text: "Формула бинома Ньютона" },
    {
      t: "formula",
      latex: String.raw`(a+b)^n=\sum_{k=0}^{n}C_n^k a^{n-k}b^k`,
      caption: "Бином Ньютона",
      variables: String.raw`\(n\in\mathbb{N}\), \(C_n^k\) — биномиальные коэффициенты.`,
      conditions: "Для любых a, b и натурального n.",
      example: String.raw`\((1+x)^3=1+3x+3x^2+x^3\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a-b)^n=\sum_{k=0}^{n}(-1)^kC_n^k a^{n-k}b^k`,
      caption: "Бином для разности",
      variables: String.raw`\(n\in\mathbb{N}\).`,
      conditions: "Замена b на −b в формуле бинома.",
      example: String.raw`\((x-1)^3=x^3-3x^2+3x-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`T_{k+1}=C_n^k a^{n-k}b^k`,
      caption: "Общий член разложения",
      variables: String.raw`\(k=0,1,\ldots,n\).`,
      conditions: "Нумерация членов начинается с единицы.",
      example: String.raw`В \((2+x)^5\) член с \(x^3\): \(C_5^3\cdot2^2\cdot x^3\).`,
    },
    {
      t: "formula",
      latex: String.raw`C_n^k=\frac{n!}{k!(n-k)!}`,
      caption: "Биномиальный коэффициент",
      variables: String.raw`\(0\le k\le n\).`,
      conditions: "Число сочетаний.",
      example: String.raw`\(C_5^2=10\).`,
    },
    {
      t: "theorem",
      title: "Формула бинома Ньютона",
      statement: String.raw`\((a+b)^n=\sum_{k=0}^{n}C_n^k a^{n-k}b^k\).`,
      conditions: String.raw`\(n\in\mathbb{N}\).`,
      proof: [
        { t: "p", text: "При раскрытии произведения n множителей (a + b) выбирают k множителей, из которых берётся b." },
        { t: "p", text: String.raw`Число способов такого выбора равно \(C_n^k\), что и даёт коэффициент.` },
      ],
    },
    { t: "h", text: "Треугольник Паскаля" },
    {
      t: "formula",
      latex: String.raw`C_n^k=C_{n-1}^{k-1}+C_{n-1}^k`,
      caption: "Рекуррентное свойство",
      variables: String.raw`\(1\le k\le n-1\).`,
      conditions: "Каждый коэффициент равен сумме двух над ним.",
      example: String.raw`\(C_4^2=C_3^1+C_3^2=3+3=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`C_n^0=C_n^n=1`,
      caption: "Крайние коэффициенты",
      variables: String.raw`\(n\) — степень.`,
      conditions: "Первый и последний коэффициенты равны 1.",
      example: String.raw`\((1+x)^4=1+4x+6x^2+4x^3+x^4\).`,
    },
    {
      t: "formula",
      latex: String.raw`C_n^k=C_n^{n-k}`,
      caption: "Симметрия коэффициентов",
      variables: String.raw`\(k\) — номер коэффициента.`,
      conditions: "Коэффициенты симметричны.",
      example: String.raw`\(C_5^1=C_5^4=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`(1+x)^n=\sum_{k=0}^{n}C_n^k x^k`,
      caption: "Разложение (1 + x)ⁿ",
      variables: String.raw`\(C_n^k\) — коэффициенты.`,
      conditions: "Удобная форма для поиска коэффициента.",
      example: String.raw`\((1+x)^3=1+3x+3x^2+x^3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_{k=0}^{n}C_n^k=2^n`,
      caption: "Сумма коэффициентов",
      variables: String.raw`\(n\) — степень.`,
      conditions: "Подстановка a = b = 1.",
      example: String.raw`Для \((1+x)^3\): \(1+3+3+1=8=2^3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_{k=0}^{n}(-1)^kC_n^k=0`,
      caption: "Знакочередующаяся сумма",
      variables: String.raw`\(n\ge1\).`,
      conditions: "Подстановка a = 1, b = −1.",
      example: String.raw`Для \((1-1)^3\): \(1-3+3-1=0\).`,
    },
    {
      t: "theorem",
      title: "Треугольник Паскаля",
      statement: "Каждый коэффициент строки n равен сумме двух соседних коэффициентов строки n − 1.",
      conditions: "k — внутренний индекс.",
      proof: [
        { t: "p", text: "По комбинаторному смыслу: выбираем k элементов из n. Фиксированный элемент либо выбран, либо нет." },
        { t: "p", text: "Это даёт C_{n−1}^{k−1} + C_{n−1}^k." },
      ],
    },
    {
      t: "theorem",
      title: "Сумма биномиальных коэффициентов",
      statement: String.raw`\(\sum_{k=0}^{n}C_n^k=2^n\).`,
      conditions: "n — натуральное.",
      proof: [
        { t: "p", text: "Подставляют a = 1, b = 1 в формулу бинома." },
        { t: "p", text: String.raw`Сумма коэффициентов равна \((1+1)^n=2^n\).` },
      ],
    },
    {
      t: "svg",
      title: "Треугольник Паскаля",
      caption: "Каждое число равно сумме двух чисел над ним.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Треугольник Паскаля">
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="280" y="45">1</text>
    <text x="245" y="80">1</text><text x="315" y="80">1</text>
    <text x="210" y="115">1</text><text x="280" y="115">2</text><text x="350" y="115">1</text>
    <text x="175" y="150">1</text><text x="245" y="150">3</text><text x="315" y="150">3</text><text x="385" y="150">1</text>
    <text x="140" y="185">1</text><text x="210" y="185">4</text><text x="280" y="185">6</text><text x="350" y="185">4</text><text x="420" y="185">1</text>
    <text x="105" y="220">1</text><text x="175" y="220">5</text><text x="245" y="220">10</text><text x="315" y="220">10</text><text x="385" y="220">5</text><text x="455" y="220">1</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Бином Ньютона применяется для возведения в степень, поиска конкретного коэффициента и в теории вероятностей. Важно правильно определять степень и номер члена.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Коэффициенты разложения (a + b)ⁿ — это числа из треугольника Паскаля.",
    blocks: [
      {
        t: "p",
        text: "Например, (1+x)³ = 1 + 3x + 3x² + x³; коэффициенты 1, 3, 3, 1.",
      },
      {
        t: "p",
        text: "Коэффициент при xᵏ в (1+x)ⁿ равен Cₙᵏ.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Раскройте \((1+x)^3\) по формуле бинома.`,
      steps: [
        {
          text: String.raw`Коэффициенты: \(C_3^0=1\), \(C_3^1=3\), \(C_3^2=3\), \(C_3^3=1\).`,
          why: "Треугольник Паскаля.",
        },
        {
          text: String.raw`\((1+x)^3=1+3x+3x^2+x^3\).`,
          why: "Запись разложения.",
        },
      ],
      answer: String.raw`\(1+3x+3x^2+x^3\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите коэффициент при \(x^2\) в разложении \((1+x)^5\).`,
      steps: [
        {
          text: String.raw`Коэффициент равен \(C_5^2\).`,
          why: "Формула коэффициента.",
        },
        {
          text: String.raw`\(C_5^2=10\).`,
          why: "Вычисление.",
        },
      ],
      answer: "10",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите коэффициент при \(x^3\) в разложении \((2+x)^5\).`,
      steps: [
        {
          text: String.raw`Общий член: \(C_5^3\cdot2^{5-3}\cdot x^3\).`,
          why: "Формула общего члена.",
        },
        {
          text: String.raw`\(C_5^3\cdot2^2=10\cdot4=40\).`,
          why: "Вычисление.",
        },
      ],
      answer: "40",
    },
  ],

  problems: [
    {
      id: "combb-1",
      statement: String.raw`Найдите коэффициент при \(x^2\) в разложении \((1+x)^3\).`,
      hints: [
        String.raw`\(C_3^2\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`C_3^2=3.` },
      ],
    },
    {
      id: "combb-2",
      statement: String.raw`Найдите коэффициент при \(x^2\) в разложении \((1+x)^4\).`,
      hints: [
        String.raw`\(C_4^2\).`,
        "Ответ 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`C_4^2=6.` },
      ],
    },
    {
      id: "combb-3",
      statement: String.raw`Найдите коэффициент при \(x^3\) в разложении \((1+x)^5\).`,
      hints: [
        String.raw`\(C_5^3\).`,
        "Ответ 10.",
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`C_5^3=10.` },
      ],
    },
    {
      id: "combb-4",
      statement: String.raw`Найдите коэффициент при \(x^2\) в разложении \((1+x)^5\).`,
      hints: [
        String.raw`\(C_5^2=C_5^3\).`,
        "Ответ 10.",
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`C_5^2=10.` },
      ],
    },
    {
      id: "combb-5",
      statement: String.raw`Найдите коэффициент при \(x^4\) в разложении \((1+x)^4\).`,
      hints: [
        String.raw`\(C_4^4=1\).`,
        "Ответ 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`C_4^4=1.` },
      ],
    },
    {
      id: "combb-6",
      statement: String.raw`Найдите коэффициент при \(x^3\) в разложении \((2+x)^5\).`,
      hints: [
        String.raw`\(C_5^3\cdot2^2\).`,
        String.raw`\(10\cdot4=40\).`,
      ],
      answer: "40",
      check: ["40"],
      solution: [
        { t: "formula", latex: String.raw`C_5^3\cdot2^2=40.` },
      ],
    },
    {
      id: "combb-7",
      statement: String.raw`Найдите сумму всех биномиальных коэффициентов разложения \((1+x)^5\).`,
      hints: [
        String.raw`Сумма равна \(2^5\).`,
        "Ответ 32.",
      ],
      answer: "32",
      check: ["32"],
      solution: [
        { t: "formula", latex: String.raw`\sum C_5^k=2^5=32.` },
      ],
    },
    {
      id: "combb-8",
      statement: String.raw`Найдите коэффициент при \(x^2\) в разложении \((1+x)^6\).`,
      hints: [
        String.raw`\(C_6^2\).`,
        String.raw`\(\frac{6\cdot5}{2}=15\).`,
      ],
      answer: "15",
      check: ["15"],
      solution: [
        { t: "formula", latex: String.raw`C_6^2=15.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают степени a и b в общем члене разложения.",
    "Неверно считают биномиальные коэффициенты.",
    "Забывают, что первый и последний коэффициенты равны 1.",
    "Путают коэффициент при x^k с номером члена.",
    String.raw`Ошибаются в сумме коэффициентов, забывая про \(2^n\).`,
    "Не учитывают множитель при a, если a не равно 1.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Бином", String.raw`\((a+b)^n=\sum C_n^k a^{n-k}b^k\)`],
      ["Общий член", String.raw`\(T_{k+1}=C_n^k a^{n-k}b^k\)`],
      ["Коэффициент", String.raw`\(C_n^k=\frac{n!}{k!(n-k)!}\)`],
      ["Паскаль", String.raw`\(C_n^k=C_{n-1}^{k-1}+C_{n-1}^k\)`],
      ["Крайние", String.raw`\(C_n^0=C_n^n=1\)`],
      ["Симметрия", String.raw`\(C_n^k=C_n^{n-k}\)`],
      ["Сумма", String.raw`\(\sum C_n^k=2^n\)`],
      ["Знакочередующая", String.raw`\(\sum (-1)^kC_n^k=0\)`],
    ],
  },

  cards: [
    {
      id: "combb-card-1",
      front: String.raw`Коэффициент при \(x^k\) в \((1+x)^n\)?`,
      back: String.raw`\(C_n^k\)`,
    },
    {
      id: "combb-card-2",
      front: String.raw`\((1+x)^3\) = ?`,
      back: String.raw`\(1+3x+3x^2+x^3\)`,
    },
    {
      id: "combb-card-3",
      front: "Чему равна сумма всех коэффициентов (1 + x)ⁿ?",
      back: "2ⁿ.",
    },
  ],

  related: ["math-comb-arrangements", "math-comp-short-mult", "math-prob-classical"],
};
