/* ============================================================
   Тема «Фотоэффект и уравнение Эйнштейна».
   Раздел: Квантовая физика (физика).
   ============================================================ */

export default {
  id: "phys-quant-photoeffect",

  theory: [
    { t: "h", text: "Фотоэффект" },
    {
      t: "definition",
      term: "Фотоэффект",
      text: "Явление вырывания электронов из вещества под действием света.",
    },
    {
      t: "definition",
      term: "Работа выхода",
      text: "Минимальная энергия, которую нужно сообщить электрону для выхода из вещества.",
    },
    {
      t: "law",
      title: "Уравнение Эйнштейна",
      statement: "Энергия фотона расходуется на работу выхода электрона и его максимальную кинетическую энергию.",
      formula: String.raw`h\nu=A+E_k`,
      conditions: "Фотоэффект.",
      meaning: "Уравнение объясняет законы фотоэффекта.",
    },
    {
      t: "formula",
      latex: String.raw`h\nu=A+E_k`,
      caption: "Уравнение Эйнштейна",
      variables: String.raw`\(h\) — постоянная Планка, \(\nu\) — частота, \(A\) — работа выхода, \(E_k\) — кинетическая энергия.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(h\nu=5\) эВ, \(A=3\) эВ: \(E_k=2\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`E_k=h\nu-A`,
      caption: "Максимальная кинетическая энергия",
      variables: String.raw`\(E_k\) — кинетическая энергия.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(5-3=2\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`A=h\nu-E_k`,
      caption: "Работа выхода",
      variables: String.raw`\(A\) — работа выхода.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(7-3=4\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`E_k=eU_{\mathrm{stop}}`,
      caption: "Через задерживающее напряжение",
      variables: String.raw`\(e\) — заряд электрона, \(U_{\mathrm{stop}}\) — напряжение.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(E_k=2\) эВ: \(U_{\mathrm{stop}}=2\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu_{\min}=\frac Ah`,
      caption: "Красная граница",
      variables: String.raw`\(\nu_{\min}\) — минимальная частота.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(A=3\) эВ: \(\nu_{\min}\approx7{,}3\cdot10^{14}\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda_{\max}=\frac{hc}{A}`,
      caption: "Красная граница по длине волны",
      variables: String.raw`\(\lambda_{\max}\) — наибольшая длина волны.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(A=3\) эВ: \(\lambda_{\max}\approx414\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`A=h\nu_{\min}`,
      caption: "Работа выхода через границу",
      variables: String.raw`\(\nu_{\min}\) — минимальная частота.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(A=h\nu_{\min}\).`,
    },
    {
      t: "formula",
      latex: String.raw`A=\frac{hc}{\lambda_{\max}}`,
      caption: "Работа выхода через длину волны",
      variables: String.raw`\(\lambda_{\max}\) — длина волны.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(A=hc/\lambda_{\max}\).`,
    },
    {
      t: "formula",
      latex: String.raw`E=h\nu`,
      caption: "Энергия фотона",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Фотон.",
      example: String.raw`\(E=h\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`E_k=\frac{mv^2}{2}`,
      caption: "Кинетическая энергия",
      variables: String.raw`\(m\) — масса электрона, \(v\) — скорость.`,
      conditions: "Электрон.",
      example: String.raw`\(E_k=mv^2/2\).`,
    },
    {
      t: "law",
      title: "Фотоэффект",
      statement: "Фотоэффект возникает, если энергия фотона не меньше работы выхода.",
      formula: String.raw`h\nu\ge A`,
      conditions: "Фотоэффект.",
      meaning: "При меньшей энергии фотоэффекта нет.",
    },
    {
      t: "derivation",
      title: "Уравнение Эйнштейна",
      open: true,
      blocks: [
        { t: "p", text: "Фотон передаёт электрону энергию hν." },
        { t: "p", text: "Часть энергии идёт на работу выхода A." },
        { t: "formula", latex: String.raw`E_k=h\nu-A.` },
      ],
    },
    {
      t: "theorem",
      title: "Уравнение Эйнштейна",
      statement: String.raw`\(h\nu=A+E_k\).`,
      conditions: "Фотоэффект.",
      proof: [
        { t: "p", text: "Энергия сохраняется при взаимодействии фотона и электрона." },
        { t: "p", text: "Энергия фотона равна работе выхода плюс кинетическая энергия." },
      ],
    },
    {
      t: "svg",
      title: "Фотоэффект",
      caption: "Фотон выбивает электрон из металла.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Фотоэффект">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="140" width="320" height="80"/>
    <line x1="80" y1="100" x2="200" y2="140"/>
    <circle cx="220" cy="120" r="10"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="100" y="90">hν</text>
    <text x="230" y="110">e</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Уравнение Эйнштейна связывает энергию фотона, работу выхода и кинетическую энергию электрона. Оно объясняет красную границу фотоэффекта.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Фотон «выбивает» электрон; часть энергии уходит на работу, остальное — на скорость.",
    blocks: [
      {
        t: "p",
        text: "Фотон 5 эВ, работа выхода 3 эВ: кинетическая энергия 5 − 3 = 2 эВ.",
      },
      {
        t: "p",
        text: "Если энергия фотона меньше работы выхода, фотоэффекта нет.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Энергия фотона \(5\) эВ, работа выхода \(3\) эВ. Найдите кинетическую энергию электрона.`,
      steps: [
        {
          text: String.raw`\(E_k=h\nu-A\).`,
          why: "Уравнение Эйнштейна.",
        },
        {
          text: String.raw`\(E_k=5-3=2\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 эВ",
    },
    {
      title: "Средний пример",
      statement: String.raw`Энергия фотона \(6\) эВ, работа выхода \(2\) эВ. Найдите кинетическую энергию.`,
      steps: [
        {
          text: String.raw`\(E_k=6-2\).`,
          why: "Уравнение Эйнштейна.",
        },
        {
          text: String.raw`\(E_k=4\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 эВ",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Работа выхода \(4\) эВ, кинетическая энергия \(3\) эВ. Найдите энергию фотона.`,
      steps: [
        {
          text: String.raw`\(h\nu=A+E_k\).`,
          why: "Уравнение Эйнштейна.",
        },
        {
          text: String.raw`\(h\nu=4+3=7\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "7 эВ",
    },
  ],

  problems: [
    {
      id: "phq2-1",
      statement: String.raw`Энергия фотона \(5\) эВ, работа выхода \(3\) эВ. Найдите кинетическую энергию электрона.`,
      hints: [
        String.raw`\(E_k=h\nu-A\).`,
        "Ответ 2 эВ.",
      ],
      answer: "2 эВ",
      check: ["2", "2эВ", "2 эВ"],
      solution: [
        { t: "formula", latex: String.raw`E_k=2.` },
      ],
    },
    {
      id: "phq2-2",
      statement: String.raw`Энергия фотона \(6\) эВ, работа выхода \(2\) эВ. Найдите кинетическую энергию.`,
      hints: [
        String.raw`\(6-2\).`,
        "Ответ 4 эВ.",
      ],
      answer: "4 эВ",
      check: ["4", "4эВ", "4 эВ"],
      solution: [
        { t: "formula", latex: String.raw`E_k=4.` },
      ],
    },
    {
      id: "phq2-3",
      statement: String.raw`Работа выхода \(4\) эВ, кинетическая энергия \(3\) эВ. Найдите энергию фотона.`,
      hints: [
        String.raw`\(4+3\).`,
        "Ответ 7 эВ.",
      ],
      answer: "7 эВ",
      check: ["7", "7эВ", "7 эВ"],
      solution: [
        { t: "formula", latex: String.raw`h\nu=7.` },
      ],
    },
    {
      id: "phq2-4",
      statement: String.raw`Энергия фотона \(8\) эВ, работа выхода \(3\) эВ. Найдите кинетическую энергию.`,
      hints: [
        String.raw`\(8-3\).`,
        "Ответ 5 эВ.",
      ],
      answer: "5 эВ",
      check: ["5", "5эВ", "5 эВ"],
      solution: [
        { t: "formula", latex: String.raw`E_k=5.` },
      ],
    },
    {
      id: "phq2-5",
      statement: String.raw`Энергия фотона \(10\) эВ, работа выхода \(4\) эВ. Найдите кинетическую энергию.`,
      hints: [
        String.raw`\(10-4\).`,
        "Ответ 6 эВ.",
      ],
      answer: "6 эВ",
      check: ["6", "6эВ", "6 эВ"],
      solution: [
        { t: "formula", latex: String.raw`E_k=6.` },
      ],
    },
    {
      id: "phq2-6",
      statement: String.raw`Максимальная кинетическая энергия \(2\) эВ. Найдите задерживающее напряжение.`,
      hints: [
        String.raw`\(E_k=eU_{\mathrm{stop}}\).`,
        "Ответ 2 В.",
      ],
      answer: "2 В",
      check: ["2", "2В", "2 В"],
      solution: [
        { t: "formula", latex: String.raw`U_{\mathrm{stop}}=2.` },
      ],
    },
    {
      id: "phq2-7",
      statement: String.raw`Работа выхода \(3\) эВ. Найдите красную границу по длине волны.`,
      hints: [
        String.raw`\(\lambda_{\max}=hc/A\).`,
        "Ответ ≈414 нм.",
      ],
      answer: "≈414 нм",
      check: ["414", "414нм", "414 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda_{\max}\approx414.` },
      ],
    },
    {
      id: "phq2-8",
      statement: String.raw`Энергия фотона \(7\) эВ, работа выхода \(3\) эВ. Найдите кинетическую энергию.`,
      hints: [
        String.raw`\(7-3\).`,
        "Ответ 4 эВ.",
      ],
      answer: "4 эВ",
      check: ["4", "4эВ", "4 эВ"],
      solution: [
        { t: "formula", latex: String.raw`E_k=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают работу выхода.",
    "Считают, что кинетическая энергия зависит от интенсивности.",
    "Путают работу выхода и энергию фотона.",
    "Неверно применяют красную границу.",
    "Путают эВ и Дж.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Уравнение Эйнштейна", String.raw`\(h\nu=A+E_k\)`],
      ["Кинетическая энергия", String.raw`\(E_k=h\nu-A\)`],
      ["Работа выхода", String.raw`\(A=h\nu-E_k\)`],
      ["Задерживающее напряжение", String.raw`\(E_k=eU_{\mathrm{stop}}\)`],
      ["Красная граница", String.raw`\(\nu_{\min}=A/h\)`],
      ["Длина волны", String.raw`\(\lambda_{\max}=hc/A\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Кинетическая энергия", String.raw`\(E_k=mv^2/2\)`],
    ],
  },

  cards: [
    {
      id: "phq2-card-1",
      front: "Уравнение Эйнштейна?",
      back: "hν = A + Ek.",
    },
    {
      id: "phq2-card-2",
      front: "Работа выхода?",
      back: "Минимальная энергия для выбивания электрона.",
    },
    {
      id: "phq2-card-3",
      front: "Красная граница?",
      back: "νmin = A/h.",
    },
  ],

  related: ["phys-quant-photon", "phys-quant-stoletov", "phys-quant-de-broglie"],
};
