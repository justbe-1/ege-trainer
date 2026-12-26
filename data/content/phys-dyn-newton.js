/* ============================================================
   Тема «Законы Ньютона».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-newton",

  theory: [
    { t: "h", text: "Первый закон Ньютона" },
    {
      t: "definition",
      term: "Инерциальная система отсчёта",
      text: "Система отсчёта, в которой тело без действия сил движется равномерно и прямолинейно или покоится.",
    },
    {
      t: "law",
      title: "Первый закон Ньютона",
      statement: "Существуют инерциальные системы отсчёта, в которых тело сохраняет состояние покоя или равномерного прямолинейного движения, если на него не действуют силы или их равнодействующая равна нулю.",
      formula: String.raw`\sum \vec F_i=0\Rightarrow \vec v=\mathrm{const}`,
      conditions: "Инерциальная система отсчёта.",
      meaning: "Без внешнего воздействия скорость тела не меняется.",
    },
    {
      t: "formula",
      latex: String.raw`\vec v=\mathrm{const}`,
      caption: "Равномерное движение без сил",
      variables: String.raw`\(\vec v\) — скорость тела.`,
      conditions: "Равнодействующая сила равна нулю.",
      example: String.raw`Покоящееся тело остаётся в покое.`,
    },
    { t: "h", text: "Второй закон Ньютона" },
    {
      t: "law",
      title: "Второй закон Ньютона",
      statement: "Ускорение тела прямо пропорционально равнодействующей силе и обратно пропорционально массе тела.",
      formula: String.raw`\vec F=m\vec a`,
      conditions: "Инерциальная система отсчёта.",
      meaning: "Сила — причина ускорения.",
    },
    {
      t: "formula",
      latex: String.raw`\vec F=m\vec a`,
      caption: "Второй закон Ньютона",
      variables: String.raw`\(\vec F\) — равнодействующая сила, \(m\) — масса, \(\vec a\) — ускорение.`,
      conditions: "Инерциальная система отсчёта.",
      example: String.raw`\(F=10\) Н, \(m=2\) кг: \(a=5\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`\vec a=\frac{\vec F}{m}`,
      caption: "Ускорение",
      variables: String.raw`\(m>0\).`,
      conditions: "Векторная форма.",
      example: String.raw`\(10/2=5\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`F_x=ma_x`,
      caption: "В проекциях",
      variables: String.raw`\(F_x,a_x\) — проекции на ось.`,
      conditions: "Движение вдоль оси Ox.",
      example: String.raw`\(F_x=6\) Н, \(m=2\) кг: \(a_x=3\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`\vec F=m\frac{\Delta \vec v}{\Delta t}`,
      caption: "Через изменение скорости",
      variables: String.raw`\(\Delta \vec v\) — изменение скорости.`,
      conditions: "Постоянная масса.",
      example: String.raw`Изменение скорости за время даёт силу.`,
    },
    {
      t: "formula",
      latex: String.raw`m=\frac{F}{a}`,
      caption: "Масса",
      variables: String.raw`\(F\) — сила, \(a\) — ускорение.`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(F=20\) Н, \(a=4\) м/с²: \(m=5\) кг.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{N}=1\ \mathrm{kg\cdot m/s^2}`,
      caption: "Единица силы",
      variables: String.raw`Ньютон — производная единица.`,
      conditions: "СИ.",
      example: String.raw`\(F=ma\): кг · м/с².`,
    },
    { t: "h", text: "Третий закон Ньютона" },
    {
      t: "law",
      title: "Третий закон Ньютона",
      statement: "Силы, с которыми два тела действуют друг на друга, равны по модулю, противоположны по направлению и приложены к разным телам.",
      formula: String.raw`\vec F_{12}=-\vec F_{21}`,
      conditions: "Два взаимодействующих тела.",
      meaning: "Действие всегда вызывает равное по модулю противодействие.",
    },
    {
      t: "formula",
      latex: String.raw`\vec F_{12}=-\vec F_{21}`,
      caption: "Третий закон",
      variables: String.raw`\(\vec F_{12}\) — сила действия первого тела на второе.`,
      conditions: "Силы приложены к разным телам.",
      example: String.raw`Тело действует на опору с силой 50 Н; опора — на тело с силой 50 Н.`,
    },
    {
      t: "formula",
      latex: String.raw`\vec R=\vec F_1+\vec F_2+\ldots`,
      caption: "Равнодействующая сила",
      variables: String.raw`\(\vec R\) — векторная сумма сил.`,
      conditions: "Принцип суперпозиции.",
      example: String.raw`\(10\) Н вправо и \(15\) Н влево: \(5\) Н влево.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum \vec F_i=0`,
      caption: "Условие равновесия",
      variables: String.raw`\(\vec F_i\) — действующие силы.`,
      conditions: "Тело покоится или движется равномерно.",
      example: String.raw`Груз на нити: \(T=mg\).`,
    },
    { t: "h", text: "Связь с кинематикой" },
    {
      t: "derivation",
      title: "Второй закон и равноускоренное движение",
      open: true,
      blocks: [
        { t: "p", text: String.raw`Из второго закона \(a=F/m\) при постоянной силе.` },
        { t: "p", text: "Подставим в формулу скорости равноускоренного движения:" },
        { t: "formula", latex: String.raw`v=v_0+at=v_0+\frac Fm t.` },
        { t: "p", text: "Путь также определяется через ускорение:" },
        { t: "formula", latex: String.raw`s=v_0t+\frac{F}{2m}t^2.` },
      ],
    },
    {
      t: "theorem",
      title: "Равнодействующая сила",
      statement: "Несколько сил, действующих на тело, эквивалентны их векторной сумме.",
      conditions: "Принцип суперпозиции.",
      proof: [
        { t: "p", text: "Силы складываются по правилу параллелограмма." },
        { t: "p", text: String.raw`Ускорение определяется равнодействующей: \(\vec a=\vec R/m\).` },
      ],
    },
    {
      t: "svg",
      title: "Силы, действующие на тело",
      caption: "На тело действуют сила тяжести, реакция опоры, сила тяги и трение.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Силы, действующие на тело">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="220" y="140" width="80" height="50"/>
    <line x1="260" y1="140" x2="260" y2="60"/>
    <line x1="260" y1="190" x2="260" y2="270"/>
    <line x1="300" y1="165" x2="390" y2="165"/>
    <line x1="220" y1="165" x2="130" y2="165"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="270" y="60">N</text>
    <text x="270" y="290">mg</text>
    <text x="400" y="170">F</text>
    <text x="90" y="170">Fтр</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Законы Ньютона связывают силы и движение. Первый закон задаёт инерциальные системы, второй связывает силу, массу и ускорение, третий описывает взаимодействие тел.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Сила меняет скорость, масса сопротивляется изменению, а силы в природе действуют парами.",
    blocks: [
      {
        t: "p",
        text: "Сила 10 Н на тело массой 2 кг даёт ускорение 5 м/с².",
      },
      {
        t: "p",
        text: "Если тело действует на опору с силой 50 Н, опора действует на тело с силой 50 Н.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сила \(10\) Н действует на тело массой \(2\) кг. Найдите ускорение.`,
      steps: [
        {
          text: String.raw`\(a=F/m\).`,
          why: "Второй закон Ньютона.",
        },
        {
          text: String.raw`\(a=10/2=5\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "5 м/с²",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело массой \(5\) кг движется с ускорением \(3\ \mathrm{m/s^2}\). Найдите действующую силу.`,
      steps: [
        {
          text: String.raw`\(F=ma\).`,
          why: "Второй закон Ньютона.",
        },
        {
          text: String.raw`\(F=5\cdot3=15\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "15 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Сила \(20\) Н сообщает телу ускорение \(4\ \mathrm{m/s^2}\). Найдите массу.`,
      steps: [
        {
          text: String.raw`\(m=F/a\).`,
          why: "Выражение массы.",
        },
        {
          text: String.raw`\(m=20/4=5\) кг.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 кг",
    },
  ],

  problems: [
    {
      id: "phdn-1",
      statement: String.raw`Сила \(10\) Н действует на тело массой \(2\) кг. Найдите ускорение.`,
      hints: [
        String.raw`\(a=F/m\).`,
        "Ответ 5 м/с².",
      ],
      answer: "5 м/с²",
      check: ["5", "5м/с²", "5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10/2=5.` },
      ],
    },
    {
      id: "phdn-2",
      statement: String.raw`Тело массой \(5\) кг движется с ускорением \(3\ \mathrm{m/s^2}\). Найдите действующую силу.`,
      hints: [
        String.raw`\(F=ma\).`,
        "Ответ 15 Н.",
      ],
      answer: "15 Н",
      check: ["15", "15Н", "15 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=5\cdot3=15.` },
      ],
    },
    {
      id: "phdn-3",
      statement: String.raw`Сила \(20\) Н сообщает телу ускорение \(4\ \mathrm{m/s^2}\). Найдите массу.`,
      hints: [
        String.raw`\(m=F/a\).`,
        "Ответ 5 кг.",
      ],
      answer: "5 кг",
      check: ["5", "5кг", "5 кг"],
      solution: [
        { t: "formula", latex: String.raw`m=20/4=5.` },
      ],
    },
    {
      id: "phdn-4",
      statement: String.raw`На тело массой \(10\) кг действует сила \(20\) Н. Найдите ускорение.`,
      hints: [
        String.raw`\(a=20/10\).`,
        "Ответ 2 м/с².",
      ],
      answer: "2 м/с²",
      check: ["2", "2м/с²", "2 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=20/10=2.` },
      ],
    },
    {
      id: "phdn-5",
      statement: String.raw`Сила \(30\) Н действует на тело массой \(6\) кг. Найдите ускорение.`,
      hints: [
        String.raw`\(a=30/6\).`,
        "Ответ 5 м/с².",
      ],
      answer: "5 м/с²",
      check: ["5", "5м/с²", "5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=30/6=5.` },
      ],
    },
    {
      id: "phdn-6",
      statement: String.raw`Тело действует на опору с силой \(50\) Н. С какой силой опора действует на тело?`,
      hints: [
        "Третий закон Ньютона.",
        "Ответ 50 Н.",
      ],
      answer: "50 Н",
      check: ["50", "50Н", "50 Н"],
      solution: [
        { t: "p", text: "По третьему закону сила равна 50 Н." },
      ],
    },
    {
      id: "phdn-7",
      statement: String.raw`На тело действуют силы \(10\) Н вправо и \(15\) Н влево. Найдите равнодействующую.`,
      hints: [
        "Сложите как векторы.",
        "Ответ 5 Н влево.",
      ],
      answer: "5 Н влево",
      check: ["5", "5Н", "5 Н", "5 влево", "5 Н влево"],
      solution: [
        { t: "p", text: "Равнодействующая 5 Н направлена влево." },
      ],
    },
    {
      id: "phdn-8",
      statement: String.raw`Сила \(40\) Н действует на тело массой \(8\) кг. Найдите ускорение.`,
      hints: [
        String.raw`\(a=40/8\).`,
        "Ответ 5 м/с².",
      ],
      answer: "5 м/с²",
      check: ["5", "5м/с²", "5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=40/8=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что сила нужна для поддержания равномерного движения.",
    "Путают массу и вес.",
    "Не учитывают направление сил при сложении.",
    "Применяют второй закон без равнодействующей силы.",
    "Считают, что силы действия и противодействия приложены к одному телу.",
    "Не переводят единицы измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Закон", "Формула"],
    rows: [
      ["Первый закон", String.raw`\(\sum \vec F=0\Rightarrow \vec v=\mathrm{const}\)`],
      ["Второй закон", String.raw`\(\vec F=m\vec a\)`],
      ["Ускорение", String.raw`\(\vec a=\vec F/m\)`],
      ["Проекция", String.raw`\(F_x=ma_x\)`],
      ["Третий закон", String.raw`\(\vec F_{12}=-\vec F_{21}\)`],
      ["Равнодействующая", String.raw`\(\vec R=\sum \vec F_i\)`],
      ["Единица силы", String.raw`\(1\ \mathrm{N}=1\ \mathrm{kg\cdot m/s^2}\)`],
      ["Изменение скорости", String.raw`\(\vec F=m\Delta \vec v/\Delta t\)`],
    ],
  },

  cards: [
    {
      id: "phdn-card-1",
      front: "Второй закон Ньютона?",
      back: "F = ma.",
    },
    {
      id: "phdn-card-2",
      front: "Ускорение через силу и массу?",
      back: "a = F/m.",
    },
    {
      id: "phdn-card-3",
      front: "Третий закон Ньютона?",
      back: "Силы взаимодействия равны по модулю и противоположны по направлению.",
    },
  ],

  related: ["phys-dyn-forces", "phys-dyn-incline", "phys-kin-accelerated"],
};
