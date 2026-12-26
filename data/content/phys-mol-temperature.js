/* ============================================================
   Тема «Температура и её шкалы».
   Раздел: Молекулярно-кинетическая теория (физика).
   ============================================================ */

export default {
  id: "phys-mol-temperature",

  theory: [
    { t: "h", text: "Температура" },
    {
      t: "definition",
      term: "Температура",
      text: "Физическая величина, характеризующая степень нагретости тела и среднюю кинетическую энергию молекул.",
    },
    {
      t: "law",
      title: "Температура",
      statement: "Температура является мерой средней кинетической энергии теплового движения молекул.",
      formula: String.raw`T=t+273`,
      conditions: "Переход от шкалы Цельсия к шкале Кельвина.",
      meaning: "Абсолютная температура измеряется в кельвинах.",
    },
    {
      t: "definition",
      term: "Шкала Кельвина",
      text: "Абсолютная шкала температуры, начинающаяся от абсолютного нуля.",
    },
    {
      t: "definition",
      term: "Абсолютный нуль",
      text: "Температура, при которой тепловое движение молекул прекращается; равна −273,15 °C.",
    },
    {
      t: "formula",
      latex: String.raw`T=t+273`,
      caption: "Перевод в кельвины",
      variables: String.raw`\(T\) — температура в кельвинах, \(t\) — в градусах Цельсия.`,
      conditions: "Приближённый перевод.",
      example: String.raw`\(t=20^\circ\mathrm{C}\): \(T=293\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`t=T-273`,
      caption: "Перевод в градусы Цельсия",
      variables: String.raw`\(T\) — температура в кельвинах.`,
      conditions: "Приближённый перевод.",
      example: String.raw`\(T=300\) К: \(t=27^\circ\mathrm{C}\).`,
    },
    {
      t: "formula",
      latex: String.raw`T=t+273{,}15`,
      caption: "Точный перевод",
      variables: String.raw`\(t\) — температура в градусах Цельсия.`,
      conditions: "Точный расчёт.",
      example: String.raw`\(t=0\): \(T=273{,}15\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`t=T-273{,}15`,
      caption: "Точный обратный перевод",
      variables: String.raw`\(T\) — температура в кельвинах.`,
      conditions: "Точный расчёт.",
      example: String.raw`\(T=273{,}15\): \(t=0^\circ\mathrm{C}\).`,
    },
    {
      t: "formula",
      latex: String.raw`0\ \mathrm{K}=-273{,}15^\circ\mathrm{C}`,
      caption: "Абсолютный нуль",
      variables: String.raw`\(0\ \mathrm{K}\) — абсолютный нуль.`,
      conditions: "Шкала Кельвина.",
      example: String.raw`Минимально возможная температура.`,
    },
    {
      t: "formula",
      latex: String.raw`273\ \mathrm{K}=0^\circ\mathrm{C}`,
      caption: "Точка замерзания воды",
      variables: String.raw`\(273\ \mathrm{K}\) — температура плавления льда.`,
      conditions: "Нормальные условия.",
      example: String.raw`\(0^\circ\mathrm{C}=273\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{K}=1^\circ\mathrm{C}`,
      caption: "Цена деления",
      variables: String.raw`Один кельвин равен одному градусу Цельсия.`,
      conditions: "Шкалы Кельвина и Цельсия.",
      example: String.raw`Разность температур одинакова.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta t=t_2-t_1`,
      caption: "Изменение по Цельсию",
      variables: String.raw`\(t_1,t_2\) — начальная и конечная температуры.`,
      conditions: "Шкала Цельсия.",
      example: String.raw`\(t_2-t_1=10^\circ\mathrm{C}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta T=\Delta t`,
      caption: "Изменение температуры",
      variables: String.raw`\(\Delta T\) — изменение в кельвинах.`,
      conditions: "Разность температур.",
      example: String.raw`Нагрев на \(10^\circ\mathrm{C}\) — это нагрев на \(10\) К.`,
    },
    {
      t: "formula",
      latex: String.raw`T=T_0+\Delta T`,
      caption: "Конечная температура",
      variables: String.raw`\(T_0\) — начальная температура.`,
      conditions: "Шкала Кельвина.",
      example: String.raw`\(T_0=273\), \(\Delta T=20\): \(T=293\) К.`,
    },
    {
      t: "law",
      title: "Абсолютный нуль",
      statement: "Абсолютный нуль — минимально возможная температура, при которой тепловое движение молекул прекращается.",
      formula: String.raw`0\ \mathrm{K}=-273{,}15^\circ\mathrm{C}`,
      conditions: "Шкала Кельвина.",
      meaning: "Абсолютная температура не может быть отрицательной.",
    },
    {
      t: "derivation",
      title: "Перевод шкалы Цельсия в кельвины",
      open: true,
      blocks: [
        { t: "p", text: "Точка замерзания воды соответствует 0 °C и 273 К." },
        { t: "p", text: "Цена деления обеих шкал одинакова." },
        { t: "formula", latex: String.raw`T=t+273.` },
      ],
    },
    {
      t: "theorem",
      title: "Связь шкал",
      statement: String.raw`\(T=t+273\); абсолютный нуль равен −273,15 °C.`,
      conditions: "Шкалы Цельсия и Кельвина.",
      proof: [
        { t: "p", text: "0 °C соответствует 273 К." },
        { t: "p", text: "1 °C равен 1 К, поэтому T = t + 273." },
      ],
    },
    {
      t: "svg",
      title: "Шкалы Цельсия и Кельвина",
      caption: "Абсолютный нуль находится при −273,15 °C.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Шкалы Цельсия и Кельвина">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="200" y="40" width="40" height="220" rx="20"/>
    <line x1="240" y1="80" x2="300" y2="80"/>
    <line x1="240" y1="140" x2="300" y2="140"/>
    <line x1="240" y1="200" x2="300" y2="200"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="310" y="85">100 °C</text>
    <text x="310" y="145">0 °C</text>
    <text x="310" y="205">−273 °C</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Температуру измеряют в градусах Цельсия или в кельвинах. Абсолютная шкала начинается от абсолютного нуля; перевод выполняют по формуле T = t + 273.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "В кельвинах отсчёт начинают от абсолютного нуля. Чтобы перевести градусы Цельсия в кельвины, прибавьте 273.",
    blocks: [
      {
        t: "p",
        text: "20 °C — это 293 К.",
      },
      {
        t: "p",
        text: "Абсолютный нуль — это −273,15 °C, или 0 К.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Температура \(20^\circ\mathrm{C}\). Найдите температуру в кельвинах.`,
      steps: [
        {
          text: String.raw`\(T=t+273\).`,
          why: "Перевод шкалы.",
        },
        {
          text: String.raw`\(T=20+273=293\) К.`,
          why: "Вычисление.",
        },
      ],
      answer: "293 К",
    },
    {
      title: "Средний пример",
      statement: String.raw`Температура \(300\) К. Найдите температуру в градусах Цельсия.`,
      steps: [
        {
          text: String.raw`\(t=T-273\).`,
          why: "Обратный перевод.",
        },
        {
          text: String.raw`\(t=300-273=27^\circ\mathrm{C}\).`,
          why: "Вычисление.",
        },
      ],
      answer: "27 °C",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Температура \(-40^\circ\mathrm{C}\). Найдите температуру в кельвинах.`,
      steps: [
        {
          text: String.raw`\(T=t+273\).`,
          why: "Перевод шкалы.",
        },
        {
          text: String.raw`\(T=-40+273=233\) К.`,
          why: "Вычисление.",
        },
      ],
      answer: "233 К",
    },
  ],

  problems: [
    {
      id: "phmt-1",
      statement: String.raw`Температура \(20^\circ\mathrm{C}\). Найдите температуру в кельвинах.`,
      hints: [
        String.raw`\(T=t+273\).`,
        "Ответ 293 К.",
      ],
      answer: "293 К",
      check: ["293", "293К", "293 К"],
      solution: [
        { t: "formula", latex: String.raw`T=293.` },
      ],
    },
    {
      id: "phmt-2",
      statement: String.raw`Температура \(300\) К. Найдите температуру в градусах Цельсия.`,
      hints: [
        String.raw`\(t=T-273\).`,
        "Ответ 27 °C.",
      ],
      answer: "27 °C",
      check: ["27", "27°C", "27 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=27.` },
      ],
    },
    {
      id: "phmt-3",
      statement: String.raw`Температура \(-40^\circ\mathrm{C}\). Найдите температуру в кельвинах.`,
      hints: [
        String.raw`\(T=-40+273\).`,
        "Ответ 233 К.",
      ],
      answer: "233 К",
      check: ["233", "233К", "233 К"],
      solution: [
        { t: "formula", latex: String.raw`T=233.` },
      ],
    },
    {
      id: "phmt-4",
      statement: String.raw`Температура \(100^\circ\mathrm{C}\). Найдите температуру в кельвинах.`,
      hints: [
        String.raw`\(T=100+273\).`,
        "Ответ 373 К.",
      ],
      answer: "373 К",
      check: ["373", "373К", "373 К"],
      solution: [
        { t: "formula", latex: String.raw`T=373.` },
      ],
    },
    {
      id: "phmt-5",
      statement: String.raw`Температура \(273\) К. Найдите температуру в градусах Цельсия.`,
      hints: [
        String.raw`\(t=273-273\).`,
        "Ответ 0 °C.",
      ],
      answer: "0 °C",
      check: ["0", "0°C", "0 °C"],
      solution: [
        { t: "formula", latex: String.raw`t=0.` },
      ],
    },
    {
      id: "phmt-6",
      statement: String.raw`Температура \(-273^\circ\mathrm{C}\). Найдите температуру в кельвинах.`,
      hints: [
        String.raw`\(T=-273+273\).`,
        "Ответ 0 К.",
      ],
      answer: "0 К",
      check: ["0", "0К", "0 К"],
      solution: [
        { t: "formula", latex: String.raw`T=0.` },
      ],
    },
    {
      id: "phmt-7",
      statement: String.raw`Температура изменилась на \(10^\circ\mathrm{C}\). На сколько изменилась температура в кельвинах?`,
      hints: [
        String.raw`\(\Delta T=\Delta t\).`,
        "Ответ 10 К.",
      ],
      answer: "10 К",
      check: ["10", "10К", "10 К"],
      solution: [
        { t: "formula", latex: String.raw`\Delta T=10.` },
      ],
    },
    {
      id: "phmt-8",
      statement: String.raw`Температура \(27^\circ\mathrm{C}\). Найдите температуру в кельвинах.`,
      hints: [
        String.raw`\(T=27+273\).`,
        "Ответ 300 К.",
      ],
      answer: "300 К",
      check: ["300", "300К", "300 К"],
      solution: [
        { t: "formula", latex: String.raw`T=300.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают шкалы Цельсия и Кельвина.",
    "Забывают прибавить 273 при переводе.",
    "Считают, что абсолютный нуль равен 0 °C.",
    "Считают, что температура может быть ниже абсолютного нуля.",
    "Путают изменение температуры и саму температуру.",
    "Ошибаются в знаках при переводе.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Кельвины", String.raw`\(T=t+273\)`],
      ["Цельсий", String.raw`\(t=T-273\)`],
      ["Точный перевод", String.raw`\(T=t+273{,}15\)`],
      ["Абсолютный нуль", String.raw`\(0\ \mathrm{K}=-273{,}15^\circ\mathrm{C}\)`],
      ["Плавление льда", String.raw`\(273\ \mathrm{K}=0^\circ\mathrm{C}\)`],
      ["Цена деления", String.raw`\(1\ \mathrm{K}=1^\circ\mathrm{C}\)`],
      ["Изменение", String.raw`\(\Delta T=\Delta t\)`],
      ["Конечная температура", String.raw`\(T=T_0+\Delta T\)`],
    ],
  },

  cards: [
    {
      id: "phmt-card-1",
      front: "Перевод градусов Цельсия в кельвины?",
      back: "T = t + 273.",
    },
    {
      id: "phmt-card-2",
      front: "Абсолютный нуль?",
      back: "0 К = −273,15 °C.",
    },
    {
      id: "phmt-card-3",
      front: "Изменение температуры в шкалах?",
      back: "ΔT = Δt.",
    },
  ],

  related: ["phys-mol-mkt", "phys-mol-kinetic-energy", "phys-mol-ideal-gas"],
};
