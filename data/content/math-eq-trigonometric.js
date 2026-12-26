/* ============================================================
   Тема «Тригонометрические уравнения».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-trigonometric",

  theory: [
    { t: "h", text: "Тригонометрические уравнения" },
    {
      t: "definition",
      term: "Тригонометрическое уравнение",
      text: "Уравнение, содержащее неизвестное под знаком тригонометрической функции.",
    },
    {
      t: "definition",
      term: "Простейшее тригонометрическое уравнение",
      text: String.raw`Уравнение вида \(\sin x=a\), \(\cos x=a\), \(\tan x=a\) или \(\cot x=a\).`,
    },
    {
      t: "p",
      text: "Решение простейшего уравнения записывают в виде серии, содержащей целое число k. Одна и та же серия может быть записана разными способами, поэтому важно уметь объединять решения и отбирать корни на промежутке.",
    },
    { t: "h", text: "Уравнения с синусом" },
    {
      t: "formula",
      latex: String.raw`\sin x=a,\ |a|\le1\Rightarrow x=(-1)^k\arcsin a+\pi k,\ k\in\mathbb{Z}`,
      caption: "Общее решение sin x = a",
      variables: String.raw`\(a\in[-1;1]\).`,
      conditions: String.raw`\(|a|\le1\); иначе решений нет.`,
      example: String.raw`\(\sin x=\frac12\Rightarrow x=(-1)^k\frac\pi6+\pi k\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin x=0\Rightarrow x=\pi k`,
      caption: "Частный случай sin x = 0",
      variables: String.raw`\(k\in\mathbb{Z}\).`,
      conditions: "Наименьший положительный корень — π.",
      example: String.raw`\(\sin\pi=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin x=1\Rightarrow x=\frac\pi2+2\pi k,\qquad \sin x=-1\Rightarrow x=-\frac\pi2+2\pi k`,
      caption: "Частные случаи sin x = ±1",
      variables: String.raw`\(k\in\mathbb{Z}\).`,
      conditions: "Период 2π.",
      example: String.raw`\(\sin\frac\pi2=1\).`,
    },
    { t: "h", text: "Уравнения с косинусом" },
    {
      t: "formula",
      latex: String.raw`\cos x=a,\ |a|\le1\Rightarrow x=\pm\arccos a+2\pi k,\ k\in\mathbb{Z}`,
      caption: "Общее решение cos x = a",
      variables: String.raw`\(a\in[-1;1]\).`,
      conditions: String.raw`\(|a|\le1\); иначе решений нет.`,
      example: String.raw`\(\cos x=\frac12\Rightarrow x=\pm\frac\pi3+2\pi k\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos x=0\Rightarrow x=\frac\pi2+\pi k`,
      caption: "Частный случай cos x = 0",
      variables: String.raw`\(k\in\mathbb{Z}\).`,
      conditions: "Наименьший положительный корень — π/2.",
      example: String.raw`\(\cos\frac\pi2=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos x=1\Rightarrow x=2\pi k,\qquad \cos x=-1\Rightarrow x=\pi+2\pi k`,
      caption: "Частные случаи cos x = ±1",
      variables: String.raw`\(k\in\mathbb{Z}\).`,
      conditions: "Период 2π.",
      example: String.raw`\(\cos0=1\), \(\cos\pi=-1\).`,
    },
    { t: "h", text: "Тангенс и котангенс" },
    {
      t: "formula",
      latex: String.raw`\tan x=a\Rightarrow x=\operatorname{arctg}a+\pi k,\ k\in\mathbb{Z}`,
      caption: "Общее решение tan x = a",
      variables: String.raw`\(a\in\mathbb{R}\).`,
      conditions: "Тангенс определён при cos x ≠ 0.",
      example: String.raw`\(\tan x=1\Rightarrow x=\frac\pi4+\pi k\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cot x=a\Rightarrow x=\operatorname{arcctg}a+\pi k,\ k\in\mathbb{Z}`,
      caption: "Общее решение cot x = a",
      variables: String.raw`\(a\in\mathbb{R}\).`,
      conditions: "Котангенс определён при sin x ≠ 0.",
      example: String.raw`\(\cot x=1\Rightarrow x=\frac\pi4+\pi k\).`,
    },
    { t: "h", text: "Отбор корней" },
    {
      t: "olist",
      items: [
        "Подставить значения k и проверить, попадает ли корень в заданный промежуток.",
        "Использовать единичную окружность: отметить серию и дугу промежутка.",
        "Решить двойное неравенство для k.",
        "При необходимости объединить несколько серий решений.",
      ],
    },
    {
      t: "p",
      text: "При отборе корней на отрезке [a; b] удобно выписать несколько значений k и проверить принадлежность корня промежутку. В ЕГЭ часто требуется найти сумму корней или наибольший отрицательный корень.",
    },
    { t: "h", text: "Метод вспомогательного угла" },
    {
      t: "formula",
      latex: String.raw`a\sin x+b\cos x=\sqrt{a^2+b^2}\sin(x+\varphi)`,
      caption: "Вспомогательный угол (синус)",
      variables: String.raw`\(\cos\varphi=\frac{a}{\sqrt{a^2+b^2}}\), \(\sin\varphi=\frac{b}{\sqrt{a^2+b^2}}\).`,
      conditions: String.raw`\(a^2+b^2\ne0\).`,
      example: String.raw`\(\sin x+\sqrt3\cos x=2\sin(x+\frac\pi3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\sin x+b\cos x=\sqrt{a^2+b^2}\cos(x-\psi)`,
      caption: "Вспомогательный угол (косинус)",
      variables: String.raw`\(\sin\psi=\frac{a}{\sqrt{a^2+b^2}}\), \(\cos\psi=\frac{b}{\sqrt{a^2+b^2}}\).`,
      conditions: String.raw`\(a^2+b^2\ne0\).`,
      example: String.raw`\(\sin x+\sqrt3\cos x=2\cos(x-\frac\pi6)\).`,
    },
    {
      t: "theorem",
      title: "Общее решение sin x = a",
      statement: String.raw`При \(|a|\le1\) решения уравнения \(\sin x=a\) имеют вид \(x=(-1)^k\arcsin a+\pi k\), \(k\in\mathbb{Z}\).`,
      conditions: String.raw`\(|a|\le1\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(\alpha=\arcsin a\in[-\frac\pi2;\frac\pi2]\). На единичной окружности sin x = a задаёт две точки: \(x=\alpha+2\pi k\) и \(x=\pi-\alpha+2\pi k\).` },
        { t: "p", text: String.raw`Объединяя эти серии, получаем \(x=(-1)^k\alpha+\pi k\), \(k\in\mathbb{Z}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Общее решение cos x = a",
      statement: String.raw`При \(|a|\le1\) решения уравнения \(\cos x=a\) имеют вид \(x=\pm\arccos a+2\pi k\), \(k\in\mathbb{Z}\).`,
      conditions: String.raw`\(|a|\le1\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(\beta=\arccos a\in[0;\pi]\). Косинус равен a в точках \(x=\beta+2\pi k\) и \(x=-\beta+2\pi k\).` },
        { t: "p", text: String.raw`Объединяя их, получаем \(x=\pm\beta+2\pi k\).` },
      ],
    },
    {
      t: "theorem",
      title: "Метод вспомогательного угла",
      statement: String.raw`При \(a^2+b^2\ne0\): \(a\sin x+b\cos x=\sqrt{a^2+b^2}\sin(x+\varphi)\), где \(\cos\varphi=\frac{a}{\sqrt{a^2+b^2}}\), \(\sin\varphi=\frac{b}{\sqrt{a^2+b^2}}\).`,
      conditions: String.raw`\(a^2+b^2\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(R=\sqrt{a^2+b^2}\). Тогда \(a=R\cos\varphi\), \(b=R\sin\varphi\).` },
        { t: "formula", latex: String.raw`R\sin(x+\varphi)=R(\sin x\cos\varphi+\cos x\sin\varphi)=a\sin x+b\cos x.` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Для sin x = a и cos x = a необходимо условие \(|a|\le1\). Если \(|a|>1\), решений нет. При записи серий не забывайте про \(k\in\mathbb{Z}\) и проверяйте ОДЗ тангенса и котангенса.`,
    },
    {
      t: "graph",
      title: String.raw`График \(y=\sin x\) и прямая \(y=\frac12\)`,
      options: {
        data: [
          { fn: "sin(x)" },
          { fn: "0.5" },
          { points: [[0.5236, 0.5], [2.618, 0.5]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [0, 6.28],
        yDomain: [-1.2, 1.2],
      },
    },
    {
      t: "p",
      text: "Тригонометрические уравнения применяются в задачах на колебания, волны, периодические процессы и в геометрии. Метод вспомогательного угла помогает решать уравнения вида a sin x + b cos x = c.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Решение тригонометрического уравнения — это серия углов, повторяющихся через период.",
    blocks: [
      {
        t: "p",
        text: "Уравнение sin x = 1/2 имеет решения x = 30° + 360°k и x = 150° + 360°k. Их удобно записать одной формулой.",
      },
      {
        t: "p",
        text: "Если в уравнении есть и синус, и косинус, иногда помогает вспомогательный угол: выражение превращается в один синус или косинус.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(\sin x=\frac12\).`,
      steps: [
        {
          text: String.raw`\(\arcsin\frac12=\frac\pi6\).`,
          why: "Табличное значение.",
        },
        {
          text: String.raw`\(x=(-1)^k\frac\pi6+\pi k,\ k\in\mathbb{Z}\).`,
          why: "Общая формула решения sin x = a.",
        },
      ],
      answer: String.raw`\(x=(-1)^k\frac\pi6+\pi k,\ k\in\mathbb{Z}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(2\cos^2 x-\cos x-1=0\) и отберите корни на отрезке \([0;2\pi]\).`,
      steps: [
        {
          text: String.raw`Замена \(t=\cos x\): \(2t^2-t-1=0\).`,
          why: "Квадратное уравнение относительно косинуса.",
        },
        {
          text: String.raw`\(t=1\) или \(t=-\frac12\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`\(\cos x=1\Rightarrow x=2\pi k\); \(\cos x=-\frac12\Rightarrow x=\pm\frac{2\pi}{3}+2\pi k\).`,
          why: "Общие решения простейших уравнений.",
        },
        {
          text: String.raw`На \([0;2\pi]\) подходят \(0,\ \frac{2\pi}{3},\ \frac{4\pi}{3},\ 2\pi\).`,
          why: "Отобрали корни по промежутку.",
        },
      ],
      answer: String.raw`\(0;\ \frac{2\pi}{3};\ \frac{4\pi}{3};\ 2\pi\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(\sin x+\sqrt3\cos x=2\).`,
      steps: [
        {
          text: String.raw`\(\sin x+\sqrt3\cos x=2\sin(x+\frac\pi3)\).`,
          why: "Метод вспомогательного угла: R = 2, cos φ = 1/2, sin φ = √3/2.",
        },
        {
          text: String.raw`\(2\sin(x+\frac\pi3)=2\Rightarrow \sin(x+\frac\pi3)=1\).`,
          why: "Разделили на 2.",
        },
        {
          text: String.raw`\(x+\frac\pi3=\frac\pi2+2\pi k\Rightarrow x=\frac\pi6+2\pi k\).`,
          why: "Решение простейшего уравнения.",
        },
      ],
      answer: String.raw`\(x=\frac\pi6+2\pi k,\ k\in\mathbb{Z}\)`,
    },
  ],

  problems: [
    {
      id: "eqt-1",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\sin x=1\).`,
      hints: [
        "Частный случай синуса.",
        String.raw`\(\sin\frac\pi2=1\).`,
      ],
      answer: String.raw`\(\frac\pi2\)`,
      check: ["pi/2", "π/2"],
      solution: [
        { t: "formula", latex: String.raw`\sin x=1\Rightarrow x=\frac\pi2+2\pi k.` },
      ],
    },
    {
      id: "eqt-2",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\cos x=-\frac{\sqrt3}{2}\).`,
      hints: [
        String.raw`\(\arccos(-\frac{\sqrt3}{2})=\frac{5\pi}{6}\).`,
        "Наименьший положительный корень — 5π/6.",
      ],
      answer: String.raw`\(\frac{5\pi}{6}\)`,
      check: ["5pi/6", "5π/6"],
      solution: [
        { t: "formula", latex: String.raw`x=\pm\frac{5\pi}{6}+2\pi k,\quad x_{\min}>0=\frac{5\pi}{6}.` },
      ],
    },
    {
      id: "eqt-3",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\tan x=1\).`,
      hints: [
        String.raw`\(\operatorname{arctg}1=\frac\pi4\).`,
        "Период тангенса равен π.",
      ],
      answer: String.raw`\(\frac\pi4\)`,
      check: ["pi/4", "π/4"],
      solution: [
        { t: "formula", latex: String.raw`x=\frac\pi4+\pi k,\quad x_{\min}>0=\frac\pi4.` },
      ],
    },
    {
      id: "eqt-4",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(2\sin^2 x-\sin x=0\).`,
      hints: [
        "Вынесите sin x за скобки.",
        String.raw`\(\sin x(2\sin x-1)=0\).`,
      ],
      answer: String.raw`\(\frac\pi6\)`,
      check: ["pi/6", "π/6"],
      solution: [
        { t: "p", text: String.raw`\(\sin x=0\) даёт \(x=\pi k\); \(\sin x=\frac12\) даёт \(x=\frac\pi6+2\pi k\) или \(x=\frac{5\pi}{6}+2\pi k\).` },
        { t: "p", text: String.raw`Наименьший положительный корень: \(\frac\pi6\).` },
      ],
    },
    {
      id: "eqt-5",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\cos2x=\frac12\).`,
      hints: [
        String.raw`\(2x=\pm\frac\pi3+2\pi k\).`,
        String.raw`\(x=\pm\frac\pi6+\pi k\).`,
      ],
      answer: String.raw`\(\frac\pi6\)`,
      check: ["pi/6", "π/6"],
      solution: [
        { t: "formula", latex: String.raw`2x=\pm\frac\pi3+2\pi k\Rightarrow x=\pm\frac\pi6+\pi k,\quad x_{\min}>0=\frac\pi6.` },
      ],
    },
    {
      id: "eqt-6",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\sin x+\cos x=1\).`,
      hints: [
        "Примените метод вспомогательного угла.",
        String.raw`\(\sin x+\cos x=\sqrt2\sin(x+\frac\pi4)\).`,
      ],
      answer: String.raw`\(\frac\pi2\)`,
      check: ["pi/2", "π/2"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt2\sin(x+\frac\pi4)=1\Rightarrow x=2\pi k,\ x=\frac\pi2+2\pi k.` },
      ],
    },
    {
      id: "eqt-7",
      statement: String.raw`Найдите сумму корней уравнения \(\sin x=\frac12\) на отрезке \([0;2\pi]\).`,
      hints: [
        "Корни на отрезке: π/6 и 5π/6.",
        String.raw`\(\frac\pi6+\frac{5\pi}{6}=\pi\).`,
      ],
      answer: String.raw`\(\pi\)`,
      check: ["pi", "π"],
      solution: [
        { t: "p", text: String.raw`На \([0;2\pi]\) подходят \(\frac\pi6\) и \(\frac{5\pi}{6}\); их сумма равна \(\pi\).` },
      ],
    },
    {
      id: "eqt-8",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\sin x-\sqrt3\cos x=2\).`,
      hints: [
        String.raw`\(\sin x-\sqrt3\cos x=2\sin(x-\frac\pi3)\).`,
        String.raw`\(\sin(x-\frac\pi3)=1\).`,
      ],
      answer: String.raw`\(\frac{5\pi}{6}\)`,
      check: ["5pi/6", "5π/6"],
      solution: [
        { t: "formula", latex: String.raw`2\sin(x-\frac\pi3)=2\Rightarrow x-\frac\pi3=\frac\pi2+2\pi k\Rightarrow x=\frac{5\pi}{6}+2\pi k.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают условие \(|a|\le1\) для уравнений \(\sin x=a\) и \(\cos x=a\).`,
    String.raw`Теряют знак ± в общем решении \(\cos x=a\) или множитель \((-1)^k\) в решении \(\sin x=a\).`,
    "Не указывают, что k — целое число, и записывают только один корень.",
    "При отборе корней не проверяют принадлежность промежутку.",
    "В методе вспомогательного угла неверно находят φ и путают коэффициенты a и b.",
    "Забывают про ОДЗ тангенса и котангенса.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Уравнение", "Решение"],
    rows: [
      ["sin x = a", String.raw`\(x=(-1)^k\arcsin a+\pi k\)`],
      ["cos x = a", String.raw`\(x=\pm\arccos a+2\pi k\)`],
      ["tan x = a", String.raw`\(x=\operatorname{arctg}a+\pi k\)`],
      ["cot x = a", String.raw`\(x=\operatorname{arcctg}a+\pi k\)`],
      ["sin x = 0", String.raw`\(x=\pi k\)`],
      ["cos x = 0", String.raw`\(x=\frac\pi2+\pi k\)`],
      ["Вспомогательный угол", String.raw`\(a\sin x+b\cos x=R\sin(x+\varphi)\)`],
      ["Условие", String.raw`\(|a|\le1\) для sin и cos`],
    ],
  },

  cards: [
    {
      id: "eqt-card-1",
      front: "Общее решение sin x = a?",
      back: "x = (−1)^k arcsin a + πk, k ∈ Z.",
    },
    {
      id: "eqt-card-2",
      front: "Общее решение cos x = a?",
      back: "x = ± arccos a + 2πk, k ∈ Z.",
    },
    {
      id: "eqt-card-3",
      front: "Как применить вспомогательный угол?",
      back: "a sin x + b cos x = √(a²+b²) sin(x+φ), где cos φ = a/R, sin φ = b/R.",
    },
  ],

  related: ["math-trig-basics", "math-trig-reduction", "math-trig-universal"],
};
