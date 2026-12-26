/* ============================================================
   Тема «Задачи на работу».
   Раздел: Текстовые задачи (математика).
   ============================================================ */

export default {
  id: "math-word-work",

  theory: [
    { t: "h", text: "Работа и производительность" },
    {
      t: "definition",
      term: "Производительность",
      text: String.raw`Работа, выполняемая за единицу времени: \(P=A/t\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=Pt`,
      caption: "Формула работы",
      variables: String.raw`\(A\) — объём работы, \(P\) — производительность, \(t\) — время.`,
      conditions: "Равномерная работа.",
      example: String.raw`\(P=3\) детали/ч, \(t=4\) ч: \(A=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`P=\frac{A}{t}`,
      caption: "Производительность",
      variables: String.raw`\(A\) — работа, \(t\) — время.`,
      conditions: String.raw`\(t>0\).`,
      example: String.raw`\(1200/2=600\) л/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac{A}{P}`,
      caption: "Время работы",
      variables: String.raw`\(A\) — работа, \(P\) — производительность.`,
      conditions: String.raw`\(P>0\).`,
      example: String.raw`\(12/3=4\) ч.`,
    },
    { t: "h", text: "Совместная работа" },
    {
      t: "formula",
      latex: String.raw`P_{\mathrm{joint}}=P_1+P_2+\ldots+P_n`,
      caption: "Совместная производительность",
      variables: String.raw`\(P_i\) — производительности.`,
      conditions: "Работают одновременно.",
      example: String.raw`\(\frac14+\frac16=\frac5{12}\).`,
    },
    {
      t: "formula",
      latex: String.raw`t_{\mathrm{joint}}=\frac{A}{P_1+P_2}`,
      caption: "Время совместной работы",
      variables: String.raw`\(A\) — общий объём работы.`,
      conditions: "Двое работают вместе.",
      example: String.raw`\(A=1\), \(P_1=\frac14\), \(P_2=\frac16\): \(t=\frac{12}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`P_i=\frac1{t_i}`,
      caption: "Производительность через время",
      variables: String.raw`\(t_i\) — время выполнения всей работы.`,
      conditions: "Вся работа принята за 1.",
      example: String.raw`За 4 часа: \(P=\frac14\).`,
    },
    {
      t: "formula",
      latex: String.raw`t_{\mathrm{joint}}=\frac1{\frac1{t_1}+\frac1{t_2}}`,
      caption: "Совместное время",
      variables: String.raw`\(t_1,t_2\) — времена по отдельности.`,
      conditions: "Вся работа равна 1.",
      example: String.raw`\(t_1=4\), \(t_2=6\): \(t=\frac{12}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`P_{\mathrm{joint}}=\frac1{t_{\mathrm{joint}}}`,
      caption: "Совместная производительность",
      variables: String.raw`\(t_{\mathrm{joint}}\) — общее время.`,
      conditions: "Вся работа равна 1.",
      example: String.raw`\(t_{\mathrm{joint}}=2{,}4\): \(P=\frac5{12}\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=P_{\mathrm{joint}}t`,
      caption: "Работа за время",
      variables: String.raw`\(P_{\mathrm{joint}}\) — совместная производительность.`,
      conditions: "Совместная работа.",
      example: String.raw`\(P_{\mathrm{joint}}=\frac5{12}\), \(t=2\): \(A=\frac56\).`,
    },
    {
      t: "formula",
      latex: String.raw`t_{\mathrm{joint}}=\frac1{\frac1{t_1}+\ldots+\frac1{t_n}}`,
      caption: "Несколько исполнителей",
      variables: String.raw`\(t_i\) — времена по отдельности.`,
      conditions: "Все работают одновременно.",
      example: String.raw`Три трубы с временами 2, 3, 6.`,
    },
    {
      t: "theorem",
      title: "Формула работы",
      statement: String.raw`\(A=Pt\).`,
      conditions: "Равномерная работа.",
      proof: [
        { t: "p", text: "Производительность — работа за единицу времени." },
        { t: "p", text: "Умножение на время даёт всю работу." },
      ],
    },
    {
      t: "theorem",
      title: "Совместная работа",
      statement: "При одновременной работе производительности складываются.",
      conditions: "Исполнители работают вместе.",
      proof: [
        { t: "p", text: "За единицу времени каждый выполняет свою часть работы." },
        { t: "p", text: "Вместе они выполняют сумму частей." },
      ],
    },
    {
      t: "theorem",
      title: "Работа через время",
      statement: String.raw`Если вся работа равна 1, то производительность равна \(1/t\).`,
      conditions: "Исполнитель выполняет всю работу за t.",
      proof: [
        { t: "p", text: "По определению производительности: P = A/t = 1/t." },
      ],
    },
    {
      t: "svg",
      title: "Две трубы наполняют бассейн",
      caption: "Производительности труб складываются: 1/4 + 1/6 = 5/12 бассейна за час.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Две трубы наполняют бассейн">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="170" y="130" width="220" height="140" rx="10"/>
    <line x1="220" y1="40" x2="220" y2="130"/>
    <line x1="340" y1="40" x2="340" y2="130"/>
    <line x1="170" y1="130" x2="220" y2="130"/>
    <line x1="290" y1="130" x2="340" y2="130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="160" y="35">1/4</text>
    <text x="350" y="35">1/6</text>
    <text x="235" y="200">бассейн</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "В задачах на работу важно правильно определить, что принято за всю работу, и перевести времена в производительности. При совместной работе производительности складываются.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Работа — как движение: объём = производительность × время. Вместе производительности складываются.",
    blocks: [
      {
        t: "p",
        text: "Труба наполняет бассейн за 4 часа — значит, за час она наполняет 1/4 бассейна.",
      },
      {
        t: "p",
        text: "Две трубы с производительностями 1/4 и 1/6 за час дают 5/12 бассейна.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Рабочий выполняет заказ за 6 часов. Какую часть заказа он выполнит за 2 часа?",
      steps: [
        {
          text: String.raw`Производительность \(\frac16\) заказа в час.`,
          why: "Вся работа равна 1.",
        },
        {
          text: String.raw`За 2 часа: \(2\cdot\frac16=\frac13\).`,
          why: "Умножение на время.",
        },
      ],
      answer: String.raw`\(\frac13\)`,
    },
    {
      title: "Средний пример",
      statement: "Первая труба наполняет бассейн за 4 часа, вторая — за 6 часов. Какую часть бассейна наполнят обе трубы за 1 час?",
      steps: [
        {
          text: String.raw`\(\frac14+\frac16\).`,
          why: "Совместная производительность.",
        },
        {
          text: String.raw`\(\frac{3}{12}+\frac{2}{12}=\frac5{12}\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac5{12}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Первый рабочий выполняет работу за 10 часов, второй — за 15 часов. За сколько часов они выполнят работу вместе?",
      steps: [
        {
          text: String.raw`\(P=\frac1{10}+\frac1{15}=\frac16\).`,
          why: "Сумма производительностей.",
        },
        {
          text: String.raw`\(t=\frac1{P}=6\) часов.`,
          why: "Время совместной работы.",
        },
      ],
      answer: "6 часов",
    },
  ],

  problems: [
    {
      id: "work-1",
      statement: "Рабочий выполняет заказ за 6 часов. Какую часть заказа он выполнит за 2 часа?",
      hints: [
        String.raw`За час \(\frac16\).`,
        String.raw`\(\frac13\).`,
      ],
      answer: String.raw`\(\frac13\)`,
      check: ["1/3", "0.333", "0,333"],
      solution: [
        { t: "formula", latex: String.raw`A=\frac13.` },
      ],
    },
    {
      id: "work-2",
      statement: "Первая труба наполняет бассейн за 4 часа, вторая — за 6 часов. Какую часть бассейна наполнят обе трубы за 1 час?",
      hints: [
        String.raw`\(\frac14+\frac16\).`,
        String.raw`\(\frac5{12}\).`,
      ],
      answer: String.raw`\(\frac5{12}\)`,
      check: ["5/12"],
      solution: [
        { t: "formula", latex: String.raw`A=\frac5{12}.` },
      ],
    },
    {
      id: "work-3",
      statement: String.raw`Бригада выполнила \(\frac14\) работы за 3 дня. За сколько дней она выполнит всю работу?`,
      hints: [
        "Четверть работы за 3 дня.",
        "Вся работа в 4 раза дольше.",
      ],
      answer: "12 дней",
      check: ["12", "12дней", "12 дней"],
      solution: [
        { t: "formula", latex: String.raw`t=12.` },
      ],
    },
    {
      id: "work-4",
      statement: "Насос выкачивает 1200 литров за 2 часа. Найдите его производительность.",
      hints: [
        String.raw`\(P=A/t\).`,
        "Ответ 600 л/ч.",
      ],
      answer: "600 л/ч",
      check: ["600", "600л/ч", "600 л/ч"],
      solution: [
        { t: "formula", latex: String.raw`P=600.` },
      ],
    },
    {
      id: "work-5",
      statement: "Два экскаватора, работая вместе, вырыли котлован за 6 часов. Первый вырыл бы его за 10 часов. За сколько часов вырыл бы второй?",
      hints: [
        String.raw`\(\frac16-\frac1{10}=\frac1{15}\).`,
        "Ответ 15 часов.",
      ],
      answer: "15 часов",
      check: ["15", "15ч", "15часов", "15 часов"],
      solution: [
        { t: "formula", latex: String.raw`t=15.` },
      ],
    },
    {
      id: "work-6",
      statement: "Две трубы наполняют бассейн за 10 и 15 часов соответственно. За сколько часов они наполнят бассейн вместе?",
      hints: [
        String.raw`\(\frac1{10}+\frac1{15}=\frac16\).`,
        "Ответ 6 часов.",
      ],
      answer: "6 часов",
      check: ["6", "6ч", "6часов", "6 часов"],
      solution: [
        { t: "formula", latex: String.raw`t=6.` },
      ],
    },
    {
      id: "work-7",
      statement: "Один рабочий выполняет работу за 5 часов, другой — за 20 часов. За сколько часов они выполнят работу вместе?",
      hints: [
        String.raw`\(\frac15+\frac1{20}=\frac14\).`,
        "Ответ 4 часа.",
      ],
      answer: "4 часа",
      check: ["4", "4ч", "4часа", "4 часа"],
      solution: [
        { t: "formula", latex: String.raw`t=4.` },
      ],
    },
    {
      id: "work-8",
      statement: "Первый рабочий выполняет работу за 12 часов, второй — за 6 часов. За сколько часов они выполнят работу вместе?",
      hints: [
        String.raw`\(\frac1{12}+\frac16=\frac14\).`,
        "Ответ 4 часа.",
      ],
      answer: "4 часа",
      check: ["4", "4ч", "4часа", "4 часа"],
      solution: [
        { t: "formula", latex: String.raw`t=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают времена вместо производительностей.",
    "Забывают, что вся работа принимается за 1.",
    "Неверно переводят время в производительность.",
    "Считают совместную производительность произведением производительностей.",
    "Путают объём работы и производительность.",
    "Не учитывают, что в задаче могут работать не все исполнители одновременно.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Работа", String.raw`\(A=Pt\)`],
      ["Производительность", String.raw`\(P=A/t\)`],
      ["Время", String.raw`\(t=A/P\)`],
      ["Совместная производительность", String.raw`\(P_1+P_2\)`],
      ["Время вместе", String.raw`\(\frac{A}{P_1+P_2}\)`],
      ["Через время", String.raw`\(P_i=1/t_i\)`],
      ["Две трубы", String.raw`\(\frac1{\frac1{t_1}+\frac1{t_2}}\)`],
      ["Несколько исполнителей", String.raw`\(\frac1{\sum 1/t_i}\)`],
    ],
  },

  cards: [
    {
      id: "work-card-1",
      front: "Формула работы?",
      back: "A = P · t.",
    },
    {
      id: "work-card-2",
      front: "Производительность?",
      back: "P = A / t.",
    },
    {
      id: "work-card-3",
      front: "Совместная работа?",
      back: "Производительности складываются.",
    },
  ],

  related: ["math-word-motion", "math-word-mixtures", "math-eq-rational"],
};
