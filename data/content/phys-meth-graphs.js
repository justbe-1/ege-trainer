/* ============================================================
   Тема «Чтение графиков и таблиц».
   Раздел: Методы научного познания (физика).
   ============================================================ */

export default {
  id: "phys-meth-graphs",

  theory: [
    { t: "h", text: "Графики и таблицы" },
    {
      t: "definition",
      term: "График",
      text: "Представление зависимости одной величины от другой в виде линии на координатной плоскости.",
    },
    {
      t: "definition",
      term: "Таблица",
      text: "Представление данных в виде строк и столбцов.",
    },
    {
      t: "law",
      title: "Графики",
      statement: "По графику зависимости можно определить значения величин, угловой коэффициент и характер зависимости.",
      formula: String.raw`k=\frac{\Delta y}{\Delta x}`,
      conditions: "Линейный участок графика.",
      meaning: "Угловой коэффициент равен скорости изменения величины.",
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{\Delta y}{\Delta x}`,
      caption: "Угловой коэффициент",
      variables: String.raw`\(\Delta y,\Delta x\) — изменения величин.`,
      conditions: "График зависимости.",
      example: String.raw`Точки \((0;0)\) и \((2;4)\): \(k=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=kx+b`,
      caption: "Линейная зависимость",
      variables: String.raw`\(k\) — угловой коэффициент, \(b\) — свободный член.`,
      conditions: "Линейная зависимость.",
      example: String.raw`Прямая линия на графике.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{\Delta s}{\Delta t}`,
      caption: "Скорость по графику",
      variables: String.raw`\(\Delta s\) — путь, \(\Delta t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(s=6\), \(t=2\): \(v=3\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{\Delta v}{\Delta t}`,
      caption: "Ускорение по графику",
      variables: String.raw`\(\Delta v\) — изменение скорости.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(\Delta v=6\), \(\Delta t=3\): \(a=2\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`s=vt`,
      caption: "Путь",
      variables: String.raw`\(v\) — скорость, \(t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(v=3\), \(t=2\): \(s=6\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`P=UI`,
      caption: "Мощность",
      variables: String.raw`\(U\) — напряжение, \(I\) — ток.`,
      conditions: "Участок цепи.",
      example: String.raw`По таблице значений U и I.`,
    },
    {
      t: "formula",
      latex: String.raw`F=mg`,
      caption: "Сила тяжести",
      variables: String.raw`\(m\) — масса, \(g\) — ускорение свободного падения.`,
      conditions: "Вблизи поверхности Земли.",
      example: String.raw`\(m=2\), \(g=10\): \(F=20\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac mV`,
      caption: "Плотность",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Однородное тело.",
      example: String.raw`\(m=6\), \(V=2\): \(\rho=3\) кг/м³.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Колебания.",
      example: String.raw`\(\nu=2\): \(T=0{,}5\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Fs`,
      caption: "Работа",
      variables: String.raw`\(F\) — сила, \(s\) — путь.`,
      conditions: "Сила вдоль перемещения.",
      example: String.raw`\(F=5\), \(s=2\): \(A=10\) Дж.`,
    },
    {
      t: "law",
      title: "Таблицы",
      statement: "При работе с таблицей важно учитывать единицы измерения и точность данных.",
      formula: String.raw`y=kx+b`,
      conditions: "Табличные данные.",
      meaning: "Таблица позволяет находить зависимости между величинами.",
    },
    {
      t: "derivation",
      title: "Угловой коэффициент",
      open: true,
      blocks: [
        { t: "p", text: "Для линейной зависимости y = kx + b." },
        { t: "formula", latex: String.raw`k=\frac{\Delta y}{\Delta x}.` },
        { t: "p", text: "Угловой коэффициент показывает скорость изменения." },
      ],
    },
    {
      t: "theorem",
      title: "Чтение графиков",
      statement: "Угловой коэффициент линейного графика равен отношению изменений величин.",
      conditions: "Линейный график.",
      proof: [
        { t: "p", text: "Для y = kx + b приращение равно kΔx." },
        { t: "p", text: "Отсюда k = Δy/Δx." },
      ],
    },
    {
      t: "svg",
      title: "График зависимости",
      caption: "По графику определяют угловой коэффициент и значения величин.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="График зависимости">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="220" x2="480" y2="220"/>
    <line x1="80" y1="220" x2="80" y2="60"/>
    <line x1="100" y1="200" x2="440" y2="80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="485" y="225">x</text>
    <text x="50" y="60">y</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Графики и таблицы позволяют находить значения величин, угловые коэффициенты и зависимости. Важно учитывать масштаб, единицы измерения и точность.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "График показывает, как одна величина зависит от другой.",
    blocks: [
      {
        t: "p",
        text: "Наклон прямой равен скорости изменения.",
      },
      {
        t: "p",
        text: "В таблице данные записаны по строкам и столбцам.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`На графике точки \((0;0)\) и \((2;4)\). Найдите угловой коэффициент.`,
      steps: [
        {
          text: String.raw`\(k=\Delta y/\Delta x\).`,
          why: "Определение коэффициента.",
        },
        {
          text: String.raw`\(k=4/2=2\).`,
          why: "Вычисление.",
        },
      ],
      answer: "2",
    },
    {
      title: "Средний пример",
      statement: String.raw`По графику путь \(6\) м за \(2\) с. Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=\Delta s/\Delta t\).`,
          why: "Скорость по графику.",
        },
        {
          text: String.raw`\(v=3\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 м/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Скорость изменилась на \(6\) м/с за \(3\) с. Найдите ускорение.`,
      steps: [
        {
          text: String.raw`\(a=\Delta v/\Delta t\).`,
          why: "Ускорение по графику.",
        },
        {
          text: String.raw`\(a=2\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "2 м/с²",
    },
  ],

  problems: [
    {
      id: "phgr-1",
      statement: String.raw`На графике точки \((0;0)\) и \((2;4)\). Найдите угловой коэффициент.`,
      hints: [
        String.raw`\(k=\Delta y/\Delta x\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`k=2.` },
      ],
    },
    {
      id: "phgr-2",
      statement: String.raw`По графику путь \(6\) м за \(2\) с. Найдите скорость.`,
      hints: [
        String.raw`\(v=6/2\).`,
        "Ответ 3 м/с.",
      ],
      answer: "3 м/с",
      check: ["3", "3м/с", "3 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=3.` },
      ],
    },
    {
      id: "phgr-3",
      statement: String.raw`Скорость изменилась на \(6\) м/с за \(3\) с. Найдите ускорение.`,
      hints: [
        String.raw`\(a=6/3\).`,
        "Ответ 2 м/с².",
      ],
      answer: "2 м/с²",
      check: ["2", "2м/с²", "2 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=2.` },
      ],
    },
    {
      id: "phgr-4",
      statement: String.raw`На графике точки \((0;0)\) и \((3;12)\). Найдите угловой коэффициент.`,
      hints: [
        String.raw`\(12/3\).`,
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`k=4.` },
      ],
    },
    {
      id: "phgr-5",
      statement: String.raw`Мощность \(100\) Вт, напряжение \(20\) В. Найдите силу тока.`,
      hints: [
        String.raw`\(I=P/U\).`,
        "Ответ 5 А.",
      ],
      answer: "5 А",
      check: ["5", "5А", "5 А"],
      solution: [
        { t: "formula", latex: String.raw`I=5.` },
      ],
    },
    {
      id: "phgr-6",
      statement: String.raw`Масса \(2\) кг, \(g=10\) м/с². Найдите силу тяжести.`,
      hints: [
        String.raw`\(F=mg\).`,
        "Ответ 20 Н.",
      ],
      answer: "20 Н",
      check: ["20", "20Н", "20 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=20.` },
      ],
    },
    {
      id: "phgr-7",
      statement: String.raw`Плотность \(3\) кг/м³, объём \(2\) м³. Найдите массу.`,
      hints: [
        String.raw`\(m=\rho V\).`,
        "Ответ 6 кг.",
      ],
      answer: "6 кг",
      check: ["6", "6кг", "6 кг"],
      solution: [
        { t: "formula", latex: String.raw`m=6.` },
      ],
    },
    {
      id: "phgr-8",
      statement: String.raw`Частота \(2\) Гц. Найдите период.`,
      hints: [
        String.raw`\(T=1/\nu\).`,
        "Ответ 0,5 с.",
      ],
      answer: "0,5 с",
      check: ["0.5", "0,5", "0.5с", "0,5 с"],
      solution: [
        { t: "formula", latex: String.raw`T=0{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Не учитывают масштаб осей.",
    "Забывают единицы измерения.",
    "Путают наклон и значение функции.",
    "Неверно читают таблицу.",
    "Путают прямую и обратную зависимость.",
    "Ошибаются в размерностях.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Угловой коэффициент", String.raw`\(k=\Delta y/\Delta x\)`],
      ["Линейная зависимость", String.raw`\(y=kx+b\)`],
      ["Скорость", String.raw`\(v=\Delta s/\Delta t\)`],
      ["Ускорение", String.raw`\(a=\Delta v/\Delta t\)`],
      ["Путь", String.raw`\(s=vt\)`],
      ["Мощность", String.raw`\(P=UI\)`],
      ["Сила тяжести", String.raw`\(F=mg\)`],
      ["Плотность", String.raw`\(\rho=m/V\)`],
    ],
  },

  cards: [
    {
      id: "phgr-card-1",
      front: "Угловой коэффициент?",
      back: "k = Δy/Δx.",
    },
    {
      id: "phgr-card-2",
      front: "Скорость по графику?",
      back: "v = Δs/Δt.",
    },
    {
      id: "phgr-card-3",
      front: "Линейная зависимость?",
      back: "y = kx + b.",
    },
  ],

  related: ["phys-meth-errors", "phys-kin-uniform", "phys-meth-units"],
};
