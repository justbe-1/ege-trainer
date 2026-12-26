/* ============================================================
   Тема «Степенная, показательная и логарифмическая функции».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-power-exp-log",

  theory: [
    { t: "h", text: "Степенная функция" },
    {
      t: "definition",
      term: "Степенная функция",
      text: String.raw`Функция вида \(y=x^p\), где \(p\) — показатель степени.`,
    },
    {
      t: "formula",
      latex: String.raw`y=x^p`,
      caption: "Степенная функция",
      variables: String.raw`\(p\) — показатель.`,
      conditions: "Свойства зависят от показателя p; область определения тоже зависит от p.",
      example: String.raw`\(y=x^2\), \(y=x^3\), \(y=\sqrt x\), \(y=\frac1x\) — степенные функции.`,
    },
    {
      t: "formula",
      latex: String.raw`y=\sqrt x=x^{1/2}`,
      caption: "Корень как степенная функция",
      variables: String.raw`\(x\ge0\).`,
      conditions: String.raw`\(D=[0;+\infty)\), \(E=[0;+\infty)\).`,
      example: String.raw`\(\sqrt9=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=x^{-1}=\frac1x`,
      caption: "Обратная пропорциональность",
      variables: String.raw`\(x\ne0\).`,
      conditions: "График — гипербола; функция нечётная.",
      example: String.raw`\(y=\frac1x\): \(f(-1)=-1\).`,
    },
    {
      t: "theorem",
      title: "Свойства степенной функции с натуральным показателем",
      statement: String.raw`При чётном \(n\): \(y=x^n\) определена на \(\mathbb{R}\), неотрицательна, чётна, убывает на \((-\infty;0]\) и возрастает на \([0;+\infty)\). При нечётном \(n\): определена на \(\mathbb{R}\), нечётна и возрастает на \(\mathbb{R}\).`,
      conditions: String.raw`\(n\in\mathbb{N}\), \(n\ge2\).`,
      proof: [
        { t: "p", text: String.raw`При чётном n: \((-x)^n=x^n\), поэтому функция чётная; \(x^n\ge0\).` },
        { t: "p", text: String.raw`При нечётном n: \((-x)^n=-x^n\), функция нечётная и строго возрастает на \(\mathbb{R}\).` },
      ],
    },
    { t: "h", text: "Показательная функция" },
    {
      t: "definition",
      term: "Показательная функция",
      text: String.raw`Функция вида \(y=a^x\), где \(a>0\), \(a\ne1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=a^x,\quad a>0,\ a\ne1`,
      caption: "Показательная функция",
      variables: String.raw`\(a\) — основание.`,
      conditions: String.raw`\(D=\mathbb{R}\), \(E=(0;+\infty)\).`,
      example: String.raw`\(y=2^x\), \(y=\left(\frac12\right)^x\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(a^x)=\mathbb{R},\quad E(a^x)=(0;+\infty)`,
      caption: "Области показательной функции",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "График проходит через (0;1), ось Ox — горизонтальная асимптота.",
      example: String.raw`\(2^0=1\), \(2^x>0\).`,
    },
    {
      t: "theorem",
      title: "Свойства показательной функции",
      statement: String.raw`При \(a>1\) функция \(y=a^x\) возрастает; при \(0<a<1\) — убывает. Область определения \(\mathbb{R}\), множество значений \((0;+\infty)\), график проходит через \((0;1)\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      proof: [
        { t: "p", text: "При a > 1 большему показателю соответствует большая степень — функция возрастает." },
        { t: "p", text: "При 0 < a < 1 — убывает. Положительность степени и значение a⁰ = 1 дают график." },
      ],
    },
    { t: "h", text: "Логарифмическая функция" },
    {
      t: "definition",
      term: "Логарифмическая функция",
      text: String.raw`Функция \(y=\log_a x\), обратная к показательной \(y=a^x\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=\log_a x,\quad a>0,\ a\ne1`,
      caption: "Логарифмическая функция",
      variables: String.raw`\(a\) — основание.`,
      conditions: String.raw`\(D=(0;+\infty)\), \(E=\mathbb{R}\).`,
      example: String.raw`\(y=\log_2 x\), \(y=\log_{1/2}x\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(\log_a x)=(0;+\infty),\quad E(\log_a x)=\mathbb{R}`,
      caption: "Области логарифмической функции",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "График проходит через (1;0), ось Oy — вертикальная асимптота.",
      example: String.raw`\(\log_2 1=0\), \(\log_2 x\) определён при \(x>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{\log_a x}=x,\quad x>0`,
      caption: "Основное тождество",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\(2^{\log_2 5}=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\log_a a^x=x`,
      caption: "Логарифм степени основания",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Верно для любого x.",
      example: String.raw`\(\log_2 2^3=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^x=y\Leftrightarrow x=\log_a y,\quad y>0`,
      caption: "Связь показательной и логарифмической функций",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(y>0\).`,
      example: String.raw`\(2^3=8\Leftrightarrow \log_2 8=3\).`,
    },
    {
      t: "theorem",
      title: "Логарифмическая функция как обратная",
      statement: String.raw`Функция \(y=\log_a x\) обратна к \(y=a^x\): её область определения \((0;+\infty)\), множество значений \(\mathbb{R}\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      proof: [
        { t: "p", text: "Показательная функция обратима на всей оси, её множество значений — (0; +∞)." },
        { t: "p", text: "По свойствам обратной функции области определения и значений меняются местами." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Степенные функции \(y=x^2\) и \(y=x^3\)`,
      options: {
        data: [
          { fn: "x^2" },
          { fn: "x^3" },
        ],
        xDomain: [-2, 2],
        yDomain: [-3, 4],
      },
    },
    {
      t: "graph",
      title: String.raw`Показательная и логарифмическая функции \(y=2^x\) и \(y=\log_2 x\)`,
      options: {
        data: [
          { fn: "2^x" },
          { fn: "log(x)/log(2)" },
          { fn: "x" },
        ],
        xDomain: [0.1, 4],
        yDomain: [-3, 5],
      },
    },
    {
      t: "p",
      text: "Степенная, показательная и логарифмическая функции применяются при моделировании роста, распада, сложных процентов и в задачах на сравнение чисел. На графике важно видеть область определения, множество значений и монотонность.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Степенная функция — это x в степени, показательная — степень с переменным показателем, логарифмическая — обратная к показательной.",
    blocks: [
      {
        t: "p",
        text: "График показательной функции проходит через (0;1) и никогда не пересекает ось x. При a > 1 он растёт, при 0 < a < 1 — убывает.",
      },
      {
        t: "p",
        text: "Логарифм — обратная операция: log₂ 8 = 3, потому что 2³ = 8. Область определения логарифма — положительные числа.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\log_2 8\).`,
      steps: [
        {
          text: String.raw`\(8=2^3\).`,
          why: "Представили аргумент степенью основания.",
        },
        {
          text: String.raw`\(\log_2 8=3\).`,
          why: "Определение логарифма.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Сравните \(0{,}5^{0{,}3}\) и \(0{,}5^{0{,}4}\).`,
      steps: [
        {
          text: "Основание 0,5 < 1, функция убывает.",
          why: "Свойство показательной функции.",
        },
        {
          text: String.raw`Так как \(0{,}3<0{,}4\), то \(0{,}5^{0{,}3}>0{,}5^{0{,}4}\).`,
          why: "При убывании большему показателю соответствует меньшее значение.",
        },
      ],
      answer: String.raw`\(0{,}5^{0{,}3}>0{,}5^{0{,}4}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\log_2 5\cdot\log_5 8\).`,
      steps: [
        {
          text: String.raw`\(\log_2 5\cdot\log_5 8=\log_2 8\).`,
          why: "Переход к новому основанию или свойство произведения логарифмов.",
        },
        {
          text: String.raw`\(\log_2 8=3\).`,
          why: "2³ = 8.",
        },
      ],
      answer: "3",
    },
  ],

  problems: [
    {
      id: "fpe-1",
      statement: String.raw`Вычислите \(\log_2 8\).`,
      hints: [
        String.raw`\(8=2^3\).`,
        "Логарифм — показатель степени.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 8=3.` },
      ],
    },
    {
      id: "fpe-2",
      statement: String.raw`Вычислите \(2^5\).`,
      hints: [
        "Это произведение пяти двоек.",
        "2 · 2 · 2 · 2 · 2.",
      ],
      answer: "32",
      check: ["32"],
      solution: [
        { t: "formula", latex: String.raw`2^5=32.` },
      ],
    },
    {
      id: "fpe-3",
      statement: String.raw`Вычислите \(\sqrt{25}\).`,
      hints: [
        "Ищем число, квадрат которого равен 25.",
        "5² = 25.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt{25}=5.` },
      ],
    },
    {
      id: "fpe-4",
      statement: String.raw`Вычислите \(\log_3 81\).`,
      hints: [
        String.raw`\(81=3^4\).`,
        "Логарифм — показатель степени.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\log_3 81=4.` },
      ],
    },
    {
      id: "fpe-5",
      statement: String.raw`Что больше: \(2^{0{,}3}\) или \(2^{0{,}4}\)?`,
      hints: [
        "Основание 2 > 1.",
        "Функция возрастает.",
      ],
      answer: String.raw`\(2^{0{,}4}\)`,
      check: ["2^0.4", "2^{0.4}", "2^0,4"],
      solution: [
        { t: "p", text: "Основание 2 > 1, функция возрастает; 0,4 > 0,3, значит 2^0,4 больше." },
      ],
    },
    {
      id: "fpe-6",
      statement: String.raw`Что больше: \(0{,}5^{0{,}3}\) или \(0{,}5^{0{,}4}\)?`,
      hints: [
        "Основание 0,5 < 1.",
        "Функция убывает.",
      ],
      answer: String.raw`\(0{,}5^{0{,}3}\)`,
      check: ["0.5^0.3", "0,5^0,3", "0.5^{0.3}"],
      solution: [
        { t: "p", text: "Основание 0,5 < 1, функция убывает; большему показателю соответствует меньшее значение." },
      ],
    },
    {
      id: "fpe-7",
      statement: String.raw`Вычислите \(\log_2 5+\log_2\frac85\).`,
      hints: [
        "Сумма логарифмов — логарифм произведения.",
        String.raw`\(\log_2(5\cdot\frac85)\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\log_2 5+\log_2\frac85=\log_2 8=3.` },
      ],
    },
    {
      id: "fpe-8",
      statement: String.raw`Вычислите \(\log_3 4\cdot\log_4 27\).`,
      hints: [
        "Используйте переход к новому основанию.",
        String.raw`\(\log_3 4\cdot\log_4 27=\log_3 27\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\log_3 4\cdot\log_4 27=\log_3 27=3.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают ограничение основания логарифма: a > 0 и a ≠ 1.",
    String.raw`Считают, что \(a^x\) может быть отрицательным; на самом деле \(a^x>0\).`,
    "Путают области определения показательной и логарифмической функций.",
    String.raw`Считают, что \(y=\log_a x\) определён при \(x\ge0\); на самом деле при \(x>0\).`,
    "Путают монотонность: при 0 < a < 1 функция убывает, а знак неравенства меняется.",
    "Не учитывают ограничение для корня чётной степени; для y = √x область определения x ≥ 0.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Функция", "Свойства"],
    rows: [
      ["Степенная", String.raw`\(y=x^p\)`],
      ["Корень", String.raw`\(y=\sqrt x\), \(D=E=[0;+\infty)\)`],
      ["Обратная пропорциональность", String.raw`\(y=\frac1x\), \(x\ne0\)`],
      ["Показательная", String.raw`\(y=a^x\), \(D=\mathbb{R}\), \(E=(0;+\infty)\)`],
      ["Логарифмическая", String.raw`\(y=\log_a x\), \(D=(0;+\infty)\), \(E=\mathbb{R}\)`],
      ["a > 1", String.raw`\(a^x\) и \(\log_a x\) возрастают`],
      ["0 < a < 1", String.raw`\(a^x\) и \(\log_a x\) убывают`],
      ["Связь", String.raw`\(a^x=y\Leftrightarrow x=\log_a y\)`],
    ],
  },

  cards: [
    {
      id: "fpe-card-1",
      front: "Какова область определения показательной функции?",
      back: "Все действительные числа.",
    },
    {
      id: "fpe-card-2",
      front: "Какова область определения логарифма log_a x?",
      back: "x > 0; a > 0, a ≠ 1.",
    },
    {
      id: "fpe-card-3",
      front: "Показательная функция y = 2^x возрастает или убывает?",
      back: "Возрастает, так как 2 > 1.",
    },
  ],

  related: ["math-pow-properties", "math-log-def", "math-func-def"],
};
