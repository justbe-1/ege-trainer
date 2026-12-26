/* ============================================================
   Тема «КПД простых механизмов».
   Раздел: Законы сохранения (физика).
   ============================================================ */

export default {
  id: "phys-con-efficiency",

  theory: [
    { t: "h", text: "Полезная и затраченная работа" },
    {
      t: "definition",
      term: "Полезная работа",
      text: String.raw`Работа, которая идёт на подъём груза или преодоление полезного сопротивления: \(A_{\mathrm{useful}}\).`,
    },
    {
      t: "definition",
      term: "Затраченная работа",
      text: String.raw`Работа, которую совершает приложенная сила: \(A_{\mathrm{total}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`A_{\mathrm{total}}=A_{\mathrm{useful}}+A_{\mathrm{loss}}`,
      caption: "Полная работа",
      variables: String.raw`\(A_{\mathrm{loss}}\) — потери на трение и другие сопротивления.`,
      conditions: "Реальный механизм.",
      example: String.raw`Часть работы уходит на преодоление трения.`,
    },
    {
      t: "formula",
      latex: String.raw`A_{\mathrm{useful}}\le A_{\mathrm{total}}`,
      caption: "Золотое правило механики",
      variables: String.raw`\(A_{\mathrm{useful}}\) — полезная работа.`,
      conditions: "Ни один механизм не даёт выигрыша в работе.",
      example: String.raw`Полезная работа не больше затраченной.`,
    },
    { t: "h", text: "Коэффициент полезного действия" },
    {
      t: "definition",
      term: "КПД",
      text: "Отношение полезной работы к затраченной, выраженное в долях или процентах.",
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{A_{\mathrm{useful}}}{A_{\mathrm{total}}}`,
      caption: "КПД в долях",
      variables: String.raw`\(A_{\mathrm{useful}}\) — полезная работа, \(A_{\mathrm{total}}\) — затраченная.`,
      conditions: String.raw`\(A_{\mathrm{total}}\ne0\).`,
      example: String.raw`\(400/500=0{,}8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=\frac{A_{\mathrm{useful}}}{A_{\mathrm{total}}}\cdot100\%`,
      caption: "КПД в процентах",
      variables: String.raw`\(A_{\mathrm{useful}}\) — полезная работа.`,
      conditions: "Реальный механизм.",
      example: String.raw`\(0{,}8=80\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`\eta=1-\frac{A_{\mathrm{loss}}}{A_{\mathrm{total}}}`,
      caption: "КПД через потери",
      variables: String.raw`\(A_{\mathrm{loss}}\) — потери.`,
      conditions: "Реальный механизм.",
      example: String.raw`\(1-200/800=0{,}75\).`,
    },
    {
      t: "formula",
      latex: String.raw`A_{\mathrm{useful}}=\eta A_{\mathrm{total}}`,
      caption: "Полезная работа",
      variables: String.raw`\(\eta\) — КПД в долях.`,
      conditions: "Из определения КПД.",
      example: String.raw`\(0{,}75\cdot600=450\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A_{\mathrm{total}}=\frac{A_{\mathrm{useful}}}{\eta}`,
      caption: "Затраченная работа",
      variables: String.raw`\(\eta\) — КПД в долях.`,
      conditions: String.raw`\(\eta>0\).`,
      example: String.raw`\(300/0{,}6=500\) Дж.`,
    },
    {
      t: "formula",
      latex: String.raw`A_{\mathrm{useful}}=A_{\mathrm{total}}`,
      caption: "Идеальный механизм",
      variables: String.raw`\(A_{\mathrm{useful}}\) — полезная работа.`,
      conditions: "Трение отсутствует.",
      example: String.raw`Для идеального механизма КПД 100%.`,
    },
    {
      t: "formula",
      latex: String.raw`F_1s_1=F_2s_2`,
      caption: "Золотое правило механики",
      variables: String.raw`\(F_1,F_2\) — силы, \(s_1,s_2\) — перемещения.`,
      conditions: "Идеальный механизм.",
      example: String.raw`Во сколько раз выигрываем в силе, во столько раз проигрываем в перемещении.`,
    },
    {
      t: "formula",
      latex: String.raw`\eta<1`,
      caption: "Реальный механизм",
      variables: String.raw`\(\eta\) — КПД.`,
      conditions: "Есть потери на трение.",
      example: String.raw`КПД меньше 100%.`,
    },
    {
      t: "law",
      title: "Золотое правило механики",
      statement: "Ни один простой механизм не даёт выигрыша в работе: во сколько раз выигрываем в силе, во столько же раз проигрываем в перемещении.",
      formula: String.raw`F_1s_1=F_2s_2`,
      conditions: "Идеальный механизм без трения.",
      meaning: "Работа не может возникнуть из ничего.",
    },
    {
      t: "law",
      title: "КПД механизма",
      statement: "КПД равен отношению полезной работы к затраченной и всегда меньше единицы для реального механизма.",
      formula: String.raw`\eta=\frac{A_{\mathrm{useful}}}{A_{\mathrm{total}}}`,
      conditions: "Реальный механизм.",
      meaning: "Часть работы расходуется на преодоление трения.",
    },
    {
      t: "derivation",
      title: "КПД через потери",
      open: true,
      blocks: [
        { t: "p", text: "Затраченная работа равна сумме полезной работы и потерь." },
        { t: "formula", latex: String.raw`A_{\mathrm{total}}=A_{\mathrm{useful}}+A_{\mathrm{loss}}.` },
        { t: "p", text: "Подставляем в определение КПД:" },
        { t: "formula", latex: String.raw`\eta=\frac{A_{\mathrm{total}}-A_{\mathrm{loss}}}{A_{\mathrm{total}}}=1-\frac{A_{\mathrm{loss}}}{A_{\mathrm{total}}}.` },
      ],
    },
    {
      t: "theorem",
      title: "Золотое правило механики",
      statement: "Работа, совершённая приложенной силой, равна работе по подъёму груза в идеальном механизме.",
      conditions: "Трение отсутствует.",
      proof: [
        { t: "p", text: "По закону сохранения энергии работа не может быть больше затраченной." },
        { t: "p", text: "В идеальном механизме потерь нет, поэтому работы равны." },
      ],
    },
    {
      t: "svg",
      title: "Рычаг и КПД",
      caption: "Полезная работа меньше затраченной из-за трения.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Рычаг и КПД">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="100" y1="200" x2="460" y2="160"/>
    <polygon points="280,150 290,180 270,180"/>
    <line x1="140" y1="200" x2="140" y2="260"/>
    <line x1="420" y1="160" x2="420" y2="220"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="130" y="280">F₁</text>
    <text x="425" y="240">F₂</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "КПД показывает, какая часть затраченной работы превращается в полезную. В реальных механизмах часть работы расходуется на преодоление трения, поэтому КПД меньше 100%.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Полезная работа — то, что нужно, затраченная — то, что пришлось совершить. КПД — их отношение.",
    blocks: [
      {
        t: "p",
        text: "Если затратили 500 Дж, а полезно использовали 400 Дж, КПД равен 80%.",
      },
      {
        t: "p",
        text: "Золотое правило механики: выигрыш в силе не даёт выигрыша в работе.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Полезная работа \(400\) Дж, затраченная \(500\) Дж. Найдите КПД.`,
      steps: [
        {
          text: String.raw`\(\eta=A_{\mathrm{useful}}/A_{\mathrm{total}}\).`,
          why: "Определение КПД.",
        },
        {
          text: String.raw`\(\eta=400/500=0{,}8=80\%\).`,
          why: "Вычисление.",
        },
      ],
      answer: "80%",
    },
    {
      title: "Средний пример",
      statement: String.raw`Затраченная работа \(600\) Дж, КПД \(75\%\). Найдите полезную работу.`,
      steps: [
        {
          text: String.raw`\(A_{\mathrm{useful}}=\eta A_{\mathrm{total}}\).`,
          why: "Формула КПД.",
        },
        {
          text: String.raw`\(0{,}75\cdot600=450\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "450 Дж",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Полезная работа \(300\) Дж, КПД \(60\%\). Найдите затраченную работу.`,
      steps: [
        {
          text: String.raw`\(A_{\mathrm{total}}=A_{\mathrm{useful}}/\eta\).`,
          why: "Формула КПД.",
        },
        {
          text: String.raw`\(300/0{,}6=500\) Дж.`,
          why: "Вычисление.",
        },
      ],
      answer: "500 Дж",
    },
  ],

  problems: [
    {
      id: "pheff-1",
      statement: String.raw`Полезная работа \(400\) Дж, затраченная \(500\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(\eta=A_{\mathrm{useful}}/A_{\mathrm{total}}\).`,
        "Ответ 80%.",
      ],
      answer: "80%",
      check: ["0.8", "0,8", "80", "80%", "80 %"],
      solution: [
        { t: "formula", latex: String.raw`\eta=0{,}8=80\%.` },
      ],
    },
    {
      id: "pheff-2",
      statement: String.raw`Затраченная работа \(600\) Дж, КПД \(75\%\). Найдите полезную работу.`,
      hints: [
        String.raw`\(A_{\mathrm{useful}}=\eta A_{\mathrm{total}}\).`,
        "Ответ 450 Дж.",
      ],
      answer: "450 Дж",
      check: ["450", "450Дж", "450 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A_{\mathrm{useful}}=450.` },
      ],
    },
    {
      id: "pheff-3",
      statement: String.raw`Полезная работа \(300\) Дж, КПД \(60\%\). Найдите затраченную работу.`,
      hints: [
        String.raw`\(A_{\mathrm{total}}=A_{\mathrm{useful}}/\eta\).`,
        "Ответ 500 Дж.",
      ],
      answer: "500 Дж",
      check: ["500", "500Дж", "500 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A_{\mathrm{total}}=500.` },
      ],
    },
    {
      id: "pheff-4",
      statement: String.raw`Затраченная работа \(800\) Дж, потери \(200\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(\eta=1-A_{\mathrm{loss}}/A_{\mathrm{total}}\).`,
        String.raw`\(1-200/800=0{,}75\).`,
      ],
      answer: "75%",
      check: ["0.75", "0,75", "75", "75%", "75 %"],
      solution: [
        { t: "formula", latex: String.raw`\eta=75\%.` },
      ],
    },
    {
      id: "pheff-5",
      statement: String.raw`Полезная работа \(250\) Дж, затраченная \(1000\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(250/1000=0{,}25\).`,
        "Ответ 25%.",
      ],
      answer: "25%",
      check: ["0.25", "0,25", "25", "25%", "25 %"],
      solution: [
        { t: "formula", latex: String.raw`\eta=25\%.` },
      ],
    },
    {
      id: "pheff-6",
      statement: String.raw`Полезная работа \(150\) Дж, КПД \(50\%\). Найдите затраченную работу.`,
      hints: [
        String.raw`\(A_{\mathrm{total}}=150/0{,}5\).`,
        "Ответ 300 Дж.",
      ],
      answer: "300 Дж",
      check: ["300", "300Дж", "300 Дж"],
      solution: [
        { t: "formula", latex: String.raw`A_{\mathrm{total}}=300.` },
      ],
    },
    {
      id: "pheff-7",
      statement: String.raw`Затраченная работа \(1000\) Дж, полезная \(700\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(700/1000=0{,}7\).`,
        "Ответ 70%.",
      ],
      answer: "70%",
      check: ["0.7", "0,7", "70", "70%", "70 %"],
      solution: [
        { t: "formula", latex: String.raw`\eta=70\%.` },
      ],
    },
    {
      id: "pheff-8",
      statement: String.raw`Полезная работа \(360\) Дж, затраченная \(450\) Дж. Найдите КПД.`,
      hints: [
        String.raw`\(360/450=0{,}8\).`,
        "Ответ 80%.",
      ],
      answer: "80%",
      check: ["0.8", "0,8", "80", "80%", "80 %"],
      solution: [
        { t: "formula", latex: String.raw`\eta=80\%.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают полезную и затраченную работу.",
    "Считают КПД больше 100%.",
    "Забывают перевести проценты в долю.",
    "Путают КПД и выигрыш в силе.",
    "Не учитывают потери на трение.",
    "Считают, что простой механизм увеличивает работу.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["КПД", String.raw`\(\eta=A_{\mathrm{useful}}/A_{\mathrm{total}}\)`],
      ["КПД в процентах", String.raw`\(\eta=100\%\cdot A_{\mathrm{useful}}/A_{\mathrm{total}}\)`],
      ["Полная работа", String.raw`\(A_{\mathrm{total}}=A_{\mathrm{useful}}+A_{\mathrm{loss}}\)`],
      ["Через потери", String.raw`\(\eta=1-A_{\mathrm{loss}}/A_{\mathrm{total}}\)`],
      ["Полезная", String.raw`\(A_{\mathrm{useful}}=\eta A_{\mathrm{total}}\)`],
      ["Затраченная", String.raw`\(A_{\mathrm{total}}=A_{\mathrm{useful}}/\eta\)`],
      ["Золотое правило", String.raw`\(F_1s_1=F_2s_2\)`],
      ["Реальный механизм", String.raw`\(\eta<1\)`],
    ],
  },

  cards: [
    {
      id: "pheff-card-1",
      front: "КПД?",
      back: "η = Aполезн / Aзатр.",
    },
    {
      id: "pheff-card-2",
      front: "Золотое правило механики?",
      back: "Выигрыш в силе не даёт выигрыша в работе.",
    },
    {
      id: "pheff-card-3",
      front: "КПД реального механизма?",
      back: "Меньше 100% из-за трения.",
    },
  ],

  related: ["phys-con-work-energy", "phys-con-mechanical", "phys-stat-lever"],
};
