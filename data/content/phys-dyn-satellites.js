/* ============================================================
   Тема «Спутники и космические скорости».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-satellites",

  theory: [
    { t: "h", text: "Движение спутников" },
    {
      t: "definition",
      term: "Первая космическая скорость",
      text: String.raw`Минимальная скорость, при которой тело становится спутником планеты и движется по круговой орбите у её поверхности: \(v_1\).`,
    },
    {
      t: "law",
      title: "Условие круговой орбиты",
      statement: "На круговой орбите сила всемирного тяготения является центростремительной силой.",
      formula: String.raw`G\frac{mM}{r^2}=\frac{mv^2}{r}`,
      conditions: "Круговая орбита радиуса r.",
      meaning: "Гравитация удерживает спутник на орбите.",
    },
    {
      t: "formula",
      latex: String.raw`F=G\frac{mM}{r^2}`,
      caption: "Сила притяжения",
      variables: String.raw`\(M\) — масса планеты, \(m\) — масса спутника.`,
      conditions: "Спутник на расстоянии r от центра.",
      example: String.raw`Чем больше r, тем меньше сила.`,
    },
    {
      t: "formula",
      latex: String.raw`G\frac{mM}{r^2}=\frac{mv^2}{r}`,
      caption: "Уравнение движения",
      variables: String.raw`\(v\) — орбитальная скорость.`,
      conditions: "Круговая орбита.",
      example: String.raw`После сокращения массы получаем скорость.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\sqrt{\frac{GM}{r}}`,
      caption: "Скорость на круговой орбите",
      variables: String.raw`\(r\) — радиус орбиты.`,
      conditions: "Круговая орбита.",
      example: String.raw`При увеличении r скорость уменьшается.`,
    },
    {
      t: "formula",
      latex: String.raw`T=2\pi\sqrt{\frac{r^3}{GM}}`,
      caption: "Период обращения",
      variables: String.raw`\(T\) — период.`,
      conditions: "Круговая орбита.",
      example: String.raw`Для r = 4R период в 8 раз больше, чем у поверхности.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{2\pi r}{T}`,
      caption: "Связь скорости и периода",
      variables: String.raw`\(r\) — радиус орбиты.`,
      conditions: "Круговая орбита.",
      example: String.raw`Один оборот — путь \(2\pi r\).`,
    },
    {
      t: "formula",
      latex: String.raw`r=R+h`,
      caption: "Радиус орбиты",
      variables: String.raw`\(R\) — радиус планеты, \(h\) — высота.`,
      conditions: "Высота над поверхностью.",
      example: String.raw`\(h=R\): \(r=2R\).`,
    },
    {
      t: "formula",
      latex: String.raw`g_r=\frac{GM}{r^2}`,
      caption: "Ускорение на орбите",
      variables: String.raw`\(g_r\) — ускорение свободного падения на расстоянии r.`,
      conditions: "На расстоянии r от центра.",
      example: String.raw`При r = 2R ускорение в 4 раза меньше.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\sqrt{g_r r}`,
      caption: "Скорость через ускорение",
      variables: String.raw`\(g_r\) — ускорение на орбите.`,
      conditions: "Круговая орбита.",
      example: String.raw`Проверка формулы v = √(GM/r).`,
    },
    {
      t: "law",
      title: "Космические скорости",
      statement: "Первая космическая скорость у поверхности Земли составляет около 7,9 км/с, вторая — около 11,2 км/с.",
      formula: String.raw`v_1=\sqrt{\frac{GM}{R}},\quad v_2=\sqrt2\,v_1`,
      conditions: "У поверхности Земли.",
      meaning: "Первая скорость — выход на круговую орбиту, вторая — преодоление земного тяготения.",
    },
    {
      t: "formula",
      latex: String.raw`v_1=\sqrt{\frac{GM}{R}}=\sqrt{gR}`,
      caption: "Первая космическая скорость",
      variables: String.raw`\(g\) — ускорение у поверхности.`,
      conditions: "У поверхности планеты.",
      example: String.raw`\(g=10\), \(R=6{,}4\cdot10^6\): \(v_1\approx8\) км/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v_2=\sqrt2\,v_1`,
      caption: "Вторая космическая скорость",
      variables: String.raw`\(v_1\) — первая космическая скорость.`,
      conditions: "У поверхности Земли.",
      example: String.raw`\(v_1\approx7{,}9\) км/с: \(v_2\approx11{,}2\) км/с.`,
    },
    {
      t: "definition",
      term: "Невесомость",
      text: "Состояние, при котором вес тела равен нулю; на орбите спутник и все тела в нём находятся в свободном падении.",
    },
    {
      t: "formula",
      latex: String.raw`N=0`,
      caption: "Вес на орбите",
      variables: String.raw`\(N\) — сила реакции опоры.`,
      conditions: "Свободное падение или орбитальный полёт.",
      example: String.raw`Космонавт на орбите не давит на опору.`,
    },
    {
      t: "theorem",
      title: "Скорость спутника",
      statement: String.raw`На круговой орбите радиуса r скорость \(v=\sqrt{GM/r}\).`,
      conditions: "Гравитация — единственная сила.",
      proof: [
        { t: "p", text: String.raw`Сила тяготения \(F=GmM/r^2\) является центростремительной.` },
        { t: "p", text: String.raw`Приравниваем \(GmM/r^2=mv^2/r\).` },
        { t: "p", text: String.raw`Сокращаем m и r, получаем \(v=\sqrt{GM/r}\).` },
      ],
    },
    {
      t: "derivation",
      title: "Вывод первой космической скорости",
      open: true,
      blocks: [
        { t: "p", text: String.raw`У поверхности планеты \(gm=GMm/R^2\), откуда \(g=GM/R^2\).` },
        { t: "p", text: String.raw`Для круговой орбиты у поверхности \(mv^2/R=mg\).` },
        { t: "formula", latex: String.raw`v^2=gR,\qquad v=\sqrt{gR}.` },
        { t: "p", text: "Для Земли при g ≈ 10 м/с² и R ≈ 6,4·10⁶ м получаем около 8 км/с." },
      ],
    },
    {
      t: "svg",
      title: "Спутник на круговой орбите",
      caption: "Скорость спутника направлена по касательной к орбите.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Спутник на круговой орбите">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="160" r="50"/>
    <circle cx="280" cy="160" r="120"/>
    <line x1="280" y1="160" x2="400" y2="160"/>
    <line x1="400" y1="160" x2="400" y2="90"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="300" y="155">R</text>
    <text x="410" y="100">v</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Для круговой орбиты скорость спутника уменьшается с ростом радиуса. Первая космическая скорость позволяет выйти на круговую орбиту, вторая — преодолеть притяжение планеты.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Спутник удерживается гравитацией. Чем дальше орбита, тем меньше скорость и больше период.",
    blocks: [
      {
        t: "p",
        text: "Первая космическая скорость у Земли около 7,9 км/с, вторая — около 11,2 км/с.",
      },
      {
        t: "p",
        text: "На орбите космонавт находится в невесомости: вес равен нулю.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите первую космическую скорость у поверхности Земли, если \(g=10\ \mathrm{m/s^2}\), \(R=6{,}4\cdot10^6\) м.`,
      steps: [
        {
          text: String.raw`\(v_1=\sqrt{gR}\).`,
          why: "Формула первой космической скорости.",
        },
        {
          text: String.raw`\(v_1=\sqrt{10\cdot6{,}4\cdot10^6}=8000\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "8 км/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Первая космическая скорость равна \(8\) км/с. Найдите скорость спутника на орбите радиуса \(4R\).`,
      steps: [
        {
          text: String.raw`\(v=v_1/\sqrt{4}=v_1/2\).`,
          why: "Скорость обратно пропорциональна корню из радиуса.",
        },
        {
          text: String.raw`\(v=4\) км/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "4 км/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Первая космическая скорость равна \(7{,}9\) км/с. Найдите вторую космическую скорость.`,
      steps: [
        {
          text: String.raw`\(v_2=\sqrt2\,v_1\).`,
          why: "Формула второй космической скорости.",
        },
        {
          text: String.raw`\(v_2\approx11{,}2\) км/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈11,2 км/с",
    },
  ],

  problems: [
    {
      id: "phds-1",
      statement: String.raw`Найдите первую космическую скорость у поверхности Земли, если \(g=10\ \mathrm{m/s^2}\), \(R=6{,}4\cdot10^6\) м.`,
      hints: [
        String.raw`\(v_1=\sqrt{gR}\).`,
        "Ответ 8 км/с.",
      ],
      answer: "8 км/с",
      check: ["8000", "8", "8км/с", "8 км/с"],
      solution: [
        { t: "formula", latex: String.raw`v_1=\sqrt{10\cdot6{,}4\cdot10^6}=8000.` },
      ],
    },
    {
      id: "phds-2",
      statement: String.raw`Первая космическая скорость равна \(7{,}9\) км/с. Найдите вторую космическую скорость.`,
      hints: [
        String.raw`\(v_2=\sqrt2 v_1\).`,
        "≈11,2 км/с.",
      ],
      answer: "≈11,2 км/с",
      check: ["11.2", "11,2", "11.17", "11,17"],
      solution: [
        { t: "formula", latex: String.raw`v_2\approx11{,}2.` },
      ],
    },
    {
      id: "phds-3",
      statement: String.raw`Первая космическая скорость равна \(8\) км/с. Найдите скорость спутника на орбите радиуса \(4R\).`,
      hints: [
        String.raw`\(v=v_1/\sqrt{4}\).`,
        "Ответ 4 км/с.",
      ],
      answer: "4 км/с",
      check: ["4", "4км/с", "4 км/с"],
      solution: [
        { t: "formula", latex: String.raw`v=8/2=4.` },
      ],
    },
    {
      id: "phds-4",
      statement: String.raw`Первая космическая скорость равна \(7{,}9\) км/с. Найдите скорость спутника на орбите радиуса \(9R\).`,
      hints: [
        String.raw`\(v=v_1/3\).`,
        "≈2,63 км/с.",
      ],
      answer: "≈2,63 км/с",
      check: ["2.63", "2,63", "2.64", "2,64"],
      solution: [
        { t: "formula", latex: String.raw`v\approx2{,}63.` },
      ],
    },
    {
      id: "phds-5",
      statement: String.raw`Первая космическая скорость равна \(8\) км/с. Найдите скорость спутника на орбите радиуса \(2R\).`,
      hints: [
        String.raw`\(v=v_1/\sqrt2\).`,
        "≈5,66 км/с.",
      ],
      answer: "≈5,66 км/с",
      check: ["5.66", "5,66", "5.657", "5,657"],
      solution: [
        { t: "formula", latex: String.raw`v=8/\sqrt2\approx5{,}66.` },
      ],
    },
    {
      id: "phds-6",
      statement: "Во сколько раз период спутника на орбите радиуса 4R больше периода на орбите радиуса R?",
      hints: [
        String.raw`\(T\sim r^{3/2}\).`,
        String.raw`\(4^{3/2}=8\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`T_2/T_1=(4R/R)^{3/2}=8.` },
      ],
    },
    {
      id: "phds-7",
      statement: "Чему равен вес космонавта на орбите спутника?",
      hints: [
        "На орбите невесомость.",
        "Ответ 0.",
      ],
      answer: "0",
      check: ["0", "ноль"],
      solution: [
        { t: "p", text: "Вес равен нулю." },
      ],
    },
    {
      id: "phds-8",
      statement: String.raw`Первая космическая скорость равна \(8\) км/с. Найдите скорость спутника на орбите радиуса \(16R\).`,
      hints: [
        String.raw`\(v=v_1/\sqrt{16}\).`,
        "Ответ 2 км/с.",
      ],
      answer: "2 км/с",
      check: ["2", "2км/с", "2 км/с"],
      solution: [
        { t: "formula", latex: String.raw`v=8/4=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что для движения спутника нужна постоянная работа двигателя.",
    "Путают радиус орбиты и высоту над поверхностью.",
    "Считают, что с ростом радиуса орбиты скорость растёт.",
    "Не учитывают, что первая космическая скорость у поверхности — минимальная для круговой орбиты.",
    "Считают вес космонавта на орбите равным силе тяжести.",
    "Ошибаются в возведении радиуса в степень при сравнении периодов.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Сила тяготения", String.raw`\(GmM/r^2\)`],
      ["Орбитальная скорость", String.raw`\(v=\sqrt{GM/r}\)`],
      ["Период", String.raw`\(T=2\pi\sqrt{r^3/(GM)}\)`],
      ["Радиус орбиты", String.raw`\(r=R+h\)`],
      ["Первая космическая", String.raw`\(v_1=\sqrt{gR}\approx7{,}9\) км/с`],
      ["Вторая космическая", String.raw`\(v_2=\sqrt2 v_1\approx11{,}2\) км/с`],
      ["Ускорение на орбите", String.raw`\(g_r=GM/r^2\)`],
      ["Невесомость", String.raw`\(N=0\)`],
    ],
  },

  cards: [
    {
      id: "phds-card-1",
      front: "Первая космическая скорость у Земли?",
      back: "≈ 7,9 км/с.",
    },
    {
      id: "phds-card-2",
      front: "Вторая космическая скорость у Земли?",
      back: "≈ 11,2 км/с.",
    },
    {
      id: "phds-card-3",
      front: "Почему на орбите невесомость?",
      back: "Спутник и все тела в нём движутся в свободном падении.",
    },
  ],

  related: ["phys-dyn-gravitation", "phys-dyn-weight", "phys-dyn-centripetal"],
};
