/* ============================================================
   Тема «Переход к новому основанию».
   Раздел: Логарифмы (математика).
   ============================================================ */

export default {
  id: "math-log-new-base",

  theory: [
    { t: "h", text: "Формула перехода к новому основанию" },
    {
      t: "definition",
      term: "Переход к новому основанию",
      text: "Преобразование логарифма, при котором он выражается через логарифмы с другим, удобным основанием.",
    },
    {
      t: "formula",
      latex: String.raw`\log_a b=\frac{\log_c b}{\log_c a}`,
      caption: "Формула перехода к новому основанию",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(c>0\), \(c\ne1\).`,
      conditions: "c — новое основание; выбирают удобное положительное число, не равное 1.",
      example: String.raw`\(\log_4 8=\frac{\log_2 8}{\log_2 4}=\frac32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b=\frac{\lg b}{\lg a}`,
      caption: "Переход к основанию 10",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      conditions: "Частный случай c = 10.",
      example: String.raw`\(\log_2 8=\frac{\lg 8}{\lg 2}=\frac{3\lg 2}{\lg 2}=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b=\frac{\ln b}{\ln a}`,
      caption: "Переход к основанию e",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      conditions: "Частный случай c = e.",
      example: String.raw`\(\log_3 9=\frac{\ln 9}{\ln 3}=2\).`,
    },
    { t: "h", text: "Следствия формулы" },
    {
      t: "formula",
      latex: String.raw`\log_a b=\frac{1}{\log_b a}`,
      caption: "Логарифмы с переставленными основанием и аргументом",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(b\ne1\).`,
      conditions: "Получается из формулы перехода при c = b.",
      example: String.raw`\(\log_2 8=3\), а \(\log_8 2=\frac13\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b\cdot\log_b a=1`,
      caption: "Произведение взаимно обратных логарифмов",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(b\ne1\).`,
      conditions: "Произведение равно 1.",
      example: String.raw`\(\log_2 5\cdot\log_5 2=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_{a^k}b=\frac1k\log_a b`,
      caption: "Степень в основании",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(k\ne0\).`,
      conditions: "Показатель основания выносится как обратный множитель.",
      example: String.raw`\(\log_4 8=\frac12\log_2 8=\frac32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b^m=m\log_a b`,
      caption: "Степень в аргументе",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(m\in\mathbb{R}\).`,
      conditions: "Показатель аргумента выносится вперёд.",
      example: String.raw`\(\log_3 8^2=2\log_3 8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_{a^k}b^m=\frac{m}{k}\log_a b`,
      caption: "Степени и в основании, и в аргументе",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(k\ne0\), \(m\in\mathbb{R}\).`,
      conditions: "Показатель аргумента делится на показатель основания.",
      example: String.raw`\(\log_4 8^3=\frac32\log_2 8=\frac92\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a b\cdot\log_b c=\log_a c`,
      caption: "Цепное правило",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(b\ne1\), \(c>0\).`,
      conditions: "Промежуточное основание b сокращается.",
      example: String.raw`\(\log_2 3\cdot\log_3 8=\log_2 8=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_{\frac1a}b=-\log_a b`,
      caption: "Основание — обратная величина",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      conditions: "Следствие формулы для степени основания при k = −1.",
      example: String.raw`\(\log_{1/2}8=-\log_2 8=-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\frac1b=-\log_a b`,
      caption: "Аргумент — обратная величина",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      conditions: "Следствие формулы для степени аргумента при m = −1.",
      example: String.raw`\(\log_2\frac18=-3\).`,
    },
    {
      t: "theorem",
      title: "Формула перехода к новому основанию",
      statement: String.raw`Для \(a,b,c>0\), \(a\ne1\), \(c\ne1\): \(\log_a b=\frac{\log_c b}{\log_c a}\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(c>0\), \(c\ne1\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(t=\log_a b\). Тогда \(a^t=b\).` },
        { t: "p", text: String.raw`Возьмём логарифм по основанию c от обеих частей:` },
        { t: "formula", latex: String.raw`\log_c(a^t)=t\log_c a=\log_c b.` },
        { t: "p", text: String.raw`Отсюда \(t=\frac{\log_c b}{\log_c a}\), то есть \(\log_a b=\frac{\log_c b}{\log_c a}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Взаимно обратные логарифмы",
      statement: String.raw`При \(a,b>0\), \(a\ne1\), \(b\ne1\): \(\log_a b=\frac{1}{\log_b a}\) и \(\log_a b\cdot\log_b a=1\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(b\ne1\).`,
      proof: [
        { t: "p", text: String.raw`В формуле перехода положим \(c=b\):` },
        { t: "formula", latex: String.raw`\log_a b=\frac{\log_b b}{\log_b a}=\frac{1}{\log_b a}.` },
        { t: "p", text: String.raw`Умножив на \(\log_b a\), получаем \(\log_a b\cdot\log_b a=1\).` },
      ],
    },
    {
      t: "theorem",
      title: "Степени основания и аргумента",
      statement: String.raw`Для \(a>0\), \(a\ne1\), \(b>0\), \(k\ne0\), \(m\in\mathbb{R}\): \(\log_{a^k}b=\frac1k\log_a b\), \(\log_a b^m=m\log_a b\), \(\log_{a^k}b^m=\frac{m}{k}\log_a b\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\), \(k\ne0\), \(m\in\mathbb{R}\).`,
      proof: [
        { t: "formula", latex: String.raw`\log_{a^k}b=\frac{\log_a b}{\log_a a^k}=\frac{\log_a b}{k}=\frac1k\log_a b.` },
        { t: "p", text: String.raw`Второе равенство — свойство логарифма степени. Третье получается последовательным применением первых двух.` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Не переворачивайте формулу: \(\log_a b=\frac{\log_c b}{\log_c a}\), а не \(\frac{\log_c a}{\log_c b}\). Новое основание c должно быть положительным и не равным 1.`,
    },
    {
      t: "olist",
      items: [
        "Выбирают новое основание c: обычно 2, 10 или e.",
        "Переходят к логарифмам по основанию c.",
        "Упрощают выражение, используя свойства логарифмов.",
        "При решении уравнений приводят логарифмы к одному основанию и проверяют ОДЗ.",
      ],
    },
    {
      t: "svg",
      title: "Переход к новому основанию",
      caption: "Логарифм по основанию a выражается через логарифмы по новому основанию c; чаще всего выбирают 10 или e.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Формула перехода к новому основанию">
  <rect class="flow-box" x="180" y="25" width="200" height="46" rx="12"/>
  <rect class="flow-box flow-box-result" x="130" y="105" width="300" height="50" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="280" y="55">log_a b</text>
    <text x="280" y="137">(log_c b) / (log_c a)</text>
  </g>
  <g class="flow-arrow">
    <line x1="280" y1="73" x2="280" y2="99"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="280,105 275,93 285,93"/>
  </g>
  <g class="dim-label" font-family="Inter Variable, Inter, sans-serif" font-size="14" text-anchor="middle">
    <text x="280" y="190">c = 10:  lg b / lg a</text>
    <text x="280" y="218">c = e:  ln b / ln a</text>
    <text x="430" y="90">новое основание c</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Формула перехода позволяет сравнивать и складывать логарифмы с разными основаниями, решать показательные и логарифмические уравнения, а также вычислять логарифмы с помощью калькулятора.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Переход к новому основанию помогает переписать логарифм в удобном виде.",
    blocks: [
      {
        t: "p",
        text: "log_a b = log_c b / log_c a. Числитель — логарифм числа b по новому основанию, знаменатель — логарифм старого основания по новому.",
      },
      {
        t: "p",
        text: "Например, log_4 8 = log_2 8 / log_2 4 = 3/2. В основаниях 10 и e это записывается через lg и ln.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\log_4 8\).`,
      steps: [
        {
          text: "Перейдём к основанию 2: log₄ 8 = log₂ 8 / log₂ 4.",
          why: "Числа 4 и 8 — степени двойки.",
        },
        {
          text: "log₂ 8 = 3, log₂ 4 = 2.",
          why: "2³ = 8, 2² = 4.",
        },
        {
          text: "Получаем 3/2.",
          why: "Разделили значения.",
        },
      ],
      answer: String.raw`\(\frac32\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\log_2 3\cdot\log_3 8\).`,
      steps: [
        {
          text: "Применим цепное правило: log₂ 3 · log₃ 8 = log₂ 8.",
          why: "Промежуточное основание 3 сокращается.",
        },
        {
          text: "log₂ 8 = 3.",
          why: "2³ = 8.",
        },
      ],
      answer: "3",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\log_9 8\cdot\log_2 27\).`,
      steps: [
        {
          text: "log₉ 8 = log₃ 8 / log₃ 9 = (3 log₃ 2)/2.",
          why: "Переход к основанию 3 и свойство степени.",
        },
        {
          text: "log₂ 27 = 3 log₂ 3.",
          why: "27 = 3³.",
        },
        {
          text: "Произведение равно (3/2) · 3 · (log₃ 2 · log₂ 3) = (9/2) · 1 = 9/2.",
          why: "log₃ 2 · log₂ 3 = 1.",
        },
      ],
      answer: String.raw`\(\frac92\)`,
    },
  ],

  problems: [
    {
      id: "logb-1",
      statement: String.raw`Вычислите \(\log_4 8\).`,
      hints: [
        "Перейдите к основанию 2.",
        String.raw`\(\frac{\log_2 8}{\log_2 4}=\frac32\).`,
      ],
      answer: String.raw`\(\frac32\)`,
      check: ["3/2", "1.5", "1,5"],
      solution: [
        { t: "formula", latex: String.raw`\log_4 8=\frac{\log_2 8}{\log_2 4}=\frac32.` },
      ],
    },
    {
      id: "logb-2",
      statement: String.raw`Вычислите \(\log_{27}9\).`,
      hints: [
        "Перейдите к основанию 3.",
        String.raw`\(\frac{\log_3 9}{\log_3 27}=\frac23\).`,
      ],
      answer: String.raw`\(\frac23\)`,
      check: ["2/3"],
      solution: [
        { t: "formula", latex: String.raw`\log_{27}9=\frac{\log_3 9}{\log_3 27}=\frac23.` },
      ],
    },
    {
      id: "logb-3",
      statement: String.raw`Вычислите \(\log_2 3\cdot\log_3 8\).`,
      hints: [
        "Примените цепное правило.",
        String.raw`\(\log_2 3\cdot\log_3 8=\log_2 8\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 3\cdot\log_3 8=\log_2 8=3.` },
      ],
    },
    {
      id: "logb-4",
      statement: String.raw`Вычислите \(\log_5 2\cdot\log_2 25\).`,
      hints: [
        "Примените цепное правило.",
        String.raw`\(\log_5 2\cdot\log_2 25=\log_5 25\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\log_5 2\cdot\log_2 25=\log_5 25=2.` },
      ],
    },
    {
      id: "logb-5",
      statement: String.raw`Вычислите \(\log_{1/2}8\).`,
      hints: [
        "Основание — обратная величина.",
        String.raw`\(\log_{1/2}8=-\log_2 8\).`,
      ],
      answer: "−3",
      check: ["-3", "−3"],
      solution: [
        { t: "formula", latex: String.raw`\log_{1/2}8=-\log_2 8=-3.` },
      ],
    },
    {
      id: "logb-6",
      statement: String.raw`Вычислите \(\log_3 8\cdot\log_2 9\).`,
      hints: [
        "Представьте 8 и 9 степенями двойки и тройки.",
        "Должно получиться 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`\log_3 8\cdot\log_2 9=3\log_3 2\cdot2\log_2 3=6.` },
      ],
    },
    {
      id: "logb-7",
      statement: String.raw`Упростите \(\log_a b\cdot\log_b a\) при \(a,b>0\), \(a\ne1\), \(b\ne1\).`,
      hints: [
        "Используйте следствие формулы перехода.",
        String.raw`\(\log_a b=\frac1{\log_b a}\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\log_a b\cdot\log_b a=1.` },
      ],
    },
    {
      id: "logb-8",
      statement: String.raw`Решите уравнение \(\log_2 x+\log_4 x=3\).`,
      hints: [
        "Перейдите к основанию 2: log₄ x = (1/2) log₂ x.",
        String.raw`\(\frac32\log_2 x=3\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "p", text: String.raw`\(\log_4 x=\frac{\log_2 x}{\log_2 4}=\frac12\log_2 x\).` },
        { t: "p", text: String.raw`Тогда \(\frac32\log_2 x=3\), откуда \(\log_2 x=2\), значит \(x=4\).` },
        { t: "p", text: "Проверка: x = 4 > 0, ОДЗ выполнена." },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Переворачивают формулу: пишут \(\log_a b=\frac{\log_c a}{\log_c b}\). Правильно: в числителе логарифм аргумента, в знаменателе — логарифм старого основания.`,
    String.raw`Забывают условия \(a,b,c>0\), \(a\ne1\), \(c\ne1\).`,
    String.raw`Считают \(\log_{a^k}b=k\log_a b\). На самом деле \(\log_{a^k}b=\frac1k\log_a b\).`,
    String.raw`Считают \(\log_a b^m=\frac1m\log_a b\). На самом деле \(m\) выносится в числитель.`,
    String.raw`Применяют \(\log_a b=\frac1{\log_b a}\) при a = 1 или b = 1, где логарифм не определён.`,
    String.raw`Переходят к основанию c = 1 или отрицательному числу. Новое основание должно быть положительным и не равным 1.`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Переход к новому основанию", String.raw`\(\log_a b=\frac{\log_c b}{\log_c a}\)`],
      ["Через lg", String.raw`\(\log_a b=\frac{\lg b}{\lg a}\)`],
      ["Через ln", String.raw`\(\log_a b=\frac{\ln b}{\ln a}\)`],
      ["Перестановка", String.raw`\(\log_a b=\frac1{\log_b a}\)`],
      ["Произведение", String.raw`\(\log_a b\cdot\log_b a=1\)`],
      ["Степень основания", String.raw`\(\log_{a^k}b=\frac1k\log_a b\)`],
      ["Степень аргумента", String.raw`\(\log_a b^m=m\log_a b\)`],
      ["Цепное правило", String.raw`\(\log_a b\cdot\log_b c=\log_a c\)`],
    ],
  },

  cards: [
    {
      id: "logb-card-1",
      front: "Формула перехода к новому основанию?",
      back: "log_a b = log_c b / log_c a.",
    },
    {
      id: "logb-card-2",
      front: "Чему равно log_a b · log_b a?",
      back: "1 — логарифмы взаимно обратны.",
    },
    {
      id: "logb-card-3",
      front: "Как вынести степень основания?",
      back: "log_(a^k) b = (1/k) log_a b.",
    },
  ],

  related: ["math-log-def", "math-log-transform", "math-log-decimal-natural"],
};
