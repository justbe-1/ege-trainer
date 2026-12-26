/* ============================================================
   Тема «Преобразование логарифмических выражений».
   Раздел: Логарифмы (математика).
   ============================================================ */

export default {
  id: "math-log-transform",

  theory: [
    { t: "h", text: "Логарифм произведения и частного" },
    {
      t: "definition",
      term: "Логарифмическое выражение",
      text: "Выражение, содержащее логарифмы. Его область допустимых значений определяется условиями: основания положительны и не равны единице, аргументы положительны.",
    },
    {
      t: "formula",
      latex: String.raw`\log_a(xy)=\log_a x+\log_a y`,
      caption: "Развёртывание произведения",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(y>0\).`,
      conditions: "Логарифм произведения равен сумме логарифмов множителей.",
      example: String.raw`\(\log_2(4\cdot8)=\log_2 4+\log_2 8=2+3=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\frac xy=\log_a x-\log_a y`,
      caption: "Развёртывание частного",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(y>0\).`,
      conditions: "Логарифм частного равен разности логарифмов.",
      example: String.raw`\(\log_3\frac{27}{9}=\log_3 27-\log_3 9=3-2=1\).`,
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
    { t: "h", text: "Логарифм степени и множитель" },
    {
      t: "formula",
      latex: String.raw`\log_a x^p=p\log_a x`,
      caption: "Показатель степени вперёд",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(p\in\mathbb{R}\).`,
      conditions: "Степень аргумента выносится как множитель.",
      example: String.raw`\(\log_2 8^2=2\log_2 8=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\sqrt[n]{x}=\frac1n\log_a x`,
      caption: "Логарифм корня",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Корень — степень с показателем 1/n.",
      example: String.raw`\(\log_2\sqrt8=\frac12\log_2 8=\frac32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x^{m/n}=\frac mn\log_a x`,
      caption: "Дробный показатель",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Показатель m/n выносится перед логарифмом.",
      example: String.raw`\(\log_2 8^{2/3}=\frac23\log_2 8=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a\frac1x=-\log_a x`,
      caption: "Логарифм обратного числа",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\).`,
      conditions: "Частный случай степени с показателем −1.",
      example: String.raw`\(\log_2\frac18=-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`p\log_a x=\log_a x^p`,
      caption: "Внесение множителя",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(p\in\mathbb{R}\).`,
      conditions: "Множитель перед логарифмом можно внести как показатель степени.",
      example: String.raw`\(3\log_2 2=\log_2 2^3=\log_2 8=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x+\log_a y=\log_a(xy)`,
      caption: "Свёртывание суммы",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(y>0\).`,
      conditions: "Сумма логарифмов с одинаковым основанием.",
      example: String.raw`\(\log_2 4+\log_2 8=\log_2 32=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a x-\log_a y=\log_a\frac xy`,
      caption: "Свёртывание разности",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(y>0\).`,
      conditions: "Разность логарифмов с одинаковым основанием.",
      example: String.raw`\(\log_3 27-\log_3 9=\log_3 3=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_{a^k}x=\frac1k\log_a x`,
      caption: "Степень в основании",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(k\ne0\).`,
      conditions: "Показатель основания выносится как обратный множитель.",
      example: String.raw`\(\log_4 8=\frac12\log_2 8=\frac32\).`,
    },
    {
      t: "theorem",
      title: "Логарифм степени",
      statement: String.raw`Для \(a>0\), \(a\ne1\), \(x>0\) и любого \(p\): \(\log_a x^p=p\log_a x\).`,
      conditions: String.raw`\(x>0\), \(p\in\mathbb{R}\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(u=\log_a x\), тогда \(x=a^u\).` },
        { t: "formula", latex: String.raw`x^p=a^{up}\ \Rightarrow\ \log_a x^p=up=p\log_a x.` },
      ],
    },
    {
      t: "theorem",
      title: "Логарифм с основанием a в степени",
      statement: String.raw`Для \(a>0\), \(a\ne1\), \(x>0\), \(k\ne0\): \(\log_{a^k}x=\frac1k\log_a x\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(x>0\), \(k\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(c=\log_{a^k}x\). Тогда \((a^k)^c=x\), то есть \(a^{kc}=x\).` },
        { t: "p", text: String.raw`По определению логарифма \(\log_a x=kc\), откуда \(c=\frac1k\log_a x\).` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Нельзя складывать логарифмы с разными основаниями: \(\log_2 x+\log_3 y\ne\log_6 xy\). Сначала приводят к одному основанию.`,
    },
    {
      t: "svg",
      title: "Развёртывание и свёртывание логарифмов",
      caption: "Логарифм произведения разворачивается в сумму, а сумма логарифмов с одинаковым основанием сворачивается в логарифм произведения.",
      svg: String.raw`<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Развёртывание и свёртывание логарифмов">
  <rect class="flow-box" x="30" y="30" width="190" height="46" rx="12"/>
  <rect class="flow-box" x="340" y="30" width="190" height="46" rx="12"/>
  <rect class="flow-box" x="30" y="140" width="190" height="46" rx="12"/>
  <rect class="flow-box" x="340" y="140" width="190" height="46" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="17" text-anchor="middle">
    <text x="125" y="59">log_a (xy)</text>
    <text x="435" y="59">log_a x + log_a y</text>
    <text x="125" y="169">log_a x + log_a y</text>
    <text x="435" y="169">log_a (xy)</text>
  </g>
  <g class="flow-arrow">
    <line x1="222" y1="53" x2="318" y2="53"/>
    <line x1="318" y1="163" x2="222" y2="163"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="330,53 316,47 316,59"/>
    <polygon points="210,163 224,157 224,169"/>
  </g>
  <g class="dim-label" font-family="Inter Variable, Inter, sans-serif" font-size="14" text-anchor="middle">
    <text x="270" y="42">развернуть</text>
    <text x="270" y="152">свернуть</text>
  </g>
</svg>`,
    },
    {
      t: "olist",
      items: [
        "Выписывают ОДЗ: все аргументы логарифмов положительны, основания положительны и не равны 1.",
        "Применяют свойства логарифмов: произведение, частное, степень.",
        "Выносят или вносят множитель.",
        "Приводят логарифмы к одному основанию, если это необходимо.",
        "Проверяют результат по ОДЗ.",
      ],
    },
    {
      t: "p",
      text: "Преобразование логарифмических выражений используется при решении логарифмических уравнений и неравенств, в задачах на сложные проценты и в физических формулах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Логарифм превращает умножение в сложение, деление — в вычитание, а степень — в умножение.",
    blocks: [
      {
        t: "p",
        text: "log_a(xy) = log_a x + log_a y: произведение внутри логарифма разворачивается в сумму.",
      },
      {
        t: "p",
        text: "log_a(x/y) = log_a x − log_a y; log_a x^p = p log_a x. Множитель перед логарифмом можно внести обратно в показатель.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\log_2 8+\log_2 4\).`,
      steps: [
        {
          text: "Оба логарифма имеют основание 2, их можно свернуть.",
          why: "Сумма логарифмов с одинаковым основанием.",
        },
        {
          text: String.raw`\(\log_2 8+\log_2 4=\log_2(8\cdot4)=\log_2 32\).`,
          why: "Применили свойство логарифма произведения.",
        },
        {
          text: String.raw`\(\log_2 32=5\), так как \(2^5=32\).`,
          why: "Вычислили логарифм.",
        },
      ],
      answer: "5",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(2\log_5 10-\log_5 4\).`,
      steps: [
        {
          text: String.raw`Внесём коэффициент: \(2\log_5 10=\log_5 10^2=\log_5 100\).`,
          why: "Множитель перед логарифмом можно внести как показатель.",
        },
        {
          text: String.raw`\(\log_5 100-\log_5 4=\log_5\frac{100}{4}=\log_5 25\).`,
          why: "Разность логарифмов — логарифм частного.",
        },
        {
          text: String.raw`\(\log_5 25=2\).`,
          why: "5² = 25.",
        },
      ],
      answer: "2",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(2\log_2 12-\log_2 9\).`,
      steps: [
        {
          text: String.raw`\(2\log_2 12=\log_2 144\).`,
          why: "Внесли множитель в показатель.",
        },
        {
          text: String.raw`\(\log_2 144-\log_2 9=\log_2 16\).`,
          why: "Применили свойство частного: 144/9 = 16.",
        },
        {
          text: String.raw`\(\log_2 16=4\).`,
          why: "2⁴ = 16.",
        },
      ],
      answer: "4",
    },
  ],

  problems: [
    {
      id: "logt-1",
      statement: String.raw`Вычислите \(\log_2 8+\log_2 4\).`,
      hints: [
        "Сложите логарифмы с одинаковым основанием.",
        String.raw`\(\log_2(8\cdot4)=\log_2 32\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 8+\log_2 4=\log_2 32=5.` },
      ],
    },
    {
      id: "logt-2",
      statement: String.raw`Вычислите \(\log_3 27-\log_3 9\).`,
      hints: [
        "Это разность логарифмов с одинаковым основанием.",
        String.raw`\(\log_3\frac{27}{9}=\log_3 3\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\log_3 27-\log_3 9=\log_3 3=1.` },
      ],
    },
    {
      id: "logt-3",
      statement: String.raw`Вычислите \(\log_2 16+\log_2 2\).`,
      hints: [
        "Сверните сумму в логарифм произведения.",
        String.raw`\(\log_2(16\cdot2)=\log_2 32\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 16+\log_2 2=\log_2 32=5.` },
      ],
    },
    {
      id: "logt-4",
      statement: String.raw`Вычислите \(2\log_5 10-\log_5 4\).`,
      hints: [
        "Внесите коэффициент 2 в показатель.",
        String.raw`\(\log_5 100-\log_5 4=\log_5 25\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`2\log_5 10-\log_5 4=\log_5 100-\log_5 4=\log_5 25=2.` },
      ],
    },
    {
      id: "logt-5",
      statement: String.raw`Вычислите \(\log_2 24-\log_2 3\).`,
      hints: [
        "Разделите 24 на 3.",
        String.raw`\(\log_2 8=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 24-\log_2 3=\log_2 8=3.` },
      ],
    },
    {
      id: "logt-6",
      statement: String.raw`Вычислите \(\log_3 54-\log_3 2\).`,
      hints: [
        "Логарифм частного: 54/2 = 27.",
        String.raw`\(\log_3 27=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\log_3 54-\log_3 2=\log_3 27=3.` },
      ],
    },
    {
      id: "logt-7",
      statement: String.raw`Упростите \(\log_a x+\log_a x^2\) при \(x>0\), \(a>0\), \(a\ne1\).`,
      hints: [
        "Вынесите показатель степени из второго логарифма.",
        String.raw`\(\log_a x^2=2\log_a x\).`,
      ],
      answer: String.raw`\(3\log_a x\)`,
      check: ["3log_a x", "3log_a(x)", "3loga x", "3logax", "3*log_a x"],
      solution: [
        { t: "formula", latex: String.raw`\log_a x+\log_a x^2=\log_a x+2\log_a x=3\log_a x.` },
      ],
    },
    {
      id: "logt-8",
      statement: String.raw`Вычислите \(\log_2 40-\log_2 5+\log_3 27\).`,
      hints: [
        "Первые два логарифма дают log₂ 8.",
        String.raw`\(\log_2 8=3\), \(\log_3 27=3\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 40-\log_2 5=\log_2 8=3,\qquad \log_3 27=3,\qquad 3+3=6.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Складывают логарифмы с разными основаниями: \(\log_2 x+\log_3 y\ne\log_6 xy\).`,
    String.raw`Пишут \(\log_a(x+y)=\log_a x+\log_a y\). Свойство относится к произведению, а не к сумме.`,
    String.raw`Забывают условие \(x>0\) при применении \(\log_a x^2=2\log_a x\).`,
    String.raw`Путают порядок в логарифме частного: \(\log_a\frac xy=\log_a x-\log_a y\), а не наоборот.`,
    String.raw`Считают, что \(\log_a(xy)=\log_a x\cdot\log_a y\).`,
    "Забывают про ОДЗ: аргументы всех логарифмов должны быть положительными.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Произведение", String.raw`\(\log_a(xy)=\log_a x+\log_a y\)`],
      ["Частное", String.raw`\(\log_a\frac xy=\log_a x-\log_a y\)`],
      ["Степень", String.raw`\(\log_a x^p=p\log_a x\)`],
      ["Корень", String.raw`\(\log_a\sqrt[n]{x}=\frac1n\log_a x\)`],
      ["Дробный показатель", String.raw`\(\log_a x^{m/n}=\frac mn\log_a x\)`],
      ["Обратное число", String.raw`\(\log_a\frac1x=-\log_a x\)`],
      ["Внесение множителя", String.raw`\(p\log_a x=\log_a x^p\)`],
      ["Основание в степени", String.raw`\(\log_{a^k}x=\frac1k\log_a x\)`],
    ],
  },

  cards: [
    {
      id: "logt-card-1",
      front: "Как развернуть логарифм произведения?",
      back: "log_a(xy) = log_a x + log_a y.",
    },
    {
      id: "logt-card-2",
      front: "Как развернуть логарифм частного?",
      back: "log_a(x/y) = log_a x - log_a y.",
    },
    {
      id: "logt-card-3",
      front: "Как вынести показатель степени из логарифма?",
      back: "log_a x^p = p log_a x.",
    },
  ],

  related: ["math-log-def", "math-log-decimal-natural", "math-log-new-base"],
};
