/* ============================================================
   Тема «Лабораторные работы».
   Раздел: Методы научного познания (физика).
   ============================================================ */

export default {
  id: "phys-meth-lab",

  theory: [
    { t: "h", text: "Лабораторные работы" },
    {
      t: "definition",
      term: "Лабораторная работа",
      text: "Практическая работа, в которой физическая величина измеряется с помощью оборудования.",
    },
    {
      t: "definition",
      term: "Оборудование",
      text: "Приборы и материалы, необходимые для выполнения лабораторной работы.",
    },
    {
      t: "law",
      title: "Лабораторные работы",
      statement: "Лабораторная работа включает цель, оборудование, ход работы, измерения, таблицу и вывод.",
      formula: String.raw`a=\frac{2s}{t^2}`,
      conditions: "Равноускоренное движение.",
      meaning: "Измерение ускорения по пути и времени.",
    },
    {
      t: "law",
      title: "Оформление",
      statement: "Результаты измерений записывают в таблицу и обрабатывают с учётом погрешностей.",
      formula: String.raw`R=\frac UI`,
      conditions: "Измерение сопротивления.",
      meaning: "Расчёт по закону Ома.",
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{2s}{t^2}`,
      caption: "Ускорение",
      variables: String.raw`\(s\) — путь, \(t\) — время.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(s=1\), \(t=2\): \(a=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`R=\frac UI`,
      caption: "Сопротивление",
      variables: String.raw`\(U\) — напряжение, \(I\) — ток.`,
      conditions: "Закон Ома.",
      example: String.raw`\(U=6\), \(I=2\): \(R=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac{RS}{l}`,
      caption: "Удельное сопротивление",
      variables: String.raw`\(S\) — сечение, \(l\) — длина.`,
      conditions: "Однородный проводник.",
      example: String.raw`\(\rho=RS/l\).`,
    },
    {
      t: "formula",
      latex: String.raw`D=\frac1F`,
      caption: "Оптическая сила",
      variables: String.raw`\(F\) — фокусное расстояние.`,
      conditions: "Линза.",
      example: String.raw`\(F=0{,}2\): \(D=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`T=2\pi\sqrt{\frac lg}`,
      caption: "Период маятника",
      variables: String.raw`\(l\) — длина, \(g\) — ускорение.`,
      conditions: "Математический маятник.",
      example: String.raw`\(T=2\pi\sqrt{l/g}\).`,
    },
    {
      t: "formula",
      latex: String.raw`g=\frac{4\pi^2l}{T^2}`,
      caption: "Ускорение свободного падения",
      variables: String.raw`\(l\) — длина маятника.`,
      conditions: "Математический маятник.",
      example: String.raw`\(l=1\), \(T=2\): \(g\approx9{,}87\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q=cm\Delta T`,
      caption: "Количество теплоты",
      variables: String.raw`\(c\) — удельная теплоёмкость, \(m\) — масса.`,
      conditions: "Нагревание.",
      example: String.raw`\(Q=cm\Delta T\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac c\nu`,
      caption: "Длина волны",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Волна.",
      example: String.raw`\(\lambda=c/\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`F=mg`,
      caption: "Сила тяжести",
      variables: String.raw`\(m\) — масса, \(g\) — ускорение.`,
      conditions: "Вблизи Земли.",
      example: String.raw`\(F=mg\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac st`,
      caption: "Скорость",
      variables: String.raw`\(s\) — путь, \(t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(s=6\), \(t=2\): \(v=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{\Delta y}{\Delta x}`,
      caption: "Угловой коэффициент",
      variables: String.raw`\(\Delta y,\Delta x\) — изменения.`,
      conditions: "График.",
      example: String.raw`\(k=2\).`,
    },
    {
      t: "derivation",
      title: "Ускорение свободного падения",
      open: true,
      blocks: [
        { t: "p", text: "Период маятника T = 2π√(l/g)." },
        { t: "formula", latex: String.raw`T^2=\frac{4\pi^2l}{g}.` },
        { t: "formula", latex: String.raw`g=\frac{4\pi^2l}{T^2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Обработка результатов",
      statement: "Результат лабораторной работы получают по расчётной формуле и оценивают погрешность.",
      conditions: "Лабораторная работа.",
      proof: [
        { t: "p", text: "Измеряют величины, входящие в формулу." },
        { t: "p", text: "Вычисляют результат и сравнивают с табличным значением." },
      ],
    },
    {
      t: "svg",
      title: "Лабораторная установка",
      caption: "Измерения проводят с помощью приборов и записывают в таблицу.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Лабораторная установка">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="140" width="360" height="20"/>
    <line x1="180" y1="140" x2="180" y2="60"/>
    <line x1="180" y1="60" x2="280" y2="60"/>
    <circle cx="300" cy="100" r="20"/>
    <line x1="300" y1="120" x2="300" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="200" y="45">маятник</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Лабораторные работы помогают применить теорию на практике. Важно правильно записать измерения, обработать их и сделать вывод.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "В лабораторной работе мы измеряем величину и считаем результат.",
    blocks: [
      {
        t: "p",
        text: "Измеряют длину, время, напряжение или силу тока.",
      },
      {
        t: "p",
        text: "Результаты записывают в таблицу.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Путь \(1\) м, время \(2\) с. Найдите ускорение при равноускоренном движении.`,
      steps: [
        {
          text: String.raw`\(a=2s/t^2\).`,
          why: "Формула ускорения.",
        },
        {
          text: String.raw`\(a=0{,}5\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5 м/с²",
    },
    {
      title: "Средний пример",
      statement: String.raw`Напряжение \(6\) В, ток \(2\) А. Найдите сопротивление.`,
      steps: [
        {
          text: String.raw`\(R=U/I\).`,
          why: "Закон Ома.",
        },
        {
          text: String.raw`\(R=3\) Ом.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 Ом",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Длина маятника \(1\) м, период \(2\) с. Найдите \(g\).`,
      steps: [
        {
          text: String.raw`\(g=4\pi^2l/T^2\).`,
          why: "Формула периода.",
        },
        {
          text: String.raw`\(g\approx9{,}87\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "≈9,87 м/с²",
    },
  ],

  problems: [
    {
      id: "phlab-1",
      statement: String.raw`Путь \(1\) м, время \(2\) с. Найдите ускорение.`,
      hints: [
        String.raw`\(a=2s/t^2\).`,
        "Ответ 0,5 м/с².",
      ],
      answer: "0,5 м/с²",
      check: ["0.5", "0,5", "0.5м/с²", "0,5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=0{,}5.` },
      ],
    },
    {
      id: "phlab-2",
      statement: String.raw`Напряжение \(6\) В, ток \(2\) А. Найдите сопротивление.`,
      hints: [
        String.raw`\(R=U/I\).`,
        "Ответ 3 Ом.",
      ],
      answer: "3 Ом",
      check: ["3", "3Ом", "3 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=3.` },
      ],
    },
    {
      id: "phlab-3",
      statement: String.raw`Длина маятника \(1\) м, период \(2\) с. Найдите \(g\).`,
      hints: [
        String.raw`\(g=4\pi^2l/T^2\).`,
        "Ответ ≈9,87 м/с².",
      ],
      answer: "≈9,87 м/с²",
      check: ["9.87", "9,87", "9.87м/с²", "9,87 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`g\approx9{,}87.` },
      ],
    },
    {
      id: "phlab-4",
      statement: String.raw`Путь \(4\) м, время \(2\) с. Найдите скорость при равномерном движении.`,
      hints: [
        String.raw`\(v=s/t\).`,
        "Ответ 2 м/с.",
      ],
      answer: "2 м/с",
      check: ["2", "2м/с", "2 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=2.` },
      ],
    },
    {
      id: "phlab-5",
      statement: String.raw`Фокусное расстояние \(0{,}25\) м. Найдите оптическую силу.`,
      hints: [
        String.raw`\(D=1/F\).`,
        "Ответ 4 дптр.",
      ],
      answer: "4 дптр",
      check: ["4", "4дптр", "4 дптр"],
      solution: [
        { t: "formula", latex: String.raw`D=4.` },
      ],
    },
    {
      id: "phlab-6",
      statement: String.raw`Сила \(5\) Н, путь \(2\) м. Найдите работу.`,
      hints: [
        String.raw`\(A=Fs\).`,
        "Ответ 10 Дж.",
      ],
      answer: "10 Дж",
      check: ["10", "10Дж", "10 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=10.` },
      ],
    },
    {
      id: "phlab-7",
      statement: String.raw`Масса \(0{,}2\) кг, \(g=10\) м/с². Найдите силу тяжести.`,
      hints: [
        String.raw`\(F=mg\).`,
        "Ответ 2 Н.",
      ],
      answer: "2 Н",
      check: ["2", "2Н", "2 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=2.` },
      ],
    },
    {
      id: "phlab-8",
      statement: String.raw`Напряжение \(12\) В, ток \(3\) А. Найдите сопротивление.`,
      hints: [
        String.raw`\(12/3\).`,
        "Ответ 4 Ом.",
      ],
      answer: "4 Ом",
      check: ["4", "4Ом", "4 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Не записывают единицы измерения.",
    "Не проводят повторные измерения.",
    "Неверно оформляют таблицу.",
    "Забывают оценить погрешность.",
    "Не делают вывод.",
    "Путают расчетную формулу и измеряемую величину.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Ускорение", String.raw`\(a=2s/t^2\)`],
      ["Сопротивление", String.raw`\(R=U/I\)`],
      ["Удельное сопротивление", String.raw`\(\rho=RS/l\)`],
      ["Оптическая сила", String.raw`\(D=1/F\)`],
      ["Период маятника", String.raw`\(T=2\pi\sqrt{l/g}\)`],
      ["Ускорение свободного падения", String.raw`\(g=4\pi^2l/T^2\)`],
      ["Количество теплоты", String.raw`\(Q=cm\Delta T\)`],
      ["Длина волны", String.raw`\(\lambda=c/\nu\)`],
    ],
  },

  cards: [
    {
      id: "phlab-card-1",
      front: "Ускорение при равноускоренном движении?",
      back: "a = 2s/t².",
    },
    {
      id: "phlab-card-2",
      front: "Сопротивление по закону Ома?",
      back: "R = U/I.",
    },
    {
      id: "phlab-card-3",
      front: "Ускорение свободного падения по маятнику?",
      back: "g = 4π²l/T².",
    },
  ],

  related: ["phys-meth-experiment", "phys-meth-errors", "phys-meth-graphs"],
};
