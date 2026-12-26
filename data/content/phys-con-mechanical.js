/* ============================================================
   Тема «Закон сохранения механической энергии».
   Раздел: Законы сохранения (физика).
   ============================================================ */

export default {
  id: "phys-con-mechanical",

  theory: [
    { t: "h", text: "Механическая энергия" },
    {
      t: "definition",
      term: "Механическая энергия",
      text: "Сумма кинетической и потенциальной энергии тела или системы тел.",
    },
    {
      t: "formula",
      latex: String.raw`E=E_k+E_p`,
      caption: "Полная механическая энергия",
      variables: String.raw`\(E_k\) — кинетическая, \(E_p\) — потенциальная энергия.`,
      conditions: "Механическая система.",
      example: String.raw`\(E_k=9\) Дж, \(E_p=100\) Дж: \(E=109\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`E_k=\frac{mv^2}{2}`,
      caption: "Кинетическая энергия",
      variables: String.raw`\(m\) — масса, \(v\) — скорость.`,
      conditions: "Материальная точка.",
      example: String.raw`\(m=2\), \(v=3\): \(E_k=9\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`E_p=mgh`,
      caption: "Потенциальная энергия",
      variables: String.raw`\(h\) — высота.`,
      conditions: "Вблизи поверхности Земли.",
      example: String.raw`\(m=2\), \(h=5\): \(E_p=100\) Дж.`,
    },
    { t: "h", text: "Закон сохранения" },
    {
      t: "law",
      title: "Закон сохранения механической энергии",
      statement: "Если в системе действуют только консервативные силы, полная механическая энергия сохраняется.",
      formula: String.raw`E_1=E_2`,
      conditions: "Нет трения и других неконсервативных сил.",
      meaning: "Кинетическая энергия может переходить в потенциальную и обратно, но сумма остаётся постоянной.",
    },
    {
      t: "formula",
      latex: String.raw`E_1=E_2`,
      caption: "Сохранение энергии",
      variables: String.raw`\(E_1,E_2\) — энергия в начальном и конечном состояниях.`,
      conditions: "Только консервативные силы.",
      example: String.raw`Падение без сопротивления воздуха.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{mv_1^2}{2}+mgh_1=\frac{mv_2^2}{2}+mgh_2`,
      caption: "Для тела в поле тяжести",
      variables: String.raw`\(v_i,h_i\) — скорости и высоты.`,
      conditions: "Только сила тяжести.",
      example: String.raw`Энергия на высоте переходит в кинетическую.`,
    },
    {
      t: "law",
      title: "Закон сохранения энергии",
      statement: "Энергия не возникает и не исчезает, а только превращается из одного вида в другой.",
      formula: String.raw`E_{\mathrm{total}}=\mathrm{const}`,
      conditions: "Замкнутая система.",
      meaning: "Механическая энергия может переходить во внутреннюю.",
    },
    { t: "h", text: "Применение" },
    {
      t: "formula",
      latex: String.raw`v=\sqrt{2gh}`,
      caption: "Скорость при падении с высоты h",
      variables: String.raw`\(h\) — высота.`,
      conditions: "Падение из состояния покоя без сопротивления воздуха.",
      example: String.raw`\(h=5\), \(g=10\): \(v=10\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{v^2}{2g}`,
      caption: "Высота подъёма",
      variables: String.raw`\(v\) — начальная скорость.`,
      conditions: "Бросок вертикально вверх без сопротивления воздуха.",
      example: String.raw`\(v=20\), \(g=10\): \(h=20\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`E_p=\frac{kx^2}{2}`,
      caption: "Потенциальная энергия пружины",
      variables: String.raw`\(k\) — жёсткость, \(x\) — деформация.`,
      conditions: "Упругая деформация.",
      example: String.raw`Пружина запасает энергию.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta E=A_{\mathrm{nc}}`,
      caption: "Работа неконсервативных сил",
      variables: String.raw`\(A_{\mathrm{nc}}\) — работа трения и других неконсервативных сил.`,
      conditions: "Механическая энергия меняется.",
      example: String.raw`Трение уменьшает механическую энергию.`,
    },
    {
      t: "formula",
      latex: String.raw`E_k+E_p=\mathrm{const}`,
      caption: "Постоянство механической энергии",
      variables: String.raw`\(E_k,E_p\) — энергии.`,
      conditions: "Только консервативные силы.",
      example: String.raw`Сумма энергий не меняется.`,
    },
    {
      t: "derivation",
      title: "Вывод скорости при падении",
      open: true,
      blocks: [
        { t: "p", text: String.raw`На высоте \(h\) тело покоится: \(E_1=mgh\).` },
        { t: "p", text: String.raw`У земли \(E_2=mv^2/2\).` },
        { t: "formula", latex: String.raw`mgh=\frac{mv^2}{2}.` },
        { t: "formula", latex: String.raw`v=\sqrt{2gh}.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон сохранения механической энергии",
      statement: "Если работа неконсервативных сил равна нулю, механическая энергия сохраняется.",
      conditions: "Только консервативные силы.",
      proof: [
        { t: "p", text: String.raw`Работа равнодействующей равна изменению кинетической энергии: \(A=\Delta E_k\).` },
        { t: "p", text: "Работа консервативных сил равна убыли потенциальной энергии." },
        { t: "p", text: "Сумма изменений равна нулю, значит, полная энергия постоянна." },
      ],
    },
    {
      t: "svg",
      title: "Превращение энергии при падении",
      caption: "Наверху энергия потенциальная, внизу — кинетическая.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Превращение энергии при падении">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="280" x2="480" y2="280"/>
    <circle cx="220" cy="90" r="20"/>
    <circle cx="360" cy="240" r="20"/>
    <line x1="220" y1="110" x2="220" y2="250" stroke-dasharray="6 6"/>
    <line x1="360" y1="210" x2="360" y2="240" stroke-dasharray="6 6"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="150" y="85">Ep</text>
    <text x="390" y="235">Ek</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Закон сохранения механической энергии позволяет решать задачи о падении, подъёме и движении в поле тяжести. При наличии трения часть механической энергии переходит во внутреннюю.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Потенциальная энергия наверху превращается в кинетическую внизу, а при наличии трения часть энергии уходит в тепло.",
    blocks: [
      {
        t: "p",
        text: "При падении с высоты 5 м скорость у земли 10 м/с.",
      },
      {
        t: "p",
        text: "При броске вверх со скоростью 20 м/с тело поднимется на 20 м.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело падает с высоты \(5\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите скорость у земли.`,
      steps: [
        {
          text: String.raw`\(mgh=\frac{mv^2}{2}\).`,
          why: "Закон сохранения энергии.",
        },
        {
          text: String.raw`\(v=\sqrt{2gh}=\sqrt{100}=10\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 м/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело бросили вверх со скоростью \(10\ \mathrm{m/s}\) (\(g=10\ \mathrm{m/s^2}\)). Найдите высоту подъёма.`,
      steps: [
        {
          text: String.raw`\(\frac{mv^2}{2}=mgh\).`,
          why: "Сохранение энергии.",
        },
        {
          text: String.raw`\(h=v^2/(2g)=5\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "5 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тело массой \(2\) кг движется со скоростью \(3\ \mathrm{m/s}\) на высоте \(5\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите полную механическую энергию.`,
      steps: [
        {
          text: String.raw`\(E_k=2\cdot9/2=9\) Дж.`,
          why: "Кинетическая энергия.",
        },
        {
          text: String.raw`\(E_p=2\cdot10\cdot5=100\) Дж, \(E=109\) Дж.`,
          why: "Сумма энергий.",
        },
      ],
      answer: "109 Дж",
    },
  ],

  problems: [
    {
      id: "phce-1",
      statement: String.raw`Тело падает с высоты \(5\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите скорость у земли.`,
      hints: [
        String.raw`\(v=\sqrt{2gh}\).`,
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=\sqrt{2\cdot10\cdot5}=10.` },
      ],
    },
    {
      id: "phce-2",
      statement: String.raw`Тело падает с высоты \(20\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите скорость у земли.`,
      hints: [
        String.raw`\(v=\sqrt{2gh}\).`,
        "Ответ 20 м/с.",
      ],
      answer: "20 м/с",
      check: ["20", "20м/с", "20 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=20.` },
      ],
    },
    {
      id: "phce-3",
      statement: String.raw`Тело бросили вертикально вверх со скоростью \(10\ \mathrm{m/s}\) (\(g=10\ \mathrm{m/s^2}\)). На какую высоту оно поднимется?`,
      hints: [
        String.raw`\(h=v^2/(2g)\).`,
        "Ответ 5 м.",
      ],
      answer: "5 м",
      check: ["5", "5м", "5 м"],
      solution: [
        { t: "formula", latex: String.raw`h=5.` },
      ],
    },
    {
      id: "phce-4",
      statement: String.raw`Тело падает с высоты \(45\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите скорость у земли.`,
      hints: [
        String.raw`\(v=\sqrt{2gh}\).`,
        "Ответ 30 м/с.",
      ],
      answer: "30 м/с",
      check: ["30", "30м/с", "30 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=30.` },
      ],
    },
    {
      id: "phce-5",
      statement: String.raw`Тело бросили вверх со скоростью \(20\ \mathrm{m/s}\) (\(g=10\ \mathrm{m/s^2}\)). Найдите высоту подъёма.`,
      hints: [
        String.raw`\(h=v^2/(2g)\).`,
        "Ответ 20 м.",
      ],
      answer: "20 м",
      check: ["20", "20м", "20 м"],
      solution: [
        { t: "formula", latex: String.raw`h=20.` },
      ],
    },
    {
      id: "phce-6",
      statement: String.raw`Тело массой \(2\) кг движется со скоростью \(3\ \mathrm{m/s}\) на высоте \(5\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите полную механическую энергию.`,
      hints: [
        String.raw`\(E=E_k+E_p\).`,
        String.raw`\(9+100=109\) Дж.`,
      ],
      answer: "109 Дж",
      check: ["109", "109Дж", "109 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E=109.` },
      ],
    },
    {
      id: "phce-7",
      statement: String.raw`Тело массой \(4\) кг подняли на высоту \(5\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите потенциальную энергию.`,
      hints: [
        String.raw`\(E_p=mgh\).`,
        "Ответ 200 Дж.",
      ],
      answer: "200 Дж",
      check: ["200", "200Дж", "200 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E_p=4\cdot10\cdot5=200.` },
      ],
    },
    {
      id: "phce-8",
      statement: String.raw`Тело массой \(1\) кг подняли на высоту \(8\) м (\(g=10\ \mathrm{m/s^2}\)). Найдите потенциальную энергию.`,
      hints: [
        String.raw`\(E_p=mgh\).`,
        "Ответ 80 Дж.",
      ],
      answer: "80 Дж",
      check: ["80", "80Дж", "80 Дж"],
      solution: [
        { t: "formula", latex: String.raw`E_p=80.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что механическая энергия сохраняется при трении.",
    "Забывают, что потенциальная энергия зависит от выбора уровня отсчёта.",
    "Путают кинетическую и потенциальную энергию.",
    "Не учитывают работу неконсервативных сил.",
    "Считают, что при падении скорость растёт линейно.",
    "Ошибаются в формуле потенциальной энергии пружины.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Полная энергия", String.raw`\(E=E_k+E_p\)`],
      ["Кинетическая", String.raw`\(E_k=mv^2/2\)`],
      ["Потенциальная", String.raw`\(E_p=mgh\)`],
      ["Сохранение", String.raw`\(E_1=E_2\)`],
      ["Скорость падения", String.raw`\(v=\sqrt{2gh}\)`],
      ["Высота подъёма", String.raw`\(h=v^2/(2g)\)`],
      ["Пружина", String.raw`\(E_p=kx^2/2\)`],
      ["Неконсервативные силы", String.raw`\(\Delta E=A_{\mathrm{nc}}\)`],
    ],
  },

  cards: [
    {
      id: "phce-card-1",
      front: "Скорость при падении с высоты h?",
      back: "v = √(2gh).",
    },
    {
      id: "phce-card-2",
      front: "Что сохраняется без трения?",
      back: "Сумма кинетической и потенциальной энергии.",
    },
    {
      id: "phce-card-3",
      front: "Потенциальная энергия пружины?",
      back: "Ep = kx²/2.",
    },
  ],

  related: ["phys-con-work-energy", "phys-kin-projectile", "phys-con-collisions"],
};
