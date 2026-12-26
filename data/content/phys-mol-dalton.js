/* ============================================================
   Тема «Закон Дальтона».
   Раздел: Газовые законы (физика).
   ============================================================ */

export default {
  id: "phys-mol-dalton",

  theory: [
    { t: "h", text: "Парциальное давление" },
    {
      t: "definition",
      term: "Парциальное давление",
      text: "Давление, которое создавал бы газ, входящий в смесь, если бы занимал весь объём при той же температуре.",
    },
    {
      t: "law",
      title: "Закон Дальтона",
      statement: "Давление смеси невзаимодействующих идеальных газов равно сумме их парциальных давлений.",
      formula: String.raw`p=p_1+p_2+\cdots+p_n`,
      conditions: "Смесь идеальных газов.",
      meaning: "Каждый газ даёт свой вклад в общее давление.",
    },
    {
      t: "formula",
      latex: String.raw`p=p_1+p_2+\cdots+p_n`,
      caption: "Закон Дальтона",
      variables: String.raw`\(p_i\) — парциальные давления.`,
      conditions: "Смесь газов.",
      example: String.raw`\(p_1=10^4\), \(p_2=2\cdot10^4\): \(p=3\cdot10^4\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p_i=\frac{\nu_iRT}{V}`,
      caption: "Парциальное давление",
      variables: String.raw`\(\nu_i\) — количество вещества газа.`,
      conditions: "Идеальный газ.",
      example: String.raw`\(\nu_1=1\), \(V=0{,}1\), \(T=300\): \(p_1\approx24930\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\frac{\nu RT}{V}`,
      caption: "Давление смеси",
      variables: String.raw`\(\nu\) — суммарное количество вещества.`,
      conditions: "Смесь газов.",
      example: String.raw`\(\nu=3\), \(V=0{,}1\), \(T=300\): \(p\approx74790\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p_i=x_ip`,
      caption: "Через долю",
      variables: String.raw`\(x_i\) — молярная доля газа.`,
      conditions: "Смесь газов.",
      example: String.raw`\(x_1=0{,}2\), \(p=10^5\): \(p_1=20000\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`x_i=\frac{\nu_i}{\nu}`,
      caption: "Молярная доля",
      variables: String.raw`\(\nu_i\) — количество газа, \(\nu\) — общее количество.`,
      conditions: "Смесь газов.",
      example: String.raw`\(\nu_1=2\), \(\nu=5\): \(x_1=0{,}4\).`,
    },
    {
      t: "formula",
      latex: String.raw`p=\sum p_i`,
      caption: "Сумма парциальных давлений",
      variables: String.raw`\(p_i\) — парциальные давления.`,
      conditions: "Закон Дальтона.",
      example: String.raw`Давление смеси.`,
    },
    {
      t: "formula",
      latex: String.raw`pV=\nu RT`,
      caption: "Уравнение состояния смеси",
      variables: String.raw`\(\nu\) — суммарное количество вещества.`,
      conditions: "Смесь идеальных газов.",
      example: String.raw`\(pV=3\cdot8{,}31\cdot300\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\sum\nu_i`,
      caption: "Суммарное количество вещества",
      variables: String.raw`\(\nu_i\) — количества газов.`,
      conditions: "Смесь газов.",
      example: String.raw`\(\nu=1+2=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`p_i=\frac{m_i}{M_i}\frac{RT}{V}`,
      caption: "Через массу",
      variables: String.raw`\(m_i\) — масса газа, \(M_i\) — молярная масса.`,
      conditions: "Идеальный газ.",
      example: String.raw`Парциальное давление через массу.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{p_i}{p}=\frac{\nu_i}{\nu}`,
      caption: "Отношение давлений",
      variables: String.raw`\(p_i/p\) — доля давления.`,
      conditions: "Смесь газов.",
      example: String.raw`Доля давления равна молярной доле.`,
    },
    {
      t: "law",
      title: "Парциальное давление",
      statement: "Парциальное давление газа в смеси равно его давлению, если бы он один занимал тот же объём.",
      formula: String.raw`p_i=\frac{\nu_iRT}{V}`,
      conditions: "Идеальный газ.",
      meaning: "Парциальное давление пропорционально количеству вещества.",
    },
    {
      t: "derivation",
      title: "Закон Дальтона",
      open: true,
      blocks: [
        { t: "p", text: "Для каждого газа в смеси: p_i V = ν_i RT." },
        { t: "formula", latex: String.raw`p_i=\frac{\nu_iRT}{V}.` },
        { t: "p", text: "Суммируем по всем газам:" },
        { t: "formula", latex: String.raw`p=\sum p_i=\frac{\sum\nu_i RT}{V}=\frac{\nu RT}{V}.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон Дальтона",
      statement: String.raw`Давление смеси равно сумме парциальных давлений: \(p=\sum p_i\).`,
      conditions: "Смесь идеальных газов.",
      proof: [
        { t: "p", text: "Каждый газ в смеси подчиняется уравнению p_i V = ν_i RT." },
        { t: "p", text: "Суммарное давление равно сумме парциальных." },
      ],
    },
    {
      t: "svg",
      title: "Смесь газов",
      caption: "Каждый газ создаёт парциальное давление; общее давление равно их сумме.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Смесь газов">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="60" width="320" height="160"/>
    <circle cx="190" cy="110" r="8"/>
    <circle cx="250" cy="160" r="8"/>
    <circle cx="320" cy="100" r="8"/>
    <circle cx="380" cy="170" r="8"/>
    <circle cx="220" cy="190" r="8"/>
    <circle cx="350" cy="140" r="8"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="210" y="250">p = p₁ + p₂ + …</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Закон Дальтона позволяет находить давление смеси как сумму парциальных давлений. Парциальное давление пропорционально количеству вещества газа и его доле в смеси.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Каждый газ в смеси давит на стенки сам по себе, а общее давление — сумма этих давлений.",
    blocks: [
      {
        t: "p",
        text: "Давления 10 кПа и 20 кПа дают в сумме 30 кПа.",
      },
      {
        t: "p",
        text: "Доля газа в смеси определяет его парциальное давление.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Парциальные давления газов \(10^4\) Па и \(2\cdot10^4\) Па. Найдите давление смеси.`,
      steps: [
        {
          text: String.raw`\(p=p_1+p_2\).`,
          why: "Закон Дальтона.",
        },
        {
          text: String.raw`\(p=3\cdot10^4\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "3·10⁴ Па",
    },
    {
      title: "Средний пример",
      statement: String.raw`Количество вещества газов \(1\) моль и \(2\) моль, объём \(0{,}1\) м³, температура \(300\) К. Найдите давление смеси.`,
      steps: [
        {
          text: String.raw`\(p=\nu RT/V\), \(\nu=3\).`,
          why: "Уравнение состояния смеси.",
        },
        {
          text: String.raw`\(p=3\cdot8{,}31\cdot300/0{,}1\approx74790\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈74790 Па",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Молярная доля газа \(0{,}2\), общее давление \(10^5\) Па. Найдите парциальное давление.`,
      steps: [
        {
          text: String.raw`\(p_i=x_ip\).`,
          why: "Формула парциального давления.",
        },
        {
          text: String.raw`\(p_i=0{,}2\cdot10^5=20000\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "20000 Па",
    },
  ],

  problems: [
    {
      id: "phmdal-1",
      statement: String.raw`Парциальные давления газов \(10^4\) Па и \(2\cdot10^4\) Па. Найдите давление смеси.`,
      hints: [
        String.raw`\(p=p_1+p_2\).`,
        "Ответ 3·10⁴ Па.",
      ],
      answer: "3·10⁴ Па",
      check: ["30000", "3e4", "3*10^4", "3·10⁴"],
      solution: [
        { t: "formula", latex: String.raw`p=3\cdot10^4.` },
      ],
    },
    {
      id: "phmdal-2",
      statement: String.raw`Парциальные давления газов \(2{,}5\cdot10^4\) Па и \(1{,}5\cdot10^4\) Па. Найдите давление смеси.`,
      hints: [
        String.raw`\(p=p_1+p_2\).`,
        "Ответ 4·10⁴ Па.",
      ],
      answer: "4·10⁴ Па",
      check: ["40000", "4e4", "4*10^4", "4·10⁴"],
      solution: [
        { t: "formula", latex: String.raw`p=4\cdot10^4.` },
      ],
    },
    {
      id: "phmdal-3",
      statement: String.raw`Количество вещества газов \(1\) моль и \(1\) моль, объём \(0{,}1\) м³, температура \(300\) К. Найдите давление смеси.`,
      hints: [
        String.raw`\(p=\nu RT/V\), \(\nu=2\).`,
        "Ответ ≈49860 Па.",
      ],
      answer: "≈49860 Па",
      check: ["49860", "49860Па", "49860 Па"],
      solution: [
        { t: "formula", latex: String.raw`p\approx49860.` },
      ],
    },
    {
      id: "phmdal-4",
      statement: String.raw`Молярная доля газа \(0{,}2\), общее давление \(10^5\) Па. Найдите парциальное давление.`,
      hints: [
        String.raw`\(p_i=x_ip\).`,
        "Ответ 20000 Па.",
      ],
      answer: "20000 Па",
      check: ["20000", "20000Па", "20000 Па"],
      solution: [
        { t: "formula", latex: String.raw`p_i=20000.` },
      ],
    },
    {
      id: "phmdal-5",
      statement: String.raw`Количество вещества газов \(2\) моль и \(3\) моль, общее давление \(10^5\) Па. Найдите парциальное давление первого газа.`,
      hints: [
        String.raw`\(x_1=2/5=0{,}4\).`,
        String.raw`\(p_1=0{,}4\cdot10^5\).`,
      ],
      answer: "40000 Па",
      check: ["40000", "40000Па", "40000 Па"],
      solution: [
        { t: "formula", latex: String.raw`p_1=40000.` },
      ],
    },
    {
      id: "phmdal-6",
      statement: String.raw`Парциальные давления газов \(10^5\) Па, \(5\cdot10^4\) Па и \(2\cdot10^4\) Па. Найдите давление смеси.`,
      hints: [
        String.raw`\(p=p_1+p_2+p_3\).`,
        String.raw`\(100000+50000+20000\).`,
      ],
      answer: "1,7·10⁵ Па",
      check: ["170000", "1.7e5", "1,7*10^5", "1,7·10⁵"],
      solution: [
        { t: "formula", latex: String.raw`p=1{,}7\cdot10^5.` },
      ],
    },
    {
      id: "phmdal-7",
      statement: String.raw`Суммарное количество вещества \(3\) моль, объём \(0{,}1\) м³, температура \(300\) К. Найдите давление смеси.`,
      hints: [
        String.raw`\(p=\nu RT/V\).`,
        "Ответ ≈74790 Па.",
      ],
      answer: "≈74790 Па",
      check: ["74790", "74790Па", "74790 Па"],
      solution: [
        { t: "formula", latex: String.raw`p\approx74790.` },
      ],
    },
    {
      id: "phmdal-8",
      statement: String.raw`Общее давление \(10^5\) Па, молярная доля кислорода \(0{,}21\). Найдите парциальное давление кислорода.`,
      hints: [
        String.raw`\(p_i=x_ip\).`,
        "Ответ 21000 Па.",
      ],
      answer: "21000 Па",
      check: ["21000", "21000Па", "21000 Па"],
      solution: [
        { t: "formula", latex: String.raw`p_i=21000.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают не давления, а массы газов.",
    "Путают парциальное давление и общее.",
    "Неверно определяют молярную долю.",
    "Считают, что давление смеси равно среднему давлению.",
    "Забывают, что закон Дальтона верен для невзаимодействующих газов.",
    "Ошибаются в переводе единиц давления.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Дальтона", String.raw`\(p=\sum p_i\)`],
      ["Парциальное давление", String.raw`\(p_i=\nu_iRT/V\)`],
      ["Давление смеси", String.raw`\(p=\nu RT/V\)`],
      ["Через долю", String.raw`\(p_i=x_ip\)`],
      ["Молярная доля", String.raw`\(x_i=\nu_i/\nu\)`],
      ["Суммарное количество", String.raw`\(\nu=\sum\nu_i\)`],
      ["Отношение", String.raw`\(p_i/p=\nu_i/\nu\)`],
      ["Через массу", String.raw`\(p_i=m_iRT/(M_iV)\)`],
    ],
  },

  cards: [
    {
      id: "phmdal-card-1",
      front: "Закон Дальтона?",
      back: "p = p₁ + p₂ + …",
    },
    {
      id: "phmdal-card-2",
      front: "Парциальное давление?",
      back: "Давление газа в смеси, если бы он занимал весь объём.",
    },
    {
      id: "phmdal-card-3",
      front: "Парциальное давление через долю?",
      back: "p_i = x_i p.",
    },
  ],

  related: ["phys-mol-ideal-gas", "phys-mol-gas-mixtures", "phys-mol-isoprocesses"],
};
