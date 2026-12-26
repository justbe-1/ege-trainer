/* ============================================================
   Тема «Постулаты СТО».
   Раздел: Специальная теория относительности (физика).
   ============================================================ */

export default {
  id: "phys-srt-postulates",

  theory: [
    { t: "h", text: "Постулаты специальной теории относительности" },
    {
      t: "definition",
      term: "Инерциальная система отсчёта",
      text: "Система отсчёта, в которой тело при отсутствии сил движется равномерно и прямолинейно.",
    },
    {
      t: "law",
      title: "Первый постулат СТО",
      statement: "Все законы физики одинаковы во всех инерциальных системах отсчёта.",
      formula: String.raw`v<c`,
      conditions: "Инерциальные системы отсчёта.",
      meaning: "Никакая инерциальная система не является выделенной.",
    },
    {
      t: "formula",
      latex: String.raw`v<c`,
      caption: "Предел скорости",
      variables: String.raw`\(v\) — скорость тела.`,
      conditions: "СТО.",
      example: String.raw`Скорость тела меньше скорости света.`,
    },
    {
      t: "law",
      title: "Второй постулат СТО",
      statement: "Скорость света в вакууме одинакова во всех инерциальных системах отсчёта и не зависит от движения источника и наблюдателя.",
      formula: String.raw`c=3\cdot10^8`,
      conditions: "Вакуум.",
      meaning: "Скорость света — предел скорости.",
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света в вакууме.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=\frac vc`,
      caption: "Относительная скорость",
      variables: String.raw`\(\beta\) — безразмерная скорость.`,
      conditions: "СТО.",
      example: String.raw`\(v=0{,}5c\): \(\beta=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\gamma=\frac{1}{\sqrt{1-\beta^2}}`,
      caption: "Релятивистский множитель",
      variables: String.raw`\(\gamma\) — множитель.`,
      conditions: "СТО.",
      example: String.raw`\(\beta=0{,}8\): \(\gamma\approx1{,}67\).`,
    },
    {
      t: "formula",
      latex: String.raw`\gamma=\frac{1}{\sqrt{1-\frac{v^2}{c^2}}}`,
      caption: "Через скорости",
      variables: String.raw`\(v\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`\(\gamma\ge1\).`,
    },
    {
      t: "formula",
      latex: String.raw`c=\lambda\nu`,
      caption: "Скорость света",
      variables: String.raw`\(\lambda\) — длина волны, \(\nu\) — частота.`,
      conditions: "Вакуум.",
      example: String.raw`\(c=\lambda\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac c\nu`,
      caption: "Длина волны",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Вакуум.",
      example: String.raw`\(\lambda=c/\nu\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac c\lambda`,
      caption: "Частота",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Вакуум.",
      example: String.raw`\(\nu=c/\lambda\).`,
    },
    {
      t: "formula",
      latex: String.raw`s=ct`,
      caption: "Расстояние, пройденное светом",
      variables: String.raw`\(s\) — расстояние, \(t\) — время.`,
      conditions: "Вакуум.",
      example: String.raw`За 2 с свет проходит 6·10⁸ м.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac sc`,
      caption: "Время",
      variables: String.raw`\(s\) — расстояние.`,
      conditions: "Вакуум.",
      example: String.raw`\(t=s/c\).`,
    },
    {
      t: "derivation",
      title: "Релятивистский множитель",
      open: true,
      blocks: [
        { t: "p", text: "Скорость света одинакова во всех инерциальных системах." },
        { t: "p", text: "Из этого следуют преобразования Лоренца." },
        { t: "formula", latex: String.raw`\gamma=\frac{1}{\sqrt{1-v^2/c^2}}.` },
      ],
    },
    {
      t: "theorem",
      title: "Принцип относительности",
      statement: "Все законы физики одинаковы во всех инерциальных системах отсчёта.",
      conditions: "Инерциальные системы.",
      proof: [
        { t: "p", text: "Никакой опыт не выделяет одну инерциальную систему." },
        { t: "p", text: "Поэтому законы физики имеют одинаковую форму." },
      ],
    },
    {
      t: "svg",
      title: "Световой сигнал",
      caption: "Скорость света одинакова в любой инерциальной системе.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Световой сигнал">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="100" y1="140" x2="460" y2="140"/>
    <circle cx="280" cy="140" r="10"/>
    <line x1="280" y1="140" x2="380" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="380" y="130">c</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Постулаты СТО утверждают равноправие инерциальных систем и постоянство скорости света. Из них следуют относительность одновременности, замедление времени и сокращение длины.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Свет всегда летит с одной и той же скоростью — быстрее невозможно.",
    blocks: [
      {
        t: "p",
        text: "За 2 с свет проходит 3 · 10⁸ · 2 = 6 · 10⁸ м.",
      },
      {
        t: "p",
        text: "Скорость света не зависит от движения источника.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Скорость света в вакууме (в \(10^8\) м/с)?`,
      steps: [
        {
          text: String.raw`\(c=3\cdot10^8\) м/с.`,
          why: "Постоянная.",
        },
        {
          text: "Ответ 3.",
          why: "В единицах 10⁸ м/с.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Скорость тела \(0{,}5c\). Найдите \(\beta\).`,
      steps: [
        {
          text: String.raw`\(\beta=v/c\).`,
          why: "Определение.",
        },
        {
          text: String.raw`\(\beta=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Скорость тела \(0{,}8c\). Найдите релятивистский множитель.`,
      steps: [
        {
          text: String.raw`\(\gamma=1/\sqrt{1-\beta^2}\).`,
          why: "Формула множителя.",
        },
        {
          text: String.raw`\(\gamma\approx1{,}67\).`,
          why: "Вычисление.",
        },
      ],
      answer: "≈1,67",
    },
  ],

  problems: [
    {
      id: "phsr1-1",
      statement: String.raw`Скорость света в вакууме (в \(10^8\) м/с)?`,
      hints: [
        String.raw`\(c=3\cdot10^8\) м/с.`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "p", text: "Скорость света 3·10⁸ м/с." },
      ],
    },
    {
      id: "phsr1-2",
      statement: String.raw`Скорость тела \(0{,}5c\). Найдите \(\beta\).`,
      hints: [
        String.raw`\(\beta=v/c\).`,
        "Ответ 0,5.",
      ],
      answer: "0,5",
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\beta=0{,}5.` },
      ],
    },
    {
      id: "phsr1-3",
      statement: String.raw`Скорость тела \(0{,}8c\). Найдите релятивистский множитель.`,
      hints: [
        String.raw`\(\gamma=1/\sqrt{1-0{,}64}\).`,
        "Ответ ≈1,67.",
      ],
      answer: "≈1,67",
      check: ["1.67", "1,67", "1.667", "1,667"],
      solution: [
        { t: "formula", latex: String.raw`\gamma\approx1{,}67.` },
      ],
    },
    {
      id: "phsr1-4",
      statement: String.raw`Скорость тела \(0{,}6c\). Найдите релятивистский множитель.`,
      hints: [
        String.raw`\(\gamma=1/\sqrt{1-0{,}36}\).`,
        "Ответ 1,25.",
      ],
      answer: "1,25",
      check: ["1.25", "1,25"],
      solution: [
        { t: "formula", latex: String.raw`\gamma=1{,}25.` },
      ],
    },
    {
      id: "phsr1-5",
      statement: String.raw`Скорость тела \(0{,}8c\). Найдите \(\gamma\).`,
      hints: [
        String.raw`\(1/\sqrt{0{,}36}\).`,
        "Ответ ≈1,67.",
      ],
      answer: "≈1,67",
      check: ["1.67", "1,67", "1.667", "1,667"],
      solution: [
        { t: "formula", latex: String.raw`\gamma\approx1{,}67.` },
      ],
    },
    {
      id: "phsr1-6",
      statement: "Зависит ли скорость света в вакууме от скорости движения источника?",
      hints: [
        "Второй постулат СТО.",
        "Нет.",
      ],
      answer: "нет",
      check: ["нет"],
      solution: [
        { t: "p", text: "Скорость света постоянна." },
      ],
    },
    {
      id: "phsr1-7",
      statement: String.raw`Свет прошёл \(6\cdot10^8\) м за 2 с. Найдите скорость.`,
      hints: [
        String.raw`\(v=s/t\).`,
        "Ответ 3·10⁸ м/с.",
      ],
      answer: "3·10⁸ м/с",
      check: ["3e8", "3*10^8", "3·10⁸"],
      solution: [
        { t: "formula", latex: String.raw`v=3\cdot10^8.` },
      ],
    },
    {
      id: "phsr1-8",
      statement: String.raw`Скорость тела \(0{,}5c\). Найдите \(\gamma\).`,
      hints: [
        String.raw`\(1/\sqrt{1-0{,}25}\).`,
        "Ответ ≈1,15.",
      ],
      answer: "≈1,15",
      check: ["1.15", "1,15"],
      solution: [
        { t: "formula", latex: String.raw`\gamma\approx1{,}15.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что скорость света зависит от скорости источника.",
    "Считают, что скорость света можно превысить.",
    "Путают инерциальные и неинерциальные системы.",
    "Забывают, что γ ≥ 1.",
    "Путают β и γ.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Скорость света", String.raw`\(c=3\cdot10^8\)`],
      ["Предел скорости", String.raw`\(v<c\)`],
      ["Относительная скорость", String.raw`\(\beta=v/c\)`],
      ["Релятивистский множитель", String.raw`\(\gamma=1/\sqrt{1-\beta^2}\)`],
      ["Через скорости", String.raw`\(\gamma=1/\sqrt{1-v^2/c^2}\)`],
      ["Первый постулат", "Законы одинаковы"],
      ["Второй постулат", "Скорость света постоянна"],
      ["Расстояние", String.raw`\(s=ct\)`],
    ],
  },

  cards: [
    {
      id: "phsr1-card-1",
      front: "Скорость света?",
      back: "3 · 10⁸ м/с.",
    },
    {
      id: "phsr1-card-2",
      front: "Постулат о скорости света?",
      back: "Постоянна и не зависит от источника.",
    },
    {
      id: "phsr1-card-3",
      front: "Релятивистский множитель?",
      back: "γ = 1/√(1 − v²/c²).",
    },
  ],

  related: ["phys-srt-simultaneity", "phys-srt-effects", "phys-srt-energy"],
};
