/* ============================================================
   Тема «Законы Столетова».
   Раздел: Квантовая физика (физика).
   ============================================================ */

export default {
  id: "phys-quant-stoletov",

  theory: [
    { t: "h", text: "Законы фотоэффекта" },
    {
      t: "definition",
      term: "Фотоэффект",
      text: "Явление вырывания электронов из вещества под действием света.",
    },
    {
      t: "law",
      title: "Первый закон фотоэффекта",
      statement: "Число фотоэлектронов, вырываемых за единицу времени, прямо пропорционально интенсивности света.",
      formula: String.raw`I_{\mathrm{ph}}\sim \Phi`,
      conditions: "Фотоэффект.",
      meaning: "Фототок насыщения пропорционален интенсивности.",
    },
    {
      t: "law",
      title: "Второй закон фотоэффекта",
      statement: "Максимальная кинетическая энергия фотоэлектронов зависит от частоты света и не зависит от его интенсивности.",
      formula: String.raw`K_{\max}=h\nu-A`,
      conditions: "Фотоэффект.",
      meaning: "Энергия определяется частотой.",
    },
    {
      t: "law",
      title: "Третий закон фотоэффекта",
      statement: "Для каждого вещества существует красная граница фотоэффекта — минимальная частота, при которой фотоэффект начинается.",
      formula: String.raw`\nu_{\min}=\frac Ah`,
      conditions: "Фотоэффект.",
      meaning: "При меньшей частоте фотоэффекта нет.",
    },
    {
      t: "formula",
      latex: String.raw`h\nu=A+K_{\max}`,
      caption: "Уравнение Эйнштейна",
      variables: String.raw`\(h\) — постоянная Планка, \(\nu\) — частота, \(A\) — работа выхода.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(h\nu=5\) эВ, \(A=2\) эВ: \(K_{\max}=3\) эВ.`,
    },
    {
      t: "formula",
      latex: String.raw`K_{\max}=eU_{\mathrm{stop}}`,
      caption: "Через задерживающее напряжение",
      variables: String.raw`\(e\) — заряд электрона, \(U_{\mathrm{stop}}\) — задерживающее напряжение.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(K_{\max}=3\) эВ: \(U_{\mathrm{stop}}=3\) В.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu_{\min}=\frac Ah`,
      caption: "Красная граница",
      variables: String.raw`\(\nu_{\min}\) — минимальная частота.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(A=2\) эВ: \(\nu_{\min}\approx4{,}85\cdot10^{14}\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda_{\max}=\frac{hc}{A}`,
      caption: "Красная граница по длине волны",
      variables: String.raw`\(\lambda_{\max}\) — наибольшая длина волны.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(A=2\) эВ: \(\lambda_{\max}\approx619\) нм.`,
    },
    {
      t: "formula",
      latex: String.raw`U_{\mathrm{stop}}=\frac{h\nu-A}{e}`,
      caption: "Задерживающее напряжение",
      variables: String.raw`\(e\) — заряд электрона.`,
      conditions: "Фотоэффект.",
      example: String.raw`\(h\nu=5\) эВ, \(A=2\) эВ: \(U_{\mathrm{stop}}=3\) В.`,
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
      latex: String.raw`h=6{,}6\cdot10^{-34}`,
      caption: "Постоянная Планка",
      variables: String.raw`\(h\) — постоянная Планка.`,
      conditions: "СИ.",
      example: String.raw`\(h\approx6{,}6\cdot10^{-34}\) Дж·с.`,
    },
    {
      t: "formula",
      latex: String.raw`e=1{,}6\cdot10^{-19}`,
      caption: "Заряд электрона",
      variables: String.raw`\(e\) — элементарный заряд.`,
      conditions: "СИ.",
      example: String.raw`\(e\approx1{,}6\cdot10^{-19}\) Кл.`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`I_{\mathrm{ph}}\sim \Phi`,
      caption: "Фототок насыщения",
      variables: String.raw`\(I_{\mathrm{ph}}\) — фототок, \(\Phi\) — световой поток.`,
      conditions: "Фотоэффект.",
      example: String.raw`Ток пропорционален интенсивности.`,
    },
    {
      t: "derivation",
      title: "Красная граница",
      open: true,
      blocks: [
        { t: "p", text: "При красной границе кинетическая энергия электрона равна нулю." },
        { t: "formula", latex: String.raw`h\nu_{\min}=A.` },
        { t: "formula", latex: String.raw`\lambda_{\max}=\frac{hc}{A}.` },
      ],
    },
    {
      t: "theorem",
      title: "Красная граница",
      statement: String.raw`\(\nu_{\min}=A/h\), \(\lambda_{\max}=hc/A\).`,
      conditions: "Фотоэффект.",
      proof: [
        { t: "p", text: "Уравнение Эйнштейна: hν = A + K." },
        { t: "p", text: "При K = 0 частота минимальна." },
      ],
    },
    {
      t: "svg",
      title: "Законы Столетова",
      caption: "Фототок насыщения пропорционален интенсивности света.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Законы Столетова">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="220" x2="500" y2="220"/>
    <line x1="80" y1="220" x2="80" y2="60"/>
    <path d="M 100 220 Q 200 220 280 140 L 460 140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="225">U</text>
    <text x="50" y="60">I</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Законы Столетова описывают фотоэффект: ток пропорционален интенсивности, энергия электронов зависит от частоты, а для каждого вещества есть красная граница.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Свет выбивает электроны только при достаточной частоте.",
    blocks: [
      {
        t: "p",
        text: "Красная граница для работы выхода 2 эВ — около 619 нм.",
      },
      {
        t: "p",
        text: "Задерживающее напряжение равно кинетической энергии в электрон-вольтах.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Энергия фотона \(5\) эВ, работа выхода \(2\) эВ. Найдите максимальную кинетическую энергию.`,
      steps: [
        {
          text: String.raw`\(h\nu=A+K_{\max}\).`,
          why: "Уравнение Эйнштейна.",
        },
        {
          text: String.raw`\(K_{\max}=3\) эВ.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 эВ",
    },
    {
      title: "Средний пример",
      statement: String.raw`Максимальная кинетическая энергия \(3\) эВ. Найдите задерживающее напряжение.`,
      steps: [
        {
          text: String.raw`\(K_{\max}=eU_{\mathrm{stop}}\).`,
          why: "Связь энергии и напряжения.",
        },
        {
          text: String.raw`\(U_{\mathrm{stop}}=3\) В.`,
          why: "Вычисление.",
        },
      ],
      answer: "3 В",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Работа выхода \(2\) эВ. Найдите красную границу по длине волны.`,
      steps: [
        {
          text: String.raw`\(\lambda_{\max}=hc/A\).`,
          why: "Формула красной границы.",
        },
        {
          text: String.raw`\(\lambda_{\max}\approx619\) нм.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈619 нм",
    },
  ],

  problems: [
    {
      id: "phsto-1",
      statement: String.raw`Энергия фотона \(5\) эВ, работа выхода \(2\) эВ. Найдите максимальную кинетическую энергию.`,
      hints: [
        String.raw`\(K_{\max}=h\nu-A\).`,
        "Ответ 3 эВ.",
      ],
      answer: "3 эВ",
      check: ["3", "3эВ", "3 эВ"],
      solution: [
        { t: "formula", latex: String.raw`K_{\max}=3.` },
      ],
    },
    {
      id: "phsto-2",
      statement: String.raw`Максимальная кинетическая энергия \(3\) эВ. Найдите задерживающее напряжение.`,
      hints: [
        String.raw`\(U_{\mathrm{stop}}=K_{\max}/e\).`,
        "Ответ 3 В.",
      ],
      answer: "3 В",
      check: ["3", "3В", "3 В"],
      solution: [
        { t: "formula", latex: String.raw`U_{\mathrm{stop}}=3.` },
      ],
    },
    {
      id: "phsto-3",
      statement: String.raw`Работа выхода \(2\) эВ. Найдите красную границу по длине волны.`,
      hints: [
        String.raw`\(\lambda_{\max}=hc/A\).`,
        "Ответ ≈619 нм.",
      ],
      answer: "≈619 нм",
      check: ["619", "619нм", "619 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda_{\max}\approx619.` },
      ],
    },
    {
      id: "phsto-4",
      statement: String.raw`Энергия фотона \(6\) эВ, работа выхода \(2\) эВ. Найдите максимальную кинетическую энергию.`,
      hints: [
        String.raw`\(6-2\).`,
        "Ответ 4 эВ.",
      ],
      answer: "4 эВ",
      check: ["4", "4эВ", "4 эВ"],
      solution: [
        { t: "formula", latex: String.raw`K_{\max}=4.` },
      ],
    },
    {
      id: "phsto-5",
      statement: String.raw`Максимальная кинетическая энергия \(4\) эВ. Найдите задерживающее напряжение.`,
      hints: [
        String.raw`\(U_{\mathrm{stop}}=4\).`,
        "Ответ 4 В.",
      ],
      answer: "4 В",
      check: ["4", "4В", "4 В"],
      solution: [
        { t: "formula", latex: String.raw`U_{\mathrm{stop}}=4.` },
      ],
    },
    {
      id: "phsto-6",
      statement: String.raw`Работа выхода \(4\) эВ. Найдите красную границу по длине волны.`,
      hints: [
        String.raw`\(\lambda_{\max}=hc/A\).`,
        "Ответ ≈310 нм.",
      ],
      answer: "≈310 нм",
      check: ["310", "310нм", "310 нм"],
      solution: [
        { t: "formula", latex: String.raw`\lambda_{\max}\approx310.` },
      ],
    },
    {
      id: "phsto-7",
      statement: String.raw`Работа выхода \(2\) эВ. Найдите минимальную частоту.`,
      hints: [
        String.raw`\(\nu_{\min}=A/h\).`,
        "Ответ ≈4,85·10¹⁴ Гц.",
      ],
      answer: "≈4,85·10¹⁴ Гц",
      check: ["4.85e14", "4,85e14", "4.85*10^14", "4,85·10¹⁴"],
      solution: [
        { t: "formula", latex: String.raw`\nu_{\min}\approx4{,}85\cdot10^{14}.` },
      ],
    },
    {
      id: "phsto-8",
      statement: String.raw`Энергия фотона \(4\) эВ, работа выхода \(2\) эВ. Найдите максимальную кинетическую энергию.`,
      hints: [
        String.raw`\(4-2\).`,
        "Ответ 2 эВ.",
      ],
      answer: "2 эВ",
      check: ["2", "2эВ", "2 эВ"],
      solution: [
        { t: "formula", latex: String.raw`K_{\max}=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что энергия электронов зависит от интенсивности.",
    "Забывают работу выхода.",
    "Путают красную границу по частоте и по длине волны.",
    "Неверно переводят электрон-вольты в джоули.",
    "Считают, что фотоэффект возможен при любой частоте.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Уравнение Эйнштейна", String.raw`\(h\nu=A+K_{\max}\)`],
      ["Задерживающее напряжение", String.raw`\(K_{\max}=eU_{\mathrm{stop}}\)`],
      ["Красная граница", String.raw`\(\nu_{\min}=A/h\)`],
      ["Длина волны", String.raw`\(\lambda_{\max}=hc/A\)`],
      ["Напряжение", String.raw`\(U_{\mathrm{stop}}=(h\nu-A)/e\)`],
      ["Энергия фотона", String.raw`\(E=h\nu\)`],
      ["Постоянная Планка", String.raw`\(h=6{,}6\cdot10^{-34}\)`],
      ["Заряд электрона", String.raw`\(e=1{,}6\cdot10^{-19}\)`],
    ],
  },

  cards: [
    {
      id: "phsto-card-1",
      front: "Уравнение Эйнштейна?",
      back: "hν = A + Kmax.",
    },
    {
      id: "phsto-card-2",
      front: "Красная граница?",
      back: "νmin = A/h.",
    },
    {
      id: "phsto-card-3",
      front: "Задерживающее напряжение?",
      back: "Kmax = eUstop.",
    },
  ],

  related: ["phys-quant-photoeffect", "phys-quant-photon", "phys-opt-reflection"],
};
