/* ============================================================
   Тема «Плавание тел».
   Раздел: Статика и гидростатика (физика).
   ============================================================ */

export default {
  id: "phys-stat-floating",

  theory: [
    { t: "h", text: "Условие плавания" },
    {
      t: "definition",
      term: "Плавание",
      text: "Состояние тела, при котором оно находится на поверхности или внутри жидкости и не тонет.",
    },
    {
      t: "law",
      title: "Условие плавания тел",
      statement: "Тело плавает, если сила Архимеда равна силе тяжести.",
      formula: String.raw`F_A=mg`,
      conditions: "Тело находится в равновесии.",
      meaning: "Выталкивающая сила уравновешивает вес тела.",
    },
    {
      t: "law",
      title: "Закон Архимеда",
      statement: "На тело, погружённое в жидкость, действует выталкивающая сила, равная весу вытесненной жидкости.",
      formula: String.raw`F_A=\rho_{\mathrm{l}}gV_{\mathrm{sub}}`,
      conditions: "Тело в жидкости.",
      meaning: "Выталкивающая сила направлена вверх.",
    },
    {
      t: "formula",
      latex: String.raw`F_A=mg`,
      caption: "Условие плавания",
      variables: String.raw`\(m\) — масса тела.`,
      conditions: "Тело плавает.",
      example: String.raw`Плавающее тело не тонет.`,
    },
    {
      t: "formula",
      latex: String.raw`F_A=\rho_{\mathrm{l}}gV_{\mathrm{sub}}`,
      caption: "Сила Архимеда",
      variables: String.raw`\(\rho_{\mathrm{l}}\) — плотность жидкости, \(V_{\mathrm{sub}}\) — погружённый объём.`,
      conditions: "Тело в жидкости.",
      example: String.raw`Чем больше погружённый объём, тем больше выталкивающая сила.`,
    },
    {
      t: "formula",
      latex: String.raw`F_A=\rho_{\mathrm{l}}gV`,
      caption: "Полностью погружённое тело",
      variables: String.raw`\(V\) — объём тела.`,
      conditions: "Тело полностью в жидкости.",
      example: String.raw`\(V=2\), \(\rho=1000\): \(F_A=20000\) Н.`,
    },
    { t: "h", text: "Плотность и плавание" },
    {
      t: "definition",
      term: "Плотность тела",
      text: String.raw`\(\rho_{\mathrm{b}}=m/V\).`,
    },
    {
      t: "formula",
      latex: String.raw`\rho_{\mathrm{b}}=\frac mV`,
      caption: "Плотность тела",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Однородное тело.",
      example: String.raw`\(m=6\), \(V=0{,}01\): \(\rho_{\mathrm{b}}=600\) кг/м³.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{V_{\mathrm{sub}}}{V}=\frac{\rho_{\mathrm{b}}}{\rho_{\mathrm{l}}}`,
      caption: "Доля погружённого объёма",
      variables: String.raw`\(\rho_{\mathrm{b}}\) — плотность тела, \(\rho_{\mathrm{l}}\) — плотность жидкости.`,
      conditions: "Тело плавает.",
      example: String.raw`\(\rho_{\mathrm{b}}=600\), \(\rho_{\mathrm{l}}=1000\): \(0{,}6\).`,
    },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{sub}}=\frac{m}{\rho_{\mathrm{l}}}`,
      caption: "Погружённый объём",
      variables: String.raw`\(m\) — масса тела.`,
      conditions: "Тело плавает.",
      example: String.raw`\(m=2\), \(\rho=1000\): \(V_{\mathrm{sub}}=0{,}002\) м³.`,
    },
    {
      t: "formula",
      latex: String.raw`m=\rho_{\mathrm{b}}V`,
      caption: "Масса тела",
      variables: String.raw`\(\rho_{\mathrm{b}}\) — плотность тела.`,
      conditions: "Однородное тело.",
      example: String.raw`\(800\cdot0{,}01=8\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho_{\mathrm{b}}<\rho_{\mathrm{l}}`,
      caption: "Тело всплывает",
      variables: String.raw`\(\rho_{\mathrm{b}}\) — плотность тела.`,
      conditions: "Средняя плотность тела меньше плотности жидкости.",
      example: String.raw`Дерево плавает в воде.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho_{\mathrm{b}}=\rho_{\mathrm{l}}`,
      caption: "Тело внутри жидкости",
      variables: String.raw`\(\rho_{\mathrm{b}}\) — плотность тела.`,
      conditions: "Равные плотности.",
      example: String.raw`Тело может находиться внутри жидкости.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho_{\mathrm{b}}>\rho_{\mathrm{l}}`,
      caption: "Тело тонет",
      variables: String.raw`\(\rho_{\mathrm{b}}\) — плотность тела.`,
      conditions: "Плотность тела больше плотности жидкости.",
      example: String.raw`Металл тонет в воде.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{h_{\mathrm{sub}}}{h}=\frac{\rho_{\mathrm{b}}}{\rho_{\mathrm{l}}}`,
      caption: "Осадка",
      variables: String.raw`\(h_{\mathrm{sub}}\) — глубина погружения.`,
      conditions: "Тело постоянного сечения.",
      example: String.raw`Для однородного бруска доля погружения равна отношению плотностей.`,
    },
    {
      t: "derivation",
      title: "Доля погружённого объёма",
      open: true,
      blocks: [
        { t: "p", text: "Для плавающего тела сила Архимеда равна силе тяжести." },
        { t: "formula", latex: String.raw`\rho_{\mathrm{l}}gV_{\mathrm{sub}}=mg.` },
        { t: "p", text: "Масса тела равна ρ_b V." },
        { t: "formula", latex: String.raw`\rho_{\mathrm{l}}gV_{\mathrm{sub}}=\rho_{\mathrm{b}}gV.` },
        { t: "formula", latex: String.raw`\frac{V_{\mathrm{sub}}}{V}=\frac{\rho_{\mathrm{b}}}{\rho_{\mathrm{l}}}.` },
      ],
    },
    {
      t: "theorem",
      title: "Условие плавания тел",
      statement: String.raw`Тело плавает, если \(F_A=mg\); если \(\rho_{\mathrm{b}}<\rho_{\mathrm{l}}\), оно всплывает.`,
      conditions: "Тело в жидкости.",
      proof: [
        { t: "p", text: "При равновесии выталкивающая сила равна силе тяжести." },
        { t: "p", text: "Из равенства ρ_l g V_sub = ρ_b g V следует соотношение плотностей." },
      ],
    },
    {
      t: "svg",
      title: "Плавание тела",
      caption: "Часть тела погружена: сила Архимеда равна силе тяжести.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Плавание тела">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="100" y="100" width="360" height="160"/>
    <line x1="100" y1="150" x2="460" y2="150"/>
    <rect x="230" y="120" width="100" height="80"/>
    <line x1="280" y1="120" x2="280" y2="70"/>
    <line x1="280" y1="200" x2="280" y2="260"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="80">F_A</text>
    <text x="290" y="275">mg</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Плавание определяется соотношением плотностей тела и жидкости и условием равновесия силы Архимеда и силы тяжести.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Тело плавает, если выталкивающая сила равна силе тяжести. Дерево плавает, металл тонет.",
    blocks: [
      {
        t: "p",
        text: "Если плотность тела меньше плотности жидкости, тело всплывает.",
      },
      {
        t: "p",
        text: "Доля погружённого объёма равна отношению плотности тела к плотности жидкости.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Плотность тела \(600\ \mathrm{kg/m^3}\), плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите долю погружённого объёма.`,
      steps: [
        {
          text: String.raw`\(\frac{V_{\mathrm{sub}}}{V}=\rho_{\mathrm{b}}/\rho_{\mathrm{l}}\).`,
          why: "Условие плавания.",
        },
        {
          text: String.raw`\(600/1000=0{,}6\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,6",
    },
    {
      title: "Средний пример",
      statement: String.raw`Масса плавающего тела \(2\) кг, плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите погружённый объём.`,
      steps: [
        {
          text: String.raw`\(V_{\mathrm{sub}}=m/\rho_{\mathrm{l}}\).`,
          why: "Условие плавания.",
        },
        {
          text: String.raw`\(V_{\mathrm{sub}}=2/1000=0{,}002\) м³.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,002 м³",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Объём тела \(0{,}01\) м³, плотность тела \(800\ \mathrm{kg/m^3}\), плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите погружённый объём.`,
      steps: [
        {
          text: String.raw`\(V_{\mathrm{sub}}=V\rho_{\mathrm{b}}/\rho_{\mathrm{l}}\).`,
          why: "Доля погружённого объёма.",
        },
        {
          text: String.raw`\(0{,}01\cdot0{,}8=0{,}008\) м³.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,008 м³",
    },
  ],

  problems: [
    {
      id: "phsfl-1",
      statement: String.raw`Плотность тела \(600\ \mathrm{kg/m^3}\), плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите долю погружённого объёма.`,
      hints: [
        String.raw`\(V_{\mathrm{sub}}/V=\rho_{\mathrm{b}}/\rho_{\mathrm{l}}\).`,
        "Ответ 0,6.",
      ],
      answer: "0,6",
      check: ["0.6", "0,6", "60", "60%", "60 %"],
      solution: [
        { t: "formula", latex: String.raw`\frac{V_{\mathrm{sub}}}{V}=0{,}6.` },
      ],
    },
    {
      id: "phsfl-2",
      statement: String.raw`Масса плавающего тела \(2\) кг, плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите погружённый объём.`,
      hints: [
        String.raw`\(V_{\mathrm{sub}}=m/\rho_{\mathrm{l}}\).`,
        "Ответ 0,002 м³.",
      ],
      answer: "0,002 м³",
      check: ["0.002", "0,002", "0.002м³", "0,002 м³"],
      solution: [
        { t: "formula", latex: String.raw`V_{\mathrm{sub}}=0{,}002.` },
      ],
    },
    {
      id: "phsfl-3",
      statement: String.raw`Объём тела \(0{,}01\) м³, плотность тела \(800\ \mathrm{kg/m^3}\), плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите погружённый объём.`,
      hints: [
        String.raw`\(V_{\mathrm{sub}}=0{,}01\cdot0{,}8\).`,
        "Ответ 0,008 м³.",
      ],
      answer: "0,008 м³",
      check: ["0.008", "0,008", "0.008м³", "0,008 м³"],
      solution: [
        { t: "formula", latex: String.raw`V_{\mathrm{sub}}=0{,}008.` },
      ],
    },
    {
      id: "phsfl-4",
      statement: "Что можно сказать о силе Архимеда и силе тяжести для плавающего тела?",
      hints: [
        "Они равны.",
        "F_A = mg.",
      ],
      answer: "Они равны",
      check: ["равны", "они равны", "F_A=mg", "f_a=mg"],
      solution: [
        { t: "p", text: "Сила Архимеда равна силе тяжести." },
      ],
    },
    {
      id: "phsfl-5",
      statement: String.raw`Плотность тела \(1200\ \mathrm{kg/m^3}\), плотность воды \(1000\ \mathrm{kg/m^3}\). Утонет ли тело?`,
      hints: [
        "Плотность тела больше.",
        "Да, утонет.",
      ],
      answer: "Да",
      check: ["да", "утонет", "yes"],
      solution: [
        { t: "p", text: "Плотность тела больше плотности воды, тело тонет." },
      ],
    },
    {
      id: "phsfl-6",
      statement: String.raw`Плотность тела \(700\ \mathrm{kg/m^3}\), плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите долю погружённого объёма.`,
      hints: [
        String.raw`\(700/1000\).`,
        "Ответ 0,7.",
      ],
      answer: "0,7",
      check: ["0.7", "0,7", "70%", "70 %"],
      solution: [
        { t: "formula", latex: String.raw`0{,}7.` },
      ],
    },
    {
      id: "phsfl-7",
      statement: String.raw`Объём тела \(0{,}02\) м³, плотность тела \(900\ \mathrm{kg/m^3}\), плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите погружённый объём.`,
      hints: [
        String.raw`\(0{,}02\cdot0{,}9\).`,
        "Ответ 0,018 м³.",
      ],
      answer: "0,018 м³",
      check: ["0.018", "0,018", "0.018м³", "0,018 м³"],
      solution: [
        { t: "formula", latex: String.raw`V_{\mathrm{sub}}=0{,}018.` },
      ],
    },
    {
      id: "phsfl-8",
      statement: String.raw`Объём тела \(0{,}05\) м³, плотность тела \(600\ \mathrm{kg/m^3}\), плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите погружённый объём.`,
      hints: [
        String.raw`\(0{,}05\cdot0{,}6\).`,
        "Ответ 0,03 м³.",
      ],
      answer: "0,03 м³",
      check: ["0.03", "0,03", "0.03м³", "0,03 м³"],
      solution: [
        { t: "formula", latex: String.raw`V_{\mathrm{sub}}=0{,}03.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что плавание зависит только от массы тела.",
    "Путают плотность тела и плотность жидкости.",
    "Забывают, что при плавании сила Архимеда равна силе тяжести.",
    "Считают, что тело с плотностью больше плотности жидкости может плавать на поверхности.",
    "Не учитывают объём погружённой части.",
    "Ошибаются в переводе единиц объёма.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Плавание", String.raw`\(F_A=mg\)`],
      ["Архимед", String.raw`\(F_A=\rho_{\mathrm{l}}gV_{\mathrm{sub}}\)`],
      ["Доля объёма", String.raw`\(V_{\mathrm{sub}}/V=\rho_{\mathrm{b}}/\rho_{\mathrm{l}}\)`],
      ["Погружённый объём", String.raw`\(V_{\mathrm{sub}}=m/\rho_{\mathrm{l}}\)`],
      ["Масса", String.raw`\(m=\rho_{\mathrm{b}}V\)`],
      ["Всплывает", String.raw`\(\rho_{\mathrm{b}}<\rho_{\mathrm{l}}\)`],
      ["Тонет", String.raw`\(\rho_{\mathrm{b}}>\rho_{\mathrm{l}}\)`],
      ["Осадка", String.raw`\(h_{\mathrm{sub}}/h=\rho_{\mathrm{b}}/\rho_{\mathrm{l}}\)`],
    ],
  },

  cards: [
    {
      id: "phsfl-card-1",
      front: "Условие плавания?",
      back: "F_A = mg.",
    },
    {
      id: "phsfl-card-2",
      front: "Когда тело тонет?",
      back: "Когда плотность тела больше плотности жидкости.",
    },
    {
      id: "phsfl-card-3",
      front: "Доля погружённого объёма?",
      back: "Отношение плотности тела к плотности жидкости.",
    },
  ],

  related: ["phys-stat-hydrostatics", "phys-stat-pascal", "phys-stat-atmosphere"],
};
