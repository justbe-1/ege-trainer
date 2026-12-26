/* ============================================================
   Тема «Корень n-й степени».
   Раздел: Степени и корни (математика).
   ============================================================ */

export default {
  id: "math-pow-roots",

  theory: [
    { t: "h", text: "Корень n-й степени" },
    {
      t: "definition",
      term: "Корень n-й степени",
      text: String.raw`Число \(b\) называют корнем \(n\)-й степени из числа \(a\), если \(b^n=a\).`,
    },
    {
      t: "definition",
      term: "Арифметический корень",
      text: String.raw`Арифметический корень \(n\)-й степени из неотрицательного числа \(a\) — это неотрицательное число \(b\), для которого \(b^n=a\). Обозначается \(\sqrt[n]{a}\).`,
    },
    {
      t: "p",
      text: "Для нечётного n корень n-й степени существует для любого действительного числа a и определён однозначно. Для чётного n корень существует только при a ≥ 0; неотрицательный корень называют арифметическим.",
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[n]{a}=b\Leftrightarrow (b\ge0,\ b^n=a)`,
      caption: "Арифметический корень",
      variables: String.raw`\(a\ge0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Для a ≥ 0 арифметический корень неотрицателен и определён однозначно.",
      example: String.raw`\(\sqrt{9}=3\), так как \(3\ge0\), \(3^2=9\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sqrt[n]{a})^n=a`,
      caption: "Обратное действие",
      variables: String.raw`\(a\ge0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Для нечётного n формула верна и для отрицательных a, если корень понимается как действительное число.",
      example: String.raw`\((\sqrt[3]{8})^3=2^3=8\).`,
    },
    { t: "h", text: "Свойства корней" },
    {
      t: "formula",
      latex: String.raw`\sqrt[n]{a^n}=|a|`,
      caption: "Корень чётной степени",
      variables: String.raw`\(n\) — чётное натуральное число, \(a\) — любое действительное число.`,
      conditions: "Для чётного n арифметический корень неотрицателен.",
      example: String.raw`\(\sqrt{(-3)^2}=\sqrt9=3=|-3|\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[n]{a^n}=a`,
      caption: "Корень нечётной степени",
      variables: String.raw`\(n\) — нечётное натуральное число, \(a\) — любое действительное число.`,
      conditions: "Для нечётного n знак корня совпадает со знаком a.",
      example: String.raw`\(\sqrt[3]{(-2)^3}=-2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[n]{ab}=\sqrt[n]{a}\,\sqrt[n]{b}`,
      caption: "Корень из произведения",
      variables: String.raw`\(a,b\ge0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Для нечётного n равенство верно и для отрицательных a и b (при допустимых значениях).",
      example: String.raw`\(\sqrt{4\cdot9}=\sqrt4\cdot\sqrt9=2\cdot3=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[n]{\frac ab}=\frac{\sqrt[n]{a}}{\sqrt[n]{b}}`,
      caption: "Корень из частного",
      variables: String.raw`\(a\ge0\), \(b>0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: String.raw`\(b\ne0\); для нечётного n — при допустимых a и b.`,
      example: String.raw`\(\sqrt{\frac{16}{25}}=\frac{\sqrt{16}}{\sqrt{25}}=\frac45\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sqrt[n]{a})^m=\sqrt[n]{a^m}`,
      caption: "Степень корня",
      variables: String.raw`\(a\ge0\), \(m,n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Сначала можно возвести корень в степень, а можно возвести подкоренное выражение.",
      example: String.raw`\((\sqrt[3]{2})^2=\sqrt[3]{2^2}=\sqrt[3]{4}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[n]{a^m}=a^{m/n}`,
      caption: "Связь корня и дробного показателя",
      variables: String.raw`\(a>0\), \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: String.raw`\(a>0\).`,
      example: String.raw`\(\sqrt[3]{8^2}=8^{2/3}=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{1/n}=\sqrt[n]{a}`,
      caption: "Корень как степень с единичным показателем",
      variables: String.raw`\(a>0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: String.raw`\(a>0\).`,
      example: String.raw`\(9^{1/2}=\sqrt9=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[m]{\sqrt[n]{a}}=\sqrt[mn]{a}`,
      caption: "Корень из корня",
      variables: String.raw`\(a\ge0\), \(m,n\in\mathbb{N}\), \(m,n\ge2\).`,
      conditions: "Показатели корней перемножаются.",
      example: String.raw`\(\sqrt{\sqrt{16}}=\sqrt[4]{16}=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt{a^2}=|a|`,
      caption: "Модуль в выражении √(a²)",
      variables: String.raw`\(a\) — любое действительное число.`,
      conditions: "Арифметический квадратный корень неотрицателен.",
      example: String.raw`\(\sqrt{(-5)^2}=5=|-5|\).`,
    },
    {
      t: "theorem",
      title: "Корень из произведения и частного",
      statement: String.raw`Для \(a,b\ge0\) и \(n\in\mathbb{N}\), \(n\ge2\): \(\sqrt[n]{ab}=\sqrt[n]{a}\,\sqrt[n]{b}\). При \(b>0\): \(\sqrt[n]{\frac ab}=\frac{\sqrt[n]{a}}{\sqrt[n]{b}}\).`,
      conditions: String.raw`\(a\ge0\), \(b\ge0\) (для частного \(b>0\)).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(x=\sqrt[n]{a}\), \(y=\sqrt[n]{b}\). Тогда \(x,y\ge0\), \(x^n=a\), \(y^n=b\).` },
        { t: "formula", latex: String.raw`(xy)^n=x^ny^n=ab.` },
        { t: "p", text: String.raw`Число \(xy\) неотрицательно, значит по определению арифметического корня \(\sqrt[n]{ab}=xy=\sqrt[n]{a}\,\sqrt[n]{b}\).` },
        { t: "p", text: String.raw`Для частного при \(b>0\): \((\frac xy)^n=\frac{x^n}{y^n}=\frac ab\), и \(\frac xy\ge0\).` },
      ],
    },
    {
      t: "theorem",
      title: "Корень из степени",
      statement: String.raw`При чётном \(n\): \(\sqrt[n]{a^n}=|a|\). При нечётном \(n\): \(\sqrt[n]{a^n}=a\).`,
      conditions: String.raw`\(a\) — действительное число.`,
      proof: [
        { t: "p", text: String.raw`Если \(n\) чётное, то \(a^n\ge0\), а \(|a|^n=a^n\) и \(|a|\ge0\). По определению арифметического корня \(\sqrt[n]{a^n}=|a|\).` },
        { t: "p", text: String.raw`Если \(n\) нечётное, то \(a^n\) имеет знак a, и единственный действительный корень \(n\)-й степени из \(a^n\) равен a.` },
      ],
    },
    {
      t: "theorem",
      title: "Корень из корня",
      statement: String.raw`Для \(a\ge0\), \(m,n\in\mathbb{N}\), \(m,n\ge2\): \(\sqrt[m]{\sqrt[n]{a}}=\sqrt[mn]{a}\).`,
      conditions: String.raw`\(a\ge0\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(x=\sqrt[n]{a}\), \(y=\sqrt[m]{x}\). Тогда \(y\ge0\), \(x\ge0\), \(x^n=a\), \(y^m=x\).` },
        { t: "formula", latex: String.raw`y^{mn}=(y^m)^n=x^n=a.` },
        { t: "p", text: String.raw`Так как \(y\ge0\), по определению \(\sqrt[mn]{a}=y=\sqrt[m]{\sqrt[n]{a}}\).` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Частая ошибка: считать \(\sqrt{a^2}=a\). На самом деле для действительного a верно \(\sqrt{a^2}=|a|\). Например, \(\sqrt{(-3)^2}=3\), а не \(-3\).`,
    },
    {
      t: "graph",
      title: String.raw`График \(y=\sqrt{x}\)`,
      options: {
        data: [{ fn: "sqrt(x)" }],
        xDomain: [0, 10],
        yDomain: [0, 4],
      },
    },
    {
      t: "p",
      text: "Корни и степени с дробным показателем помогают упрощать иррациональные выражения. При извлечении корня важно следить за чётностью показателя, знаком и областью допустимых значений.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Корень — это действие, обратное возведению в степень.",
    blocks: [
      {
        t: "p",
        text: "Если число возвести в квадрат и извлечь квадратный корень, получится модуль исходного числа: √(a²) = |a|.",
      },
      {
        t: "p",
        text: "Корень нечётной степени из отрицательного числа существует: например, ∛(−8) = −2. Корень чётной степени из отрицательного числа не существует.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\sqrt{144}+\sqrt[3]{-27}\).`,
      steps: [
        {
          text: "√144 = 12, так как 12² = 144 и 12 ≥ 0.",
          why: "Арифметический квадратный корень неотрицателен.",
        },
        {
          text: "∛(−27) = −3, так как (−3)³ = −27.",
          why: "Для нечётной степени корень из отрицательного числа существует.",
        },
        {
          text: "12 + (−3) = 9.",
          why: "Сложили значения корней.",
        },
      ],
      answer: "9",
    },
    {
      title: "Средний пример",
      statement: String.raw`Упростите \(\sqrt[3]{a^3b^6}\).`,
      steps: [
        {
          text: "Корень произведения равен произведению корней.",
          why: "Свойство корня из произведения.",
        },
        {
          text: String.raw`\(\sqrt[3]{a^3}=a\), \(\sqrt[3]{b^6}=b^2\).`,
          why: "Для нечётной степени корень из a³ равен a, а b⁶ — квадрат.",
        },
        {
          text: String.raw`Получаем \(ab^2\).`,
          why: "Перемножили результаты.",
        },
      ],
      answer: String.raw`\(ab^2\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Упростите \(\sqrt{(x-2)^2}+\sqrt{(x-4)^2}\) при \(2\le x\le4\).`,
      steps: [
        {
          text: String.raw`\(\sqrt{(x-2)^2}=|x-2|\), \(\sqrt{(x-4)^2}=|x-4|\).`,
          why: "Корень из квадрата равен модулю.",
        },
        {
          text: "При 2 ≤ x ≤ 4: x − 2 ≥ 0, x − 4 ≤ 0, поэтому |x − 2| = x − 2, |x − 4| = 4 − x.",
          why: "Раскрываем модули по знаку выражений на промежутке.",
        },
        {
          text: "(x − 2) + (4 − x) = 2.",
          why: "Сумма равна постоянному числу.",
        },
      ],
      answer: "2",
    },
  ],

  problems: [
    {
      id: "roots-1",
      statement: String.raw`Вычислите \(\sqrt{81}\).`,
      hints: [
        "Найдите неотрицательное число, квадрат которого равен 81.",
        "9² = 81.",
      ],
      answer: "9",
      check: ["9"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt{81}=9.` },
      ],
    },
    {
      id: "roots-2",
      statement: String.raw`Вычислите \(\sqrt[3]{-8}\).`,
      hints: [
        "Это нечётная степень, корень из отрицательного числа существует.",
        "(−2)³ = −8.",
      ],
      answer: "−2",
      check: ["-2", "−2"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt[3]{-8}=-2.` },
      ],
    },
    {
      id: "roots-3",
      statement: String.raw`Упростите \(\sqrt{x^2}\), если \(x<0\).`,
      hints: [
        "Корень из квадрата равен модулю.",
        "Если x < 0, то |x| = −x.",
      ],
      answer: String.raw`\(-x\)`,
      check: ["-x", "−x"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt{x^2}=|x|=-x\quad (x<0).` },
      ],
    },
    {
      id: "roots-4",
      statement: String.raw`Упростите \(\sqrt{16a^4}\).`,
      hints: [
        "Корень из квадрата равен модулю.",
        "16a⁴ = (4a²)².",
      ],
      answer: String.raw`\(4a^2\)`,
      check: ["4a^2", "4a2"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt{16a^4}=4a^2.` },
      ],
    },
    {
      id: "roots-5",
      statement: String.raw`Упростите \(\sqrt[3]{27a^3b^6}\).`,
      hints: [
        "Извлеките кубический корень из каждого множителя.",
        "Кубический корень из a³ равен a, из b⁶ — b².",
      ],
      answer: String.raw`\(3ab^2\)`,
      check: ["3ab^2", "3ab2"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt[3]{27a^3b^6}=3ab^2.` },
      ],
    },
    {
      id: "roots-6",
      statement: String.raw`Упростите \(\sqrt[4]{16a^4}\).`,
      hints: [
        "Степень корня чётная, поэтому появится модуль.",
        String.raw`\(\sqrt[4]{16a^4}=2|a|\).`,
      ],
      answer: String.raw`\(2|a|\)`,
      check: ["2|a|", "2*|a|"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt[4]{16a^4}=2|a|.` },
      ],
    },
    {
      id: "roots-7",
      statement: String.raw`Упростите \(\sqrt[3]{a}\cdot\sqrt[3]{a^2}\).`,
      hints: [
        "Объедините под один корень.",
        String.raw`\(\sqrt[3]{a\cdot a^2}=\sqrt[3]{a^3}\).`,
      ],
      answer: String.raw`\(a\)`,
      check: ["a"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt[3]{a}\cdot\sqrt[3]{a^2}=\sqrt[3]{a^3}=a.` },
      ],
    },
    {
      id: "roots-8",
      statement: String.raw`Упростите \(\sqrt{x^2-6x+9}\) при \(x<3\).`,
      hints: [
        "Сверните выражение под корнем в квадрат.",
        String.raw`\(x^2-6x+9=(x-3)^2\).`,
      ],
      answer: String.raw`\(3-x\)`,
      check: ["3-x", "-x+3"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt{x^2-6x+9}=\sqrt{(x-3)^2}=|x-3|=3-x\quad (x<3).` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Считают \(\sqrt{a^2}=a\) при любом a. Правильно: \(\sqrt{a^2}=|a|\).`,
    String.raw`Считают \(\sqrt[3]{a^3}=|a|\). Для нечётной степени это \(a\).`,
    "Извлекают корень чётной степени из отрицательного числа, хотя такого действительного корня нет.",
    String.raw`Пишут \(\sqrt{a+b}=\sqrt a+\sqrt b\). Это неверно; корень из суммы не равен сумме корней.`,
    "Путают уравнение x² = 16 с выражением √16: уравнение имеет корни ±4, а арифметический корень √16 = 4.",
    String.raw`Забывают про модуль при извлечении корня чётной степени из квадрата.`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Арифметический корень", String.raw`\(\sqrt[n]{a}=b\Leftrightarrow (b\ge0,\ b^n=a)\)`],
      ["Обратное действие", String.raw`\((\sqrt[n]{a})^n=a\)`],
      ["Корень чётной степени из aⁿ", String.raw`\(\sqrt[n]{a^n}=|a|\)`],
      ["Корень нечётной степени из aⁿ", String.raw`\(\sqrt[n]{a^n}=a\)`],
      ["Корень из произведения", String.raw`\(\sqrt[n]{ab}=\sqrt[n]{a}\sqrt[n]{b}\)`],
      ["Корень из частного", String.raw`\(\sqrt[n]{\frac ab}=\frac{\sqrt[n]{a}}{\sqrt[n]{b}}\)`],
      ["Связь с дробным показателем", String.raw`\(\sqrt[n]{a^m}=a^{m/n}\), \(a>0\)`],
      ["Корень из квадрата", String.raw`\(\sqrt{a^2}=|a|\)`],
    ],
  },

  cards: [
    {
      id: "roots-card-1",
      front: "Чему равно √(a²)?",
      back: "|a| — модулю числа a.",
    },
    {
      id: "roots-card-2",
      front: "Существует ли корень чётной степени из отрицательного числа?",
      back: "Нет, среди действительных чисел такого корня нет.",
    },
    {
      id: "roots-card-3",
      front: "Как связаны корень и дробная степень?",
      back: "√[n]{aᵐ} = a^(m/n) при a > 0.",
    },
  ],

  related: ["math-pow-properties", "math-pow-transform", "math-numbers-modulus"],
};
