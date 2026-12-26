/* ============================================================
   Тема «Геометрический и физический смысл производной».
   Раздел: Производная и исследование функций (математика).
   ============================================================ */

export default {
  id: "math-der-meaning",

  theory: [
    { t: "h", text: "Геометрический смысл производной" },
    {
      t: "definition",
      term: "Касательная",
      text: "Прямая, являющаяся предельным положением секущей при приближении второй точки к первой.",
    },
    {
      t: "formula",
      latex: String.raw`k=f'(x_0)`,
      caption: "Угловой коэффициент касательной",
      variables: String.raw`\(x_0\) — точка касания.`,
      conditions: "Производная в точке существует.",
      example: String.raw`Для \(y=x^2\) при \(x=1\): \(k=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`k=\tan\alpha`,
      caption: "Связь с углом наклона",
      variables: String.raw`\(\alpha\) — угол наклона касательной к оси Ox.`,
      conditions: "Касательная не вертикальна.",
      example: String.raw`\(k=1\Rightarrow\alpha=45^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(x_0)+f'(x_0)(x-x_0)`,
      caption: "Уравнение касательной",
      variables: String.raw`\((x_0;f(x_0))\) — точка касания.`,
      conditions: "Производная в точке существует.",
      example: String.raw`Для \(y=x^2\) в \(x=1\): \(y=1+2(x-1)=2x-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(x_0)-\frac1{f'(x_0)}(x-x_0)`,
      caption: "Уравнение нормали",
      variables: String.raw`\(f'(x_0)\ne0\).`,
      conditions: "Нормаль перпендикулярна касательной.",
      example: String.raw`Для \(y=x^2\) в \(x=1\): \(y=1-\frac12(x-1)\).`,
    },
    { t: "h", text: "Физический смысл производной" },
    {
      t: "formula",
      latex: String.raw`v_{cp}=\frac{\Delta s}{\Delta t}`,
      caption: "Средняя скорость",
      variables: String.raw`\(\Delta s\) — изменение пути, \(\Delta t\) — время.`,
      conditions: "Отношение приращений.",
      example: String.raw`За 2 часа пройдено 10 км: \(v_{cp}=5\) км/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`v(t)=s'(t)`,
      caption: "Мгновенная скорость",
      variables: String.raw`\(s(t)\) — закон движения.`,
      conditions: "Производная пути по времени.",
      example: String.raw`\(s(t)=t^2\Rightarrow v(t)=2t\).`,
    },
    {
      t: "formula",
      latex: String.raw`a(t)=v'(t)=s''(t)`,
      caption: "Ускорение",
      variables: String.raw`\(v(t)\) — скорость.`,
      conditions: "Вторая производная пути.",
      example: String.raw`\(s(t)=t^2\Rightarrow v=2t,\ a=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`f'(x_0)=0`,
      caption: "Горизонтальная касательная",
      variables: String.raw`\(x_0\) — точка.`,
      conditions: "Касательная параллельна оси Ox.",
      example: String.raw`\(y=x^2\): \(f'(0)=0\), касательная \(y=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`f'(x)>0\Rightarrow f\uparrow`,
      caption: "Знак производной",
      variables: String.raw`\(x\) — точка.`,
      conditions: "На промежутке, где производная положительна.",
      example: String.raw`\(y=x^2\) при \(x>0\): \(2x>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`f'(x)<0\Rightarrow f\downarrow`,
      caption: "Отрицательная производная",
      variables: String.raw`\(x\) — точка.`,
      conditions: "На промежутке, где производная отрицательна.",
      example: String.raw`\(y=x^2\) при \(x<0\): \(2x<0\).`,
    },
    {
      t: "theorem",
      title: "Геометрический смысл производной",
      statement: "Производная функции в точке равна угловому коэффициенту касательной к графику в этой точке.",
      conditions: "Производная в точке существует.",
      proof: [
        { t: "p", text: String.raw`Угловой коэффициент секущей через точки \(x_0\) и \(x_0+\Delta x\) равен \(\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}\).` },
        { t: "p", text: "При Δx → 0 секущая стремится к касательной, а отношение — к f'(x₀)." },
      ],
    },
    {
      t: "theorem",
      title: "Уравнение касательной",
      statement: String.raw`Касательная к графику \(y=f(x)\) в точке \(x_0\): \(y=f(x_0)+f'(x_0)(x-x_0)\).`,
      conditions: "Производная существует.",
      proof: [
        { t: "p", text: "Прямая проходит через (x₀; f(x₀)) и имеет угловой коэффициент f'(x₀)." },
        { t: "p", text: "Уравнение прямой с угловым коэффициентом k через точку: y − y₀ = k(x − x₀)." },
      ],
    },
    {
      t: "theorem",
      title: "Физический смысл производной",
      statement: "Производная пути по времени равна мгновенной скорости; производная скорости — ускорению.",
      conditions: "Путь задан дифференцируемой функцией s(t).",
      proof: [
        { t: "p", text: "Средняя скорость на малом промежутке равна Δs/Δt." },
        { t: "p", text: "Предел этого отношения при Δt → 0 и есть мгновенная скорость s'(t)." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Касательная к \(y=x^3\) в точке \(x=1\)`,
      options: {
        data: [
          { fn: "x^3" },
          { fn: "3*x-2" },
          { points: [[1, 1]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-2, 2],
        yDomain: [-4, 4],
      },
    },
    {
      t: "p",
      text: "Геометрический и физический смысл производной позволяют решать задачи на касательные, скорость и ускорение, а также понимать поведение графика функции по знаку производной.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Производная — это наклон касательной и скорость изменения величины.",
    blocks: [
      {
        t: "p",
        text: "В точке графика производная показывает, насколько круто идёт касательная. Если f'(x) > 0, график поднимается; если f'(x) < 0 — опускается.",
      },
      {
        t: "p",
        text: "Если s(t) — путь, то s'(t) — скорость, а вторая производная — ускорение.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите угловой коэффициент и уравнение касательной к \(y=x^2\) в точке \(x=3\).`,
      steps: [
        {
          text: String.raw`\(y'=2x\), \(y'(3)=6\).`,
          why: "Производная и её значение.",
        },
        {
          text: String.raw`\(f(3)=9\).`,
          why: "Ордината точки касания.",
        },
        {
          text: String.raw`\(y=9+6(x-3)=6x-9\).`,
          why: "Уравнение касательной.",
        },
      ],
      answer: String.raw`\(k=6\), \(y=6x-9\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите уравнение касательной к \(y=\sin x\) в точке \(x=0\).`,
      steps: [
        {
          text: String.raw`\(f(0)=0\), \(f'(x)=\cos x\), \(f'(0)=1\).`,
          why: "Значение и производная.",
        },
        {
          text: String.raw`\(y=0+1(x-0)=x\).`,
          why: "Уравнение касательной.",
        },
      ],
      answer: String.raw`\(y=x\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Точка движется по закону \(s(t)=t^3-3t\). Найдите скорость и ускорение при \(t=2\).`,
      steps: [
        {
          text: String.raw`\(v(t)=s'(t)=3t^2-3\).`,
          why: "Производная пути.",
        },
        {
          text: String.raw`\(v(2)=3\cdot4-3=9\).`,
          why: "Подставили t = 2.",
        },
        {
          text: String.raw`\(a(t)=v'(t)=6t\), \(a(2)=12\).`,
          why: "Производная скорости.",
        },
      ],
      answer: String.raw`\(v=9\), \(a=12\)`,
    },
  ],

  problems: [
    {
      id: "drm-1",
      statement: String.raw`Найдите угловой коэффициент касательной к графику \(y=x^2\) в точке \(x=2\).`,
      hints: [
        String.raw`\(y'=2x\).`,
        String.raw`\(2\cdot2=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`y'=2x,\quad y'(2)=4.` },
      ],
    },
    {
      id: "drm-2",
      statement: String.raw`Найдите угловой коэффициент касательной к графику \(y=x^3\) в точке \(x=1\).`,
      hints: [
        String.raw`\(y'=3x^2\).`,
        String.raw`\(3\cdot1^2=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`y'=3x^2,\quad y'(1)=3.` },
      ],
    },
    {
      id: "drm-3",
      statement: String.raw`Найдите уравнение касательной к графику \(y=x^2\) в точке \(x=1\).`,
      hints: [
        String.raw`\(f(1)=1\), \(f'(1)=2\).`,
        String.raw`\(y=1+2(x-1)\).`,
      ],
      answer: String.raw`\(y=2x-1\)`,
      check: ["y=2x-1", "y=2x−1"],
      solution: [
        { t: "formula", latex: String.raw`y=1+2(x-1)=2x-1.` },
      ],
    },
    {
      id: "drm-4",
      statement: String.raw`Найдите уравнение касательной к графику \(y=\sqrt x\) в точке \(x=4\).`,
      hints: [
        String.raw`\(f(4)=2\).`,
        String.raw`\(f'(x)=\frac1{2\sqrt x}\), \(f'(4)=\frac14\).`,
      ],
      answer: String.raw`\(y=\frac x4+1\)`,
      check: ["y=x/4+1", "y=0.25x+1", "y=x/4+1"],
      solution: [
        { t: "formula", latex: String.raw`y=2+\frac14(x-4)=\frac x4+1.` },
      ],
    },
    {
      id: "drm-5",
      statement: String.raw`Точка движется по закону \(s(t)=t^2+2t\). Найдите скорость при \(t=3\).`,
      hints: [
        String.raw`\(v(t)=s'(t)=2t+2\).`,
        String.raw`\(v(3)=6+2\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`v(t)=2t+2,\quad v(3)=8.` },
      ],
    },
    {
      id: "drm-6",
      statement: String.raw`Точка движется по закону \(s(t)=t^3\). Найдите ускорение при \(t=2\).`,
      hints: [
        String.raw`\(v(t)=3t^2\).`,
        String.raw`\(a(t)=v'(t)=6t\).`,
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`a(t)=6t,\quad a(2)=12.` },
      ],
    },
    {
      id: "drm-7",
      statement: String.raw`Найдите нормаль к графику \(y=x^2\) в точке \(x=1\).`,
      hints: [
        "Угловой коэффициент нормали равен −1/k, где k — наклон касательной.",
        String.raw`\(k=2\), поэтому наклон нормали \(-\frac12\).`,
      ],
      answer: String.raw`\(y=-\frac x2+\frac32\)`,
      check: ["y=-x/2+3/2", "y=−x/2+3/2", "y=-0.5x+1.5"],
      solution: [
        { t: "formula", latex: String.raw`y=1-\frac12(x-1)=-\frac x2+\frac32.` },
      ],
    },
    {
      id: "drm-8",
      statement: String.raw`Найдите уравнение касательной к графику \(y=x^3\) в точке \(x=2\).`,
      hints: [
        String.raw`\(f(2)=8\), \(f'(2)=12\).`,
        String.raw`\(y=8+12(x-2)\).`,
      ],
      answer: String.raw`\(y=12x-16\)`,
      check: ["y=12x-16", "y=12x−16"],
      solution: [
        { t: "formula", latex: String.raw`y=8+12(x-2)=12x-16.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают производную в точке с производной функции вообще и не подставляют x₀.",
    String.raw`Забывают прибавить \(f(x_0)\) в уравнении касательной.`,
    "Считают, что геометрический смысл производной — это площадь под графиком.",
    "При физическом смысле путают скорость и ускорение.",
    "Не учитывают, что f'(x₀) = 0 даёт горизонтальную касательную.",
    "Ошибаются со знаком при вычислении угла наклона или нормали.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Смысл", "Формула"],
    rows: [
      ["Наклон касательной", String.raw`\(k=f'(x_0)\)`],
      ["Угол наклона", String.raw`\(k=\tan\alpha\)`],
      ["Касательная", String.raw`\(y=f(x_0)+f'(x_0)(x-x_0)\)`],
      ["Нормаль", String.raw`\(y=f(x_0)-\frac1{f'(x_0)}(x-x_0)\)`],
      ["Скорость", String.raw`\(v(t)=s'(t)\)`],
      ["Ускорение", String.raw`\(a(t)=s''(t)\)`],
      ["Горизонтальная касательная", String.raw`\(f'(x_0)=0\)`],
      ["Монотонность", String.raw`\(f'>0\) — возрастает, \(f'<0\) — убывает`],
    ],
  },

  cards: [
    {
      id: "drm-card-1",
      front: "В чём геометрический смысл производной?",
      back: "Производная — угловой коэффициент касательной к графику в точке.",
    },
    {
      id: "drm-card-2",
      front: "В чём физический смысл производной пути?",
      back: "Скорость: v(t) = s'(t).",
    },
    {
      id: "drm-card-3",
      front: "Как записать уравнение касательной?",
      back: "y = f(x₀) + f'(x₀)(x − x₀).",
    },
  ],

  related: ["math-der-table", "math-der-rules", "math-der-monotonic"],
};
