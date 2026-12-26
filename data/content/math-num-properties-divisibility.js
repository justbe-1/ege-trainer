/* ============================================================
   Тема «Делимость и остатки».
   Раздел: Числа и их свойства (математика).
   ============================================================ */

export default {
  id: "math-num-properties-divisibility",

  theory: [
    { t: "h", text: "Деление с остатком" },
    {
      t: "definition",
      term: "Делимость",
      text: String.raw`Число a делится на b, если a = bq для некоторого целого q.`,
    },
    {
      t: "formula",
      latex: String.raw`a=bq+r,\quad 0\le r<b`,
      caption: "Деление с остатком",
      variables: String.raw`\(a\) — делимое, \(b\) — делитель, \(q\) — неполное частное, \(r\) — остаток.`,
      conditions: String.raw`\(b>0\).`,
      example: String.raw`\(23=5\cdot4+3\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\equiv b\pmod m`,
      caption: "Сравнение по модулю",
      variables: String.raw`\(m\) — модуль.`,
      conditions: String.raw`\(m\mid(a-b)\).`,
      example: String.raw`\(23\equiv3\pmod5\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\equiv b\pmod m\Rightarrow a+c\equiv b+c\pmod m`,
      caption: "Сложение сравнений",
      variables: String.raw`\(a,b,c,m\) — целые.`,
      conditions: "Обе части можно складывать с одним числом.",
      example: String.raw`\(23\equiv3\pmod5\Rightarrow 24\equiv4\pmod5\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\equiv b\pmod m\Rightarrow ac\equiv bc\pmod m`,
      caption: "Умножение сравнений",
      variables: String.raw`\(a,b,c,m\) — целые.`,
      conditions: "Обе части можно умножать на одно число.",
      example: String.raw`\(23\equiv3\pmod5\Rightarrow 46\equiv6\pmod5\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\equiv b\pmod m\Rightarrow a^n\equiv b^n\pmod m`,
      caption: "Возведение в степень",
      variables: String.raw`\(n\) — натуральное.`,
      conditions: "Сравнения можно возводить в степень.",
      example: String.raw`\(2^4\equiv1\pmod5\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\mid b,\ a\mid c\Rightarrow a\mid(b+c)`,
      caption: "Сумма делится",
      variables: String.raw`\(a,b,c\) — целые.`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`3 делит 6 и 9, значит, делит 15.`,
    },
    { t: "h", text: "Признаки делимости" },
    {
      t: "formula",
      latex: String.raw`2\mid a,\ 5\mid a,\ 10\mid a`,
      caption: "По последней цифре",
      variables: String.raw`\(a\) — число.`,
      conditions: "Последняя цифра делится на 2, 5 или 10.",
      example: String.raw`1234 делится на 2, но не на 5.`,
    },
    {
      t: "formula",
      latex: String.raw`3\mid a,\ 9\mid a`,
      caption: "По сумме цифр",
      variables: String.raw`\(a\) — число.`,
      conditions: "Сумма цифр делится на 3 или 9.",
      example: String.raw`123456: сумма 21, делится на 3.`,
    },
    {
      t: "formula",
      latex: String.raw`4\mid a,\ 8\mid a`,
      caption: "По последним цифрам",
      variables: String.raw`\(a\) — число.`,
      conditions: "Последние две цифры делятся на 4, последние три — на 8.",
      example: String.raw`1232 делится на 4.`,
    },
    {
      t: "formula",
      latex: String.raw`11\mid a`,
      caption: "Признак делимости на 11",
      variables: String.raw`\(a\) — число.`,
      conditions: "Разность сумм цифр на чётных и нечётных местах делится на 11.",
      example: String.raw`121: \(1-2+1=0\).`,
    },
    {
      t: "theorem",
      title: "Деление с остатком",
      statement: String.raw`Любое целое a можно представить в виде \(a=bq+r\), где \(0\le r<b\).`,
      conditions: String.raw`\(b>0\).`,
      proof: [
        { t: "p", text: "Берут наибольшее q, при котором bq ≤ a." },
        { t: "p", text: "Тогда остаток r = a − bq удовлетворяет 0 ≤ r < b." },
      ],
    },
    {
      t: "theorem",
      title: "Свойства сравнений",
      statement: "Сравнения по модулю можно складывать, умножать и возводить в степень.",
      conditions: String.raw`\(a\equiv b\pmod m\).`,
      proof: [
        { t: "p", text: "Разность a − b делится на m." },
        { t: "p", text: "Тогда разности сумм и произведений также делятся на m." },
      ],
    },
    {
      t: "theorem",
      title: "Признак делимости на 3 и 9",
      statement: "Число делится на 3 (или 9) тогда и только тогда, когда сумма его цифр делится на 3 (или 9).",
      conditions: "Десятичная запись числа.",
      proof: [
        { t: "p", text: "10 ≡ 1 по модулю 3 и по модулю 9." },
        { t: "p", text: "Поэтому число сравнимо с суммой своих цифр." },
      ],
    },
    {
      t: "table",
      head: ["Делитель", "Признак"],
      rows: [
        ["2", "Последняя цифра чётная"],
        ["3", "Сумма цифр делится на 3"],
        ["4", "Последние две цифры делятся на 4"],
        ["5", "Последняя цифра 0 или 5"],
        ["8", "Последние три цифры делятся на 8"],
        ["9", "Сумма цифр делится на 9"],
        ["10", "Последняя цифра 0"],
        ["11", "Разность сумм цифр на чётных и нечётных местах делится на 11"],
      ],
      caption: "Признаки делимости",
    },
    {
      t: "svg",
      title: "Остатки по модулю 5",
      caption: "При сравнении по модулю 5 используются остатки 0, 1, 2, 3, 4.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Остатки по модулю 5">
  <circle cx="280" cy="160" r="100" fill="none" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="280" y="48">0</text>
    <text x="382" y="135">1</text>
    <text x="345" y="260">2</text>
    <text x="215" y="260">3</text>
    <text x="178" y="135">4</text>
    <text x="280" y="170">mod 5</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Остатки и сравнения по модулю позволяют решать задачи на делимость, находить остатки больших степеней и доказывать невозможность некоторых конструкций.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Остаток — то, что остаётся после деления. Сравнение по модулю — удобная запись условия «одинаковый остаток».",
    blocks: [
      {
        t: "p",
        text: "23 = 5 · 4 + 3, поэтому остаток от деления 23 на 5 равен 3.",
      },
      {
        t: "p",
        text: "Число делится на 3, если сумма его цифр делится на 3.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Найдите остаток от деления 23 на 5.",
      steps: [
        {
          text: String.raw`\(23=5\cdot4+3\).`,
          why: "Деление с остатком.",
        },
        {
          text: "Остаток равен 3.",
          why: "0 ≤ 3 < 5.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: "Делится ли число 123456 на 3?",
      steps: [
        {
          text: "Сумма цифр: 1 + 2 + 3 + 4 + 5 + 6 = 21.",
          why: "Признак делимости на 3.",
        },
        {
          text: "21 делится на 3, значит, число делится на 3.",
          why: "Вывод.",
        },
      ],
      answer: "Да",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Найдите остаток от деления 7² на 5.",
      steps: [
        {
          text: String.raw`\(7\equiv2\pmod5\).`,
          why: "Сравнение по модулю.",
        },
        {
          text: String.raw`\(7^2\equiv2^2=4\pmod5\).`,
          why: "Возведение сравнения в степень.",
        },
      ],
      answer: "4",
    },
  ],

  problems: [
    {
      id: "ndiv-1",
      statement: "Найдите остаток от деления 23 на 5.",
      hints: [
        String.raw`\(23=5\cdot4+3\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`r=3.` },
      ],
    },
    {
      id: "ndiv-2",
      statement: "Найдите остаток от деления 100 на 7.",
      hints: [
        String.raw`\(100=7\cdot14+2\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`r=2.` },
      ],
    },
    {
      id: "ndiv-3",
      statement: "Найдите остаток от деления 123 на 3.",
      hints: [
        "Сумма цифр 6.",
        "Остаток 0.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`r=0.` },
      ],
    },
    {
      id: "ndiv-4",
      statement: "Найдите остаток от деления 1234 на 9.",
      hints: [
        "Сумма цифр 10.",
        "Остаток 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`r=1.` },
      ],
    },
    {
      id: "ndiv-5",
      statement: "Делится ли число 123456 на 3?",
      hints: [
        "Сумма цифр 21.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Сумма цифр делится на 3." },
      ],
    },
    {
      id: "ndiv-6",
      statement: "Делится ли число 12345 на 9?",
      hints: [
        "Сумма цифр 15.",
        "Нет.",
      ],
      answer: "Нет",
      check: ["нет", "no"],
      solution: [
        { t: "p", text: "15 не делится на 9." },
      ],
    },
    {
      id: "ndiv-7",
      statement: "Найдите остаток от деления 2¹⁰ на 3.",
      hints: [
        String.raw`\(2\equiv-1\pmod3\).`,
        String.raw`\(2^{10}\equiv1\pmod3\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`2^{10}\equiv1\pmod3.` },
      ],
    },
    {
      id: "ndiv-8",
      statement: "Найдите остаток от деления 7² на 5.",
      hints: [
        String.raw`\(7\equiv2\pmod5\).`,
        String.raw`\(2^2=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`7^2\equiv4\pmod5.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что остаток меньше делителя.",
    "Неверно применяют признак делимости на 3 или 9.",
    "Путают остаток и неполное частное.",
    "Ошибаются при возведении сравнений в степень.",
    "Считают, что если число делится на 3, то оно делится и на 9.",
    "Не проверяют знак при работе с отрицательными числами.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Деление с остатком", String.raw`\(a=bq+r\)`],
      ["Сравнение по модулю", String.raw`\(a\equiv b\pmod m\)`],
      ["Сложение", String.raw`\(a+c\equiv b+c\pmod m\)`],
      ["Умножение", String.raw`\(ac\equiv bc\pmod m\)`],
      ["Степень", String.raw`\(a^n\equiv b^n\pmod m\)`],
      ["На 3 и 9", "Сумма цифр"],
      ["На 4 и 8", "Последние 2 и 3 цифры"],
      ["На 11", "Знакочередующаяся сумма цифр"],
    ],
  },

  cards: [
    {
      id: "ndiv-card-1",
      front: "Как записывается деление с остатком?",
      back: "a = bq + r, 0 ≤ r < b.",
    },
    {
      id: "ndiv-card-2",
      front: "Признак делимости на 3?",
      back: "Сумма цифр делится на 3.",
    },
    {
      id: "ndiv-card-3",
      front: "Что означает a ≡ b (mod m)?",
      back: "m делит разность a − b.",
    },
  ],

  related: ["math-num-tests", "math-num-properties-proofs", "math-comp-arithmetic"],
};
