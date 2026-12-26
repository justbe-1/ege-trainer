/* ============================================================
   Тема «Уравнение касательной».
   Раздел: Производная и исследование функций (математика).
   ============================================================ */

export default {
  id: "math-der-tangent",

  theory: [
    { t: "h", text: "Уравнение касательной" },
    {
      t: "definition",
      term: "Касательная",
      text: "Прямая, касающаяся графика в точке и имеющая в ней тот же угловой коэффициент, что и график.",
    },
    {
      t: "formula",
      latex: String.raw`k=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}=f'(x_0)`,
      caption: "Угловой коэффициент касательной",
      variables: String.raw`\(x_0\) — точка касания.`,
      conditions: "Производная в точке существует.",
      example: String.raw`Для \(y=x^2\) при \(x=1\): \(k=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`k=\tan\alpha`,
      caption: "Угол наклона",
      variables: String.raw`\(\alpha\) — угол между касательной и осью Ox.`,
      conditions: "Касательная не вертикальна.",
      example: String.raw`\(k=1\Rightarrow\alpha=45^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(x_0)+f'(x_0)(x-x_0)`,
      caption: "Уравнение касательной",
      variables: String.raw`\(x_0\) — абсцисса точки касания.`,
      conditions: "Производная существует.",
      example: String.raw`Для \(y=x^2\) в \(x=1\): \(y=2x-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y-y_0=f'(x_0)(x-x_0)`,
      caption: "Уравнение через точку касания",
      variables: String.raw`\(y_0=f(x_0)\).`,
      conditions: "Точка (x₀; y₀) лежит на графике.",
      example: String.raw`\(y-1=2(x-1)\) для \(y=x^2\) в \(x=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(x_0)-\frac1{f'(x_0)}(x-x_0)`,
      caption: "Уравнение нормали",
      variables: String.raw`\(f'(x_0)\ne0\).`,
      conditions: "Нормаль перпендикулярна касательной.",
      example: String.raw`Для \(y=x^2\) в \(x=1\): \(y=-\frac12(x-1)+1\).`,
    },
    {
      t: "formula",
      latex: String.raw`k_n=-\frac1{f'(x_0)}`,
      caption: "Угловой коэффициент нормали",
      variables: String.raw`\(f'(x_0)\ne0\).`,
      conditions: "Нормаль перпендикулярна касательной.",
      example: String.raw`При \(k=2\): \(k_n=-\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`f'(x_0)=0\Rightarrow y=f(x_0)`,
      caption: "Горизонтальная касательная",
      variables: String.raw`\(x_0\) — точка.`,
      conditions: "Касательная параллельна оси Ox.",
      example: String.raw`\(y=x^2\) в \(x=0\): касательная \(y=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=kx+b,\quad k=f'(x_0),\ b=f(x_0)-x_0f'(x_0)`,
      caption: "Касательная в виде y = kx + b",
      variables: String.raw`\(x_0\) — точка касания.`,
      conditions: "Производная существует.",
      example: String.raw`Для \(y=x^2\) в \(x=1\): \(k=2\), \(b=-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(x_0)=x_0f'(x_0)`,
      caption: "Касательная проходит через начало координат",
      variables: String.raw`\(x_0\) — точка касания.`,
      conditions: "Условие прохождения касательной через (0;0).",
      example: String.raw`Для \(y=x^2\): \(x_0^2=2x_0^2\Rightarrow x_0=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{y_1-f(x_0)}{x_1-x_0}=f'(x_0),\quad x_1\ne x_0`,
      caption: "Касательная через заданную точку",
      variables: String.raw`\((x_1;y_1)\) — точка, через которую проходит касательная; \(x_0\) — абсцисса касания.`,
      conditions: String.raw`\(x_1\ne x_0\).`,
      example: String.raw`Для \(y=x^2\) и точки (0;−1): \(\frac{-1-x_0^2}{-x_0}=2x_0\Rightarrow x_0=\pm1\).`,
    },
    {
      t: "theorem",
      title: "Уравнение касательной",
      statement: String.raw`Касательная к графику \(y=f(x)\) в точке \(x_0\) имеет уравнение \(y=f(x_0)+f'(x_0)(x-x_0)\).`,
      conditions: "Производная в точке существует.",
      proof: [
        { t: "p", text: String.raw`Прямая проходит через точку \((x_0;f(x_0))\) и имеет угловой коэффициент \(k=f'(x_0)\).` },
        { t: "p", text: "По уравнению прямой через точку с угловым коэффициентом получаем формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Перпендикулярность нормали и касательной",
      statement: String.raw`Если \(f'(x_0)\ne0\), то угловой коэффициент нормали равен \(-\frac1{f'(x_0)}\), а произведение угловых коэффициентов равно −1.`,
      conditions: String.raw`\(f'(x_0)\ne0\).`,
      proof: [
        { t: "p", text: "Перпендикулярные прямые имеют угловые коэффициенты, произведение которых равно −1." },
        { t: "p", text: "Поэтому k_n = −1 / f'(x₀)." },
      ],
    },
    {
      t: "theorem",
      title: "Касательная как предельное положение секущей",
      statement: "При приближении второй точки к точке касания секущая стремится к касательной, а её угловой коэффициент — к f'(x₀).",
      conditions: "Производная в точке существует.",
      proof: [
        { t: "p", text: "Угловой коэффициент секущей равен (f(x₀+Δx) − f(x₀))/Δx." },
        { t: "p", text: "При Δx → 0 это отношение стремится к f'(x₀)." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Касательная к \(y=x^3-3x\) в точке \(x=2\)`,
      options: {
        data: [
          { fn: "x^3-3*x" },
          { fn: "9*x-16" },
          { points: [[2, 2]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-3, 3],
        yDomain: [-10, 10],
      },
    },
    {
      t: "p",
      text: "Уравнение касательной используется в задачах на геометрический смысл производной, исследование графиков, приближённые вычисления и задачи с параметром. Нормаль полезна в геометрии и физике.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Касательная — прямая, которая в точке касания имеет такой же наклон, как график.",
    blocks: [
      {
        t: "p",
        text: "Чтобы записать уравнение касательной, нужны две вещи: точка касания и производная в этой точке (наклон).",
      },
      {
        t: "p",
        text: "Формула: y = f(x₀) + f'(x₀)(x − x₀). Нормаль — прямая, перпендикулярная касательной.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите уравнение касательной к \(y=x^2\) в точке \(x=1\).`,
      steps: [
        {
          text: String.raw`\(f(1)=1\), \(f'(x)=2x\), \(f'(1)=2\).`,
          why: "Значение и производная.",
        },
        {
          text: String.raw`\(y=1+2(x-1)=2x-1\).`,
          why: "Уравнение касательной.",
        },
      ],
      answer: String.raw`\(y=2x-1\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите уравнение касательной к \(y=\sqrt x\) в точке \(x=4\).`,
      steps: [
        {
          text: String.raw`\(f(4)=2\), \(f'(x)=\frac1{2\sqrt x}\), \(f'(4)=\frac14\).`,
          why: "Значение и производная.",
        },
        {
          text: String.raw`\(y=2+\frac14(x-4)=\frac x4+1\).`,
          why: "Уравнение касательной.",
        },
      ],
      answer: String.raw`\(y=\frac x4+1\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите уравнение касательной к \(y=x^3-3x\) в точке \(x=2\).`,
      steps: [
        {
          text: String.raw`\(f(2)=8-6=2\).`,
          why: "Ордината точки.",
        },
        {
          text: String.raw`\(f'(x)=3x^2-3\), \(f'(2)=9\).`,
          why: "Угловой коэффициент.",
        },
        {
          text: String.raw`\(y=2+9(x-2)=9x-16\).`,
          why: "Уравнение касательной.",
        },
      ],
      answer: String.raw`\(y=9x-16\)`,
    },
  ],

  problems: [
    {
      id: "dtan-1",
      statement: String.raw`Найдите уравнение касательной к графику \(y=x^2\) в точке \(x=2\).`,
      hints: [
        String.raw`\(f(2)=4\), \(f'(2)=4\).`,
        String.raw`\(y=4+4(x-2)\).`,
      ],
      answer: String.raw`\(y=4x-4\)`,
      check: ["y=4x-4", "y=4x−4"],
      solution: [
        { t: "formula", latex: String.raw`y=4+4(x-2)=4x-4.` },
      ],
    },
    {
      id: "dtan-2",
      statement: String.raw`Найдите уравнение касательной к графику \(y=x^3\) в точке \(x=1\).`,
      hints: [
        String.raw`\(f(1)=1\), \(f'(1)=3\).`,
        String.raw`\(y=1+3(x-1)\).`,
      ],
      answer: String.raw`\(y=3x-2\)`,
      check: ["y=3x-2", "y=3x−2"],
      solution: [
        { t: "formula", latex: String.raw`y=1+3(x-1)=3x-2.` },
      ],
    },
    {
      id: "dtan-3",
      statement: String.raw`Найдите угловой коэффициент касательной к графику \(y=\sin x\) в точке \(x=0\).`,
      hints: [
        String.raw`\((\sin x)'=\cos x\).`,
        String.raw`\(\cos0=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`k=\cos0=1.` },
      ],
    },
    {
      id: "dtan-4",
      statement: String.raw`Найдите уравнение нормали к графику \(y=x^2\) в точке \(x=1\).`,
      hints: [
        "Нормаль перпендикулярна касательной.",
        String.raw`\(k=2\), \(k_n=-\frac12\).`,
      ],
      answer: String.raw`\(y=-\frac x2+\frac32\)`,
      check: ["y=-x/2+3/2", "y=−x/2+3/2", "y=-0.5x+1.5"],
      solution: [
        { t: "formula", latex: String.raw`y=1-\frac12(x-1)=-\frac x2+\frac32.` },
      ],
    },
    {
      id: "dtan-5",
      statement: String.raw`Найдите уравнение касательной к графику \(y=\sqrt x\) в точке \(x=9\).`,
      hints: [
        String.raw`\(f(9)=3\).`,
        String.raw`\(f'(9)=\frac1{2\sqrt9}=\frac16\).`,
      ],
      answer: String.raw`\(y=\frac x6+\frac32\)`,
      check: ["y=x/6+3/2", "y=x/6+1.5", "y=x/6+1,5"],
      solution: [
        { t: "formula", latex: String.raw`y=3+\frac16(x-9)=\frac x6+\frac32.` },
      ],
    },
    {
      id: "dtan-6",
      statement: String.raw`Найдите абсциссу точки, в которой касательная к \(y=x^2-4x\) горизонтальна.`,
      hints: [
        "Горизонтальная касательная: f'(x) = 0.",
        String.raw`\(2x-4=0\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`y'=2x-4=0\Rightarrow x=2.` },
      ],
    },
    {
      id: "dtan-7",
      statement: String.raw`Найдите уравнение касательной к графику \(y=e^x\) в точке \(x=0\).`,
      hints: [
        String.raw`\(f(0)=1\), \(f'(0)=1\).`,
        String.raw`\(y=1+1\cdot x\).`,
      ],
      answer: String.raw`\(y=x+1\)`,
      check: ["y=x+1"],
      solution: [
        { t: "formula", latex: String.raw`y=1+x.` },
      ],
    },
    {
      id: "dtan-8",
      statement: String.raw`Найдите уравнение касательной к графику \(y=\ln x\) в точке \(x=1\).`,
      hints: [
        String.raw`\(f(1)=0\).`,
        String.raw`\(f'(x)=\frac1x\), \(f'(1)=1\).`,
      ],
      answer: String.raw`\(y=x-1\)`,
      check: ["y=x-1", "y=x−1"],
      solution: [
        { t: "formula", latex: String.raw`y=0+1(x-1)=x-1.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают вычислить значение функции в точке касания.",
    "Подставляют не ту абсциссу в производную.",
    "Путают угловой коэффициент касательной и нормали.",
    "Неверно берут знак в нормали: k_n = −1/k.",
    "Считают, что касательная обязательно проходит через начало координат.",
    "Не проверяют, существует ли производная в точке.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Угловой коэффициент", String.raw`\(k=f'(x_0)\)`],
      ["Угол наклона", String.raw`\(k=\tan\alpha\)`],
      ["Касательная", String.raw`\(y=f(x_0)+f'(x_0)(x-x_0)\)`],
      ["Нормаль", String.raw`\(y=f(x_0)-\frac1{f'(x_0)}(x-x_0)\)`],
      ["Наклон нормали", String.raw`\(k_n=-\frac1{f'(x_0)}\)`],
      ["Горизонтальная касательная", String.raw`\(f'(x_0)=0\)`],
      ["Вид y = kx + b", String.raw`\(b=f(x_0)-x_0f'(x_0)\)`],
      ["Через начало координат", String.raw`\(f(x_0)=x_0f'(x_0)\)`],
    ],
  },

  cards: [
    {
      id: "dtan-card-1",
      front: "Формула уравнения касательной?",
      back: "y = f(x₀) + f'(x₀)(x − x₀).",
    },
    {
      id: "dtan-card-2",
      front: "Чему равен угловой коэффициент нормали?",
      back: "−1 / f'(x₀).",
    },
    {
      id: "dtan-card-3",
      front: "Когда касательная горизонтальна?",
      back: "Когда f'(x₀) = 0.",
    },
  ],

  related: ["math-der-meaning", "math-der-table", "math-der-rules"],
};
