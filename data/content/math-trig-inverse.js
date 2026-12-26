/* ============================================================
   Тема «Обратные тригонометрические функции».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-inverse",

  theory: [
    { t: "h", text: "Обратные тригонометрические функции" },
    {
      t: "definition",
      term: "Обратная тригонометрическая функция",
      text: "Функция, которая по значению тригонометрической функции восстанавливает угол из определённого промежутка.",
    },
    { t: "h", text: "Арксинус" },
    {
      t: "definition",
      term: "Арксинус",
      text: String.raw`\(\arcsin x\) — угол из промежутка \([-\frac\pi2;\frac\pi2]\), синус которого равен \(x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arcsin x=y\Leftrightarrow x=\sin y,\ y\in\left[-\frac\pi2;\frac\pi2\right]`,
      caption: "Определение арксинуса",
      variables: String.raw`\(x\in[-1;1]\), \(y\) — угол.`,
      conditions: String.raw`\(x\in[-1;1]\), \(y\in[-\frac\pi2;\frac\pi2]\).`,
      example: String.raw`\(\arcsin\frac12=\frac\pi6\), так как \(\sin\frac\pi6=\frac12\).`,
    },
    { t: "h", text: "Арккосинус" },
    {
      t: "definition",
      term: "Арккосинус",
      text: String.raw`\(\arccos x\) — угол из промежутка \([0;\pi]\), косинус которого равен \(x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arccos x=y\Leftrightarrow x=\cos y,\ y\in[0;\pi]`,
      caption: "Определение арккосинуса",
      variables: String.raw`\(x\in[-1;1]\), \(y\) — угол.`,
      conditions: String.raw`\(x\in[-1;1]\), \(y\in[0;\pi]\).`,
      example: String.raw`\(\arccos0=\frac\pi2\), так как \(\cos\frac\pi2=0\).`,
    },
    { t: "h", text: "Арктангенс и арккотангенс" },
    {
      t: "definition",
      term: "Арктангенс",
      text: String.raw`\(\operatorname{arctg} x\) — угол из промежутка \((-\frac\pi2;\frac\pi2)\), тангенс которого равен \(x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{arctg} x=y\Leftrightarrow x=\tan y,\ y\in\left(-\frac\pi2;\frac\pi2\right)`,
      caption: "Определение арктангенса",
      variables: String.raw`\(x\in\mathbb{R}\), \(y\) — угол.`,
      conditions: String.raw`\(y\in(-\frac\pi2;\frac\pi2)\).`,
      example: String.raw`\(\operatorname{arctg}1=\frac\pi4\).`,
    },
    {
      t: "definition",
      term: "Арккотангенс",
      text: String.raw`\(\operatorname{arcctg} x\) — угол из промежутка \((0;\pi)\), котангенс которого равен \(x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{arcctg} x=y\Leftrightarrow x=\cot y,\ y\in(0;\pi)`,
      caption: "Определение арккотангенса",
      variables: String.raw`\(x\in\mathbb{R}\), \(y\) — угол.`,
      conditions: String.raw`\(y\in(0;\pi)\).`,
      example: String.raw`\(\operatorname{arcctg}0=\frac\pi2\).`,
    },
    { t: "h", text: "Основные тождества" },
    {
      t: "formula",
      latex: String.raw`\sin(\arcsin x)=x`,
      caption: "Синус арксинуса",
      variables: String.raw`\(x\in[-1;1]\).`,
      conditions: "Основное тождество для арксинуса.",
      example: String.raw`\(\sin(\arcsin\frac12)=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos(\arccos x)=x`,
      caption: "Косинус арккосинуса",
      variables: String.raw`\(x\in[-1;1]\).`,
      conditions: "Основное тождество для арккосинуса.",
      example: String.raw`\(\cos(\arccos0)=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan(\operatorname{arctg} x)=x`,
      caption: "Тангенс арктангенса",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Основное тождество для арктангенса.",
      example: String.raw`\(\tan(\operatorname{arctg}1)=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cot(\operatorname{arcctg} x)=x`,
      caption: "Котангенс арккотангенса",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Основное тождество для арккотангенса.",
      example: String.raw`\(\cot(\operatorname{arcctg}0)=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arcsin(-x)=-\arcsin x`,
      caption: "Нечётность арксинуса",
      variables: String.raw`\(x\in[-1;1]\).`,
      conditions: "Арксинус — нечётная функция.",
      example: String.raw`\(\arcsin(-\frac12)=-\frac\pi6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arccos(-x)=\pi-\arccos x`,
      caption: "Арккосинус отрицательного числа",
      variables: String.raw`\(x\in[-1;1]\).`,
      conditions: "Арккосинус не является ни чётной, ни нечётной функцией.",
      example: String.raw`\(\arccos(-\frac12)=\pi-\frac\pi3=\frac{2\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{arctg}(-x)=-\operatorname{arctg} x`,
      caption: "Нечётность арктангенса",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Арктангенс — нечётная функция.",
      example: String.raw`\(\operatorname{arctg}(-1)=-\frac\pi4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{arcctg}(-x)=\pi-\operatorname{arcctg} x`,
      caption: "Арккотангенс отрицательного числа",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Арккотангенс не является ни чётной, ни нечётной функцией.",
      example: String.raw`\(\operatorname{arcctg}(-1)=\pi-\frac\pi4=\frac{3\pi}{4}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arcsin x+\arccos x=\frac\pi2`,
      caption: "Связь арксинуса и арккосинуса",
      variables: String.raw`\(x\in[-1;1]\).`,
      conditions: "Сумма равна π/2.",
      example: String.raw`\(\arcsin\frac12+\arccos\frac12=\frac\pi6+\frac\pi3=\frac\pi2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{arctg} x+\operatorname{arcctg} x=\frac\pi2`,
      caption: "Связь арктангенса и арккотангенса",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Сумма равна π/2.",
      example: String.raw`\(\operatorname{arctg}1+\operatorname{arcctg}1=\frac\pi4+\frac\pi4=\frac\pi2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(\arccos x)=\sqrt{1-x^2}`,
      caption: "Синус арккосинуса",
      variables: String.raw`\(x\in[-1;1]\).`,
      conditions: String.raw`\(\arccos x\in[0;\pi]\), поэтому синус неотрицателен.`,
      example: String.raw`\(\sin(\arccos\frac35)=\frac45\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos(\arcsin x)=\sqrt{1-x^2}`,
      caption: "Косинус арксинуса",
      variables: String.raw`\(x\in[-1;1]\).`,
      conditions: String.raw`\(\arcsin x\in[-\frac\pi2;\frac\pi2]\), поэтому косинус неотрицателен.`,
      example: String.raw`\(\cos(\arcsin\frac35)=\frac45\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arcsin(\sin x)=x,\quad x\in\left[-\frac\pi2;\frac\pi2\right]`,
      caption: "Арксинус синуса на промежутке",
      variables: String.raw`\(x\in[-\frac\pi2;\frac\pi2]\).`,
      conditions: "На всей числовой прямой это равенство неверно.",
      example: String.raw`\(\arcsin(\sin\frac\pi6)=\frac\pi6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\arccos(\cos x)=x,\quad x\in[0;\pi]`,
      caption: "Арккосинус косинуса на промежутке",
      variables: String.raw`\(x\in[0;\pi]\).`,
      conditions: "Вне этого промежутка равенство может нарушаться.",
      example: String.raw`\(\arccos(\cos\frac\pi3)=\frac\pi3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{arctg}(\tan x)=x,\quad x\in\left(-\frac\pi2;\frac\pi2\right)`,
      caption: "Арктангенс тангенса на промежутке",
      variables: String.raw`\(x\in(-\frac\pi2;\frac\pi2)\).`,
      conditions: "На этом промежутке функция обратима.",
      example: String.raw`\(\operatorname{arctg}(\tan\frac\pi4)=\frac\pi4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{arcctg}(\cot x)=x,\quad x\in(0;\pi)`,
      caption: "Арккотангенс котангенса на промежутке",
      variables: String.raw`\(x\in(0;\pi)\).`,
      conditions: "На этом промежутке функция обратима.",
      example: String.raw`\(\operatorname{arcctg}(\cot\frac\pi3)=\frac\pi3\).`,
    },
    {
      t: "table",
      head: ["Функция", "Область определения", "Область значений"],
      rows: [
        [String.raw`\(\arcsin x\)`, String.raw`\([-1;1]\)`, String.raw`\([-\frac\pi2;\frac\pi2]\)`],
        [String.raw`\(\arccos x\)`, String.raw`\([-1;1]\)`, String.raw`\([0;\pi]\)`],
        [String.raw`\(\operatorname{arctg} x\)`, String.raw`\(\mathbb{R}\)`, String.raw`\((-\frac\pi2;\frac\pi2)\)`],
        [String.raw`\(\operatorname{arcctg} x\)`, String.raw`\(\mathbb{R}\)`, String.raw`\((0;\pi)\)`],
      ],
    },
    {
      t: "theorem",
      title: "Связь арксинуса и арккосинуса",
      statement: String.raw`Для \(x\in[-1;1]\): \(\arcsin x+\arccos x=\frac\pi2\).`,
      conditions: String.raw`\(x\in[-1;1]\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(\alpha=\arcsin x\). Тогда \(\alpha\in[-\frac\pi2;\frac\pi2]\), \(\sin\alpha=x\).` },
        { t: "p", text: String.raw`Угол \(\frac\pi2-\alpha\) лежит в \([0;\pi]\), и \(\cos(\frac\pi2-\alpha)=\sin\alpha=x\).` },
        { t: "p", text: String.raw`По определению \(\arccos x=\frac\pi2-\alpha\), значит \(\alpha+\arccos x=\frac\pi2\).` },
      ],
    },
    {
      t: "theorem",
      title: "Связь арктангенса и арккотангенса",
      statement: String.raw`Для \(x\in\mathbb{R}\): \(\operatorname{arctg}x+\operatorname{arcctg}x=\frac\pi2\).`,
      conditions: String.raw`\(x\in\mathbb{R}\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(\alpha=\operatorname{arctg}x\). Тогда \(\alpha\in(-\frac\pi2;\frac\pi2)\), \(\tan\alpha=x\).` },
        { t: "p", text: String.raw`Угол \(\frac\pi2-\alpha\in(0;\pi)\), и \(\cot(\frac\pi2-\alpha)=\tan\alpha=x\).` },
        { t: "p", text: String.raw`По определению \(\operatorname{arcctg}x=\frac\pi2-\alpha\), поэтому сумма равна \(\frac\pi2\).` },
      ],
    },
    {
      t: "theorem",
      title: "Чётность и нечётность обратных функций",
      statement: String.raw`Для \(x\in[-1;1]\): \(\arcsin(-x)=-\arcsin x\), \(\arccos(-x)=\pi-\arccos x\). Для \(x\in\mathbb{R}\): \(\operatorname{arctg}(-x)=-\operatorname{arctg}x\), \(\operatorname{arcctg}(-x)=\pi-\operatorname{arcctg}x\).`,
      conditions: "Указанные области определения.",
      proof: [
        { t: "p", text: String.raw`Если \(\alpha=\arcsin x\), то \(-\alpha\in[-\frac\pi2;\frac\pi2]\) и \(\sin(-\alpha)=-x\), значит \(\arcsin(-x)=-\alpha\).` },
        { t: "p", text: String.raw`Если \(\beta=\arccos x\), то \(\pi-\beta\in[0;\pi]\) и \(\cos(\pi-\beta)=-x\), значит \(\arccos(-x)=\pi-\beta\).` },
        { t: "p", text: "Аналогично проверяются арктангенс и арккотангенс." },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Равенства \(\arcsin(\sin x)=x\) и \(\arccos(\cos x)=x\) верны не для всех x, а только на указанных промежутках. Например, \(\arcsin(\sin\frac{5\pi}{6})=\frac\pi6\), а не \(\frac{5\pi}{6}\).`,
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=\arcsin x\) и \(y=\arccos x\)`,
      options: {
        data: [
          { fn: "asin(x)" },
          { fn: "acos(x)" },
        ],
        xDomain: [-1, 1],
        yDomain: [-1.6, 3.2],
      },
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=\operatorname{arctg}x\) и \(y=\operatorname{arcctg}x\)`,
      options: {
        data: [
          { fn: "asin(x/sqrt(1+x^2))" },
          { fn: "1.57079632679-asin(x/sqrt(1+x^2))" },
        ],
        xDomain: [-6, 6],
        yDomain: [-1.7, 3.2],
      },
    },
    {
      t: "p",
      text: "Обратные тригонометрические функции используются при решении тригонометрических уравнений, в задачах на углы и в математическом анализе. Ограничения областей значений обеспечивают однозначность.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Обратная функция отвечает на вопрос: какой угол даёт данное значение синуса, косинуса или тангенса?",
    blocks: [
      {
        t: "p",
        text: "arcsin x — это угол от −90° до 90°, синус которого равен x. arccos x — угол от 0° до 180°. Ограничения нужны, чтобы ответ был единственным.",
      },
      {
        t: "p",
        text: "arctg x — угол от −90° до 90°, arcctg x — угол от 0° до 180°. Поэтому arcsin и arctg нечётны, а arccos и arcctg меняются по формуле с π.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\arcsin\frac12\).`,
      steps: [
        {
          text: "Ищем угол из [−π/2; π/2], синус которого равен 1/2.",
          why: "Определение арксинуса.",
        },
        {
          text: String.raw`\(\sin\frac\pi6=\frac12\), значит \(\arcsin\frac12=\frac\pi6\).`,
          why: "Угол π/6 лежит в нужном промежутке.",
        },
      ],
      answer: String.raw`\(\frac\pi6\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\arccos\left(-\frac{\sqrt3}{2}\right)\).`,
      steps: [
        {
          text: String.raw`Ищем угол из [0; π], косинус которого равен \(-\frac{\sqrt3}{2}\).`,
          why: "Определение арккосинуса.",
        },
        {
          text: String.raw`\(\arccos\left(-\frac{\sqrt3}{2}\right)=\pi-\arccos\frac{\sqrt3}{2}\).`,
          why: "Свойство арккосинуса отрицательного числа.",
        },
        {
          text: String.raw`\(\arccos\frac{\sqrt3}{2}=\frac\pi6\), поэтому ответ \(\pi-\frac\pi6=\frac{5\pi}{6}\).`,
          why: "Вычислили и вычли.",
        },
      ],
      answer: String.raw`\(\frac{5\pi}{6}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\sin\left(\arccos\frac35\right)\).`,
      steps: [
        {
          text: "Пусть α = arccos(3/5). Тогда cos α = 3/5 и α ∈ [0; π].",
          why: "Определение арккосинуса.",
        },
        {
          text: String.raw`\(\sin\alpha=\sqrt{1-\cos^2\alpha}=\sqrt{1-\frac9{25}}=\frac45\).`,
          why: "Синус на [0; π] неотрицателен, поэтому берём плюс.",
        },
      ],
      answer: String.raw`\(\frac45\)`,
    },
  ],

  problems: [
    {
      id: "tinv-1",
      statement: String.raw`Вычислите \(\arcsin\frac12\).`,
      hints: [
        "Ищите угол из [−π/2; π/2].",
        String.raw`\(\sin\frac\pi6=\frac12\).`,
      ],
      answer: String.raw`\(\frac\pi6\)`,
      check: ["pi/6", "π/6"],
      solution: [
        { t: "formula", latex: String.raw`\arcsin\frac12=\frac\pi6.` },
      ],
    },
    {
      id: "tinv-2",
      statement: String.raw`Вычислите \(\arccos0\).`,
      hints: [
        "Ищите угол из [0; π].",
        String.raw`\(\cos\frac\pi2=0\).`,
      ],
      answer: String.raw`\(\frac\pi2\)`,
      check: ["pi/2", "π/2"],
      solution: [
        { t: "formula", latex: String.raw`\arccos0=\frac\pi2.` },
      ],
    },
    {
      id: "tinv-3",
      statement: String.raw`Вычислите \(\operatorname{arctg}1\).`,
      hints: [
        "Ищите угол из (−π/2; π/2).",
        String.raw`\(\tan\frac\pi4=1\).`,
      ],
      answer: String.raw`\(\frac\pi4\)`,
      check: ["pi/4", "π/4"],
      solution: [
        { t: "formula", latex: String.raw`\operatorname{arctg}1=\frac\pi4.` },
      ],
    },
    {
      id: "tinv-4",
      statement: String.raw`Вычислите \(\operatorname{arcctg}\sqrt3\).`,
      hints: [
        "Ищите угол из (0; π).",
        String.raw`\(\cot\frac\pi6=\sqrt3\).`,
      ],
      answer: String.raw`\(\frac\pi6\)`,
      check: ["pi/6", "π/6"],
      solution: [
        { t: "formula", latex: String.raw`\operatorname{arcctg}\sqrt3=\frac\pi6.` },
      ],
    },
    {
      id: "tinv-5",
      statement: String.raw`Вычислите \(\arcsin\left(-\frac{\sqrt3}{2}\right)\).`,
      hints: [
        "Арксинус — нечётная функция.",
        String.raw`\(\arcsin\frac{\sqrt3}{2}=\frac\pi3\).`,
      ],
      answer: String.raw`\(-\frac\pi3\)`,
      check: ["-pi/3", "−pi/3", "-π/3", "−π/3"],
      solution: [
        { t: "formula", latex: String.raw`\arcsin\left(-\frac{\sqrt3}{2}\right)=-\frac\pi3.` },
      ],
    },
    {
      id: "tinv-6",
      statement: String.raw`Вычислите \(\arccos\left(-\frac12\right)\).`,
      hints: [
        String.raw`Используйте \(\arccos(-x)=\pi-\arccos x\).`,
        String.raw`\(\arccos\frac12=\frac\pi3\).`,
      ],
      answer: String.raw`\(\frac{2\pi}{3}\)`,
      check: ["2pi/3", "2π/3"],
      solution: [
        { t: "formula", latex: String.raw`\arccos\left(-\frac12\right)=\pi-\frac\pi3=\frac{2\pi}{3}.` },
      ],
    },
    {
      id: "tinv-7",
      statement: String.raw`Вычислите \(\sin\left(\arccos\frac45\right)\).`,
      hints: [
        String.raw`\(\sin(\arccos x)=\sqrt{1-x^2}\).`,
        String.raw`\(\sqrt{1-\frac{16}{25}}=\frac35\).`,
      ],
      answer: String.raw`\(\frac35\)`,
      check: ["3/5", "0.6", "0,6"],
      solution: [
        { t: "formula", latex: String.raw`\sin\left(\arccos\frac45\right)=\sqrt{1-\frac{16}{25}}=\frac35.` },
      ],
    },
    {
      id: "tinv-8",
      statement: String.raw`Вычислите \(\arcsin\frac{\sqrt2}{2}+\arccos\frac{\sqrt2}{2}\).`,
      hints: [
        "Используйте связь арксинуса и арккосинуса.",
        String.raw`\(\arcsin x+\arccos x=\frac\pi2\).`,
      ],
      answer: String.raw`\(\frac\pi2\)`,
      check: ["pi/2", "π/2"],
      solution: [
        { t: "formula", latex: String.raw`\arcsin\frac{\sqrt2}{2}+\arccos\frac{\sqrt2}{2}=\frac\pi2.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что arcsin(sin x) = x для любого x. Равенство верно только на отрезке [−π/2; π/2].",
    String.raw`Путают области значений: у \(\arcsin\) это \([-\frac\pi2;\frac\pi2]\), у \(\arccos\) — \([0;\pi]\).`,
    String.raw`Считают \(\arccos(-x)=-\arccos x\). На самом деле \(\arccos(-x)=\pi-\arccos x\).`,
    String.raw`Считают \(\arcsin x+\arccos x=\pi\). Верно: сумма равна \(\frac\pi2\).`,
    "Забывают, что арксинус и арккосинус определены только при |x| ≤ 1.",
    "Путают области значений арктангенса и арккотангенса.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Функция или правило", "Запись"],
    rows: [
      ["Арксинус", String.raw`\(\sin(\arcsin x)=x\), \(x\in[-1;1]\)`],
      ["Арккосинус", String.raw`\(\cos(\arccos x)=x\), \(x\in[-1;1]\)`],
      ["Связь", String.raw`\(\arcsin x+\arccos x=\frac\pi2\)`],
      ["Арктангенс", String.raw`\(\tan(\operatorname{arctg}x)=x\)`],
      ["Арккотангенс", String.raw`\(\cot(\operatorname{arcctg}x)=x\)`],
      ["Связь", String.raw`\(\operatorname{arctg}x+\operatorname{arcctg}x=\frac\pi2\)`],
      ["Арксинус отрицательного", String.raw`\(\arcsin(-x)=-\arcsin x\)`],
      ["Арккосинус отрицательного", String.raw`\(\arccos(-x)=\pi-\arccos x\)`],
    ],
  },

  cards: [
    {
      id: "tinv-card-1",
      front: "Что такое arcsin x?",
      back: "Угол из [−π/2; π/2], синус которого равен x.",
    },
    {
      id: "tinv-card-2",
      front: "Какая область значений у arccos x?",
      back: "От 0 до π.",
    },
    {
      id: "tinv-card-3",
      front: "Чему равно arcsin x + arccos x?",
      back: "π/2 для x ∈ [−1; 1].",
    },
  ],

  related: ["math-trig-basics", "math-trig-identity", "math-trig-transform"],
};
