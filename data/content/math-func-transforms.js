/* ============================================================
   Тема «Преобразования графиков».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-transforms",

  theory: [
    { t: "h", text: "Сдвиги графиков" },
    {
      t: "definition",
      term: "Преобразование графика",
      text: "Изменение графика функции, при котором каждая точка (x; y) переходит в новую точку по определённому правилу.",
    },
    {
      t: "formula",
      latex: String.raw`y=f(x)+b`,
      caption: "Вертикальный сдвиг",
      variables: String.raw`\(b\) — число.`,
      conditions: String.raw`При \(b>0\) сдвиг вверх на b, при \(b<0\) — вниз на \(|b|\).`,
      example: String.raw`\(y=x^2+2\) — парабола, сдвинутая вверх на 2.`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(x-a)`,
      caption: "Горизонтальный сдвиг",
      variables: String.raw`\(a\) — число.`,
      conditions: String.raw`При \(a>0\) сдвиг вправо на a, при \(a<0\) — влево на \(|a|\).`,
      example: String.raw`\(y=(x-2)^2\) — парабола, сдвинутая вправо на 2.`,
    },
    {
      t: "formula",
      latex: String.raw`y=kf(x)`,
      caption: "Вертикальное растяжение и сжатие",
      variables: String.raw`\(k\ne0\).`,
      conditions: String.raw`При \(|k|>1\) растяжение, при \(0<|k|<1\) сжатие; при \(k<0\) отражение относительно Ox.`,
      example: String.raw`\(y=2x^2\) — растяжение \(y=x^2\) по вертикали в 2 раза.`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(kx)`,
      caption: "Горизонтальное сжатие и растяжение",
      variables: String.raw`\(k\ne0\).`,
      conditions: String.raw`При \(|k|>1\) сжатие к оси Oy, при \(0<|k|<1\) растяжение; при \(k<0\) отражение относительно Oy.`,
      example: String.raw`\(y=(2x)^2\) — сжатие \(y=x^2\) по горизонтали в 2 раза.`,
    },
    {
      t: "formula",
      latex: String.raw`y=-f(x)`,
      caption: "Отражение относительно оси Ox",
      variables: String.raw`\(f\) — функция.`,
      conditions: "Ординаты меняют знак.",
      example: String.raw`\(y=-x^2\) — парабола, отражённая вниз.`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(-x)`,
      caption: "Отражение относительно оси Oy",
      variables: String.raw`\(f\) — функция.`,
      conditions: "Абсциссы меняют знак.",
      example: String.raw`\(y=(-x)^2=x^2\) — чётная функция не меняется.`,
    },
    {
      t: "formula",
      latex: String.raw`y=kf(x-a)+b`,
      caption: "Комбинированное преобразование",
      variables: String.raw`\(k\ne0\), \(a,b\) — числа.`,
      conditions: "Сначала сдвиг, затем растяжение и отражение; порядок зависит от записи.",
      example: String.raw`\(y=2(x-1)^2+3\): сдвиг вправо на 1, растяжение в 2, сдвиг вверх на 3.`,
    },
    {
      t: "formula",
      latex: String.raw`y=|f(x)|`,
      caption: "Модуль функции",
      variables: String.raw`\(f\) — функция.`,
      conditions: "Части графика ниже оси Ox отражаются вверх.",
      example: String.raw`\(y=|x^2-1|\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=f(|x|)`,
      caption: "Модуль аргумента",
      variables: String.raw`\(f\) — функция.`,
      conditions: "Часть графика при x ≥ 0 сохраняется, затем отражается относительно Oy.",
      example: String.raw`\(y=x^2\) не меняется; \(y=\sqrt{|x|}\) симметричен относительно Oy.`,
    },
    {
      t: "formula",
      latex: String.raw`(x_0;y_0)\mapsto(x_0+a;y_0+b)`,
      caption: "Перенос точки",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: "График y = f(x−a)+b.",
      example: String.raw`Точка (1;2) при сдвиге на (3;−1) переходит в (4;1).`,
    },
    {
      t: "formula",
      latex: String.raw`y=kf(m(x-a))+b`,
      caption: "Общий вид преобразования",
      variables: String.raw`\(k\ne0\), \(m\ne0\).`,
      conditions: "Растяжения по вертикали и горизонтали независимы.",
      example: String.raw`\(y=2\sin(3(x-1))+4\).`,
    },
    {
      t: "theorem",
      title: "Сдвиг графика",
      statement: String.raw`График \(y=f(x-a)+b\) получается из графика \(y=f(x)\) сдвигом на \(a\) вправо и на \(b\) вверх.`,
      conditions: String.raw`\(a,b\) — числа.`,
      proof: [
        { t: "p", text: String.raw`Если точка (x;y) принадлежит графику f, то новая точка (x+a;y+b) удовлетворяет уравнению \(y+b=f((x+a)-a)=f(x)\).` },
        { t: "p", text: "Значит, каждая точка сдвигается на вектор (a; b)." },
      ],
    },
    {
      t: "theorem",
      title: "Растяжение и сжатие",
      statement: String.raw`График \(y=kf(x)\) получается растяжением по вертикали в \(k\) раз (при \(k>1\)) или сжатием (при \(0<k<1\)); график \(y=f(kx)\) — сжатием по горизонтали в \(k\) раз при \(k>1\).`,
      conditions: String.raw`\(k>0\).`,
      proof: [
        { t: "p", text: "При умножении значения функции на k ординаты всех точек умножаются на k." },
        { t: "p", text: "При замене x на kx ордината y достигается при аргументе, в k раз меньшем, поэтому горизонтальный масштаб меняется в k раз." },
      ],
    },
    {
      t: "theorem",
      title: "Отражения",
      statement: "График y = −f(x) симметричен графику f относительно оси Ox; график y = f(−x) симметричен относительно оси Oy.",
      conditions: "f — функция.",
      proof: [
        { t: "p", text: "В первом случае ординаты меняют знак, абсциссы сохраняются." },
        { t: "p", text: "Во втором случае абсциссы меняют знак, ординаты сохраняются." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=x^2\) и \(y=(x-1)^2+2\)`,
      options: {
        data: [
          { fn: "x^2" },
          { fn: "(x-1)^2+2" },
        ],
        xDomain: [-3, 4],
        yDomain: [-1, 10],
      },
    },
    {
      t: "p",
      text: "Преобразования графиков применяются при построении функций по частям, решении уравнений и неравенств графическим способом и в исследовании гармонических колебаний. Порядок преобразований важно соблюдать.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Преобразование графика — это сдвиг, растяжение, сжатие или отражение.",
    blocks: [
      {
        t: "p",
        text: "Прибавили к функции число — график поднялся или опустился. Изменили x на x − a — график сдвинулся вправо (при a > 0).",
      },
      {
        t: "p",
        text: "Минус перед функцией переворачивает график относительно оси x, минус перед аргументом — относительно оси y.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Дана \(f(x)=x^2\). Опишите преобразование \(g(x)=f(x-2)+1\).`,
      steps: [
        {
          text: "x заменён на x − 2.",
          why: "Горизонтальный сдвиг.",
        },
        {
          text: "К функции прибавлено 1.",
          why: "Вертикальный сдвиг.",
        },
        {
          text: String.raw`График сдвинут на 2 вправо и на 1 вверх; \(g(x)=(x-2)^2+1\).`,
          why: "Применили оба преобразования.",
        },
      ],
      answer: String.raw`сдвиг вправо на 2 и вверх на 1`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Опишите преобразование графика \(y=\sqrt x\) в график \(y=2\sqrt{x-1}+3\).`,
      steps: [
        {
          text: "x заменён на x − 1: сдвиг вправо на 1.",
          why: "Горизонтальный сдвиг.",
        },
        {
          text: "Функция умножена на 2: растяжение по вертикали в 2 раза.",
          why: "Вертикальное растяжение.",
        },
        {
          text: "К результату прибавлено 3: сдвиг вверх на 3.",
          why: "Вертикальный сдвиг.",
        },
      ],
      answer: "вправо на 1, растяжение в 2 раза по вертикали, вверх на 3",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите амплитуду и период функции \(y=2\sin(2x-\frac\pi3)+1\).`,
      steps: [
        {
          text: "Амплитуда равна 2.",
          why: "Множитель перед синусом.",
        },
        {
          text: "Период равен 2π/2 = π.",
          why: "Коэффициент при x равен 2.",
        },
        {
          text: "Сдвиг вверх на 1 не влияет на амплитуду и период.",
          why: "Вертикальный сдвиг.",
        },
      ],
      answer: String.raw`амплитуда 2, период \(\pi\)`,
    },
  ],

  problems: [
    {
      id: "ftr-1",
      statement: String.raw`Дана \(f(x)=x^2\). Найдите \(g(4)\), если \(g(x)=f(x-3)\).`,
      hints: [
        String.raw`\(g(4)=f(1)\).`,
        String.raw`\(1^2=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`g(4)=f(1)=1.` },
      ],
    },
    {
      id: "ftr-2",
      statement: String.raw`Дана \(f(x)=x^2\). Найдите \(g(2)\), если \(g(x)=f(x)+5\).`,
      hints: [
        String.raw`Прибавьте 5 к значению функции.`,
        String.raw`\(2^2+5=9\).`,
      ],
      answer: "9",
      check: ["9"],
      solution: [
        { t: "formula", latex: String.raw`g(2)=2^2+5=9.` },
      ],
    },
    {
      id: "ftr-3",
      statement: String.raw`Дана \(f(x)=\sqrt x\). Найдите \(g(9)\), если \(g(x)=2f(x)\).`,
      hints: [
        String.raw`\(f(9)=3\).`,
        String.raw`\(2\cdot3=6\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`g(9)=2\sqrt9=6.` },
      ],
    },
    {
      id: "ftr-4",
      statement: String.raw`Найдите наименьший положительный период функции \(y=\sin2x\).`,
      hints: [
        "Период sin(kx) равен 2π/|k|.",
        String.raw`\(\frac{2\pi}{2}=\pi\).`,
      ],
      answer: String.raw`\(\pi\)`,
      check: ["pi", "π"],
      solution: [
        { t: "formula", latex: String.raw`T=\frac{2\pi}{2}=\pi.` },
      ],
    },
    {
      id: "ftr-5",
      statement: String.raw`Дана \(f(x)=x^2\). Найдите \(g(3)\), если \(g(x)=-f(x)\).`,
      hints: [
        "Отражение относительно Ox.",
        String.raw`\(g(3)=-9\).`,
      ],
      answer: "−9",
      check: ["-9", "−9"],
      solution: [
        { t: "formula", latex: String.raw`g(3)=-3^2=-9.` },
      ],
    },
    {
      id: "ftr-6",
      statement: String.raw`Опишите преобразование графика \(y=f(x)\) в график \(y=f(x-4)+2\).`,
      hints: [
        String.raw`\(f(x-4)\) — сдвиг вправо на 4.`,
        String.raw`\(+2\) — сдвиг вверх на 2.`,
      ],
      answer: "сдвиг вправо на 4 и вверх на 2",
      check: ["вправо на 4 и вверх на 2", "сдвиг вправо на 4, вверх на 2", "вправо на 4, вверх на 2"],
      solution: [
        { t: "p", text: "График сдвигается на 4 единицы вправо и на 2 единицы вверх." },
      ],
    },
    {
      id: "ftr-7",
      statement: String.raw`Найдите область определения функции \(g(x)=f(-x)\), если \(f(x)=\sqrt x\).`,
      hints: [
        String.raw`\(g(x)=\sqrt{-x}\).`,
        String.raw`\(-x\ge0\).`,
      ],
      answer: String.raw`\(x\le0\)`,
      check: ["x<=0", "x≤0"],
      solution: [
        { t: "formula", latex: String.raw`-x\ge0\Rightarrow x\le0.` },
      ],
    },
    {
      id: "ftr-8",
      statement: String.raw`Дана \(f(x)=2^x\). Найдите \(g(2)\), если \(g(x)=f(x-1)+3\).`,
      hints: [
        String.raw`\(g(2)=f(1)+3\).`,
        String.raw`\(2^1+3=5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`g(2)=2^{1}+3=5.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают знак горизонтального сдвига: \(f(x-a)\) при \(a>0\) сдвигает график вправо.`,
    "Путают вертикальное и горизонтальное растяжение.",
    String.raw`При записи \(y=kf(x)\) забывают, что \(k<0\) добавляет отражение относительно Ox.`,
    String.raw`При \(y=f(kx)\) путают коэффициент: при \(k>1\) график сжимается по горизонтали.`,
    "Не учитывают изменение области определения после отражения и растяжения.",
    String.raw`Путают \(y=|f(x)|\) и \(y=f(|x|)\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Преобразование", "График"],
    rows: [
      ["Сдвиг вверх/вниз", String.raw`\(y=f(x)+b\)`],
      ["Сдвиг вправо/влево", String.raw`\(y=f(x-a)\)`],
      ["Растяжение по вертикали", String.raw`\(y=kf(x)\)`],
      ["Сжатие по горизонтали", String.raw`\(y=f(kx)\)`],
      ["Отражение от Ox", String.raw`\(y=-f(x)\)`],
      ["Отражение от Oy", String.raw`\(y=f(-x)\)`],
      ["Модуль функции", String.raw`\(y=|f(x)|\)`],
      ["Модуль аргумента", String.raw`\(y=f(|x|)\)`],
    ],
  },

  cards: [
    {
      id: "ftr-card-1",
      front: String.raw`Что делает график \(y=f(x)+b\)?`,
      back: "Сдвигает его по вертикали на b (вверх при b > 0).",
    },
    {
      id: "ftr-card-2",
      front: String.raw`Что делает график \(y=f(x-a)\)?`,
      back: "Сдвигает его по горизонтали на a (вправо при a > 0).",
    },
    {
      id: "ftr-card-3",
      front: String.raw`Что делает график \(y=-f(x)\)?`,
      back: "Отражает его относительно оси Ox.",
    },
  ],

  related: ["math-func-def", "math-func-linear-quad", "math-func-trig-graphs"],
};
