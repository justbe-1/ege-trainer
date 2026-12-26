/* ============================================================
   Тема «Обратная функция».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-inverse",

  theory: [
    { t: "h", text: "Обратная функция" },
    {
      t: "definition",
      term: "Обратимая функция",
      text: "Функция, которая каждому значению из множества значений ставит в соответствие ровно один аргумент.",
    },
    {
      t: "definition",
      term: "Обратная функция",
      text: String.raw`Функция \(f^{-1}\), для которой \(f^{-1}(f(x))=x\) и \(f(f^{-1}(y))=y\).`,
    },
    {
      t: "formula",
      latex: String.raw`f^{-1}(f(x))=x`,
      caption: "Первое свойство взаимно обратных функций",
      variables: String.raw`\(x\in D(f)\).`,
      conditions: "f и f⁻¹ взаимно обратны.",
      example: String.raw`\(f(x)=2x+1\): \(f^{-1}(f(x))=\frac{2x+1-1}{2}=x\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(f^{-1}(y))=y`,
      caption: "Второе свойство взаимно обратных функций",
      variables: String.raw`\(y\in E(f)\).`,
      conditions: "f и f⁻¹ взаимно обратны.",
      example: String.raw`\(f^{-1}(y)=\frac{y-1}{2}\), \(f(f^{-1}(y))=y\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(f^{-1})=E(f)`,
      caption: "Область определения обратной функции",
      variables: String.raw`\(D,E\) — области.`,
      conditions: "Область определения обратной функции равна множеству значений исходной.",
      example: String.raw`Для \(y=x^2\) на \([0;+\infty)\): \(D(f^{-1})=[0;+\infty)\).`,
    },
    {
      t: "formula",
      latex: String.raw`E(f^{-1})=D(f)`,
      caption: "Множество значений обратной функции",
      variables: String.raw`\(D,E\) — области.`,
      conditions: "Множество значений обратной функции равно области определения исходной.",
      example: String.raw`Для \(y=x^2\) на \([0;+\infty)\): \(E(f^{-1})=[0;+\infty)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a;b)\in G_f\Leftrightarrow (b;a)\in G_{f^{-1}}`,
      caption: "Симметрия графиков",
      variables: String.raw`\(G_f,G_{f^{-1}}\) — графики.`,
      conditions: "Графики симметричны относительно прямой y = x.",
      example: String.raw`Точка (2;5) на графике f даёт точку (5;2) на графике f⁻¹.`,
    },
    {
      t: "formula",
      latex: String.raw`f(x_1)=f(x_2)\Rightarrow x_1=x_2`,
      caption: "Условие обратимости",
      variables: String.raw`\(x_1,x_2\in D(f)\).`,
      conditions: "Функция должна быть инъективной: разным x — разные y.",
      example: String.raw`\(y=x^2\) на \([0;+\infty)\) обратима, на \(\mathbb{R}\) — нет.`,
    },
    {
      t: "formula",
      latex: String.raw`(f\uparrow\ \vee\ f\downarrow)\Rightarrow\exists f^{-1}`,
      caption: "Достаточное условие",
      variables: String.raw`\(f\) — функция.`,
      conditions: "Строго монотонная функция обратима.",
      example: String.raw`\(y=2^x\) строго возрастает, поэтому имеет обратную \(\log_2 x\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=kx+b,\ k\ne0\Rightarrow x=\frac{y-b}{k}`,
      caption: "Обратная к линейной функции",
      variables: String.raw`\(k\ne0\).`,
      conditions: "Линейная функция с k ≠ 0 обратима.",
      example: String.raw`\(y=2x+3\Rightarrow x=\frac{y-3}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=x^2,\ x\ge0\Rightarrow x=\sqrt y`,
      caption: "Обратная к квадратичной на [0; +∞)",
      variables: String.raw`\(y\ge0\).`,
      conditions: "Ограничение x ≥ 0 делает функцию обратимой.",
      example: String.raw`\(y=x^2,\ x\ge0\Rightarrow f^{-1}(x)=\sqrt x\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=a^x\Rightarrow x=\log_a y`,
      caption: "Обратная к показательной",
      variables: String.raw`\(a>0\), \(a\ne1\), \(y>0\).`,
      conditions: "Показательная функция обратима на всей оси.",
      example: String.raw`\(y=2^x\Rightarrow x=\log_2 y\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=\sin x,\ x\in\left[-\frac\pi2;\frac\pi2\right]\Rightarrow x=\arcsin y`,
      caption: "Обратная к синусу на промежутке",
      variables: String.raw`\(x\in[-\frac\pi2;\frac\pi2]\).`,
      conditions: "На этом промежутке синус строго возрастает.",
      example: String.raw`\(\sin\frac\pi6=\frac12\Rightarrow\arcsin\frac12=\frac\pi6\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=\tan x,\ x\in\left(-\frac\pi2;\frac\pi2\right)\Rightarrow x=\operatorname{arctg} y`,
      caption: "Обратная к тангенсу",
      variables: String.raw`\(x\in(-\frac\pi2;\frac\pi2)\).`,
      conditions: "Тангенс на этом промежутке строго возрастает.",
      example: String.raw`\(\tan\frac\pi4=1\Rightarrow\operatorname{arctg}1=\frac\pi4\).`,
    },
    {
      t: "theorem",
      title: "Обратимость строго монотонной функции",
      statement: "Если функция строго монотонна на области определения, то она обратима.",
      conditions: "Функция строго возрастает или строго убывает.",
      proof: [
        { t: "p", text: "При строгой монотонности разным значениям аргумента соответствуют разные значения функции." },
        { t: "p", text: "Значит, по каждому значению y можно восстановить единственный x, то есть существует обратная функция." },
      ],
    },
    {
      t: "theorem",
      title: "Симметрия графиков взаимно обратных функций",
      statement: "Графики f и f⁻¹ симметричны относительно прямой y = x.",
      conditions: "f и f⁻¹ взаимно обратны.",
      proof: [
        { t: "p", text: "Если y = f(x), то x = f⁻¹(y). Точка (x;y) переходит в (y;x)." },
        { t: "p", text: "Точки (x;y) и (y;x) симметричны относительно прямой y = x." },
      ],
    },
    {
      t: "theorem",
      title: "Области определения и значений",
      statement: String.raw`D(f^{-1})=E(f), \(E(f^{-1})=D(f)\).`,
      conditions: "f — обратимая функция.",
      proof: [
        { t: "p", text: String.raw`Аргументы обратной функции — это значения исходной, поэтому \(D(f^{-1})=E(f)\).` },
        { t: "p", text: String.raw`Значения обратной функции — это исходные аргументы, поэтому \(E(f^{-1})=D(f)\).` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=2x+1\) и \(y=\frac{x-1}{2}\)`,
      options: {
        data: [
          { fn: "2*x+1" },
          { fn: "(x-1)/2" },
          { fn: "x" },
        ],
        xDomain: [-3, 3],
        yDomain: [-3, 3],
      },
    },
    {
      t: "p",
      text: "Обратные функции используются при решении уравнений, в логарифмах, обратных тригонометрических функциях и при переходе между прямыми и обратными задачами. График обратной функции получается отражением графика исходной относительно прямой y = x.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Обратная функция возвращает исходный x по известному y.",
    blocks: [
      {
        t: "p",
        text: "Если f превращает 2 в 5, то f⁻¹ превращает 5 обратно в 2. Поэтому области определения и значений меняются местами.",
      },
      {
        t: "p",
        text: "Обратная функция существует, если разные x дают разные y. Строго монотонные функции обладают этим свойством.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите функцию, обратную к \(y=2x+3\).`,
      steps: [
        {
          text: String.raw`Выразим x: \(y-3=2x\).`,
          why: "Решаем уравнение относительно x.",
        },
        {
          text: String.raw`\(x=\frac{y-3}{2}\).`,
          why: "Разделили на 2.",
        },
        {
          text: String.raw`Меняем обозначения: \(f^{-1}(x)=\frac{x-3}{2}\).`,
          why: "Аргумент обратной функции обычно обозначают x.",
        },
      ],
      answer: String.raw`\(f^{-1}(x)=\frac{x-3}{2}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите функцию, обратную к \(y=x^2\) на промежутке \([0;+\infty)\).`,
      steps: [
        {
          text: "На [0; +∞) функция возрастает, поэтому обратима.",
          why: "Проверка условия обратимости.",
        },
        {
          text: String.raw`\(x=\sqrt y\).`,
          why: "Извлекли корень; x ≥ 0.",
        },
        {
          text: String.raw`\(f^{-1}(x)=\sqrt x\), \(D(f^{-1})=[0;+\infty)\).`,
          why: "Поменяли обозначения.",
        },
      ],
      answer: String.raw`\(f^{-1}(x)=\sqrt x\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите функцию, обратную к \(f(x)=x^2-4x+5\) на промежутке \([2;+\infty)\).`,
      steps: [
        {
          text: String.raw`\(f(x)=(x-2)^2+1\).`,
          why: "Выделили полный квадрат.",
        },
        {
          text: String.raw`\(y-1=(x-2)^2\).`,
          why: "Выразим x.",
        },
        {
          text: String.raw`Так как \(x\ge2\): \(x=2+\sqrt{y-1}\).`,
          why: "Выбрали плюс из-за ограничения x ≥ 2.",
        },
        {
          text: String.raw`\(f^{-1}(x)=2+\sqrt{x-1}\).`,
          why: "Поменяли обозначения.",
        },
      ],
      answer: String.raw`\(f^{-1}(x)=2+\sqrt{x-1}\)`,
    },
  ],

  problems: [
    {
      id: "finv-1",
      statement: String.raw`Найдите функцию, обратную к \(y=3x-2\).`,
      hints: [
        String.raw`Выразите x из уравнения \(y=3x-2\).`,
        String.raw`\(x=\frac{y+2}{3}\).`,
      ],
      answer: String.raw`\(f^{-1}(x)=\frac{x+2}{3}\)`,
      check: ["(x+2)/3", "(x+2)/3", "y=(x+2)/3", "f^-1(x)=(x+2)/3"],
      solution: [
        { t: "formula", latex: String.raw`y=3x-2\Rightarrow x=\frac{y+2}{3}\Rightarrow f^{-1}(x)=\frac{x+2}{3}.` },
      ],
    },
    {
      id: "finv-2",
      statement: String.raw`Найдите функцию, обратную к \(y=\frac{x+1}{2}\).`,
      hints: [
        String.raw`Выразите x: \(2y=x+1\).`,
        String.raw`\(x=2y-1\).`,
      ],
      answer: String.raw`\(f^{-1}(x)=2x-1\)`,
      check: ["2x-1", "2x−1", "f^-1(x)=2x-1"],
      solution: [
        { t: "formula", latex: String.raw`y=\frac{x+1}{2}\Rightarrow x=2y-1\Rightarrow f^{-1}(x)=2x-1.` },
      ],
    },
    {
      id: "finv-3",
      statement: String.raw`Найдите функцию, обратную к \(y=x^2\) на промежутке \([0;+\infty)\).`,
      hints: [
        "Функция возрастает на [0; +∞).",
        String.raw`\(x=\sqrt y\).`,
      ],
      answer: String.raw`\(f^{-1}(x)=\sqrt x\)`,
      check: ["sqrt(x)", "√x", "f^-1(x)=sqrt(x)", "y=√x"],
      solution: [
        { t: "formula", latex: String.raw`y=x^2,\ x\ge0\Rightarrow x=\sqrt y\Rightarrow f^{-1}(x)=\sqrt x.` },
      ],
    },
    {
      id: "finv-4",
      statement: String.raw`Найдите функцию, обратную к \(y=2^x\).`,
      hints: [
        "Показательная функция обратима на всей оси.",
        String.raw`Выразите x через логарифм.`,
      ],
      answer: String.raw`\(f^{-1}(x)=\log_2 x\)`,
      check: ["log_2x", "log2x", "log_2 x", "f^-1(x)=log_2 x"],
      solution: [
        { t: "formula", latex: String.raw`y=2^x\Rightarrow x=\log_2 y\Rightarrow f^{-1}(x)=\log_2 x.` },
      ],
    },
    {
      id: "finv-5",
      statement: String.raw`Найдите функцию, обратную к \(y=\log_2 x\).`,
      hints: [
        "Логарифмическая функция обратима.",
        String.raw`Выразите x через степень.`,
      ],
      answer: String.raw`\(f^{-1}(x)=2^x\)`,
      check: ["2^x", "2^x", "f^-1(x)=2^x"],
      solution: [
        { t: "formula", latex: String.raw`y=\log_2 x\Rightarrow x=2^y\Rightarrow f^{-1}(x)=2^x.` },
      ],
    },
    {
      id: "finv-6",
      statement: String.raw`Известно, что \(f(x)=4x-1\). Найдите \(f^{-1}(7)\).`,
      hints: [
        "Найдите формулу обратной функции.",
        String.raw`\(f^{-1}(x)=\frac{x+1}{4}\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`f^{-1}(7)=\frac{7+1}{4}=2.` },
      ],
    },
    {
      id: "finv-7",
      statement: String.raw`Найдите функцию, обратную к \(y=x^2-2x\) на промежутке \([1;+\infty)\).`,
      hints: [
        String.raw`\(x^2-2x=(x-1)^2-1\).`,
        String.raw`\(x=1+\sqrt{y+1}\).`,
      ],
      answer: String.raw`\(f^{-1}(x)=1+\sqrt{x+1}\)`,
      check: ["1+sqrt(x+1)", "1+√(x+1)", "1+sqrt(x+1)", "f^-1(x)=1+√(x+1)"],
      solution: [
        { t: "formula", latex: String.raw`y=(x-1)^2-1\Rightarrow x=1+\sqrt{y+1}\Rightarrow f^{-1}(x)=1+\sqrt{x+1}.` },
      ],
    },
    {
      id: "finv-8",
      statement: String.raw`Найдите функцию, обратную к \(y=\sqrt{x+1}\).`,
      hints: [
        "Область определения: x ≥ −1.",
        String.raw`\(y\ge0\), поэтому \(x=y^2-1\).`,
      ],
      answer: String.raw`\(f^{-1}(x)=x^2-1,\ x\ge0\)`,
      check: ["x^2-1", "x²−1", "f^-1(x)=x^2-1", "x^2-1, x>=0"],
      solution: [
        { t: "formula", latex: String.raw`y=\sqrt{x+1}\Rightarrow y\ge0,\ x=y^2-1\Rightarrow f^{-1}(x)=x^2-1,\ x\ge0.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что обратная функция существует всегда; нужна обратимость.",
    "Не ограничивают область определения для x², sin x и других необратимых на всей оси функций.",
    String.raw`Путают \(f^{-1}(x)\) с \(\frac{1}{f(x)}\).`,
    "Не меняют местами область определения и множество значений.",
    "Строят график обратной функции без отражения относительно y = x.",
    "Не проверяют, что f(f⁻¹(x)) = x и f⁻¹(f(x)) = x.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Обратная функция", String.raw`\(f^{-1}(f(x))=x\)`],
      ["Обратная функция", String.raw`\(f(f^{-1}(y))=y\)`],
      ["Области", String.raw`\(D(f^{-1})=E(f)\), \(E(f^{-1})=D(f)\)`],
      ["Графики", "Симметричны относительно y = x"],
      ["Условие", "Строго монотонная функция обратима"],
      ["Линейная", String.raw`\(y=kx+b\Rightarrow x=\frac{y-b}{k}\)`],
      ["Показательная", String.raw`\(y=a^x\Rightarrow x=\log_a y\)`],
      ["Осторожно", String.raw`\(f^{-1}\ne\frac1f\)`],
    ],
  },

  cards: [
    {
      id: "finv-card-1",
      front: "Что означает f⁻¹?",
      back: "Функция, обратная к f: возвращает x по значению f(x).",
    },
    {
      id: "finv-card-2",
      front: "Как связаны области определения и значений f и f⁻¹?",
      back: "D(f⁻¹) = E(f), E(f⁻¹) = D(f).",
    },
    {
      id: "finv-card-3",
      front: "Как расположены графики f и f⁻¹?",
      back: "Симметричны относительно прямой y = x.",
    },
  ],

  related: ["math-func-def", "math-func-properties", "math-log-def"],
};
