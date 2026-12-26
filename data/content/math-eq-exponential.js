/* ============================================================
   Тема «Показательные уравнения».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-exponential",

  theory: [
    { t: "h", text: "Показательные уравнения" },
    {
      t: "definition",
      term: "Показательное уравнение",
      text: "Уравнение, в котором неизвестное находится в показателе степени.",
    },
    {
      t: "p",
      text: "Основная идея — привести обе части уравнения к степеням с одинаковым основанием, а затем приравнять показатели. Основание должно быть положительным и не равным единице.",
    },
    {
      t: "formula",
      latex: String.raw`a^{f(x)}=a^{g(x)}\Leftrightarrow f(x)=g(x),\quad a>0,\ a\ne1`,
      caption: "Равенство степеней с одинаковым основанием",
      variables: String.raw`\(a\) — основание, \(f,g\) — выражения.`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      example: String.raw`\(2^{x-1}=8=2^3\Rightarrow x-1=3\Rightarrow x=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^x=b\Leftrightarrow x=\log_a b,\quad b>0`,
      caption: "Показательное уравнение общего вида",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      conditions: String.raw`Если \(b\le0\), решений нет, так как \(a^x>0\).`,
      example: String.raw`\(3^x=9\Leftrightarrow x=\log_3 9=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^x=b,\ b\le0\Rightarrow \varnothing`,
      caption: "Случай отрицательной правой части",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Степень с положительным основанием всегда положительна.",
      example: String.raw`\(2^x=-4\) — решений нет.`,
    },
    { t: "h", text: "Свойства степеней" },
    {
      t: "formula",
      latex: String.raw`a^{x+y}=a^x\cdot a^y`,
      caption: "Произведение степеней",
      variables: String.raw`\(a>0\).`,
      conditions: "При умножении степеней с одинаковым основанием показатели складываются.",
      example: String.raw`\(2^{x+1}=2^x\cdot2\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{x-y}=\frac{a^x}{a^y}`,
      caption: "Частное степеней",
      variables: String.raw`\(a>0\).`,
      conditions: String.raw`\(a^y\ne0\).`,
      example: String.raw`\(2^{x-1}=\frac{2^x}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a^x)^y=a^{xy}`,
      caption: "Степень степени",
      variables: String.raw`\(a>0\).`,
      conditions: "Показатели перемножаются.",
      example: String.raw`\(4^x=(2^2)^x=2^{2x}\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{-x}=\frac{1}{a^x}`,
      caption: "Отрицательный показатель",
      variables: String.raw`\(a>0\).`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(2^{-3}=\frac18\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^0=1`,
      caption: "Нулевая степень",
      variables: String.raw`\(a>0\).`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(5^0=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`(ab)^x=a^x b^x`,
      caption: "Степень произведения",
      variables: String.raw`\(a>0\), \(b>0\).`,
      conditions: "Основания положительны.",
      example: String.raw`\(2^x\cdot5^x=10^x\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{f(x)}>0,\quad a>0`,
      caption: "Положительность степени",
      variables: String.raw`\(a>0\).`,
      conditions: "Степень с положительным основанием положительна при любом показателе.",
      example: String.raw`\(3^{x^2}>0\) при любом x.`,
    },
    {
      t: "formula",
      latex: String.raw`t=a^{f(x)}>0`,
      caption: "Замена переменной",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`Новая переменная \(t\) положительна; корни \(t\le0\) отбрасывают.`,
      example: String.raw`В уравнении \(4^x-3\cdot2^x+2=0\): \(t=2^x>0\), \(t^2-3t+2=0\).`,
    },
    {
      t: "theorem",
      title: "Равносильность при одинаковом основании",
      statement: String.raw`Для \(a>0\), \(a\ne1\): \(a^{f(x)}=a^{g(x)}\Leftrightarrow f(x)=g(x)\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      proof: [
        { t: "p", text: String.raw`Функция \(y=a^t\) при \(a>0\), \(a\ne1\) строго монотонна, поэтому каждое значение она принимает ровно один раз.` },
        { t: "p", text: String.raw`Если \(f(x)=g(x)\), то степени равны. Обратно, равенство \(a^{f(x)}=a^{g(x)}\) при указанных основаниях возможно только при \(f(x)=g(x)\).` },
      ],
    },
    {
      t: "theorem",
      title: "Решение уравнения a^x = b",
      statement: String.raw`При \(a>0\), \(a\ne1\) и \(b>0\) уравнение \(a^x=b\) имеет единственный корень \(x=\log_a b\). При \(b\le0\) решений нет.`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      proof: [
        { t: "p", text: String.raw`По определению логарифма \(a^{\log_a b}=b\), значит \(x=\log_a b\) — корень.` },
        { t: "p", text: String.raw`Единственность следует из строгой монотонности показательной функции.` },
        { t: "p", text: String.raw`При \(b\le0\) решений нет, поскольку \(a^x>0\) для любого x.` },
      ],
    },
    {
      t: "graph",
      title: String.raw`График \(y=2^x\) и прямая \(y=8\)`,
      options: {
        data: [
          { fn: "2^x" },
          { points: [[3, 8]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-2, 4],
        yDomain: [-1, 10],
      },
    },
    {
      t: "olist",
      items: [
        "Привести обе части к степеням с одинаковым основанием.",
        "Приравнять показатели (при a > 0, a ≠ 1).",
        "Если это невозможно, применить замену переменной t = a^{f(x)} > 0.",
        "Проверить корни по условию t > 0 и по смыслу исходного уравнения.",
      ],
    },
    {
      t: "p",
      text: "Показательные уравнения применяются в задачах на рост, распад, сложные проценты и процессы, где величина меняется в геометрической прогрессии.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Показательное уравнение — это уравнение, где неизвестное стоит в показателе степени.",
    blocks: [
      {
        t: "p",
        text: "Если удаётся записать обе части как степени с одинаковым основанием, показатели можно приравнять. Например, 2^x = 8 = 2³, значит x = 3.",
      },
      {
        t: "p",
        text: "Если одинаковое основание не получается, вводят замену t = a^{f(x)}. При этом помнят, что t > 0.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(2^{x-1}=8\).`,
      steps: [
        {
          text: String.raw`\(8=2^3\), поэтому \(2^{x-1}=2^3\).`,
          why: "Привели к одинаковому основанию.",
        },
        {
          text: String.raw`\(x-1=3\Rightarrow x=4\).`,
          why: "Приравняли показатели.",
        },
      ],
      answer: "4",
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(4^x-3\cdot2^x+2=0\).`,
      steps: [
        {
          text: String.raw`\(4^x=(2^2)^x=(2^x)^2\).`,
          why: "Свойство степени степени.",
        },
        {
          text: String.raw`Замена \(t=2^x>0\): \(t^2-3t+2=0\).`,
          why: "Свели к квадратному уравнению.",
        },
        {
          text: String.raw`\(t=1\) или \(t=2\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`\(2^x=1\Rightarrow x=0\); \(2^x=2\Rightarrow x=1\).`,
          why: "Вернулись к исходной переменной.",
        },
      ],
      answer: "0; 1",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(2^{x+2}+2^x=10\).`,
      steps: [
        {
          text: String.raw`\(2^{x+2}=4\cdot2^x\).`,
          why: "Свойство степеней.",
        },
        {
          text: String.raw`\(2^x(4+1)=10\), то есть \(5\cdot2^x=10\).`,
          why: "Вынесли общий множитель 2^x.",
        },
        {
          text: String.raw`\(2^x=2\Rightarrow x=1\).`,
          why: "Разделили на 5 и приравняли показатели.",
        },
      ],
      answer: "1",
    },
  ],

  problems: [
    {
      id: "eqe-1",
      statement: String.raw`Решите уравнение \(2^x=16\).`,
      hints: [
        String.raw`\(16=2^4\).`,
        "Приравняйте показатели.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`2^x=2^4\Rightarrow x=4.` },
      ],
    },
    {
      id: "eqe-2",
      statement: String.raw`Решите уравнение \(2^x=-4\).`,
      hints: [
        "Степень с положительным основанием положительна.",
        "Отрицательного значения быть не может.",
      ],
      answer: "Решений нет",
      check: ["нет", "решений нет", "нет решений"],
      solution: [
        { t: "p", text: "При любом x значение 2^x положительно, поэтому уравнение 2^x = −4 не имеет решений." },
      ],
    },
    {
      id: "eqe-3",
      statement: String.raw`Решите уравнение \(3^x=\frac19\).`,
      hints: [
        String.raw`\(\frac19=3^{-2}\).`,
        "Приравняйте показатели.",
      ],
      answer: "−2",
      check: ["-2", "−2"],
      solution: [
        { t: "formula", latex: String.raw`3^x=3^{-2}\Rightarrow x=-2.` },
      ],
    },
    {
      id: "eqe-4",
      statement: String.raw`Решите уравнение \(5^{2x-1}=25\).`,
      hints: [
        String.raw`\(25=5^2\).`,
        String.raw`\(2x-1=2\).`,
      ],
      answer: String.raw`\(\frac32\)`,
      check: ["3/2", "1.5", "1,5"],
      solution: [
        { t: "formula", latex: String.raw`5^{2x-1}=5^2\Rightarrow 2x-1=2\Rightarrow x=\frac32.` },
      ],
    },
    {
      id: "eqe-5",
      statement: String.raw`Решите уравнение \(4^x-5\cdot2^x+4=0\).`,
      hints: [
        String.raw`\(4^x=(2^x)^2\).`,
        String.raw`Замена \(t=2^x>0\).`,
      ],
      answer: "0; 2",
      check: ["0,2", "0; 2", "0 и 2", "2, 0", "2; 0"],
      solution: [
        { t: "formula", latex: String.raw`t=2^x>0,\quad t^2-5t+4=0\Rightarrow t=1,\ t=4.` },
        { t: "formula", latex: String.raw`2^x=1\Rightarrow x=0;\quad 2^x=4\Rightarrow x=2.` },
      ],
    },
    {
      id: "eqe-6",
      statement: String.raw`Решите уравнение \(2^{x+1}+2^x=12\).`,
      hints: [
        String.raw`\(2^{x+1}=2\cdot2^x\).`,
        String.raw`Вынесите \(2^x\) за скобки.`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`2^x(2+1)=12\Rightarrow 2^x=4\Rightarrow x=2.` },
      ],
    },
    {
      id: "eqe-7",
      statement: String.raw`Решите уравнение \(9^x-4\cdot3^x+3=0\).`,
      hints: [
        String.raw`\(9^x=(3^x)^2\).`,
        String.raw`Замена \(t=3^x>0\).`,
      ],
      answer: "0; 1",
      check: ["0,1", "0; 1", "0 и 1", "1, 0", "1; 0"],
      solution: [
        { t: "formula", latex: String.raw`t=3^x>0,\quad t^2-4t+3=0\Rightarrow t=1,\ t=3.` },
        { t: "formula", latex: String.raw`3^x=1\Rightarrow x=0;\quad 3^x=3\Rightarrow x=1.` },
      ],
    },
    {
      id: "eqe-8",
      statement: String.raw`Решите уравнение \(2^x\cdot5^x=100\).`,
      hints: [
        String.raw`\(2^x\cdot5^x=10^x\).`,
        String.raw`\(100=10^2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`10^x=10^2\Rightarrow x=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Приравнивают показатели при разных основаниях.",
    String.raw`Забывают, что \(a^x>0\); уравнение \(a^x=b\) при \(b\le0\) не имеет решений.`,
    String.raw`При замене \(t=a^{f(x)}\) забывают условие \(t>0\) и оставляют отрицательные корни.`,
    "Неверно выносят общий множитель: берут наибольший показатель вместо наименьшего.",
    String.raw`Путают \(a^{x+y}=a^x a^y\) с \(a^{x+y}=a^x+a^y\).`,
    String.raw`Не проверяют, что основание степени \(a>0\) и \(a\ne1\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Одинаковое основание", String.raw`\(a^{f}=a^{g}\Leftrightarrow f=g\)`],
      ["Общий вид", String.raw`\(a^x=b\Leftrightarrow x=\log_a b\), \(b>0\)`],
      ["Нет решений", String.raw`\(a^x=b\) при \(b\le0\)`],
      ["Произведение", String.raw`\(a^{x+y}=a^x a^y\)`],
      ["Степень степени", String.raw`\((a^x)^y=a^{xy}\)`],
      ["Замена", String.raw`\(t=a^{f(x)}>0\)`],
      ["Нулевая степень", String.raw`\(a^0=1\)`],
    ],
  },

  cards: [
    {
      id: "eqe-card-1",
      front: "Как решить a^x = a^y?",
      back: "При a > 0, a ≠ 1: x = y.",
    },
    {
      id: "eqe-card-2",
      front: "Чему равно a^x при положительном основании?",
      back: "Всегда больше нуля.",
    },
    {
      id: "eqe-card-3",
      front: "Какое условие для замены t = a^{f(x)}?",
      back: "t > 0.",
    },
  ],

  related: ["math-pow-properties", "math-log-def", "math-eq-logarithmic"],
};
