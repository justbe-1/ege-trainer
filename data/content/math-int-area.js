/* ============================================================
   Тема «Площадь криволинейной трапеции».
   Раздел: Первообразная и интеграл (математика).
   ============================================================ */

export default {
  id: "math-int-area",

  theory: [
    { t: "h", text: "Криволинейная трапеция" },
    {
      t: "definition",
      term: "Криволинейная трапеция",
      text: String.raw`Фигура, ограниченная графиком функции \(y=f(x)\), осью Ox и прямыми \(x=a\), \(x=b\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\int_a^b f(x)\,dx`,
      caption: "Площадь при f(x) ≥ 0",
      variables: String.raw`\([a;b]\) — отрезок.`,
      conditions: "f неотрицательна и непрерывна на отрезке.",
      example: String.raw`\(f(x)=x^2\) на \([0;2]\): \(S=\frac83\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\int_a^b |f(x)|\,dx`,
      caption: "Площадь с учётом знака",
      variables: String.raw`\(|f|\) — модуль функции.`,
      conditions: "Функция может менять знак.",
      example: String.raw`\(f(x)=x\) на \([-1;1]\): \(S=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=-\int_a^b f(x)\,dx`,
      caption: "Площадь при f(x) ≤ 0",
      variables: String.raw`\(f(x)\le0\).`,
      conditions: "График ниже оси Ox.",
      example: String.raw`\(f(x)=-x^2\) на \([0;1]\): \(S=\frac13\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=F(b)-F(a)`,
      caption: "Через первообразную",
      variables: String.raw`\(F'=f\ge0\).`,
      conditions: "f непрерывна и неотрицательна.",
      example: String.raw`\(f(x)=2x\), \(F(x)=x^2\) на \([0;2]\): \(S=4\).`,
    },
    { t: "h", text: "Площадь между графиками" },
    {
      t: "formula",
      latex: String.raw`S=\int_a^b(f(x)-g(x))\,dx`,
      caption: "Площадь между графиками при f ≥ g",
      variables: String.raw`\(f,g\) — функции.`,
      conditions: String.raw`\(f(x)\ge g(x)\) на \([a;b]\).`,
      example: String.raw`Между \(y=x\) и \(y=x^2\) на \([0;1]\): \(S=\frac16\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\int_a^b(g(x)-f(x))\,dx`,
      caption: "Если график g выше",
      variables: String.raw`\(g(x)\ge f(x)\).`,
      conditions: String.raw`\(g(x)\ge f(x)\) на отрезке.`,
      example: String.raw`Между \(y=2x\) и \(y=x^2\) на \([0;2]\): \(S=\frac43\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\int_a^c(f(x)-g(x))\,dx+\int_c^b(g(x)-f(x))\,dx`,
      caption: "Если графики пересекаются",
      variables: String.raw`\(c\) — точка пересечения.`,
      conditions: "На разных частях верхняя функция разная.",
      example: String.raw`\(y=x\) и \(y=x^2\): \(c=0\) или \(c=1\).`,
    },
    { t: "h", text: "Площадь относительно оси Oy" },
    {
      t: "formula",
      latex: String.raw`S=\int_c^d x(y)\,dy`,
      caption: "Площадь слева от графика x = x(y)",
      variables: String.raw`\(x(y)\ge0\).`,
      conditions: "x(y) неотрицательна на отрезке [c; d].",
      example: String.raw`\(x(y)=y^2\) на \([0;2]\): \(S=\frac83\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\int_c^d |x(y)|\,dy`,
      caption: "Площадь с учётом знака",
      variables: String.raw`\(x(y)\) — функция от y.`,
      conditions: "x(y) может менять знак.",
      example: String.raw`\(x(y)=y\) на \([-1;1]\): \(S=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\int_c^d(x_2(y)-x_1(y))\,dy`,
      caption: "Площадь между графиками в координатах y",
      variables: String.raw`\(x_2(y)\ge x_1(y)\).`,
      conditions: "Правая граница правее левой.",
      example: String.raw`Между \(x=2y\) и \(x=y^2\) на \([0;2]\).`,
    },
    {
      t: "theorem",
      title: "Площадь криволинейной трапеции",
      statement: String.raw`Если \(f(x)\ge0\) и непрерывна на \([a;b]\), то площадь под графиком равна \(\int_a^b f(x)\,dx\).`,
      conditions: "f неотрицательна на отрезке.",
      proof: [
        { t: "p", text: "Интегральные суммы приближают площадь ступенчатой фигуры." },
        { t: "p", text: "Предел интегральных сумм равен площади криволинейной трапеции." },
      ],
    },
    {
      t: "theorem",
      title: "Площадь между графиками",
      statement: String.raw`Если \(f(x)\ge g(x)\) на \([a;b]\), площадь между графиками равна \(\int_a^b(f(x)-g(x))\,dx\).`,
      conditions: "Обе функции непрерывны; верхняя — f.",
      proof: [
        { t: "p", text: "Сдвигаем график g вниз или рассматриваем разность f − g как неотрицательную функцию." },
        { t: "p", text: "Площадь под графиком разности и есть площадь между графиками." },
      ],
    },
    {
      t: "theorem",
      title: "Площадь при смене знака функции",
      statement: "Если функция меняет знак на отрезке, площадь находится интегрированием модуля функции с разбиением по точкам смены знака.",
      conditions: "Функция непрерывна.",
      proof: [
        { t: "p", text: "На участках знакопостоянства площадь равна интегралу с нужным знаком." },
        { t: "p", text: "Складывая площади участков, получаем интеграл модуля." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Площадь между \(y=x\) и \(y=x^2\) на \([0;1]\)`,
      options: {
        data: [{ fn: "x" }, { fn: "x^2" }],
        xDomain: [0, 1.1],
        yDomain: [0, 1.1],
      },
    },
    {
      t: "p",
      text: "Площадь криволинейной трапеции применяется в геометрии, физике и экономике. Важно правильно определить верхнюю и нижнюю функции, точки пересечения и знак интеграла.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Площадь под графиком — это интеграл от функции; между двумя графиками — интеграл от разности.",
    blocks: [
      {
        t: "p",
        text: "Если график ниже оси, интеграл отрицательный, а площадь берут по модулю или со знаком минус.",
      },
      {
        t: "p",
        text: "Если графики пересекаются, площадь считают по частям, определяя, какая функция сверху.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите площадь под графиком \(y=x^2\) на \([0;2]\).`,
      steps: [
        {
          text: String.raw`\(S=\int_0^2 x^2\,dx\).`,
          why: "Функция неотрицательна.",
        },
        {
          text: String.raw`\(S=\frac{x^3}{3}\big|_0^2=\frac83\).`,
          why: "Формула Ньютона–Лейбница.",
        },
      ],
      answer: String.raw`\(\frac83\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите площадь между \(y=x\) и \(y=x^2\) на \([0;1]\).`,
      steps: [
        {
          text: "На [0; 1] прямая y = x лежит выше параболы.",
          why: "Сравнение функций.",
        },
        {
          text: String.raw`\(S=\int_0^1(x-x^2)\,dx\).`,
          why: "Формула площади между графиками.",
        },
        {
          text: String.raw`\(S=\left(\frac{x^2}{2}-\frac{x^3}{3}\right)\big|_0^1=\frac16\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac16\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите площадь между \(y=2x\) и \(y=x^2\) на \([0;2]\).`,
      steps: [
        {
          text: String.raw`На \([0;2]\) прямая выше параболы.`,
          why: "Проверка порядка.",
        },
        {
          text: String.raw`\(S=\int_0^2(2x-x^2)\,dx\).`,
          why: "Разность функций.",
        },
        {
          text: String.raw`\(S=\left(x^2-\frac{x^3}{3}\right)\big|_0^2=4-\frac83=\frac43\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac43\)`,
    },
  ],

  problems: [
    {
      id: "iarea-1",
      statement: String.raw`Найдите площадь под графиком \(y=x^2\) на \([0;1]\).`,
      hints: [
        String.raw`\(S=\int_0^1 x^2\,dx\).`,
        String.raw`\(\frac13\).`,
      ],
      answer: String.raw`\(\frac13\)`,
      check: ["1/3", "0.333", "0,333"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac{x^3}{3}\Big|_0^1=\frac13.` },
      ],
    },
    {
      id: "iarea-2",
      statement: String.raw`Найдите площадь под графиком \(y=x^2\) на \([0;2]\).`,
      hints: [
        String.raw`\(S=\int_0^2 x^2\,dx\).`,
        String.raw`\(\frac83\).`,
      ],
      answer: String.raw`\(\frac83\)`,
      check: ["8/3", "2.667", "2,667"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac83.` },
      ],
    },
    {
      id: "iarea-3",
      statement: String.raw`Найдите площадь под графиком \(y=2x\) на \([0;2]\).`,
      hints: [
        String.raw`\(S=\int_0^2 2x\,dx\).`,
        String.raw`\(x^2\big|_0^2=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`S=4.` },
      ],
    },
    {
      id: "iarea-4",
      statement: String.raw`Найдите площадь под графиком \(y=\sqrt x\) на \([0;4]\).`,
      hints: [
        String.raw`\(\int x^{1/2}\,dx=\frac{2}{3}x^{3/2}\).`,
        String.raw`\(\frac23\cdot8=\frac{16}{3}\).`,
      ],
      answer: String.raw`\(\frac{16}{3}\)`,
      check: ["16/3", "5.333", "5,333"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac23x^{3/2}\Big|_0^4=\frac{16}{3}.` },
      ],
    },
    {
      id: "iarea-5",
      statement: String.raw`Найдите площадь под графиком \(y=\frac1x\) на \([1;2]\).`,
      hints: [
        String.raw`\(S=\int_1^2\frac1x\,dx\).`,
        String.raw`\(\ln2\).`,
      ],
      answer: String.raw`\(\ln2\)`,
      check: ["ln2", "ln(2)", "0.693"],
      solution: [
        { t: "formula", latex: String.raw`S=\ln2.` },
      ],
    },
    {
      id: "iarea-6",
      statement: String.raw`Найдите площадь между \(y=x\) и \(y=x^2\) на \([0;1]\).`,
      hints: [
        "На [0;1] прямая выше параболы.",
        String.raw`\(S=\int_0^1(x-x^2)\,dx\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.167", "0,167"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac16.` },
      ],
    },
    {
      id: "iarea-7",
      statement: String.raw`Найдите площадь между \(y=2x\) и \(y=x^2\) на \([0;2]\).`,
      hints: [
        "Прямая выше параболы.",
        String.raw`\(S=\int_0^2(2x-x^2)\,dx\).`,
      ],
      answer: String.raw`\(\frac43\)`,
      check: ["4/3", "1.333", "1,333"],
      solution: [
        { t: "formula", latex: String.raw`S=\frac43.` },
      ],
    },
    {
      id: "iarea-8",
      statement: String.raw`Найдите площадь под графиком \(y=\sin x\) на \([0;\pi]\).`,
      hints: [
        String.raw`\(S=\int_0^\pi\sin x\,dx\).`,
        String.raw`\(-\cos x\big|_0^\pi=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`S=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают проверить, какая функция выше на отрезке.",
    "Не находят точки пересечения графиков.",
    "Берут интеграл от отрицательной функции и получают отрицательную площадь.",
    String.raw`Забывают модуль при вычислении площади под осью Ox.`,
    "Путают площадь между графиками с разностью площадей без учёта пересечений.",
    "Не учитывают, что верхняя и нижняя функции могут меняться местами.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Ситуация", "Формула"],
    rows: [
      ["f ≥ 0", String.raw`\(S=\int_a^b f(x)\,dx\)`],
      ["f ≤ 0", String.raw`\(S=-\int_a^b f(x)\,dx\)`],
      ["Общий случай", String.raw`\(S=\int_a^b |f(x)|\,dx\)`],
      ["f выше g", String.raw`\(S=\int_a^b(f-g)\,dx\)`],
      ["g выше f", String.raw`\(S=\int_a^b(g-f)\,dx\)`],
      ["Пересечение", "Разбить на части по точкам пересечения"],
      ["Относительно Oy", String.raw`\(S=\int_c^d x(y)\,dy\)`],
      ["Между графиками по y", String.raw`\(S=\int_c^d(x_2-x_1)\,dy\)`],
    ],
  },

  cards: [
    {
      id: "iarea-card-1",
      front: "Как найти площадь под графиком неотрицательной функции?",
      back: "Интеграл от функции на отрезке.",
    },
    {
      id: "iarea-card-2",
      front: "Как найти площадь между графиками?",
      back: "Интеграл от разности верхней и нижней функций.",
    },
    {
      id: "iarea-card-3",
      front: "Что делать, если графики пересекаются?",
      back: "Разбить отрезок на части по точкам пересечения и сложить площади.",
    },
  ],

  related: ["math-int-definite", "math-int-newton-leibniz", "math-plan-triangle-area"],
};
