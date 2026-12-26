/* ============================================================
   Тема «Движение по наклонной плоскости».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-incline",

  theory: [
    { t: "h", text: "Составляющие силы тяжести" },
    {
      t: "law",
      title: "Разложение силы тяжести",
      statement: "Силу тяжести на наклонной плоскости раскладывают на составляющую вдоль плоскости и перпендикулярную ей.",
      formula: String.raw`F_{\parallel}=mg\sin\alpha,\quad N=mg\cos\alpha`,
      conditions: "Тело на наклонной плоскости с углом α.",
      meaning: "Вдоль плоскости тело разгоняет mg sin α, а к плоскости прижимает mg cos α.",
    },
    {
      t: "formula",
      latex: String.raw`F_{\parallel}=mg\sin\alpha`,
      caption: "Составляющая вдоль плоскости",
      variables: String.raw`\(m\) — масса, \(\alpha\) — угол наклона.`,
      conditions: "Наклонная плоскость.",
      example: String.raw`\(m=2\), \(\alpha=30^\circ\), \(g=10\): \(F_{\parallel}=10\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`N=mg\cos\alpha`,
      caption: "Сила реакции опоры",
      variables: String.raw`\(N\) — реакция плоскости.`,
      conditions: "Плоскость наклонена под углом α.",
      example: String.raw`\(m=2\), \(\alpha=30^\circ\): \(N\approx17{,}3\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F_{\mathrm{fr}}=\mu mg\cos\alpha`,
      caption: "Сила трения",
      variables: String.raw`\(\mu\) — коэффициент трения.`,
      conditions: "Тело движется по плоскости.",
      example: String.raw`\(\mu=0{,}2\), \(m=2\), \(\alpha=30^\circ\): \(F_{\mathrm{fr}}\approx3{,}46\) Н.`,
    },
    { t: "h", text: "Ускорение на плоскости" },
    {
      t: "formula",
      latex: String.raw`a=g\sin\alpha`,
      caption: "Гладкая плоскость",
      variables: String.raw`\(a\) — ускорение вдоль плоскости.`,
      conditions: "Трение отсутствует.",
      example: String.raw`\(\alpha=30^\circ\), \(g=10\): \(a=5\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`a=g(\sin\alpha-\mu\cos\alpha)`,
      caption: "Движение вниз с трением",
      variables: String.raw`\(\mu\) — коэффициент трения.`,
      conditions: String.raw`Тело скользит вниз; \(\tan\alpha>\mu\).`,
      example: String.raw`\(\alpha=30^\circ\), \(\mu=0{,}2\): \(a\approx3{,}27\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`a=g(\sin\alpha+\mu\cos\alpha)`,
      caption: "Движение вверх с трением",
      variables: String.raw`\(a\) — модуль замедления.`,
      conditions: "Тело движется вверх по плоскости.",
      example: String.raw`Трение направлено вниз, замедление больше.`,
    },
    {
      t: "formula",
      latex: String.raw`F_{\mathrm{net}}=mg(\sin\alpha-\mu\cos\alpha)`,
      caption: "Равнодействующая вдоль плоскости",
      variables: String.raw`\(F_{\mathrm{net}}\) — равнодействующая.`,
      conditions: "Движение вниз с трением.",
      example: String.raw`\(m=2\), \(\alpha=30^\circ\), \(\mu=0{,}2\): \(F_{\mathrm{net}}\approx6{,}54\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{F_{\mathrm{net}}}{m}`,
      caption: "Ускорение через равнодействующую",
      variables: String.raw`\(F_{\mathrm{net}}\) — сила вдоль плоскости.`,
      conditions: "Второй закон Ньютона.",
      example: String.raw`\(F_{\mathrm{net}}=6{,}54\), \(m=2\): \(a\approx3{,}27\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\alpha=\mu`,
      caption: "Равномерное скольжение",
      variables: String.raw`\(\mu\) — коэффициент трения.`,
      conditions: "Тело движется равномерно вниз.",
      example: String.raw`\(\mu=0{,}5\): \(\alpha\approx26{,}6^\circ\).`,
    },
    {
      t: "law",
      title: "Условие равномерного скольжения",
      statement: "Тело скользит по наклонной плоскости равномерно, если тангенс угла наклона равен коэффициенту трения.",
      formula: String.raw`\tan\alpha=\mu`,
      conditions: "Движение вниз, сила трения скольжения.",
      meaning: "Сила, сдвигающая тело вдоль плоскости, уравновешена силой трения.",
    },
    {
      t: "formula",
      latex: String.raw`s=\frac{h}{\sin\alpha}`,
      caption: "Путь по наклонной плоскости",
      variables: String.raw`\(h\) — высота, \(s\) — путь вдоль плоскости.`,
      conditions: "Тело движется по наклонной плоскости.",
      example: String.raw`\(h=5\), \(\alpha=30^\circ\): \(s=10\) м.`,
    },
    { t: "h", text: "Вывод ускорения" },
    {
      t: "derivation",
      title: "Ускорение при движении вниз с трением",
      open: true,
      blocks: [
        { t: "p", text: "Ось Ox направим вдоль плоскости вниз, Oy — перпендикулярно плоскости." },
        { t: "p", text: "По оси Oy: N = mg cos α." },
        { t: "p", text: "По оси Ox: mg sin α − μN = ma." },
        { t: "formula", latex: String.raw`a=g(\sin\alpha-\mu\cos\alpha).` },
      ],
    },
    {
      t: "theorem",
      title: "Ускорение на наклонной плоскости",
      statement: String.raw`При движении вниз с трением \(a=g(\sin\alpha-\mu\cos\alpha)\).`,
      conditions: String.raw`\(\tan\alpha>\mu\), движение вниз.`,
      proof: [
        { t: "p", text: "Записывают второй закон Ньютона в проекциях на оси." },
        { t: "p", text: String.raw`\(mg\sin\alpha-\mu mg\cos\alpha=ma\).` },
        { t: "p", text: "Делят на m и получают формулу для a." },
      ],
    },
    {
      t: "svg",
      title: "Силы на наклонной плоскости",
      caption: "Сила тяжести раскладывается на составляющие вдоль плоскости и перпендикулярно ей.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Силы на наклонной плоскости">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="80,250 460,250 460,120"/>
    <rect x="230" y="155" width="60" height="40" transform="rotate(-18 260 175)"/>
    <line x1="260" y1="175" x2="260" y2="270"/>
    <line x1="260" y1="175" x2="360" y2="175"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="290">mg</text>
    <text x="365" y="180">N</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "На наклонной плоскости удобно направить оси вдоль и перпендикулярно плоскости. Тогда сила тяжести даёт две составляющие, а сила реакции опоры равна mg cos α.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем круче плоскость, тем больше сила, скатывающая тело вниз. Трение уменьшает ускорение.",
    blocks: [
      {
        t: "p",
        text: "При угле 30° без трения ускорение равно 5 м/с².",
      },
      {
        t: "p",
        text: "При наличии трения ускорение меньше: a = g(sin α − μ cos α).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело скользит по гладкой наклонной плоскости с углом \(30^\circ\) (\(g=10\ \mathrm{m/s^2}\)). Найдите ускорение.`,
      steps: [
        {
          text: String.raw`\(a=g\sin\alpha\).`,
          why: "Гладкая плоскость.",
        },
        {
          text: String.raw`\(a=10\cdot0{,}5=5\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "5 м/с²",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите составляющую силы тяжести вдоль плоскости для тела массой \(2\) кг при угле \(30^\circ\) (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(F=mg\sin\alpha\).`,
          why: "Составляющая вдоль плоскости.",
        },
        {
          text: String.raw`\(F=2\cdot10\cdot0{,}5=10\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тело скользит вниз по плоскости с углом \(30^\circ\), коэффициент трения \(0{,}2\) (\(g=10\ \mathrm{m/s^2}\)). Найдите ускорение.`,
      steps: [
        {
          text: String.raw`\(a=g(\sin\alpha-\mu\cos\alpha)\).`,
          why: "Формула с трением.",
        },
        {
          text: String.raw`\(a=10(0{,}5-0{,}2\cdot0{,}866)\approx3{,}27\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "≈3,27 м/с²",
    },
  ],

  problems: [
    {
      id: "phdi-1",
      statement: String.raw`Тело скользит по гладкой наклонной плоскости с углом \(30^\circ\) (\(g=10\ \mathrm{m/s^2}\)). Найдите ускорение.`,
      hints: [
        String.raw`\(a=g\sin\alpha\).`,
        "Ответ 5 м/с².",
      ],
      answer: "5 м/с²",
      check: ["5", "5м/с²", "5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10\cdot0{,}5=5.` },
      ],
    },
    {
      id: "phdi-2",
      statement: String.raw`Найдите составляющую силы тяжести вдоль плоскости для тела массой \(2\) кг при угле \(30^\circ\) (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(F=mg\sin\alpha\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=2\cdot10\cdot0{,}5=10.` },
      ],
    },
    {
      id: "phdi-3",
      statement: String.raw`Тело скользит по гладкой наклонной плоскости с углом \(45^\circ\) (\(g=10\ \mathrm{m/s^2}\)). Найдите ускорение.`,
      hints: [
        String.raw`\(a=g\sin45^\circ\).`,
        String.raw`\(a\approx7{,}07\) м/с².`,
      ],
      answer: "≈7,07 м/с²",
      check: ["7.07", "7,07", "7.071", "7,071"],
      solution: [
        { t: "formula", latex: String.raw`a=10\cdot\sqrt2/2\approx7{,}07.` },
      ],
    },
    {
      id: "phdi-4",
      statement: String.raw`Найдите составляющую силы тяжести вдоль плоскости для тела массой \(4\) кг при угле \(30^\circ\) (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(F=mg\sin\alpha\).`,
        "Ответ 20 Н.",
      ],
      answer: "20 Н",
      check: ["20", "20Н", "20 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=4\cdot10\cdot0{,}5=20.` },
      ],
    },
    {
      id: "phdi-5",
      statement: String.raw`Тело скользит по гладкой плоскости с углом \(90^\circ\) (\(g=10\ \mathrm{m/s^2}\)). Найдите ускорение.`,
      hints: [
        String.raw`\(a=g\sin90^\circ\).`,
        "Ответ 10 м/с².",
      ],
      answer: "10 м/с²",
      check: ["10", "10м/с²", "10 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10.` },
      ],
    },
    {
      id: "phdi-6",
      statement: String.raw`Тело скользит вниз по плоскости с углом \(30^\circ\), коэффициент трения \(0{,}2\) (\(g=10\ \mathrm{m/s^2}\)). Найдите ускорение.`,
      hints: [
        String.raw`\(a=g(\sin\alpha-\mu\cos\alpha)\).`,
        String.raw`\(a\approx3{,}27\) м/с².`,
      ],
      answer: "≈3,27 м/с²",
      check: ["3.27", "3,27", "3.268", "3,268"],
      solution: [
        { t: "formula", latex: String.raw`a\approx3{,}27.` },
      ],
    },
    {
      id: "phdi-7",
      statement: String.raw`При каком угле тело скользит по плоскости равномерно, если коэффициент трения \(0{,}5\)?`,
      hints: [
        String.raw`\(\tan\alpha=\mu\).`,
        String.raw`\(\alpha\approx26{,}6^\circ\).`,
      ],
      answer: "≈26,6°",
      check: ["26.6", "26,6", "26.56", "26,56"],
      solution: [
        { t: "formula", latex: String.raw`\alpha\approx26{,}6^\circ.` },
      ],
    },
    {
      id: "phdi-8",
      statement: String.raw`Тело скользит вниз по плоскости с углом \(30^\circ\), коэффициент трения \(0{,}5\) (\(g=10\ \mathrm{m/s^2}\)). Найдите ускорение.`,
      hints: [
        String.raw`\(a=10(0{,}5-0{,}5\cdot0{,}866)\).`,
        String.raw`\(a\approx0{,}67\) м/с².`,
      ],
      answer: "≈0,67 м/с²",
      check: ["0.67", "0,67", "0.669", "0,669"],
      solution: [
        { t: "formula", latex: String.raw`a\approx0{,}67.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают sin и cos при разложении силы тяжести.",
    "Считают, что сила реакции опоры равна mg, а не mg cos α.",
    "Забывают, что сила трения направлена против движения.",
    "При движении вверх не учитывают, что трение направлено вниз.",
    "Считают, что ускорение на наклонной плоскости всегда равно g sin α.",
    "Неверно определяют условие равномерного скольжения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Вдоль плоскости", String.raw`\(mg\sin\alpha\)`],
      ["Реакция опоры", String.raw`\(mg\cos\alpha\)`],
      ["Трение", String.raw`\(\mu mg\cos\alpha\)`],
      ["Гладкая плоскость", String.raw`\(a=g\sin\alpha\)`],
      ["Вниз с трением", String.raw`\(a=g(\sin\alpha-\mu\cos\alpha)\)`],
      ["Вверх с трением", String.raw`\(a=g(\sin\alpha+\mu\cos\alpha)\)`],
      ["Равномерное скольжение", String.raw`\(\tan\alpha=\mu\)`],
      ["Путь по плоскости", String.raw`\(s=h/\sin\alpha\)`],
    ],
  },

  cards: [
    {
      id: "phdi-card-1",
      front: "Ускорение на гладкой наклонной плоскости?",
      back: "a = g sin α.",
    },
    {
      id: "phdi-card-2",
      front: "Сила реакции опоры на наклонной плоскости?",
      back: "N = mg cos α.",
    },
    {
      id: "phdi-card-3",
      front: "Условие равномерного скольжения?",
      back: "tan α = μ.",
    },
  ],

  related: ["phys-dyn-newton", "phys-dyn-forces", "phys-kin-projectile"],
};
