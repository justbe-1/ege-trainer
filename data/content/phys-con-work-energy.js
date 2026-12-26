/* ============================================================
   Тема «Работа, мощность и энергия».
   Раздел: Законы сохранения (физика).
   ============================================================ */

export default {
  id: "phys-con-work-energy",

  theory: [
    { t: "h", text: "Работа силы" },
    {
      t: "definition",
      term: "Работа",
      text: "Физическая величина, равная произведению силы на перемещение и косинус угла между ними.",
    },
    {
      t: "law",
      title: "Работа силы",
      statement: "Работа постоянной силы равна произведению модулей силы и перемещения на косинус угла между ними.",
      formula: String.raw`A=Fs\cos\alpha`,
      conditions: "Сила постоянна.",
      meaning: "Работа положительна, если сила помогает движению, и отрицательна, если мешает.",
    },
    {
      t: "formula",
      latex: String.raw`A=Fs\cos\alpha`,
      caption: "Работа силы",
      variables: String.raw`\(F\) — сила, \(s\) — перемещение, \(\alpha\) — угол между ними.`,
      conditions: "Постоянная сила.",
      example: String.raw`\(F=10\), \(s=5\), \(\alpha=0^\circ\): \(A=50\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=Fs`,
      caption: "Сила вдоль перемещения",
      variables: String.raw`\(F\) — сила, \(s\) — путь.`,
      conditions: "Угол между силой и перемещением равен нулю.",
      example: String.raw`\(10\cdot5=50\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{J}=1\ \mathrm{N\cdot m}`,
      caption: "Единица работы",
      variables: String.raw`Джоуль — производная единица.`,
      conditions: "СИ.",
      example: String.raw`Работа силы 1 Н на пути 1 м.`,
    },
    { t: "h", text: "Мощность" },
    {
      t: "definition",
      term: "Мощность",
      text: "Работа, совершаемая за единицу времени.",
    },
    {
      t: "law",
      title: "Мощность",
      statement: "Мощность равна отношению работы ко времени её совершения.",
      formula: String.raw`P=\frac At`,
      conditions: "Равномерная работа.",
      meaning: "Мощность показывает быстроту совершения работы.",
    },
    {
      t: "formula",
      latex: String.raw`P=\frac At`,
      caption: "Мощность",
      variables: String.raw`\(A\) — работа, \(t\) — время.`,
      conditions: String.raw`\(t>0\).`,
      example: String.raw`\(100/20=5\) Вт.`,
    },
    {
      t: "formula",
      latex: String.raw`P=Fv\cos\alpha`,
      caption: "Мощность через скорость",
      variables: String.raw`\(F\) — сила, \(v\) — скорость.`,
      conditions: "Сила и скорость постоянны.",
      example: String.raw`\(F=20\), \(v=5\): \(P=100\) Вт.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{W}=1\ \mathrm{J/s}`,
      caption: "Единица мощности",
      variables: String.raw`Ватт — производная единица.`,
      conditions: "СИ.",
      example: String.raw`1 Дж за 1 с.`,
    },
    { t: "h", text: "Энергия" },
    {
      t: "definition",
      term: "Кинетическая энергия",
      text: String.raw`Энергия движения тела: \(E_k=mv^2/2\).`,
    },
    {
      t: "formula",
      latex: String.raw`E_k=\frac{mv^2}{2}`,
      caption: "Кинетическая энергия",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "Материальная точка.",
      example: String.raw`\(m=2\), \(v=3\): \(E_k=9\) Дж.`,
    },
    {
      t: "definition",
      term: "Потенциальная энергия",
      text: String.raw`Энергия взаимодействия тела с Землёй: \(E_p=mgh\).`,
    },
    {
      t: "formula",
      latex: String.raw`E_p=mgh`,
      caption: "Потенциальная энергия",
      variables: String.raw`\(h\) — высота над выбранным уровнем.`,
      conditions: "Вблизи поверхности Земли.",
      example: String.raw`\(m=2\), \(h=5\), \(g=10\): \(E_p=100\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A=\Delta E_k`,
      caption: "Теорема о кинетической энергии",
      variables: String.raw`\(\Delta E_k\) — изменение кинетической энергии.`,
      conditions: "Работа равнодействующей силы.",
      example: String.raw`Работа меняет кинетическую энергию.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{A_{\mathrm{useful}}}{A_{\mathrm{total}}}`,
      caption: "Коэффициент полезного действия",
      variables: String.raw`\(A_{\mathrm{useful}}\) — полезная работа.`,
      conditions: String.raw`\(\eta\le1\).`,
      example: String.raw`КПД часто выражают в процентах.`,
    },
    {
      t: "derivation",
      title: "Вывод теоремы о кинетической энергии",
      open: true,
      blocks: [
        { t: "p", text: String.raw`По второму закону \(F=ma\), по кинематике \(v^2-v_0^2=2as\).` },
        { t: "p", text: String.raw`Умножим кинематическое соотношение на \(m/2\):` },
        { t: "formula", latex: String.raw`\frac{mv^2}{2}-\frac{mv_0^2}{2}=mas.` },
        { t: "formula", latex: String.raw`A=Fs=mas=\Delta E_k.` },
      ],
    },
    {
      t: "theorem",
      title: "Теорема о кинетической энергии",
      statement: "Работа равнодействующей силы равна изменению кинетической энергии тела.",
      conditions: "Движение материальной точки.",
      proof: [
        { t: "p", text: String.raw`Из \(F=ma\) и \(v^2-v_0^2=2as\) получают \(Fs=mv^2/2-mv_0^2/2\).` },
        { t: "p", text: "Левая часть — работа, правая — изменение кинетической энергии." },
      ],
    },
    {
      t: "svg",
      title: "Работа силы под углом",
      caption: "Работа равна произведению силы, перемещения и косинуса угла.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Работа силы под углом">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="220" x2="500" y2="220"/>
    <rect x="170" y="120" width="80" height="60"/>
    <line x1="250" y1="150" x2="380" y2="80"/>
    <line x1="250" y1="150" x2="450" y2="150"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="370" y="75">F</text>
    <text x="400" y="175">s</text>
    <text x="300" y="120">α</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Работа, мощность и энергия связаны между собой. Работа силы равна изменению кинетической энергии, мощность показывает быстроту совершения работы, а механическая энергия делится на кинетическую и потенциальную.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Работа — это сила на путь. Мощность — как быстро совершается работа. Энергия — способность совершить работу.",
    blocks: [
      {
        t: "p",
        text: "Сила 10 Н на пути 5 м совершает работу 50 Дж.",
      },
      {
        t: "p",
        text: "Тело массой 2 кг на скорости 3 м/с имеет кинетическую энергию 9 Дж.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сила \(10\) Н перемещает тело на \(5\) м. Найдите работу.`,
      steps: [
        {
          text: String.raw`\(A=Fs\).`,
          why: "Сила вдоль перемещения.",
        },
        {
          text: String.raw`\(A=10\cdot5=50\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "50 Дж",
    },
    {
      title: "Средний пример",
      statement: String.raw`Работа \(100\) Дж совершена за \(20\) с. Найдите мощность.`,
      steps: [
        {
          text: String.raw`\(P=A/t\).`,
          why: "Определение мощности.",
        },
        {
          text: String.raw`\(P=100/20=5\) Вт.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 Вт",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тело массой \(2\) кг движется со скоростью \(3\ \mathrm{m/s}\). Найдите кинетическую энергию.`,
      steps: [
        {
          text: String.raw`\(E_k=mv^2/2\).`,
          why: "Формула кинетической энергии.",
        },
        {
          text: String.raw`\(E_k=2\cdot9/2=9\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "9 Дж",
    },
  ],

  problems: [
    {
      id: "phcw-1",
      statement: String.raw`Сила \(10\) Н перемещает тело на \(5\) м. Найдите работу.`,
      hints: [
        String.raw`\(A=Fs\).`,
        "Ответ 50 Дж.",
      ],
      answer: "50 Дж",
      check: ["50", "50Дж", "50 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=10\cdot5=50.` },
      ],
    },
    {
      id: "phcw-2",
      statement: String.raw`Работа \(100\) Дж совершена за \(20\) с. Найдите мощность.`,
      hints: [
        String.raw`\(P=A/t\).`,
        "Ответ 5 Вт.",
      ],
      answer: "5 Вт",
      check: ["5", "5Вт", "5 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=100/20=5.` },
      ],
    },
    {
      id: "phcw-3",
      statement: String.raw`Тело массой \(2\) кг движется со скоростью \(3\ \mathrm{m/s}\). Найдите кинетическую энергию.`,
      hints: [
        String.raw`\(E_k=mv^2/2\).`,
        "Ответ 9 Дж.",
      ],
      answer: "9 Дж",
      check: ["9", "9Дж", "9 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E_k=2\cdot9/2=9.` },
      ],
    },
    {
      id: "phcw-4",
      statement: String.raw`Тело массой \(2\) кг подняли на высоту \(5\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите потенциальную энергию.`,
      hints: [
        String.raw`\(E_p=mgh\).`,
        "Ответ 100 Дж.",
      ],
      answer: "100 Дж",
      check: ["100", "100Дж", "100 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E_p=2\cdot10\cdot5=100.` },
      ],
    },
    {
      id: "phcw-5",
      statement: String.raw`Сила \(20\) Н перемещает тело на \(3\) м. Найдите работу.`,
      hints: [
        String.raw`\(A=Fs\).`,
        "Ответ 60 Дж.",
      ],
      answer: "60 Дж",
      check: ["60", "60Дж", "60 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A=20\cdot3=60.` },
      ],
    },
    {
      id: "phcw-6",
      statement: String.raw`Сила \(20\) Н действует на тело, движущееся со скоростью \(5\ \mathrm{m/s}\). Найдите мощность.`,
      hints: [
        String.raw`\(P=Fv\).`,
        String.raw`\(20\cdot5=100\) Вт.`,
      ],
      answer: "100 Вт",
      check: ["100", "100Вт", "100 Вт"],
      solution: [
        { t: "formula", latex: String.raw`P=20\cdot5=100.` },
      ],
    },
    {
      id: "phcw-7",
      statement: String.raw`Тело массой \(4\) кг движется со скоростью \(5\ \mathrm{m/s}\). Найдите кинетическую энергию.`,
      hints: [
        String.raw`\(E_k=mv^2/2\).`,
        "Ответ 50 Дж.",
      ],
      answer: "50 Дж",
      check: ["50", "50Дж", "50 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E_k=4\cdot25/2=50.` },
      ],
    },
    {
      id: "phcw-8",
      statement: String.raw`Тело массой \(3\) кг подняли на высоту \(4\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите потенциальную энергию.`,
      hints: [
        String.raw`\(E_p=mgh\).`,
        "Ответ 120 Дж.",
      ],
      answer: "120 Дж",
      check: ["120", "120Дж", "120 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E_p=3\cdot10\cdot4=120.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают косинус угла между силой и перемещением.",
    "Считают, что работа всегда положительна.",
    "Путают работу и мощность.",
    "Путают кинетическую и потенциальную энергию.",
    "Не учитывают, что кинетическая энергия зависит от квадрата скорости.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Работа", String.raw`\(A=Fs\cos\alpha\)`],
      ["Мощность", String.raw`\(P=A/t\)`],
      ["Мощность через скорость", String.raw`\(P=Fv\)`],
      ["Кинетическая энергия", String.raw`\(E_k=mv^2/2\)`],
      ["Потенциальная энергия", String.raw`\(E_p=mgh\)`],
      ["Теорема о кинетической энергии", String.raw`\(A=\Delta E_k\)`],
      ["КПД", String.raw`\(\eta=A_{\mathrm{useful}}/A_{\mathrm{total}}\)`],
      ["Единицы", String.raw`\(\mathrm{J}=\mathrm{N\cdot m}\), \(\mathrm{W}=\mathrm{J/s}\)`],
    ],
  },

  cards: [
    {
      id: "phcw-card-1",
      front: "Работа?",
      back: "A = Fs cos α.",
    },
    {
      id: "phcw-card-2",
      front: "Кинетическая энергия?",
      back: "E = mv²/2.",
    },
    {
      id: "phcw-card-3",
      front: "Потенциальная энергия?",
      back: "E = mgh.",
    },
  ],

  related: ["phys-dyn-forces", "phys-con-mechanical", "phys-dc-power"],
};
