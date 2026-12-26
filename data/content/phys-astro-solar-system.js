/* ============================================================
   Тема «Солнечная система».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-solar-system",

  theory: [
    { t: "h", text: "Солнечная система" },
    {
      t: "definition",
      term: "Солнечная система",
      text: "Система, включающая Солнце, планеты, их спутники, астероиды, кометы и другие тела, обращающиеся вокруг Солнца.",
    },
    {
      t: "definition",
      term: "Планета",
      text: "Крупное небесное тело, обращающееся вокруг Солнца и имеющее достаточную массу для сферической формы.",
    },
    {
      t: "law",
      title: "Солнечная система",
      statement: "Планеты обращаются вокруг Солнца по эллиптическим орбитам; их движение описывается законами Кеплера.",
      formula: String.raw`T^2=a^3`,
      conditions: "В годах и астрономических единицах.",
      meaning: "Квадрат периода пропорционален кубу большой полуоси.",
    },
    {
      t: "formula",
      latex: String.raw`T^2=a^3`,
      caption: "Третий закон Кеплера",
      variables: String.raw`\(T\) — период в годах, \(a\) — большая полуось в а.е.`,
      conditions: "Планеты Солнечной системы.",
      example: String.raw`\(a=4\) а.е.: \(T=8\) лет.`,
    },
    {
      t: "formula",
      latex: String.raw`T=2\pi\sqrt{\frac{r^3}{GM}}`,
      caption: "Период обращения",
      variables: String.raw`\(r\) — радиус орбиты, \(M\) — масса центрального тела.`,
      conditions: "Круговая орбита.",
      example: String.raw`\(T=2\pi\sqrt{r^3/(GM)}\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\sqrt{\frac{GM}{r}}`,
      caption: "Орбитальная скорость",
      variables: String.raw`\(M\) — масса Солнца.`,
      conditions: "Круговая орбита.",
      example: String.raw`\(v=\sqrt{GM/r}\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{2\pi r}{T}`,
      caption: "Скорость через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Круговая орбита.",
      example: String.raw`\(v=2\pi r/T\).`,
    },
    {
      t: "formula",
      latex: String.raw`g=\frac{GM}{r^2}`,
      caption: "Ускорение свободного падения",
      variables: String.raw`\(M\) — масса планеты.`,
      conditions: "Поверхность планеты.",
      example: String.raw`Для Земли \(g\approx9{,}8\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{esc}}=\sqrt{\frac{2GM}{r}}`,
      caption: "Вторая космическая скорость",
      variables: String.raw`\(v_{\mathrm{esc}}\) — скорость убегания.`,
      conditions: "Поверхность тела.",
      example: String.raw`Для Земли \(v_{\mathrm{esc}}\approx11{,}2\) км/с.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{GMm}{r^2}`,
      caption: "Закон всемирного тяготения",
      variables: String.raw`\(m\) — масса тела.`,
      conditions: "Два тела.",
      example: String.raw`\(F=GMm/r^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`G=6{,}67\cdot10^{-11}`,
      caption: "Гравитационная постоянная",
      variables: String.raw`\(G\) — постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(G\approx6{,}67\cdot10^{-11}\) Н·м²/кг².`,
    },
    {
      t: "formula",
      latex: String.raw`M=\frac{4\pi^2r^3}{GT^2}`,
      caption: "Масса центрального тела",
      variables: String.raw`\(M\) — масса.`,
      conditions: "Круговая орбита.",
      example: String.raw`Масса Солнца.`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{v^2}{r}`,
      caption: "Центростремительное ускорение",
      variables: String.raw`\(a\) — ускорение.`,
      conditions: "Круговая орбита.",
      example: String.raw`\(a=v^2/r\).`,
    },
    {
      t: "law",
      title: "Законы Кеплера",
      statement: "Планеты движутся по эллипсам, а квадраты периодов их обращения относятся как кубы больших полуосей.",
      formula: String.raw`T^2=a^3`,
      conditions: "Планеты.",
      meaning: "Законы Кеплера следуют из закона всемирного тяготения.",
    },
    {
      t: "derivation",
      title: "Третий закон Кеплера",
      open: true,
      blocks: [
        { t: "p", text: "Гравитационная сила играет роль центростремительной." },
        { t: "formula", latex: String.raw`\frac{GMm}{r^2}=\frac{mv^2}{r}.` },
        { t: "p", text: "С учётом v = 2πr/T получается T² ∝ r³." },
      ],
    },
    {
      t: "theorem",
      title: "Третий закон Кеплера",
      statement: String.raw`\(T^2\propto a^3\).`,
      conditions: "Планеты Солнечной системы.",
      proof: [
        { t: "p", text: "Гравитационная сила создаёт центростремительное ускорение." },
        { t: "p", text: "Отсюда следует пропорциональность T² и r³." },
      ],
    },
    {
      t: "svg",
      title: "Солнечная система",
      caption: "Планеты обращаются вокруг Солнца по орбитам.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Солнечная система">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="140" r="20"/>
    <circle cx="280" cy="140" r="70"/>
    <circle cx="280" cy="140" r="110"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="270" y="145">Солнце</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Солнечная система состоит из Солнца и обращающихся вокруг него тел. Движение планет подчиняется законам Кеплера и закону всемирного тяготения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Планеты движутся вокруг Солнца по орбитам.",
    blocks: [
      {
        t: "p",
        text: "Земля обращается вокруг Солнца за 1 год.",
      },
      {
        t: "p",
        text: "Дальше от Солнца — период больше.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Большая полуось орбиты \(4\) а.е. Найдите период в годах.`,
      steps: [
        {
          text: String.raw`\(T^2=a^3\).`,
          why: "Третий закон Кеплера.",
        },
        {
          text: String.raw`\(T=\sqrt{64}=8\) лет.`,
          why: "Вычисление.",
        },
      ],
      answer: "8 лет",
    },
    {
      title: "Средний пример",
      statement: String.raw`Радиус орбиты \(1{,}5\cdot10^{11}\) м, период \(3{,}15\cdot10^7\) с. Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=2\pi r/T\).`,
          why: "Формула скорости.",
        },
        {
          text: String.raw`\(v\approx3\cdot10^4\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈3·10⁴ м/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Масса Земли \(6\cdot10^{24}\) кг, радиус \(6{,}4\cdot10^6\) м. Найдите ускорение свободного падения.`,
      steps: [
        {
          text: String.raw`\(g=GM/r^2\).`,
          why: "Формула ускорения.",
        },
        {
          text: String.raw`\(g\approx9{,}8\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "≈9,8 м/с²",
    },
  ],

  problems: [
    {
      id: "phsolar-1",
      statement: String.raw`Большая полуось орбиты \(4\) а.е. Найдите период в годах.`,
      hints: [
        String.raw`\(T^2=a^3\).`,
        "Ответ 8 лет.",
      ],
      answer: "8 лет",
      check: ["8", "8лет", "8 лет"],
      solution: [
        { t: "formula", latex: String.raw`T=8.` },
      ],
    },
    {
      id: "phsolar-2",
      statement: String.raw`Радиус орбиты \(1{,}5\cdot10^{11}\) м, период \(3{,}15\cdot10^7\) с. Найдите скорость.`,
      hints: [
        String.raw`\(v=2\pi r/T\).`,
        "Ответ ≈3·10⁴ м/с.",
      ],
      answer: "≈3·10⁴ м/с",
      check: ["3e4", "3*10^4", "3·10⁴"],
      solution: [
        { t: "formula", latex: String.raw`v\approx3\cdot10^4.` },
      ],
    },
    {
      id: "phsolar-3",
      statement: String.raw`Масса Земли \(6\cdot10^{24}\) кг, радиус \(6{,}4\cdot10^6\) м. Найдите \(g\).`,
      hints: [
        String.raw`\(g=GM/r^2\).`,
        "Ответ ≈9,8 м/с².",
      ],
      answer: "≈9,8 м/с²",
      check: ["9.8", "9,8", "9.8м/с²", "9,8 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`g\approx9{,}8.` },
      ],
    },
    {
      id: "phsolar-4",
      statement: String.raw`Большая полуось орбиты \(9\) а.е. Найдите период в годах.`,
      hints: [
        String.raw`\(T^2=9^3\).`,
        "Ответ 27 лет.",
      ],
      answer: "27 лет",
      check: ["27", "27лет", "27 лет"],
      solution: [
        { t: "formula", latex: String.raw`T=27.` },
      ],
    },
    {
      id: "phsolar-5",
      statement: String.raw`Радиус орбиты \(1{,}5\cdot10^{11}\) м, период \(3{,}15\cdot10^7\) с. Найдите скорость.`,
      hints: [
        String.raw`\(2\pi r/T\).`,
        "Ответ ≈3·10⁴ м/с.",
      ],
      answer: "≈3·10⁴ м/с",
      check: ["3e4", "3*10^4", "3·10⁴"],
      solution: [
        { t: "formula", latex: String.raw`v\approx3\cdot10^4.` },
      ],
    },
    {
      id: "phsolar-6",
      statement: String.raw`Масса Марса \(6{,}4\cdot10^{23}\) кг, радиус \(3{,}4\cdot10^6\) м. Найдите \(g\).`,
      hints: [
        String.raw`\(g=GM/r^2\).`,
        "Ответ ≈3,7 м/с².",
      ],
      answer: "≈3,7 м/с²",
      check: ["3.7", "3,7", "3.7м/с²", "3,7 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`g\approx3{,}7.` },
      ],
    },
    {
      id: "phsolar-7",
      statement: String.raw`Большая полуось орбиты \(2{,}25\) а.е. Найдите период в годах.`,
      hints: [
        String.raw`\(T^2=2{,}25^3\).`,
        "Ответ 3,375 года.",
      ],
      answer: "3,375 года",
      check: ["3.375", "3,375", "3.375года", "3,375 года"],
      solution: [
        { t: "formula", latex: String.raw`T=3{,}375.` },
      ],
    },
    {
      id: "phsolar-8",
      statement: String.raw`Большая полуось орбиты \(1\) а.е. Найдите период в годах.`,
      hints: [
        String.raw`\(T^2=1\).`,
        "Ответ 1 год.",
      ],
      answer: "1 год",
      check: ["1", "1год", "1 год"],
      solution: [
        { t: "formula", latex: String.raw`T=1.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают астрономические единицы и километры.",
    "Неверно применяют третий закон Кеплера.",
    "Считают, что период зависит от массы планеты.",
    "Путают радиус орбиты и расстояние до Солнца.",
    "Ошибаются в единицах измерения.",
    "Считают, что орбиты строго круговые.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Третий закон Кеплера", String.raw`\(T^2=a^3\)`],
      ["Период", String.raw`\(T=2\pi\sqrt{r^3/(GM)}\)`],
      ["Скорость", String.raw`\(v=\sqrt{GM/r}\)`],
      ["Скорость через период", String.raw`\(v=2\pi r/T\)`],
      ["Ускорение", String.raw`\(g=GM/r^2\)`],
      ["Вторая космическая", String.raw`\(v_{\mathrm{esc}}=\sqrt{2GM/r}\)`],
      ["Тяготение", String.raw`\(F=GMm/r^2\)`],
      ["Гравитационная постоянная", String.raw`\(G=6{,}67\cdot10^{-11}\)`],
    ],
  },

  cards: [
    {
      id: "phsolar-card-1",
      front: "Третий закон Кеплера?",
      back: "T² = a³ (в годах и а.е.).",
    },
    {
      id: "phsolar-card-2",
      front: "Скорость на орбите?",
      back: "v = √(GM/r).",
    },
    {
      id: "phsolar-card-3",
      front: "Ускорение свободного падения?",
      back: "g = GM/r².",
    },
  ],

  related: ["phys-dyn-gravitation", "phys-kin-circular", "phys-astro-kepler"],
};
