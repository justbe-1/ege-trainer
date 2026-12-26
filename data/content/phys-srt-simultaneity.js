/* ============================================================
   Тема «Относительность одновременности».
   Раздел: Специальная теория относительности (физика).
   ============================================================ */

export default {
  id: "phys-srt-simultaneity",

  theory: [
    { t: "h", text: "Относительность одновременности" },
    {
      t: "definition",
      term: "Одновременность",
      text: "Совпадение событий по времени в данной системе отсчёта.",
    },
    {
      t: "law",
      title: "Относительность одновременности",
      statement: "События, одновременные в одной инерциальной системе отсчёта, могут быть неодновременными в другой, движущейся относительно неё.",
      formula: String.raw`\Delta t=\gamma\frac{v\Delta x'}{c^2}`,
      conditions: "События одновременны в движущейся системе.",
      meaning: "Одновременность относительна.",
    },
    {
      t: "formula",
      latex: String.raw`\Delta t=\gamma\frac{v\Delta x'}{c^2}`,
      caption: "Разность времён",
      variables: String.raw`\(v\) — скорость системы, \(\Delta x'\) — расстояние между событиями.`,
      conditions: "События одновременны в штрихованной системе.",
      example: String.raw`При \(\Delta x'\ne0\) события неодновременны.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta t=\gamma\Delta t_0`,
      caption: "Замедление времени",
      variables: String.raw`\(\Delta t_0\) — собственное время.`,
      conditions: "Движущиеся часы.",
      example: String.raw`\(\Delta t_0=1\) с, \(v=0{,}8c\): \(\Delta t\approx1{,}67\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta t_0=\frac{\Delta t}{\gamma}`,
      caption: "Собственное время",
      variables: String.raw`\(\Delta t\) — время в лабораторной системе.`,
      conditions: "Движущиеся часы.",
      example: String.raw`Собственное время меньше.`,
    },
    {
      t: "formula",
      latex: String.raw`\gamma=\frac{1}{\sqrt{1-\frac{v^2}{c^2}}}`,
      caption: "Релятивистский множитель",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`\(\gamma\ge1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=\frac vc`,
      caption: "Относительная скорость",
      variables: String.raw`\(\beta\) — безразмерная скорость.`,
      conditions: "СТО.",
      example: String.raw`\(v=0{,}5c\): \(\beta=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`l=\frac{l_0}{\gamma}`,
      caption: "Сокращение длины",
      variables: String.raw`\(l_0\) — собственная длина.`,
      conditions: "Движущееся тело.",
      example: String.raw`Длина уменьшается.`,
    },
    {
      t: "formula",
      latex: String.raw`l=l_0\sqrt{1-\frac{v^2}{c^2}}`,
      caption: "Длина в движущейся системе",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`\(l<l_0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta t=\gamma\left(\Delta t'+\frac{v\Delta x'}{c^2}\right)`,
      caption: "Преобразование времени",
      variables: String.raw`\(\Delta t'\) — время в штрихованной системе.`,
      conditions: "Преобразования Лоренца.",
      example: String.raw`Смешиваются время и координата.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta x=\gamma(\Delta x'+v\Delta t')`,
      caption: "Преобразование координаты",
      variables: String.raw`\(\Delta x'\) — координата.`,
      conditions: "Преобразования Лоренца.",
      example: String.raw`\(x\) и \(t\) связаны.`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac sc`,
      caption: "Время прохождения света",
      variables: String.raw`\(s\) — расстояние.`,
      conditions: "Вакуум.",
      example: String.raw`Свет за 1 с проходит 3·10⁸ м.`,
    },
    {
      t: "law",
      title: "Относительность времени",
      statement: "В движущейся системе отсчёта время течёт медленнее, чем в покоящейся.",
      formula: String.raw`\Delta t=\gamma\Delta t_0`,
      conditions: "Движущиеся часы.",
      meaning: "Собственное время наименьшее.",
    },
    {
      t: "derivation",
      title: "Относительность одновременности",
      open: true,
      blocks: [
        { t: "p", text: "Из преобразований Лоренца следует связь времени и координаты." },
        { t: "formula", latex: String.raw`\Delta t=\gamma\left(\Delta t'+\frac{v\Delta x'}{c^2}\right).` },
        { t: "p", text: "Если Δt′ = 0, то Δt = γvΔx′/c²." },
      ],
    },
    {
      t: "theorem",
      title: "Относительность одновременности",
      statement: "Одновременность событий относительна.",
      conditions: "Инерциальные системы.",
      proof: [
        { t: "p", text: "Скорость света конечна и одинакова во всех системах." },
        { t: "p", text: "Разные системы видят разные полётные времена сигналов." },
      ],
    },
    {
      t: "svg",
      title: "Относительность одновременности",
      caption: "В движущейся системе события могут быть неодновременными.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Относительность одновременности">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="100" width="320" height="80"/>
    <line x1="280" y1="80" x2="280" y2="200"/>
    <circle cx="160" cy="140" r="8"/>
    <circle cx="400" cy="140" r="8"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="220" y="95">событие A</text>
    <text x="340" y="95">событие B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Одновременность событий зависит от системы отсчёта. Это следствие конечности и постоянства скорости света.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "То, что одновременно для одного наблюдателя, может быть не одновременно для другого.",
    blocks: [
      {
        t: "p",
        text: "Свет от двух событий идёт с конечной скоростью.",
      },
      {
        t: "p",
        text: "Движущийся наблюдатель видит их в разное время.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Два события одновременны в одной системе. Будут ли они одновременны в движущейся системе?",
      steps: [
        {
          text: "Одновременность относительна.",
          why: "Следствие постулатов СТО.",
        },
        {
          text: "В общем случае нет.",
          why: "Время зависит от системы.",
        },
      ],
      answer: "Нет",
    },
    {
      title: "Средний пример",
      statement: String.raw`Собственное время \(1\) с, скорость \(0{,}8c\). Найдите время в лабораторной системе.`,
      steps: [
        {
          text: String.raw`\(\Delta t=\gamma\Delta t_0\).`,
          why: "Замедление времени.",
        },
        {
          text: String.raw`\(\Delta t\approx1{,}67\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1,67 с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Собственное время \(1\) с, скорость \(0{,}6c\). Найдите время в лабораторной системе.`,
      steps: [
        {
          text: String.raw`\(\gamma=1{,}25\).`,
          why: "Релятивистский множитель.",
        },
        {
          text: String.raw`\(\Delta t=1{,}25\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "1,25 с",
    },
  ],

  problems: [
    {
      id: "phsim-1",
      statement: "Два события одновременны в одной системе. Будут ли они одновременны в движущейся системе?",
      hints: [
        "Одновременность относительна.",
        "В общем случае нет.",
      ],
      answer: "Нет",
      check: ["нет"],
      solution: [
        { t: "p", text: "Одновременность относительна." },
      ],
    },
    {
      id: "phsim-2",
      statement: String.raw`Собственное время \(1\) с, скорость \(0{,}8c\). Найдите время в лабораторной системе.`,
      hints: [
        String.raw`\(\Delta t=\gamma\Delta t_0\).`,
        "Ответ ≈1,67 с.",
      ],
      answer: "≈1,67 с",
      check: ["1.67", "1,67", "1.667", "1,667"],
      solution: [
        { t: "formula", latex: String.raw`\Delta t\approx1{,}67.` },
      ],
    },
    {
      id: "phsim-3",
      statement: String.raw`Собственное время \(1\) с, скорость \(0{,}6c\). Найдите время в лабораторной системе.`,
      hints: [
        String.raw`\(\gamma=1{,}25\).`,
        "Ответ 1,25 с.",
      ],
      answer: "1,25 с",
      check: ["1.25", "1,25", "1.25с", "1,25 с"],
      solution: [
        { t: "formula", latex: String.raw`\Delta t=1{,}25.` },
      ],
    },
    {
      id: "phsim-4",
      statement: String.raw`Собственное время \(2\) с, скорость \(0{,}8c\). Найдите время в лабораторной системе.`,
      hints: [
        String.raw`\(\Delta t=\gamma\Delta t_0\).`,
        "Ответ ≈3,33 с.",
      ],
      answer: "≈3,33 с",
      check: ["3.33", "3,33", "3.333", "3,333"],
      solution: [
        { t: "formula", latex: String.raw`\Delta t\approx3{,}33.` },
      ],
    },
    {
      id: "phsim-5",
      statement: String.raw`Собственное время \(1\) с, скорость \(0{,}6c\). Найдите \(\Delta t\).`,
      hints: [
        String.raw`\(\gamma=1{,}25\).`,
        "Ответ 1,25 с.",
      ],
      answer: "1,25 с",
      check: ["1.25", "1,25", "1.25с", "1,25 с"],
      solution: [
        { t: "formula", latex: String.raw`\Delta t=1{,}25.` },
      ],
    },
    {
      id: "phsim-6",
      statement: String.raw`Скорость \(0{,}8c\). Найдите релятивистский множитель.`,
      hints: [
        String.raw`\(1/\sqrt{1-0{,}64}\).`,
        "Ответ ≈1,67.",
      ],
      answer: "≈1,67",
      check: ["1.67", "1,67", "1.667", "1,667"],
      solution: [
        { t: "formula", latex: String.raw`\gamma\approx1{,}67.` },
      ],
    },
    {
      id: "phsim-7",
      statement: String.raw`Собственное время \(2\) с, скорость \(0{,}6c\). Найдите время в лабораторной системе.`,
      hints: [
        String.raw`\(\gamma=1{,}25\).`,
        "Ответ 2,5 с.",
      ],
      answer: "2,5 с",
      check: ["2.5", "2,5", "2.5с", "2,5 с"],
      solution: [
        { t: "formula", latex: String.raw`\Delta t=2{,}5.` },
      ],
    },
    {
      id: "phsim-8",
      statement: String.raw`Собственное время \(1\) с, скорость \(0{,}5c\). Найдите \(\gamma\).`,
      hints: [
        String.raw`\(1/\sqrt{1-0{,}25}\).`,
        "Ответ ≈1,15.",
      ],
      answer: "≈1,15",
      check: ["1.15", "1,15"],
      solution: [
        { t: "formula", latex: String.raw`\gamma\approx1{,}15.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что одновременность абсолютна.",
    "Забывают, что время в движущейся системе замедляется.",
    "Путают собственное время и время в лабораторной системе.",
    "Считают, что γ меньше 1.",
    "Неверно определяют, какая система движется.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Одновременность", "Относительна"],
      ["Замедление времени", String.raw`\(\Delta t=\gamma\Delta t_0\)`],
      ["Собственное время", String.raw`\(\Delta t_0=\Delta t/\gamma\)`],
      ["Релятивистский множитель", String.raw`\(\gamma=1/\sqrt{1-v^2/c^2}\)`],
      ["Сокращение длины", String.raw`\(l=l_0/\gamma\)`],
      ["Преобразование времени", String.raw`\(\Delta t=\gamma(\Delta t'+v\Delta x'/c^2)\)`],
      ["Преобразование координаты", String.raw`\(\Delta x=\gamma(\Delta x'+v\Delta t')\)`],
      ["Скорость света", String.raw`\(c=3\cdot10^8\)`],
    ],
  },

  cards: [
    {
      id: "phsim-card-1",
      front: "Одновременность событий?",
      back: "Относительна.",
    },
    {
      id: "phsim-card-2",
      front: "Замедление времени?",
      back: "Δt = γΔt₀.",
    },
    {
      id: "phsim-card-3",
      front: "Собственное время?",
      back: "Δt₀ = Δt/γ.",
    },
  ],

  related: ["phys-srt-postulates", "phys-srt-effects", "phys-srt-velocity-addition"],
};
