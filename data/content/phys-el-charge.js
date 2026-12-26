/* ============================================================
   Тема «Электрический заряд. Закон сохранения заряда».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-charge",

  theory: [
    { t: "h", text: "Электрический заряд" },
    {
      t: "definition",
      term: "Электрический заряд",
      text: "Физическая величина, характеризующая способность тел к электрическим взаимодействиям.",
    },
    {
      t: "law",
      title: "Квантование заряда",
      statement: "Электрический заряд любого тела кратен элементарному заряду.",
      formula: String.raw`q=Ne`,
      conditions: "Заряд измеряется в кулонах.",
      meaning: "Заряд существует дискретными порциями.",
    },
    {
      t: "formula",
      latex: String.raw`q=Ne`,
      caption: "Заряд через число частиц",
      variables: String.raw`\(N\) — число элементарных зарядов, \(e\) — элементарный заряд.`,
      conditions: "Квантование заряда.",
      example: String.raw`\(N=1\): \(q=1{,}6\cdot10^{-19}\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`e=1{,}6\cdot10^{-19}`,
      caption: "Элементарный заряд",
      variables: String.raw`\(e\) — элементарный заряд.`,
      conditions: "СИ.",
      example: String.raw`\(e\approx1{,}6\cdot10^{-19}\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`N=\frac qe`,
      caption: "Число элементарных зарядов",
      variables: String.raw`\(q\) — заряд, \(e\) — элементарный заряд.`,
      conditions: "Квантование заряда.",
      example: String.raw`\(q=3{,}2\cdot10^{-19}\): \(N=2\).`,
    },
    { t: "h", text: "Закон сохранения заряда" },
    {
      t: "law",
      title: "Закон сохранения заряда",
      statement: "В замкнутой системе алгебраическая сумма зарядов сохраняется.",
      formula: String.raw`\sum q_i=\mathrm{const}`,
      conditions: "Замкнутая система.",
      meaning: "Заряд не создаётся и не исчезает, а только перераспределяется.",
    },
    {
      t: "formula",
      latex: String.raw`\sum q_i=\mathrm{const}`,
      caption: "Закон сохранения заряда",
      variables: String.raw`\(q_i\) — заряды тел.`,
      conditions: "Замкнутая система.",
      example: String.raw`Сумма зарядов не меняется.`,
    },
    {
      t: "formula",
      latex: String.raw`q_{\mathrm{total}}=\sum q_i`,
      caption: "Суммарный заряд",
      variables: String.raw`\(q_i\) — заряды тел.`,
      conditions: "Система тел.",
      example: String.raw`Суммарный заряд системы.`,
    },
    {
      t: "formula",
      latex: String.raw`q_1+q_2=0`,
      caption: "Нейтральная система",
      variables: String.raw`\(q_1,q_2\) — заряды тел.`,
      conditions: "Система нейтральна.",
      example: String.raw`Равные по модулю противоположные заряды.`,
    },
    {
      t: "formula",
      latex: String.raw`q_1=-q_2`,
      caption: "Противоположные заряды",
      variables: String.raw`\(q_1,q_2\) — заряды.`,
      conditions: "Пара зарядов.",
      example: String.raw`Электрон и протон.`,
    },
    {
      t: "formula",
      latex: String.raw`q_{\mathrm{proton}}=+e`,
      caption: "Заряд протона",
      variables: String.raw`\(e\) — элементарный заряд.`,
      conditions: "Протон.",
      example: String.raw`\(q=+1{,}6\cdot10^{-19}\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`q_{\mathrm{electron}}=-e`,
      caption: "Заряд электрона",
      variables: String.raw`\(e\) — элементарный заряд.`,
      conditions: "Электрон.",
      example: String.raw`\(q=-1{,}6\cdot10^{-19}\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{C}=1\ \mathrm{A\cdot s}`,
      caption: "Кулон",
      variables: String.raw`\(1\) Кл — единица заряда.`,
      conditions: "СИ.",
      example: String.raw`Заряд при силе тока 1 А за 1 с.`,
    },
    {
      t: "formula",
      latex: String.raw`q_{\mathrm{total}}=\mathrm{const}`,
      caption: "Сохранение заряда",
      variables: String.raw`\(q_{\mathrm{total}}\) — суммарный заряд.`,
      conditions: "Замкнутая система.",
      example: String.raw`Заряд сохраняется.`,
    },
    {
      t: "law",
      title: "Электризация",
      statement: "При электризации тел трением заряд не создаётся, а перераспределяется между телами.",
      formula: String.raw`q_1=-q_2`,
      conditions: "Два тела.",
      meaning: "Суммарный заряд системы остаётся равным нулю.",
    },
    {
      t: "derivation",
      title: "Заряд и число частиц",
      open: true,
      blocks: [
        { t: "p", text: "Заряд существует порциями по e." },
        { t: "formula", latex: String.raw`q=Ne.` },
        { t: "p", text: "Число порций N = q/e." },
      ],
    },
    {
      t: "theorem",
      title: "Закон сохранения заряда",
      statement: String.raw`В замкнутой системе \(\sum q_i=\mathrm{const}\).`,
      conditions: "Замкнутая система.",
      proof: [
        { t: "p", text: "Заряд не возникает и не исчезает." },
        { t: "p", text: "Он только переходит от одного тела к другому." },
      ],
    },
    {
      t: "svg",
      title: "Электризация тел",
      caption: "При электризации заряды перераспределяются между телами.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Электризация тел">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="200" cy="140" r="40"/>
    <circle cx="360" cy="140" r="40"/>
    <line x1="240" y1="140" x2="320" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="22">
    <text x="190" y="148">+</text>
    <text x="350" y="148">−</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Электрический заряд квантуется и сохраняется в замкнутой системе. Элементарный заряд равен 1,6·10⁻¹⁹ Кл.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Заряд — это «электричество» тела. Он бывает положительным и отрицательным, но общий заряд не исчезает.",
    blocks: [
      {
        t: "p",
        text: "Заряд электрона —1,6·10⁻¹⁹ Кл.",
      },
      {
        t: "p",
        text: "При электризации заряд только перераспределяется.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Заряд равен \(1{,}6\cdot10^{-19}\) Кл. Найдите число элементарных зарядов.`,
      steps: [
        {
          text: String.raw`\(N=q/e\).`,
          why: "Квантование заряда.",
        },
        {
          text: String.raw`\(N=1\).`,
          why: "Вычисление.",
        },
      ],
      answer: "1",
    },
    {
      title: "Средний пример",
      statement: String.raw`Число элементарных зарядов \(5\). Найдите заряд.`,
      steps: [
        {
          text: String.raw`\(q=Ne\).`,
          why: "Квантование заряда.",
        },
        {
          text: String.raw`\(q=5\cdot1{,}6\cdot10^{-19}=8\cdot10^{-19}\) Кл.`,
          why: "Вычисление.",
        },
      ],
      answer: "8·10⁻¹⁹ Кл",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Заряд равен \(3{,}2\cdot10^{-19}\) Кл. Найдите число элементарных зарядов.`,
      steps: [
        {
          text: String.raw`\(N=3{,}2\cdot10^{-19}/1{,}6\cdot10^{-19}\).`,
          why: "Квантование заряда.",
        },
        {
          text: String.raw`\(N=2\).`,
          why: "Вычисление.",
        },
      ],
      answer: "2",
    },
  ],

  problems: [
    {
      id: "phelq-1",
      statement: String.raw`Заряд равен \(1{,}6\cdot10^{-19}\) Кл. Найдите число элементарных зарядов.`,
      hints: [
        String.raw`\(N=q/e\).`,
        "Ответ 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`N=1.` },
      ],
    },
    {
      id: "phelq-2",
      statement: String.raw`Число элементарных зарядов \(5\). Найдите заряд.`,
      hints: [
        String.raw`\(q=Ne\).`,
        "Ответ 8·10⁻¹⁹ Кл.",
      ],
      answer: "8·10⁻¹⁹ Кл",
      check: ["8e-19", "8*10^-19", "8·10⁻¹⁹"],
      solution: [
        { t: "formula", latex: String.raw`q=8\cdot10^{-19}.` },
      ],
    },
    {
      id: "phelq-3",
      statement: String.raw`Заряд равен \(3{,}2\cdot10^{-19}\) Кл. Найдите число элементарных зарядов.`,
      hints: [
        String.raw`\(N=q/e\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`N=2.` },
      ],
    },
    {
      id: "phelq-4",
      statement: String.raw`Заряд равен \(4{,}8\cdot10^{-19}\) Кл. Найдите число элементарных зарядов.`,
      hints: [
        String.raw`\(N=q/e\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`N=3.` },
      ],
    },
    {
      id: "phelq-5",
      statement: String.raw`Число элементарных зарядов \(10\). Найдите заряд.`,
      hints: [
        String.raw`\(q=Ne\).`,
        "Ответ 1,6·10⁻¹⁸ Кл.",
      ],
      answer: "1,6·10⁻¹⁸ Кл",
      check: ["1.6e-18", "1,6*10^-18", "1.6*10^-18", "1,6·10⁻¹⁸"],
      solution: [
        { t: "formula", latex: String.raw`q=1{,}6\cdot10^{-18}.` },
      ],
    },
    {
      id: "phelq-6",
      statement: String.raw`Заряд равен \(1\) Кл. Найдите число элементарных зарядов.`,
      hints: [
        String.raw`\(N=q/e\).`,
        "Ответ ≈6,25·10¹⁸.",
      ],
      answer: "≈6,25·10¹⁸",
      check: ["6.25e18", "6,25*10^18", "6.25*10^18", "6,25·10¹⁸"],
      solution: [
        { t: "formula", latex: String.raw`N\approx6{,}25\cdot10^{18}.` },
      ],
    },
    {
      id: "phelq-7",
      statement: String.raw`Число элементарных зарядов \(2\). Найдите заряд.`,
      hints: [
        String.raw`\(q=2e\).`,
        "Ответ 3,2·10⁻¹⁹ Кл.",
      ],
      answer: "3,2·10⁻¹⁹ Кл",
      check: ["3.2e-19", "3,2*10^-19", "3.2*10^-19", "3,2·10⁻¹⁹"],
      solution: [
        { t: "formula", latex: String.raw`q=3{,}2\cdot10^{-19}.` },
      ],
    },
    {
      id: "phelq-8",
      statement: "Чему равен заряд электрона?",
      hints: [
        "−1,6·10⁻¹⁹ Кл.",
        "Отрицательный.",
      ],
      answer: "−1,6·10⁻¹⁹ Кл",
      check: ["-1.6e-19", "−1,6*10^-19", "-1.6*10^-19", "−1,6·10⁻¹⁹"],
      solution: [
        { t: "formula", latex: String.raw`q=-1{,}6\cdot10^{-19}.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что заряд может быть дробным.",
    "Путают заряд электрона и протона.",
    "Забывают знак заряда.",
    "Считают, что при электризации заряд создаётся.",
    "Путают кулон и ампер.",
    "Ошибаются в степени числа 10.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Заряд", String.raw`\(q=Ne\)`],
      ["Элементарный заряд", String.raw`\(e=1{,}6\cdot10^{-19}\)`],
      ["Число зарядов", String.raw`\(N=q/e\)`],
      ["Суммарный заряд", String.raw`\(q_{\mathrm{total}}=\sum q_i\)`],
      ["Сохранение", String.raw`\(\sum q_i=\mathrm{const}\)`],
      ["Нейтральная система", String.raw`\(q_1+q_2=0\)`],
      ["Протон", String.raw`\(q=+e\)`],
      ["Электрон", String.raw`\(q=-e\)`],
    ],
  },

  cards: [
    {
      id: "phelq-card-1",
      front: "Элементарный заряд?",
      back: "1,6·10⁻¹⁹ Кл.",
    },
    {
      id: "phelq-card-2",
      front: "Закон сохранения заряда?",
      back: "Суммарный заряд замкнутой системы сохраняется.",
    },
    {
      id: "phelq-card-3",
      front: "Заряд электрона?",
      back: "−1,6·10⁻¹⁹ Кл.",
    },
  ],

  related: ["phys-el-coulomb", "phys-el-field", "phys-meth-units"],
};
