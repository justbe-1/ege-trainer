/* ============================================================
   Тема «Изопроцессы».
   Раздел: Газовые законы (физика).
   ============================================================ */

export default {
  id: "phys-mol-isoprocesses",

  theory: [
    { t: "h", text: "Изотермический процесс" },
    {
      t: "definition",
      term: "Изотермический процесс",
      text: String.raw`Процесс, протекающий при постоянной температуре (\(T=\mathrm{const}\)).`,
    },
    {
      t: "law",
      title: "Закон Бойля–Мариотта",
      statement: "При постоянной температуре произведение давления на объём данной массы газа постоянно.",
      formula: String.raw`p_1V_1=p_2V_2`,
      conditions: "Идеальный газ, T = const.",
      meaning: "Давление и объём обратно пропорциональны.",
    },
    {
      t: "formula",
      latex: String.raw`p_1V_1=p_2V_2`,
      caption: "Закон Бойля–Мариотта",
      variables: String.raw`\(p\) — давление, \(V\) — объём.`,
      conditions: "Изотермический процесс.",
      example: String.raw`Объём увеличили в 2 раза — давление уменьшилось в 2 раза.`,
    },
    {
      t: "formula",
      latex: String.raw`pV=\mathrm{const}`,
      caption: "Произведение постоянно",
      variables: String.raw`\(pV\) — произведение давления на объём.`,
      conditions: "T = const.",
      example: String.raw`\(pV\) не меняется.`,
    },
    { t: "h", text: "Изохорный процесс" },
    {
      t: "definition",
      term: "Изохорный процесс",
      text: String.raw`Процесс, протекающий при постоянном объёме (\(V=\mathrm{const}\)).`,
    },
    {
      t: "law",
      title: "Закон Шарля",
      statement: "При постоянном объёме давление газа прямо пропорционально его абсолютной температуре.",
      formula: String.raw`\frac{p_1}{T_1}=\frac{p_2}{T_2}`,
      conditions: "Идеальный газ, V = const.",
      meaning: "При нагревании давление растёт.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{p_1}{T_1}=\frac{p_2}{T_2}`,
      caption: "Закон Шарля",
      variables: String.raw`\(p\) — давление, \(T\) — абсолютная температура.`,
      conditions: "Изохорный процесс.",
      example: String.raw`Температуру увеличили в 3 раза — давление выросло в 3 раза.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac pT=\mathrm{const}`,
      caption: "Отношение постоянно",
      variables: String.raw`\(p/T\) — отношение давления к температуре.`,
      conditions: "V = const.",
      example: String.raw`\(p/T\) не меняется.`,
    },
    { t: "h", text: "Изобарный процесс" },
    {
      t: "definition",
      term: "Изобарный процесс",
      text: String.raw`Процесс, протекающий при постоянном давлении (\(p=\mathrm{const}\)).`,
    },
    {
      t: "law",
      title: "Закон Гей-Люссака",
      statement: "При постоянном давлении объём газа прямо пропорционален его абсолютной температуре.",
      formula: String.raw`\frac{V_1}{T_1}=\frac{V_2}{T_2}`,
      conditions: "Идеальный газ, p = const.",
      meaning: "При нагревании объём растёт.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{V_1}{T_1}=\frac{V_2}{T_2}`,
      caption: "Закон Гей-Люссака",
      variables: String.raw`\(V\) — объём, \(T\) — абсолютная температура.`,
      conditions: "Изобарный процесс.",
      example: String.raw`Температуру увеличили в 2 раза — объём вырос в 2 раза.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac VT=\mathrm{const}`,
      caption: "Отношение постоянно",
      variables: String.raw`\(V/T\) — отношение объёма к температуре.`,
      conditions: "p = const.",
      example: String.raw`\(V/T\) не меняется.`,
    },
    { t: "h", text: "Объединённый газовый закон" },
    {
      t: "formula",
      latex: String.raw`\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}`,
      caption: "Объединённый газовый закон",
      variables: String.raw`\(p_i,V_i,T_i\) — параметры состояний.`,
      conditions: "Данная масса идеального газа.",
      example: String.raw`Связь двух состояний газа.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{pV}{T}=\mathrm{const}`,
      caption: "Постоянная величина",
      variables: String.raw`\(pV/T\) — постоянная.`,
      conditions: "Данная масса газа.",
      example: String.raw`\(pV/T\) не меняется.`,
    },
    {
      t: "formula",
      latex: String.raw`pV=\nu RT`,
      caption: "Уравнение состояния",
      variables: String.raw`\(\nu\) — количество вещества, \(R\) — газовая постоянная.`,
      conditions: "Идеальный газ.",
      example: String.raw`Из него получают газовые законы.`,
    },
    {
      t: "formula",
      latex: String.raw`T=t+273`,
      caption: "Температура в кельвинах",
      variables: String.raw`\(t\) — температура в градусах Цельсия.`,
      conditions: "Перевод шкалы.",
      example: String.raw`\(27^\circ\mathrm{C}=300\) К.`,
    },
    {
      t: "theorem",
      title: "Объединённый газовый закон",
      statement: String.raw`\(\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}\).`,
      conditions: "Данная масса идеального газа.",
      proof: [
        { t: "p", text: String.raw`Из \(pV=\nu RT\) следует \(pV/T=\nu R\).` },
        { t: "p", text: "Для двух состояний правая часть одинакова." },
      ],
    },
    {
      t: "derivation",
      title: "Объединённый газовый закон",
      open: true,
      blocks: [
        { t: "p", text: String.raw`Уравнение состояния: \(pV=\nu RT\).` },
        { t: "formula", latex: String.raw`\frac{pV}{T}=\nu R.` },
        { t: "p", text: "Для двух состояний получаем равенство." },
        { t: "formula", latex: String.raw`\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}.` },
      ],
    },
    {
      t: "svg",
      title: "Графики изопроцессов",
      caption: "Изотерма — гипербола, изохора и изобара — прямые.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Графики изопроцессов">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="230" x2="200" y2="230"/>
    <line x1="60" y1="230" x2="60" y2="60"/>
    <path d="M 80 110 Q 120 150 180 210"/>
    <line x1="240" y1="230" x2="380" y2="230"/>
    <line x1="240" y1="230" x2="240" y2="60"/>
    <line x1="260" y1="210" x2="350" y2="80"/>
    <line x1="420" y1="230" x2="520" y2="230"/>
    <line x1="420" y1="230" x2="420" y2="60"/>
    <line x1="440" y1="210" x2="500" y2="80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="80" y="255">T = const</text>
    <text x="260" y="255">V = const</text>
    <text x="440" y="255">p = const</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Изопроцессы — частные случаи уравнения состояния идеального газа. Для каждого из них один параметр остаётся постоянным, а два других связаны газовым законом.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Один параметр зафиксирован, два других связаны.",
    blocks: [
      {
        t: "p",
        text: "При постоянной температуре сжали газ в 2 раза — давление выросло в 2 раза.",
      },
      {
        t: "p",
        text: "При постоянном объёме нагрели газ — давление выросло.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Изотермический процесс: объём увеличили в \(2\) раза. Во сколько раз изменилось давление?`,
      steps: [
        {
          text: String.raw`\(p_1V_1=p_2V_2\).`,
          why: "Закон Бойля–Мариотта.",
        },
        {
          text: "Давление уменьшилось в 2 раза.",
          why: "Обратная пропорциональность.",
        },
      ],
      answer: "Уменьшилось в 2 раза",
    },
    {
      title: "Средний пример",
      statement: String.raw`Изохорный процесс: температура выросла в \(3\) раза. Во сколько раз выросло давление?`,
      steps: [
        {
          text: String.raw`\(p_1/T_1=p_2/T_2\).`,
          why: "Закон Шарля.",
        },
        {
          text: "Давление выросло в 3 раза.",
          why: "Прямая пропорциональность.",
        },
      ],
      answer: "В 3 раза",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Изобарный процесс: температура выросла в \(2\) раза. Во сколько раз вырос объём?`,
      steps: [
        {
          text: String.raw`\(V_1/T_1=V_2/T_2\).`,
          why: "Закон Гей-Люссака.",
        },
        {
          text: "Объём вырос в 2 раза.",
          why: "Прямая пропорциональность.",
        },
      ],
      answer: "В 2 раза",
    },
  ],

  problems: [
    {
      id: "phmi-1",
      statement: String.raw`Изотермический процесс: объём увеличили в \(2\) раза. Во сколько раз изменилось давление?`,
      hints: [
        "Давление уменьшилось.",
        "В 2 раза.",
      ],
      answer: "Уменьшилось в 2 раза",
      check: ["2", "в 2 раза", "уменьшилось в 2 раза"],
      solution: [
        { t: "p", text: "Давление уменьшилось в 2 раза." },
      ],
    },
    {
      id: "phmi-2",
      statement: String.raw`Изохорный процесс: температура выросла в \(3\) раза. Во сколько раз выросло давление?`,
      hints: [
        String.raw`\(p_1/T_1=p_2/T_2\).`,
        "В 3 раза.",
      ],
      answer: "В 3 раза",
      check: ["3", "в 3 раза"],
      solution: [
        { t: "p", text: "При V = const давление пропорционально T." },
      ],
    },
    {
      id: "phmi-3",
      statement: String.raw`Изобарный процесс: температура выросла в \(2\) раза. Во сколько раз вырос объём?`,
      hints: [
        String.raw`\(V_1/T_1=V_2/T_2\).`,
        "В 2 раза.",
      ],
      answer: "В 2 раза",
      check: ["2", "в 2 раза"],
      solution: [
        { t: "p", text: "При p = const объём пропорционален T." },
      ],
    },
    {
      id: "phmi-4",
      statement: String.raw`Изотермический процесс: давление выросло в \(4\) раза. Во сколько раз уменьшился объём?`,
      hints: [
        "Объём уменьшился.",
        "В 4 раза.",
      ],
      answer: "Уменьшился в 4 раза",
      check: ["4", "в 4 раза", "уменьшился в 4 раза"],
      solution: [
        { t: "p", text: "Объём уменьшился в 4 раза." },
      ],
    },
    {
      id: "phmi-5",
      statement: String.raw`Изохорный процесс: давление уменьшилось в \(2\) раза. Во сколько раз уменьшилась температура?`,
      hints: [
        "Температура уменьшилась.",
        "В 2 раза.",
      ],
      answer: "Уменьшилась в 2 раза",
      check: ["2", "в 2 раза", "уменьшилась в 2 раза"],
      solution: [
        { t: "p", text: "Температура уменьшилась в 2 раза." },
      ],
    },
    {
      id: "phmi-6",
      statement: String.raw`Изотермический процесс: \(p_1=10^5\) Па, \(V_1=2\) л, \(V_2=1\) л. Найдите \(p_2\).`,
      hints: [
        String.raw`\(p_1V_1=p_2V_2\).`,
        "Ответ 2·10⁵ Па.",
      ],
      answer: "2·10⁵ Па",
      check: ["200000", "2e5", "2*10^5", "2·10⁵"],
      solution: [
        { t: "formula", latex: String.raw`p_2=p_1V_1/V_2=2\cdot10^5.` },
      ],
    },
    {
      id: "phmi-7",
      statement: String.raw`Изохорный процесс: \(p_1=10^5\) Па, \(T_1=300\) К, \(T_2=600\) К. Найдите \(p_2\).`,
      hints: [
        String.raw`\(p_1/T_1=p_2/T_2\).`,
        "Ответ 2·10⁵ Па.",
      ],
      answer: "2·10⁵ Па",
      check: ["200000", "2e5", "2*10^5", "2·10⁵"],
      solution: [
        { t: "formula", latex: String.raw`p_2=2\cdot10^5.` },
      ],
    },
    {
      id: "phmi-8",
      statement: String.raw`Изобарный процесс: \(V_1=2\) л, \(T_1=300\) К, \(T_2=600\) К. Найдите \(V_2\).`,
      hints: [
        String.raw`\(V_1/T_1=V_2/T_2\).`,
        "Ответ 4 л.",
      ],
      answer: "4 л",
      check: ["4", "4л", "4 л"],
      solution: [
        { t: "formula", latex: String.raw`V_2=4.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают изопроцессы.",
    "Забывают перевести температуру в кельвины.",
    "Путают прямую и обратную пропорциональность.",
    "Считают, что при изотермическом процессе меняется температура.",
    "Неверно применяют закон Шарля.",
    "Путают графики изопроцессов.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Процесс", "Формула"],
    rows: [
      ["Изотермический", String.raw`\(p_1V_1=p_2V_2\)`],
      ["Изотермический", String.raw`\(pV=\mathrm{const}\)`],
      ["Изохорный", String.raw`\(p_1/T_1=p_2/T_2\)`],
      ["Изохорный", String.raw`\(p/T=\mathrm{const}\)`],
      ["Изобарный", String.raw`\(V_1/T_1=V_2/T_2\)`],
      ["Изобарный", String.raw`\(V/T=\mathrm{const}\)`],
      ["Объединённый", String.raw`\(p_1V_1/T_1=p_2V_2/T_2\)`],
      ["Температура", String.raw`\(T=t+273\)`],
    ],
  },

  cards: [
    {
      id: "phmi-card-1",
      front: "Изотермический (T = const)?",
      back: "p и V обратно пропорциональны.",
    },
    {
      id: "phmi-card-2",
      front: "Изохорный (V = const)?",
      back: "p пропорционально T.",
    },
    {
      id: "phmi-card-3",
      front: "Изобарный (p = const)?",
      back: "V пропорционален T.",
    },
  ],

  related: ["phys-mol-ideal-gas", "phys-mol-vapor", "phys-thermo-first-law"],
};
