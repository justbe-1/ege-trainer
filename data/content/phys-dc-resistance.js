/* ============================================================
   Тема «Сопротивление. Удельное сопротивление».
   Раздел: Постоянный ток (физика).
   ============================================================ */

export default {
  id: "phys-dc-resistance",

  theory: [
    { t: "h", text: "Сопротивление проводника" },
    {
      t: "definition",
      term: "Сопротивление",
      text: "Величина, характеризующая противодействие проводника электрическому току.",
    },
    {
      t: "law",
      title: "Сопротивление проводника",
      statement: "Сопротивление прямо пропорционально удельному сопротивлению и длине проводника и обратно пропорционально площади его поперечного сечения.",
      formula: String.raw`R=\rho\frac lS`,
      conditions: "Однородный проводник постоянного сечения.",
      meaning: "Сопротивление зависит от материала и размеров.",
    },
    {
      t: "formula",
      latex: String.raw`R=\rho\frac lS`,
      caption: "Сопротивление",
      variables: String.raw`\(\rho\) — удельное сопротивление, \(l\) — длина, \(S\) — сечение.`,
      conditions: "Однородный проводник.",
      example: String.raw`\(\rho=1{,}7\cdot10^{-8}\), \(l=10\), \(S=10^{-6}\): \(R=0{,}17\) Ом.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\frac{RS}{l}`,
      caption: "Удельное сопротивление",
      variables: String.raw`\(R\) — сопротивление.`,
      conditions: "Однородный проводник.",
      example: String.raw`Характеристика материала.`,
    },
    {
      t: "formula",
      latex: String.raw`l=\frac{RS}{\rho}`,
      caption: "Длина проводника",
      variables: String.raw`\(R\) — сопротивление.`,
      conditions: "Однородный проводник.",
      example: String.raw`Длина через сопротивление.`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac{\rho l}{R}`,
      caption: "Площадь сечения",
      variables: String.raw`\(R\) — сопротивление.`,
      conditions: "Однородный проводник.",
      example: String.raw`Сечение через сопротивление.`,
    },
    { t: "h", text: "Зависимость от температуры" },
    {
      t: "formula",
      latex: String.raw`R=R_0(1+\alpha\Delta T)`,
      caption: "Сопротивление при нагревании",
      variables: String.raw`\(R_0\) — сопротивление при начальной температуре, \(\alpha\) — температурный коэффициент.`,
      conditions: "Металлический проводник.",
      example: String.raw`\(R_0=10\), \(\alpha=0{,}004\), \(\Delta T=100\): \(R=14\) Ом.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\rho_0(1+\alpha\Delta T)`,
      caption: "Удельное сопротивление",
      variables: String.raw`\(\rho_0\) — начальное удельное сопротивление.`,
      conditions: "Металлический проводник.",
      example: String.raw`Удельное сопротивление растёт с температурой.`,
    },
    {
      t: "formula",
      latex: String.raw`R=R_0(1+\alpha(t-t_0))`,
      caption: "Через температуры Цельсия",
      variables: String.raw`\(t_0\) — начальная температура.`,
      conditions: "Металлический проводник.",
      example: String.raw`\(t-t_0\) — изменение температуры.`,
    },
    {
      t: "formula",
      latex: String.raw`\rho=\rho_0(1+\alpha(t-t_0))`,
      caption: "Удельное сопротивление через Цельсия",
      variables: String.raw`\(t_0\) — начальная температура.`,
      conditions: "Металлический проводник.",
      example: String.raw`Температурная зависимость.`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha=\frac{R-R_0}{R_0\Delta T}`,
      caption: "Температурный коэффициент",
      variables: String.raw`\(\alpha\) — коэффициент.`,
      conditions: "Металлический проводник.",
      example: String.raw`\(\alpha\approx0{,}004\) К⁻¹.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \Omega\cdot\mathrm{mm^2/m}=10^{-6}\ \Omega\cdot\mathrm{m}`,
      caption: "Перевод единиц",
      variables: String.raw`Внесистемная единица удельного сопротивления.`,
      conditions: "Практические расчёты.",
      example: String.raw`Удобно для проводников.`,
    },
    {
      t: "law",
      title: "Зависимость от температуры",
      statement: "Сопротивление металлического проводника растёт с температурой.",
      formula: String.raw`R=R_0(1+\alpha\Delta T)`,
      conditions: "Металл.",
      meaning: "При нагревании сопротивление увеличивается.",
    },
    {
      t: "derivation",
      title: "Сопротивление проводника",
      open: true,
      blocks: [
        { t: "p", text: "Удельное сопротивление — сопротивление проводника длиной 1 м и сечением 1 м²." },
        { t: "formula", latex: String.raw`R=\rho\frac lS.` },
        { t: "p", text: "Сопротивление растёт с длиной и падает с сечением." },
      ],
    },
    {
      t: "theorem",
      title: "Сопротивление проводника",
      statement: String.raw`\(R=\rho l/S\).`,
      conditions: "Однородный проводник.",
      proof: [
        { t: "p", text: "Сопротивление пропорционально длине." },
        { t: "p", text: "Сопротивление обратно пропорционально сечению." },
      ],
    },
    {
      t: "svg",
      title: "Проводник",
      caption: "Сопротивление зависит от длины и площади сечения проводника.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Проводник">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="120" y="120" width="320" height="40"/>
    <line x1="120" y1="140" x2="70" y2="140"/>
    <line x1="440" y1="140" x2="490" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="260" y="105">l</text>
    <text x="455" y="115">S</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Сопротивление проводника вычисляют по формуле R = ρl/S. У металлов сопротивление растёт с температурой.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Длинный и тонкий провод имеет большее сопротивление.",
    blocks: [
      {
        t: "p",
        text: "R = ρl/S.",
      },
      {
        t: "p",
        text: "При нагревании металла сопротивление растёт.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Удельное сопротивление \(1{,}7\cdot10^{-8}\) Ом·м, длина \(10\) м, сечение \(10^{-6}\) м². Найдите сопротивление.`,
      steps: [
        {
          text: String.raw`\(R=\rho l/S\).`,
          why: "Формула сопротивления.",
        },
        {
          text: String.raw`\(R=0{,}17\) Ом.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,17 Ом",
    },
    {
      title: "Средний пример",
      statement: String.raw`Сопротивление при \(0^\circ\mathrm{C}\) равно \(10\) Ом, температурный коэффициент \(0{,}004\), нагрев на \(100^\circ\mathrm{C}\). Найдите сопротивление.`,
      steps: [
        {
          text: String.raw`\(R=R_0(1+\alpha\Delta T)\).`,
          why: "Температурная зависимость.",
        },
        {
          text: String.raw`\(R=10(1+0{,}4)=14\) Ом.`,
          why: "Вычисление.",
        },
      ],
      answer: "14 Ом",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Сопротивление \(2\) Ом, сечение \(10^{-6}\) м², длина \(1\) м. Найдите удельное сопротивление.`,
      steps: [
        {
          text: String.raw`\(\rho=RS/l\).`,
          why: "Формула удельного сопротивления.",
        },
        {
          text: String.raw`\(\rho=2\cdot10^{-6}\) Ом·м.`,
          why: "Вычисление.",
        },
      ],
      answer: "2·10⁻⁶ Ом·м",
    },
  ],

  problems: [
    {
      id: "phres-1",
      statement: String.raw`Удельное сопротивление \(1{,}7\cdot10^{-8}\) Ом·м, длина \(10\) м, сечение \(10^{-6}\) м². Найдите сопротивление.`,
      hints: [
        String.raw`\(R=\rho l/S\).`,
        "Ответ 0,17 Ом.",
      ],
      answer: "0,17 Ом",
      check: ["0.17", "0,17", "0.17Ом", "0,17 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=0{,}17.` },
      ],
    },
    {
      id: "phres-2",
      statement: String.raw`Сопротивление при \(0^\circ\mathrm{C}\) равно \(10\) Ом, температурный коэффициент \(0{,}004\), нагрев на \(100^\circ\mathrm{C}\). Найдите сопротивление.`,
      hints: [
        String.raw`\(R=R_0(1+\alpha\Delta T)\).`,
        "Ответ 14 Ом.",
      ],
      answer: "14 Ом",
      check: ["14", "14Ом", "14 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=14.` },
      ],
    },
    {
      id: "phres-3",
      statement: String.raw`Сопротивление \(2\) Ом, сечение \(10^{-6}\) м², длина \(1\) м. Найдите удельное сопротивление.`,
      hints: [
        String.raw`\(\rho=RS/l\).`,
        "Ответ 2·10⁻⁶ Ом·м.",
      ],
      answer: "2·10⁻⁶ Ом·м",
      check: ["2e-6", "2*10^-6", "2·10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`\rho=2\cdot10^{-6}.` },
      ],
    },
    {
      id: "phres-4",
      statement: String.raw`Удельное сопротивление \(2\cdot10^{-8}\) Ом·м, длина \(20\) м, сечение \(2\cdot10^{-6}\) м². Найдите сопротивление.`,
      hints: [
        String.raw`\(R=\rho l/S\).`,
        "Ответ 0,2 Ом.",
      ],
      answer: "0,2 Ом",
      check: ["0.2", "0,2", "0.2Ом", "0,2 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=0{,}2.` },
      ],
    },
    {
      id: "phres-5",
      statement: String.raw`Сопротивление при \(0^\circ\mathrm{C}\) равно \(20\) Ом, температурный коэффициент \(0{,}004\), нагрев на \(50^\circ\mathrm{C}\). Найдите сопротивление.`,
      hints: [
        String.raw`\(R=20(1+0{,}004\cdot50)\).`,
        "Ответ 24 Ом.",
      ],
      answer: "24 Ом",
      check: ["24", "24Ом", "24 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=24.` },
      ],
    },
    {
      id: "phres-6",
      statement: String.raw`Удельное сопротивление \(1{,}7\cdot10^{-8}\) Ом·м, длина \(10\) м, сопротивление \(0{,}17\) Ом. Найдите сечение.`,
      hints: [
        String.raw`\(S=\rho l/R\).`,
        "Ответ 10⁻⁶ м².",
      ],
      answer: "10⁻⁶ м²",
      check: ["1e-6", "0.000001", "0,000001", "10^-6", "10⁻⁶"],
      solution: [
        { t: "formula", latex: String.raw`S=10^{-6}.` },
      ],
    },
    {
      id: "phres-7",
      statement: String.raw`Сопротивление \(0{,}17\) Ом, сечение \(10^{-6}\) м², длина \(10\) м. Найдите удельное сопротивление.`,
      hints: [
        String.raw`\(\rho=RS/l\).`,
        "Ответ 1,7·10⁻⁸ Ом·м.",
      ],
      answer: "1,7·10⁻⁸ Ом·м",
      check: ["1.7e-8", "1,7*10^-8", "1.7*10^-8", "1,7·10⁻⁸"],
      solution: [
        { t: "formula", latex: String.raw`\rho=1{,}7\cdot10^{-8}.` },
      ],
    },
    {
      id: "phres-8",
      statement: String.raw`Сопротивление при \(0^\circ\mathrm{C}\) равно \(5\) Ом, температурный коэффициент \(0{,}004\), нагрев на \(100^\circ\mathrm{C}\). Найдите сопротивление.`,
      hints: [
        String.raw`\(R=5(1+0{,}4)\).`,
        "Ответ 7 Ом.",
      ],
      answer: "7 Ом",
      check: ["7", "7Ом", "7 Ом"],
      solution: [
        { t: "formula", latex: String.raw`R=7.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают удельное сопротивление и сопротивление.",
    "Неверно переводят сечение в квадратные метры.",
    "Считают, что сопротивление не зависит от температуры.",
    "Путают длину и сечение.",
    "Ошибаются в степенях числа 10.",
    "Не учитывают материал проводника.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сопротивление", String.raw`\(R=\rho l/S\)`],
      ["Удельное сопротивление", String.raw`\(\rho=RS/l\)`],
      ["Длина", String.raw`\(l=RS/\rho\)`],
      ["Сечение", String.raw`\(S=\rho l/R\)`],
      ["Температура", String.raw`\(R=R_0(1+\alpha\Delta T)\)`],
      ["Удельное сопротивление", String.raw`\(\rho=\rho_0(1+\alpha\Delta T)\)`],
      ["Температурный коэффициент", String.raw`\(\alpha=(R-R_0)/(R_0\Delta T)\)`],
      ["Перевод", String.raw`\(1\ \Omega\cdot\mathrm{mm^2/m}=10^{-6}\ \Omega\cdot\mathrm{m}\)`],
    ],
  },

  cards: [
    {
      id: "phres-card-1",
      front: "Сопротивление проводника?",
      back: "R = ρl/S.",
    },
    {
      id: "phres-card-2",
      front: "Зависимость от температуры?",
      back: "R = R₀(1 + αΔT).",
    },
    {
      id: "phres-card-3",
      front: "Удельное сопротивление?",
      back: "ρ = RS/l.",
    },
  ],

  related: ["phys-dc-ohm", "phys-dc-connections", "phys-dc-power"],
};
