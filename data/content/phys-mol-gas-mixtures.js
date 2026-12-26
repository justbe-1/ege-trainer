/* ============================================================
   Тема «Смеси газов».
   Раздел: Газовые законы (физика).
   ============================================================ */

export default {
  id: "phys-mol-gas-mixtures",

  theory: [
    { t: "h", text: "Смеси газов" },
    {
      t: "definition",
      term: "Смесь газов",
      text: "Система из нескольких невзаимодействующих идеальных газов, занимающих общий объём.",
    },
    {
      t: "law",
      title: "Уравнение состояния смеси",
      statement: "Для смеси идеальных газов выполняется уравнение состояния с суммарным количеством вещества.",
      formula: String.raw`pV=\nu RT`,
      conditions: "Смесь идеальных газов.",
      meaning: "Смесь ведёт себя как один газ с суммарным количеством вещества.",
    },
    {
      t: "formula",
      latex: String.raw`pV=\nu RT`,
      caption: "Уравнение состояния смеси",
      variables: String.raw`\(\nu\) — суммарное количество вещества.`,
      conditions: "Смесь идеальных газов.",
      example: String.raw`\(\nu=3\), \(T=300\): \(pV=7479\) Дж.`,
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
      latex: String.raw`x_i=\frac{\nu_i}{\nu}`,
      caption: "Молярная доля",
      variables: String.raw`\(x_i\) — доля газа.`,
      conditions: "Смесь газов.",
      example: String.raw`\(\nu_1=1\), \(\nu=3\): \(x_1=1/3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum x_i=1`,
      caption: "Сумма долей",
      variables: String.raw`\(x_i\) — молярные доли.`,
      conditions: "Смесь газов.",
      example: String.raw`Все доли в сумме дают 1.`,
    },
    {
      t: "formula",
      latex: String.raw`M_{\mathrm{mix}}=\sum x_iM_i`,
      caption: "Средняя молярная масса",
      variables: String.raw`\(M_i\) — молярные массы газов.`,
      conditions: "Смесь газов.",
      example: String.raw`\(0{,}5\cdot32+0{,}5\cdot28=30\) г/моль.`,
    },
    {
      t: "formula",
      latex: String.raw`M_{\mathrm{mix}}=\frac{m_{\mathrm{mix}}}{\nu_{\mathrm{mix}}}`,
      caption: "Через массу и количество",
      variables: String.raw`\(m_{\mathrm{mix}}\) — масса смеси.`,
      conditions: "Смесь газов.",
      example: String.raw`Средняя молярная масса.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac{pM_{\mathrm{mix}}}{RT}`,
      caption: "Плотность смеси",
      variables: String.raw`\(\rho\) — плотность смеси.`,
      conditions: "Смесь идеальных газов.",
      example: String.raw`\(p=10^5\), \(M=0{,}03\), \(T=300\): \(\rho\approx1{,}2\) кг/м³.`,
    },
    {
      t: "formula",
      latex: String.raw`p_i=x_ip`,
      caption: "Парциальное давление",
      variables: String.raw`\(p_i\) — парциальное давление, \(p\) — общее.`,
      conditions: "Смесь газов.",
      example: String.raw`\(x=0{,}21\), \(p=10^5\): \(p_i=21000\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\sum p_i`,
      caption: "Закон Дальтона",
      variables: String.raw`\(p_i\) — парциальные давления.`,
      conditions: "Смесь газов.",
      example: String.raw`Общее давление равно сумме парциальных.`,
    },
    {
      t: "formula",
      latex: String.raw`m_{\mathrm{mix}}=\sum m_i`,
      caption: "Масса смеси",
      variables: String.raw`\(m_i\) — массы газов.`,
      conditions: "Смесь газов.",
      example: String.raw`Масса смеси равна сумме масс.`,
    },
    {
      t: "law",
      title: "Средняя молярная масса",
      statement: "Средняя молярная масса смеси равна сумме молярных масс газов, умноженных на их молярные доли.",
      formula: String.raw`M_{\mathrm{mix}}=\sum x_iM_i`,
      conditions: "Смесь идеальных газов.",
      meaning: "Смесь можно описывать как один газ с эффективной молярной массой.",
    },
    {
      t: "derivation",
      title: "Средняя молярная масса смеси",
      open: true,
      blocks: [
        { t: "p", text: "Масса смеси равна сумме масс газов: m = Σm_i." },
        { t: "p", text: "Масса газа m_i = ν_i M_i, а ν_i = x_iν." },
        { t: "formula", latex: String.raw`M_{\mathrm{mix}}=\frac{\sum\nu_iM_i}{\nu}=\sum x_iM_i.` },
      ],
    },
    {
      t: "theorem",
      title: "Средняя молярная масса",
      statement: String.raw`\(M_{\mathrm{mix}}=\sum x_iM_i\).`,
      conditions: "Смесь идеальных газов.",
      proof: [
        { t: "p", text: "Суммарная масса смеси равна сумме масс компонентов." },
        { t: "p", text: "Суммарное количество вещества равно сумме количеств." },
        { t: "p", text: "Деление даёт среднюю молярную массу." },
      ],
    },
    {
      t: "svg",
      title: "Смесь двух газов",
      caption: "Смесь можно рассматривать как один газ с суммарным количеством вещества.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Смесь двух газов">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="90" y="80" width="160" height="120"/>
    <rect x="310" y="80" width="160" height="120"/>
    <line x1="250" y1="140" x2="310" y2="140"/>
    <circle cx="140" cy="120" r="7"/>
    <circle cx="180" cy="160" r="7"/>
    <circle cx="370" cy="120" r="7"/>
    <circle cx="420" cy="160" r="7"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="255" y="235">смесь</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Смесь газов описывают суммарным количеством вещества, средней молярной массой и парциальными давлениями. Средняя молярная масса равна средневзвешенной по молярным долям.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Смесь можно считать одним газом. Её средняя молярная масса — среднее молярных масс с учётом долей.",
    blocks: [
      {
        t: "p",
        text: "Половина кислорода и половина азота дают среднюю молярную массу 30 г/моль.",
      },
      {
        t: "p",
        text: "Парциальное давление равно доле газа, умноженной на общее давление.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Количество вещества газов \(1\) моль и \(2\) моль. Найдите молярную долю первого газа.`,
      steps: [
        {
          text: String.raw`\(\nu=1+2=3\).`,
          why: "Суммарное количество.",
        },
        {
          text: String.raw`\(x_1=1/3\approx0{,}333\).`,
          why: "Доля газа.",
        },
      ],
      answer: "≈0,333",
    },
    {
      title: "Средний пример",
      statement: String.raw`Молярные доли газов \(0{,}5\) и \(0{,}5\), молярные массы \(32\) и \(28\) г/моль. Найдите среднюю молярную массу.`,
      steps: [
        {
          text: String.raw`\(M_{\mathrm{mix}}=x_1M_1+x_2M_2\).`,
          why: "Формула средней молярной массы.",
        },
        {
          text: String.raw`\(0{,}5\cdot32+0{,}5\cdot28=30\) г/моль.`,
          why: "Вычисление.",
        },
      ],
      answer: "30 г/моль",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Давление \(10^5\) Па, средняя молярная масса \(0{,}03\) кг/моль, температура \(300\) К. Найдите плотность смеси.`,
      steps: [
        {
          text: String.raw`\(\rho=pM/(RT)\).`,
          why: "Плотность газа.",
        },
        {
          text: String.raw`\(\rho\approx1{,}2\) кг/м³.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1,2 кг/м³",
    },
  ],

  problems: [
    {
      id: "phmix-1",
      statement: String.raw`Количество вещества газов \(1\) моль и \(2\) моль. Найдите молярную долю первого газа.`,
      hints: [
        String.raw`\(\nu=3\).`,
        String.raw`\(x_1=1/3\).`,
      ],
      answer: "≈0,333",
      check: ["0.333", "0,333", "1/3"],
      solution: [
        { t: "formula", latex: String.raw`x_1\approx0{,}333.` },
      ],
    },
    {
      id: "phmix-2",
      statement: String.raw`Молярные доли газов \(0{,}5\) и \(0{,}5\), молярные массы \(32\) и \(28\) г/моль. Найдите среднюю молярную массу.`,
      hints: [
        String.raw`\(M_{\mathrm{mix}}=x_1M_1+x_2M_2\).`,
        "Ответ 30 г/моль.",
      ],
      answer: "30 г/моль",
      check: ["30", "30г/моль", "30 г/моль"],
      solution: [
        { t: "formula", latex: String.raw`M_{\mathrm{mix}}=30.` },
      ],
    },
    {
      id: "phmix-3",
      statement: String.raw`Давление \(10^5\) Па, средняя молярная масса \(0{,}03\) кг/моль, температура \(300\) К. Найдите плотность смеси.`,
      hints: [
        String.raw`\(\rho=pM/(RT)\).`,
        "Ответ ≈1,2 кг/м³.",
      ],
      answer: "≈1,2 кг/м³",
      check: ["1.2", "1,2", "1.2кг/м³", "1,2 кг/м³"],
      solution: [
        { t: "formula", latex: String.raw`\rho\approx1{,}2.` },
      ],
    },
    {
      id: "phmix-4",
      statement: String.raw`Количество вещества газов \(2\) моль и \(3\) моль. Найдите молярную долю первого газа.`,
      hints: [
        String.raw`\(\nu=5\).`,
        String.raw`\(x_1=2/5=0{,}4\).`,
      ],
      answer: "0,4",
      check: ["0.4", "0,4", "2/5"],
      solution: [
        { t: "formula", latex: String.raw`x_1=0{,}4.` },
      ],
    },
    {
      id: "phmix-5",
      statement: String.raw`Молярная доля газа \(0{,}2\), его молярная масса \(44\) г/моль; доля второго газа \(0{,}8\), его молярная масса \(28\) г/моль. Найдите среднюю молярную массу.`,
      hints: [
        String.raw`\(0{,}2\cdot44+0{,}8\cdot28\).`,
        "Ответ 31,2 г/моль.",
      ],
      answer: "31,2 г/моль",
      check: ["31.2", "31,2", "31.2г/моль", "31,2 г/моль"],
      solution: [
        { t: "formula", latex: String.raw`M_{\mathrm{mix}}=31{,}2.` },
      ],
    },
    {
      id: "phmix-6",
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
    {
      id: "phmix-7",
      statement: String.raw`Суммарное количество вещества \(5\) моль, количество первого газа \(2\) моль. Найдите его молярную долю.`,
      hints: [
        String.raw`\(x_1=2/5\).`,
        "Ответ 0,4.",
      ],
      answer: "0,4",
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`x_1=0{,}4.` },
      ],
    },
    {
      id: "phmix-8",
      statement: String.raw`Молярные доли газов \(0{,}5\) и \(0{,}5\), молярные массы \(32\) и \(28\) г/моль. Найдите среднюю молярную массу.`,
      hints: [
        String.raw`\(0{,}5\cdot32+0{,}5\cdot28\).`,
        "Ответ 30 г/моль.",
      ],
      answer: "30 г/моль",
      check: ["30", "30г/моль", "30 г/моль"],
      solution: [
        { t: "formula", latex: String.raw`M_{\mathrm{mix}}=30.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что молярная масса смеси равна среднему арифметическому.",
    "Не учитывают молярные доли.",
    "Путают массовые и молярные доли.",
    "Считают, что сумма долей может быть больше 1.",
    "Ошибаются в плотности смеси.",
    "Путают парциальное давление и общее.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Уравнение смеси", String.raw`\(pV=\nu RT\)`],
      ["Суммарное количество", String.raw`\(\nu=\sum\nu_i\)`],
      ["Молярная доля", String.raw`\(x_i=\nu_i/\nu\)`],
      ["Сумма долей", String.raw`\(\sum x_i=1\)`],
      ["Средняя молярная масса", String.raw`\(M_{\mathrm{mix}}=\sum x_iM_i\)`],
      ["Через массу", String.raw`\(M_{\mathrm{mix}}=m_{\mathrm{mix}}/\nu_{\mathrm{mix}}\)`],
      ["Плотность", String.raw`\(\rho=pM_{\mathrm{mix}}/(RT)\)`],
      ["Парциальное давление", String.raw`\(p_i=x_ip\)`],
    ],
  },

  cards: [
    {
      id: "phmix-card-1",
      front: "Молярная доля?",
      back: "x_i = ν_i/ν.",
    },
    {
      id: "phmix-card-2",
      front: "Средняя молярная масса смеси?",
      back: "M = Σx_iM_i.",
    },
    {
      id: "phmix-card-3",
      front: "Парциальное давление?",
      back: "p_i = x_i p.",
    },
  ],

  related: ["phys-mol-dalton", "phys-mol-ideal-gas", "phys-mol-isoprocesses"],
};
