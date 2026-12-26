/* ============================================================
   Тема «Движение заряженных частиц в магнитном поле».
   Раздел: Магнетизм (физика).
   ============================================================ */

export default {
  id: "phys-mag-particles",

  theory: [
    { t: "h", text: "Движение заряженной частицы" },
    {
      t: "definition",
      term: "Движение в магнитном поле",
      text: "Если скорость частицы перпендикулярна магнитному полю, частица движется по окружности.",
    },
    {
      t: "law",
      title: "Движение по окружности",
      statement: "Сила Лоренца сообщает частице центростремительное ускорение и играет роль центростремительной силы.",
      formula: String.raw`r=\frac{mv}{qB}`,
      conditions: "Скорость перпендикулярна полю.",
      meaning: "Радиус пропорционален импульсу и обратно пропорционален заряду и индукции.",
    },
    {
      t: "formula",
      latex: String.raw`r=\frac{mv}{qB}`,
      caption: "Радиус окружности",
      variables: String.raw`\(m\) — масса, \(v\) — скорость, \(q\) — заряд, \(B\) — индукция.`,
      conditions: "Скорость перпендикулярна полю.",
      example: String.raw`\(m=2\), \(v=3\), \(q=2\), \(B=1\): \(r=3\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{2\pi m}{qB}`,
      caption: "Период обращения",
      variables: String.raw`\(m\) — масса, \(q\) — заряд, \(B\) — индукция.`,
      conditions: "Скорость перпендикулярна полю.",
      example: String.raw`Период не зависит от скорости.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac{qB}{2\pi m}`,
      caption: "Частота обращения",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Скорость перпендикулярна полю.",
      example: String.raw`Частота зависит от q, B, m.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=\frac{qB}{m}`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Скорость перпендикулярна полю.",
      example: String.raw`Циклотронная частота.`,
    },
    {
      t: "formula",
      latex: String.raw`r=\frac{p}{qB}`,
      caption: "Через импульс",
      variables: String.raw`\(p\) — импульс частицы.`,
      conditions: "Скорость перпендикулярна полю.",
      example: String.raw`\(p=6\), \(q=2\), \(B=1\): \(r=3\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`p=mv`,
      caption: "Импульс",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "Частица.",
      example: String.raw`Импульс частицы.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{2\pi}{\omega}`,
      caption: "Период и циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Круговое движение.",
      example: String.raw`\(T=2\pi/\omega\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\omega r`,
      caption: "Линейная скорость",
      variables: String.raw`\(r\) — радиус.`,
      conditions: "Круговое движение.",
      example: String.raw`\(v=\omega r\).`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{v^2}{r}`,
      caption: "Центростремительное ускорение",
      variables: String.raw`\(a\) — ускорение.`,
      conditions: "Круговое движение.",
      example: String.raw`\(a=v^2/r\).`,
    },
    {
      t: "formula",
      latex: String.raw`F=qvB`,
      caption: "Сила Лоренца",
      variables: String.raw`\(F\) — сила.`,
      conditions: "Скорость перпендикулярна полю.",
      example: String.raw`Сила — центростремительная.`,
    },
    {
      t: "law",
      title: "Период обращения",
      statement: "Период обращения частицы в однородном магнитном поле не зависит от её скорости и радиуса траектории.",
      formula: String.raw`T=\frac{2\pi m}{qB}`,
      conditions: "Скорость перпендикулярна полю.",
      meaning: "Свойство используется в циклотроне.",
    },
    {
      t: "derivation",
      title: "Радиус окружности",
      open: true,
      blocks: [
        { t: "p", text: "Сила Лоренца равна центростремительной силе." },
        { t: "formula", latex: String.raw`qvB=\frac{mv^2}{r}.` },
        { t: "formula", latex: String.raw`r=\frac{mv}{qB}.` },
      ],
    },
    {
      t: "theorem",
      title: "Радиус окружности",
      statement: String.raw`\(r=mv/(qB)\).`,
      conditions: "Скорость перпендикулярна полю.",
      proof: [
        { t: "p", text: "Сила Лоренца — центростремительная." },
        { t: "p", text: "qvB = mv²/r." },
      ],
    },
    {
      t: "svg",
      title: "Траектория частицы",
      caption: "В однородном магнитном поле частица движется по окружности.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Траектория частицы">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="140" r="80"/>
    <circle cx="280" cy="60" r="10"/>
    <line x1="280" y1="60" x2="330" y2="60"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="340" y="65">v</text>
    <text x="290" y="145">r</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "В однородном магнитном поле заряженная частица движется по окружности. Радиус траектории зависит от импульса, заряда и индукции, а период — только от массы, заряда и индукции.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Поле «заворачивает» частицу в круг.",
    blocks: [
      {
        t: "p",
        text: "Частица m = 2 кг, v = 3 м/с, q = 2 Кл в поле 1 Тл движется по окружности радиуса 2 · 3 / 2 = 3 м.",
      },
      {
        t: "p",
        text: "Период не зависит от скорости.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Частица массой \(2\) кг движется со скоростью \(3\) м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус окружности.`,
      steps: [
        {
          text: String.raw`\(r=mv/(qB)\).`,
          why: "Радиус окружности.",
        },
        {
          text: String.raw`\(r=2\cdot3/(2\cdot1)=3\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Частица массой \(1\) кг движется со скоростью \(4\) м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус.`,
      steps: [
        {
          text: String.raw`\(r=1\cdot4/(2\cdot1)\).`,
          why: "Радиус окружности.",
        },
        {
          text: String.raw`\(r=2\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Частица массой \(4\) кг движется со скоростью \(2\) м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус.`,
      steps: [
        {
          text: String.raw`\(r=4\cdot2/(2\cdot1)\).`,
          why: "Радиус окружности.",
        },
        {
          text: String.raw`\(r=4\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 м",
    },
  ],

  problems: [
    {
      id: "phmp-1",
      statement: String.raw`Частица массой \(2\) кг движется со скоростью \(3\) м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус окружности.`,
      hints: [
        String.raw`\(r=mv/(qB)\).`,
        "Ответ 3 м.",
      ],
      answer: "3 м",
      check: ["3", "3м", "3 м"],
      solution: [
        { t: "formula", latex: String.raw`r=3.` },
      ],
    },
    {
      id: "phmp-2",
      statement: String.raw`Частица массой \(1\) кг движется со скоростью \(4\) м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус.`,
      hints: [
        String.raw`\(r=1\cdot4/(2\cdot1)\).`,
        "Ответ 2 м.",
      ],
      answer: "2 м",
      check: ["2", "2м", "2 м"],
      solution: [
        { t: "formula", latex: String.raw`r=2.` },
      ],
    },
    {
      id: "phmp-3",
      statement: String.raw`Частица массой \(4\) кг движется со скоростью \(2\) м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус.`,
      hints: [
        String.raw`\(r=4\cdot2/(2\cdot1)\).`,
        "Ответ 4 м.",
      ],
      answer: "4 м",
      check: ["4", "4м", "4 м"],
      solution: [
        { t: "formula", latex: String.raw`r=4.` },
      ],
    },
    {
      id: "phmp-4",
      statement: String.raw`Частица массой \(1\) кг движется со скоростью \(6\) м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус.`,
      hints: [
        String.raw`\(r=1\cdot6/(2\cdot1)\).`,
        "Ответ 3 м.",
      ],
      answer: "3 м",
      check: ["3", "3м", "3 м"],
      solution: [
        { t: "formula", latex: String.raw`r=3.` },
      ],
    },
    {
      id: "phmp-5",
      statement: String.raw`Частица массой \(2\) кг движется со скоростью \(4\) м/с, заряд \(1\) Кл, поле \(2\) Тл. Найдите радиус.`,
      hints: [
        String.raw`\(r=2\cdot4/(1\cdot2)\).`,
        "Ответ 4 м.",
      ],
      answer: "4 м",
      check: ["4", "4м", "4 м"],
      solution: [
        { t: "formula", latex: String.raw`r=4.` },
      ],
    },
    {
      id: "phmp-6",
      statement: String.raw`Частица массой \(1\) кг, заряд \(1\) Кл, поле \(1\) Тл. Найдите период обращения.`,
      hints: [
        String.raw`\(T=2\pi m/(qB)\).`,
        "Ответ ≈6,28 с.",
      ],
      answer: "≈6,28 с",
      check: ["6.28", "6,28", "6.28с", "6,28 с"],
      solution: [
        { t: "formula", latex: String.raw`T\approx6{,}28.` },
      ],
    },
    {
      id: "phmp-7",
      statement: String.raw`Импульс частицы \(6\) кг·м/с, заряд \(2\) Кл, поле \(1\) Тл. Найдите радиус.`,
      hints: [
        String.raw`\(r=p/(qB)\).`,
        "Ответ 3 м.",
      ],
      answer: "3 м",
      check: ["3", "3м", "3 м"],
      solution: [
        { t: "formula", latex: String.raw`r=3.` },
      ],
    },
    {
      id: "phmp-8",
      statement: String.raw`Частица массой \(1\) кг движется со скоростью \(2\) м/с, заряд \(1\) Кл, поле \(1\) Тл. Найдите радиус.`,
      hints: [
        String.raw`\(r=1\cdot2/(1\cdot1)\).`,
        "Ответ 2 м.",
      ],
      answer: "2 м",
      check: ["2", "2м", "2 м"],
      solution: [
        { t: "formula", latex: String.raw`r=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что скорость перпендикулярна полю.",
    "Путают радиус и период.",
    "Считают, что период зависит от скорости.",
    "Неверно применяют силу Лоренца.",
    "Путают массу и заряд.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Радиус", String.raw`\(r=mv/(qB)\)`],
      ["Период", String.raw`\(T=2\pi m/(qB)\)`],
      ["Частота", String.raw`\(\nu=qB/(2\pi m)\)`],
      ["Циклическая частота", String.raw`\(\omega=qB/m\)`],
      ["Через импульс", String.raw`\(r=p/(qB)\)`],
      ["Импульс", String.raw`\(p=mv\)`],
      ["Связь периода", String.raw`\(T=2\pi/\omega\)`],
      ["Скорость", String.raw`\(v=\omega r\)`],
    ],
  },

  cards: [
    {
      id: "phmp-card-1",
      front: "Радиус окружности частицы в поле?",
      back: "r = mv/(qB).",
    },
    {
      id: "phmp-card-2",
      front: "По какой траектории движется частица?",
      back: "По окружности.",
    },
    {
      id: "phmp-card-3",
      front: "Период обращения?",
      back: "T = 2πm/(qB).",
    },
  ],

  related: ["phys-mag-lorentz", "phys-kin-circular", "phys-mag-ampere"],
};
