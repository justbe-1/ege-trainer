/* ============================================================
   Тема «Силы в механике».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-forces",

  theory: [
    { t: "h", text: "Сила тяжести и реакция опоры" },
    {
      t: "definition",
      term: "Сила тяжести",
      text: String.raw`Сила, с которой Земля притягивает тело: \(F=mg\).`,
    },
    {
      t: "formula",
      latex: String.raw`F=mg`,
      caption: "Сила тяжести",
      variables: String.raw`\(m\) — масса, \(g\approx10\ \mathrm{m/s^2}\).`,
      conditions: "Вблизи поверхности Земли.",
      example: String.raw`\(m=3\) кг: \(F=30\) Н.`,
    },
    {
      t: "definition",
      term: "Сила реакции опоры",
      text: String.raw`Сила, с которой опора действует на тело; направлена перпендикулярно поверхности.`,
    },
    {
      t: "formula",
      latex: String.raw`N=mg`,
      caption: "Реакция горизонтальной опоры",
      variables: String.raw`\(N\) — сила реакции опоры.`,
      conditions: "Горизонтальная опора, нет других вертикальных сил.",
      example: String.raw`\(m=3\) кг: \(N=30\) Н.`,
    },
    { t: "h", text: "Сила упругости" },
    {
      t: "definition",
      term: "Сила упругости",
      text: String.raw`Сила, возникающая при деформации и стремящаяся вернуть тело к исходной форме.`,
    },
    {
      t: "law",
      title: "Закон Гука",
      statement: "Сила упругости прямо пропорциональна удлинению пружины и направлена против деформации.",
      formula: String.raw`F=kx`,
      conditions: "Малые упругие деформации.",
      meaning: "Коэффициент k — жёсткость пружины.",
    },
    {
      t: "formula",
      latex: String.raw`F=kx`,
      caption: "Закон Гука",
      variables: String.raw`\(k\) — жёсткость, \(x\) — удлинение.`,
      conditions: "Малые деформации.",
      example: String.raw`\(k=200\) Н/м, \(x=0{,}1\) м: \(F=20\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{F}{x}`,
      caption: "Жёсткость",
      variables: String.raw`\(F\) — сила упругости.`,
      conditions: String.raw`\(x\ne0\).`,
      example: String.raw`\(F=20\) Н, \(x=0{,}1\) м: \(k=200\) Н/м.`,
    },
    { t: "h", text: "Сила трения" },
    {
      t: "definition",
      term: "Сила трения",
      text: "Сила, препятствующая относительному движению соприкасающихся тел.",
    },
    {
      t: "formula",
      latex: String.raw`F_{\mathrm{fr}}=\mu N`,
      caption: "Сила трения скольжения",
      variables: String.raw`\(\mu\) — коэффициент трения, \(N\) — реакция опоры.`,
      conditions: "Движение по поверхности.",
      example: String.raw`\(m=2\) кг, \(\mu=0{,}3\), \(g=10\): \(F_{\mathrm{fr}}=6\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`\mu=\frac{F_{\mathrm{fr}}}{N}`,
      caption: "Коэффициент трения",
      variables: String.raw`\(F_{\mathrm{fr}}\) — сила трения.`,
      conditions: "Сухое трение.",
      example: String.raw`\(F_{\mathrm{fr}}=6\) Н, \(N=20\) Н: \(\mu=0{,}3\).`,
    },
    {
      t: "formula",
      latex: String.raw`F_{\mathrm{st}}\le\mu_{\mathrm{s}}N`,
      caption: "Сила трения покоя",
      variables: String.raw`\(\mu_{\mathrm{s}}\) — коэффициент трения покоя.`,
      conditions: "Тело ещё не движется.",
      example: String.raw`Опора удерживает тело силой трения покоя.`,
    },
    { t: "h", text: "Сила Архимеда" },
    {
      t: "formula",
      latex: String.raw`\rho=\frac mV`,
      caption: "Плотность",
      variables: String.raw`\(m\) — масса, \(V\) — объём.`,
      conditions: "Однородное тело.",
      example: String.raw`\(m=2\) кг, \(V=0{,}001\) м³: \(\rho=2000\) кг/м³.`,
    },
    {
      t: "law",
      title: "Закон Архимеда",
      statement: "На тело, погружённое в жидкость или газ, действует выталкивающая сила, равная весу вытесненной жидкости или газа.",
      formula: String.raw`F_A=\rho gV`,
      conditions: "Тело погружено в жидкость или газ.",
      meaning: "Выталкивающая сила направлена вверх.",
    },
    {
      t: "formula",
      latex: String.raw`F_A=\rho gV`,
      caption: "Сила Архимеда",
      variables: String.raw`\(\rho\) — плотность жидкости, \(V\) — объём погружённой части.`,
      conditions: "Жидкость или газ.",
      example: String.raw`\(\rho=1000\), \(V=0{,}001\), \(g=10\): \(F_A=10\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F_A=mg`,
      caption: "Условие плавания",
      variables: String.raw`\(m\) — масса тела.`,
      conditions: "Тело плавает на поверхности.",
      example: String.raw`Тело плавает, если выталкивающая сила равна силе тяжести.`,
    },
    { t: "h", text: "Вывод и условие плавания" },
    {
      t: "derivation",
      title: "Вывод силы Архимеда",
      open: true,
      blocks: [
        { t: "p", text: "Рассмотрим цилиндрическое тело в жидкости." },
        { t: "p", text: "Давление снизу больше, чем сверху: разность давлений равна ρg h." },
        { t: "formula", latex: String.raw`F_A=(p_{\mathrm{low}}-p_{\mathrm{up}})S=\rho ghS=\rho gV.` },
        { t: "p", text: "Получается сила Архимеда, равная весу вытесненной жидкости." },
      ],
    },
    {
      t: "theorem",
      title: "Условие плавания тел",
      statement: "Если тело плавает, сила Архимеда равна силе тяжести.",
      conditions: "Тело находится в равновесии.",
      proof: [
        { t: "p", text: "На плавающее тело действуют сила тяжести вниз и сила Архимеда вверх." },
        { t: "p", text: String.raw`Равновесие: \(F_A=mg\).` },
      ],
    },
    {
      t: "svg",
      title: "Силы, действующие на тело",
      caption: "На тело действуют сила тяжести, реакция опоры, сила тяги и сила трения.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Силы, действующие на тело">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="220" y="140" width="100" height="60"/>
    <line x1="270" y1="140" x2="270" y2="60"/>
    <line x1="270" y1="200" x2="270" y2="280"/>
    <line x1="320" y1="170" x2="410" y2="170"/>
    <line x1="220" y1="170" x2="130" y2="170"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="280" y="60">N</text>
    <text x="280" y="300">mg</text>
    <text x="420" y="175">F</text>
    <text x="90" y="175">Fтр</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "В задачах на силы важно рисовать силы и выбирать оси. Сила тяжести направлена вниз, реакция опоры — перпендикулярно поверхности, трение — против движения, сила Архимеда — вверх.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Тяжесть тянет вниз, пружина сопротивляется растяжению, трение мешает движению, а жидкость выталкивает тело вверх.",
    blocks: [
      {
        t: "p",
        text: "Тело массой 3 кг тянет к земле с силой 3 · 10 = 30 Н.",
      },
      {
        t: "p",
        text: "Пружина жёсткостью 200 Н/м при растяжении на 0,1 м действует с силой 20 Н.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите силу тяжести тела массой \(3\) кг (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(F=mg\).`,
          why: "Формула силы тяжести.",
        },
        {
          text: String.raw`\(F=3\cdot10=30\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "30 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Пружина жёсткостью \(200\ \mathrm{N/m}\) растянута на \(0{,}1\) м. Найдите силу упругости.`,
      steps: [
        {
          text: String.raw`\(F=kx\).`,
          why: "Закон Гука.",
        },
        {
          text: String.raw`\(F=200\cdot0{,}1=20\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тело массой \(2\) кг лежит на горизонтальной поверхности. Коэффициент трения \(0{,}3\). Найдите силу трения (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(N=mg=20\) Н.`,
          why: "Реакция опоры.",
        },
        {
          text: String.raw`\(F_{\mathrm{fr}}=\mu N=0{,}3\cdot20=6\) Н.`,
          why: "Формула трения.",
        },
      ],
      answer: "6 Н",
    },
  ],

  problems: [
    {
      id: "phdf-1",
      statement: String.raw`Найдите силу тяжести тела массой \(3\) кг (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(F=mg\).`,
        "Ответ 30 Н.",
      ],
      answer: "30 Н",
      check: ["30", "30Н", "30 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=3\cdot10=30.` },
      ],
    },
    {
      id: "phdf-2",
      statement: String.raw`Найдите силу тяжести тела массой \(5\) кг (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(F=mg\).`,
        "Ответ 50 Н.",
      ],
      answer: "50 Н",
      check: ["50", "50Н", "50 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=5\cdot10=50.` },
      ],
    },
    {
      id: "phdf-3",
      statement: String.raw`Пружина жёсткостью \(200\ \mathrm{N/m}\) растянута на \(0{,}1\) м. Найдите силу упругости.`,
      hints: [
        String.raw`\(F=kx\).`,
        "Ответ 20 Н.",
      ],
      answer: "20 Н",
      check: ["20", "20Н", "20 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=200\cdot0{,}1=20.` },
      ],
    },
    {
      id: "phdf-4",
      statement: String.raw`Тело массой \(2\) кг лежит на горизонтальной поверхности. Коэффициент трения \(0{,}3\). Найдите силу трения (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(N=mg=20\) Н.`,
        String.raw`\(F=\mu N=6\) Н.`,
      ],
      answer: "6 Н",
      check: ["6", "6Н", "6 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_{\mathrm{fr}}=0{,}3\cdot20=6.` },
      ],
    },
    {
      id: "phdf-5",
      statement: String.raw`Найдите силу тяжести тела массой \(8\) кг (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(F=mg\).`,
        "Ответ 80 Н.",
      ],
      answer: "80 Н",
      check: ["80", "80Н", "80 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=8\cdot10=80.` },
      ],
    },
    {
      id: "phdf-6",
      statement: String.raw`Объём погружённой части тела \(0{,}001\) м³, плотность жидкости \(1000\ \mathrm{kg/m^3}\). Найдите силу Архимеда (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(F_A=\rho gV\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_A=1000\cdot10\cdot0{,}001=10.` },
      ],
    },
    {
      id: "phdf-7",
      statement: String.raw`Пружина жёсткостью \(100\ \mathrm{N/m}\) растянута на \(0{,}2\) м. Найдите силу упругости.`,
      hints: [
        String.raw`\(F=kx\).`,
        "Ответ 20 Н.",
      ],
      answer: "20 Н",
      check: ["20", "20Н", "20 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=100\cdot0{,}2=20.` },
      ],
    },
    {
      id: "phdf-8",
      statement: String.raw`Тело массой \(4\) кг лежит на горизонтальной поверхности. Коэффициент трения \(0{,}25\). Найдите силу трения (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(N=40\) Н.`,
        String.raw`\(F=0{,}25\cdot40=10\) Н.`,
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F_{\mathrm{fr}}=10.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают силу тяжести и вес тела.",
    "Считают, что сила реакции опоры всегда равна mg.",
    "Забывают, что сила Архимеда зависит от объёма погружённой части.",
    "Неверно направляют силу трения.",
    "Путают коэффициент трения и силу трения.",
    "Не учитывают, что сила упругости направлена против деформации.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Сила", "Формула"],
    rows: [
      ["Тяжесть", String.raw`\(F=mg\)`],
      ["Реакция опоры", String.raw`\(N=mg\)`],
      ["Упругость", String.raw`\(F=kx\)`],
      ["Жёсткость", String.raw`\(k=F/x\)`],
      ["Трение", String.raw`\(F_{\mathrm{fr}}=\mu N\)`],
      ["Коэффициент трения", String.raw`\(\mu=F_{\mathrm{fr}}/N\)`],
      ["Архимед", String.raw`\(F_A=\rho gV\)`],
      ["Плавание", String.raw`\(F_A=mg\)`],
    ],
  },

  cards: [
    {
      id: "phdf-card-1",
      front: "Сила тяжести?",
      back: "F = mg.",
    },
    {
      id: "phdf-card-2",
      front: "Закон Гука?",
      back: "F = kx.",
    },
    {
      id: "phdf-card-3",
      front: "Сила трения?",
      back: "Fтр = μN.",
    },
  ],

  related: ["phys-dyn-newton", "phys-dyn-incline", "phys-stat-equilibrium"],
};
