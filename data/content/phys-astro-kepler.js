/* ============================================================
   Тема «Законы Кеплера».
   Раздел: Астрофизика (физика).
   ============================================================ */

export default {
  id: "phys-astro-kepler",

  theory: [
    { t: "h", text: "Законы Кеплера" },
    {
      t: "definition",
      term: "Орбита",
      text: "Траектория движения небесного тела в поле тяготения.",
    },
    {
      t: "law",
      title: "Первый закон Кеплера",
      statement: "Каждая планета движется по эллипсу, в одном из фокусов которого находится Солнце.",
      formula: String.raw`r=\frac{a(1-e^2)}{1+e\cos\varphi}`,
      conditions: "Движение планеты.",
      meaning: "Орбита — эллипс.",
    },
    {
      t: "law",
      title: "Второй закон Кеплера",
      statement: "Радиус-вектор планеты за равные промежутки времени описывает равные площади.",
      formula: String.raw`\frac{\Delta S}{\Delta t}=\mathrm{const}`,
      conditions: "Движение планеты.",
      meaning: "Скорость планеты больше вблизи Солнца.",
    },
    {
      t: "law",
      title: "Третий закон Кеплера",
      statement: "Квадраты периодов обращения планет относятся как кубы больших полуосей их орбит.",
      formula: String.raw`T^2=a^3`,
      conditions: "В годах и астрономических единицах.",
      meaning: "Дальние планеты движутся медленнее.",
    },
    {
      t: "formula",
      latex: String.raw`T^2=a^3`,
      caption: "Третий закон Кеплера",
      variables: String.raw`\(T\) — период в годах, \(a\) — большая полуось в а.е.`,
      conditions: "Солнечная система.",
      example: String.raw`\(a=4\) а.е.: \(T=8\) лет.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{T^2}{a^3}=\mathrm{const}`,
      caption: "Постоянная Кеплера",
      variables: String.raw`\(T\) — период, \(a\) — полуось.`,
      conditions: "Планеты одной системы.",
      example: String.raw`Для всех планет Солнечной системы.`,
    },
    {
      t: "formula",
      latex: String.raw`T^2=\frac{4\pi^2a^3}{GM}`,
      caption: "Через массу центрального тела",
      variables: String.raw`\(M\) — масса Солнца, \(a\) — полуось.`,
      conditions: "Круговая или эллиптическая орбита.",
      example: String.raw`\(M\) — масса Солнца.`,
    },
    {
      t: "formula",
      latex: String.raw`T=2\pi\sqrt{\frac{a^3}{GM}}`,
      caption: "Период обращения",
      variables: String.raw`\(a\) — большая полуось.`,
      conditions: "Орбита.",
      example: String.raw`\(T=2\pi\sqrt{a^3/(GM)}\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\sqrt{\frac{GM}{r}}`,
      caption: "Орбитальная скорость",
      variables: String.raw`\(r\) — радиус орбиты.`,
      conditions: "Круговая орбита.",
      example: String.raw`\(v=\sqrt{GM/r}\).`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{GMm}{r^2}`,
      caption: "Закон всемирного тяготения",
      variables: String.raw`\(M,m\) — массы тел.`,
      conditions: "Два тела.",
      example: String.raw`\(F=GMm/r^2\).`,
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
      latex: String.raw`G=6{,}67\cdot10^{-11}`,
      caption: "Гравитационная постоянная",
      variables: String.raw`\(G\) — постоянная.`,
      conditions: "СИ.",
      example: String.raw`\(G\approx6{,}67\cdot10^{-11}\) Н·м²/кг².`,
    },
    {
      t: "formula",
      latex: String.raw`M=\frac{4\pi^2a^3}{GT^2}`,
      caption: "Масса центрального тела",
      variables: String.raw`\(T\) — период.`,
      conditions: "Орбита.",
      example: String.raw`Масса Солнца.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{esc}}=\sqrt{\frac{2GM}{r}}`,
      caption: "Вторая космическая скорость",
      variables: String.raw`\(v_{\mathrm{esc}}\) — скорость убегания.`,
      conditions: "Поверхность тела.",
      example: String.raw`Для Земли \(11{,}2\) км/с.`,
    },
    {
      t: "derivation",
      title: "Третий закон Кеплера",
      open: true,
      blocks: [
        { t: "p", text: "Гравитационная сила играет роль центростремительной." },
        { t: "formula", latex: String.raw`\frac{GMm}{r^2}=\frac{mv^2}{r}.` },
        { t: "p", text: "С учётом v = 2πr/T получаем T² ∝ r³." },
      ],
    },
    {
      t: "theorem",
      title: "Третий закон Кеплера",
      statement: String.raw`\(T^2\propto a^3\).`,
      conditions: "Планеты Солнечной системы.",
      proof: [
        { t: "p", text: "Гравитационная сила создаёт центростремительное ускорение." },
        { t: "p", text: "Отсюда следует пропорциональность T² и a³." },
      ],
    },
    {
      t: "svg",
      title: "Орбита планеты",
      caption: "Планета движется по эллипсу, в фокусе которого находится Солнце.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Орбита планеты">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <ellipse cx="280" cy="140" rx="160" ry="80"/>
    <circle cx="360" cy="140" r="12"/>
    <circle cx="120" cy="140" r="8"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="345" y="175">Солнце</text>
    <text x="95" y="135">планета</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Законы Кеплера описывают движение планет. Они следуют из закона всемирного тяготения Ньютона.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Планеты движутся по эллипсам, а дальше от Солнца — медленнее.",
    blocks: [
      {
        t: "p",
        text: "Земля обращается за 1 год.",
      },
      {
        t: "p",
        text: "Планета на 4 а.е. — за 8 лет.",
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
      statement: String.raw`Большая полуось орбиты \(9\) а.е. Найдите период.`,
      steps: [
        {
          text: String.raw`\(T^2=9^3\).`,
          why: "Третий закон Кеплера.",
        },
        {
          text: String.raw`\(T=27\) лет.`,
          why: "Вычисление.",
        },
      ],
      answer: "27 лет",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Большая полуось орбиты \(2{,}25\) а.е. Найдите период.`,
      steps: [
        {
          text: String.raw`\(T^2=2{,}25^3\).`,
          why: "Третий закон Кеплера.",
        },
        {
          text: String.raw`\(T=3{,}375\) года.`,
          why: "Вычисление.",
        },
      ],
      answer: "3,375 года",
    },
  ],

  problems: [
    {
      id: "phkep-1",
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
      id: "phkep-2",
      statement: String.raw`Большая полуось орбиты \(9\) а.е. Найдите период.`,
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
      id: "phkep-3",
      statement: String.raw`Большая полуось орбиты \(2{,}25\) а.е. Найдите период.`,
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
      id: "phkep-4",
      statement: String.raw`Большая полуось орбиты \(1\) а.е. Найдите период.`,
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
    {
      id: "phkep-5",
      statement: String.raw`Отношение \(T^2/a^3\) для планеты равно \(1\) (в годах и а.е.). Чему равно отношение для другой планеты этой системы?`,
      hints: [
        "Постоянная Кеплера одинакова.",
        "Ответ 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "p", text: "Отношение одинаково для всех планет." },
      ],
    },
    {
      id: "phkep-6",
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
      id: "phkep-7",
      statement: String.raw`Период обращения \(8\) лет. Найдите большую полуось в а.е.`,
      hints: [
        String.raw`\(a^3=T^2\).`,
        "Ответ 4 а.е.",
      ],
      answer: "4 а.е.",
      check: ["4", "4а.е.", "4 а.е."],
      solution: [
        { t: "formula", latex: String.raw`a=4.` },
      ],
    },
    {
      id: "phkep-8",
      statement: String.raw`Большая полуось орбиты \(16\) а.е. Найдите период.`,
      hints: [
        String.raw`\(T^2=16^3\).`,
        "Ответ 64 года.",
      ],
      answer: "64 года",
      check: ["64", "64года", "64 года"],
      solution: [
        { t: "formula", latex: String.raw`T=64.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают большую полуось и радиус.",
    "Неверно применяют третий закон Кеплера.",
    "Путают период и частоту.",
    "Считают, что орбиты строго круговые.",
    "Ошибаются в единицах измерения.",
    "Считают, что постоянная Кеплера зависит от планеты.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Третий закон", String.raw`\(T^2=a^3\)`],
      ["Постоянная", String.raw`\(T^2/a^3=\mathrm{const}\)`],
      ["Через массу", String.raw`\(T^2=4\pi^2a^3/(GM)\)`],
      ["Период", String.raw`\(T=2\pi\sqrt{a^3/(GM)}\)`],
      ["Скорость", String.raw`\(v=\sqrt{GM/r}\)`],
      ["Тяготение", String.raw`\(F=GMm/r^2\)`],
      ["Скорость через период", String.raw`\(v=2\pi r/T\)`],
      ["Гравитационная постоянная", String.raw`\(G=6{,}67\cdot10^{-11}\)`],
    ],
  },

  cards: [
    {
      id: "phkep-card-1",
      front: "Третий закон Кеплера?",
      back: "T² = a³ (в годах и а.е.).",
    },
    {
      id: "phkep-card-2",
      front: "Первый закон Кеплера?",
      back: "Орбита — эллипс, Солнце в фокусе.",
    },
    {
      id: "phkep-card-3",
      front: "Второй закон Кеплера?",
      back: "Равные площади за равные времена.",
    },
  ],

  related: ["phys-astro-solar-system", "phys-dyn-gravitation", "phys-kin-circular"],
};
