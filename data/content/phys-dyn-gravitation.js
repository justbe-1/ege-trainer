/* ============================================================
   Тема «Закон всемирного тяготения».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-gravitation",

  theory: [
    { t: "h", text: "Закон всемирного тяготения" },
    {
      t: "definition",
      term: "Гравитационное взаимодействие",
      text: "Притяжение тел друг к другу, обусловленное их массами.",
    },
    {
      t: "law",
      title: "Закон всемирного тяготения",
      statement: "Два тела притягиваются с силой, прямо пропорциональной произведению их масс и обратно пропорциональной квадрату расстояния между ними.",
      formula: String.raw`F=G\frac{m_1m_2}{r^2}`,
      conditions: "Тела можно считать материальными точками или шарами.",
      meaning: "Гравитационная постоянная G одинакова для всех тел.",
    },
    {
      t: "formula",
      latex: String.raw`F=G\frac{m_1m_2}{r^2}`,
      caption: "Сила тяготения",
      variables: String.raw`\(m_1,m_2\) — массы, \(r\) — расстояние между центрами.`,
      conditions: "Материальные точки или однородные шары.",
      example: String.raw`\(m_1=2\) кг, \(m_2=3\) кг, \(r=1\) м: \(F\approx4{,}0\cdot10^{-10}\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`G=6{,}67\cdot10^{-11}`,
      caption: "Гравитационная постоянная",
      variables: String.raw`\(G\approx6{,}67\cdot10^{-11}\ \mathrm{N\cdot m^2/kg^2}\).`,
      conditions: "В системе СИ.",
      example: String.raw`Используется в законе тяготения.`,
    },
    { t: "h", text: "Ускорение свободного падения" },
    {
      t: "law",
      title: "Ускорение свободного падения",
      statement: "Ускорение свободного падения равно отношению силы тяжести к массе тела.",
      formula: String.raw`g=\frac{F}{m}`,
      conditions: "Вблизи поверхности планеты.",
      meaning: "Все тела падают с одинаковым ускорением, если сопротивлением воздуха можно пренебречь.",
    },
    {
      t: "formula",
      latex: String.raw`F=mg`,
      caption: "Сила тяжести",
      variables: String.raw`\(m\) — масса тела.`,
      conditions: "Вблизи поверхности Земли.",
      example: String.raw`\(m=5\) кг, \(g=10\): \(F=50\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`g=\frac{F}{m}`,
      caption: "Ускорение свободного падения",
      variables: String.raw`\(F\) — сила тяжести.`,
      conditions: "Свободное падение.",
      example: String.raw`\(F=100\) Н, \(m=10\) кг: \(g=10\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`g=G\frac{M}{R^2}`,
      caption: "Ускорение у поверхности планеты",
      variables: String.raw`\(M\) — масса планеты, \(R\) — её радиус.`,
      conditions: "Шарообразная планета.",
      example: String.raw`\(M=5\cdot10^{24}\) кг, \(R=5\cdot10^6\) м: \(g\approx13{,}3\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`g_h=G\frac{M}{(R+h)^2}`,
      caption: "Ускорение на высоте h",
      variables: String.raw`\(h\) — высота над поверхностью.`,
      conditions: "Удаление от центра на R + h.",
      example: String.raw`При \(h=R\) ускорение в 4 раза меньше.`,
    },
    {
      t: "formula",
      latex: String.raw`g_h=g\left(\frac{R}{R+h}\right)^2`,
      caption: "Зависимость от высоты",
      variables: String.raw`\(g\) — ускорение у поверхности.`,
      conditions: "Та же планета.",
      example: String.raw`\(h=R\): \(g_h=g/4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{g_1}{g_2}=\frac{M_1}{M_2}\left(\frac{R_2}{R_1}\right)^2`,
      caption: "Сравнение планет",
      variables: String.raw`\(M_i,R_i\) — масса и радиус планет.`,
      conditions: "Сравнение ускорений у поверхности.",
      example: String.raw`Масса в 2 раза больше, радиус в 2 раза больше: g в 2 раза меньше.`,
    },
    {
      t: "formula",
      latex: String.raw`M=\frac{gR^2}{G}`,
      caption: "Масса планеты",
      variables: String.raw`\(g\) — ускорение у поверхности.`,
      conditions: "Шарообразная планета.",
      example: String.raw`\(g=10\), \(R=10^6\) м: \(M\approx1{,}5\cdot10^{23}\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`g=\frac{4}{3}\pi G\rho R`,
      caption: "Ускорение через плотность",
      variables: String.raw`\(\rho\) — средняя плотность планеты.`,
      conditions: "Однородная шарообразная планета.",
      example: String.raw`Большая плотность при том же радиусе даёт больше g.`,
    },
    {
      t: "theorem",
      title: "Ускорение у поверхности планеты",
      statement: String.raw`\(g=GM/R^2\).`,
      conditions: "Тело на поверхности планеты.",
      proof: [
        { t: "p", text: String.raw`Сила тяжести \(F=GmM/R^2\).` },
        { t: "p", text: String.raw`По второму закону \(F=mg\), поэтому \(g=GM/R^2\).` },
      ],
    },
    {
      t: "derivation",
      title: "Зависимость g от высоты",
      open: true,
      blocks: [
        { t: "p", text: String.raw`У поверхности \(g=GM/R^2\).` },
        { t: "p", text: String.raw`На высоте h: \(g_h=GM/(R+h)^2\).` },
        { t: "formula", latex: String.raw`\frac{g_h}{g}=\frac{R^2}{(R+h)^2}=\left(\frac{R}{R+h}\right)^2.` },
        { t: "p", text: "При h = R ускорение уменьшается в 4 раза." },
      ],
    },
    {
      t: "svg",
      title: "Гравитационное взаимодействие",
      caption: "Силы притяжения двух тел равны по модулю и противоположны по направлению.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Гравитационное взаимодействие">
  <g fill="currentColor" stroke="currentColor" stroke-width="2">
    <circle cx="150" cy="140" r="45" fill-opacity="0.15"/>
    <circle cx="410" cy="140" r="45" fill-opacity="0.15"/>
  </g>
  <g stroke="currentColor" stroke-width="2">
    <line x1="195" y1="140" x2="365" y2="140"/>
    <line x1="195" y1="125" x2="195" y2="155"/>
    <line x1="365" y1="125" x2="365" y2="155"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="150" y="230">m₁</text>
    <text x="410" y="230">m₂</text>
    <text x="280" y="125">r</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Закон всемирного тяготения описывает притяжение тел. Из него получают ускорение свободного падения у поверхности планеты и его зависимость от высоты.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем больше массы и меньше расстояние, тем сильнее притяжение.",
    blocks: [
      {
        t: "p",
        text: "У поверхности Земли g ≈ 10 м/с²; на высоте, равной радиусу Земли, g меньше в 4 раза.",
      },
      {
        t: "p",
        text: "Сила тяжести F = mg, а ускорение свободного падения g = F/m.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Два тела массами \(2\) кг и \(3\) кг находятся на расстоянии \(1\) м. Найдите силу притяжения.`,
      steps: [
        {
          text: String.raw`\(F=G\frac{m_1m_2}{r^2}\).`,
          why: "Закон всемирного тяготения.",
        },
        {
          text: String.raw`\(F=6{,}67\cdot10^{-11}\cdot6\approx4{,}0\cdot10^{-10}\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\approx4{,}0\cdot10^{-10}\) Н`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Масса планеты \(5\cdot10^{24}\) кг, радиус \(5\cdot10^6\) м. Найдите ускорение свободного падения у поверхности.`,
      steps: [
        {
          text: String.raw`\(g=GM/R^2\).`,
          why: "Формула ускорения.",
        },
        {
          text: String.raw`\(g\approx6{,}67\cdot10^{-11}\cdot5\cdot10^{24}/(25\cdot10^{12})\approx13{,}3\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\approx13{,}3\) м/с²`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Ускорение у поверхности планеты \(g=10\ \mathrm{m/s^2}\). Найдите ускорение на высоте, равной радиусу планеты.`,
      steps: [
        {
          text: String.raw`\(g_h=g(R/(R+R))^2=g/4\).`,
          why: "Зависимость от высоты.",
        },
        {
          text: String.raw`\(g_h=2{,}5\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "2,5 м/с²",
    },
  ],

  problems: [
    {
      id: "phdg-1",
      statement: String.raw`Два тела массами \(2\) кг и \(3\) кг находятся на расстоянии \(1\) м. Найдите силу притяжения.`,
      hints: [
        String.raw`\(F=Gm_1m_2/r^2\).`,
        String.raw`\(\approx4{,}0\cdot10^{-10}\) Н.`,
      ],
      answer: String.raw`\(\approx4{,}0\cdot10^{-10}\) Н`,
      check: ["4e-10", "4*10^-10", "4,0·10⁻¹⁰", "4.0e-10"],
      solution: [
        { t: "formula", latex: String.raw`F\approx4{,}0\cdot10^{-10}.` },
      ],
    },
    {
      id: "phdg-2",
      statement: String.raw`Масса планеты \(5\cdot10^{24}\) кг, радиус \(5\cdot10^6\) м. Найдите ускорение свободного падения у поверхности.`,
      hints: [
        String.raw`\(g=GM/R^2\).`,
        String.raw`\(\approx13{,}3\) м/с².`,
      ],
      answer: String.raw`\(\approx13{,}3\) м/с²`,
      check: ["13.3", "13,3", "13.34", "13,34"],
      solution: [
        { t: "formula", latex: String.raw`g\approx13{,}3.` },
      ],
    },
    {
      id: "phdg-3",
      statement: String.raw`Ускорение у поверхности планеты \(g=10\ \mathrm{m/s^2}\). Найдите ускорение на высоте, равной радиусу планеты.`,
      hints: [
        String.raw`\(g_h=g(R/(2R))^2=g/4\).`,
        "Ответ 2,5 м/с².",
      ],
      answer: "2,5 м/с²",
      check: ["2.5", "2,5", "2.5м/с²", "2,5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`g_h=2{,}5.` },
      ],
    },
    {
      id: "phdg-4",
      statement: String.raw`Найдите силу тяжести тела массой \(5\) кг (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(F=mg\).`,
        "Ответ 50 Н.",
      ],
      answer: "50 Н",
      check: ["50", "50Н", "50 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=50.` },
      ],
    },
    {
      id: "phdg-5",
      statement: String.raw`Сила тяжести \(100\) Н действует на тело массой \(10\) кг. Найдите ускорение свободного падения.`,
      hints: [
        String.raw`\(g=F/m\).`,
        "Ответ 10 м/с².",
      ],
      answer: "10 м/с²",
      check: ["10", "10м/с²", "10 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`g=100/10=10.` },
      ],
    },
    {
      id: "phdg-6",
      statement: String.raw`Ускорение у поверхности планеты \(g=10\ \mathrm{m/s^2}\), радиус \(10^6\) м. Найдите массу планеты.`,
      hints: [
        String.raw`\(M=gR^2/G\).`,
        String.raw`\(\approx1{,}5\cdot10^{23}\) кг.`,
      ],
      answer: String.raw`\(\approx1{,}5\cdot10^{23}\) кг`,
      check: ["1.5e23", "1,5·10²³", "1.5*10^23"],
      solution: [
        { t: "formula", latex: String.raw`M\approx1{,}5\cdot10^{23}.` },
      ],
    },
    {
      id: "phdg-7",
      statement: String.raw`Ускорение на Земле \(g=10\ \mathrm{m/s^2}\). Планета имеет массу в 2 раза больше и радиус в 2 раза больше. Найдите ускорение на её поверхности.`,
      hints: [
        String.raw`\(g_p=g(M_p/M)(R/R_p)^2\).`,
        String.raw`\(g_p=10\cdot2/4=5\).`,
      ],
      answer: "5 м/с²",
      check: ["5", "5м/с²", "5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`g_p=5.` },
      ],
    },
    {
      id: "phdg-8",
      statement: String.raw`Масса планеты \(4\cdot10^{24}\) кг, радиус \(4\cdot10^6\) м. Найдите ускорение свободного падения у поверхности.`,
      hints: [
        String.raw`\(g=GM/R^2\).`,
        String.raw`\(g\approx16{,}7\) м/с².`,
      ],
      answer: String.raw`\(\approx16{,}7\) м/с²`,
      check: ["16.7", "16,7", "16.675", "16,675"],
      solution: [
        { t: "formula", latex: String.raw`g\approx16{,}7.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что расстояние измеряется между центрами тел.",
    "Считают, что сила притяжения зависит от среды.",
    "Путают массу и вес.",
    "Неверно возводят расстояние в квадрат.",
    "Считают, что g одинаково на любой высоте.",
    "Ошибаются в степенях при вычислении с G.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Тяготение", String.raw`\(F=Gm_1m_2/r^2\)`],
      ["Гравитационная постоянная", String.raw`\(G\approx6{,}67\cdot10^{-11}\)`],
      ["У поверхности", String.raw`\(g=GM/R^2\)`],
      ["На высоте", String.raw`\(g_h=GM/(R+h)^2\)`],
      ["Сила тяжести", String.raw`\(F=mg\)`],
      ["Ускорение", String.raw`\(g=F/m\)`],
      ["Масса планеты", String.raw`\(M=gR^2/G\)`],
      ["Сравнение", String.raw`\(g_1/g_2=(M_1/M_2)(R_2/R_1)^2\)`],
    ],
  },

  cards: [
    {
      id: "phdg-card-1",
      front: "Закон всемирного тяготения?",
      back: "F = G m₁m₂/r².",
    },
    {
      id: "phdg-card-2",
      front: "Ускорение у поверхности планеты?",
      back: "g = GM/R².",
    },
    {
      id: "phdg-card-3",
      front: "Как меняется g с высотой?",
      back: "g_h = g(R/(R+h))².",
    },
  ],

  related: ["phys-dyn-newton", "phys-dyn-satellites", "phys-dyn-forces"],
};
