/* ============================================================
   Тема «Отражение и преломление света».
   Раздел: Оптика (физика).
   ============================================================ */

export default {
  id: "phys-opt-reflection",

  theory: [
    { t: "h", text: "Закон отражения" },
    {
      t: "law",
      title: "Закон отражения",
      statement: "Луч падающий, луч отражённый и перпендикуляр к поверхности в точке падения лежат в одной плоскости; угол падения равен углу отражения.",
      formula: String.raw`\alpha=\gamma`,
      conditions: "Отражение света.",
      meaning: "Угол отражения равен углу падения.",
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\gamma`,
      caption: "Закон отражения",
      variables: String.raw`\(\alpha\) — угол падения, \(\gamma\) — угол отражения.`,
      conditions: "Отражение.",
      example: String.raw`\(\alpha=30^\circ\): \(\gamma=30^\circ\).`,
    },
    { t: "h", text: "Закон преломления" },
    {
      t: "law",
      title: "Закон преломления",
      statement: "Отношение синуса угла падения к синусу угла преломления равно относительному показателю преломления.",
      formula: String.raw`\frac{\sin\alpha}{\sin\beta}=n`,
      conditions: "Преломление света.",
      meaning: "При переходе в более плотную среду луч отклоняется к нормали.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{\sin\alpha}{\sin\beta}=n`,
      caption: "Закон Снеллиуса",
      variables: String.raw`\(\alpha\) — угол падения, \(\beta\) — угол преломления.`,
      conditions: "Преломление.",
      example: String.raw`\(\sin\alpha=0{,}6\), \(n=1{,}5\): \(\sin\beta=0{,}4\).`,
    },
    {
      t: "formula",
      latex: String.raw`n_{21}=\frac{n_2}{n_1}`,
      caption: "Относительный показатель",
      variables: String.raw`\(n_1,n_2\) — абсолютные показатели.`,
      conditions: "Преломление.",
      example: String.raw`Вода — стекло.`,
    },
    {
      t: "formula",
      latex: String.raw`n=\frac cv`,
      caption: "Абсолютный показатель",
      variables: String.raw`\(c\) — скорость света в вакууме, \(v\) — скорость в среде.`,
      conditions: "Среда.",
      example: String.raw`\(n=1{,}5\): \(v=2\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac cn`,
      caption: "Скорость света в среде",
      variables: String.raw`\(n\) — показатель преломления.`,
      conditions: "Среда.",
      example: String.raw`\(3\cdot10^8/1{,}5=2\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{\sin\alpha}{\sin\beta}=\frac{v_1}{v_2}`,
      caption: "Через скорости",
      variables: String.raw`\(v_1,v_2\) — скорости в средах.`,
      conditions: "Преломление.",
      example: String.raw`Скорость в среде.`,
    },
    {
      t: "formula",
      latex: String.raw`n_{21}=\frac{\sin\alpha}{\sin\beta}`,
      caption: "Относительный показатель через углы",
      variables: String.raw`\(\alpha\) — угол падения.`,
      conditions: "Преломление.",
      example: String.raw`\(\sin30^\circ/\sin20^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac{\lambda_0}{n}`,
      caption: "Длина волны в среде",
      variables: String.raw`\(\lambda_0\) — длина волны в вакууме.`,
      conditions: "Среда.",
      example: String.raw`Длина волны уменьшается.`,
    },
    {
      t: "formula",
      latex: String.raw`n=\frac{\lambda_0}{\lambda}`,
      caption: "Показатель через длины волн",
      variables: String.raw`\(\lambda\) — длина волны в среде.`,
      conditions: "Среда.",
      example: String.raw`\(n=\lambda_0/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\beta=\frac{\sin\alpha}{n}`,
      caption: "Синус угла преломления",
      variables: String.raw`\(n\) — показатель преломления.`,
      conditions: "Преломление.",
      example: String.raw`\(\sin\beta=0{,}4\).`,
    },
    {
      t: "derivation",
      title: "Закон преломления",
      open: true,
      blocks: [
        { t: "p", text: "При переходе света между средами меняется его скорость." },
        { t: "p", text: "Отношение синусов равно отношению скоростей." },
        { t: "formula", latex: String.raw`\frac{\sin\alpha}{\sin\beta}=n.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон преломления",
      statement: String.raw`\(\sin\alpha/\sin\beta=n\).`,
      conditions: "Преломление света.",
      proof: [
        { t: "p", text: "Свет меняет скорость при переходе в другую среду." },
        { t: "p", text: "Отношение синусов равно отношению скоростей." },
      ],
    },
    {
      t: "svg",
      title: "Отражение и преломление",
      caption: "Луч отражается и преломляется на границе сред.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Отражение и преломление">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="140" x2="500" y2="140"/>
    <line x1="280" y1="60" x2="280" y2="220"/>
    <line x1="200" y1="80" x2="280" y2="140"/>
    <line x1="280" y1="140" x2="360" y2="80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="170" y="75">α</text>
    <text x="350" y="75">γ</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При отражении угол падения равен углу отражения. При преломлении отношение синусов углов равно относительному показателю преломления.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Свет «отскакивает» под тем же углом и «изгибается» при входе в другую среду.",
    blocks: [
      {
        t: "p",
        text: "Угол падения 30° — угол отражения тоже 30°.",
      },
      {
        t: "p",
        text: "При переходе в более плотную среду луч отклоняется к нормали.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Угол падения луча \(30^\circ\). Найдите угол отражения.`,
      steps: [
        {
          text: String.raw`\(\alpha=\gamma\).`,
          why: "Закон отражения.",
        },
        {
          text: String.raw`\(\gamma=30^\circ\).`,
          why: "Равенство углов.",
        },
      ],
      answer: "30°",
    },
    {
      title: "Средний пример",
      statement: String.raw`Угол падения луча \(45^\circ\). Найдите угол отражения.`,
      steps: [
        {
          text: String.raw`\(\alpha=\gamma\).`,
          why: "Закон отражения.",
        },
        {
          text: String.raw`\(\gamma=45^\circ\).`,
          why: "Равенство углов.",
        },
      ],
      answer: "45°",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Свет падает перпендикулярно на поверхность воды. Найдите угол преломления.",
      steps: [
        {
          text: "Угол падения равен 0°.",
          why: "Перпендикулярное падение.",
        },
        {
          text: "Луч не преломляется.",
          why: "Угол преломления 0°.",
        },
      ],
      answer: "0°",
    },
  ],

  problems: [
    {
      id: "phor-1",
      statement: String.raw`Угол падения луча \(30^\circ\). Найдите угол отражения.`,
      hints: [
        String.raw`\(\alpha=\gamma\).`,
        "Ответ 30°.",
      ],
      answer: "30°",
      check: ["30", "30°"],
      solution: [
        { t: "p", text: "Угол отражения равен углу падения." },
      ],
    },
    {
      id: "phor-2",
      statement: String.raw`Угол падения луча \(45^\circ\). Найдите угол отражения.`,
      hints: [
        String.raw`\(\alpha=\gamma\).`,
        "Ответ 45°.",
      ],
      answer: "45°",
      check: ["45", "45°"],
      solution: [
        { t: "p", text: "Угол отражения равен углу падения." },
      ],
    },
    {
      id: "phor-3",
      statement: "Свет падает перпендикулярно на поверхность воды. Найдите угол преломления.",
      hints: [
        "Угол падения 0°.",
        "Луч не преломляется.",
      ],
      answer: "0°",
      check: ["0", "0°"],
      solution: [
        { t: "p", text: "При перпендикулярном падении луч не преломляется." },
      ],
    },
    {
      id: "phor-4",
      statement: String.raw`Показатель преломления \(n=1{,}5\), синус угла падения \(0{,}6\). Найдите синус угла преломления.`,
      hints: [
        String.raw`\(\sin\beta=\sin\alpha/n\).`,
        "Ответ 0,4.",
      ],
      answer: "0,4",
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`\sin\beta=0{,}4.` },
      ],
    },
    {
      id: "phor-5",
      statement: String.raw`Угол падения луча \(60^\circ\). Найдите угол отражения.`,
      hints: [
        String.raw`\(\alpha=\gamma\).`,
        "Ответ 60°.",
      ],
      answer: "60°",
      check: ["60", "60°"],
      solution: [
        { t: "p", text: "Угол отражения равен углу падения." },
      ],
    },
    {
      id: "phor-6",
      statement: String.raw`Показатель преломления \(n=2\), синус угла падения \(0{,}5\). Найдите синус угла преломления.`,
      hints: [
        String.raw`\(0{,}5/2\).`,
        "Ответ 0,25.",
      ],
      answer: "0,25",
      check: ["0.25", "0,25"],
      solution: [
        { t: "formula", latex: String.raw`\sin\beta=0{,}25.` },
      ],
    },
    {
      id: "phor-7",
      statement: String.raw`Показатель преломления \(n=1{,}5\), синус угла падения \(0{,}6\). Найдите синус угла преломления.`,
      hints: [
        String.raw`\(0{,}6/1{,}5\).`,
        "Ответ 0,4.",
      ],
      answer: "0,4",
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`\sin\beta=0{,}4.` },
      ],
    },
    {
      id: "phor-8",
      statement: String.raw`Угол падения луча \(20^\circ\). Найдите угол отражения.`,
      hints: [
        String.raw`\(\alpha=\gamma\).`,
        "Ответ 20°.",
      ],
      answer: "20°",
      check: ["20", "20°"],
      solution: [
        { t: "p", text: "Угол отражения равен углу падения." },
      ],
    },
  ],

  commonMistakes: [
    "Путают угол падения и угол преломления.",
    "Считают, что угол отражения зависит от среды.",
    "Неверно применяют закон Снеллиуса.",
    "Забывают, что при перпендикулярном падении луч не преломляется.",
    "Путают абсолютный и относительный показатели преломления.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон отражения", String.raw`\(\alpha=\gamma\)`],
      ["Закон преломления", String.raw`\(\sin\alpha/\sin\beta=n\)`],
      ["Относительный показатель", String.raw`\(n_{21}=n_2/n_1\)`],
      ["Абсолютный показатель", String.raw`\(n=c/v\)`],
      ["Скорость в среде", String.raw`\(v=c/n\)`],
      ["Через скорости", String.raw`\(\sin\alpha/\sin\beta=v_1/v_2\)`],
      ["Длина волны в среде", String.raw`\(\lambda=\lambda_0/n\)`],
      ["Синус преломления", String.raw`\(\sin\beta=\sin\alpha/n\)`],
    ],
  },

  cards: [
    {
      id: "phor-card-1",
      front: "Закон отражения?",
      back: "Угол падения равен углу отражения.",
    },
    {
      id: "phor-card-2",
      front: "Закон преломления?",
      back: "sin α / sin β = n.",
    },
    {
      id: "phor-card-3",
      front: "Абсолютный показатель преломления?",
      back: "n = c/v.",
    },
  ],

  related: ["phys-opt-lenses", "phys-opt-dispersion", "phys-emo-waves"],
};
