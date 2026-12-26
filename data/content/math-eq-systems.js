/* ============================================================
   Тема «Системы уравнений».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-systems",

  theory: [
    { t: "h", text: "Системы уравнений" },
    {
      t: "definition",
      term: "Система уравнений",
      text: "Несколько уравнений, для которых нужно найти общие решения, то есть значения переменных, удовлетворяющие всем уравнениям одновременно.",
    },
    {
      t: "definition",
      term: "Решение системы",
      text: "Набор значений переменных, при подстановке которых каждое уравнение системы становится верным равенством.",
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}a_1x+b_1y=c_1,\\a_2x+b_2y=c_2.\end{cases}`,
      caption: "Система двух линейных уравнений",
      variables: String.raw`\(a_1,a_2,b_1,b_2,c_1,c_2\) — числа, \(x,y\) — переменные.`,
      conditions: "Методы решения: подстановка, сложение, графический.",
      example: String.raw`\(\begin{cases}x+y=10,\\x-y=2.\end{cases}\)`,
    },
    { t: "h", text: "Метод подстановки" },
    {
      t: "p",
      text: "Из одного уравнения выражают одну переменную через другую и подставляют это выражение в оставшееся уравнение. Получается уравнение с одной переменной.",
    },
    {
      t: "formula",
      latex: String.raw`y=\frac{c_1-a_1x}{b_1},\quad b_1\ne0`,
      caption: "Выражение переменной",
      variables: String.raw`\(b_1\ne0\).`,
      conditions: "После подстановки во второе уравнение получают уравнение относительно x.",
      example: String.raw`Из \(x+y=10\): \(y=10-x\).`,
    },
    {
      t: "theorem",
      title: "Метод подстановки",
      statement: String.raw`Если \(b_1\ne0\), то система \(\begin{cases}a_1x+b_1y=c_1,\\a_2x+b_2y=c_2\end{cases}\) равносильна системе \(\begin{cases}y=\frac{c_1-a_1x}{b_1},\\a_2x+b_2\frac{c_1-a_1x}{b_1}=c_2.\end{cases}\)`,
      conditions: String.raw`\(b_1\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Из первого уравнения при \(b_1\ne0\) однозначно выражается \(y\).` },
        { t: "p", text: String.raw`Подстановка этого выражения во второе уравнение не меняет множество решений: правая и левая части заменяются равными выражениями.` },
      ],
    },
    { t: "h", text: "Метод сложения" },
    {
      t: "p",
      text: "Уравнения умножают на такие числа, чтобы коэффициенты при одной переменной стали противоположными, затем складывают уравнения. Одна переменная исключается.",
    },
    {
      t: "theorem",
      title: "Метод сложения",
      statement: String.raw`Если уравнения системы умножить на ненулевые числа и сложить, получится уравнение-следствие; в сочетании с одним из исходных уравнений новая система равносильна исходной, если преобразование обратимо.`,
      conditions: "Множители не равны нулю; проверка найденных решений обязательна.",
      proof: [
        { t: "p", text: String.raw`Если пара \((x;y)\) удовлетворяет обоим уравнениям, то она удовлетворяет и их линейной комбинации.` },
        { t: "p", text: String.raw`Обратное восстановление требует сохранить одно из исходных уравнений; тогда пара удовлетворяет обоим.` },
      ],
    },
    { t: "h", text: "Формулы Крамера и число решений" },
    {
      t: "formula",
      latex: String.raw`\Delta=a_1b_2-a_2b_1`,
      caption: "Главный определитель",
      variables: String.raw`\(a_1,a_2,b_1,b_2\) — коэффициенты.`,
      conditions: "Определитель системы двух линейных уравнений.",
      example: String.raw`Для \(\begin{cases}x+y=10,\\x-y=2\end{cases}\): \(\Delta=1\cdot(-1)-1\cdot1=-2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta_x=c_1b_2-c_2b_1`,
      caption: "Определитель для x",
      variables: String.raw`\(c_1,c_2,b_1,b_2\) — коэффициенты.`,
      conditions: "Получается заменой первого столбца на свободные члены.",
      example: String.raw`\(\Delta_x=10\cdot(-1)-2\cdot1=-12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta_y=a_1c_2-a_2c_1`,
      caption: "Определитель для y",
      variables: String.raw`\(a_1,a_2,c_1,c_2\) — коэффициенты.`,
      conditions: "Получается заменой второго столбца на свободные члены.",
      example: String.raw`\(\Delta_y=1\cdot2-1\cdot10=-8\).`,
    },
    {
      t: "formula",
      latex: String.raw`x=\frac{\Delta_x}{\Delta},\qquad y=\frac{\Delta_y}{\Delta},\quad \Delta\ne0`,
      caption: "Формулы Крамера",
      variables: String.raw`\(\Delta\ne0\).`,
      conditions: String.raw`При \(\Delta\ne0\) система имеет единственное решение.`,
      example: String.raw`\(\Delta=-2\), \(\Delta_x=-12\), \(\Delta_y=-8\): \(x=6\), \(y=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\ne0`,
      caption: "Единственное решение",
      variables: String.raw`\(\Delta=a_1b_2-a_2b_1\).`,
      conditions: "Прямые пересекаются в одной точке.",
      example: String.raw`\(\begin{cases}x+y=10,\\x-y=2\end{cases}\) имеет решение (6;4).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta=0,\quad (\Delta_x\ne0\ \vee\ \Delta_y\ne0)`,
      caption: "Нет решений",
      variables: String.raw`\(\Delta,\Delta_x,\Delta_y\) — определители.`,
      conditions: "Прямые параллельны и не совпадают.",
      example: String.raw`\(\begin{cases}x+y=1,\\x+y=2.\end{cases}\)`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta=\Delta_x=\Delta_y=0`,
      caption: "Бесконечно много решений",
      variables: String.raw`\(\Delta,\Delta_x,\Delta_y\) — определители.`,
      conditions: "Уравнения задают одну и ту же прямую (при невырожденных коэффициентах).",
      example: String.raw`\(\begin{cases}x+y=1,\\2x+2y=2.\end{cases}\)`,
    },
    { t: "h", text: "Графический метод" },
    {
      t: "formula",
      latex: String.raw`\begin{cases}y=k_1x+b_1,\\y=k_2x+b_2.\end{cases}`,
      caption: "Система в виде функций",
      variables: String.raw`\(k_1,k_2,b_1,b_2\) — числа.`,
      conditions: String.raw`Одна точка пересечения при \(k_1\ne k_2\), нет решений при \(k_1=k_2\), \(b_1\ne b_2\), бесконечно много при совпадении прямых.`,
      example: String.raw`\(y=2x+1\) и \(y=-x+7\) пересекаются в точке (2;5).`,
    },
    {
      t: "graph",
      title: String.raw`Графическое решение системы \(\begin{cases}x+y=10,\\x-y=2\end{cases}\)`,
      options: {
        data: [
          { fn: "10-x" },
          { fn: "x-2" },
          { points: [[6, 4]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [0, 10],
        yDomain: [0, 10],
      },
    },
    {
      t: "p",
      text: "Системы уравнений применяются в задачах на движение, смеси, работу и геометрию. После решения полезна проверка: найденная пара должна удовлетворять каждому уравнению системы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Система — это несколько условий про одни и те же числа.",
    blocks: [
      {
        t: "p",
        text: "В методе подстановки из одного уравнения выражают y через x и подставляют во второе. В методе сложения уравнения складывают так, чтобы одна переменная исчезла.",
      },
      {
        t: "p",
        text: "На графике решение системы — точка пересечения линий. Если линии параллельны, решений нет; если совпадают — их бесконечно много.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите систему \(\begin{cases}x+y=10,\\x-y=2.\end{cases}\)`,
      steps: [
        {
          text: "Сложим уравнения: 2x = 12.",
          why: "Переменная y исключается.",
        },
        {
          text: String.raw`\(x=6\).`,
          why: "Разделили на 2.",
        },
        {
          text: String.raw`\(6+y=10\Rightarrow y=4\).`,
          why: "Подставили x в первое уравнение.",
        },
      ],
      answer: String.raw`\((6;4)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите систему \(\begin{cases}x+y=5,\\xy=6.\end{cases}\)`,
      steps: [
        {
          text: String.raw`\(y=5-x\).`,
          why: "Выразили y из первого уравнения.",
        },
        {
          text: String.raw`\(x(5-x)=6\Rightarrow x^2-5x+6=0\).`,
          why: "Подставили во второе уравнение.",
        },
        {
          text: String.raw`\(x=2\) или \(x=3\). Тогда \(y=3\) или \(y=2\).`,
          why: "Нашли пары (2;3) и (3;2).",
        },
      ],
      answer: String.raw`\((2;3)\), \((3;2)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите систему \(\begin{cases}x+y=7,\\x^2+y^2=25.\end{cases}\)`,
      steps: [
        {
          text: String.raw`\(y=7-x\).`,
          why: "Выразили y.",
        },
        {
          text: String.raw`\(x^2+(7-x)^2=25\).`,
          why: "Подставили во второе уравнение.",
        },
        {
          text: String.raw`\(2x^2-14x+24=0\Rightarrow x^2-7x+12=0\Rightarrow x=3\) или \(x=4\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`Получаем пары (3;4) и (4;3).`,
          why: "Нашли y для каждого x.",
        },
      ],
      answer: String.raw`\((3;4)\), \((4;3)\)`,
    },
  ],

  problems: [
    {
      id: "eqs-1",
      statement: String.raw`Решите систему \(\begin{cases}x+y=8,\\x-y=2.\end{cases}\) Найдите \(x\).`,
      hints: [
        "Сложите уравнения.",
        String.raw`\(2x=10\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`2x=10\Rightarrow x=5.` },
      ],
    },
    {
      id: "eqs-2",
      statement: String.raw`Решите систему \(\begin{cases}2x+y=7,\\x-y=2.\end{cases}\) Найдите \(x\).`,
      hints: [
        "Сложите уравнения.",
        String.raw`\(3x=9\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`3x=9\Rightarrow x=3.` },
      ],
    },
    {
      id: "eqs-3",
      statement: String.raw`Решите систему \(\begin{cases}x+2y=8,\\x-y=2.\end{cases}\) Найдите \(y\).`,
      hints: [
        "Вычтите второе уравнение из первого.",
        String.raw`\(3y=6\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`3y=6\Rightarrow y=2.` },
      ],
    },
    {
      id: "eqs-4",
      statement: String.raw`Решите систему \(\begin{cases}3x+2y=12,\\x-2y=0.\end{cases}\) Найдите \(x\).`,
      hints: [
        "Сложите уравнения.",
        String.raw`\(4x=12\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`4x=12\Rightarrow x=3.` },
      ],
    },
    {
      id: "eqs-5",
      statement: String.raw`Решите систему \(\begin{cases}x+y=5,\\xy=6.\end{cases}\) Найдите меньший \(x\).`,
      hints: [
        String.raw`\(y=5-x\).`,
        String.raw`\(x(5-x)=6\Rightarrow x^2-5x+6=0\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`x=2,\ x=3;\quad x_{\min}=2.` },
      ],
    },
    {
      id: "eqs-6",
      statement: String.raw`Решите систему \(\begin{cases}x+y=7,\\x^2+y^2=25.\end{cases}\) Найдите меньший \(x\).`,
      hints: [
        String.raw`\(y=7-x\).`,
        String.raw`\(x^2-7x+12=0\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`x=3,\ x=4;\quad x_{\min}=3.` },
      ],
    },
    {
      id: "eqs-7",
      statement: String.raw`Найдите абсциссу точки пересечения графиков \(y=2x+1\) и \(y=-x+7\).`,
      hints: [
        "Приравняйте правые части.",
        String.raw`\(3x=6\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`2x+1=-x+7\Rightarrow x=2.` },
      ],
    },
    {
      id: "eqs-8",
      statement: "Сумма двух чисел равна 12, а их произведение равно 35. Найдите большее число.",
      hints: [
        "Составьте систему x + y = 12, xy = 35.",
        "Корни уравнения t² − 12t + 35 = 0.",
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "p", text: "Числа являются корнями уравнения t² − 12t + 35 = 0, то есть 5 и 7. Большее число — 7." },
      ],
    },
  ],

  commonMistakes: [
    "Складывают уравнения, не согласовав коэффициенты, и не исключают переменную.",
    "При умножении уравнения на число забывают умножить свободный член.",
    "При подстановке теряют второе уравнение или забывают проверить оба условия.",
    "Не проверяют найденную пару подстановкой в исходную систему.",
    "Путают случаи числа решений: параллельные прямые и совпадающие прямые.",
    "Ошибаются в знаках определителей при использовании формул Крамера.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Метод подстановки", String.raw`Выразить одну переменную через другую и подставить`],
      ["Метод сложения", String.raw`Умножить уравнения и сложить, исключив переменную`],
      ["Определитель", String.raw`\(\Delta=a_1b_2-a_2b_1\)`],
      ["Крамер", String.raw`\(x=\frac{\Delta_x}{\Delta}\), \(y=\frac{\Delta_y}{\Delta}\)`],
      ["Единственное решение", String.raw`\(\Delta\ne0\)`],
      ["Нет решений", String.raw`\(\Delta=0\), хотя бы один из \(\Delta_x,\Delta_y\) не нуль`],
      ["Бесконечно много", String.raw`\(\Delta=\Delta_x=\Delta_y=0\)`],
      ["Графически", "Точки пересечения графиков"],
    ],
  },

  cards: [
    {
      id: "eqs-card-1",
      front: "Какие методы решения систем уравнений вы знаете?",
      back: "Подстановка, сложение, графический, формулы Крамера.",
    },
    {
      id: "eqs-card-2",
      front: "Когда система двух линейных уравнений имеет единственное решение?",
      back: "Когда главный определитель не равен нулю.",
    },
    {
      id: "eqs-card-3",
      front: "Что означает графическое решение системы?",
      back: "Найти точки пересечения графиков уравнений.",
    },
  ],

  related: ["math-eq-linear", "math-eq-quadratic", "math-eq-substitution"],
};
