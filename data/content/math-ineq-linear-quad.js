/* ============================================================
   Тема «Линейные и квадратные неравенства».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-linear-quad",

  theory: [
    { t: "h", text: "Неравенства" },
    {
      t: "definition",
      term: "Неравенство",
      text: "Утверждение, сравнивающее два выражения с помощью знаков >, <, ≥ или ≤.",
    },
    {
      t: "definition",
      term: "Решение неравенства",
      text: "Значение переменной, при котором неравенство становится верным.",
    },
    {
      t: "definition",
      term: "Равносильные неравенства",
      text: "Неравенства с одинаковым множеством решений.",
    },
    {
      t: "p",
      text: "При решении неравенств выполняют те же преобразования, что и в уравнениях, но при умножении или делении на отрицательное число знак неравенства меняется на противоположный.",
    },
    { t: "h", text: "Линейные неравенства" },
    {
      t: "formula",
      latex: String.raw`ax>b,\ a>0\Rightarrow x>\frac ba`,
      caption: "Линейное неравенство при a > 0",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: String.raw`\(a>0\); знак не меняется.`,
      example: String.raw`\(2x>6\Rightarrow x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax>b,\ a<0\Rightarrow x<\frac ba`,
      caption: "Линейное неравенство при a < 0",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: String.raw`\(a<0\); знак меняется на противоположный.`,
      example: String.raw`\(-2x>6\Rightarrow x<-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax<b,\ a>0\Rightarrow x<\frac ba`,
      caption: "Линейное неравенство со знаком <",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: String.raw`\(a>0\).`,
      example: String.raw`\(3x<12\Rightarrow x<4\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax<b,\ a<0\Rightarrow x>\frac ba`,
      caption: "Линейное неравенство со знаком < при a < 0",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: String.raw`\(a<0\); знак меняется.`,
      example: String.raw`\(-x<3\Rightarrow x>-3\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax\ge b,\ a>0\Rightarrow x\ge\frac ba`,
      caption: "Нестрогое неравенство при a > 0",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: String.raw`\(a>0\); точка x = b/a включена.`,
      example: String.raw`\(2x\ge6\Rightarrow x\ge3\).`,
    },
    {
      t: "formula",
      latex: String.raw`ax\ge b,\ a<0\Rightarrow x\le\frac ba`,
      caption: "Нестрогое неравенство при a < 0",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: String.raw`\(a<0\); знак меняется, точка включена.`,
      example: String.raw`\(-2x\ge6\Rightarrow x\le-3\).`,
    },
    {
      t: "theorem",
      title: "Смена знака неравенства",
      statement: String.raw`Если обе части неравенства умножить или разделить на одно и то же отрицательное число, знак неравенства меняется на противоположный.`,
      conditions: "Число не равно нулю.",
      proof: [
        { t: "p", text: String.raw`Пусть \(A>B\). Умножим на \(-1\): положение чисел на числовой прямой относительно нуля меняется на противоположное, поэтому \(-A<-B\).` },
        { t: "p", text: String.raw`Аналогично для деления на отрицательное число.` },
      ],
    },
    { t: "h", text: "Квадратные неравенства" },
    {
      t: "formula",
      latex: String.raw`ax^2+bx+c=a(x-x_1)(x-x_2),\quad D>0`,
      caption: "Разложение квадратного трёхчлена",
      variables: String.raw`\(x_1,x_2\) — корни, \(a\ne0\).`,
      conditions: String.raw`\(D>0\).`,
      example: String.raw`\(x^2-5x+6=(x-2)(x-3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2<a^2\Leftrightarrow -a<x<a,\quad a>0`,
      caption: "Простейшее квадратное неравенство",
      variables: String.raw`\(a>0\).`,
      conditions: String.raw`\(x^2-a^2=(x-a)(x+a)<0\).`,
      example: String.raw`\(x^2<9\Leftrightarrow -3<x<3\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2>a^2\Leftrightarrow x<-a\ \vee\ x>a,\quad a>0`,
      caption: "Второе простейшее квадратное неравенство",
      variables: String.raw`\(a>0\).`,
      conditions: String.raw`\(x^2-a^2>0\).`,
      example: String.raw`\(x^2>9\Leftrightarrow x<-3\ \vee\ x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`D>0,\ a>0:\ ax^2+bx+c>0\Leftrightarrow x<x_1\ \vee\ x>x_2`,
      caption: "Знак квадратного трёхчлена вне корней",
      variables: String.raw`\(x_1<x_2\) — корни.`,
      conditions: String.raw`\(a>0\); при \(a<0\) знак противоположен.`,
      example: String.raw`\(x^2-5x+6>0\Leftrightarrow x<2\ \vee\ x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`D>0,\ a>0:\ ax^2+bx+c<0\Leftrightarrow x_1<x<x_2`,
      caption: "Знак квадратного трёхчлена между корнями",
      variables: String.raw`\(x_1<x_2\) — корни.`,
      conditions: String.raw`\(a>0\); при \(a<0\) знак противоположен.`,
      example: String.raw`\(x^2-5x+6<0\Leftrightarrow 2<x<3\).`,
    },
    {
      t: "formula",
      latex: String.raw`D<0\Rightarrow \operatorname{sign}(ax^2+bx+c)=\operatorname{sign}(a)`,
      caption: "Случай отрицательного дискриминанта",
      variables: String.raw`\(a\ne0\).`,
      conditions: "Трёхчлен не меняет знак и совпадает по знаку с коэффициентом a.",
      example: String.raw`\(x^2+2x+5>0\) при всех x, так как \(a=1>0\), \(D<0\).`,
    },
    {
      t: "formula",
      latex: String.raw`D=0\Rightarrow ax^2+bx+c=a(x-x_0)^2`,
      caption: "Случай нулевого дискриминанта",
      variables: String.raw`\(x_0=-\frac{b}{2a}\).`,
      conditions: "Квадратный трёхчлен неотрицателен при a > 0 и неположителен при a < 0.",
      example: String.raw`\(x^2-6x+9=(x-3)^2\).`,
    },
    {
      t: "theorem",
      title: "Знак квадратного трёхчлена",
      statement: String.raw`При \(D>0\) и \(a>0\) трёхчлен \(ax^2+bx+c\) положителен вне отрезка между корнями и отрицателен между корнями. При \(a<0\) знаки противоположны.`,
      conditions: String.raw`\(a\ne0\), \(D>0\), \(x_1<x_2\) — корни.`,
      proof: [
        { t: "p", text: String.raw`По разложению \(ax^2+bx+c=a(x-x_1)(x-x_2)\).` },
        { t: "p", text: String.raw`При \(a>0\): вне \([x_1;x_2]\) оба множителя одного знака, произведение положительно; внутри — разных знаков, произведение отрицательно.` },
        { t: "p", text: "При a < 0 все знаки меняются на противоположные." },
      ],
    },
    {
      t: "theorem",
      title: "Случаи D ≤ 0",
      statement: String.raw`При \(D<0\) квадратный трёхчлен имеет знак коэффициента a при всех x. При \(D=0\) он равен \(a(x-x_0)^2\) и меняет знак только в точке \(x_0\).`,
      conditions: String.raw`\(a\ne0\).`,
      proof: [
        { t: "p", text: String.raw`При \(D<0\) квадратный трёхчлен нельзя разложить на действительные линейные множители, а его график не пересекает ось Ox.` },
        { t: "p", text: String.raw`При \(D=0\) трёхчлен является полным квадратом \(a(x-x_0)^2\).` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Парабола \(y=x^2-5x+6\) и её знаки`,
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
      text: "При решении квадратного неравенства находят корни трёхчлена, рисуют параболу или определяют знаки на промежутках. Если корней нет, ориентируются на коэффициент a; если один корень, учитывают касание оси.",
    },
    {
      t: "p",
      text: "Неравенства применяются при нахождении области определения, решении задач с ограничениями и в методе интервалов. На число в ответе обращайте внимание: строгое неравенство не включает концы, нестрогое — включает.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Неравенство решается почти как уравнение, но знак неравенства зависит от коэффициента.",
    blocks: [
      {
        t: "p",
        text: "Если умножить или разделить обе части на отрицательное число, знак неравенства меняется на противоположный. Например, −x > −3 превращается в x < 3.",
      },
      {
        t: "p",
        text: "Для квадратного неравенства смотрят на параболу: если ветви вверх, выражение положительно вне корней и отрицательно между ними.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите неравенство \(2x-5>3\).`,
      steps: [
        {
          text: String.raw`\(2x>8\).`,
          why: "Перенесли −5 вправо.",
        },
        {
          text: String.raw`\(x>4\).`,
          why: "Разделили на положительное число 2.",
        },
      ],
      answer: String.raw`\((4;+\infty)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите неравенство \(x^2-5x+6\le0\).`,
      steps: [
        {
          text: String.raw`\(x^2-5x+6=(x-2)(x-3)\).`,
          why: "Нашли корни 2 и 3.",
        },
        {
          text: String.raw`Парабола ветвями вверх, между корнями значения неположительны.`,
          why: "a = 1 > 0.",
        },
        {
          text: String.raw`\(2\le x\le3\).`,
          why: "Неравенство нестрогое, концы включены.",
        },
      ],
      answer: String.raw`\([2;3]\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите неравенство \(x^2+2x+5>0\).`,
      steps: [
        {
          text: String.raw`\(D=4-20=-16<0\).`,
          why: "Дискриминант отрицателен.",
        },
        {
          text: String.raw`\(a=1>0\), значит трёхчлен положителен при всех x.`,
          why: "Случай D < 0.",
        },
      ],
      answer: String.raw`\(x\in\mathbb{R}\)`,
    },
  ],

  problems: [
    {
      id: "inl-1",
      statement: String.raw`Решите неравенство \(3x-7>2\).`,
      hints: [
        String.raw`\(3x>9\).`,
        "Разделите на 3.",
      ],
      answer: String.raw`\(x>3\)`,
      check: ["x>3"],
      solution: [
        { t: "formula", latex: String.raw`3x>9\Rightarrow x>3.` },
      ],
    },
    {
      id: "inl-2",
      statement: String.raw`Решите неравенство \(-2x\ge6\).`,
      hints: [
        "Разделите на −2 и поменяйте знак.",
        String.raw`\(x\le-3\).`,
      ],
      answer: String.raw`\(x\le-3\)`,
      check: ["x<=-3", "x≤-3", "x≤−3", "x<=−3"],
      solution: [
        { t: "formula", latex: String.raw`-2x\ge6\Rightarrow x\le-3.` },
      ],
    },
    {
      id: "inl-3",
      statement: String.raw`Решите неравенство \(5x+1<3x+9\).`,
      hints: [
        String.raw`\(2x<8\).`,
        "Разделите на 2.",
      ],
      answer: String.raw`\(x<4\)`,
      check: ["x<4"],
      solution: [
        { t: "formula", latex: String.raw`2x<8\Rightarrow x<4.` },
      ],
    },
    {
      id: "inl-4",
      statement: String.raw`Решите неравенство \(x^2-7x+10<0\).`,
      hints: [
        "Корни 2 и 5.",
        "Парабола ветвями вверх.",
      ],
      answer: String.raw`\((2;5)\)`,
      check: ["2<x<5", "(2;5)", "2 < x < 5"],
      solution: [
        { t: "formula", latex: String.raw`(x-2)(x-5)<0\Rightarrow 2<x<5.` },
      ],
    },
    {
      id: "inl-5",
      statement: String.raw`Решите неравенство \(x^2-4x+3\ge0\).`,
      hints: [
        "Корни 1 и 3.",
        "Нужны промежутки вне корней.",
      ],
      answer: String.raw`\((-\infty;1]\cup[3;+\infty)\)`,
      check: ["x<=1 or x>=3", "x≤1 или x≥3", "(-inf,1] U [3,inf)", "(-∞;1]∪[3;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`(x-1)(x-3)\ge0\Rightarrow x\le1\ \vee\ x\ge3.` },
      ],
    },
    {
      id: "inl-6",
      statement: String.raw`Решите неравенство \(x^2+4x+4\le0\).`,
      hints: [
        "Это квадрат суммы.",
        String.raw`\((x+2)^2\le0\).`,
      ],
      answer: "−2",
      check: ["-2", "−2", "x=-2", "x = -2"],
      solution: [
        { t: "formula", latex: String.raw`(x+2)^2\le0\Rightarrow x=-2.` },
      ],
    },
    {
      id: "inl-7",
      statement: String.raw`Решите неравенство \(x^2+x+1>0\).`,
      hints: [
        String.raw`\(D=1-4=-3<0\).`,
        String.raw`\(a=1>0\).`,
      ],
      answer: String.raw`\(x\in\mathbb{R}\)`,
      check: ["r", "все x", "любое x", "x∈r", "(-inf;inf)"],
      solution: [
        { t: "p", text: "D < 0 и a > 0, значит трёхчлен положителен при всех x." },
      ],
    },
    {
      id: "inl-8",
      statement: String.raw`Решите неравенство \(-x^2+4x-3>0\).`,
      hints: [
        "Умножьте на −1 и поменяйте знак.",
        String.raw`\(x^2-4x+3<0\).`,
      ],
      answer: String.raw`\((1;3)\)`,
      check: ["1<x<3", "(1;3)", "1 < x < 3"],
      solution: [
        { t: "formula", latex: String.raw`-x^2+4x-3>0\Leftrightarrow x^2-4x+3<0\Leftrightarrow 1<x<3.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают поменять знак неравенства при умножении или делении на отрицательное число.",
    "Путают круглые и квадратные скобки: строгое неравенство не включает концы.",
    String.raw`При \(D<0\) говорят, что решений нет, не учитывая знак коэффициента a.`,
    "Считают, что при D = 0 знак не меняется; на самом деле парабола касается оси.",
    "Путают направление ветвей параболы: при a > 0 ветви вверх, при a < 0 — вниз.",
    "Умножают неравенство на выражение с переменной, не учитывая его знак.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Знак при делении на отрицательное", "Знак неравенства меняется"],
      ["a > 0", String.raw`\(ax>b\Rightarrow x>\frac ba\)`],
      ["a < 0", String.raw`\(ax>b\Rightarrow x<\frac ba\)`],
      ["Квадрат", String.raw`\(x^2<a^2\Leftrightarrow -a<x<a\)`],
      ["Квадрат", String.raw`\(x^2>a^2\Leftrightarrow x<-a\ \vee\ x>a\)`],
      ["D > 0, a > 0", "Положителен вне корней, отрицателен между"],
      ["D < 0", "Знак совпадает со знаком a"],
      ["D = 0", String.raw`\(a(x-x_0)^2\)`],
    ],
  },

  cards: [
    {
      id: "inl-card-1",
      front: "Что происходит со знаком неравенства при умножении на −1?",
      back: "Он меняется на противоположный.",
    },
    {
      id: "inl-card-2",
      front: String.raw`Как решить \(x^2<a^2\) при \(a>0\)?`,
      back: String.raw`\(-a<x<a\).`,
    },
    {
      id: "inl-card-3",
      front: String.raw`Что известно о знаке квадратного трёхчлена при \(D<0\)?`,
      back: "Он совпадает со знаком коэффициента a при всех x.",
    },
  ],

  related: ["math-eq-quadratic", "math-eq-linear", "math-ineq-intervals"],
};
