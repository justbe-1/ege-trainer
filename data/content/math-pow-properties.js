/* ============================================================
   Тема «Свойства степеней».
   Раздел: Степени и корни (математика).
   ============================================================ */

export default {
  id: "math-pow-properties",

  theory: [
    { t: "h", text: "Степень с натуральным показателем" },
    {
      t: "definition",
      term: "Степень",
      text: String.raw`Степень \(a^n\) с натуральным показателем \(n\) — это произведение \(n\) множителей, каждый из которых равен \(a\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^n=\underbrace{a\cdot a\cdot\ldots\cdot a}_{n}`,
      caption: "Определение степени",
      variables: String.raw`\(a\) — основание, \(n\) — показатель степени, \(n\in\mathbb{N}\).`,
      conditions: "Для натурального показателя n.",
      example: String.raw`\(3^4=3\cdot3\cdot3\cdot3=81\).`,
    },
    {
      t: "p",
      text: "Число a называют основанием, число n — показателем. При a = 0 и n > 0 степень равна 0; выражение 0⁰ не определено.",
    },
    { t: "h", text: "Свойства степеней" },
    {
      t: "formula",
      latex: String.raw`a^m\cdot a^n=a^{m+n}`,
      caption: "Произведение степеней",
      variables: String.raw`\(a\) — основание, \(m,n\) — допустимые показатели.`,
      conditions: "При умножении степеней с одинаковым основанием показатели складываются.",
      example: String.raw`\(2^3\cdot2^2=2^5=32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a^m}{a^n}=a^{m-n}`,
      caption: "Частное степеней",
      variables: String.raw`\(a\) — основание, \(m,n\) — допустимые показатели.`,
      conditions: String.raw`\(a\ne0\); при делении показатели вычитаются.`,
      example: String.raw`\(\frac{5^4}{5^2}=5^2=25\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a^m)^n=a^{mn}`,
      caption: "Степень степени",
      variables: String.raw`\(a\) — основание, \(m,n\) — показатели.`,
      conditions: "При возведении степени в степень показатели перемножаются.",
      example: String.raw`\((x^3)^2=x^6\).`,
    },
    {
      t: "formula",
      latex: String.raw`(ab)^n=a^n b^n`,
      caption: "Степень произведения",
      variables: String.raw`\(a,b\) — множители, \(n\) — показатель.`,
      conditions: "В степень возводится каждый множитель.",
      example: String.raw`\((2x)^3=8x^3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac ab\right)^n=\frac{a^n}{b^n}`,
      caption: "Степень частного",
      variables: String.raw`\(a\) — числитель, \(b\ne0\) — знаменатель, \(n\) — показатель.`,
      conditions: String.raw`\(b\ne0\).`,
      example: String.raw`\(\left(\frac{x}{2}\right)^3=\frac{x^3}{8}\).`,
    },
    {
      t: "theorem",
      title: "Произведение степеней с одинаковым основанием",
      statement: String.raw`Для любых натуральных \(m,n\) и любого числа \(a\): \(a^m\cdot a^n=a^{m+n}\).`,
      conditions: String.raw`\(m,n\in\mathbb{N}\).`,
      proof: [
        { t: "p", text: String.raw`\(a^m\) — произведение \(m\) множителей \(a\), \(a^n\) — произведение \(n\) таких же множителей.` },
        { t: "p", text: String.raw`В произведении \(a^m\cdot a^n\) множитель \(a\) встречается \(m+n\) раз, значит это \(a^{m+n}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Степень произведения",
      statement: String.raw`Для любого натурального \(n\) и любых чисел \(a,b\): \((ab)^n=a^n b^n\).`,
      conditions: String.raw`\(n\in\mathbb{N}\).`,
      proof: [
        { t: "formula", latex: String.raw`(ab)^n=\underbrace{(ab)\cdot(ab)\cdot\ldots\cdot(ab)}_{n}=a^n b^n,` },
        { t: "p", text: "так как в каждом из n множителей можно переставлять a и b по переместительному закону." },
      ],
    },
    {
      t: "theorem",
      title: "Степень степени",
      statement: String.raw`Для любых натуральных \(m,n\) и любого числа \(a\): \((a^m)^n=a^{mn}\).`,
      conditions: String.raw`\(m,n\in\mathbb{N}\).`,
      proof: [
        { t: "p", text: String.raw`\((a^m)^n\) означает, что \(a^m\) умножается само на себя \(n\) раз.` },
        { t: "p", text: String.raw`По правилу умножения степеней с одинаковым основанием показатели складываются \(n\) раз: \(m+m+\ldots+m=mn\).` },
        { t: "formula", latex: String.raw`(a^m)^n=a^{mn}.` },
      ],
    },
    { t: "h", text: "Нулевой и отрицательный показатели" },
    {
      t: "definition",
      term: "Степень с целым показателем",
      text: String.raw`Для \(a\ne0\): \(a^0=1\), \(a^{-n}=\frac1{a^n}\) при натуральном \(n\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^0=1`,
      caption: "Нулевой показатель",
      variables: String.raw`\(a\) — ненулевое число.`,
      conditions: String.raw`\(a\ne0\); выражение \(0^0\) не определено.`,
      example: String.raw`\(5^0=1\), \((-7)^0=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{-n}=\frac{1}{a^n}`,
      caption: "Отрицательный показатель",
      variables: String.raw`\(a\ne0\), \(n\in\mathbb{N}\).`,
      conditions: String.raw`\(a\ne0\); степень с отрицательным показателем — обратная величина.`,
      example: String.raw`\(2^{-3}=\frac{1}{2^3}=\frac18\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac ab\right)^{-n}=\left(\frac ba\right)^n`,
      caption: "Отрицательный показатель дроби",
      variables: String.raw`\(a\ne0\), \(b\ne0\), \(n\in\mathbb{N}\).`,
      conditions: "Дробь переворачивается.",
      example: String.raw`\(\left(\frac23\right)^{-2}=\left(\frac32\right)^2=\frac94\).`,
    },
    { t: "h", text: "Дробный показатель" },
    {
      t: "definition",
      term: "Степень с рациональным показателем",
      text: String.raw`Для \(a>0\), целого \(m\) и натурального \(n\ge2\): \(a^{m/n}=\sqrt[n]{a^m}\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{m/n}=\sqrt[n]{a^m}`,
      caption: "Дробный показатель",
      variables: String.raw`\(a>0\), \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: String.raw`\(a>0\); для отрицательных оснований определение требует отдельных ограничений.`,
      example: String.raw`\(8^{2/3}=\sqrt[3]{8^2}=\sqrt[3]{64}=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{1/n}=\sqrt[n]{a}`,
      caption: "Единичный дробный показатель",
      variables: String.raw`\(a>0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: String.raw`\(a>0\).`,
      example: String.raw`\(9^{1/2}=\sqrt9=3\).`,
    },
    {
      t: "note",
      kind: "warn",
      text: "При дробных показателях основание берут положительным. Для отрицательных оснований выражения с дробными показателями требуют специальных условий; в школьном курсе их рассматривают осторожно.",
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=2^x\) и \(y=\left(\frac12\right)^x\)`,
      options: {
        data: [
          { fn: "2^x" },
          { fn: "(1/2)^x" },
        ],
        xDomain: [-3, 3],
        yDomain: [0, 8],
      },
    },
    {
      t: "p",
      text: "Свойства степеней используются при преобразовании выражений, решении показательных уравнений и в записи чисел в стандартном виде. Отрицательный показатель означает обратную величину, дробный — корень.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Степень — это многократное умножение одного и того же числа.",
    blocks: [
      {
        t: "p",
        text: "При умножении степеней с одинаковым основанием показатели складываются, при возведении степени в степень — перемножаются.",
      },
      {
        t: "p",
        text: "Отрицательный показатель — это переворот: a⁻ⁿ = 1/aⁿ. Дробный показатель — это корень: a^(m/n) = корень n-й степени из aᵐ.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(2^3\cdot2^2\).`,
      steps: [
        {
          text: String.raw`Показатели складываем: \(2^3\cdot2^2=2^{3+2}=2^5\).`,
          why: "Основания одинаковы, действует правило умножения степеней.",
        },
        {
          text: String.raw`\(2^5=32\).`,
          why: "Вычислили степень.",
        },
      ],
      answer: "32",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(2^{-3}\cdot4^2\).`,
      steps: [
        {
          text: String.raw`Представим \(4=2^2\), тогда \(4^2=2^4\).`,
          why: "Привели степени к одному основанию.",
        },
        {
          text: String.raw`\(2^{-3}\cdot2^4=2^{-3+4}=2^1\).`,
          why: "Сложили показатели.",
        },
        {
          text: "2¹ = 2.",
          why: "Получили ответ.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Упростите \(\sqrt[3]{a^2}\cdot a^{1/3}\) при \(a>0\).`,
      steps: [
        {
          text: String.raw`Перейдём к дробным показателям: \(\sqrt[3]{a^2}=a^{2/3}\).`,
          why: String.raw`Свойство \(\sqrt[n]{a^m}=a^{m/n}\) для a > 0.`,
        },
        {
          text: String.raw`\(a^{2/3}\cdot a^{1/3}=a^{2/3+1/3}=a^1\).`,
          why: "При умножении степеней показатели складываются.",
        },
        {
          text: "Получаем a.",
          why: "a¹ = a.",
        },
      ],
      answer: String.raw`\(a\)`,
    },
  ],

  problems: [
    {
      id: "pow-1",
      statement: String.raw`Вычислите \(3^2\cdot3^3\).`,
      hints: [
        "Сложите показатели.",
        String.raw`\(3^2\cdot3^3=3^5\).`,
      ],
      answer: "243",
      check: ["243"],
      solution: [
        { t: "formula", latex: String.raw`3^2\cdot3^3=3^{2+3}=3^5=243.` },
      ],
    },
    {
      id: "pow-2",
      statement: String.raw`Вычислите \(\frac{5^4}{5^2}\).`,
      hints: [
        "При делении показатели вычитаются.",
        String.raw`\(5^{4-2}=5^2\).`,
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`\frac{5^4}{5^2}=5^{4-2}=5^2=25.` },
      ],
    },
    {
      id: "pow-3",
      statement: String.raw`Вычислите \(7^0+2^{-2}\).`,
      hints: [
        "Любое ненулевое число в нулевой степени равно 1.",
        String.raw`\(2^{-2}=\frac1{4}\).`,
      ],
      answer: String.raw`\(\frac54\)`,
      check: ["5/4", "1.25", "1,25"],
      solution: [
        { t: "formula", latex: String.raw`7^0+2^{-2}=1+\frac14=\frac54.` },
      ],
    },
    {
      id: "pow-4",
      statement: String.raw`Упростите \(\frac{a^5}{a^3}\) при \(a\ne0\).`,
      hints: [
        "Вычтите показатели.",
        String.raw`\(a^5:a^3=a^{5-3}\).`,
      ],
      answer: String.raw`\(a^2\)`,
      check: ["a^2", "a2"],
      solution: [
        { t: "formula", latex: String.raw`\frac{a^5}{a^3}=a^{5-3}=a^2.` },
      ],
    },
    {
      id: "pow-5",
      statement: String.raw`Упростите \((2x^3)^2\).`,
      hints: [
        "Возведите в квадрат каждый множитель.",
        String.raw`\(2^2\cdot(x^3)^2\).`,
      ],
      answer: String.raw`\(4x^6\)`,
      check: ["4x^6", "4x6"],
      solution: [
        { t: "formula", latex: String.raw`(2x^3)^2=2^2\cdot(x^3)^2=4x^6.` },
      ],
    },
    {
      id: "pow-6",
      statement: String.raw`Упростите \(\left(\frac ab\right)^{-2}\) при \(a\ne0\), \(b\ne0\).`,
      hints: [
        "Отрицательный показатель переворачивает дробь.",
        String.raw`\(\left(\frac ab\right)^{-2}=\left(\frac ba\right)^2\).`,
      ],
      answer: String.raw`\(\frac{b^2}{a^2}\)`,
      check: ["b^2/a^2", "b2/a2", "(b/a)^2"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac ab\right)^{-2}=\left(\frac ba\right)^2=\frac{b^2}{a^2}.` },
      ],
    },
    {
      id: "pow-7",
      statement: String.raw`Упростите \(\sqrt[3]{a}\cdot a^{1/6}\) при \(a>0\).`,
      hints: [
        String.raw`\(\sqrt[3]{a}=a^{1/3}\).`,
        "Сложите показатели: 1/3 + 1/6.",
      ],
      answer: String.raw`\(a^{1/2}\)`,
      check: ["a^(1/2)", "a^{1/2}", "sqrt(a)", "√a", "a^1/2"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt[3]{a}\cdot a^{1/6}=a^{1/3}\cdot a^{1/6}=a^{1/3+1/6}=a^{1/2}.` },
      ],
    },
    {
      id: "pow-8",
      statement: String.raw`Упростите \(\frac{a^{2/3}\cdot a^{-1/6}}{a^{1/2}}\) при \(a>0\).`,
      hints: [
        "Сложите показатели в числителе.",
        String.raw`\(2/3-1/6-1/2=0\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{a^{2/3}\cdot a^{-1/6}}{a^{1/2}}=a^{2/3-1/6-1/2}=a^0=1.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Пишут \(a^m\cdot a^n=a^{mn}\). При умножении показатели складываются: \(a^{m+n}\).`,
    String.raw`Считают \(a^0=0\). Для \(a\ne0\): \(a^0=1\); выражение \(0^0\) не определено.`,
    String.raw`Считают \(a^{-n}=-a^n\). На самом деле \(a^{-n}=\frac1{a^n}\).`,
    String.raw`Применяют \((a+b)^2=a^2+b^2\); правильная формула включает \(2ab\).`,
    String.raw`Забывают, что для дробного показателя основание должно быть положительным.`,
    String.raw`При возведении степени в степень складывают показатели вместо умножения: \((a^m)^n=a^{mn}\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Свойство", "Формула"],
    rows: [
      ["Произведение степеней", String.raw`\(a^m a^n=a^{m+n}\)`],
      ["Частное степеней", String.raw`\(\frac{a^m}{a^n}=a^{m-n}\), \(a\ne0\)`],
      ["Степень степени", String.raw`\((a^m)^n=a^{mn}\)`],
      ["Степень произведения", String.raw`\((ab)^n=a^n b^n\)`],
      ["Степень частного", String.raw`\(\left(\frac ab\right)^n=\frac{a^n}{b^n}\)`],
      ["Нулевой показатель", String.raw`\(a^0=1\), \(a\ne0\)`],
      ["Отрицательный показатель", String.raw`\(a^{-n}=\frac1{a^n}\), \(a\ne0\)`],
      ["Дробный показатель", String.raw`\(a^{m/n}=\sqrt[n]{a^m}\), \(a>0\)`],
    ],
  },

  cards: [
    {
      id: "pow-card-1",
      front: String.raw`Чему равно \(a^m\cdot a^n\)?`,
      back: String.raw`\(a^{m+n}\) — показатели складываются.`,
    },
    {
      id: "pow-card-2",
      front: String.raw`Чему равно \(a^{-n}\)?`,
      back: String.raw`\(\frac1{a^n}\) при \(a\ne0\).`,
    },
    {
      id: "pow-card-3",
      front: "Как перейти от дробного показателя к корню?",
      back: String.raw`\(a^{m/n}=\sqrt[n]{a^m}\) при \(a>0\).`,
    },
  ],

  related: ["math-pow-roots", "math-pow-transform", "math-comp-rational"],
};
