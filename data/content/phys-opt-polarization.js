/* ============================================================
   Тема «Поляризация света».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-polarization",

  theory: [
    { t: "h", text: "Поляризация света" },
    {
      t: "definition",
      term: "Поляризация света",
      text: "Явление, при котором колебания вектора напряжённости электрического поля упорядочены в одном направлении.",
    },
    {
      t: "definition",
      term: "Естественный свет",
      text: "Свет, в котором колебания вектора напряжённости происходят во всех направлениях, перпендикулярных направлению распространения.",
    },
    {
      t: "definition",
      term: "Поляризованный свет",
      text: "Свет, в котором колебания вектора напряжённости происходят в одной плоскости.",
    },
    {
      t: "law",
      title: "Поляризация",
      statement: "Свет является поперечной волной, поэтому может быть поляризован.",
      formula: String.raw`I=I_0\cos^2\alpha`,
      conditions: "Прохождение через поляризатор.",
      meaning: "Интенсивность зависит от угла между плоскостями поляризатора и анализатора.",
    },
    {
      t: "formula",
      latex: String.raw`I=I_0\cos^2\alpha`,
      caption: "Закон Малюса",
      variables: String.raw`\(I_0\) — интенсивность падающего света, \(\alpha\) — угол.`,
      conditions: "Поляризованный свет.",
      example: String.raw`\(I_0=100\), \(\alpha=60^\circ\): \(I=25\).`,
    },
    {
      t: "formula",
      latex: String.raw`I_0=\frac{I}{\cos^2\alpha}`,
      caption: "Интенсивность падающего света",
      variables: String.raw`\(I\) — прошедшая интенсивность.`,
      conditions: "Закон Малюса.",
      example: String.raw`\(I=50\), \(\alpha=45^\circ\): \(I_0=100\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\alpha=\sqrt{\frac{I}{I_0}}`,
      caption: "Угол",
      variables: String.raw`\(\alpha\) — угол между плоскостями.`,
      conditions: "Закон Малюса.",
      example: String.raw`\(I=25\), \(I_0=100\): \(\cos\alpha=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`I=\frac{I_0}{2}`,
      caption: "Естественный свет через поляризатор",
      variables: String.raw`\(I_0\) — интенсивность естественного света.`,
      conditions: "Первый поляризатор.",
      example: String.raw`Половина интенсивности.`,
    },
    {
      t: "formula",
      latex: String.raw`I_0=2I`,
      caption: "Интенсивность естественного света",
      variables: String.raw`\(I\) — прошедшая интенсивность.`,
      conditions: "Первый поляризатор.",
      example: String.raw`\(I=50\): \(I_0=100\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\alpha_B=n`,
      caption: "Закон Брюстера",
      variables: String.raw`\(\alpha_B\) — угол Брюстера, \(n\) — показатель преломления.`,
      conditions: "Отражение от диэлектрика.",
      example: String.raw`\(n=1{,}5\): \(\alpha_B\approx56^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`n=\tan\alpha_B`,
      caption: "Показатель через угол Брюстера",
      variables: String.raw`\(\alpha_B\) — угол Брюстера.`,
      conditions: "Отражение от диэлектрика.",
      example: String.raw`\(n=\tan\alpha_B\).`,
    },
    {
      t: "formula",
      latex: String.raw`I=I_0`,
      caption: "Плоскости совпадают",
      variables: String.raw`\(I\) — прошедшая интенсивность.`,
      conditions: String.raw`\(\alpha=0\).`,
      example: String.raw`Свет проходит полностью.`,
    },
    {
      t: "formula",
      latex: String.raw`I=0`,
      caption: "Плоскости перпендикулярны",
      variables: String.raw`\(I\) — прошедшая интенсивность.`,
      conditions: String.raw`\(\alpha=90^\circ\).`,
      example: String.raw`Свет не проходит.`,
    },
    {
      t: "formula",
      latex: String.raw`E=E_0\cos\alpha`,
      caption: "Амплитуда после поляризатора",
      variables: String.raw`\(E_0\) — амплитуда падающей волны.`,
      conditions: "Поляризатор.",
      example: String.raw`Интенсивность пропорциональна квадрату амплитуды.`,
    },
    {
      t: "law",
      title: "Закон Малюса",
      statement: "Интенсивность поляризованного света после анализатора пропорциональна квадрату косинуса угла между плоскостями поляризатора и анализатора.",
      formula: String.raw`I=I_0\cos^2\alpha`,
      conditions: "Поляризованный свет.",
      meaning: "При скрещённых поляризаторах свет не проходит.",
    },
    {
      t: "derivation",
      title: "Закон Малюса",
      open: true,
      blocks: [
        { t: "p", text: "Амплитуда после поляризатора: E = E₀ cos α." },
        { t: "p", text: "Интенсивность пропорциональна квадрату амплитуды." },
        { t: "formula", latex: String.raw`I=I_0\cos^2\alpha.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон Малюса",
      statement: String.raw`\(I=I_0\cos^2\alpha\).`,
      conditions: "Поляризованный свет.",
      proof: [
        { t: "p", text: "Амплитуда прошедшей волны равна проекции на ось анализатора." },
        { t: "p", text: "Интенсивность пропорциональна квадрату амплитуды." },
      ],
    },
    {
      t: "svg",
      title: "Поляризация света",
      caption: "При скрещённых поляризаторах свет не проходит.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Поляризация света">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="220" y2="140"/>
    <rect x="220" y="100" width="40" height="80"/>
    <rect x="320" y="100" width="40" height="80"/>
    <line x1="360" y1="140" x2="480" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="220" y="95">поляризатор</text>
    <text x="320" y="95">анализатор</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Поляризация подтверждает поперечность световых волн. Закон Малюса связывает интенсивность прошедшего света с углом между плоскостями поляризатора и анализатора.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Поляризатор пропускает колебания только в одном направлении.",
    blocks: [
      {
        t: "p",
        text: "Естественный свет после поляризатора теряет половину интенсивности.",
      },
      {
        t: "p",
        text: "При скрещённых поляризаторах свет не проходит.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Интенсивность поляризованного света \(100\), угол между плоскостями \(60^\circ\). Найдите интенсивность после анализатора.`,
      steps: [
        {
          text: String.raw`\(I=I_0\cos^2\alpha\).`,
          why: "Закон Малюса.",
        },
        {
          text: String.raw`\(I=100\cdot(0{,}5)^2=25\).`,
          why: "Вычисление.",
        },
      ],
      answer: "25",
    },
    {
      title: "Средний пример",
      statement: String.raw`Интенсивность \(100\), угол \(45^\circ\). Найдите интенсивность после анализатора.`,
      steps: [
        {
          text: String.raw`\(I=100\cdot\cos^2 45^\circ\).`,
          why: "Закон Малюса.",
        },
        {
          text: String.raw`\(I=50\).`,
          why: "Вычисление.",
        },
      ],
      answer: "50",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Интенсивность \(100\), угол \(0^\circ\). Найдите интенсивность после анализатора.`,
      steps: [
        {
          text: String.raw`\(I=I_0\cos^2 0^\circ\).`,
          why: "Закон Малюса.",
        },
        {
          text: String.raw`\(I=100\).`,
          why: "Вычисление.",
        },
      ],
      answer: "100",
    },
  ],

  problems: [
    {
      id: "phpol-1",
      statement: String.raw`Интенсивность поляризованного света \(100\), угол между плоскостями \(60^\circ\). Найдите интенсивность после анализатора.`,
      hints: [
        String.raw`\(I=I_0\cos^2\alpha\).`,
        "Ответ 25.",
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`I=25.` },
      ],
    },
    {
      id: "phpol-2",
      statement: String.raw`Интенсивность \(100\), угол \(45^\circ\). Найдите интенсивность после анализатора.`,
      hints: [
        String.raw`\(100\cdot\cos^2 45^\circ\).`,
        "Ответ 50.",
      ],
      answer: "50",
      check: ["50"],
      solution: [
        { t: "formula", latex: String.raw`I=50.` },
      ],
    },
    {
      id: "phpol-3",
      statement: String.raw`Интенсивность \(100\), угол \(0^\circ\). Найдите интенсивность после анализатора.`,
      hints: [
        String.raw`\(\cos^2 0^\circ=1\).`,
        "Ответ 100.",
      ],
      answer: "100",
      check: ["100"],
      solution: [
        { t: "formula", latex: String.raw`I=100.` },
      ],
    },
    {
      id: "phpol-4",
      statement: String.raw`Интенсивность \(100\), угол \(30^\circ\). Найдите интенсивность после анализатора.`,
      hints: [
        String.raw`\(\cos^2 30^\circ=0{,}75\).`,
        "Ответ 75.",
      ],
      answer: "75",
      check: ["75"],
      solution: [
        { t: "formula", latex: String.raw`I=75.` },
      ],
    },
    {
      id: "phpol-5",
      statement: String.raw`Интенсивность после анализатора \(50\), угол \(45^\circ\). Найдите начальную интенсивность.`,
      hints: [
        String.raw`\(I_0=I/\cos^2\alpha\).`,
        "Ответ 100.",
      ],
      answer: "100",
      check: ["100"],
      solution: [
        { t: "formula", latex: String.raw`I_0=100.` },
      ],
    },
    {
      id: "phpol-6",
      statement: String.raw`Интенсивность естественного света \(100\). Найдите интенсивность после первого поляризатора.`,
      hints: [
        String.raw`\(I=I_0/2\).`,
        "Ответ 50.",
      ],
      answer: "50",
      check: ["50"],
      solution: [
        { t: "formula", latex: String.raw`I=50.` },
      ],
    },
    {
      id: "phpol-7",
      statement: String.raw`Интенсивность \(80\), угол \(30^\circ\). Найдите интенсивность после анализатора.`,
      hints: [
        String.raw`\(80\cdot0{,}75\).`,
        "Ответ 60.",
      ],
      answer: "60",
      check: ["60"],
      solution: [
        { t: "formula", latex: String.raw`I=60.` },
      ],
    },
    {
      id: "phpol-8",
      statement: String.raw`Интенсивность \(100\), угол \(90^\circ\). Найдите интенсивность после анализатора.`,
      hints: [
        String.raw`\(\cos 90^\circ=0\).`,
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`I=0.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что естественный свет полностью проходит через поляризатор.",
    "Забывают возвести косинус в квадрат.",
    "Путают угол между плоскостями поляризатора и анализатора с углом падения.",
    "Считают, что поляризация возможна для продольных волн.",
    "Путают закон Малюса и закон Брюстера.",
    "Ошибаются в единицах измерения интенсивности.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Малюса", String.raw`\(I=I_0\cos^2\alpha\)`],
      ["Начальная интенсивность", String.raw`\(I_0=I/\cos^2\alpha\)`],
      ["Угол", String.raw`\(\cos\alpha=\sqrt{I/I_0}\)`],
      ["Естественный свет", String.raw`\(I=I_0/2\)`],
      ["Начальная интенсивность", String.raw`\(I_0=2I\)`],
      ["Закон Брюстера", String.raw`\(\tan\alpha_B=n\)`],
      ["Показатель", String.raw`\(n=\tan\alpha_B\)`],
      ["Амплитуда", String.raw`\(E=E_0\cos\alpha\)`],
    ],
  },

  cards: [
    {
      id: "phpol-card-1",
      front: "Закон Малюса?",
      back: "I = I₀ cos²α.",
    },
    {
      id: "phpol-card-2",
      front: "Естественный свет через поляризатор?",
      back: "I = I₀/2.",
    },
    {
      id: "phpol-card-3",
      front: "Поляризация света доказывает?",
      back: "Поперечность световых волн.",
    },
  ],

  related: ["phys-opt-dispersion", "phys-opt-interference", "phys-opt-reflection"],
};
