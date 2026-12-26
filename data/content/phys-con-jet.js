/* ============================================================
   Тема «Реактивное движение».
   Раздел: Законы сохранения (физика).
   ============================================================ */

export default {
  id: "phys-con-jet",

  theory: [
    { t: "h", text: "Реактивное движение" },
    {
      t: "definition",
      term: "Реактивное движение",
      text: "Движение тела, возникающее вследствие отделения от него части массы с некоторой скоростью.",
    },
    {
      t: "definition",
      term: "Реактивная сила",
      text: "Сила, возникающая при выбросе массы и равная произведению скорости истечения на массовый расход.",
    },
    {
      t: "law",
      title: "Закон сохранения импульса для реактивного движения",
      statement: "До старта суммарный импульс системы «ракета + топливо» равен нулю; после выброса газов ракета и газы получают противоположно направленные импульсы.",
      formula: String.raw`m_1v_1+m_2v_2=0`,
      conditions: "Замкнутая система, внешние силы отсутствуют.",
      meaning: "Импульс ракеты равен по модулю импульсу выброшенных газов.",
    },
    {
      t: "formula",
      latex: String.raw`\vec p_1+\vec p_2=0`,
      caption: "Сохранение импульса",
      variables: String.raw`\(\vec p_1,\vec p_2\) — импульсы ракеты и газов.`,
      conditions: "До старта система покоится.",
      example: String.raw`Импульсы направлены противоположно.`,
    },
    {
      t: "formula",
      latex: String.raw`m_1v_1=m_2v_2`,
      caption: "Модули импульсов",
      variables: String.raw`\(m_1\) — масса ракеты, \(m_2\) — масса газов.`,
      conditions: "Одномерный случай.",
      example: String.raw`\(m_2=0{,}5\), \(v_2=10\), \(m_1=2\): \(v_1=2{,}5\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`F=u\frac{\Delta m}{\Delta t}`,
      caption: "Реактивная сила",
      variables: String.raw`\(u\) — скорость истечения газов, \(\Delta m/\Delta t\) — массовый расход.`,
      conditions: "Реактивная тяга.",
      example: String.raw`\(u=2000\), \(\Delta m/\Delta t=5\): \(F=10000\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=ma`,
      caption: "Второй закон для ракеты",
      variables: String.raw`\(F\) — реактивная сила, \(m\) — масса ракеты.`,
      conditions: "В данный момент.",
      example: String.raw`Тяга сообщает ракете ускорение.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta m=M_0-M`,
      caption: "Масса выброшенного топлива",
      variables: String.raw`\(M_0\) — начальная масса, \(M\) — конечная масса.`,
      conditions: "Без внешних сил.",
      example: String.raw`Часть массы превращается в газы.`,
    },
    { t: "h", text: "Формула Циолковского" },
    {
      t: "formula",
      latex: String.raw`v=u\ln\frac{M_0}{M}`,
      caption: "Формула Циолковского",
      variables: String.raw`\(v\) — скорость ракеты, \(u\) — скорость истечения, \(M_0\) — начальная масса, \(M\) — конечная масса.`,
      conditions: "Без внешних сил, однокомпонентная реактивная тяга.",
      example: String.raw`\(u=2000\), \(M_0/M=2\): \(v\approx1386\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`M=M_0e^{-v/u}`,
      caption: "Конечная масса",
      variables: String.raw`\(M\) — конечная масса ракеты.`,
      conditions: "Формула Циолковского.",
      example: String.raw`Чем больше требуемая скорость, тем меньше конечная масса.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{M_0}{M}`,
      caption: "Отношение масс",
      variables: String.raw`\(k\) — число Циолковского.`,
      conditions: String.raw`\(M_0>M\).`,
      example: String.raw`\(k=2\): \(v=u\ln2\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=u\ln k`,
      caption: "Скорость через отношение масс",
      variables: String.raw`\(k=M_0/M\).`,
      conditions: "Без внешних сил.",
      example: String.raw`\(k=e\): \(v=u\).`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\max}=u\ln\frac{M_0}{M_{\mathrm{final}}}`,
      caption: "Максимальная скорость",
      variables: String.raw`\(M_{\mathrm{final}}\) — масса после выработки топлива.`,
      conditions: "Вся доступная масса выброшена.",
      example: String.raw`Предел определяется отношением масс.`,
    },
    {
      t: "law",
      title: "Формула Циолковского",
      statement: "Скорость ракеты растёт пропорционально скорости истечения и логарифму отношения начальной и конечной масс.",
      formula: String.raw`v=u\ln\frac{M_0}{M}`,
      conditions: "Отсутствуют внешние силы.",
      meaning: "Для большей скорости нужна большая доля топлива.",
    },
    {
      t: "derivation",
      title: "Вывод формулы Циолковского",
      open: true,
      blocks: [
        { t: "p", text: "За малое время Δt ракета массы M выбрасывает массу Δm со скоростью u относительно ракеты." },
        { t: "p", text: "По закону сохранения импульса: M Δv = u Δm." },
        { t: "p", text: "Масса ракеты уменьшается: Δm = −ΔM." },
        { t: "formula", latex: String.raw`M\,\mathrm{d}v=-u\,\mathrm{d}M.` },
        { t: "p", text: "Разделяем переменные и интегрируем от M₀ до M:" },
        { t: "formula", latex: String.raw`v=u\ln\frac{M_0}{M}.` },
      ],
    },
    {
      t: "theorem",
      title: "Импульс системы при реактивном движении",
      statement: "Если внешние силы отсутствуют, суммарный импульс ракеты и выброшенных газов сохраняется.",
      conditions: "Замкнутая система.",
      proof: [
        { t: "p", text: "До старта импульс системы равен нулю." },
        { t: "p", text: String.raw`После выброса \(m_1\vec v_1+m_2\vec v_2=0\).` },
      ],
    },
    {
      t: "svg",
      title: "Реактивное движение ракеты",
      caption: "Газы выбрасываются вниз, ракета движется вверх.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Реактивное движение ракеты">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="260,60 300,60 310,180 250,180"/>
    <polygon points="260,60 280,30 300,60"/>
    <line x1="280" y1="180" x2="280" y2="270"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="325" y="120">v</text>
    <text x="290" y="285">газы</text>
    <text x="230" y="45">F</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Реактивное движение основано на законе сохранения импульса. Ракета получает импульс, противоположный импульсу выброшенных газов; формула Циолковского связывает скорость с отношением масс.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Ракета отталкивается от газов, которые сама выбрасывает. Чем быстрее и больше газов, тем больше тяга.",
    blocks: [
      {
        t: "p",
        text: "Если газы уходят вниз, ракета движется вверх.",
      },
      {
        t: "p",
        text: "Формула Циолковского: v = u ln(M₀/M).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Ракета массы \(2\) кг выбрасывает \(0{,}5\) кг газов со скоростью \(10\ \mathrm{m/s}\). Найдите скорость ракеты.`,
      steps: [
        {
          text: String.raw`\(m_1v_1=m_2v_2\).`,
          why: "Закон сохранения импульса.",
        },
        {
          text: String.raw`\(v_1=0{,}5\cdot10/2=2{,}5\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "2,5 м/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Скорость истечения газов \(u=2000\ \mathrm{m/s}\), отношение масс \(M_0/M=2\). Найдите скорость ракеты.`,
      steps: [
        {
          text: String.raw`\(v=u\ln(M_0/M)\).`,
          why: "Формула Циолковского.",
        },
        {
          text: String.raw`\(v=2000\ln2\approx1386\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1386 м/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Скорость истечения \(1500\ \mathrm{m/s}\), отношение масс \(M_0/M=2\). Найдите скорость ракеты.`,
      steps: [
        {
          text: String.raw`\(v=1500\ln2\).`,
          why: "Формула Циолковского.",
        },
        {
          text: String.raw`\(v\approx1039{,}7\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1039,7 м/с",
    },
  ],

  problems: [
    {
      id: "phcj-1",
      statement: String.raw`Ракета массы \(2\) кг выбрасывает \(0{,}5\) кг газов со скоростью \(10\ \mathrm{m/s}\). Найдите скорость ракеты.`,
      hints: [
        String.raw`\(m_1v_1=m_2v_2\).`,
        "Ответ 2,5 м/с.",
      ],
      answer: "2,5 м/с",
      check: ["2.5", "2,5", "2.5м/с", "2,5 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v_1=2{,}5.` },
      ],
    },
    {
      id: "phcj-2",
      statement: String.raw`Ракета массы \(3\) кг выбрасывает \(1\) кг газов со скоростью \(6\ \mathrm{m/s}\). Найдите скорость ракеты.`,
      hints: [
        String.raw`\(m_1v_1=m_2v_2\).`,
        "Ответ 2 м/с.",
      ],
      answer: "2 м/с",
      check: ["2", "2м/с", "2 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v_1=2.` },
      ],
    },
    {
      id: "phcj-3",
      statement: String.raw`Скорость истечения газов \(2000\ \mathrm{m/s}\), отношение масс \(M_0/M=2\). Найдите скорость ракеты.`,
      hints: [
        String.raw`\(v=u\ln2\).`,
        String.raw`\(v\approx1386\) м/с.`,
      ],
      answer: "≈1386 м/с",
      check: ["1386", "1386.3", "1386,3"],
      solution: [
        { t: "formula", latex: String.raw`v=2000\ln2\approx1386.` },
      ],
    },
    {
      id: "phcj-4",
      statement: String.raw`Скорость истечения \(3000\ \mathrm{m/s}\), отношение масс \(M_0/M=3\). Найдите скорость ракеты.`,
      hints: [
        String.raw`\(v=3000\ln3\).`,
        String.raw`\(v\approx3296\) м/с.`,
      ],
      answer: "≈3296 м/с",
      check: ["3296", "3295.8", "3295,8"],
      solution: [
        { t: "formula", latex: String.raw`v\approx3296.` },
      ],
    },
    {
      id: "phcj-5",
      statement: String.raw`Скорость истечения \(1500\ \mathrm{m/s}\), отношение масс \(M_0/M=2\). Найдите скорость ракеты.`,
      hints: [
        String.raw`\(v=1500\ln2\).`,
        String.raw`\(v\approx1039{,}7\) м/с.`,
      ],
      answer: "≈1039,7 м/с",
      check: ["1039.7", "1039,7", "1040", "1040"],
      solution: [
        { t: "formula", latex: String.raw`v\approx1039{,}7.` },
      ],
    },
    {
      id: "phcj-6",
      statement: String.raw`При каком отношении масс \(M_0/M\) скорость ракеты равна скорости истечения газов?`,
      hints: [
        String.raw`\(v=u\ln k\).`,
        String.raw`\(\ln k=1\), \(k=e\).`,
      ],
      answer: "≈2,72",
      check: ["e", "2.72", "2,72", "2.718", "2,718"],
      solution: [
        { t: "formula", latex: String.raw`k=e\approx2{,}72.` },
      ],
    },
    {
      id: "phcj-7",
      statement: String.raw`Скорость истечения \(2000\ \mathrm{m/s}\), массовый расход \(5\ \mathrm{kg/s}\). Найдите реактивную силу.`,
      hints: [
        String.raw`\(F=u\Delta m/\Delta t\).`,
        String.raw`\(2000\cdot5=10000\) Н.`,
      ],
      answer: "10000 Н",
      check: ["10000", "10000Н", "10000 Н", "10 кН"],
      solution: [
        { t: "formula", latex: String.raw`F=10000.` },
      ],
    },
    {
      id: "phcj-8",
      statement: String.raw`Скорость истечения \(2500\ \mathrm{m/s}\), отношение масс \(M_0/M=4\). Найдите скорость ракеты.`,
      hints: [
        String.raw`\(v=2500\ln4\).`,
        String.raw`\(v\approx3466\) м/с.`,
      ],
      answer: "≈3466 м/с",
      check: ["3466", "3465.7", "3465,7"],
      solution: [
        { t: "formula", latex: String.raw`v\approx3466.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что реактивное движение возможно без выброса массы.",
    "Забывают, что импульсы ракеты и газов направлены противоположно.",
    "Путают скорость истечения газов и скорость ракеты.",
    "Неверно применяют формулу Циолковского: путают M₀ и M.",
    "Считают, что скорость ракеты линейно зависит от массы топлива.",
    "Не учитывают, что формула верна при отсутствии внешних сил.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сохранение импульса", String.raw`\(m_1v_1=m_2v_2\)`],
      ["Реактивная сила", String.raw`\(F=u\Delta m/\Delta t\)`],
      ["Циолковский", String.raw`\(v=u\ln(M_0/M)\)`],
      ["Конечная масса", String.raw`\(M=M_0e^{-v/u}\)`],
      ["Отношение масс", String.raw`\(k=M_0/M\)`],
      ["Скорость", String.raw`\(v=u\ln k\)`],
      ["Масса топлива", String.raw`\(\Delta m=M_0-M\)`],
      ["Второй закон", String.raw`\(F=ma\)`],
    ],
  },

  cards: [
    {
      id: "phcj-card-1",
      front: "Формула Циолковского?",
      back: "v = u ln(M₀/M).",
    },
    {
      id: "phcj-card-2",
      front: "Реактивная сила?",
      back: "F = u Δm/Δt.",
    },
    {
      id: "phcj-card-3",
      front: "Почему ракета движется?",
      back: "Из-за выброса газов: по закону сохранения импульса.",
    },
  ],

  related: ["phys-con-momentum", "phys-dyn-newton", "phys-con-work-energy"],
};
