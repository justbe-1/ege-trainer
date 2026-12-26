/* ============================================================
   Тема «Квадратные уравнения».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-quadratic",

  theory: [
    { t: "h", text: "Квадратное уравнение" },
    {
      t: "definition",
      term: "Квадратное уравнение",
      text: String.raw`Уравнение вида \(ax^2+bx+c=0\), где \(a\ne0\).`,
    },
    {
      t: "definition",
      term: "Неполное квадратное уравнение",
      text: "Квадратное уравнение, в котором b = 0, c = 0 или оба коэффициента равны нулю.",
    },
    {
      t: "definition",
      term: "Приведённое квадратное уравнение",
      text: String.raw`Квадратное уравнение вида \(x^2+px+q=0\), где старший коэффициент равен 1.`,
    },
    {
      t: "formula",
      latex: String.raw`ax^2+bx+c=0,\quad a\ne0`,
      caption: "Общий вид квадратного уравнения",
      variables: String.raw`\(a,b,c\) — числа, \(x\) — неизвестное.`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(2x^2-3x+1=0\).`,
    },
    { t: "h", text: "Неполные квадратные уравнения" },
    {
      t: "formula",
      latex: String.raw`ax^2+c=0\Rightarrow x^2=-\frac ca`,
      caption: "Уравнение без линейного члена",
      variables: String.raw`\(a\ne0\).`,
      conditions: String.raw`Если \(-\frac ca\ge0\), два корня \(x=\pm\sqrt{-\frac ca}\); если \(-\frac ca<0\), действительных корней нет.`,
      example: String.raw`\(2x^2-8=0\Rightarrow x^2=4\Rightarrow x=\pm2\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax^2+bx=0\Leftrightarrow x(ax+b)=0`,
      caption: "Уравнение без свободного члена",
      variables: String.raw`\(a\ne0\).`,
      conditions: String.raw`\(x=0\) или \(x=-\frac ba\).`,
      example: String.raw`\(x^2-5x=0\Rightarrow x=0\) или \(x=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax^2=0\Leftrightarrow x=0`,
      caption: "Уравнение только со старшим членом",
      variables: String.raw`\(a\ne0\).`,
      conditions: "Единственный корень кратности 2.",
      example: String.raw`\(3x^2=0\Rightarrow x=0\).`,
    },
    { t: "h", text: "Дискриминант и формула корней" },
    {
      t: "formula",
      latex: String.raw`D=b^2-4ac`,
      caption: "Дискриминант",
      variables: String.raw`\(a,b,c\) — коэффициенты уравнения.`,
      conditions: "Определяет число действительных корней.",
      example: String.raw`Для \(x^2-5x+6=0\): \(D=25-24=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`x_{1,2}=\frac{-b\pm\sqrt D}{2a},\quad D\ge0`,
      caption: "Формула корней",
      variables: String.raw`\(a\ne0\), \(D=b^2-4ac\).`,
      conditions: String.raw`При \(D\ge0\); при \(D<0\) действительных корней нет.`,
      example: String.raw`\(x^2-5x+6=0\): \(x_{1,2}=\frac{5\pm1}{2}\), корни 2 и 3.`,
    },
    {
      t: "formula",
      latex: String.raw`D=0\Rightarrow x=-\frac{b}{2a},\qquad D<0\Rightarrow x\in\varnothing`,
      caption: "Число корней",
      variables: String.raw`\(a\ne0\).`,
      conditions: "При D = 0 корень один; при D < 0 действительных корней нет.",
      example: String.raw`\(x^2-6x+9=0\): \(D=0\), корень 3.`,
    },
    {
      t: "formula",
      latex: String.raw`x^2+px+q=0\Rightarrow x_{1,2}=-\frac p2\pm\sqrt{\frac{p^2}{4}-q}`,
      caption: "Формула для приведённого уравнения",
      variables: String.raw`\(p,q\) — числа.`,
      conditions: String.raw`\(\frac{p^2}{4}-q\ge0\); если выражение под корнем отрицательно, действительных корней нет.`,
      example: String.raw`\(x^2-5x+6=0\Rightarrow x_{1,2}=\frac52\pm\frac12\), корни 2 и 3.`,
    },
    {
      t: "theorem",
      title: "Формула корней квадратного уравнения",
      statement: String.raw`При \(a\ne0\) и \(D=b^2-4ac\ge0\) корни уравнения \(ax^2+bx+c=0\) равны \(x_{1,2}=\frac{-b\pm\sqrt D}{2a}\). Если \(D<0\), действительных корней нет.`,
      conditions: String.raw`\(a\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Разделим уравнение на \(a\ne0\): \(x^2+\frac ba x+\frac ca=0\).` },
        { t: "p", text: String.raw`Выделим полный квадрат: \(\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}=\frac{D}{4a^2}\).` },
        { t: "p", text: String.raw`При \(D<0\) правая часть отрицательна, а квадрат неотрицателен — корней нет.` },
        { t: "p", text: String.raw`При \(D\ge0\): \(x+\frac{b}{2a}=\pm\frac{\sqrt D}{2a}\) (знак ± учитывает знак a), откуда \(x_{1,2}=\frac{-b\pm\sqrt D}{2a}\).` },
      ],
    },
    { t: "h", text: "Теорема Виета" },
    {
      t: "formula",
      latex: String.raw`x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca`,
      caption: "Теорема Виета",
      variables: String.raw`\(x_1,x_2\) — корни \(ax^2+bx+c=0\), \(a\ne0\).`,
      conditions: String.raw`При \(D\ge0\); для приведённого \(x^2+px+q=0\): \(x_1+x_2=-p\), \(x_1x_2=q\).`,
      example: String.raw`\(x^2-5x+6=0\): сумма корней 5, произведение 6.`,
    },
    {
      t: "theorem",
      title: "Теорема Виета",
      statement: String.raw`Если \(x_1,x_2\) — корни уравнения \(ax^2+bx+c=0\) (\(a\ne0\)), то \(x_1+x_2=-\frac ba\), \(x_1x_2=\frac ca\).`,
      conditions: String.raw`\(a\ne0\), \(D\ge0\).`,
      proof: [
        { t: "p", text: String.raw`По формуле корней: \(x_1=\frac{-b+\sqrt D}{2a}\), \(x_2=\frac{-b-\sqrt D}{2a}\).` },
        { t: "formula", latex: String.raw`x_1+x_2=\frac{-2b}{2a}=-\frac ba.` },
        { t: "formula", latex: String.raw`x_1x_2=\frac{(-b)^2-D}{4a^2}=\frac{4ac}{4a^2}=\frac ca.` },
      ],
    },
    { t: "h", text: "Разложение квадратного трёхчлена" },
    {
      t: "formula",
      latex: String.raw`ax^2+bx+c=a(x-x_1)(x-x_2)`,
      caption: "Разложение на множители",
      variables: String.raw`\(x_1,x_2\) — корни квадратного трёхчлена.`,
      conditions: String.raw`\(a\ne0\), \(D\ge0\).`,
      example: String.raw`\(x^2-5x+6=(x-2)(x-3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`D=0\Rightarrow ax^2+bx+c=a(x-x_0)^2`,
      caption: "Разложение при одном корне",
      variables: String.raw`\(x_0=-\frac{b}{2a}\).`,
      conditions: String.raw`\(D=0\).`,
      example: String.raw`\(x^2+6x+9=(x+3)^2\).`,
    },
    {
      t: "theorem",
      title: "Разложение квадратного трёхчлена на множители",
      statement: String.raw`Если \(x_1,x_2\) — корни \(ax^2+bx+c\), то \(ax^2+bx+c=a(x-x_1)(x-x_2)\).`,
      conditions: String.raw`\(a\ne0\), \(D\ge0\).`,
      proof: [
        { t: "p", text: String.raw`По теореме Виета: \(b=-a(x_1+x_2)\), \(c=ax_1x_2\).` },
        { t: "formula", latex: String.raw`ax^2+bx+c=a\left(x^2-(x_1+x_2)x+x_1x_2\right)=a(x-x_1)(x-x_2).` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Парабола \(y=x^2-5x+6\) и корни уравнения`,
      options: {
        data: [
          { fn: "x^2-5*x+6" },
          { points: [[2, 0], [3, 0]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-1, 6],
        yDomain: [-2, 8],
      },
    },
    {
      t: "p",
      text: "Квадратные уравнения применяются для нахождения корней, разложения выражений на множители, решения задач на движение и площадь, а также в геометрических задачах. При решении полезно сначала проверить, не является ли уравнение неполным.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Квадратное уравнение — это уравнение с x², где старший коэффициент не равен нулю.",
    blocks: [
      {
        t: "p",
        text: "Дискриминант D = b² − 4ac подсказывает число корней: D > 0 — два, D = 0 — один, D < 0 — действительных корней нет.",
      },
      {
        t: "p",
        text: "Если уравнение неполное, его решают без дискриминанта: выносят x за скобки или переносят число вправо.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(x^2-5x+6=0\).`,
      steps: [
        {
          text: String.raw`Разложим на множители: \(x^2-5x+6=(x-2)(x-3)\).`,
          why: "Подобрали числа, сумма которых 5, произведение 6.",
        },
        {
          text: String.raw`\((x-2)(x-3)=0\Rightarrow x=2\) или \(x=3\).`,
          why: "Произведение равно нулю, если хотя бы один множитель равен нулю.",
        },
      ],
      answer: "2; 3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(2x^2-7x+3=0\).`,
      steps: [
        {
          text: String.raw`\(D=(-7)^2-4\cdot2\cdot3=49-24=25\).`,
          why: "Вычислили дискриминант.",
        },
        {
          text: String.raw`\(x_{1,2}=\frac{7\pm5}{4}\).`,
          why: "Подставили в формулу корней.",
        },
        {
          text: String.raw`\(x_1=3\), \(x_2=\frac12\).`,
          why: "Получили два корня.",
        },
      ],
      answer: String.raw`\(3\); \(\frac12\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`При каком значении \(a\) уравнение \(x^2-4x+a=0\) имеет ровно один корень?`,
      steps: [
        {
          text: String.raw`Один корень при \(D=0\).`,
          why: "Квадратное уравнение имеет единственный корень, если дискриминант равен нулю.",
        },
        {
          text: String.raw`\(D=16-4a\).`,
          why: "Подставили коэффициенты.",
        },
        {
          text: String.raw`\(16-4a=0\Rightarrow a=4\).`,
          why: "Решили уравнение относительно a.",
        },
      ],
      answer: "4",
    },
  ],

  problems: [
    {
      id: "qe-1",
      statement: String.raw`Решите уравнение \(x^2-7x+10=0\).`,
      hints: [
        "Подберите два числа с суммой 7 и произведением 10.",
        "Это 2 и 5.",
      ],
      answer: "2; 5",
      check: ["2,5", "2; 5", "2 и 5", "2, 5"],
      solution: [
        { t: "formula", latex: String.raw`x^2-7x+10=(x-2)(x-5)=0\Rightarrow x=2,\ x=5.` },
      ],
    },
    {
      id: "qe-2",
      statement: String.raw`Решите уравнение \(3x^2-12=0\).`,
      hints: [
        "Разделите обе части на 3.",
        String.raw`\(x^2=4\).`,
      ],
      answer: String.raw`\(\pm2\)`,
      check: ["±2", "+-2", "-2,2", "2, -2", "2; -2", "2 и -2"],
      solution: [
        { t: "formula", latex: String.raw`3x^2=12\Rightarrow x^2=4\Rightarrow x=\pm2.` },
      ],
    },
    {
      id: "qe-3",
      statement: String.raw`Решите уравнение \(x^2+4x=0\).`,
      hints: [
        "Вынесите x за скобки.",
        String.raw`\(x(x+4)=0\).`,
      ],
      answer: "0; −4",
      check: ["0,-4", "0; -4", "0 и -4", "-4, 0", "-4; 0", "0 -4"],
      solution: [
        { t: "formula", latex: String.raw`x(x+4)=0\Rightarrow x=0,\ x=-4.` },
      ],
    },
    {
      id: "qe-4",
      statement: String.raw`Решите уравнение \(2x^2-8x=0\).`,
      hints: [
        "Вынесите 2x за скобки.",
        String.raw`\(2x(x-4)=0\).`,
      ],
      answer: "0; 4",
      check: ["0,4", "0; 4", "0 и 4", "4, 0", "4; 0"],
      solution: [
        { t: "formula", latex: String.raw`2x(x-4)=0\Rightarrow x=0,\ x=4.` },
      ],
    },
    {
      id: "qe-5",
      statement: String.raw`Решите уравнение \(2x^2-5x+2=0\).`,
      hints: [
        String.raw`\(D=25-16=9\).`,
        String.raw`\(x_{1,2}=\frac{5\pm3}{4}\).`,
      ],
      answer: String.raw`\(2\); \(\frac12\)`,
      check: ["2, 1/2", "2; 0.5", "0.5, 2", "2 и 0,5", "2; 1/2"],
      solution: [
        { t: "formula", latex: String.raw`D=25-16=9,\quad x_{1,2}=\frac{5\pm3}{4}\Rightarrow x_1=2,\ x_2=\frac12.` },
      ],
    },
    {
      id: "qe-6",
      statement: String.raw`Решите уравнение \(x^2+6x+9=0\).`,
      hints: [
        String.raw`\(D=36-36=0\).`,
        "Это квадрат суммы.",
      ],
      answer: "−3",
      check: ["-3", "−3", "x=-3", "x = -3"],
      solution: [
        { t: "formula", latex: String.raw`D=0,\quad x=-\frac{6}{2}=-3.` },
      ],
    },
    {
      id: "qe-7",
      statement: String.raw`Решите уравнение \(x^2+2x+5=0\).`,
      hints: [
        String.raw`\(D=4-20=-16\).`,
        "Дискриминант отрицателен.",
      ],
      answer: "Действительных корней нет",
      check: ["нет", "нет корней", "решений нет", "корней нет"],
      solution: [
        { t: "p", text: String.raw`\(D=-16<0\), поэтому действительных корней нет.` },
      ],
    },
    {
      id: "qe-8",
      statement: String.raw`Один из корней уравнения \(x^2-8x+q=0\) равен 3. Найдите \(q\).`,
      hints: [
        "Сумма корней равна 8.",
        "Второй корень равен 5; произведение равно q.",
      ],
      answer: "15",
      check: ["15"],
      solution: [
        { t: "p", text: "По теореме Виета сумма корней равна 8, значит второй корень 5." },
        { t: "formula", latex: String.raw`q=x_1x_2=3\cdot5=15.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают проверить, что \(a\ne0\); при \(a=0\) уравнение не является квадратным.`,
    "Считают, что при D = 0 корней нет. На самом деле корень один.",
    "Путают знаки в формуле корней: x = (−b ± √D)/(2a).",
    String.raw`Пишут \(D=b^2+4ac\) вместо \(b^2-4ac\).`,
    "Путают коэффициенты в теореме Виета: сумма равна −b/a, произведение c/a.",
    String.raw`Теряют множитель \(a\) при разложении \(ax^2+bx+c\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Квадратное уравнение", String.raw`\(ax^2+bx+c=0\), \(a\ne0\)`],
      ["Дискриминант", String.raw`\(D=b^2-4ac\)`],
      ["Корни", String.raw`\(x_{1,2}=\frac{-b\pm\sqrt D}{2a}\), \(D\ge0\)`],
      ["Один корень", String.raw`\(D=0\): \(x=-\frac{b}{2a}\)`],
      ["Нет корней", String.raw`\(D<0\)`],
      ["Общий вид", String.raw`\(ax^2+bx+c=a(x-x_1)(x-x_2)\)`],
      ["Приведённое", String.raw`\(x^2+px+q=0\): \(x_{1,2}=-\frac p2\pm\sqrt{\frac{p^2}{4}-q}\)`],
      ["Теорема Виета", String.raw`\(x_1+x_2=-\frac ba\), \(x_1x_2=\frac ca\)`],
      ["Неполные случаи", String.raw`\(ax^2+c=0\), \(ax^2+bx=0\), \(ax^2=0\)`],
    ],
  },

  cards: [
    {
      id: "qe-card-1",
      front: "Чему равен дискриминант квадратного уравнения?",
      back: "D = b² − 4ac.",
    },
    {
      id: "qe-card-2",
      front: "Сколько корней при D = 0?",
      back: "Один корень x = −b / (2a).",
    },
    {
      id: "qe-card-3",
      front: "Теорема Виета?",
      back: "x₁ + x₂ = −b/a, x₁x₂ = c/a.",
    },
  ],

  related: ["math-comp-short-mult", "math-expressions-factoring", "math-eq-rational"],
};
