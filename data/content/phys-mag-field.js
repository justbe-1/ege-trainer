/* ============================================================
   Тема «Магнитное поле. Магнитная индукция».
   Раздел: Магнетизм (физика).
   ============================================================ */

export default {
  id: "phys-mag-field",

  theory: [
    { t: "h", text: "Магнитное поле" },
    {
      t: "definition",
      term: "Магнитное поле",
      text: "Особая форма материи, посредством которой взаимодействуют движущиеся заряды и токи.",
    },
    {
      t: "definition",
      term: "Магнитная индукция",
      text: "Силовая характеристика магнитного поля, определяющая силу, действующую на проводник с током.",
    },
    {
      t: "law",
      title: "Магнитная индукция",
      statement: "Сила, действующая на проводник с током в магнитном поле, пропорциональна индукции, силе тока и длине проводника.",
      formula: String.raw`F=BIL\sin\alpha`,
      conditions: "Проводник с током в магнитном поле.",
      meaning: "Индукция — вектор, направленный по касательной к линиям поля.",
    },
    {
      t: "formula",
      latex: String.raw`F=BIL\sin\alpha`,
      caption: "Сила на проводник с током",
      variables: String.raw`\(B\) — индукция, \(I\) — ток, \(L\) — длина, \(\alpha\) — угол между током и полем.`,
      conditions: "Проводник в поле.",
      example: String.raw`\(B=2\), \(I=3\), \(L=1\), \(\alpha=90^\circ\): \(F=6\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=BIL`,
      caption: "Поле перпендикулярно проводнику",
      variables: String.raw`\(B\) — индукция, \(I\) — ток, \(L\) — длина.`,
      conditions: String.raw`\(\alpha=90^\circ\).`,
      example: String.raw`\(2\cdot3\cdot1=6\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`B=\frac{F}{IL\sin\alpha}`,
      caption: "Индукция через силу",
      variables: String.raw`\(F\) — сила.`,
      conditions: "Проводник с током.",
      example: String.raw`\(F=6\), \(I=3\), \(L=1\): \(B=2\) Тл.`,
    },
    { t: "h", text: "Магнитный поток" },
    {
      t: "definition",
      term: "Магнитный поток",
      text: "Величина, равная произведению магнитной индукции на площадь поверхности и косинус угла между нормалью и полем.",
    },
    {
      t: "law",
      title: "Магнитный поток",
      statement: "Магнитный поток равен произведению индукции, площади и косинуса угла между нормалью и направлением поля.",
      formula: String.raw`\Phi=BS\cos\alpha`,
      conditions: "Однородное магнитное поле.",
      meaning: "Поток измеряется в веберах.",
    },
    {
      t: "formula",
      latex: String.raw`\Phi=BS\cos\alpha`,
      caption: "Магнитный поток",
      variables: String.raw`\(B\) — индукция, \(S\) — площадь, \(\alpha\) — угол.`,
      conditions: "Однородное поле.",
      example: String.raw`\(B=2\), \(S=0{,}5\), \(\alpha=0\): \(\Phi=1\) Вб.`,
    },
    {
      t: "formula",
      latex: String.raw`\Phi=BS`,
      caption: "Поле перпендикулярно площади",
      variables: String.raw`\(S\) — площадь.`,
      conditions: String.raw`\(\alpha=0\).`,
      example: String.raw`\(2\cdot0{,}5=1\) Вб.`,
    },
    {
      t: "formula",
      latex: String.raw`B=\frac{\Phi}{S\cos\alpha}`,
      caption: "Индукция через поток",
      variables: String.raw`\(\Phi\) — поток.`,
      conditions: "Однородное поле.",
      example: String.raw`\(\Phi=1\), \(S=0{,}5\): \(B=2\) Тл.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{T}=1\ \mathrm{N/(A\cdot m)}`,
      caption: "Единица индукции",
      variables: String.raw`Тесла — единица индукции.`,
      conditions: "СИ.",
      example: String.raw`Сила 1 Н на проводник 1 А длиной 1 м.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{Wb}=1\ \mathrm{T\cdot m^2}`,
      caption: "Единица потока",
      variables: String.raw`Вебер — единица магнитного потока.`,
      conditions: "СИ.",
      example: String.raw`Поток поля 1 Тл через 1 м².`,
    },
    {
      t: "formula",
      latex: String.raw`B=\mu_0 nI`,
      caption: "Поле соленоида",
      variables: String.raw`\(n\) — число витков на единицу длины.`,
      conditions: "Длинный соленоид.",
      example: String.raw`Поле внутри соленоида.`,
    },
    {
      t: "formula",
      latex: String.raw`B=\frac{\mu_0I}{2\pi r}`,
      caption: "Поле прямого провода",
      variables: String.raw`\(r\) — расстояние до провода.`,
      conditions: "Бесконечный прямой провод.",
      example: String.raw`Поле вокруг провода с током.`,
    },
    {
      t: "derivation",
      title: "Магнитный поток",
      open: true,
      blocks: [
        { t: "p", text: "Поток поля через площадку равен BS cos α." },
        { t: "p", text: "Косинус учитывает наклон площадки." },
        { t: "formula", latex: String.raw`\Phi=BS\cos\alpha.` },
      ],
    },
    {
      t: "theorem",
      title: "Магнитный поток",
      statement: String.raw`\(\Phi=BS\cos\alpha\).`,
      conditions: "Однородное поле.",
      proof: [
        { t: "p", text: "Поток пропорционален индукции и площади." },
        { t: "p", text: "При наклоне площадки учитывается косинус угла." },
      ],
    },
    {
      t: "svg",
      title: "Магнитное поле",
      caption: "Линии магнитной индукции показывают направление поля.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Магнитное поле">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="100" y1="80" x2="460" y2="80"/>
    <line x1="100" y1="140" x2="460" y2="140"/>
    <line x1="100" y1="200" x2="460" y2="200"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="470" y="85">B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Магнитная индукция — силовая характеристика поля. Магнитный поток через площадку равен BS cos α и измеряется в веберах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Магнитное поле действует на проводник с током. Индукция показывает силу поля.",
    blocks: [
      {
        t: "p",
        text: "Сила на проводник: F = BIL sin α.",
      },
      {
        t: "p",
        text: "Магнитный поток: Φ = BS cos α.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Индукция \(2\) Тл, ток \(3\) А, длина \(1\) м, поле перпендикулярно проводнику. Найдите силу.`,
      steps: [
        {
          text: String.raw`\(F=BIL\).`,
          why: "Сила на проводник.",
        },
        {
          text: String.raw`\(F=2\cdot3\cdot1=6\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "6 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Индукция \(2\) Тл, площадь \(0{,}5\) м², поле перпендикулярно площади. Найдите магнитный поток.`,
      steps: [
        {
          text: String.raw`\(\Phi=BS\).`,
          why: "Формула магнитного потока.",
        },
        {
          text: String.raw`\(\Phi=2\cdot0{,}5=1\) Вб.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 Вб",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Сила \(6\) Н, ток \(3\) А, длина \(1\) м, поле перпендикулярно проводнику. Найдите индукцию.`,
      steps: [
        {
          text: String.raw`\(B=F/(IL)\).`,
          why: "Формула индукции.",
        },
        {
          text: String.raw`\(B=6/(3\cdot1)=2\) Тл.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 Тл",
    },
  ],

  problems: [
    {
      id: "phmagf-1",
      statement: String.raw`Индукция \(2\) Тл, ток \(3\) А, длина \(1\) м, поле перпендикулярно проводнику. Найдите силу.`,
      hints: [
        String.raw`\(F=BIL\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=6.` },
      ],
    },
    {
      id: "phmagf-2",
      statement: String.raw`Индукция \(2\) Тл, площадь \(0{,}5\) м², поле перпендикулярно площади. Найдите магнитный поток.`,
      hints: [
        String.raw`\(\Phi=BS\).`,
        "Ответ 1 Вб.",
      ],
      answer: "1 Вб",
      check: ["1", "1Вб", "1 Вб"],
      solution: [
        { t: "formula", latex: String.raw`\Phi=1.` },
      ],
    },
    {
      id: "phmagf-3",
      statement: String.raw`Сила \(6\) Н, ток \(3\) А, длина \(1\) м, поле перпендикулярно проводнику. Найдите индукцию.`,
      hints: [
        String.raw`\(B=F/(IL)\).`,
        "Ответ 2 Тл.",
      ],
      answer: "2 Тл",
      check: ["2", "2Тл", "2 Тл"],
      solution: [
        { t: "formula", latex: String.raw`B=2.` },
      ],
    },
    {
      id: "phmagf-4",
      statement: String.raw`Индукция \(0{,}5\) Тл, ток \(4\) А, длина \(2\) м. Найдите силу.`,
      hints: [
        String.raw`\(F=0{,}5\cdot4\cdot2\).`,
        "Ответ 4 Н.",
      ],
      answer: "4 Н",
      check: ["4", "4Н", "4 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=4.` },
      ],
    },
    {
      id: "phmagf-5",
      statement: String.raw`Индукция \(5\) Тл, площадь \(0{,}1\) м². Найдите магнитный поток.`,
      hints: [
        String.raw`\(\Phi=5\cdot0{,}1\).`,
        "Ответ 0,5 Вб.",
      ],
      answer: "0,5 Вб",
      check: ["0.5", "0,5", "0.5Вб", "0,5 Вб"],
      solution: [
        { t: "formula", latex: String.raw`\Phi=0{,}5.` },
      ],
    },
    {
      id: "phmagf-6",
      statement: String.raw`Магнитный поток \(0{,}5\) Вб, площадь \(0{,}5\) м². Найдите индукцию.`,
      hints: [
        String.raw`\(B=\Phi/S\).`,
        "Ответ 1 Тл.",
      ],
      answer: "1 Тл",
      check: ["1", "1Тл", "1 Тл"],
      solution: [
        { t: "formula", latex: String.raw`B=1.` },
      ],
    },
    {
      id: "phmagf-7",
      statement: String.raw`Индукция \(2\) Тл, площадь \(0{,}5\) м², угол \(60^\circ\). Найдите магнитный поток.`,
      hints: [
        String.raw`\(\Phi=BS\cos60^\circ\).`,
        "Ответ 0,5 Вб.",
      ],
      answer: "0,5 Вб",
      check: ["0.5", "0,5", "0.5Вб", "0,5 Вб"],
      solution: [
        { t: "formula", latex: String.raw`\Phi=0{,}5.` },
      ],
    },
    {
      id: "phmagf-8",
      statement: String.raw`Индукция \(1\) Тл, ток \(2\) А, длина \(3\) м. Найдите силу.`,
      hints: [
        String.raw`\(F=1\cdot2\cdot3\).`,
        "Ответ 6 Н.",
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=6.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают магнитную индукцию и магнитный поток.",
    "Забывают синус угла между током и полем.",
    "Не учитывают угол между нормалью и полем.",
    "Путают единицы измерения.",
    "Считают, что поле действует на неподвижный заряд.",
    "Ошибаются в направлении линий поля.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сила на проводник", String.raw`\(F=BIL\sin\alpha\)`],
      ["Перпендикулярно", String.raw`\(F=BIL\)`],
      ["Индукция", String.raw`\(B=F/(IL\sin\alpha)\)`],
      ["Магнитный поток", String.raw`\(\Phi=BS\cos\alpha\)`],
      ["Перпендикулярно площади", String.raw`\(\Phi=BS\)`],
      ["Индукция через поток", String.raw`\(B=\Phi/(S\cos\alpha)\)`],
      ["Соленоид", String.raw`\(B=\mu_0 nI\)`],
      ["Прямой провод", String.raw`\(B=\mu_0I/(2\pi r)\)`],
    ],
  },

  cards: [
    {
      id: "phmagf-card-1",
      front: "Магнитная индукция?",
      back: "Силовая характеристика магнитного поля.",
    },
    {
      id: "phmagf-card-2",
      front: "Сила на проводник?",
      back: "F = BIL sin α.",
    },
    {
      id: "phmagf-card-3",
      front: "Магнитный поток?",
      back: "Φ = BS cos α.",
    },
  ],

  related: ["phys-mag-ampere", "phys-mag-lorentz", "phys-emi-faraday"],
};
