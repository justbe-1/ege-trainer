/* ============================================================
   Тема «Импульс и закон сохранения импульса».
   Раздел: Законы сохранения (физика).
   ============================================================ */

export default {
  id: "phys-con-momentum",

  theory: [
    { t: "h", text: "Импульс тела" },
    {
      t: "definition",
      term: "Импульс тела",
      text: String.raw`Векторная величина, равная произведению массы тела на его скорость: \(\vec p=m\vec v\).`,
    },
    {
      t: "formula",
      latex: String.raw`\vec p=m\vec v`,
      caption: "Импульс тела",
      variables: String.raw`\(m\) — масса, \(\vec v\) — скорость.`,
      conditions: "Векторная величина.",
      example: String.raw`\(m=2\), \(v=3\): \(p=6\) кг·м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`p=mv`,
      caption: "Модуль импульса",
      variables: String.raw`\(v\) — модуль скорости.`,
      conditions: "Для расчёта модуля.",
      example: String.raw`\(2\cdot3=6\) кг·м/с.`,
    },
    {
      t: "definition",
      term: "Импульс силы",
      text: String.raw`Произведение силы на время её действия: \(\vec F\Delta t\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta\vec p=\vec F\Delta t`,
      caption: "Импульс силы",
      variables: String.raw`\(\Delta\vec p\) — изменение импульса.`,
      conditions: "Постоянная сила.",
      example: String.raw`Сила 10 Н действует 2 с: изменение импульса 20 кг·м/с.`,
    },
    {
      t: "law",
      title: "Импульс силы",
      statement: "Изменение импульса тела равно импульсу действующей на него силы.",
      formula: String.raw`\Delta\vec p=\vec F\Delta t`,
      conditions: "Сила постоянна.",
      meaning: "Одинаковое изменение импульса можно получить большой силой за малое время или малой силой за большое время.",
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{kg\cdot m/s}=1\ \mathrm{N\cdot s}`,
      caption: "Единица импульса",
      variables: String.raw`Импульс силы и импульс тела.`,
      conditions: "СИ.",
      example: String.raw`Единицы совпадают.`,
    },
    { t: "h", text: "Закон сохранения импульса" },
    {
      t: "law",
      title: "Закон сохранения импульса",
      statement: "В замкнутой системе векторная сумма импульсов тел остаётся постоянной.",
      formula: String.raw`\vec p_1+\vec p_2=\vec p_1'+\vec p_2'`,
      conditions: "Система замкнута.",
      meaning: "Внешние силы отсутствуют или их сумма равна нулю.",
    },
    {
      t: "formula",
      latex: String.raw`\vec p_1+\vec p_2=\vec p_1'+\vec p_2'`,
      caption: "Закон сохранения импульса",
      variables: String.raw`\(\vec p_i\) — импульсы до и после.`,
      conditions: "Замкнутая система.",
      example: String.raw`После столкновения сумма импульсов та же.`,
    },
    {
      t: "formula",
      latex: String.raw`m_1v_1+m_2v_2=m_1v_1'+m_2v_2'`,
      caption: "В проекциях на ось",
      variables: String.raw`\(v_i\) — проекции скоростей.`,
      conditions: "Движение вдоль одной оси.",
      example: String.raw`Для двух тел на прямой.`,
    },
    {
      t: "definition",
      term: "Замкнутая система",
      text: "Система тел, на которую не действуют внешние силы или их равнодействующая равна нулю.",
    },
    { t: "h", text: "Применение" },
    {
      t: "formula",
      latex: String.raw`m_1v_1+m_2v_2=(m_1+m_2)v'`,
      caption: "Неупругий удар",
      variables: String.raw`\(v'\) — общая скорость после удара.`,
      conditions: "Тела слипаются.",
      example: String.raw`\(m_1=2\), \(v_1=3\), \(m_2=1\), \(v_2=0\): \(v'=2\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v'=\frac{m_1v_1+m_2v_2}{m_1+m_2}`,
      caption: "Скорость после неупругого удара",
      variables: String.raw`\(v'\) — общая скорость.`,
      conditions: "Тела слипаются.",
      example: String.raw`\((2\cdot3+1\cdot0)/3=2\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v_1'=\frac{m_1-m_2}{m_1+m_2}v_1`,
      caption: "Упругий удар: первое тело",
      variables: String.raw`\(v_1'\) — скорость первого тела после удара.`,
      conditions: String.raw`Второе тело первоначально покоится, удар упругий.`,
      example: String.raw`\(m_1=2\), \(m_2=1\), \(v_1=3\): \(v_1'=1\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v_2'=\frac{2m_1}{m_1+m_2}v_1`,
      caption: "Упругий удар: второе тело",
      variables: String.raw`\(v_2'\) — скорость второго тела после удара.`,
      conditions: String.raw`Второе тело первоначально покоится, удар упругий.`,
      example: String.raw`\(m_1=2\), \(m_2=1\), \(v_1=3\): \(v_2'=4\) м/с.`,
    },
    {
      t: "derivation",
      title: "Закон сохранения импульса из третьего закона Ньютона",
      open: true,
      blocks: [
        { t: "p", text: String.raw`На тела действуют силы взаимодействия \(F_{12}\) и \(F_{21}\), причём \(F_{12}=-F_{21}\).` },
        { t: "p", text: "По второму закону изменения импульсов тел равны этим силам." },
        { t: "formula", latex: String.raw`\Delta\vec p_1=\vec F_{12}\Delta t,\quad \Delta\vec p_2=\vec F_{21}\Delta t.` },
        { t: "p", text: "Складываем и получаем равенство нулю суммарного изменения импульса." },
        { t: "formula", latex: String.raw`\vec p_1+\vec p_2=\vec p_1'+\vec p_2'.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон сохранения импульса",
      statement: "В замкнутой системе сумма внешних сил равна нулю, поэтому суммарный импульс сохраняется.",
      conditions: "Система замкнута.",
      proof: [
        { t: "p", text: "По второму закону Ньютона изменение суммарного импульса равно импульсу внешних сил." },
        { t: "p", text: "В замкнутой системе внешних сил нет, значит, изменение равно нулю." },
      ],
    },
    {
      t: "svg",
      title: "Сохранение импульса при столкновении",
      caption: "Суммарный импульс тел до и после взаимодействия одинаков.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сохранение импульса при столкновении">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="50" y1="100" x2="510" y2="100"/>
    <line x1="50" y1="220" x2="510" y2="220"/>
    <rect x="130" y="60" width="70" height="40"/>
    <rect x="330" y="60" width="70" height="40"/>
    <rect x="230" y="180" width="120" height="40"/>
    <line x1="200" y1="80" x2="270" y2="80"/>
    <line x1="400" y1="80" x2="330" y2="80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="260" y="50">до</text>
    <text x="260" y="260">после</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Импульс — векторная величина. В замкнутой системе суммарный импульс сохраняется, что позволяет решать задачи о столкновениях и взаимодействиях тел.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Импульс — это произведение массы на скорость. В замкнутой системе сумма импульсов не меняется.",
    blocks: [
      {
        t: "p",
        text: "Тело массой 2 кг на скорости 3 м/с имеет импульс 2 · 3 = 6 кг·м/с.",
      },
      {
        t: "p",
        text: "После неупругого удара двух тел их общая скорость находится из закона сохранения импульса.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело массой \(2\) кг движется со скоростью \(3\ \mathrm{m/s}\). Найдите его импульс.`,
      steps: [
        {
          text: String.raw`\(p=mv\).`,
          why: "Определение импульса.",
        },
        {
          text: String.raw`\(p=2\cdot3=6\) кг·м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "6 кг·м/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Импульс тела \(20\ \mathrm{kg\cdot m/s}\), масса \(4\) кг. Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(v=p/m\).`,
          why: "Выражение скорости.",
        },
        {
          text: String.raw`\(v=20/4=5\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 м/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тела массами \(2\) кг и \(1\) кг движутся навстречу: первое со скоростью \(3\ \mathrm{m/s}\), второе — \(0\). После неупругого удара найдите общую скорость.`,
      steps: [
        {
          text: String.raw`\(m_1v_1+m_2v_2=(m_1+m_2)v'\).`,
          why: "Закон сохранения импульса.",
        },
        {
          text: String.raw`\(v'=(2\cdot3+1\cdot0)/3=2\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 м/с",
    },
  ],

  problems: [
    {
      id: "phcm-1",
      statement: String.raw`Тело массой \(2\) кг движется со скоростью \(3\ \mathrm{m/s}\). Найдите его импульс.`,
      hints: [
        String.raw`\(p=mv\).`,
        "Ответ 6 кг·м/с.",
      ],
      answer: "6 кг·м/с",
      check: ["6", "6кг·м/с", "6 кг·м/с"],
      solution: [
        { t: "formula", latex: String.raw`p=2\cdot3=6.` },
      ],
    },
    {
      id: "phcm-2",
      statement: String.raw`Тело массой \(5\) кг движется со скоростью \(2\ \mathrm{m/s}\). Найдите импульс.`,
      hints: [
        String.raw`\(p=mv\).`,
        "Ответ 10 кг·м/с.",
      ],
      answer: "10 кг·м/с",
      check: ["10", "10кг·м/с", "10 кг·м/с"],
      solution: [
        { t: "formula", latex: String.raw`p=5\cdot2=10.` },
      ],
    },
    {
      id: "phcm-3",
      statement: String.raw`Импульс тела \(20\ \mathrm{kg\cdot m/s}\), масса \(4\) кг. Найдите скорость.`,
      hints: [
        String.raw`\(v=p/m\).`,
        "Ответ 5 м/с.",
      ],
      answer: "5 м/с",
      check: ["5", "5м/с", "5 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=20/4=5.` },
      ],
    },
    {
      id: "phcm-4",
      statement: String.raw`Тело массой \(3\) кг движется со скоростью \(4\ \mathrm{m/s}\). Найдите импульс.`,
      hints: [
        String.raw`\(p=mv\).`,
        "Ответ 12 кг·м/с.",
      ],
      answer: "12 кг·м/с",
      check: ["12", "12кг·м/с", "12 кг·м/с"],
      solution: [
        { t: "formula", latex: String.raw`p=3\cdot4=12.` },
      ],
    },
    {
      id: "phcm-5",
      statement: String.raw`Импульс тела \(15\ \mathrm{kg\cdot m/s}\), масса \(3\) кг. Найдите скорость.`,
      hints: [
        String.raw`\(v=p/m\).`,
        "Ответ 5 м/с.",
      ],
      answer: "5 м/с",
      check: ["5", "5м/с", "5 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=15/3=5.` },
      ],
    },
    {
      id: "phcm-6",
      statement: String.raw`Тела массами \(2\) кг и \(1\) кг движутся в одну сторону со скоростями \(3\ \mathrm{m/s}\) и \(0\). Найдите суммарный импульс.`,
      hints: [
        String.raw`\(p=m_1v_1+m_2v_2\).`,
        "Ответ 6 кг·м/с.",
      ],
      answer: "6 кг·м/с",
      check: ["6", "6кг·м/с", "6 кг·м/с"],
      solution: [
        { t: "formula", latex: String.raw`p=2\cdot3+1\cdot0=6.` },
      ],
    },
    {
      id: "phcm-7",
      statement: String.raw`Тела массами \(2\) кг и \(1\) кг движутся навстречу: первое со скоростью \(3\ \mathrm{m/s}\), второе — \(0\). После неупругого удара найдите общую скорость.`,
      hints: [
        String.raw`\(v'=(m_1v_1+m_2v_2)/(m_1+m_2)\).`,
        "Ответ 2 м/с.",
      ],
      answer: "2 м/с",
      check: ["2", "2м/с", "2 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v'=6/3=2.` },
      ],
    },
    {
      id: "phcm-8",
      statement: String.raw`Тела массами \(3\) кг и \(1\) кг движутся навстречу: первое со скоростью \(2\ \mathrm{m/s}\), второе — \(0\). После неупругого удара найдите общую скорость.`,
      hints: [
        String.raw`\(v'=3\cdot2/(3+1)\).`,
        "Ответ 1,5 м/с.",
      ],
      answer: "1,5 м/с",
      check: ["1.5", "1,5", "1.5м/с", "1,5 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v'=6/4=1{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают импульс скалярной величиной.",
    "Забывают учитывать направление скоростей при записи закона сохранения.",
    "Применяют закон сохранения в незамкнутой системе.",
    "Путают импульс тела и импульс силы.",
    "Неверно считают, что при неупругом ударе сохраняется механическая энергия.",
    "Ошибаются в знаках при движении тел навстречу.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Импульс тела", String.raw`\(p=mv\)`],
      ["Импульс силы", String.raw`\(\Delta p=F\Delta t\)`],
      ["Сохранение", String.raw`\(\vec p_1+\vec p_2=\vec p_1'+\vec p_2'\)`],
      ["В проекциях", String.raw`\(m_1v_1+m_2v_2=m_1v_1'+m_2v_2'\)`],
      ["Неупругий удар", String.raw`\(m_1v_1+m_2v_2=(m_1+m_2)v'\)`],
      ["Общая скорость", String.raw`\(v'=(m_1v_1+m_2v_2)/(m_1+m_2)\)`],
      ["Единица", String.raw`\(1\ \mathrm{kg\cdot m/s}=1\ \mathrm{N\cdot s}\)`],
      ["Замкнутая система", "Суммарный импульс сохраняется"],
    ],
  },

  cards: [
    {
      id: "phcm-card-1",
      front: "Импульс тела?",
      back: "p = mv.",
    },
    {
      id: "phcm-card-2",
      front: "Закон сохранения импульса?",
      back: "Суммарный импульс замкнутой системы сохраняется.",
    },
    {
      id: "phcm-card-3",
      front: "Импульс силы?",
      back: "Δp = FΔt.",
    },
  ],

  related: ["phys-dyn-newton", "phys-con-collisions", "phys-con-work-energy"],
};
