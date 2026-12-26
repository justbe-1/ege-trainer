/* ============================================================
   Тема «Единицы СИ и размерности».
   Раздел: Методы научного познания (физика).
   ============================================================ */

export default {
  id: "phys-meth-units",

  theory: [
    { t: "h", text: "Единицы СИ" },
    {
      t: "definition",
      term: "Единица измерения",
      text: "Физическая величина, принятая за эталон для измерения других величин того же рода.",
    },
    {
      t: "definition",
      term: "Размерность",
      text: "Выражение производной единицы через основные единицы.",
    },
    {
      t: "law",
      title: "Единицы СИ",
      statement: "Основные единицы СИ: килограмм, метр, секунда, ампер, кельвин, моль, кандела.",
      formula: String.raw`F=ma`,
      conditions: "Механика.",
      meaning: "Производные единицы выражаются через основные.",
    },
    {
      t: "law",
      title: "Размерности",
      statement: "Размерность производной величины получается из определяющей формулы.",
      formula: String.raw`N=\frac{\mathrm{kg}\cdot\mathrm{m}}{\mathrm{s}^2}`,
      conditions: "СИ.",
      meaning: "Размерность помогает проверять формулы.",
    },
    {
      t: "formula",
      latex: String.raw`N=\frac{\mathrm{kg}\cdot\mathrm{m}}{\mathrm{s}^2}`,
      caption: "Ньютон",
      variables: String.raw`\(1\) Н — единица силы.`,
      conditions: "СИ.",
      example: String.raw`\(F=ma\): \(1\) Н \(=1\) кг·м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`J=\frac{\mathrm{kg}\cdot\mathrm{m}^2}{\mathrm{s}^2}`,
      caption: "Джоуль",
      variables: String.raw`\(1\) Дж — единица энергии.`,
      conditions: "СИ.",
      example: String.raw`\(A=Fs\): \(1\) Дж \(=1\) Н·м.`,
    },
    {
      t: "formula",
      latex: String.raw`W=\frac{\mathrm{kg}\cdot\mathrm{m}^2}{\mathrm{s}^3}`,
      caption: "Ватт",
      variables: String.raw`\(1\) Вт — единица мощности.`,
      conditions: "СИ.",
      example: String.raw`\(1\) Вт \(=1\) Дж/с.`,
    },
    {
      t: "formula",
      latex: String.raw`Pa=\frac{\mathrm{kg}}{\mathrm{m}\cdot\mathrm{s}^2}`,
      caption: "Паскаль",
      variables: String.raw`\(1\) Па — единица давления.`,
      conditions: "СИ.",
      example: String.raw`\(p=F/S\): \(1\) Па \(=1\) Н/м².`,
    },
    {
      t: "formula",
      latex: String.raw`C=\mathrm{A}\cdot\mathrm{s}`,
      caption: "Кулон",
      variables: String.raw`\(1\) Кл — единица заряда.`,
      conditions: "СИ.",
      example: String.raw`\(q=It\).`,
    },
    {
      t: "formula",
      latex: String.raw`V=\frac{\mathrm{kg}\cdot\mathrm{m}^2}{\mathrm{A}\cdot\mathrm{s}^3}`,
      caption: "Вольт",
      variables: String.raw`\(1\) В — единица напряжения.`,
      conditions: "СИ.",
      example: String.raw`\(U=A/q\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Omega=\frac{\mathrm{kg}\cdot\mathrm{m}^2}{\mathrm{A}^2\cdot\mathrm{s}^3}`,
      caption: "Ом",
      variables: String.raw`\(1\) Ом — единица сопротивления.`,
      conditions: "СИ.",
      example: String.raw`\(R=U/I\).`,
    },
    {
      t: "formula",
      latex: String.raw`\mathrm{Hz}=\frac1{\mathrm{s}}`,
      caption: "Герц",
      variables: String.raw`\(1\) Гц — единица частоты.`,
      conditions: "СИ.",
      example: String.raw`\(\nu=1/T\).`,
    },
    {
      t: "formula",
      latex: String.raw`\mathrm{T}=\frac{\mathrm{kg}}{\mathrm{A}\cdot\mathrm{s}^2}`,
      caption: "Тесла",
      variables: String.raw`\(1\) Тл — единица индукции.`,
      conditions: "СИ.",
      example: String.raw`\(B=F/(IL)\).`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{km}=1000\ \mathrm{m}`,
      caption: "Километр",
      variables: String.raw`Приставка «кило».`,
      conditions: "СИ.",
      example: String.raw`\(1\) км \(=1000\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{h}=3600\ \mathrm{s}`,
      caption: "Час",
      variables: String.raw`Внесистемная единица времени.`,
      conditions: "СИ.",
      example: String.raw`\(1\) ч \(=3600\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`F=ma`,
      caption: "Второй закон Ньютона",
      variables: String.raw`\(m\) — масса, \(a\) — ускорение.`,
      conditions: "Инерциальная система.",
      example: String.raw`Проверка размерности.`,
    },
    {
      t: "derivation",
      title: "Размерность силы",
      open: true,
      blocks: [
        { t: "p", text: "По второму закону Ньютона F = ma." },
        { t: "formula", latex: String.raw`[F]=[m][a]=\mathrm{kg}\cdot\frac{\mathrm{m}}{\mathrm{s}^2}.` },
        { t: "p", text: "Получаем размерность ньютона." },
      ],
    },
    {
      t: "theorem",
      title: "Размерность производной величины",
      statement: "Размерность производной величины определяется через основные единицы.",
      conditions: "СИ.",
      proof: [
        { t: "p", text: "Каждая производная единица выражается через определяющую формулу." },
        { t: "p", text: "Подстановка основных единиц даёт размерность." },
      ],
    },
    {
      t: "svg",
      title: "Основные единицы СИ",
      caption: "Семь основных единиц служат основой системы СИ.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Основные единицы СИ">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="80" y="100" width="80" height="60"/>
    <rect x="180" y="100" width="80" height="60"/>
    <rect x="280" y="100" width="80" height="60"/>
    <rect x="380" y="100" width="80" height="60"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="185" y="90">кг</text>
    <text x="285" y="90">м</text>
    <text x="385" y="90">с</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Единицы СИ образуют систему основных и производных единиц. Размерность позволяет проверять физические формулы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Единицы измерения нужны, чтобы сравнивать величины.",
    blocks: [
      {
        t: "p",
        text: "Сила измеряется в ньютонах, энергия — в джоулях.",
      },
      {
        t: "p",
        text: "1 Н = 1 кг·м/с².",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "В каких основных единицах выражается ньютон?",
      steps: [
        {
          text: "F = ma.",
          why: "Второй закон Ньютона.",
        },
        {
          text: "кг·м/с².",
          why: "Подстановка единиц.",
        },
      ],
      answer: "кг·м/с²",
    },
    {
      title: "Средний пример",
      statement: String.raw`Переведите \(72\) км/ч в м/с.`,
      steps: [
        {
          text: String.raw`\(72\cdot1000/3600\).`,
          why: "Перевод единиц.",
        },
        {
          text: String.raw`\(20\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 м/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Переведите \(2\) кВт·ч в джоули.`,
      steps: [
        {
          text: String.raw`\(2\cdot1000\cdot3600\).`,
          why: "Перевод единиц.",
        },
        {
          text: String.raw`\(7{,}2\cdot10^6\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "7,2·10⁶ Дж",
    },
  ],

  problems: [
    {
      id: "phunit-1",
      statement: "В каких основных единицах выражается ньютон?",
      hints: [
        "F = ma.",
        "Ответ кг·м/с².",
      ],
      answer: "кг·м/с²",
      check: ["кг·м/с²", "kg*m/s²", "kg m/s2"],
      solution: [
        { t: "p", text: "1 Н = 1 кг·м/с²." },
      ],
    },
    {
      id: "phunit-2",
      statement: String.raw`Переведите \(72\) км/ч в м/с.`,
      hints: [
        String.raw`\(72\cdot1000/3600\).`,
        "Ответ 20 м/с.",
      ],
      answer: "20 м/с",
      check: ["20", "20м/с", "20 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=20.` },
      ],
    },
    {
      id: "phunit-3",
      statement: String.raw`Переведите \(2\) кВт·ч в джоули.`,
      hints: [
        String.raw`\(2\cdot1000\cdot3600\).`,
        "Ответ 7,2·10⁶ Дж.",
      ],
      answer: "7,2·10⁶ Дж",
      check: ["7.2e6", "7,2e6", "7.2*10^6", "7,2·10⁶"],
      solution: [
        { t: "formula", latex: String.raw`E=7{,}2\cdot10^6.` },
      ],
    },
    {
      id: "phunit-4",
      statement: String.raw`Переведите \(36\) км/ч в м/с.`,
      hints: [
        String.raw`\(36/3{,}6\).`,
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=10.` },
      ],
    },
    {
      id: "phunit-5",
      statement: String.raw`Переведите \(1{,}5\) ч в секунды.`,
      hints: [
        String.raw`\(1{,}5\cdot3600\).`,
        "Ответ 5400 с.",
      ],
      answer: "5400 с",
      check: ["5400", "5400с", "5400 с"],
      solution: [
        { t: "formula", latex: String.raw`t=5400.` },
      ],
    },
    {
      id: "phunit-6",
      statement: String.raw`Переведите \(2\) А·с в кулоны.`,
      hints: [
        String.raw`\(q=It\).`,
        "Ответ 2 Кл.",
      ],
      answer: "2 Кл",
      check: ["2", "2Кл", "2 Кл"],
      solution: [
        { t: "formula", latex: String.raw`q=2.` },
      ],
    },
    {
      id: "phunit-7",
      statement: String.raw`Переведите \(5\) кВ в вольты.`,
      hints: [
        String.raw`\(5\cdot1000\).`,
        "Ответ 5000 В.",
      ],
      answer: "5000 В",
      check: ["5000", "5000В", "5000 В"],
      solution: [
        { t: "formula", latex: String.raw`U=5000.` },
      ],
    },
    {
      id: "phunit-8",
      statement: String.raw`Переведите \(3\) мА в амперы.`,
      hints: [
        String.raw`\(3/1000\).`,
        "Ответ 0,003 А.",
      ],
      answer: "0,003 А",
      check: ["0.003", "0,003", "0.003А", "0,003 А"],
      solution: [
        { t: "formula", latex: String.raw`I=0{,}003.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают основные и производные единицы.",
    "Неверно переводят км/ч в м/с.",
    "Забывают про приставки.",
    "Ошибаются в размерностях.",
    "Не учитывают степени единиц.",
    "Путают единицы энергии и мощности.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Ньютон", String.raw`\(N=\mathrm{kg}\cdot\mathrm{m}/\mathrm{s}^2\)`],
      ["Джоуль", String.raw`\(J=\mathrm{kg}\cdot\mathrm{m}^2/\mathrm{s}^2\)`],
      ["Ватт", String.raw`\(W=\mathrm{kg}\cdot\mathrm{m}^2/\mathrm{s}^3\)`],
      ["Паскаль", String.raw`\(Pa=\mathrm{kg}/(\mathrm{m}\cdot\mathrm{s}^2)\)`],
      ["Кулон", String.raw`\(C=\mathrm{A}\cdot\mathrm{s}\)`],
      ["Вольт", String.raw`\(V=\mathrm{kg}\cdot\mathrm{m}^2/(\mathrm{A}\cdot\mathrm{s}^3)\)`],
      ["Ом", String.raw`\(\Omega=\mathrm{kg}\cdot\mathrm{m}^2/(\mathrm{A}^2\cdot\mathrm{s}^3)\)`],
      ["Герц", String.raw`\(\mathrm{Hz}=1/\mathrm{s}\)`],
    ],
  },

  cards: [
    {
      id: "phunit-card-1",
      front: "Ньютон в основных единицах?",
      back: "кг·м/с².",
    },
    {
      id: "phunit-card-2",
      front: "Джоуль в основных единицах?",
      back: "кг·м²/с².",
    },
    {
      id: "phunit-card-3",
      front: "Ватт в основных единицах?",
      back: "кг·м²/с³.",
    },
  ],

  related: ["phys-meth-graphs", "phys-meth-errors", "phys-meth-indirect"],
};
