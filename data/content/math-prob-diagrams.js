/* ============================================================
   Тема «Диаграммы и таблицы».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-diagrams",

  theory: [
    { t: "h", text: "Таблицы частот" },
    {
      t: "definition",
      term: "Таблица частот",
      text: "Таблица, в которой каждому значению или интервалу сопоставлена его частота.",
    },
    {
      t: "table",
      head: ["Группа", "Частота"],
      rows: [
        ["A", "3"],
        ["B", "7"],
        ["C", "10"],
      ],
      caption: "Пример таблицы частот",
    },
    {
      t: "formula",
      latex: String.raw`N=\sum_i f_i`,
      caption: "Общее число наблюдений",
      variables: String.raw`\(f_i\) — частоты.`,
      conditions: "Все данные учтены.",
      example: String.raw`\(3+7+10=20\).`,
    },
    {
      t: "formula",
      latex: String.raw`w_i=\frac{f_i}{N}`,
      caption: "Относительная частота",
      variables: String.raw`\(f_i\) — частота, \(N\) — общее число.`,
      conditions: String.raw`\(N>0\).`,
      example: String.raw`\(10/20=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`p_i=100\%\cdot w_i`,
      caption: "Частота в процентах",
      variables: String.raw`\(w_i\) — относительная частота.`,
      conditions: "Для наглядности.",
      example: String.raw`\(0{,}5\to50\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_i w_i=1`,
      caption: "Сумма относительных частот",
      variables: String.raw`\(w_i\) — доли.`,
      conditions: "Полный набор данных.",
      example: String.raw`\(0{,}15+0{,}35+0{,}5=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_i p_i=100\%`,
      caption: "Сумма процентов",
      variables: String.raw`\(p_i\) — проценты.`,
      conditions: "Полный набор данных.",
      example: String.raw`\(15\%+35\%+50\%=100\%\).`,
    },
    { t: "h", text: "Круговая диаграмма" },
    {
      t: "formula",
      latex: String.raw`\alpha_i=360^\circ\cdot\frac{f_i}{N}`,
      caption: "Угол сектора",
      variables: String.raw`\(f_i\) — частота, \(N\) — общее число.`,
      conditions: "Круговая диаграмма.",
      example: String.raw`\(f_i=10\), \(N=20\): \(\alpha=180^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha_i=3{,}6^\circ\cdot p_i`,
      caption: "Угол через процент",
      variables: String.raw`\(p_i\) — процент.`,
      conditions: "Полный круг 360°.",
      example: String.raw`\(30\%\to108^\circ\).`,
    },
    { t: "h", text: "Столбчатые диаграммы и гистограммы" },
    {
      t: "definition",
      term: "Столбчатая диаграмма",
      text: "Диаграмма, в которой высота столбца показывает частоту или долю категории.",
    },
    {
      t: "definition",
      term: "Гистограмма",
      text: "Столбчатая диаграмма для интервальных данных; площадь столбца пропорциональна частоте.",
    },
    {
      t: "formula",
      latex: String.raw`S_i=f_i`,
      caption: "Площадь столбца гистограммы",
      variables: String.raw`\(f_i\) — частота интервала.`,
      conditions: "Площадь пропорциональна частоте.",
      example: String.raw`Ширина 4, высота 5: площадь 20.`,
    },
    {
      t: "formula",
      latex: String.raw`h_i=\frac{f_i}{\Delta x_i}`,
      caption: "Плотность частоты",
      variables: String.raw`\(\Delta x_i\) — ширина интервала.`,
      conditions: "Для гистограммы.",
      example: String.raw`\(f_i=20\), \(\Delta x=4\): \(h_i=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`F_i=f_1+f_2+\ldots+f_i`,
      caption: "Накопленная частота",
      variables: String.raw`\(f_j\) — частоты.`,
      conditions: "Интервалы упорядочены.",
      example: String.raw`Частоты 3, 5, 8: накопленная после второй равна 8.`,
    },
    {
      t: "theorem",
      title: "Сумма углов круговой диаграммы",
      statement: String.raw`\(\sum_i\alpha_i=360^\circ\).`,
      conditions: "Полный набор данных.",
      proof: [
        { t: "p", text: "Сумма частот равна N." },
        { t: "p", text: "Сумма углов равна 360° · (Σ f_i)/N = 360°." },
      ],
    },
    {
      t: "theorem",
      title: "Площадь гистограммы",
      statement: "Сумма площадей столбцов гистограммы равна общему числу наблюдений.",
      conditions: "Ширина столбцов — интервалы, площадь — частота.",
      proof: [
        { t: "p", text: "Площадь каждого столбца равна его частоте." },
        { t: "p", text: "Сумма частот равна N." },
      ],
    },
    {
      t: "theorem",
      title: "Сумма относительных частот",
      statement: String.raw`\(\sum_i w_i=1\).`,
      conditions: "Полный набор данных.",
      proof: [
        { t: "p", text: "Сумма f_i равна N." },
        { t: "p", text: "Σ(f_i/N)=N/N=1." },
      ],
    },
    {
      t: "svg",
      title: "Столбчатая диаграмма частот",
      caption: "Высота столбца равна частоте категории.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Столбчатая диаграмма">
  <g fill="currentColor">
    <rect x="90" y="220" width="70" height="50"/>
    <rect x="200" y="140" width="70" height="130"/>
    <rect x="310" y="80" width="70" height="190"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="125" y="300">A</text>
    <text x="235" y="300">B</text>
    <text x="345" y="300">C</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Диаграммы и таблицы позволяют быстро сравнивать данные и видеть структуру совокупности. При чтении диаграмм важно смотреть на подписи осей, единицы измерения и масштаб.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Таблица показывает частоты, столбчатая диаграмма — их высотой, круговая — долями круга, гистограмма — интервалами.",
    blocks: [
      {
        t: "p",
        text: "Чтобы найти угол сектора, делят частоту на общее число и умножают на 360°.",
      },
      {
        t: "p",
        text: "В гистограмме площадь столбца равна частоте, поэтому высота — это частота, делённая на ширину интервала.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "В таблице 20 наблюдений, частота категории C равна 10. Найдите относительную частоту C.",
      steps: [
        {
          text: String.raw`\(w=\frac{10}{20}\).`,
          why: "Определение относительной частоты.",
        },
        {
          text: String.raw`\(w=0{,}5\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}5\)`,
    },
    {
      title: "Средний пример",
      statement: "В круговой диаграмме 20 наблюдений, частота категории 5. Найдите угол её сектора.",
      steps: [
        {
          text: String.raw`\(\alpha=360^\circ\cdot\frac5{20}\).`,
          why: "Формула угла сектора.",
        },
        {
          text: String.raw`\(\alpha=90^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(90^\circ\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "В гистограмме ширина столбца 5, высота 4. Найдите частоту этого интервала.",
      steps: [
        {
          text: String.raw`\(S=5\cdot4\).`,
          why: "Площадь столбца.",
        },
        {
          text: String.raw`\(S=20\).`,
          why: "Частота равна площади.",
        },
      ],
      answer: "20",
    },
  ],

  problems: [
    {
      id: "diag-1",
      statement: "В таблице 20 наблюдений, частота категории C равна 10. Найдите относительную частоту C.",
      hints: [
        String.raw`\(f/N\).`,
        String.raw`\(10/20=0{,}5\).`,
      ],
      answer: String.raw`\(0{,}5\)`,
      check: ["0.5", "0,5", "1/2"],
      solution: [
        { t: "formula", latex: String.raw`w=0{,}5.` },
      ],
    },
    {
      id: "diag-2",
      statement: "В круговой диаграмме 20 наблюдений, частота категории 5. Найдите угол сектора.",
      hints: [
        String.raw`\(360^\circ\cdot5/20\).`,
        String.raw`\(90^\circ\).`,
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha=90^\circ.` },
      ],
    },
    {
      id: "diag-3",
      statement: "В таблице частоты равны 4, 6 и 10. Найдите общее число наблюдений.",
      hints: [
        "Сложите частоты.",
        "Ответ 20.",
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`N=20.` },
      ],
    },
    {
      id: "diag-4",
      statement: "Частота равна 6, общее число наблюдений 20. Найдите частоту в процентах.",
      hints: [
        String.raw`\(6/20=0{,}3\).`,
        String.raw`\(30\%\).`,
      ],
      answer: String.raw`\(30\%\)`,
      check: ["30", "30%", "30 %"],
      solution: [
        { t: "formula", latex: String.raw`p=30\%.` },
      ],
    },
    {
      id: "diag-5",
      statement: "Частота равна 6, общее число наблюдений 20. Найдите угол сектора круговой диаграммы.",
      hints: [
        String.raw`\(360^\circ\cdot6/20\).`,
        String.raw`\(108^\circ\).`,
      ],
      answer: String.raw`\(108^\circ\)`,
      check: ["108", "108°"],
      solution: [
        { t: "formula", latex: String.raw`\alpha=108^\circ.` },
      ],
    },
    {
      id: "diag-6",
      statement: "В гистограмме ширина столбца 5, высота 4. Найдите частоту интервала.",
      hints: [
        String.raw`Площадь \(=5\cdot4\).`,
        "Ответ 20.",
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`f=20.` },
      ],
    },
    {
      id: "diag-7",
      statement: "Частоты первых двух интервалов равны 3 и 5. Найдите накопленную частоту после второго интервала.",
      hints: [
        "Сложите 3 и 5.",
        "Ответ 8.",
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`F_2=8.` },
      ],
    },
    {
      id: "diag-8",
      statement: String.raw`Относительная частота равна \(0{,}25\), всего 80 наблюдений. Найдите частоту.`,
      hints: [
        String.raw`\(f=wN\).`,
        String.raw`\(0{,}25\cdot80=20\).`,
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`f=20.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают частоту и относительную частоту.",
    "Считают угол сектора как процент, а не долю от 360°.",
    "Забывают, что сумма относительных частот равна 1.",
    "Неверно читают гистограмму: берут высоту вместо площади.",
    "Складывают не те столбцы при вычислении накопленной частоты.",
    "Путают категории со значениями в таблице.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Характеристика", "Формула"],
    rows: [
      ["Общее число", String.raw`\(N=\sum f_i\)`],
      ["Относительная частота", String.raw`\(w_i=f_i/N\)`],
      ["Процент", String.raw`\(p_i=100\%\cdot w_i\)`],
      ["Угол сектора", String.raw`\(\alpha_i=360^\circ\cdot f_i/N\)`],
      ["Сумма долей", String.raw`\(\sum w_i=1\)`],
      ["Сумма процентов", String.raw`\(\sum p_i=100\%\)`],
      ["Площадь столбца", String.raw`\(S_i=f_i\)`],
      ["Плотность", String.raw`\(h_i=f_i/\Delta x_i\)`],
      ["Накопленная частота", String.raw`\(F_i=f_1+\ldots+f_i\)`],
    ],
  },

  cards: [
    {
      id: "diag-card-1",
      front: "Как найти угол сектора круговой диаграммы?",
      back: "360° · f/N.",
    },
    {
      id: "diag-card-2",
      front: "Чему равна сумма относительных частот?",
      back: "1.",
    },
    {
      id: "diag-card-3",
      front: "Что равно площади столбца гистограммы?",
      back: "Частота интервала.",
    },
  ],

  related: ["math-prob-stats", "math-prob-classical", "math-prob-normal"],
};
