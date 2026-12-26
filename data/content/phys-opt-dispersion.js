/* ============================================================
   Тема «Дисперсия света».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-dispersion",

  theory: [
    { t: "h", text: "Дисперсия света" },
    {
      t: "definition",
      term: "Дисперсия света",
      text: "Зависимость показателя преломления вещества от длины волны света.",
    },
    {
      t: "law",
      title: "Дисперсия",
      statement: "Показатель преломления зависит от длины волны: фиолетовый свет преломляется сильнее красного.",
      formula: String.raw`n=\frac cv`,
      conditions: "Среда.",
      meaning: "В среде скорость света зависит от длины волны.",
    },
    {
      t: "formula",
      latex: String.raw`n=\frac cv`,
      caption: "Абсолютный показатель преломления",
      variables: String.raw`\(c\) — скорость света в вакууме, \(v\) — в среде.`,
      conditions: "Среда.",
      example: String.raw`\(n=1{,}5\): \(v=2\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac cn`,
      caption: "Скорость света в среде",
      variables: String.raw`\(n\) — показатель преломления.`,
      conditions: "Среда.",
      example: String.raw`\(3\cdot10^8/1{,}5=2\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`n_{21}=\frac{n_2}{n_1}`,
      caption: "Относительный показатель",
      variables: String.raw`\(n_1,n_2\) — абсолютные показатели.`,
      conditions: "Преломление.",
      example: String.raw`Стекло — вода.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{\sin\alpha}{\sin\beta}=n`,
      caption: "Закон преломления",
      variables: String.raw`\(\alpha\) — угол падения, \(\beta\) — угол преломления.`,
      conditions: "Преломление.",
      example: String.raw`Фиолетовый луч отклоняется сильнее.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{\lambda_0}{n}`,
      caption: "Длина волны в среде",
      variables: String.raw`\(\lambda_0\) — длина волны в вакууме.`,
      conditions: "Среда.",
      example: String.raw`\(\lambda_0=600\) нм, \(n=1{,}5\): \(\lambda=400\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`n=\frac{\lambda_0}{\lambda}`,
      caption: "Показатель через длины волн",
      variables: String.raw`\(\lambda\) — длина волны в среде.`,
      conditions: "Среда.",
      example: String.raw`\(n=\lambda_0/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света в вакууме.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac c\nu`,
      caption: "Длина волны",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Вакуум.",
      example: String.raw`\(\lambda=c/\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac c\lambda`,
      caption: "Частота",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Вакуум.",
      example: String.raw`\(\nu=c/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\lambda\nu`,
      caption: "Скорость в среде",
      variables: String.raw`\(v\) — скорость в среде.`,
      conditions: "Среда.",
      example: String.raw`Скорость волны.`,
    },
    {
      t: "law",
      title: "Спектр",
      statement: "При прохождении белого света через призму возникает спектр: красный цвет отклоняется меньше, фиолетовый — больше.",
      formula: String.raw`n=\frac cv`,
      conditions: "Призма.",
      meaning: "Белый свет разлагается на цвета.",
    },
    {
      t: "derivation",
      title: "Дисперсия",
      open: true,
      blocks: [
        { t: "p", text: "Скорость света в среде зависит от длины волны." },
        { t: "p", text: "Показатель преломления равен c/v." },
        { t: "formula", latex: String.raw`n=\frac cv.` },
      ],
    },
    {
      t: "theorem",
      title: "Дисперсия",
      statement: "Показатель преломления зависит от длины волны.",
      conditions: "Среда.",
      proof: [
        { t: "p", text: "Скорость света в среде зависит от частоты." },
        { t: "p", text: "При переходе в среду разные цвета преломляются по-разному." },
      ],
    },
    {
      t: "svg",
      title: "Дисперсия в призме",
      caption: "Белый свет разлагается на спектр: фиолетовый отклоняется сильнее.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Дисперсия в призме">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <path d="M 260 80 L 360 220 L 160 220 Z"/>
    <line x1="100" y1="130" x2="240" y2="150"/>
    <line x1="330" y1="160" x2="460" y2="140"/>
    <line x1="330" y1="165" x2="460" y2="160"/>
    <line x1="330" y1="170" x2="460" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="75">призма</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Дисперсия — зависимость показателя преломления от длины волны. В спектре фиолетовый свет отклоняется сильнее красного.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "В стекле свет замедляется по-разному для разных цветов.",
    blocks: [
      {
        t: "p",
        text: "В стекле с n = 1,5 скорость света 3 · 10⁸ / 1,5 = 2 · 10⁸ м/с.",
      },
      {
        t: "p",
        text: "Фиолетовый свет преломляется сильнее красного.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Свет идёт в стекле с показателем преломления \(1{,}5\). Найдите скорость света.`,
      steps: [
        {
          text: String.raw`\(v=c/n\).`,
          why: "Скорость в среде.",
        },
        {
          text: String.raw`\(v=2\cdot10^8\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "2·10⁸ м/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Свет в среде с \(n=2\). Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=3\cdot10^8/2\).`,
          why: "Скорость в среде.",
        },
        {
          text: String.raw`\(v=1{,}5\cdot10^8\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "1,5·10⁸ м/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Свет в среде с \(n=3\). Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=3\cdot10^8/3\).`,
          why: "Скорость в среде.",
        },
        {
          text: String.raw`\(v=10^8\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "10⁸ м/с",
    },
  ],

  problems: [
    {
      id: "phod-1",
      statement: String.raw`Свет идёт в стекле с показателем преломления \(1{,}5\). Найдите скорость света.`,
      hints: [
        String.raw`\(v=c/n\).`,
        "Ответ 2·10⁸ м/с.",
      ],
      answer: "2·10⁸ м/с",
      check: ["2e8", "2*10^8", "2·10⁸"],
      solution: [
        { t: "formula", latex: String.raw`v=2\cdot10^8.` },
      ],
    },
    {
      id: "phod-2",
      statement: String.raw`Свет в среде с \(n=2\). Найдите скорость.`,
      hints: [
        String.raw`\(3\cdot10^8/2\).`,
        "Ответ 1,5·10⁸ м/с.",
      ],
      answer: "1,5·10⁸ м/с",
      check: ["1.5e8", "1,5*10^8", "1.5*10^8", "1,5·10⁸"],
      solution: [
        { t: "formula", latex: String.raw`v=1{,}5\cdot10^8.` },
      ],
    },
    {
      id: "phod-3",
      statement: String.raw`Свет в среде с \(n=3\). Найдите скорость.`,
      hints: [
        String.raw`\(3\cdot10^8/3\).`,
        "Ответ 10⁸ м/с.",
      ],
      answer: "10⁸ м/с",
      check: ["1e8", "10^8", "10⁸"],
      solution: [
        { t: "formula", latex: String.raw`v=10^8.` },
      ],
    },
    {
      id: "phod-4",
      statement: String.raw`Свет в вакууме (\(n=1\)). Найдите скорость.`,
      hints: [
        String.raw`\(3\cdot10^8/1\).`,
        "Ответ 3·10⁸ м/с.",
      ],
      answer: "3·10⁸ м/с",
      check: ["3e8", "3*10^8", "3·10⁸"],
      solution: [
        { t: "formula", latex: String.raw`v=3\cdot10^8.` },
      ],
    },
    {
      id: "phod-5",
      statement: "Какой цвет — красный или фиолетовый — преломляется сильнее?",
      hints: [
        "Фиолетовый имеет меньшую длину волны.",
        "Он преломляется сильнее.",
      ],
      answer: "фиолетовый",
      check: ["фиолетовый"],
      solution: [
        { t: "p", text: "Фиолетовый свет преломляется сильнее." },
      ],
    },
    {
      id: "phod-6",
      statement: String.raw`Длина волны в вакууме \(600\) нм, показатель преломления \(1{,}5\). Найдите длину волны в среде.`,
      hints: [
        String.raw`\(\lambda=\lambda_0/n\).`,
        "Ответ 400 нм.",
      ],
      answer: "400 нм",
      check: ["400", "400нм", "400 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=400.` },
      ],
    },
    {
      id: "phod-7",
      statement: String.raw`Длина волны в вакууме \(600\) нм, в среде \(400\) нм. Найдите показатель преломления.`,
      hints: [
        String.raw`\(n=\lambda_0/\lambda\).`,
        "Ответ 1,5.",
      ],
      answer: "1,5",
      check: ["1.5", "1,5"],
      solution: [
        { t: "formula", latex: String.raw`n=1{,}5.` },
      ],
    },
    {
      id: "phod-8",
      statement: String.raw`Свет в среде с \(n=1{,}5\). Найдите скорость (в \(10^8\) м/с).`,
      hints: [
        String.raw`\(3/1{,}5\).`,
        "Ответ 2.",
      ],
      answer: "2·10⁸ м/с",
      check: ["2", "2e8", "2·10⁸"],
      solution: [
        { t: "formula", latex: String.raw`v=2\cdot10^8.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что все цвета преломляются одинаково.",
    "Путают длину волны в вакууме и в среде.",
    "Считают, что скорость света в среде больше, чем в вакууме.",
    "Путают показатель преломления и скорость.",
    "Неверно называют цвет, который отклоняется сильнее.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Показатель", String.raw`\(n=c/v\)`],
      ["Скорость в среде", String.raw`\(v=c/n\)`],
      ["Относительный показатель", String.raw`\(n_{21}=n_2/n_1\)`],
      ["Закон преломления", String.raw`\(\sin\alpha/\sin\beta=n\)`],
      ["Длина волны в среде", String.raw`\(\lambda=\lambda_0/n\)`],
      ["Показатель через длины", String.raw`\(n=\lambda_0/\lambda\)`],
      ["Скорость света", String.raw`\(c=3\cdot10^8\)`],
      ["Длина волны", String.raw`\(\lambda=c/\nu\)`],
    ],
  },

  cards: [
    {
      id: "phod-card-1",
      front: "Дисперсия?",
      back: "Зависимость показателя преломления от длины волны.",
    },
    {
      id: "phod-card-2",
      front: "Скорость света в среде?",
      back: "v = c/n.",
    },
    {
      id: "phod-card-3",
      front: "Какой цвет преломляется сильнее?",
      back: "Фиолетовый.",
    },
  ],

  related: ["phys-opt-reflection", "phys-opt-interference", "phys-emo-waves"],
};
