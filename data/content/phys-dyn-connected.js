/* ============================================================
   Тема «Движение связанных тел».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-connected",

  theory: [
    { t: "h", text: "Связанные тела" },
    {
      t: "definition",
      term: "Связанные тела",
      text: "Тела, соединённые нитью, стержнем или соприкасающиеся так, что их движение взаимосвязано.",
    },
    {
      t: "law",
      title: "Неразрывность нити",
      statement: "Если нить нерастяжима, модули ускорений связанных тел одинаковы, а сила натяжения вдоль нити одинакова.",
      formula: String.raw`a_1=a_2,\quad T_1=T_2`,
      conditions: "Нить нерастяжима и невесома.",
      meaning: "Тела движутся как единая система.",
    },
    {
      t: "formula",
      latex: String.raw`a_1=a_2`,
      caption: "Общее ускорение",
      variables: String.raw`\(a_1,a_2\) — модули ускорений.`,
      conditions: "Нерастяжимая нить.",
      example: String.raw`Тела соединены нитью.`,
    },
    {
      t: "formula",
      latex: String.raw`T_1=T_2`,
      caption: "Натяжение нити",
      variables: String.raw`\(T_1,T_2\) — силы натяжения на концах нити.`,
      conditions: "Невесомая нить.",
      example: String.raw`Натяжение одинаково по всей нити.`,
    },
    { t: "h", text: "Движение по горизонтали" },
    {
      t: "law",
      title: "Движение связки тел",
      statement: "Если тела движутся как единое целое, их можно рассматривать как одно тело с суммарной массой.",
      formula: String.raw`F=(m_1+m_2)a`,
      conditions: "Сила направлена вдоль движения.",
      meaning: "Ускорение определяется общей массой.",
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{F}{m_1+m_2}`,
      caption: "Ускорение связанных тел",
      variables: String.raw`\(F\) — внешняя сила.`,
      conditions: "Трения нет.",
      example: String.raw`\(m_1=3\), \(m_2=2\), \(F=10\): \(a=2\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`T=m_2a`,
      caption: "Натяжение нити",
      variables: String.raw`\(m_2\) — масса второго тела.`,
      conditions: String.raw`Сила \(F\) приложена к телу \(m_1\).`,
      example: String.raw`\(a=2\), \(m_2=2\): \(T=4\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{m_2}{m_1+m_2}F`,
      caption: "Натяжение через силу",
      variables: String.raw`\(F\) — внешняя сила.`,
      conditions: "Горизонтальная поверхность без трения.",
      example: String.raw`\(2/(3+2)\cdot10=4\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{m_1}{m_1+m_2}F`,
      caption: "Если сила приложена к m₂",
      variables: String.raw`\(m_1\) — масса переднего тела.`,
      conditions: "Сила приложена к телу m₂.",
      example: String.raw`Натяжение зависит от того, к какому телу приложена сила.`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{F-\mu(m_1+m_2)g}{m_1+m_2}`,
      caption: "Движение с трением",
      variables: String.raw`\(\mu\) — коэффициент трения.`,
      conditions: "Оба тела на горизонтальной поверхности.",
      example: String.raw`Трение уменьшает ускорение.`,
    },
    { t: "h", text: "Машина Атвуда" },
    {
      t: "formula",
      latex: String.raw`a=g\frac{m_1-m_2}{m_1+m_2}`,
      caption: "Ускорение в машине Атвуда",
      variables: String.raw`\(m_1>m_2\) — массы грузов.`,
      conditions: "Нить перекинута через невесомый блок.",
      example: String.raw`\(m_1=3\), \(m_2=1\): \(a=5\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{2m_1m_2}{m_1+m_2}g`,
      caption: "Натяжение в машине Атвуда",
      variables: String.raw`\(m_1,m_2\) — массы.`,
      conditions: "Невесомый блок и нить.",
      example: String.raw`\(m_1=3\), \(m_2=1\): \(T=15\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=(m_1+m_2)a`,
      caption: "Второй закон для системы",
      variables: String.raw`\(F\) — внешняя сила.`,
      conditions: "Тела движутся как единое целое.",
      example: String.raw`Сила равна общей массе на ускорение.`,
    },
    {
      t: "derivation",
      title: "Вывод натяжения нити",
      open: true,
      blocks: [
        { t: "p", text: "Для системы двух тел ускорение равно a = F/(m₁ + m₂)." },
        { t: "p", text: "Рассмотрим тело m₂: на него вдоль движения действует только сила натяжения." },
        { t: "formula", latex: String.raw`T=m_2a=\frac{m_2}{m_1+m_2}F.` },
        { t: "p", text: "Натяжение меньше внешней силы, если m₂ < m₁ + m₂." },
      ],
    },
    {
      t: "theorem",
      title: "Натяжение нити",
      statement: "При движении двух связанных тел по гладкой горизонтальной поверхности натяжение равно T = m₂F/(m₁ + m₂), если сила приложена к m₁.",
      conditions: "Трения нет, нить невесома.",
      proof: [
        { t: "p", text: String.raw`Общее ускорение \(a=F/(m_1+m_2)\).` },
        { t: "p", text: String.raw`Для тела m₂: \(T=m_2a\).` },
        { t: "p", text: "Подстановка даёт формулу." },
      ],
    },
    {
      t: "svg",
      title: "Два связанных тела",
      caption: "Тела соединены нитью и движутся с одинаковым ускорением.",
      svg: String.raw`<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Два связанных тела">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="50" y1="180" x2="510" y2="180"/>
    <rect x="150" y="140" width="80" height="40"/>
    <rect x="310" y="140" width="80" height="40"/>
    <line x1="230" y1="160" x2="310" y2="160"/>
    <line x1="390" y1="160" x2="470" y2="160"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="180" y="130">m₁</text>
    <text x="340" y="130">m₂</text>
    <text x="475" y="150">F</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Связанные тела движутся с одинаковым ускорением, если нить нерастяжима. Их удобно рассматривать как одну систему с суммарной массой, а натяжение находить отдельно для одного из тел.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Сила разгоняет всю связку целиком: ускорение равно силе, делённой на общую массу.",
    blocks: [
      {
        t: "p",
        text: "Сила 10 Н на тела 3 кг и 2 кг даёт ускорение 10/(3 + 2) = 2 м/с².",
      },
      {
        t: "p",
        text: "Натяжение нити меньше внешней силы: оно разгоняет только второе тело.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Два связанных тела массами \(3\) кг и \(2\) кг тянут силой \(10\) Н (трения нет). Найдите ускорение.`,
      steps: [
        {
          text: String.raw`\(a=F/(m_1+m_2)\).`,
          why: "Движение связки.",
        },
        {
          text: String.raw`\(a=10/5=2\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "2 м/с²",
    },
    {
      title: "Средний пример",
      statement: String.raw`Два связанных тела массами \(2\) кг и \(4\) кг тянут силой \(18\) Н. Найдите ускорение.`,
      steps: [
        {
          text: String.raw`\(a=18/(2+4)\).`,
          why: "Общая масса.",
        },
        {
          text: String.raw`\(a=3\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "3 м/с²",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`В машине Атвуда грузы \(3\) кг и \(1\) кг. Найдите ускорение (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(a=g(m_1-m_2)/(m_1+m_2)\).`,
          why: "Формула Атвуда.",
        },
        {
          text: String.raw`\(a=10\cdot2/4=5\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "5 м/с²",
    },
  ],

  problems: [
    {
      id: "phdc-1",
      statement: String.raw`Два связанных тела массами \(3\) кг и \(2\) кг тянут силой \(10\) Н (трения нет). Найдите ускорение.`,
      hints: [
        String.raw`\(a=F/(m_1+m_2)\).`,
        "Ответ 2 м/с².",
      ],
      answer: "2 м/с²",
      check: ["2", "2м/с²", "2 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10/5=2.` },
      ],
    },
    {
      id: "phdc-2",
      statement: String.raw`Два связанных тела массами \(2\) кг и \(4\) кг тянут силой \(18\) Н. Найдите ускорение.`,
      hints: [
        String.raw`\(a=18/(2+4)\).`,
        "Ответ 3 м/с².",
      ],
      answer: "3 м/с²",
      check: ["3", "3м/с²", "3 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=18/6=3.` },
      ],
    },
    {
      id: "phdc-3",
      statement: String.raw`Два связанных тела массами \(3\) кг и \(2\) кг тянут силой \(10\) Н. Найдите натяжение нити, если сила приложена к телу 3 кг.`,
      hints: [
        String.raw`\(T=m_2a\).`,
        String.raw`\(T=2\cdot2=4\) Н.`,
      ],
      answer: "4 Н",
      check: ["4", "4Н", "4 Н"],
      solution: [
        { t: "formula", latex: String.raw`T=4.` },
      ],
    },
    {
      id: "phdc-4",
      statement: String.raw`Два связанных тела массами \(2\) кг и \(4\) кг тянут силой \(18\) Н. Найдите натяжение нити, если сила приложена к телу 2 кг.`,
      hints: [
        String.raw`\(T=m_2a\).`,
        String.raw`\(T=4\cdot3=12\) Н.`,
      ],
      answer: "12 Н",
      check: ["12", "12Н", "12 Н"],
      solution: [
        { t: "formula", latex: String.raw`T=12.` },
      ],
    },
    {
      id: "phdc-5",
      statement: String.raw`Два связанных тела по \(5\) кг тянут силой \(20\) Н. Найдите ускорение.`,
      hints: [
        String.raw`\(a=20/(5+5)\).`,
        "Ответ 2 м/с².",
      ],
      answer: "2 м/с²",
      check: ["2", "2м/с²", "2 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=20/10=2.` },
      ],
    },
    {
      id: "phdc-6",
      statement: String.raw`В машине Атвуда грузы \(3\) кг и \(1\) кг. Найдите ускорение (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(a=g(m_1-m_2)/(m_1+m_2)\).`,
        "Ответ 5 м/с².",
      ],
      answer: "5 м/с²",
      check: ["5", "5м/с²", "5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10\cdot2/4=5.` },
      ],
    },
    {
      id: "phdc-7",
      statement: String.raw`В машине Атвуда грузы \(3\) кг и \(1\) кг. Найдите натяжение нити (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(T=2m_1m_2g/(m_1+m_2)\).`,
        String.raw`\(T=2\cdot3\cdot1\cdot10/4=15\) Н.`,
      ],
      answer: "15 Н",
      check: ["15", "15Н", "15 Н"],
      solution: [
        { t: "formula", latex: String.raw`T=15.` },
      ],
    },
    {
      id: "phdc-8",
      statement: String.raw`В машине Атвуда грузы \(4\) кг и \(1\) кг. Найдите ускорение (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(a=g(4-1)/(4+1)\).`,
        "Ответ 6 м/с².",
      ],
      answer: "6 м/с²",
      check: ["6", "6м/с²", "6 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10\cdot3/5=6.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что натяжение нити равно внешней силе.",
    "Забывают, что ускорения связанных тел одинаковы по модулю.",
    "Применяют формулу связки к телам, движущимся с разными ускорениями.",
    "Путают, к какому телу приложена внешняя сила.",
    "Не учитывают трение при движении по поверхности.",
    "Ошибаются в формуле машины Атвуда, меняя массы местами.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Общее ускорение", String.raw`\(a=F/(m_1+m_2)\)`],
      ["Натяжение", String.raw`\(T=m_2a\)`],
      ["Натяжение через силу", String.raw`\(m_2F/(m_1+m_2)\)`],
      ["С трением", String.raw`\(a=(F-\mu(m_1+m_2)g)/(m_1+m_2)\)`],
      ["Атвуд: ускорение", String.raw`\(g(m_1-m_2)/(m_1+m_2)\)`],
      ["Атвуд: натяжение", String.raw`\(2m_1m_2g/(m_1+m_2)\)`],
      ["Нить", String.raw`\(a_1=a_2\)`],
      ["Нить", String.raw`\(T_1=T_2\)`],
    ],
  },

  cards: [
    {
      id: "phdc-card-1",
      front: "Ускорение связанных тел?",
      back: "a = F/(m₁ + m₂).",
    },
    {
      id: "phdc-card-2",
      front: "Общая масса связанных тел?",
      back: "Сумма масс.",
    },
    {
      id: "phdc-card-3",
      front: "Натяжение нити, действующее на второе тело?",
      back: "T = m₂a.",
    },
  ],

  related: ["phys-dyn-newton", "phys-con-momentum", "phys-dyn-incline"],
};
