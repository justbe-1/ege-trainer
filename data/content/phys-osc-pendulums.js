/* ============================================================
   Тема «Маятники».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-pendulums",

  theory: [
    { t: "h", text: "Математический маятник" },
    {
      t: "definition",
      term: "Математический маятник",
      text: "Материальная точка на невесомой нерастяжимой нити.",
    },
    {
      t: "law",
      title: "Математический маятник",
      statement: "Период малых колебаний математического маятника зависит от длины нити и ускорения свободного падения и не зависит от массы груза.",
      formula: String.raw`T=2\pi\sqrt{\frac lg}`,
      conditions: "Малые колебания, сопротивление воздуха отсутствует.",
      meaning: "Чем длиннее нить, тем больше период.",
    },
    {
      t: "formula",
      latex: String.raw`T=2\pi\sqrt{\frac lg}`,
      caption: "Период математического маятника",
      variables: String.raw`\(l\) — длина нити, \(g\) — ускорение свободного падения.`,
      conditions: "Малые колебания.",
      example: String.raw`\(l=0{,}98\), \(g=9{,}8\): \(T\approx1{,}99\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=\sqrt{\frac gl}`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Малые колебания.",
      example: String.raw`\(l=0{,}98\): \(\omega\approx3{,}16\) рад/с.`,
    },
    {
      t: "formula",
      latex: String.raw`l=\frac{gT^2}{4\pi^2}`,
      caption: "Длина нити",
      variables: String.raw`\(T\) — период.`,
      conditions: "Малые колебания.",
      example: String.raw`\(T=2\): \(l\approx0{,}993\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{1}{2\pi}\sqrt{\frac gl}`,
      caption: "Частота",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Малые колебания.",
      example: String.raw`\(l=1\), \(g=10\): \(\nu\approx0{,}503\) Гц.`,
    },
    { t: "h", text: "Пружинный маятник" },
    {
      t: "definition",
      term: "Пружинный маятник",
      text: "Груз на пружине, совершающий колебания под действием силы упругости.",
    },
    {
      t: "law",
      title: "Пружинный маятник",
      statement: "Период колебаний пружинного маятника зависит от массы груза и жёсткости пружины.",
      formula: String.raw`T=2\pi\sqrt{\frac mk}`,
      conditions: "Малые колебания, пружина невесома.",
      meaning: "Чем больше масса, тем больше период; чем жёстче пружина, тем меньше период.",
    },
    {
      t: "formula",
      latex: String.raw`T=2\pi\sqrt{\frac mk}`,
      caption: "Период пружинного маятника",
      variables: String.raw`\(m\) — масса, \(k\) — жёсткость.`,
      conditions: "Малые колебания.",
      example: String.raw`\(m=0{,}2\), \(k=20\): \(T\approx0{,}628\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=\sqrt{\frac km}`,
      caption: "Циклическая частота",
      variables: String.raw`\(k\) — жёсткость, \(m\) — масса.`,
      conditions: "Малые колебания.",
      example: String.raw`\(m=0{,}2\), \(k=20\): \(\omega=10\) рад/с.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{4\pi^2m}{T^2}`,
      caption: "Жёсткость пружины",
      variables: String.raw`\(T\) — период.`,
      conditions: "Малые колебания.",
      example: String.raw`\(m=0{,}1\), \(T=0{,}628\): \(k\approx10\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{1}{2\pi}\sqrt{\frac km}`,
      caption: "Частота",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Малые колебания.",
      example: String.raw`\(m=0{,}2\), \(k=20\): \(\nu\approx1{,}59\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{2\pi}{\omega}`,
      caption: "Связь периода и циклической частоты",
      variables: String.raw`\(T\) — период, \(\omega\) — циклическая частота.`,
      conditions: "Колебания.",
      example: String.raw`\(\omega=10\): \(T\approx0{,}628\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac1T`,
      caption: "Частота через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Колебания.",
      example: String.raw`\(T=0{,}5\): \(\nu=2\) Гц.`,
    },
    {
      t: "derivation",
      title: "Период математического маятника",
      open: true,
      blocks: [
        { t: "p", text: "Для малых колебаний циклическая частота математического маятника равна √(g/l)." },
        { t: "p", text: "Период связан с циклической частотой:" },
        { t: "formula", latex: String.raw`T=\frac{2\pi}{\omega}=2\pi\sqrt{\frac lg}.` },
      ],
    },
    {
      t: "theorem",
      title: "Период математического маятника",
      statement: String.raw`\(T=2\pi\sqrt{l/g}\); период не зависит от массы груза.`,
      conditions: "Малые колебания.",
      proof: [
        { t: "p", text: "Возвращающая сила пропорциональна смещению." },
        { t: "p", text: "Циклическая частота равна √(g/l)." },
        { t: "p", text: "Используем T = 2π/ω." },
      ],
    },
    {
      t: "svg",
      title: "Маятники",
      caption: "Период математического маятника зависит от длины нити, пружинного — от массы и жёсткости.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Маятники">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="60" x2="240" y2="60"/>
    <line x1="150" y1="60" x2="150" y2="190"/>
    <circle cx="150" cy="210" r="20"/>
    <line x1="320" y1="60" x2="480" y2="60"/>
    <path d="M 400 60 L 400 120"/>
    <rect x="370" y="120" width="60" height="40"/>
    <circle cx="400" cy="180" r="20"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="120" y="270">l</text>
    <text x="415" y="270">m</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Период математического маятника зависит только от длины нити и ускорения свободного падения. Период пружинного маятника определяется массой груза и жёсткостью пружины.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Длиннее нить — медленнее качается; тяжелее груз — медленнее пружина.",
    blocks: [
      {
        t: "p",
        text: "Период математического маятника: T = 2π√(l/g).",
      },
      {
        t: "p",
        text: "Период пружинного маятника: T = 2π√(m/k).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Длина математического маятника \(0{,}98\) м, \(g=9{,}8\ \mathrm{m/s^2}\). Найдите период.`,
      steps: [
        {
          text: String.raw`\(T=2\pi\sqrt{l/g}\).`,
          why: "Формула периода.",
        },
        {
          text: String.raw`\(T=2\pi\sqrt{0{,}1}\approx1{,}99\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1,99 с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Масса груза \(0{,}2\) кг, жёсткость пружины \(20\) Н/м. Найдите период.`,
      steps: [
        {
          text: String.raw`\(T=2\pi\sqrt{m/k}\).`,
          why: "Формула периода.",
        },
        {
          text: String.raw`\(T=2\pi\sqrt{0{,}01}\approx0{,}628\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈0,628 с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Период математического маятника \(2\) с, \(g=9{,}8\ \mathrm{m/s^2}\). Найдите длину нити.`,
      steps: [
        {
          text: String.raw`\(l=gT^2/(4\pi^2)\).`,
          why: "Выражение длины.",
        },
        {
          text: String.raw`\(l\approx0{,}993\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈0,993 м",
    },
  ],

  problems: [
    {
      id: "phop-1",
      statement: String.raw`Длина математического маятника \(0{,}98\) м, \(g=9{,}8\ \mathrm{m/s^2}\). Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{l/g}\).`,
        "Ответ ≈1,99 с.",
      ],
      answer: "≈1,99 с",
      check: ["1.99", "1,99", "1.99с", "1,99 с"],
      solution: [
        { t: "formula", latex: String.raw`T\approx1{,}99.` },
      ],
    },
    {
      id: "phop-2",
      statement: String.raw`Масса груза \(0{,}2\) кг, жёсткость пружины \(20\) Н/м. Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{m/k}\).`,
        "Ответ ≈0,628 с.",
      ],
      answer: "≈0,628 с",
      check: ["0.628", "0,628", "0.628с", "0,628 с"],
      solution: [
        { t: "formula", latex: String.raw`T\approx0{,}628.` },
      ],
    },
    {
      id: "phop-3",
      statement: String.raw`Период математического маятника \(2\) с, \(g=9{,}8\ \mathrm{m/s^2}\). Найдите длину нити.`,
      hints: [
        String.raw`\(l=gT^2/(4\pi^2)\).`,
        "Ответ ≈0,993 м.",
      ],
      answer: "≈0,993 м",
      check: ["0.993", "0,993", "0.993м", "0,993 м"],
      solution: [
        { t: "formula", latex: String.raw`l\approx0{,}993.` },
      ],
    },
    {
      id: "phop-4",
      statement: String.raw`Длина математического маятника \(0{,}98\) м, \(g=9{,}8\ \mathrm{m/s^2}\). Найдите циклическую частоту.`,
      hints: [
        String.raw`\(\omega=\sqrt{g/l}\).`,
        "Ответ ≈3,16 рад/с.",
      ],
      answer: "≈3,16 рад/с",
      check: ["3.16", "3,16", "3.16рад/с", "3,16 рад/с"],
      solution: [
        { t: "formula", latex: String.raw`\omega\approx3{,}16.` },
      ],
    },
    {
      id: "phop-5",
      statement: String.raw`Масса груза \(0{,}2\) кг, жёсткость пружины \(20\) Н/м. Найдите циклическую частоту.`,
      hints: [
        String.raw`\(\omega=\sqrt{k/m}\).`,
        "Ответ 10 рад/с.",
      ],
      answer: "10 рад/с",
      check: ["10", "10рад/с", "10 рад/с"],
      solution: [
        { t: "formula", latex: String.raw`\omega=10.` },
      ],
    },
    {
      id: "phop-6",
      statement: String.raw`Длина математического маятника \(0{,}25\) м, \(g=10\ \mathrm{m/s^2}\). Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{0{,}025}\).`,
        "Ответ ≈0,993 с.",
      ],
      answer: "≈0,993 с",
      check: ["0.993", "0,993", "0.993с", "0,993 с"],
      solution: [
        { t: "formula", latex: String.raw`T\approx0{,}993.` },
      ],
    },
    {
      id: "phop-7",
      statement: String.raw`Длина математического маятника \(1\) м, \(g=10\ \mathrm{m/s^2}\). Найдите частоту.`,
      hints: [
        String.raw`\(\nu=1/(2\pi)\sqrt{g/l}\).`,
        "Ответ ≈0,503 Гц.",
      ],
      answer: "≈0,503 Гц",
      check: ["0.503", "0,503", "0.503Гц", "0,503 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu\approx0{,}503.` },
      ],
    },
    {
      id: "phop-8",
      statement: String.raw`Масса груза \(0{,}1\) кг, жёсткость пружины \(10\) Н/м. Найдите период.`,
      hints: [
        String.raw`\(T=2\pi\sqrt{0{,}01}\).`,
        "Ответ ≈0,628 с.",
      ],
      answer: "≈0,628 с",
      check: ["0.628", "0,628", "0.628с", "0,628 с"],
      solution: [
        { t: "formula", latex: String.raw`T\approx0{,}628.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что период математического маятника зависит от массы.",
    "Путают длину нити и высоту подъёма.",
    "Путают жёсткость пружины и массу груза.",
    "Забывают, что колебания должны быть малыми.",
    "Неверно применяют формулу T = 2π/ω.",
    "Ошибаются в единицах измерения жёсткости.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Маятник", "Формула"],
    rows: [
      ["Математический", String.raw`\(T=2\pi\sqrt{l/g}\)`],
      ["Пружинный", String.raw`\(T=2\pi\sqrt{m/k}\)`],
      ["Частота", String.raw`\(\nu=1/T\)`],
      ["Циклическая частота", String.raw`\(\omega=\sqrt{g/l}\)`],
      ["Циклическая частота", String.raw`\(\omega=\sqrt{k/m}\)`],
      ["Длина нити", String.raw`\(l=gT^2/(4\pi^2)\)`],
      ["Жёсткость", String.raw`\(k=4\pi^2m/T^2\)`],
      ["Связь периода", String.raw`\(T=2\pi/\omega\)`],
    ],
  },

  cards: [
    {
      id: "phop-card-1",
      front: "Период математического маятника?",
      back: "T = 2π√(l/g).",
    },
    {
      id: "phop-card-2",
      front: "Период пружинного маятника?",
      back: "T = 2π√(m/k).",
    },
    {
      id: "phop-card-3",
      front: "От чего не зависит период математического маятника?",
      back: "От массы груза.",
    },
  ],

  related: ["phys-osc-harmonic", "phys-osc-waves", "phys-kin-uniform"],
};
