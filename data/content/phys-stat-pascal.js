/* ============================================================
   Тема «Закон Паскаля. Сообщающиеся сосуды».
   Раздел: Статика и гидростатика (физика).
   ============================================================ */

export default {
  id: "phys-stat-pascal",

  theory: [
    { t: "h", text: "Закон Паскаля" },
    {
      t: "definition",
      term: "Закон Паскаля",
      text: "Давление, производимое на жидкость или газ, передаётся в любую точку жидкости или газа одинаково по всем направлениям.",
    },
    {
      t: "law",
      title: "Закон Паскаля",
      statement: "Давление, приложенное к жидкости или газу, передаётся без изменения по всем направлениям.",
      formula: String.raw`p_1=p_2`,
      conditions: "Жидкость или газ в покое.",
      meaning: "Давление не зависит от ориентации поверхности.",
    },
    {
      t: "formula",
      latex: String.raw`p_1=p_2`,
      caption: "Равенство давлений",
      variables: String.raw`\(p_1,p_2\) — давления в разных точках.`,
      conditions: "Закон Паскаля.",
      example: String.raw`Давление передаётся одинаково.`,
    },
    { t: "h", text: "Гидравлический пресс" },
    {
      t: "definition",
      term: "Гидравлический пресс",
      text: "Устройство, в котором давление жидкости передаётся от малого поршня к большому.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{F_1}{S_1}=\frac{F_2}{S_2}`,
      caption: "Давление в прессе",
      variables: String.raw`\(F_i\) — силы, \(S_i\) — площади поршней.`,
      conditions: "Замкнутая жидкость.",
      example: String.raw`\(F_1=20\), \(S_1=10\), \(S_2=100\): \(F_2=200\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F_2=F_1\frac{S_2}{S_1}`,
      caption: "Сила на большом поршне",
      variables: String.raw`\(S_2>S_1\).`,
      conditions: "Гидравлический пресс.",
      example: String.raw`\(20\cdot100/10=200\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{S_2}{S_1}`,
      caption: "Выигрыш в силе",
      variables: String.raw`\(k\) — отношение площадей.`,
      conditions: "Гидравлический пресс.",
      example: String.raw`\(S_2/S_1=10\): выигрыш в 10 раз.`,
    },
    {
      t: "formula",
      latex: String.raw`F_1s_1=F_2s_2`,
      caption: "Золотое правило механики",
      variables: String.raw`\(s_i\) — перемещения поршней.`,
      conditions: "Идеальный пресс.",
      example: String.raw`Выигрыш в силе не даёт выигрыша в работе.`,
    },
    {
      t: "formula",
      latex: String.raw`s_2=s_1\frac{S_1}{S_2}`,
      caption: "Перемещение большого поршня",
      variables: String.raw`\(s_1\) — перемещение малого поршня.`,
      conditions: "Несжимаемая жидкость.",
      example: String.raw`Большой поршень движется меньше.`,
    },
    { t: "h", text: "Сообщающиеся сосуды" },
    {
      t: "law",
      title: "Сообщающиеся сосуды",
      statement: "В сообщающихся сосудах однородная жидкость устанавливается на одном уровне.",
      formula: String.raw`h_1=h_2`,
      conditions: "Одна и та же жидкость.",
      meaning: "Давление на одном уровне одинаково.",
    },
    {
      t: "formula",
      latex: String.raw`h_1=h_2`,
      caption: "Однородная жидкость",
      variables: String.raw`\(h_1,h_2\) — высоты столбов.`,
      conditions: "Сообщающиеся сосуды.",
      example: String.raw`Уровни одинаковы.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho_1h_1=\rho_2h_2`,
      caption: "Разные жидкости",
      variables: String.raw`\(\rho_i\) — плотности, \(h_i\) — высоты.`,
      conditions: "Сообщающиеся сосуды с разными жидкостями.",
      example: String.raw`Вода и масло.`,
    },
    {
      t: "formula",
      latex: String.raw`h_2=h_1\frac{\rho_1}{\rho_2}`,
      caption: "Высота второй жидкости",
      variables: String.raw`\(\rho_1,\rho_2\) — плотности.`,
      conditions: "Равные давления на уровне границы.",
      example: String.raw`\(1000\cdot0{,}2=800\cdot h_2\): \(h_2=0{,}25\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\rho gh`,
      caption: "Давление столба",
      variables: String.raw`\(h\) — высота столба.`,
      conditions: "Жидкость в покое.",
      example: String.raw`Давление на дне сосуда.`,
    },
    {
      t: "derivation",
      title: "Вывод формулы гидравлического пресса",
      open: true,
      blocks: [
        { t: "p", text: "По закону Паскаля давление в жидкости одинаково." },
        { t: "formula", latex: String.raw`p_1=p_2.` },
        { t: "p", text: "Давление равно силе, делённой на площадь:" },
        { t: "formula", latex: String.raw`\frac{F_1}{S_1}=\frac{F_2}{S_2}.` },
        { t: "formula", latex: String.raw`F_2=F_1\frac{S_2}{S_1}.` },
      ],
    },
    {
      t: "theorem",
      title: "Гидравлический пресс",
      statement: String.raw`Выигрыш в силе равен отношению площадей поршней: \(F_2/F_1=S_2/S_1\).`,
      conditions: "Замкнутая несжимаемая жидкость.",
      proof: [
        { t: "p", text: "Давление жидкости одинаково в обеих частях пресса." },
        { t: "p", text: String.raw`Отсюда \(F_1/S_1=F_2/S_2\).` },
        { t: "p", text: "Выражаем отношение сил." },
      ],
    },
    {
      t: "svg",
      title: "Сообщающиеся сосуды",
      caption: "В сообщающихся сосудах однородная жидкость стоит на одном уровне.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сообщающиеся сосуды">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <path d="M 120 60 L 120 220 L 440 220 L 440 60"/>
    <line x1="120" y1="130" x2="440" y2="130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="100" y="50">A</text>
    <text x="440" y="50">B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Закон Паскаля лежит в основе гидравлического пресса. В сообщающихся сосудах однородная жидкость устанавливается на одном уровне, а разные жидкости — на высотах, обратно пропорциональных плотностям.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Давление в жидкости передаётся во все стороны одинаково. Поэтому в сообщающихся сосудах уровень одинаков.",
    blocks: [
      {
        t: "p",
        text: "На малый поршень действует сила, а большой поршень получает силу во столько раз больше, во сколько его площадь больше.",
      },
      {
        t: "p",
        text: "Выигрыш в силе не даёт выигрыша в работе.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Площади поршней \(S_1=10\ \mathrm{cm^2}\) и \(S_2=100\ \mathrm{cm^2}\), сила на малом поршне \(F_1=20\) Н. Найдите силу на большом поршне.`,
      steps: [
        {
          text: String.raw`\(F_2=F_1S_2/S_1\).`,
          why: "Формула гидравлического пресса.",
        },
        {
          text: String.raw`\(F_2=20\cdot100/10=200\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "200 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Плотности жидкостей \(1000\) и \(800\ \mathrm{kg/m^3}\), высота столба первой \(0{,}2\) м. Найдите высоту второй.`,
      steps: [
        {
          text: String.raw`\(\rho_1h_1=\rho_2h_2\).`,
          why: "Равные давления на границе.",
        },
        {
          text: String.raw`\(h_2=1000\cdot0{,}2/800=0{,}25\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,25 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Площади поршней относятся как \(1:10\), сила на малом поршне \(100\) Н. Найдите силу на большом.`,
      steps: [
        {
          text: String.raw`\(F_2=F_1\cdot10\).`,
          why: "Выигрыш в силе.",
        },
        {
          text: String.raw`\(F_2=1000\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "1000 Н",
    },
  ],

  problems: [
    {
      id: "phsp-1",
      statement: String.raw`Площади поршней \(S_1=10\ \mathrm{cm^2}\) и \(S_2=100\ \mathrm{cm^2}\), сила на малом поршне \(F_1=20\) Н. Найдите силу на большом поршне.`,
      hints: [
        String.raw`\(F_2=F_1S_2/S_1\).`,
        "Ответ 200 Н.",
      ],
      answer: "200 Н",
      check: ["200", "200Н", "200 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=200.` },
      ],
    },
    {
      id: "phsp-2",
      statement: String.raw`Площади поршней \(S_1=5\ \mathrm{cm^2}\) и \(S_2=50\ \mathrm{cm^2}\), сила на малом поршне \(F_1=10\) Н. Найдите силу на большом поршне.`,
      hints: [
        String.raw`\(F_2=10\cdot50/5\).`,
        "Ответ 100 Н.",
      ],
      answer: "100 Н",
      check: ["100", "100Н", "100 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=100.` },
      ],
    },
    {
      id: "phsp-3",
      statement: String.raw`Площади поршней равны \(S_1\) и \(S_2\), причём \(S_2=100S_1\). Найдите выигрыш в силе.`,
      hints: [
        String.raw`\(k=S_2/S_1\).`,
        "Ответ 100.",
      ],
      answer: "100",
      check: ["100"],
      solution: [
        { t: "formula", latex: String.raw`k=100.` },
      ],
    },
    {
      id: "phsp-4",
      statement: String.raw`Плотности жидкостей \(1000\) и \(800\ \mathrm{kg/m^3}\), высота столба первой \(0{,}2\) м. Найдите высоту второй.`,
      hints: [
        String.raw`\(\rho_1h_1=\rho_2h_2\).`,
        String.raw`\(h_2=1000\cdot0{,}2/800\).`,
      ],
      answer: "0,25 м",
      check: ["0.25", "0,25", "0.25м", "0,25 м"],
      solution: [
        { t: "formula", latex: String.raw`h_2=0{,}25.` },
      ],
    },
    {
      id: "phsp-5",
      statement: "В сообщающихся сосудах находится однородная жидкость. Что можно сказать о её уровнях?",
      hints: [
        "Они одинаковы.",
        "Уровни равны.",
      ],
      answer: "Уровни равны",
      check: ["одинаковые", "равны", "уровни равны", "на одном уровне"],
      solution: [
        { t: "p", text: "Уровни одинаковы." },
      ],
    },
    {
      id: "phsp-6",
      statement: String.raw`Сила на малом поршне \(100\) Н, \(S_1=0{,}01\ \mathrm{m^2}\), \(S_2=0{,}5\ \mathrm{m^2}\). Найдите силу на большом поршне.`,
      hints: [
        String.raw`\(F_2=F_1S_2/S_1\).`,
        String.raw`\(100\cdot0{,}5/0{,}01=5000\).`,
      ],
      answer: "5000 Н",
      check: ["5000", "5000Н", "5000 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=5000.` },
      ],
    },
    {
      id: "phsp-7",
      statement: String.raw`Давление жидкости \(2000\) Па, плотность \(1000\ \mathrm{kg/m^3}\). Найдите высоту столба (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(p=\rho gh\).`,
        String.raw`\(h=p/(\rho g)=0{,}2\) м.`,
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`h=0{,}2.` },
      ],
    },
    {
      id: "phsp-8",
      statement: String.raw`Площади поршней относятся как \(1:20\), сила на малом поршне \(50\) Н. Найдите силу на большом.`,
      hints: [
        String.raw`\(F_2=50\cdot20\).`,
        "Ответ 1000 Н.",
      ],
      answer: "1000 Н",
      check: ["1000", "1000Н", "1000 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_2=1000.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что давление передаётся только в направлении силы.",
    "Путают площади поршней и силы.",
    "Забывают, что в сообщающихся сосудах уровень одинаков только для однородной жидкости.",
    "Неверно применяют формулу давления столба.",
    "Считают, что гидравлический пресс даёт выигрыш в работе.",
    "Ошибаются в переводе единиц площади.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Паскаля", String.raw`\(p_1=p_2\)`],
      ["Пресс", String.raw`\(F_1/S_1=F_2/S_2\)`],
      ["Сила на большом поршне", String.raw`\(F_2=F_1S_2/S_1\)`],
      ["Выигрыш в силе", String.raw`\(k=S_2/S_1\)`],
      ["Работа", String.raw`\(F_1s_1=F_2s_2\)`],
      ["Сообщающиеся сосуды", String.raw`\(h_1=h_2\)`],
      ["Разные жидкости", String.raw`\(\rho_1h_1=\rho_2h_2\)`],
      ["Давление столба", String.raw`\(p=\rho gh\)`],
    ],
  },

  cards: [
    {
      id: "phsp-card-1",
      front: "Закон Паскаля?",
      back: "Давление передаётся одинаково во все стороны.",
    },
    {
      id: "phsp-card-2",
      front: "Формула гидравлического пресса?",
      back: "F₁/S₁ = F₂/S₂.",
    },
    {
      id: "phsp-card-3",
      front: "Сообщающиеся сосуды с однородной жидкостью?",
      back: "Уровни одинаковы.",
    },
  ],

  related: ["phys-stat-hydrostatics", "phys-stat-atmosphere", "phys-stat-floating"],
};
