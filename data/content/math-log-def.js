/* ============================================================
   Тема «Определение и свойства логарифмов».
   Раздел: Логарифмы (математика).
   ============================================================ */

export default {
  id: "math-log-def",

  theory: [
    { t: "h", text: "Определение логарифма" },
    {
      t: "definition",
      term: "Логарифм",
      text: String.raw`Логарифмом положительного числа \(b\) по основанию \(a\) называют показатель степени \(c\), в которую нужно возвести \(a\), чтобы получить \(b\): \(\log_a b=c\Leftrightarrow a^c=b\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b=c\Leftrightarrow a^c=b`,
      caption: "Определение логарифма",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(c\) — число.`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      example: String.raw`\(\log_2 8=3\), так как \(2^3=8\).`,
    },
    {
      t: "definition",
      term: "Основание логарифма",
      text: String.raw`Число \(a\) в записи \(\log_a b\). Основание должно быть положительным и не равным единице.`,
    },
    {
      t: "formula",
      latex: String.raw`a^{\log_a b}=b`,
      caption: "Основное логарифмическое тождество",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      conditions: "Логарифм и возведение в степень с одним основанием взаимно уничтожаются.",
      example: String.raw`\(2^{\log_2 5}=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`a>0,\qquad a\ne1,\qquad b>0`,
      caption: "Область допустимых значений логарифма",
      variables: String.raw`\(\log_a b\) — логарифм числа \(b\) по основанию \(a\).`,
      conditions: "При нарушении этих условий логарифм не определён.",
      example: String.raw`\(\log_2 8\) определён, а \(\log_{-2} 8\) и \(\log_1 8\) — нет.`,
    },
    {
      t: "theorem",
      title: "Основное логарифмическое тождество",
      statement: String.raw`Для \(a>0\), \(a\ne1\), \(b>0\) выполняется \(a^{\log_a b}=b\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      proof: [
        { t: "p", text: String.raw`Обозначим \(c=\log_a b\). По определению логарифма \(a^c=b\).` },
        { t: "p", text: String.raw`Подставив \(c\), получаем \(a^{\log_a b}=b\).` },
      ],
    },
    { t: "h", text: "Свойства логарифмов" },
    {
      t: "formula",
      latex: String.raw`\log_a 1=0`,
      caption: "Логарифм единицы",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Любое положительное число в нулевой степени равно 1.",
      example: String.raw`\(\log_5 1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a a=1`,
      caption: "Логарифм основания",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "a в первой степени равно a.",
      example: String.raw`\(\log_7 7=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a(xy)=\log_a x+\log_a y`,
      caption: "Логарифм произведения",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(y>0\).`,
      conditions: "Сумма логарифмов с одинаковым основанием равна логарифму произведения.",
      example: String.raw`\(\log_2 4+\log_2 8=\log_2 32=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\frac xy=\log_a x-\log_a y`,
      caption: "Логарифм частного",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(y>0\).`,
      conditions: "Разность логарифмов с одинаковым основанием равна логарифму частного.",
      example: String.raw`\(\log_3 27-\log_3 9=\log_3 3=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x^p=p\log_a x`,
      caption: "Логарифм степени",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(p\in\mathbb{R}\).`,
      conditions: "Показатель степени выносится перед логарифмом.",
      example: String.raw`\(\log_2 8^2=2\log_2 8=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\frac1x=-\log_a x`,
      caption: "Логарифм обратной величины",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\).`,
      conditions: "Частный случай логарифма степени.",
      example: String.raw`\(\log_2\frac18=-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\sqrt[n]{x}=\frac1n\log_a x`,
      caption: "Логарифм корня",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Корень записывается степенью с показателем 1/n.",
      example: String.raw`\(\log_2\sqrt8=\frac12\log_2 8=\frac32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x^{m/n}=\frac mn\log_a x`,
      caption: "Логарифм дробной степени",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Показатель m/n выносится перед логарифмом.",
      example: String.raw`\(\log_2 8^{2/3}=\frac23\log_2 8=2\).`,
    },
    {
      t: "theorem",
      title: "Логарифм произведения и частного",
      statement: String.raw`Для \(a>0\), \(a\ne1\), \(x>0\), \(y>0\): \(\log_a(xy)=\log_a x+\log_a y\) и \(\log_a\frac xy=\log_a x-\log_a y\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(y>0\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(u=\log_a x\), \(v=\log_a y\). Тогда \(x=a^u\), \(y=a^v\).` },
        { t: "formula", latex: String.raw`xy=a^{u+v}\ \Rightarrow\ \log_a(xy)=u+v=\log_a x+\log_a y.` },
        { t: "formula", latex: String.raw`\frac xy=a^{u-v}\ \Rightarrow\ \log_a\frac xy=u-v=\log_a x-\log_a y.` },
      ],
    },
    {
      t: "theorem",
      title: "Логарифм степени",
      statement: String.raw`Для \(a>0\), \(a\ne1\), \(x>0\) и любого \(p\): \(\log_a x^p=p\log_a x\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(p\in\mathbb{R}\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(u=\log_a x\), тогда \(x=a^u\).` },
        { t: "formula", latex: String.raw`x^p=a^{up}\ \Rightarrow\ \log_a x^p=up=p\log_a x.` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Сумма логарифмов с разными основаниями не сворачивается в один логарифм: \(\log_2 x+\log_3 y\) нельзя заменить на \(\log_6 xy\). И свойство \(\log_a x^2=2\log_a x\) требует \(x>0\).`,
    },
    {
      t: "graph",
      title: String.raw`График \(y=\log_2 x\)`,
      options: {
        data: [{ fn: "log(x)/log(2)" }],
        xDomain: [0.1, 10],
        yDomain: [-2, 4],
      },
    },
    {
      t: "p",
      text: "Логарифмы превращают умножение в сложение, а возведение в степень — в умножение. Они применяются при решении показательных и логарифмических уравнений, в задачах на проценты и в естественных науках.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Логарифм — это вопрос: «В какую степень нужно возвести основание, чтобы получить число?»",
    blocks: [
      {
        t: "p",
        text: "Например, log₂ 8 = 3, потому что 2³ = 8. Ответ логарифма — это показатель степени.",
      },
      {
        t: "p",
        text: "Основное свойство: если умножить два числа, логарифмы складываются. Если разделить — вычитаются. Степень выносится вперёд.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\log_2 8\).`,
      steps: [
        {
          text: "Ищем показатель степени, в которую нужно возвести 2, чтобы получить 8.",
          why: "Это определение логарифма.",
        },
        {
          text: String.raw`\(2^3=8\), значит \(\log_2 8=3\).`,
          why: "Нашли подходящую степень.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\log_3 81-\log_3 3\).`,
      steps: [
        {
          text: String.raw`\(\log_3 81=4\), так как \(3^4=81\).`,
          why: "Определение логарифма.",
        },
        {
          text: String.raw`\(\log_3 3=1\).`,
          why: "Логарифм основания равен 1.",
        },
        {
          text: "4 − 1 = 3.",
          why: "Вычли значения.",
        },
      ],
      answer: "3",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\log_2 20-\log_2 5+\log_3 9\).`,
      steps: [
        {
          text: String.raw`Логарифм частного: \(\log_2 20-\log_2 5=\log_2\frac{20}{5}=\log_2 4=2\).`,
          why: "Разность логарифмов с одним основанием.",
        },
        {
          text: String.raw`\(\log_3 9=2\).`,
          why: "3² = 9.",
        },
        {
          text: "2 + 2 = 4.",
          why: "Сложили результаты.",
        },
      ],
      answer: "4",
    },
  ],

  problems: [
    {
      id: "log-1",
      statement: String.raw`Вычислите \(\log_2 16\).`,
      hints: [
        "В какую степень возвести 2, чтобы получить 16?",
        String.raw`\(2^4=16\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 16=4.` },
      ],
    },
    {
      id: "log-2",
      statement: String.raw`Вычислите \(\log_3 \frac19\).`,
      hints: [
        String.raw`\(\frac19=3^{-2}\).`,
        "Логарифм степени выносит показатель вперёд.",
      ],
      answer: "−2",
      check: ["-2", "−2"],
      solution: [
        { t: "formula", latex: String.raw`\log_3\frac19=\log_3 3^{-2}=-2.` },
      ],
    },
    {
      id: "log-3",
      statement: String.raw`Вычислите \(\log_5 125\).`,
      hints: [
        "125 = 5³.",
        "Показатель степени равен 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\log_5 125=3.` },
      ],
    },
    {
      id: "log-4",
      statement: String.raw`Вычислите \(\log_7 7\).`,
      hints: [
        "Логарифм основания равен 1.",
        String.raw`\(7^1=7\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\log_7 7=1.` },
      ],
    },
    {
      id: "log-5",
      statement: String.raw`Вычислите \(\log_2 12-\log_2 3\).`,
      hints: [
        "Разность логарифмов равна логарифму частного.",
        String.raw`\(\log_2\frac{12}{3}=\log_2 4\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 12-\log_2 3=\log_2 4=2.` },
      ],
    },
    {
      id: "log-6",
      statement: String.raw`Вычислите \(3^{\log_3 7}\).`,
      hints: [
        "Это основное логарифмическое тождество.",
        "Ответ — число под логарифмом.",
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "formula", latex: String.raw`3^{\log_3 7}=7.` },
      ],
    },
    {
      id: "log-7",
      statement: String.raw`Вычислите \(\log_5 50-\log_5 2\).`,
      hints: [
        "Логарифм частного: 50/2 = 25.",
        String.raw`\(\log_5 25=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\log_5 50-\log_5 2=\log_5 25=2.` },
      ],
    },
    {
      id: "log-8",
      statement: String.raw`Вычислите \(\log_2 40-\log_2 5+\log_4 16\).`,
      hints: [
        "Первый логарифм: log₂(40/5) = log₂ 8.",
        String.raw`\(\log_4 16=2\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 40-\log_2 5=\log_2 8=3,\qquad \log_4 16=2,\qquad 3+2=5.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Пишут \(\log_a(x+y)=\log_a x+\log_a y\). Верно свойство для произведения: \(\log_a(xy)=\log_a x+\log_a y\).`,
    String.raw`Меняют местами \(\log_a 1=0\) и \(\log_a a=1\). Логарифм единицы равен 0, логарифм основания равен 1.`,
    String.raw`Забывают ОДЗ: основание \(a>0\), \(a\ne1\), аргумент \(b>0\).`,
    String.raw`Применяют \(\log_a x^2=2\log_a x\) при x<0, хотя логарифм отрицательного числа не определён.`,
    String.raw`Считают, что основание логарифма может быть отрицательным или равным 1.`,
    String.raw`Путают \(\log_a b\) и \(\log_b a\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Определение", String.raw`\(\log_a b=c\Leftrightarrow a^c=b\)`],
      ["ОДЗ", String.raw`\(a>0,\ a\ne1,\ b>0\)`],
      ["Основное тождество", String.raw`\(a^{\log_a b}=b\)`],
      ["Логарифм единицы", String.raw`\(\log_a 1=0\)`],
      ["Логарифм основания", String.raw`\(\log_a a=1\)`],
      ["Произведение", String.raw`\(\log_a(xy)=\log_a x+\log_a y\)`],
      ["Частное", String.raw`\(\log_a\frac xy=\log_a x-\log_a y\)`],
      ["Степень", String.raw`\(\log_a x^p=p\log_a x\)`],
      ["Корень", String.raw`\(\log_a\sqrt[n]{x}=\frac1n\log_a x\)`],
    ],
  },

  cards: [
    {
      id: "log-card-1",
      front: "Что такое логарифм?",
      back: "Показатель степени, в которую нужно возвести основание, чтобы получить число.",
    },
    {
      id: "log-card-2",
      front: "Основное логарифмическое тождество?",
      back: "a^(log_a b) = b.",
    },
    {
      id: "log-card-3",
      front: "Каковы ограничения для логарифма log_a b?",
      back: "a > 0, a ≠ 1, b > 0.",
    },
  ],

  related: ["math-pow-properties", "math-log-transform", "math-log-decimal-natural"],
};
