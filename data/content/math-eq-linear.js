/* ============================================================
   Тема «Линейные уравнения».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-linear",

  theory: [
    { t: "h", text: "Уравнение и его корень" },
    {
      t: "definition",
      term: "Уравнение",
      text: "Равенство с неизвестным, которое нужно найти.",
    },
    {
      t: "definition",
      term: "Корень уравнения",
      text: "Значение неизвестного, при котором уравнение обращается в верное числовое равенство.",
    },
    {
      t: "definition",
      term: "Равносильные уравнения",
      text: "Уравнения, имеющие одни и те же корни (или не имеющие корней).",
    },
    {
      t: "definition",
      term: "Линейное уравнение",
      text: String.raw`Уравнение вида \(ax+b=0\), где \(a\ne0\), или уравнение, которое сводится к этому виду.`,
    },
    { t: "h", text: "Уравнение ax = b" },
    {
      t: "formula",
      latex: String.raw`ax=b`,
      caption: "Простейшее линейное уравнение",
      variables: String.raw`\(a,b\) — числа, \(x\) — неизвестное.`,
      conditions: String.raw`При \(a\ne0\) решение единственно: \(x=\frac ba\).`,
      example: String.raw`\(3x=15\Rightarrow x=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax+b=0\Rightarrow x=-\frac ba,\quad a\ne0`,
      caption: "Линейное уравнение в стандартном виде",
      variables: String.raw`\(a\ne0\), \(b\) — числа.`,
      conditions: "Переносим b вправо и делим на a.",
      example: String.raw`\(2x-6=0\Rightarrow x=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`0\cdot x=b\Rightarrow \varnothing\ (b\ne0),\quad x\in\mathbb{R}\ (b=0)`,
      caption: "Случай a = 0",
      variables: String.raw`\(b\) — число.`,
      conditions: String.raw`Если \(b\ne0\), корней нет; если \(b=0\), подходит любое x.`,
      example: String.raw`\(0\cdot x=7\) — нет корней; \(0\cdot x=0\) — любое x.`,
    },
    {
      t: "theorem",
      title: "Решение уравнения ax = b",
      statement: String.raw`Уравнение \(ax=b\): при \(a\ne0\) имеет единственный корень \(x=\frac ba\); при \(a=0\), \(b\ne0\) не имеет корней; при \(a=0\), \(b=0\) имеет бесконечно много решений.`,
      conditions: String.raw`\(a,b\) — числа.`,
      proof: [
        { t: "p", text: String.raw`Если \(a\ne0\), разделим обе части на \(a\): \(x=\frac ba\).` },
        { t: "p", text: String.raw`Если \(a=0\), уравнение принимает вид \(0=b\). При \(b\ne0\) это неверное равенство, при \(b=0\) — верное при любом x.` },
      ],
    },
    { t: "h", text: "Равносильные преобразования" },
    {
      t: "formula",
      latex: String.raw`A=B\Leftrightarrow A+C=B+C`,
      caption: "Прибавление одного и того же выражения",
      variables: String.raw`\(A,B,C\) — выражения с переменной.`,
      conditions: String.raw`Выражение \(C\) должно быть определено на допустимых значениях.`,
      example: String.raw`\(x-3=5\Leftrightarrow x-3+3=5+3\Leftrightarrow x=8\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=B\Leftrightarrow kA=kB,\quad k\ne0`,
      caption: "Умножение на ненулевое число",
      variables: String.raw`\(A,B\) — выражения, \(k\ne0\).`,
      conditions: String.raw`\(k\ne0\); умножение на 0 не является равносильным преобразованием.`,
      example: String.raw`\(\frac x2=3\Leftrightarrow x=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=B\Leftrightarrow \frac AC=\frac BC,\quad C\ne0`,
      caption: "Деление на ненулевое выражение",
      variables: String.raw`\(A,B,C\) — выражения.`,
      conditions: String.raw`\(C\ne0\); проверяем допустимые значения.`,
      example: String.raw`\(2x=8\Leftrightarrow x=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac AB=\frac CD\Leftrightarrow AD=BC`,
      caption: "Свойство пропорции",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{2}=\frac{3}{4}\Leftrightarrow 4x=6\Leftrightarrow x=1{,}5\).`,
    },
    { t: "h", text: "Скобки и дроби" },
    {
      t: "formula",
      latex: String.raw`\frac{x}{c}=d\Leftrightarrow x=cd,\quad c\ne0`,
      caption: "Уравнение с дробью",
      variables: String.raw`\(c\ne0\), \(d\) — число.`,
      conditions: String.raw`\(c\ne0\).`,
      example: String.raw`\(\frac{x}{4}=5\Leftrightarrow x=20\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab x=c\Leftrightarrow x=\frac{bc}{a},\quad a\ne0`,
      caption: "Коэффициент-дробь",
      variables: String.raw`\(a\ne0\), \(b\ne0\), \(c\) — число.`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(\frac23x=4\Leftrightarrow x=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`a(x+b)=c\Leftrightarrow x=\frac ca-b,\quad a\ne0`,
      caption: "Уравнение со скобками",
      variables: String.raw`\(a\ne0\), \(b,c\) — числа.`,
      conditions: "Сначала раскрывают скобки или делят обе части на a.",
      example: String.raw`\(2(x+3)=10\Leftrightarrow x=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{x}{a}+\frac{x}{b}=c\Leftrightarrow x=\frac{abc}{a+b}`,
      caption: "Сумма дробей с неизвестным в числителе",
      variables: String.raw`\(a\ne0\), \(b\ne0\), \(a+b\ne0\).`,
      conditions: String.raw`\(a\ne0\), \(b\ne0\), \(a+b\ne0\).`,
      example: String.raw`\(\frac{x}{2}+\frac{x}{3}=5\Leftrightarrow x=6\).`,
    },
    {
      t: "theorem",
      title: "Равносильные преобразования уравнений",
      statement: String.raw`Если к обеим частям уравнения прибавить одно и то же выражение или умножить (разделить) обе части на одно и то же ненулевое число, получится равносильное уравнение на области его определения.`,
      conditions: "Выражения должны быть определены на рассматриваемой области.",
      proof: [
        { t: "p", text: String.raw`Пусть \(A=B\) — верное равенство при некотором x. Прибавим к обеим частям одно и то же число C: получим \(A+C=B+C\).` },
        { t: "p", text: String.raw`Обратно, из \(A+C=B+C\) вычитанием C получаем \(A=B\).` },
        { t: "p", text: String.raw`Умножение на ненулевое k обратимо делением на k; деление на ненулевое C обратимо умножением на C.` },
      ],
    },
    { t: "h", text: "Линейные уравнения с параметром" },
    {
      t: "p",
      text: "Если в уравнении есть параметр a, уравнение решают в зависимости от его значения. Приводят уравнение к виду ax = b, а затем разбирают случаи: a ≠ 0, a = 0 и b ≠ 0, a = 0 и b = 0.",
    },
    {
      t: "graph",
      title: String.raw`График \(y=2x-4\): корень уравнения \(2x-4=0\)`,
      options: {
        data: [
          { fn: "2*x-4" },
          { points: [[2, 0]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-2, 6],
        yDomain: [-8, 8],
      },
    },
    {
      t: "p",
      text: "Линейные уравнения применяются в задачах на движение, проценты, работу и смеси. Алгоритм: раскрыть скобки, избавиться от знаменателей, собрать неизвестные в одной части, числа — в другой, разделить на коэффициент.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Линейное уравнение — это равенство, в котором неизвестное встречается в первой степени.",
    blocks: [
      {
        t: "p",
        text: "Главная идея: делать с обеими частями одно и то же действие, чтобы неизвестное осталось с одной стороны.",
      },
      {
        t: "p",
        text: "Если коэффициент при x оказался нулём, а справа стоит не число 0, решений нет. Если и слева, и справа нули, решений бесконечно много.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(3x-7=8\).`,
      steps: [
        {
          text: String.raw`Перенесём −7 вправо: \(3x=15\).`,
          why: "При переносе через знак равенства знак меняется.",
        },
        {
          text: String.raw`Разделим на 3: \(x=5\).`,
          why: "Делим обе части на коэффициент при x.",
        },
      ],
      answer: "5",
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(\frac{x}{2}+\frac{x}{3}=5\).`,
      steps: [
        {
          text: "Умножим обе части на 6.",
          why: "Общий знаменатель 6.",
        },
        {
          text: String.raw`\(3x+2x=30\).`,
          why: "После умножения на 6 дроби исчезают.",
        },
        {
          text: String.raw`\(5x=30\), \(x=6\).`,
          why: "Привели подобные и разделили на 5.",
        },
      ],
      answer: "6",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(ax-3=x+2\) относительно x.`,
      steps: [
        {
          text: String.raw`Перенесём x влево, числа вправо: \(ax-x=5\).`,
          why: "Группируем неизвестные и известные.",
        },
        {
          text: String.raw`\((a-1)x=5\).`,
          why: "Вынесли x за скобки.",
        },
        {
          text: String.raw`Если \(a\ne1\), \(x=\frac{5}{a-1}\); если \(a=1\), получаем \(0=5\), решений нет.`,
          why: "Разобрали случаи по коэффициенту при x.",
        },
      ],
      answer: String.raw`\(x=\frac{5}{a-1}\) при \(a\ne1\); при \(a=1\) решений нет`,
    },
  ],

  problems: [
    {
      id: "lin-1",
      statement: String.raw`Решите уравнение \(5x-12=3\).`,
      hints: [
        "Перенесите −12 вправо.",
        String.raw`\(5x=15\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`5x=15\Rightarrow x=3.` },
      ],
    },
    {
      id: "lin-2",
      statement: String.raw`Решите уравнение \(\frac{x}{2}+\frac{x}{5}=7\).`,
      hints: [
        "Умножьте обе части на 10.",
        String.raw`\(5x+2x=70\).`,
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x}{2}+\frac{x}{5}=7\Rightarrow 5x+2x=70\Rightarrow 7x=70\Rightarrow x=10.` },
      ],
    },
    {
      id: "lin-3",
      statement: String.raw`Решите уравнение \(3(x-2)=2(x+5)\).`,
      hints: [
        "Раскройте скобки.",
        String.raw`\(3x-6=2x+10\).`,
      ],
      answer: "16",
      check: ["16"],
      solution: [
        { t: "formula", latex: String.raw`3x-6=2x+10\Rightarrow x=16.` },
      ],
    },
    {
      id: "lin-4",
      statement: String.raw`Решите уравнение \(\frac{2x-1}{3}=5\).`,
      hints: [
        "Умножьте обе части на 3.",
        String.raw`\(2x-1=15\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`\frac{2x-1}{3}=5\Rightarrow 2x-1=15\Rightarrow x=8.` },
      ],
    },
    {
      id: "lin-5",
      statement: String.raw`Решите уравнение \(0\cdot x=7\).`,
      hints: [
        "Слева всегда 0.",
        "Равенство 0 = 7 неверно.",
      ],
      answer: "Решений нет",
      check: ["нет", "нет решений", "решений нет"],
      solution: [
        { t: "p", text: "При любом x слева 0, а справа 7; верного равенства не получается. Решений нет." },
      ],
    },
    {
      id: "lin-6",
      statement: String.raw`Решите уравнение \(0\cdot x=0\).`,
      hints: [
        "Слева всегда 0.",
        "Равенство 0 = 0 верно при любом x.",
      ],
      answer: String.raw`\(x\in\mathbb{R}\)`,
      check: ["x∈r", "любое", "любое число", "все числа", "r"],
      solution: [
        { t: "p", text: "Равенство 0 = 0 верно при любом x, поэтому решений бесконечно много." },
      ],
    },
    {
      id: "lin-7",
      statement: String.raw`При каком значении \(a\) уравнение \((a-2)x=3\) не имеет решений?`,
      hints: [
        "Уравнение ax = b не имеет решений при a = 0 и b ≠ 0.",
        String.raw`Нужно \(a-2=0\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "p", text: "При a = 2 получаем 0·x = 3 — решений нет." },
      ],
    },
    {
      id: "lin-8",
      statement: String.raw`При каком значении \(a\) уравнение \(ax-3=x+2\) не имеет решений?`,
      hints: [
        String.raw`Приведите к виду \((a-1)x=5\).`,
        "Нужно, чтобы коэффициент при x был равен нулю, а правая часть — нет.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`ax-3=x+2\Rightarrow (a-1)x=5.` },
        { t: "p", text: "При a = 1 получаем 0 = 5 — решений нет." },
      ],
    },
  ],

  commonMistakes: [
    "Теряют знак при переносе слагаемого из одной части уравнения в другую.",
    "Умножают или делят только одну часть уравнения, а не обе.",
    String.raw`Забывают случай \(a=0\) в уравнении \(ax=b\).`,
    "Не проверяют область допустимых значений знаменателей.",
    "В уравнении с параметром считают, что a всегда не равно нулю.",
    "Сокращают дробь на выражение с переменной, не учитывая, что оно может быть равно нулю.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Простейшее уравнение", String.raw`\(ax=b\), при \(a\ne0\): \(x=\frac ba\)`],
      ["Случай a = 0", String.raw`\(0\cdot x=b\): нет решений при \(b\ne0\), любое x при \(b=0\)`],
      ["Прибавить к обеим частям", String.raw`\(A=B\Leftrightarrow A+C=B+C\)`],
      ["Умножить на k", String.raw`\(A=B\Leftrightarrow kA=kB\), \(k\ne0\)`],
      ["Уравнение с дробью", String.raw`\(\frac{x}{c}=d\Leftrightarrow x=cd\)`],
      ["Скобки", String.raw`\(a(x+b)=c\Leftrightarrow x=\frac ca-b\)`],
      ["Пропорция", String.raw`\(\frac AB=\frac CD\Leftrightarrow AD=BC\)`],
    ],
  },

  cards: [
    {
      id: "lin-card-1",
      front: "Как решить уравнение ax = b?",
      back: "При a ≠ 0: x = b/a; при a = 0 и b ≠ 0 решений нет; при a = b = 0 решений бесконечно много.",
    },
    {
      id: "lin-card-2",
      front: "Какие преобразования уравнений равносильны?",
      back: "Прибавление одного и того же выражения и умножение или деление на одно и то же ненулевое число.",
    },
    {
      id: "lin-card-3",
      front: "Как решать уравнения со скобками?",
      back: "Раскрыть скобки, привести подобные, собрать x в одной части, числа — в другой.",
    },
  ],

  related: ["math-comp-rational", "math-eq-quadratic", "math-numbers-proportions"],
};
