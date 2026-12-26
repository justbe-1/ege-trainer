/* ============================================================
   Тема «Переменный ток».
   Раздел: Электромагнитные колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-emo-ac",

  theory: [
    { t: "h", text: "Переменный ток" },
    {
      t: "definition",
      term: "Переменный ток",
      text: "Ток, сила и направление которого периодически изменяются с течением времени.",
    },
    {
      t: "law",
      title: "Переменный ток",
      statement: "Переменный ток изменяется по синусоидальному или косинусоидальному закону.",
      formula: String.raw`U(t)=U_{\max}\sin(\omega t)`,
      conditions: "Синусоидальный переменный ток.",
      meaning: "Ток и напряжение меняются периодически.",
    },
    {
      t: "formula",
      latex: String.raw`U(t)=U_{\max}\sin(\omega t)`,
      caption: "Напряжение",
      variables: String.raw`\(U_{\max}\) — амплитуда, \(\omega\) — циклическая частота.`,
      conditions: "Переменный ток.",
      example: String.raw`Напряжение меняется по синусу.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Переменный ток.",
      example: String.raw`\(\nu=50\): \(T=0{,}02\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac1T`,
      caption: "Частота",
      variables: String.raw`\(T\) — период.`,
      conditions: "Переменный ток.",
      example: String.raw`\(T=0{,}02\): \(\nu=50\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=2\pi\nu`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Переменный ток.",
      example: String.raw`\(\nu=50\): \(\omega=100\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=\frac{2\pi}{T}`,
      caption: "Через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Переменный ток.",
      example: String.raw`\(T=0{,}02\): \(\omega=100\pi\).`,
    },
    { t: "h", text: "Действующее значение" },
    {
      t: "definition",
      term: "Действующее значение",
      text: "Значение постоянного тока, которое производит такое же тепловое действие, как переменный ток.",
    },
    {
      t: "law",
      title: "Действующее значение",
      statement: "Действующее значение напряжения в √2 раз меньше амплитудного.",
      formula: String.raw`U=\frac{U_{\max}}{\sqrt2}`,
      conditions: "Синусоидальный переменный ток.",
      meaning: "Действующее значение используется в расчётах.",
    },
    {
      t: "formula",
      latex: String.raw`U=\frac{U_{\max}}{\sqrt2}`,
      caption: "Действующее напряжение",
      variables: String.raw`\(U_{\max}\) — амплитуда.`,
      conditions: "Переменный ток.",
      example: String.raw`\(U_{\max}=141\): \(U\approx100\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`U_{\max}=U\sqrt2`,
      caption: "Амплитудное напряжение",
      variables: String.raw`\(U\) — действующее значение.`,
      conditions: "Переменный ток.",
      example: String.raw`\(U=220\): \(U_{\max}\approx311\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac{I_{\max}}{\sqrt2}`,
      caption: "Действующая сила тока",
      variables: String.raw`\(I_{\max}\) — амплитуда тока.`,
      conditions: "Переменный ток.",
      example: String.raw`\(I_{\max}=10\): \(I\approx7{,}07\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`I_{\max}=I\sqrt2`,
      caption: "Амплитуда тока",
      variables: String.raw`\(I\) — действующее значение.`,
      conditions: "Переменный ток.",
      example: String.raw`\(I=5\): \(I_{\max}\approx7{,}07\) А.`,
    },
    {
      t: "formula",
      latex: String.raw`P=UI`,
      caption: "Мощность",
      variables: String.raw`\(U,I\) — действующие значения.`,
      conditions: "Активная нагрузка.",
      example: String.raw`Мощность переменного тока.`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt2\approx1{,}41`,
      caption: "Приближённое значение",
      variables: String.raw`\(\sqrt2\) — постоянная.`,
      conditions: "Расчёты.",
      example: String.raw`\(1/\sqrt2\approx0{,}707\).`,
    },
    {
      t: "derivation",
      title: "Действующее значение",
      open: true,
      blocks: [
        { t: "p", text: "Действующее значение равно амплитуде, делённой на √2." },
        { t: "formula", latex: String.raw`U=\frac{U_{\max}}{\sqrt2}.` },
        { t: "p", text: "Аналогично для силы тока." },
      ],
    },
    {
      t: "theorem",
      title: "Действующее значение",
      statement: String.raw`\(U=U_{\max}/\sqrt2\), \(I=I_{\max}/\sqrt2\).`,
      conditions: "Синусоидальный ток.",
      proof: [
        { t: "p", text: "Действующее значение даёт то же тепловое действие." },
        { t: "p", text: "Среднее значение квадрата синуса равно 1/2." },
      ],
    },
    {
      t: "svg",
      title: "Переменное напряжение",
      caption: "Напряжение меняется по синусоидальному закону.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Переменное напряжение">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="500" y2="140"/>
    <path d="M 100 140 Q 140 60 180 140 Q 220 220 260 140 Q 300 60 340 140 Q 380 220 420 140 Q 460 60 500 140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="145">t</text>
    <text x="80" y="60">U</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Переменный ток характеризуется амплитудой, периодом и частотой. Действующие значения напряжения и тока в √2 раз меньше амплитудных.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Действующее значение — «эффективное» переменное напряжение.",
    blocks: [
      {
        t: "p",
        text: "Амплитуда 141 В — действующее 141/√2 ≈ 100 В.",
      },
      {
        t: "p",
        text: "Действующее значение 220 В — амплитуда около 311 В.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Амплитудное напряжение \(141\) В. Найдите действующее.`,
      steps: [
        {
          text: String.raw`\(U=U_{\max}/\sqrt2\).`,
          why: "Формула действующего значения.",
        },
        {
          text: String.raw`\(U\approx100\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈100 В",
    },
    {
      title: "Средний пример",
      statement: String.raw`Амплитудное напряжение \(282\) В. Найдите действующее.`,
      steps: [
        {
          text: String.raw`\(U=282/\sqrt2\).`,
          why: "Формула действующего значения.",
        },
        {
          text: String.raw`\(U\approx200\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈200 В",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Действующее напряжение \(220\) В. Найдите амплитудное.`,
      steps: [
        {
          text: String.raw`\(U_{\max}=U\sqrt2\).`,
          why: "Формула амплитуды.",
        },
        {
          text: String.raw`\(U_{\max}\approx311\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈311 В",
    },
  ],

  problems: [
    {
      id: "phoa-1",
      statement: String.raw`Амплитудное напряжение \(141\) В. Найдите действующее.`,
      hints: [
        String.raw`\(U=U_{\max}/\sqrt2\).`,
        "Ответ ≈100 В.",
      ],
      answer: "≈100 В",
      check: ["100", "100В", "100 В"],
      solution: [
        { t: "formula", latex: String.raw`U\approx100.` },
      ],
    },
    {
      id: "phoa-2",
      statement: String.raw`Амплитудное напряжение \(282\) В. Найдите действующее.`,
      hints: [
        String.raw`\(282/\sqrt2\).`,
        "Ответ ≈200 В.",
      ],
      answer: "≈200 В",
      check: ["200", "200В", "200 В"],
      solution: [
        { t: "formula", latex: String.raw`U\approx200.` },
      ],
    },
    {
      id: "phoa-3",
      statement: String.raw`Действующее напряжение \(220\) В. Найдите амплитудное.`,
      hints: [
        String.raw`\(U_{\max}=220\sqrt2\).`,
        "Ответ ≈311 В.",
      ],
      answer: "≈311 В",
      check: ["311", "311В", "311 В"],
      solution: [
        { t: "formula", latex: String.raw`U_{\max}\approx311.` },
      ],
    },
    {
      id: "phoa-4",
      statement: String.raw`Амплитудное напряжение \(311\) В. Найдите действующее.`,
      hints: [
        String.raw`\(311/\sqrt2\).`,
        "Ответ ≈220 В.",
      ],
      answer: "≈220 В",
      check: ["220", "220В", "220 В"],
      solution: [
        { t: "formula", latex: String.raw`U\approx220.` },
      ],
    },
    {
      id: "phoa-5",
      statement: String.raw`Действующее напряжение \(127\) В. Найдите амплитудное.`,
      hints: [
        String.raw`\(127\sqrt2\).`,
        "Ответ ≈180 В.",
      ],
      answer: "≈180 В",
      check: ["180", "180В", "180 В"],
      solution: [
        { t: "formula", latex: String.raw`U_{\max}\approx180.` },
      ],
    },
    {
      id: "phoa-6",
      statement: String.raw`Период переменного тока \(0{,}02\) с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=1/T\).`,
        "Ответ 50 Гц.",
      ],
      answer: "50 Гц",
      check: ["50", "50Гц", "50 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=50.` },
      ],
    },
    {
      id: "phoa-7",
      statement: String.raw`Амплитудное напряжение \(311\) В. Найдите действующее.`,
      hints: [
        String.raw`\(311/\sqrt2\).`,
        "Ответ ≈220 В.",
      ],
      answer: "≈220 В",
      check: ["220", "220В", "220 В"],
      solution: [
        { t: "formula", latex: String.raw`U\approx220.` },
      ],
    },
    {
      id: "phoa-8",
      statement: String.raw`Действующее напряжение \(10\) В. Найдите амплитудное.`,
      hints: [
        String.raw`\(10\sqrt2\).`,
        "Ответ ≈14,1 В.",
      ],
      answer: "≈14,1 В",
      check: ["14.1", "14,1", "14.14", "14,14"],
      solution: [
        { t: "formula", latex: String.raw`U_{\max}\approx14{,}1.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают амплитудное и действующее значения.",
    "Забывают разделить на √2.",
    "Считают, что действующее значение больше амплитудного.",
    "Путают частоту и период.",
    "Не переводят единицы измерения.",
    "Ошибаются в расчётах с √2.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Действующее напряжение", String.raw`\(U=U_{\max}/\sqrt2\)`],
      ["Амплитудное напряжение", String.raw`\(U_{\max}=U\sqrt2\)`],
      ["Действующий ток", String.raw`\(I=I_{\max}/\sqrt2\)`],
      ["Амплитудный ток", String.raw`\(I_{\max}=I\sqrt2\)`],
      ["Период", String.raw`\(T=1/\nu\)`],
      ["Частота", String.raw`\(\nu=1/T\)`],
      ["Циклическая частота", String.raw`\(\omega=2\pi\nu\)`],
      ["Напряжение", String.raw`\(U(t)=U_{\max}\sin(\omega t)\)`],
    ],
  },

  cards: [
    {
      id: "phoa-card-1",
      front: "Действующее напряжение?",
      back: "U = Umax/√2.",
    },
    {
      id: "phoa-card-2",
      front: "√2 ≈ ?",
      back: "1,41.",
    },
    {
      id: "phoa-card-3",
      front: "Частота через период?",
      back: "ν = 1/T.",
    },
  ],

  related: ["phys-emo-transformer", "phys-dc-power", "phys-emo-circuit"],
};
