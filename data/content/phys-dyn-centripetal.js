/* ============================================================
   Тема «Центростремительная сила».
   Раздел: Динамика (физика).
   ============================================================ */

export default {
  id: "phys-dyn-centripetal",

  theory: [
    { t: "h", text: "Центростремительная сила" },
    {
      t: "definition",
      term: "Центростремительная сила",
      text: "Равнодействующая сил, направленная к центру окружности и сообщающая телу центростремительное ускорение.",
    },
    {
      t: "law",
      title: "Природа центростремительной силы",
      statement: "Центростремительная сила не является отдельным видом взаимодействия: это равнодействующая реальных сил, направленная к центру.",
      formula: String.raw`F_c=ma_c`,
      conditions: "Движение по окружности.",
      meaning: "Центростремительной может быть сила натяжения, трения, тяжести или их сумма.",
    },
    {
      t: "formula",
      latex: String.raw`F_c=ma_c`,
      caption: "Центростремительная сила",
      variables: String.raw`\(m\) — масса, \(a_c\) — центростремительное ускорение.`,
      conditions: "Второй закон Ньютона.",
      example: String.raw`\(m=2\), \(a_c=9\): \(F_c=18\) Н.`,
    },
    {
      t: "law",
      title: "Движение по окружности",
      statement: "При равномерном движении по окружности равнодействующая всех сил направлена к центру и равна mv²/R.",
      formula: String.raw`F_c=\frac{mv^2}{R}`,
      conditions: "Равномерное движение по окружности.",
      meaning: "Равнодействующая сила не является отдельной силой, а складывается из реальных сил.",
    },
    {
      t: "formula",
      latex: String.raw`F_c=\frac{mv^2}{R}`,
      caption: "Через линейную скорость",
      variables: String.raw`\(v\) — линейная скорость, \(R\) — радиус.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(m=2\), \(v=3\), \(R=1\): \(F_c=18\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F_c=m\omega^2R`,
      caption: "Через угловую скорость",
      variables: String.raw`\(\omega\) — угловая скорость.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(\omega=2\), \(R=1\), \(m=2\): \(F_c=8\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`F_c=\frac{4\pi^2mR}{T^2}`,
      caption: "Через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(m=1\), \(R=1\), \(T=2\): \(F_c=\pi^2\) Н.`,
    },
    { t: "h", text: "Ускорение и скорость" },
    {
      t: "formula",
      latex: String.raw`a_c=\frac{v^2}{R}`,
      caption: "Центростремительное ускорение",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(v=4\), \(R=2\): \(a_c=8\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`a_c=\omega^2R`,
      caption: "Ускорение через угловую скорость",
      variables: String.raw`\(\omega\) — угловая скорость.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(\omega=2\), \(R=1\): \(a_c=4\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`v=\omega R`,
      caption: "Линейная скорость",
      variables: String.raw`\(v\) — линейная скорость.`,
      conditions: "Угол в радианах.",
      example: String.raw`\(\omega=2\), \(R=1\): \(v=2\) м/с.`,
    },
    { t: "h", text: "Примеры сил, удерживающих на окружности" },
    {
      t: "formula",
      latex: String.raw`F_{\mathrm{fr}}=\frac{mv^2}{R}`,
      caption: "Сила трения как центростремительная",
      variables: String.raw`\(F_{\mathrm{fr}}\) — сила трения.`,
      conditions: "Автомобиль на горизонтальной дороге.",
      example: String.raw`Трение не даёт автомобилю соскользнуть.`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\alpha=\frac{v^2}{gR}`,
      caption: "Наклон виража",
      variables: String.raw`\(\alpha\) — угол наклона полотна.`,
      conditions: "Без трения.",
      example: String.raw`При большой скорости нужен больший наклон.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\max}=\sqrt{\mu gR}`,
      caption: "Максимальная скорость на повороте",
      variables: String.raw`\(\mu\) — коэффициент трения.`,
      conditions: "Горизонтальная дорога, трение обеспечивает поворот.",
      example: String.raw`\(\mu=0{,}5\), \(R=10\), \(g=10\): \(v_{\max}\approx7{,}07\) м/с.`,
    },
    {
      t: "derivation",
      title: "Вывод максимальной скорости на повороте",
      open: true,
      blocks: [
        { t: "p", text: "При повороте центростремительной силой служит сила трения." },
        { t: "p", text: "На грани скольжения Fтр = μN = μmg." },
        { t: "formula", latex: String.raw`\mu mg=\frac{mv^2}{R}.` },
        { t: "formula", latex: String.raw`v_{\max}=\sqrt{\mu gR}.` },
      ],
    },
    {
      t: "theorem",
      title: "Центростремительная сила",
      statement: String.raw`\(F_c=mv^2/R=ma_c\).`,
      conditions: "Равномерное движение по окружности.",
      proof: [
        { t: "p", text: "По второму закону Ньютона равнодействующая равна ma." },
        { t: "p", text: String.raw`Центростремительное ускорение \(a_c=v^2/R\), поэтому \(F_c=mv^2/R\).` },
      ],
    },
    {
      t: "svg",
      title: "Автомобиль на повороте",
      caption: "Сила трения направлена к центру поворота и играет роль центростремительной силы.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Автомобиль на повороте">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="160" r="110"/>
    <circle cx="280" cy="160" r="90" stroke-dasharray="6 6"/>
    <rect x="250" y="35" width="60" height="30" rx="6"/>
    <line x1="280" y1="65" x2="280" y2="120"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="110">Fтр</text>
    <text x="260" y="30">v</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Центростремительная сила — это равнодействующая сил, направленная к центру. В задачах важно определить, какая реальная сила играет её роль: натяжение нити, трение, сила тяжести или их комбинация.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чтобы тело двигалось по окружности, к центру должна быть направлена равнодействующая сил.",
    blocks: [
      {
        t: "p",
        text: "Тело 2 кг на радиусе 1 м со скоростью 3 м/с удерживается силой 18 Н.",
      },
      {
        t: "p",
        text: "На повороте роль центростремительной силы играет трение.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело массой \(2\) кг движется по окружности радиуса \(1\) м со скоростью \(3\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      steps: [
        {
          text: String.raw`\(F=mv^2/R\).`,
          why: "Формула центростремительной силы.",
        },
        {
          text: String.raw`\(F=2\cdot9/1=18\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "18 Н",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело массой \(1\) кг движется по окружности радиуса \(2\) м со скоростью \(4\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      steps: [
        {
          text: String.raw`\(F=mv^2/R\).`,
          why: "Формула.",
        },
        {
          text: String.raw`\(F=1\cdot16/2=8\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "8 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите максимальную скорость на повороте радиуса \(10\) м при коэффициенте трения \(0{,}5\) (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(v_{\max}=\sqrt{\mu gR}\).`,
          why: "Трение обеспечивает поворот.",
        },
        {
          text: String.raw`\(v_{\max}=\sqrt{0{,}5\cdot10\cdot10}\approx7{,}07\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "≈7,07 м/с",
    },
  ],

  problems: [
    {
      id: "phdr-1",
      statement: String.raw`Тело массой \(2\) кг движется по окружности радиуса \(1\) м со скоростью \(3\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      hints: [
        String.raw`\(F=mv^2/R\).`,
        "Ответ 18 Н.",
      ],
      answer: "18 Н",
      check: ["18", "18Н", "18 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=2\cdot9/1=18.` },
      ],
    },
    {
      id: "phdr-2",
      statement: String.raw`Тело массой \(1\) кг движется по окружности радиуса \(2\) м со скоростью \(4\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      hints: [
        String.raw`\(F=1\cdot16/2\).`,
        "Ответ 8 Н.",
      ],
      answer: "8 Н",
      check: ["8", "8Н", "8 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=8.` },
      ],
    },
    {
      id: "phdr-3",
      statement: String.raw`Тело массой \(3\) кг движется по окружности радиуса \(3\) м со скоростью \(3\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      hints: [
        String.raw`\(F=3\cdot9/3\).`,
        "Ответ 9 Н.",
      ],
      answer: "9 Н",
      check: ["9", "9Н", "9 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=9.` },
      ],
    },
    {
      id: "phdr-4",
      statement: String.raw`Тело массой \(2\) кг движется по окружности радиуса \(2\) м со скоростью \(2\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      hints: [
        String.raw`\(F=2\cdot4/2\).`,
        "Ответ 4 Н.",
      ],
      answer: "4 Н",
      check: ["4", "4Н", "4 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=4.` },
      ],
    },
    {
      id: "phdr-5",
      statement: String.raw`Тело массой \(5\) кг движется по окружности радиуса \(5\) м со скоростью \(5\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      hints: [
        String.raw`\(F=5\cdot25/5\).`,
        "Ответ 25 Н.",
      ],
      answer: "25 Н",
      check: ["25", "25Н", "25 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=25.` },
      ],
    },
    {
      id: "phdr-6",
      statement: String.raw`Найдите максимальную скорость на повороте радиуса \(10\) м при коэффициенте трения \(0{,}5\) (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(v_{\max}=\sqrt{\mu gR}\).`,
        String.raw`\(\sqrt{50}\approx7{,}07\) м/с.`,
      ],
      answer: "≈7,07 м/с",
      check: ["7.07", "7,07", "7.071", "7,071"],
      solution: [
        { t: "formula", latex: String.raw`v_{\max}\approx7{,}07.` },
      ],
    },
    {
      id: "phdr-7",
      statement: String.raw`Автомобиль массой \(1000\) кг движется по окружности радиуса \(50\) м со скоростью \(10\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      hints: [
        String.raw`\(F=mv^2/R\).`,
        String.raw`\(1000\cdot100/50=2000\) Н.`,
      ],
      answer: "2000 Н",
      check: ["2000", "2000Н", "2000 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=2000.` },
      ],
    },
    {
      id: "phdr-8",
      statement: String.raw`Тело массой \(2\) кг движется по окружности радиуса \(1\) м со скоростью \(2\ \mathrm{m/s}\). Найдите центростремительную силу.`,
      hints: [
        String.raw`\(F=2\cdot4/1\).`,
        "Ответ 8 Н.",
      ],
      answer: "8 Н",
      check: ["8", "8Н", "8 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=8.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают центростремительную силу отдельным видом силы.",
    "Забывают, что она является равнодействующей.",
    "Неверно определяют, какая реальная сила направлена к центру.",
    "Путают радиус и диаметр.",
    "Считают, что при движении по окружности скорость не меняется как вектор.",
    "Ошибаются в формуле максимальной скорости на повороте.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Центростремительная сила", String.raw`\(F_c=ma_c\)`],
      ["Через скорость", String.raw`\(F_c=mv^2/R\)`],
      ["Через угловую скорость", String.raw`\(F_c=m\omega^2R\)`],
      ["Через период", String.raw`\(F_c=4\pi^2mR/T^2\)`],
      ["Ускорение", String.raw`\(a_c=v^2/R\)`],
      ["Ускорение", String.raw`\(a_c=\omega^2R\)`],
      ["Скорость", String.raw`\(v=\omega R\)`],
      ["Максимальная скорость", String.raw`\(v_{\max}=\sqrt{\mu gR}\)`],
    ],
  },

  cards: [
    {
      id: "phdr-card-1",
      front: "Центростремительная сила?",
      back: "F = mv²/R.",
    },
    {
      id: "phdr-card-2",
      front: "Центростремительное ускорение?",
      back: "a = v²/R.",
    },
    {
      id: "phdr-card-3",
      front: "Максимальная скорость на повороте?",
      back: "vmax = √(μgR).",
    },
  ],

  related: ["phys-kin-circular", "phys-dyn-newton", "phys-con-mechanical"],
};
