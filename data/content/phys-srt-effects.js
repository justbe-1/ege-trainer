/* ============================================================
   Тема «Релятивистские эффекты».
   Раздел: Специальная теория относительности (физика).
   ============================================================ */

export default {
  id: "phys-srt-effects",

  theory: [
    { t: "h", text: "Релятивистские эффекты" },
    {
      t: "definition",
      term: "Релятивистские эффекты",
      text: "Изменения времени, длины и импульса тел при движении со скоростями, близкими к скорости света.",
    },
    {
      t: "law",
      title: "Замедление времени",
      statement: "В движущейся системе отсчёта время течёт медленнее, чем в покоящейся.",
      formula: String.raw`\Delta t=\gamma\Delta t_0`,
      conditions: "Движущиеся часы.",
      meaning: "Собственное время наименьшее.",
    },
    {
      t: "formula",
      latex: String.raw`\gamma=\frac{1}{\sqrt{1-\frac{v^2}{c^2}}}`,
      caption: "Релятивистский множитель",
      variables: String.raw`\(v\) — скорость, \(c\) — скорость света.`,
      conditions: "СТО.",
      example: String.raw`\(\gamma\ge1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=\frac vc`,
      caption: "Относительная скорость",
      variables: String.raw`\(\beta\) — безразмерная скорость.`,
      conditions: "СТО.",
      example: String.raw`\(v=0{,}8c\): \(\beta=0{,}8\).`,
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
      latex: String.raw`\Delta t=\frac{\Delta t_0}{\sqrt{1-\frac{v^2}{c^2}}}`,
      caption: "Через скорость",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`\(\Delta t>\Delta t_0\).`,
    },
    { t: "h", text: "Сокращение длины" },
    {
      t: "law",
      title: "Сокращение длины",
      statement: "Длина тела сокращается в направлении движения.",
      formula: String.raw`l=\frac{l_0}{\gamma}`,
      conditions: "Движущееся тело.",
      meaning: "Собственная длина наибольшая.",
    },
    {
      t: "formula",
      latex: String.raw`l=\frac{l_0}{\gamma}`,
      caption: "Сокращение длины",
      variables: String.raw`\(l_0\) — собственная длина.`,
      conditions: "Движущееся тело.",
      example: String.raw`\(l_0=10\) м, \(v=0{,}6c\): \(l=8\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`l_0=\gamma l`,
      caption: "Собственная длина",
      variables: String.raw`\(l\) — длина в движущейся системе.`,
      conditions: "Движущееся тело.",
      example: String.raw`\(l_0>l\).`,
    },
    {
      t: "formula",
      latex: String.raw`l=l_0\sqrt{1-\frac{v^2}{c^2}}`,
      caption: "Длина через скорость",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "Движущееся тело.",
      example: String.raw`\(l<l_0\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\gamma m_0v`,
      caption: "Релятивистский импульс",
      variables: String.raw`\(m_0\) — масса покоя.`,
      conditions: "СТО.",
      example: String.raw`Импульс растёт быстрее, чем mv.`,
    },
    {
      t: "formula",
      latex: String.raw`\gamma=\frac{1}{\sqrt{1-\beta^2}}`,
      caption: "Через β",
      variables: String.raw`\(\beta=v/c\).`,
      conditions: "СТО.",
      example: String.raw`\(\gamma=1{,}25\) при \(\beta=0{,}6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta t_0=\Delta t\sqrt{1-\frac{v^2}{c^2}}`,
      caption: "Собственное время через скорость",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`Собственное время меньше.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{l}{l_0}=\sqrt{1-\frac{v^2}{c^2}}`,
      caption: "Относительное сокращение",
      variables: String.raw`\(l/l_0\) — относительная длина.`,
      conditions: "СТО.",
      example: String.raw`\(l/l_0<1\).`,
    },
    {
      t: "derivation",
      title: "Замедление времени",
      open: true,
      blocks: [
        { t: "p", text: "Световые часы в движущейся системе проходят больший путь." },
        { t: "p", text: "Скорость света одинакова во всех системах." },
        { t: "formula", latex: String.raw`\Delta t=\gamma\Delta t_0.` },
      ],
    },
    {
      t: "theorem",
      title: "Замедление времени",
      statement: String.raw`\(\Delta t=\gamma\Delta t_0\).`,
      conditions: "Движущиеся часы.",
      proof: [
        { t: "p", text: "Свет в движущейся системе проходит больший путь." },
        { t: "p", text: "При постоянной скорости света время больше." },
      ],
    },
    {
      t: "svg",
      title: "Световые часы",
      caption: "В движущихся часах свет проходит больший путь, поэтому время замедляется.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Световые часы">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="180" y="80" width="200" height="120"/>
    <line x1="280" y1="80" x2="280" y2="200"/>
    <circle cx="280" cy="140" r="10"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="75">c</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При скоростях, близких к скорости света, замедляется время, сокращается длина и растёт релятивистский импульс. Эти эффекты — следствия постулатов СТО.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "На огромных скоростях «обычная» физика меняется.",
    blocks: [
      {
        t: "p",
        text: "Чем ближе скорость к скорости света, тем сильнее замедляется время и сокращаются размеры.",
      },
      {
        t: "p",
        text: "В движущейся системе время идёт медленнее.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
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
      title: "Средний пример",
      statement: String.raw`Собственная длина \(10\) м, скорость \(0{,}6c\). Найдите длину в движущейся системе.`,
      steps: [
        {
          text: String.raw`\(l=l_0/\gamma\).`,
          why: "Сокращение длины.",
        },
        {
          text: String.raw`\(l=10/1{,}25=8\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "8 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Скорость \(0{,}6c\). Найдите релятивистский множитель.`,
      steps: [
        {
          text: String.raw`\(\gamma=1/\sqrt{1-0{,}36}\).`,
          why: "Формула множителя.",
        },
        {
          text: String.raw`\(\gamma=1{,}25\).`,
          why: "Вычисление.",
        },
      ],
      answer: "1,25",
    },
  ],

  problems: [
    {
      id: "phsr2-1",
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
      id: "phsr2-2",
      statement: String.raw`Собственная длина \(10\) м, скорость \(0{,}6c\). Найдите длину.`,
      hints: [
        String.raw`\(l=l_0/\gamma\).`,
        "Ответ 8 м.",
      ],
      answer: "8 м",
      check: ["8", "8м", "8 м"],
      solution: [
        { t: "formula", latex: String.raw`l=8.` },
      ],
    },
    {
      id: "phsr2-3",
      statement: String.raw`Скорость \(0{,}6c\). Найдите релятивистский множитель.`,
      hints: [
        String.raw`\(1/\sqrt{1-0{,}36}\).`,
        "Ответ 1,25.",
      ],
      answer: "1,25",
      check: ["1.25", "1,25"],
      solution: [
        { t: "formula", latex: String.raw`\gamma=1{,}25.` },
      ],
    },
    {
      id: "phsr2-4",
      statement: String.raw`Скорость \(0{,}8c\). Найдите релятивистский множитель.`,
      hints: [
        String.raw`\(1/\sqrt{0{,}36}\).`,
        "Ответ ≈1,67.",
      ],
      answer: "≈1,67",
      check: ["1.67", "1,67", "1.667", "1,667"],
      solution: [
        { t: "formula", latex: String.raw`\gamma\approx1{,}67.` },
      ],
    },
    {
      id: "phsr2-5",
      statement: String.raw`Собственная длина \(10\) м, скорость \(0{,}8c\). Найдите длину.`,
      hints: [
        String.raw`\(l=10/1{,}67\).`,
        "Ответ 6 м.",
      ],
      answer: "6 м",
      check: ["6", "6м", "6 м"],
      solution: [
        { t: "formula", latex: String.raw`l=6.` },
      ],
    },
    {
      id: "phsr2-6",
      statement: String.raw`Собственное время \(2\) с, скорость \(0{,}6c\). Найдите время в лабораторной системе.`,
      hints: [
        String.raw`\(\Delta t=\gamma\Delta t_0\).`,
        "Ответ 2,5 с.",
      ],
      answer: "2,5 с",
      check: ["2.5", "2,5", "2.5с", "2,5 с"],
      solution: [
        { t: "formula", latex: String.raw`\Delta t=2{,}5.` },
      ],
    },
    {
      id: "phsr2-7",
      statement: String.raw`Скорость \(0{,}5c\). Найдите релятивистский множитель.`,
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
    {
      id: "phsr2-8",
      statement: String.raw`Собственная длина \(20\) м, скорость \(0{,}8c\). Найдите длину.`,
      hints: [
        String.raw`\(l=20/1{,}67\).`,
        "Ответ 12 м.",
      ],
      answer: "12 м",
      check: ["12", "12м", "12 м"],
      solution: [
        { t: "formula", latex: String.raw`l=12.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что время в движущейся системе идёт быстрее.",
    "Считают, что длина увеличивается.",
    "Путают собственное время и время в лабораторной системе.",
    "Забывают, что сокращение длины происходит вдоль движения.",
    "Считают, что γ < 1.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Релятивистский множитель", String.raw`\(\gamma=1/\sqrt{1-v^2/c^2}\)`],
      ["Замедление времени", String.raw`\(\Delta t=\gamma\Delta t_0\)`],
      ["Собственное время", String.raw`\(\Delta t_0=\Delta t/\gamma\)`],
      ["Сокращение длины", String.raw`\(l=l_0/\gamma\)`],
      ["Собственная длина", String.raw`\(l_0=\gamma l\)`],
      ["Импульс", String.raw`\(p=\gamma m_0v\)`],
      ["Относительная скорость", String.raw`\(\beta=v/c\)`],
      ["Через β", String.raw`\(\gamma=1/\sqrt{1-\beta^2}\)`],
    ],
  },

  cards: [
    {
      id: "phsr2-card-1",
      front: "Замедление времени?",
      back: "В движущейся системе время идёт медленнее.",
    },
    {
      id: "phsr2-card-2",
      front: "Сокращение длины?",
      back: "Вдоль направления движения.",
    },
    {
      id: "phsr2-card-3",
      front: "Релятивистский множитель?",
      back: "γ = 1/√(1 − v²/c²).",
    },
  ],

  related: ["phys-srt-postulates", "phys-srt-energy", "phys-kin-accelerated"],
};
