/* ============================================================
   Тема «Графики движения».
   Раздел: Кинематика (физика).
   ============================================================ */

export default {
  id: "phys-kin-graphs",

  theory: [
    { t: "h", text: "Чтение графиков движения" },
    {
      t: "definition",
      term: "График координаты",
      text: String.raw`Зависимость координаты тела от времени: \(x(t)\).`,
    },
    {
      t: "definition",
      term: "График скорости",
      text: String.raw`Зависимость проекции скорости от времени: \(v(t)\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{\Delta x}{\Delta t}`,
      caption: "Скорость как наклон графика x(t)",
      variables: String.raw`\(\Delta x\) — изменение координаты.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(\Delta x=20\) м, \(\Delta t=5\) с: \(v=4\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{\Delta v}{\Delta t}`,
      caption: "Ускорение как наклон графика v(t)",
      variables: String.raw`\(\Delta v\) — изменение скорости.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(\Delta v=10\) м/с, \(\Delta t=4\) с: \(a=2{,}5\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{\Delta y}{\Delta x}=\tan\alpha`,
      caption: "Угловой коэффициент",
      variables: String.raw`\(\alpha\) — угол наклона прямой.`,
      conditions: "Прямолинейный участок графика.",
      example: String.raw`Наклон x(t) равен скорости.`,
    },
    {
      t: "law",
      title: "Наклон графика координаты",
      statement: "Наклон прямой на графике x(t) равен проекции скорости.",
      formula: String.raw`v=\frac{\Delta x}{\Delta t}`,
      conditions: "Равномерное движение.",
      meaning: "Чем круче график x(t), тем больше скорость.",
    },
    {
      t: "law",
      title: "Площадь под графиком скорости",
      statement: "Путь (проекция перемещения) равен площади под графиком v(t).",
      formula: String.raw`s=S`,
      conditions: "v(t) не меняет знак.",
      meaning: "Площадь считается между графиком и осью времени.",
    },
    {
      t: "formula",
      latex: String.raw`s=S`,
      caption: "Площадь под графиком",
      variables: String.raw`\(S\) — площадь между графиком v(t) и осью времени.`,
      conditions: "Скорость не меняет знак.",
      example: String.raw`Площадь прямоугольника или трапеции.`,
    },
    {
      t: "formula",
      latex: String.raw`s=vt`,
      caption: "Площадь прямоугольника",
      variables: String.raw`\(v\) — постоянная скорость.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(v=5\) м/с, \(t=4\) с: \(s=20\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`s=\frac{vt}{2}`,
      caption: "Площадь треугольника",
      variables: String.raw`\(v\) — конечная скорость из состояния покоя.`,
      conditions: "Равноускоренное движение из покоя.",
      example: String.raw`\(v=10\) м/с, \(t=4\) с: \(s=20\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`s=\frac{v_1+v_2}{2}t`,
      caption: "Площадь трапеции",
      variables: String.raw`\(v_1,v_2\) — начальная и конечная скорости.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(v_1=2\), \(v_2=10\), \(t=4\): \(s=24\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`s=v_0t+\frac{at^2}{2}`,
      caption: "Путь при равноускоренном движении",
      variables: String.raw`\(v_0\) — начальная скорость.`,
      conditions: "Постоянное ускорение.",
      example: String.raw`\(v_0=2\), \(a=2\), \(t=4\): \(s=24\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`x=x_0+vt`,
      caption: "Координата при равномерном движении",
      variables: String.raw`\(x_0\) — начальная координата.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(x=2+4t\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=v_0+at`,
      caption: "Скорость при равноускоренном движении",
      variables: String.raw`\(v_0\) — начальная скорость.`,
      conditions: "Постоянное ускорение.",
      example: String.raw`\(v=2+2t\).`,
    },
    {
      t: "theorem",
      title: "Наклон графика скорости",
      statement: "Наклон прямой на графике v(t) равен ускорению.",
      conditions: "Равноускоренное движение.",
      proof: [
        { t: "p", text: "Угловой коэффициент прямой равен изменению v, делённому на изменение t." },
        { t: "p", text: "По определению это ускорение." },
      ],
    },
    {
      t: "derivation",
      title: "Вывод пути через площадь трапеции",
      open: true,
      blocks: [
        { t: "p", text: String.raw`При равноускоренном движении график \(v(t)\) — прямая от \(v_0\) до \(v=v_0+at\).` },
        { t: "p", text: "Площадь под графиком — трапеция с основаниями v₀ и v и высотой t." },
        { t: "formula", latex: String.raw`s=\frac{v_0+v}{2}t=\frac{v_0+(v_0+at)}{2}t=v_0t+\frac{at^2}{2}.` },
      ],
    },
    {
      t: "svg",
      title: "Графики координаты и скорости",
      caption: "Наклон x(t) даёт скорость, наклон v(t) — ускорение, площадь под v(t) — путь.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Графики движения">
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <line x1="70" y1="220" x2="250" y2="220"/>
    <line x1="70" y1="220" x2="70" y2="40"/>
    <line x1="330" y1="220" x2="510" y2="220"/>
    <line x1="330" y1="220" x2="330" y2="40"/>
  </g>
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="90" y1="190" x2="220" y2="70"/>
    <line x1="350" y1="190" x2="480" y2="80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="120" y="260">x(t)</text>
    <text x="390" y="260">v(t)</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "По графику x(t) находят скорость как наклон прямой. По графику v(t) находят ускорение как наклон и путь как площадь под графиком. При равноускоренном движении площадь имеет форму трапеции.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Наклон графика — скорость или ускорение, а площадь под графиком скорости — путь.",
    blocks: [
      {
        t: "p",
        text: "Если скорость постоянна 5 м/с, то за 4 с путь 20 м — это площадь прямоугольника на графике v(t).",
      },
      {
        t: "p",
        text: "Если график x(t) поднимается на 20 м за 5 с, скорость равна 4 м/с.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`На графике \(x(t)\) за \(5\) с координата выросла с \(0\) до \(20\) м. Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=\Delta x/\Delta t\).`,
          why: "Наклон графика координаты.",
        },
        {
          text: String.raw`\(v=20/5=4\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 м/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`На графике \(v(t)\) — горизонтальная прямая на уровне \(5\ \mathrm{m/s}\). Найдите путь за \(4\) с.`,
      steps: [
        {
          text: String.raw`\(s=vt\).`,
          why: "Площадь прямоугольника.",
        },
        {
          text: String.raw`\(s=5\cdot4=20\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Скорость выросла с \(0\) до \(10\ \mathrm{m/s}\) за \(4\) с. Найдите ускорение и путь.`,
      steps: [
        {
          text: String.raw`\(a=10/4=2{,}5\) м/с².`,
          why: "Наклон графика v(t).",
        },
        {
          text: String.raw`\(s=10\cdot4/2=20\) м.`,
          why: "Площадь треугольника.",
        },
      ],
      answer: "2,5 м/с², 20 м",
    },
  ],

  problems: [
    {
      id: "phkg-1",
      statement: String.raw`На графике \(x(t)\) за \(5\) с координата выросла с \(0\) до \(20\) м. Найдите скорость.`,
      hints: [
        String.raw`\(v=\Delta x/\Delta t\).`,
        "Ответ 4 м/с.",
      ],
      answer: "4 м/с",
      check: ["4", "4м/с", "4 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=20/5=4.` },
      ],
    },
    {
      id: "phkg-2",
      statement: String.raw`На графике \(v(t)\) — горизонтальная прямая на уровне \(5\ \mathrm{m/s}\). Найдите путь за \(4\) с.`,
      hints: [
        String.raw`\(s=vt\).`,
        "Ответ 20 м.",
      ],
      answer: "20 м",
      check: ["20", "20м", "20 м"],
      solution: [
        { t: "formula", latex: String.raw`s=5\cdot4=20.` },
      ],
    },
    {
      id: "phkg-3",
      statement: String.raw`На графике \(x(t)\) за \(6\) с координата выросла с \(0\) до \(18\) м. Найдите скорость.`,
      hints: [
        String.raw`\(v=18/6\).`,
        "Ответ 3 м/с.",
      ],
      answer: "3 м/с",
      check: ["3", "3м/с", "3 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=18/6=3.` },
      ],
    },
    {
      id: "phkg-4",
      statement: String.raw`Скорость тела постоянна и равна \(10\ \mathrm{m/s}\). Найдите путь за \(2\) с.`,
      hints: [
        String.raw`\(s=vt\).`,
        "Ответ 20 м.",
      ],
      answer: "20 м",
      check: ["20", "20м", "20 м"],
      solution: [
        { t: "formula", latex: String.raw`s=10\cdot2=20.` },
      ],
    },
    {
      id: "phkg-5",
      statement: String.raw`Скорость тела постоянна и равна \(6\ \mathrm{m/s}\). Найдите путь за \(3\) с.`,
      hints: [
        String.raw`\(s=vt\).`,
        "Ответ 18 м.",
      ],
      answer: "18 м",
      check: ["18", "18м", "18 м"],
      solution: [
        { t: "formula", latex: String.raw`s=6\cdot3=18.` },
      ],
    },
    {
      id: "phkg-6",
      statement: String.raw`Скорость выросла с \(0\) до \(10\ \mathrm{m/s}\) за \(4\) с. Найдите ускорение.`,
      hints: [
        String.raw`\(a=\Delta v/\Delta t\).`,
        "Ответ 2,5 м/с².",
      ],
      answer: "2,5 м/с²",
      check: ["2.5", "2,5", "2.5м/с²", "2,5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10/4=2{,}5.` },
      ],
    },
    {
      id: "phkg-7",
      statement: String.raw`Скорость выросла с \(0\) до \(10\ \mathrm{m/s}\) за \(4\) с. Найдите путь.`,
      hints: [
        "Площадь треугольника под графиком.",
        String.raw`\(s=10\cdot4/2=20\) м.`,
      ],
      answer: "20 м",
      check: ["20", "20м", "20 м"],
      solution: [
        { t: "formula", latex: String.raw`s=20.` },
      ],
    },
    {
      id: "phkg-8",
      statement: String.raw`На графике \(x(t)\) за \(6\) с координата выросла с \(0\) до \(30\) м. Найдите скорость.`,
      hints: [
        String.raw`\(v=30/6\).`,
        "Ответ 5 м/с.",
      ],
      answer: "5 м/с",
      check: ["5", "5м/с", "5 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=30/6=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают наклон графика x(t) и наклон графика v(t).",
    "Считают, что площадь под графиком v(t) равна ускорению.",
    "Не учитывают знак скорости при чтении графика.",
    "Берут площадь прямоугольника там, где график образует трапецию.",
    "Неверно определяют масштаб осей.",
    "Считают, что любой график x(t) — прямая.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Что ищем", "Как находим"],
    rows: [
      ["Скорость", "Наклон x(t)"],
      ["Ускорение", "Наклон v(t)"],
      ["Путь", "Площадь под v(t)"],
      ["Равномерное движение", String.raw`\(s=vt\)`],
      ["Из покоя", String.raw`\(s=vt/2\)`],
      ["Равноускоренное", String.raw`\(s=(v_1+v_2)t/2\)`],
      ["Координата", String.raw`\(x=x_0+vt\)`],
      ["Скорость", String.raw`\(v=v_0+at\)`],
    ],
  },

  cards: [
    {
      id: "phkg-card-1",
      front: "Путь на графике v(t)?",
      back: "Площадь под графиком.",
    },
    {
      id: "phkg-card-2",
      front: "Наклон графика x(t)?",
      back: "Скорость.",
    },
    {
      id: "phkg-card-3",
      front: "Наклон графика v(t)?",
      back: "Ускорение.",
    },
  ],

  related: ["phys-kin-uniform", "phys-meth-graphs", "phys-kin-accelerated"],
};
