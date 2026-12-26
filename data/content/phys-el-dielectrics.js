/* ============================================================
   Тема «Проводники и диэлектрики».
   Раздел: Электростатика (физика).
   ============================================================ */

export default {
  id: "phys-el-dielectrics",

  theory: [
    { t: "h", text: "Проводники" },
    {
      t: "definition",
      term: "Проводники",
      text: "Вещества, в которых есть свободные заряженные частицы.",
    },
    {
      t: "law",
      title: "Проводники",
      statement: "Внутри проводника в электростатическом поле напряжённость равна нулю, а весь заряд распределён по поверхности.",
      formula: String.raw`E=0`,
      conditions: "Электростатическое равновесие.",
      meaning: "Свободные заряды перераспределяются до компенсации поля.",
    },
    {
      t: "formula",
      latex: String.raw`E=0`,
      caption: "Поле внутри проводника",
      variables: String.raw`\(E\) — напряжённость.`,
      conditions: "Проводник в равновесии.",
      example: String.raw`Внутри металла поля нет.`,
    },
    {
      t: "formula",
      latex: String.raw`\sigma=\frac qS`,
      caption: "Поверхностная плотность заряда",
      variables: String.raw`\(q\) — заряд, \(S\) — площадь поверхности.`,
      conditions: "Проводник.",
      example: String.raw`Заряд распределён по поверхности.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\frac{\sigma}{\varepsilon_0}`,
      caption: "Поле у поверхности проводника",
      variables: String.raw`\(\sigma\) — поверхностная плотность.`,
      conditions: "Вакуум.",
      example: String.raw`Поле вблизи поверхности проводника.`,
    },
    { t: "h", text: "Диэлектрики" },
    {
      t: "definition",
      term: "Диэлектрики",
      text: "Вещества, в которых нет свободных заряженных частиц.",
    },
    {
      t: "definition",
      term: "Поляризация",
      text: "Смещение связанных зарядов в диэлектрике под действием электрического поля.",
    },
    {
      t: "law",
      title: "Диэлектрики",
      statement: "Диэлектрик ослабляет электрическое поле в ε раз.",
      formula: String.raw`E=\frac{E_0}{\varepsilon}`,
      conditions: "Однородный диэлектрик.",
      meaning: "ε показывает, во сколько раз ослабляется поле.",
    },
    {
      t: "formula",
      latex: String.raw`E=\frac{E_0}{\varepsilon}`,
      caption: "Поле в диэлектрике",
      variables: String.raw`\(E_0\) — поле в вакууме, \(\varepsilon\) — диэлектрическая проницаемость.`,
      conditions: "Диэлектрик.",
      example: String.raw`\(E_0=1000\), \(\varepsilon=2\): \(E=500\) В/м.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{F_0}{\varepsilon}`,
      caption: "Сила в диэлектрике",
      variables: String.raw`\(F_0\) — сила в вакууме.`,
      conditions: "Заряды в диэлектрике.",
      example: String.raw`\(F_0=10\), \(\varepsilon=5\): \(F=2\) мН.`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\frac{E_0}{E}`,
      caption: "Диэлектрическая проницаемость",
      variables: String.raw`\(E_0\) — поле в вакууме.`,
      conditions: "Диэлектрик.",
      example: String.raw`\(E_0=1000\), \(E=250\): \(\varepsilon=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`E_0=\varepsilon E`,
      caption: "Поле в вакууме",
      variables: String.raw`\(E\) — поле в среде.`,
      conditions: "Диэлектрик.",
      example: String.raw`\(E_0=\varepsilon E\).`,
    },
    {
      t: "formula",
      latex: String.raw`F_0=\varepsilon F`,
      caption: "Сила в вакууме",
      variables: String.raw`\(F\) — сила в среде.`,
      conditions: "Диэлектрик.",
      example: String.raw`\(F_0=\varepsilon F\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\frac{\varphi_0}{\varepsilon}`,
      caption: "Потенциал в диэлектрике",
      variables: String.raw`\(\varphi_0\) — потенциал в вакууме.`,
      conditions: "Диэлектрик.",
      example: String.raw`Потенциал уменьшается в ε раз.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\frac{\sigma}{\varepsilon_0\varepsilon}`,
      caption: "Поле в диэлектрике у проводника",
      variables: String.raw`\(\varepsilon\) — проницаемость.`,
      conditions: "Проводник в диэлектрике.",
      example: String.raw`Поле у поверхности.`,
    },
    {
      t: "derivation",
      title: "Ослабление поля в диэлектрике",
      open: true,
      blocks: [
        { t: "p", text: "Под действием поля связанные заряды смещаются." },
        { t: "p", text: "Они создают встречное поле, ослабляющее внешнее." },
        { t: "formula", latex: String.raw`E=\frac{E_0}{\varepsilon}.` },
      ],
    },
    {
      t: "theorem",
      title: "Поле внутри проводника",
      statement: String.raw`Внутри проводника в равновесии \(E=0\).`,
      conditions: "Электростатическое равновесие.",
      proof: [
        { t: "p", text: "Свободные заряды перемещаются под действием поля." },
        { t: "p", text: "Они перераспределяются, пока поле внутри не станет нулевым." },
      ],
    },
    {
      t: "svg",
      title: "Проводник и диэлектрик",
      caption: "В проводнике поле отсутствует, диэлектрик его ослабляет.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Проводник и диэлектрик">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="80" y="80" width="180" height="120"/>
    <rect x="300" y="80" width="180" height="120"/>
    <line x1="120" y1="140" x2="220" y2="140"/>
    <line x1="340" y1="140" x2="440" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14">
    <text x="130" y="235">проводник</text>
    <text x="350" y="235">диэлектрик</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "В проводниках в равновесии поле внутри равно нулю, а заряд распределён по поверхности. Диэлектрики поляризуются и ослабляют поле в ε раз.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Проводник проводит ток, диэлектрик — нет. Диэлектрик ослабляет поле.",
    blocks: [
      {
        t: "p",
        text: "В среде с ε = 2 сила Кулона уменьшается в 2 раза.",
      },
      {
        t: "p",
        text: "Внутри проводника поля нет.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Поле в вакууме \(1000\) В/м, диэлектрическая проницаемость \(2\). Найдите поле в диэлектрике.`,
      steps: [
        {
          text: String.raw`\(E=E_0/\varepsilon\).`,
          why: "Ослабление поля.",
        },
        {
          text: String.raw`\(E=500\) В/м.`,
          why: "Вычисление.",
        },
      ],
      answer: "500 В/м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Сила в вакууме \(10\) мН, диэлектрическая проницаемость \(5\). Найдите силу в среде.`,
      steps: [
        {
          text: String.raw`\(F=F_0/\varepsilon\).`,
          why: "Ослабление силы.",
        },
        {
          text: String.raw`\(F=2\) мН.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 мН",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Поле в вакууме \(1000\) В/м, поле в среде \(250\) В/м. Найдите диэлектрическую проницаемость.`,
      steps: [
        {
          text: String.raw`\(\varepsilon=E_0/E\).`,
          why: "Определение проницаемости.",
        },
        {
          text: String.raw`\(\varepsilon=4\).`,
          why: "Вычисление.",
        },
      ],
      answer: "4",
    },
  ],

  problems: [
    {
      id: "pheld-1",
      statement: String.raw`Поле в вакууме \(1000\) В/м, диэлектрическая проницаемость \(2\). Найдите поле в диэлектрике.`,
      hints: [
        String.raw`\(E=E_0/\varepsilon\).`,
        "Ответ 500 В/м.",
      ],
      answer: "500 В/м",
      check: ["500", "500В/м", "500 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=500.` },
      ],
    },
    {
      id: "pheld-2",
      statement: String.raw`Сила в вакууме \(10\) мН, диэлектрическая проницаемость \(5\). Найдите силу в среде.`,
      hints: [
        String.raw`\(F=F_0/\varepsilon\).`,
        "Ответ 2 мН.",
      ],
      answer: "2 мН",
      check: ["2", "2мН", "2 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=2.` },
      ],
    },
    {
      id: "pheld-3",
      statement: String.raw`Поле в вакууме \(1000\) В/м, поле в среде \(250\) В/м. Найдите диэлектрическую проницаемость.`,
      hints: [
        String.raw`\(\varepsilon=E_0/E\).`,
        "Ответ 4.",
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\varepsilon=4.` },
      ],
    },
    {
      id: "pheld-4",
      statement: String.raw`Сила в вакууме \(20\) мН, диэлектрическая проницаемость \(4\). Найдите силу в среде.`,
      hints: [
        String.raw`\(F=20/4\).`,
        "Ответ 5 мН.",
      ],
      answer: "5 мН",
      check: ["5", "5мН", "5 мН"],
      solution: [
        { t: "formula", latex: String.raw`F=5.` },
      ],
    },
    {
      id: "pheld-5",
      statement: String.raw`Поле в вакууме \(500\) В/м, диэлектрическая проницаемость \(5\). Найдите поле в среде.`,
      hints: [
        String.raw`\(E=500/5\).`,
        "Ответ 100 В/м.",
      ],
      answer: "100 В/м",
      check: ["100", "100В/м", "100 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=100.` },
      ],
    },
    {
      id: "pheld-6",
      statement: String.raw`Поле в вакууме \(1000\) В/м, диэлектрическая проницаемость \(10\). Найдите поле в среде.`,
      hints: [
        String.raw`\(E=1000/10\).`,
        "Ответ 100 В/м.",
      ],
      answer: "100 В/м",
      check: ["100", "100В/м", "100 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=100.` },
      ],
    },
    {
      id: "pheld-7",
      statement: "Чему равна напряжённость поля внутри проводника в электростатическом равновесии?",
      hints: [
        "Поля нет.",
        "E = 0.",
      ],
      answer: "0",
      check: ["0", "ноль", "E=0", "e=0"],
      solution: [
        { t: "p", text: "Внутри проводника E = 0." },
      ],
    },
    {
      id: "pheld-8",
      statement: String.raw`Поле в вакууме \(800\) В/м, диэлектрическая проницаемость \(2\). Найдите поле в среде.`,
      hints: [
        String.raw`\(E=800/2\).`,
        "Ответ 400 В/м.",
      ],
      answer: "400 В/м",
      check: ["400", "400В/м", "400 В/м"],
      solution: [
        { t: "formula", latex: String.raw`E=400.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что в проводнике есть поле.",
    "Путают проводники и диэлектрики.",
    "Забывают, что диэлектрик ослабляет поле.",
    "Путают диэлектрическую проницаемость и плотность.",
    "Считают, что поле внутри проводника не зависит от внешнего.",
    "Ошибаются в формулах ослабления.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Поле внутри проводника", String.raw`\(E=0\)`],
      ["Поверхностная плотность", String.raw`\(\sigma=q/S\)`],
      ["Поле у проводника", String.raw`\(E=\sigma/\varepsilon_0\)`],
      ["Поле в диэлектрике", String.raw`\(E=E_0/\varepsilon\)`],
      ["Сила в диэлектрике", String.raw`\(F=F_0/\varepsilon\)`],
      ["Проницаемость", String.raw`\(\varepsilon=E_0/E\)`],
      ["Потенциал", String.raw`\(\varphi=\varphi_0/\varepsilon\)`],
      ["Поле в среде", String.raw`\(E=\sigma/(\varepsilon_0\varepsilon)\)`],
    ],
  },

  cards: [
    {
      id: "pheld-card-1",
      front: "Проводник?",
      back: "Проводит ток; внутри поля нет.",
    },
    {
      id: "pheld-card-2",
      front: "Диэлектрик?",
      back: "Не проводит ток, ослабляет поле в ε раз.",
    },
    {
      id: "pheld-card-3",
      front: "ε показывает?",
      back: "Во сколько раз ослабляется поле.",
    },
  ],

  related: ["phys-el-coulomb", "phys-el-capacitors", "phys-dc-ohm"],
};
