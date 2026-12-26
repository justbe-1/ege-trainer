/* ============================================================
   Тема «Поверхностное натяжение. Капиллярность».
   Раздел: Пары, жидкости, твёрдые тела (физика).
   ============================================================ */

export default {
  id: "phys-matter-surface-tension",

  theory: [
    { t: "h", text: "Поверхностное натяжение" },
    {
      t: "definition",
      term: "Поверхностное натяжение",
      text: "Стремление поверхности жидкости сократиться; величина, равная силе, действующей на единицу длины границы поверхности.",
    },
    {
      t: "law",
      title: "Поверхностное натяжение",
      statement: "Сила поверхностного натяжения прямо пропорциональна длине границы поверхности.",
      formula: String.raw`F=\sigma l`,
      conditions: "Граница поверхности жидкости.",
      meaning: "Поверхностный слой имеет избыточную энергию.",
    },
    {
      t: "formula",
      latex: String.raw`\sigma=\frac Fl`,
      caption: "Коэффициент поверхностного натяжения",
      variables: String.raw`\(F\) — сила, \(l\) — длина границы.`,
      conditions: "Поверхность жидкости.",
      example: String.raw`\(\sigma=0{,}072\), \(l=0{,}1\): \(F=0{,}0072\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\sigma l`,
      caption: "Сила поверхностного натяжения",
      variables: String.raw`\(\sigma\) — коэффициент натяжения.`,
      conditions: "Граница поверхности.",
      example: String.raw`\(\sigma=0{,}072\), \(l=0{,}1\): \(F=0{,}0072\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\sigma S`,
      caption: "Поверхностная энергия",
      variables: String.raw`\(S\) — площадь поверхности.`,
      conditions: "Поверхностный слой.",
      example: String.raw`\(\sigma=0{,}072\), \(S=0{,}01\): \(E=0{,}00072\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`\sigma=\frac ES`,
      caption: "Через энергию",
      variables: String.raw`\(E\) — поверхностная энергия.`,
      conditions: "Поверхность жидкости.",
      example: String.raw`Коэффициент поверхностного натяжения.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{N/m}=1\ \mathrm{J/m^2}`,
      caption: "Единицы",
      variables: String.raw`\(\sigma\) измеряется в Н/м или Дж/м².`,
      conditions: "СИ.",
      example: String.raw`Единицы коэффициента натяжения.`,
    },
    { t: "h", text: "Капиллярность" },
    {
      t: "definition",
      term: "Капиллярность",
      text: "Подъём или опускание жидкости в узких трубках.",
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{2\sigma}{\rho gr}`,
      caption: "Высота подъёма",
      variables: String.raw`\(\rho\) — плотность, \(r\) — радиус капилляра.`,
      conditions: "Полное смачивание.",
      example: String.raw`\(r=0{,}0005\), \(\sigma=0{,}072\): \(h\approx0{,}0288\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{2\sigma\cos\theta}{\rho gr}`,
      caption: "С учётом угла смачивания",
      variables: String.raw`\(\theta\) — краевой угол.`,
      conditions: "Смачивание.",
      example: String.raw`При \(\theta=0\): \(h=2\sigma/(\rho gr)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta p=\frac{2\sigma}{r}`,
      caption: "Добавочное давление",
      variables: String.raw`\(\Delta p\) — давление под искривлённой поверхностью.`,
      conditions: "Сферическая поверхность.",
      example: String.raw`\(r=0{,}0005\): \(\Delta p\approx288\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`r=\frac{2\sigma}{\rho gh}`,
      caption: "Радиус капилляра",
      variables: String.raw`\(h\) — высота подъёма.`,
      conditions: "Полное смачивание.",
      example: String.raw`Радиус через высоту подъёма.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta p=\frac{4\sigma}{d}`,
      caption: "Через диаметр",
      variables: String.raw`\(d\) — диаметр.`,
      conditions: "Сферическая поверхность.",
      example: String.raw`\(r=d/2\).`,
    },
    {
      t: "law",
      title: "Капиллярность",
      statement: "В смачиваемом капилляре жидкость поднимается, а в несмачиваемом опускается.",
      formula: String.raw`h=\frac{2\sigma}{\rho gr}`,
      conditions: "Узкая трубка.",
      meaning: "Чем уже капилляр, тем выше подъём.",
    },
    {
      t: "derivation",
      title: "Высота подъёма жидкости",
      open: true,
      blocks: [
        { t: "p", text: "Сила поверхностного натяжения вдоль окружности: F = 2πrσ." },
        { t: "p", text: "Она уравновешивает вес столба: mg = ρπr²hg." },
        { t: "formula", latex: String.raw`2\pi r\sigma=\rho\pi r^2hg.` },
        { t: "formula", latex: String.raw`h=\frac{2\sigma}{\rho gr}.` },
      ],
    },
    {
      t: "theorem",
      title: "Формула капиллярного подъёма",
      statement: String.raw`\(h=2\sigma/(\rho gr)\).`,
      conditions: "Полное смачивание.",
      proof: [
        { t: "p", text: "Сила натяжения уравновешивает вес столба." },
        { t: "p", text: "После сокращения получаем формулу." },
      ],
    },
    {
      t: "svg",
      title: "Капилляр",
      caption: "Жидкость в узкой трубке поднимается на высоту h.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Капилляр">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="220" y="60" width="120" height="160"/>
    <line x1="220" y1="120" x2="340" y2="120"/>
    <line x1="280" y1="60" x2="280" y2="220"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="350" y="115">h</text>
    <text x="240" y="250">капилляр</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Поверхностное натяжение объясняет капиллярные явления. В смачиваемом капилляре жидкость поднимается, в несмачиваемом опускается; высота зависит от радиуса и коэффициента натяжения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Поверхность жидкости стремится сократиться. В узкой трубке вода поднимается.",
    blocks: [
      {
        t: "p",
        text: "Чем уже капилляр, тем выше поднимается жидкость.",
      },
      {
        t: "p",
        text: "Коэффициент натяжения воды около 0,072 Н/м.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Коэффициент поверхностного натяжения \(0{,}072\) Н/м, длина границы \(0{,}1\) м. Найдите силу натяжения.`,
      steps: [
        {
          text: String.raw`\(F=\sigma l\).`,
          why: "Формула силы натяжения.",
        },
        {
          text: String.raw`\(F=0{,}072\cdot0{,}1=0{,}0072\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,0072 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Коэффициент натяжения \(0{,}072\) Н/м, площадь \(0{,}01\) м². Найдите поверхностную энергию.`,
      steps: [
        {
          text: String.raw`\(E=\sigma S\).`,
          why: "Формула энергии.",
        },
        {
          text: String.raw`\(E=0{,}072\cdot0{,}01=0{,}00072\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,00072 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Радиус капилляра \(0{,}0005\) м, \(\sigma=0{,}072\) Н/м, \(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\). Найдите высоту подъёма.`,
      steps: [
        {
          text: String.raw`\(h=2\sigma/(\rho gr)\).`,
          why: "Формула капиллярного подъёма.",
        },
        {
          text: String.raw`\(h\approx0{,}0288\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈0,0288 м",
    },
  ],

  problems: [
    {
      id: "phsurf-1",
      statement: String.raw`Коэффициент поверхностного натяжения \(0{,}072\) Н/м, длина границы \(0{,}1\) м. Найдите силу натяжения.`,
      hints: [
        String.raw`\(F=\sigma l\).`,
        "Ответ 0,0072 Н.",
      ],
      answer: "0,0072 Н",
      check: ["0.0072", "0,0072", "0.0072Н", "0,0072 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}0072.` },
      ],
    },
    {
      id: "phsurf-2",
      statement: String.raw`Коэффициент натяжения \(0{,}072\) Н/м, площадь \(0{,}01\) м². Найдите поверхностную энергию.`,
      hints: [
        String.raw`\(E=\sigma S\).`,
        "Ответ 0,00072 Дж.",
      ],
      answer: "0,00072 Дж",
      check: ["0.00072", "0,00072", "0.00072Дж", "0,00072 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E=0{,}00072.` },
      ],
    },
    {
      id: "phsurf-3",
      statement: String.raw`Радиус капилляра \(0{,}0005\) м, \(\sigma=0{,}072\) Н/м, \(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\). Найдите высоту подъёма.`,
      hints: [
        String.raw`\(h=2\sigma/(\rho gr)\).`,
        "Ответ ≈0,0288 м.",
      ],
      answer: "≈0,0288 м",
      check: ["0.0288", "0,0288", "0.0288м", "0,0288 м"],
      solution: [
        { t: "formula", latex: String.raw`h\approx0{,}0288.` },
      ],
    },
    {
      id: "phsurf-4",
      statement: String.raw`Радиус капилляра \(0{,}001\) м, \(\sigma=0{,}072\) Н/м, \(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\). Найдите высоту подъёма.`,
      hints: [
        String.raw`\(h=2\sigma/(\rho gr)\).`,
        "Ответ ≈0,0144 м.",
      ],
      answer: "≈0,0144 м",
      check: ["0.0144", "0,0144", "0.0144м", "0,0144 м"],
      solution: [
        { t: "formula", latex: String.raw`h\approx0{,}0144.` },
      ],
    },
    {
      id: "phsurf-5",
      statement: String.raw`Радиус капилляра \(0{,}0002\) м, \(\sigma=0{,}072\) Н/м, \(\rho=1000\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\). Найдите высоту подъёма.`,
      hints: [
        String.raw`\(h=2\sigma/(\rho gr)\).`,
        "Ответ ≈0,072 м.",
      ],
      answer: "≈0,072 м",
      check: ["0.072", "0,072", "0.072м", "0,072 м"],
      solution: [
        { t: "formula", latex: String.raw`h\approx0{,}072.` },
      ],
    },
    {
      id: "phsurf-6",
      statement: String.raw`Радиус капилляра \(0{,}0005\) м, \(\sigma=0{,}072\) Н/м. Найдите добавочное давление.`,
      hints: [
        String.raw`\(\Delta p=2\sigma/r\).`,
        "Ответ 288 Па.",
      ],
      answer: "288 Па",
      check: ["288", "288Па", "288 Па"],
      solution: [
        { t: "formula", latex: String.raw`\Delta p=288.` },
      ],
    },
    {
      id: "phsurf-7",
      statement: String.raw`Коэффициент натяжения \(0{,}04\) Н/м, длина границы \(0{,}2\) м. Найдите силу натяжения.`,
      hints: [
        String.raw`\(F=\sigma l\).`,
        "Ответ 0,008 Н.",
      ],
      answer: "0,008 Н",
      check: ["0.008", "0,008", "0.008Н", "0,008 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}008.` },
      ],
    },
    {
      id: "phsurf-8",
      statement: String.raw`Коэффициент натяжения \(0{,}072\) Н/м, длина границы \(0{,}05\) м. Найдите силу натяжения.`,
      hints: [
        String.raw`\(F=\sigma l\).`,
        "Ответ 0,0036 Н.",
      ],
      answer: "0,0036 Н",
      check: ["0.0036", "0,0036", "0.0036Н", "0,0036 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=0{,}0036.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают коэффициент поверхностного натяжения и силу.",
    "Забывают, что радиус капилляра измеряется в метрах.",
    "Считают, что высота подъёма не зависит от радиуса.",
    "Путают смачивание и несмачивание.",
    "Неверно применяют формулу добавочного давления.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Коэффициент натяжения", String.raw`\(\sigma=F/l\)`],
      ["Сила натяжения", String.raw`\(F=\sigma l\)`],
      ["Поверхностная энергия", String.raw`\(E=\sigma S\)`],
      ["Высота подъёма", String.raw`\(h=2\sigma/(\rho gr)\)`],
      ["С углом смачивания", String.raw`\(h=2\sigma\cos\theta/(\rho gr)\)`],
      ["Добавочное давление", String.raw`\(\Delta p=2\sigma/r\)`],
      ["Радиус капилляра", String.raw`\(r=2\sigma/(\rho gh)\)`],
      ["Единицы", String.raw`\(1\ \mathrm{N/m}=1\ \mathrm{J/m^2}\)`],
    ],
  },

  cards: [
    {
      id: "phsurf-card-1",
      front: "Поверхностное натяжение?",
      back: "σ = F/l.",
    },
    {
      id: "phsurf-card-2",
      front: "Высота подъёма в капилляре?",
      back: "h = 2σ/(ρgr).",
    },
    {
      id: "phsurf-card-3",
      front: "Добавочное давление?",
      back: "Δp = 2σ/r.",
    },
  ],

  related: ["phys-mol-vapor", "phys-matter-crystals", "phys-mol-mkt"],
};
