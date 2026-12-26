/* ============================================================
   Тема «Электрический ток в средах».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-currents-media",

  theory: [
    { t: "h", text: "Ток в металлах" },
    {
      t: "law",
      title: "Ток в металлах",
      statement: "В металлах перенос заряда осуществляют свободные электроны.",
      formula: String.raw`I=neSv`,
      conditions: "Металлический проводник.",
      meaning: "Электроны движутся против направления тока.",
    },
    {
      t: "formula",
      latex: String.raw`I=neSv`,
      caption: "Сила тока в проводнике",
      variables: String.raw`\(n\) — концентрация электронов, \(S\) — сечение, \(v\) — скорость направленного движения.`,
      conditions: "Металлический проводник.",
      example: String.raw`\(n=10^{28}\), \(S=10^{-6}\), \(v=10^{-4}\): \(I=0{,}16\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{I}{neS}`,
      caption: "Скорость направленного движения",
      variables: String.raw`\(I\) — сила тока.`,
      conditions: "Металлический проводник.",
      example: String.raw`Скорость электронов мала.`,
    },
    { t: "h", text: "Ток в электролитах" },
    {
      t: "law",
      title: "Ток в электролитах",
      statement: "В электролитах ток переносят положительные и отрицательные ионы; на электродах происходит электролиз.",
      formula: String.raw`m=kIt`,
      conditions: "Электролиз.",
      meaning: "Масса выделившегося вещества пропорциональна заряду.",
    },
    {
      t: "formula",
      latex: String.raw`m=kIt`,
      caption: "Закон электролиза",
      variables: String.raw`\(k\) — электрохимический эквивалент, \(I\) — ток, \(t\) — время.`,
      conditions: "Электролиз.",
      example: String.raw`\(k=0{,}33\) мг/Кл, \(I=2\), \(t=100\): \(m=66\) мг.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{M}{nF}`,
      caption: "Электрохимический эквивалент",
      variables: String.raw`\(M\) — молярная масса, \(n\) — валентность, \(F\) — постоянная Фарадея.`,
      conditions: "Электролиз.",
      example: String.raw`\(k\) зависит от вещества.`,
    },
    {
      t: "formula",
      latex: String.raw`F=96485`,
      caption: "Постоянная Фарадея",
      variables: String.raw`\(F\) — постоянная Фарадея.`,
      conditions: "СИ.",
      example: String.raw`\(F\approx96485\) Кл/моль.`,
    },
    {
      t: "formula",
      latex: String.raw`m=\frac{M}{nF}It`,
      caption: "Объединённая формула",
      variables: String.raw`\(I\) — сила тока, \(t\) — время.`,
      conditions: "Электролиз.",
      example: String.raw`Масса выделившегося вещества.`,
    },
    { t: "h", text: "Ток в газах и полупроводниках" },
    {
      t: "law",
      title: "Ток в газах",
      statement: "Ток в газах возможен только при ионизации; различают несамостоятельный и самостоятельный разряды.",
      formula: String.raw`I=\frac qt`,
      conditions: "Ионизированный газ.",
      meaning: "Носители заряда — электроны и ионы.",
    },
    {
      t: "law",
      title: "Ток в полупроводниках",
      statement: "В полупроводниках носителями заряда являются электроны и дырки; проводимость растёт с температурой.",
      formula: String.raw`I=neSv`,
      conditions: "Полупроводник.",
      meaning: "Сопротивление полупроводника уменьшается при нагревании.",
    },
    {
      t: "formula",
      latex: String.raw`I=\frac qt`,
      caption: "Сила тока",
      variables: String.raw`\(q\) — заряд, \(t\) — время.`,
      conditions: "Любая среда.",
      example: String.raw`\(q=10\), \(t=2\): \(I=5\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`q=It`,
      caption: "Заряд",
      variables: String.raw`\(I\) — сила тока, \(t\) — время.`,
      conditions: "Любая среда.",
      example: String.raw`\(I=2\), \(t=5\): \(q=10\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`n=\frac NV`,
      caption: "Концентрация",
      variables: String.raw`\(N\) — число частиц, \(V\) — объём.`,
      conditions: "Проводник.",
      example: String.raw`Концентрация носителей.`,
    },
    {
      t: "formula",
      latex: String.raw`R=\rho\frac lS`,
      caption: "Сопротивление",
      variables: String.raw`\(\rho\) — удельное сопротивление.`,
      conditions: "Однородный проводник.",
      example: String.raw`Сопротивление проводника.`,
    },
    {
      t: "derivation",
      title: "Закон электролиза",
      open: true,
      blocks: [
        { t: "p", text: "Заряд, прошедший через электролит: q = It." },
        { t: "p", text: "Масса выделившегося вещества пропорциональна заряду: m = kq." },
        { t: "formula", latex: String.raw`m=kIt.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон электролиза",
      statement: String.raw`\(m=kIt=\frac{M}{nF}It\).`,
      conditions: "Электролиз.",
      proof: [
        { t: "p", text: "Масса вещества пропорциональна заряду." },
        { t: "p", text: "Заряд равен It." },
      ],
    },
    {
      t: "svg",
      title: "Ток в средах",
      caption: "Носители заряда в металлах, электролитах и полупроводниках.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ток в средах">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="70" y="70" width="120" height="140"/>
    <rect x="220" y="70" width="120" height="140"/>
    <rect x="370" y="70" width="120" height="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="90" y="240">металл</text>
    <text x="230" y="240">электролит</text>
    <text x="375" y="240">полупроводник</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "В металлах ток переносят электроны, в электролитах — ионы, в газах — электроны и ионы, в полупроводниках — электроны и дырки.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Ток может идти в разных средах, но носители заряда разные.",
    blocks: [
      {
        t: "p",
        text: "В металлах — свободные электроны.",
      },
      {
        t: "p",
        text: "В электролитах — ионы.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Концентрация электронов \(10^{28}\) м⁻³, сечение \(10^{-6}\) м², скорость \(10^{-4}\) м/с. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=neSv\).`,
          why: "Формула тока в металле.",
        },
        {
          text: String.raw`\(I=0{,}16\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,16 А",
    },
    {
      title: "Средний пример",
      statement: String.raw`Электрохимический эквивалент \(0{,}33\) мг/Кл, сила тока \(2\) А, время \(100\) с. Найдите массу.`,
      steps: [
        {
          text: String.raw`\(m=kIt\).`,
          why: "Закон электролиза.",
        },
        {
          text: String.raw`\(m=66\) мг.`,
          why: "Вычисление.",
        },
      ],
      answer: "66 мг",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Заряд \(10\) Кл проходит за \(2\) с. Найдите силу тока.`,
      steps: [
        {
          text: String.raw`\(I=q/t\).`,
          why: "Определение тока.",
        },
        {
          text: String.raw`\(I=5\) А.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 А",
    },
  ],

  problems: [
    {
      id: "phmedia-1",
      statement: String.raw`Концентрация электронов \(10^{28}\) м⁻³, сечение \(10^{-6}\) м², скорость \(10^{-4}\) м/с. Найдите силу тока.`,
      hints: [
        String.raw`\(I=neSv\).`,
        "Ответ 0,16 А.",
      ],
      answer: "0,16 А",
      check: ["0.16", "0,16", "0.16А", "0,16 А"],
      solution: [
        { t: "formula", latex: String.raw`I=0{,}16.` },
      ],
    },
    {
      id: "phmedia-2",
      statement: String.raw`Электрохимический эквивалент \(0{,}33\) мг/Кл, сила тока \(2\) А, время \(100\) с. Найдите массу.`,
      hints: [
        String.raw`\(m=kIt\).`,
        "Ответ 66 мг.",
      ],
      answer: "66 мг",
      check: ["66", "66мг", "66 мг"],
      solution: [
        { t: "formula", latex: String.raw`m=66.` },
      ],
    },
    {
      id: "phmedia-3",
      statement: String.raw`Заряд \(10\) Кл проходит за \(2\) с. Найдите силу тока.`,
      hints: [
        String.raw`\(I=q/t\).`,
        "Ответ 5 А.",
      ],
      answer: "5 А",
      check: ["5", "5А", "5 А"],
      solution: [
        { t: "formula", latex: String.raw`I=5.` },
      ],
    },
    {
      id: "phmedia-4",
      statement: String.raw`Концентрация электронов \(10^{28}\) м⁻³, сечение \(2\cdot10^{-6}\) м², скорость \(10^{-4}\) м/с. Найдите силу тока.`,
      hints: [
        String.raw`\(I=neSv\).`,
        "Ответ 0,32 А.",
      ],
      answer: "0,32 А",
      check: ["0.32", "0,32", "0.32А", "0,32 А"],
      solution: [
        { t: "formula", latex: String.raw`I=0{,}32.` },
      ],
    },
    {
      id: "phmedia-5",
      statement: String.raw`Электрохимический эквивалент \(0{,}33\) мг/Кл, сила тока \(5\) А, время \(200\) с. Найдите массу.`,
      hints: [
        String.raw`\(m=0{,}33\cdot5\cdot200\).`,
        "Ответ 330 мг.",
      ],
      answer: "330 мг",
      check: ["330", "330мг", "330 мг"],
      solution: [
        { t: "formula", latex: String.raw`m=330.` },
      ],
    },
    {
      id: "phmedia-6",
      statement: String.raw`Сила тока \(1\) А, концентрация \(10^{28}\) м⁻³, сечение \(10^{-6}\) м². Найдите скорость направленного движения.`,
      hints: [
        String.raw`\(v=I/(neS)\).`,
        "Ответ ≈6,25·10⁻⁴ м/с.",
      ],
      answer: "≈6,25·10⁻⁴ м/с",
      check: ["6.25e-4", "6,25*10^-4", "6.25*10^-4", "6,25·10⁻⁴"],
      solution: [
        { t: "formula", latex: String.raw`v\approx6{,}25\cdot10^{-4}.` },
      ],
    },
    {
      id: "phmedia-7",
      statement: String.raw`Электрохимический эквивалент \(0{,}33\) мг/Кл, сила тока \(1\) А, время \(1000\) с. Найдите массу.`,
      hints: [
        String.raw`\(m=0{,}33\cdot1\cdot1000\).`,
        "Ответ 330 мг.",
      ],
      answer: "330 мг",
      check: ["330", "330мг", "330 мг"],
      solution: [
        { t: "formula", latex: String.raw`m=330.` },
      ],
    },
    {
      id: "phmedia-8",
      statement: String.raw`Заряд \(12\) Кл проходит за \(4\) с. Найдите силу тока.`,
      hints: [
        String.raw`\(I=12/4\).`,
        "Ответ 3 А.",
      ],
      answer: "3 А",
      check: ["3", "3А", "3 А"],
      solution: [
        { t: "formula", latex: String.raw`I=3.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что в электролитах ток переносят электроны.",
    "Путают несамостоятельный и самостоятельный разряд.",
    "Считают, что проводимость полупроводников падает с температурой.",
    "Забывают, что в металлах электроны движутся против тока.",
    "Неверно применяют закон электролиза.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Ток в металле", String.raw`\(I=neSv\)`],
      ["Скорость электронов", String.raw`\(v=I/(neS)\)`],
      ["Электролиз", String.raw`\(m=kIt\)`],
      ["Электрохимический эквивалент", String.raw`\(k=M/(nF)\)`],
      ["Постоянная Фарадея", String.raw`\(F=96485\)`],
      ["Сила тока", String.raw`\(I=q/t\)`],
      ["Концентрация", String.raw`\(n=N/V\)`],
      ["Сопротивление", String.raw`\(R=\rho l/S\)`],
    ],
  },

  cards: [
    {
      id: "phmedia-card-1",
      front: "Носители тока в металлах?",
      back: "Свободные электроны.",
    },
    {
      id: "phmedia-card-2",
      front: "Закон электролиза?",
      back: "m = kIt.",
    },
    {
      id: "phmedia-card-3",
      front: "Носители в полупроводниках?",
      back: "Электроны и дырки.",
    },
  ],

  related: ["phys-dc-ohm", "phys-dc-current", "phys-el-charge"],
};
