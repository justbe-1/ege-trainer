/* ============================================================
   Тема «Радиоактивность и закон распада».
   Раздел: Физика атома и ядра (физика).
   ============================================================ */

export default {
  id: "phys-atom-decay",

  theory: [
    { t: "h", text: "Радиоактивность" },
    {
      t: "definition",
      term: "Радиоактивность",
      text: "Самопроизвольное превращение нестабильных ядер с испусканием частиц.",
    },
    {
      t: "definition",
      term: "Период полураспада",
      text: "Время, за которое распадается половина исходного числа ядер.",
    },
    {
      t: "law",
      title: "Радиоактивность",
      statement: "Различают альфа-, бета- и гамма-излучение.",
      formula: String.raw`N=\frac{N_0}{2^{t/T}}`,
      conditions: "Радиоактивный распад.",
      meaning: "Число ядер уменьшается по экспоненциальному закону.",
    },
    {
      t: "formula",
      latex: String.raw`N=\frac{N_0}{2^{t/T}}`,
      caption: "Закон радиоактивного распада",
      variables: String.raw`\(N_0\) — начальное число ядер, \(T\) — период полураспада.`,
      conditions: "Распад.",
      example: String.raw`\(t=2T\): \(N=N_0/4\).`,
    },
    {
      t: "formula",
      latex: String.raw`N=N_0\cdot2^{-t/T}`,
      caption: "Экспоненциальная запись",
      variables: String.raw`\(t\) — время.`,
      conditions: "Распад.",
      example: String.raw`\(t=2T\): \(N=N_0/4\).`,
    },
    {
      t: "formula",
      latex: String.raw`N=N_0e^{-\lambda t}`,
      caption: "Через постоянную распада",
      variables: String.raw`\(\lambda\) — постоянная распада.`,
      conditions: "Распад.",
      example: String.raw`\(N=N_0e^{-\lambda t}\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=\lambda N`,
      caption: "Активность",
      variables: String.raw`\(A\) — активность.`,
      conditions: "Распад.",
      example: String.raw`\(A=\lambda N\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=\frac{A_0}{2^{t/T}}`,
      caption: "Активность через время",
      variables: String.raw`\(A_0\) — начальная активность.`,
      conditions: "Распад.",
      example: String.raw`\(t=2T\): \(A=A_0/4\).`,
    },
    {
      t: "formula",
      latex: String.raw`m=\frac{m_0}{2^{t/T}}`,
      caption: "Масса вещества",
      variables: String.raw`\(m_0\) — начальная масса.`,
      conditions: "Распад.",
      example: String.raw`\(m=m_0/2^{t/T}\).`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{\ln2}{\lambda}`,
      caption: "Период полураспада",
      variables: String.raw`\(\lambda\) — постоянная распада.`,
      conditions: "Распад.",
      example: String.raw`\(T=\ln2/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{\ln2}{T}`,
      caption: "Постоянная распада",
      variables: String.raw`\(T\) — период полураспада.`,
      conditions: "Распад.",
      example: String.raw`\(\lambda=\ln2/T\).`,
    },
    {
      t: "formula",
      latex: String.raw`n=\frac tT`,
      caption: "Число периодов",
      variables: String.raw`\(t\) — время, \(T\) — период.`,
      conditions: "Распад.",
      example: String.raw`\(t=4\), \(T=2\): \(n=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac NN_0=2^{-t/T}`,
      caption: "Доля ядер",
      variables: String.raw`\(N/N_0\) — доля.`,
      conditions: "Распад.",
      example: String.raw`\(t=2T\): доля \(1/4\).`,
    },
    {
      t: "formula",
      latex: String.raw`t=nT`,
      caption: "Время",
      variables: String.raw`\(n\) — число периодов.`,
      conditions: "Распад.",
      example: String.raw`\(t=nT\).`,
    },
    {
      t: "law",
      title: "Закон радиоактивного распада",
      statement: "Число нераспавшихся ядер убывает со временем по экспоненциальному закону.",
      formula: String.raw`N=N_0e^{-\lambda t}`,
      conditions: "Распад.",
      meaning: "Через период полураспада остаётся половина ядер.",
    },
    {
      t: "derivation",
      title: "Закон радиоактивного распада",
      open: true,
      blocks: [
        { t: "p", text: "За один период полураспада остаётся половина ядер." },
        { t: "formula", latex: String.raw`N=\frac{N_0}{2^{t/T}}.` },
        { t: "p", text: "Это и есть закон радиоактивного распада." },
      ],
    },
    {
      t: "theorem",
      title: "Закон радиоактивного распада",
      statement: String.raw`\(N=N_0/2^{t/T}\).`,
      conditions: "Распад.",
      proof: [
        { t: "p", text: "За время T распадается половина ядер." },
        { t: "p", text: "За n периодов остаётся N0/2^n." },
      ],
    },
    {
      t: "svg",
      title: "Радиоактивный распад",
      caption: "Число ядер уменьшается со временем.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Радиоактивный распад">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="220" x2="480" y2="220"/>
    <line x1="80" y1="220" x2="80" y2="60"/>
    <path d="M 100 80 Q 240 200 460 210"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="485" y="225">t</text>
    <text x="50" y="60">N</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Радиоактивный распад — случайный процесс. Закон распада позволяет определить число ядер, массу или активность вещества через время.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "За каждый период полураспада остаётся половина.",
    blocks: [
      {
        t: "p",
        text: "За 2 периода останется 1/4 исходных ядер.",
      },
      {
        t: "p",
        text: "Через 3 периода — 1/8.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Период полураспада \(2\) ч. Во сколько раз уменьшится число ядер за \(4\) ч?`,
      steps: [
        {
          text: String.raw`\(n=t/T=4/2=2\).`,
          why: "Число периодов.",
        },
        {
          text: String.raw`\(2^2=4\).`,
          why: "Уменьшение в 4 раза.",
        },
      ],
      answer: "В 4 раза",
    },
    {
      title: "Средний пример",
      statement: String.raw`Было \(100\) ядер. Сколько останется через \(2\) периода полураспада?`,
      steps: [
        {
          text: String.raw`\(N=N_0/2^2\).`,
          why: "Закон распада.",
        },
        {
          text: String.raw`\(N=100/4=25\).`,
          why: "Вычисление.",
        },
      ],
      answer: "25",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Было \(80\) ядер. Сколько останется через \(1\) период полураспада?`,
      steps: [
        {
          text: String.raw`\(N=80/2\).`,
          why: "Закон распада.",
        },
        {
          text: String.raw`\(N=40\).`,
          why: "Вычисление.",
        },
      ],
      answer: "40",
    },
  ],

  problems: [
    {
      id: "phad-1",
      statement: String.raw`Период полураспада \(2\) ч. Во сколько раз уменьшится число ядер за \(4\) ч?`,
      hints: [
        String.raw`\(n=t/T=2\).`,
        "Ответ 4.",
      ],
      answer: "В 4 раза",
      check: ["4", "в 4 раза", "4 раза"],
      solution: [
        { t: "formula", latex: String.raw`N/N_0=1/4.` },
      ],
    },
    {
      id: "phad-2",
      statement: String.raw`Период полураспада \(1\) ч. Во сколько раз уменьшится число ядер за \(3\) ч?`,
      hints: [
        String.raw`\(n=3\).`,
        "Ответ 8.",
      ],
      answer: "В 8 раз",
      check: ["8", "в 8 раз", "8 раз"],
      solution: [
        { t: "formula", latex: String.raw`N/N_0=1/8.` },
      ],
    },
    {
      id: "phad-3",
      statement: String.raw`Было \(100\) ядер. Сколько останется через \(2\) периода полураспада?`,
      hints: [
        String.raw`\(N=100/2^2\).`,
        "Ответ 25.",
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`N=25.` },
      ],
    },
    {
      id: "phad-4",
      statement: String.raw`Было \(80\) ядер. Сколько останется через \(1\) период полураспада?`,
      hints: [
        String.raw`\(80/2\).`,
        "Ответ 40.",
      ],
      answer: "40",
      check: ["40"],
      solution: [
        { t: "formula", latex: String.raw`N=40.` },
      ],
    },
    {
      id: "phad-5",
      statement: String.raw`Было \(64\) ядра. Сколько останется через \(3\) периода полураспада?`,
      hints: [
        String.raw`\(64/2^3\).`,
        "Ответ 8.",
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`N=8.` },
      ],
    },
    {
      id: "phad-6",
      statement: String.raw`Период полураспада \(2\) ч, время \(6\) ч. Какая доля ядер останется?`,
      hints: [
        String.raw`\(n=3\).`,
        "Ответ 1/8.",
      ],
      answer: "1/8",
      check: ["1/8", "0.125", "0,125"],
      solution: [
        { t: "formula", latex: String.raw`N/N_0=1/8.` },
      ],
    },
    {
      id: "phad-7",
      statement: String.raw`Было \(100\) ядер. Сколько останется через \(3\) периода полураспада?`,
      hints: [
        String.raw`\(100/8\).`,
        "Ответ 12,5.",
      ],
      answer: "12,5",
      check: ["12.5", "12,5"],
      solution: [
        { t: "formula", latex: String.raw`N=12{,}5.` },
      ],
    },
    {
      id: "phad-8",
      statement: String.raw`Было \(200\) ядер. Сколько останется через \(2\) периода полураспада?`,
      hints: [
        String.raw`\(200/4\).`,
        "Ответ 50.",
      ],
      answer: "50",
      check: ["50"],
      solution: [
        { t: "formula", latex: String.raw`N=50.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что через период распадаются все ядра.",
    "Неверно определяют число периодов.",
    "Путают период полураспада и время.",
    "Считают, что распад зависит от температуры.",
    "Ошибаются в степенях двойки.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон распада", String.raw`\(N=N_0/2^{t/T}\)`],
      ["Экспонента", String.raw`\(N=N_0\cdot2^{-t/T}\)`],
      ["Постоянная распада", String.raw`\(N=N_0e^{-\lambda t}\)`],
      ["Активность", String.raw`\(A=\lambda N\)`],
      ["Активность через время", String.raw`\(A=A_0/2^{t/T}\)`],
      ["Масса", String.raw`\(m=m_0/2^{t/T}\)`],
      ["Период", String.raw`\(T=\ln2/\lambda\)`],
      ["Число периодов", String.raw`\(n=t/T\)`],
    ],
  },

  cards: [
    {
      id: "phad-card-1",
      front: "Закон радиоактивного распада?",
      back: "N = N₀/2^(t/T).",
    },
    {
      id: "phad-card-2",
      front: "Период полураспада?",
      back: "Время, за которое распадается половина ядер.",
    },
    {
      id: "phad-card-3",
      front: "Число периодов?",
      back: "n = t/T.",
    },
  ],

  related: ["phys-atom-reactions", "phys-atom-mass-defect", "phys-quant-de-broglie"],
};
