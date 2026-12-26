/* ============================================================
   Тема «Комбинации тел».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-combinations",

  theory: [
    { t: "h", text: "Вписанные и описанные тела" },
    {
      t: "definition",
      term: "Вписанное тело",
      text: "Тело, которое касается всех ограничивающих поверхностей другого тела или его граней.",
    },
    {
      t: "definition",
      term: "Описанное тело",
      text: "Тело, содержащее другое тело и касающееся его.",
    },
    { t: "p", text: "В задачах на комбинации тел ключевыми являются радиусы, высоты и условия касания." },
    { t: "h", text: "Шар и куб" },
    {
      t: "formula",
      latex: String.raw`R_{\mathrm{in}}=\frac a2`,
      caption: "Шар, вписанный в куб",
      variables: String.raw`\(a\) — ребро куба.`,
      conditions: "Шар касается всех граней куба.",
      example: String.raw`\(a=6\): \(R=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`R_{\mathrm{out}}=\frac{a\sqrt3}{2}`,
      caption: "Шар, описанный около куба",
      variables: String.raw`\(a\) — ребро куба.`,
      conditions: "Все вершины куба лежат на сфере.",
      example: String.raw`\(a=6\): \(R=3\sqrt3\).`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{2R}{\sqrt3}`,
      caption: "Ребро куба через радиус описанной сферы",
      variables: String.raw`\(R\) — радиус.`,
      conditions: "Куб вписан в сферу.",
      example: String.raw`\(R=3\): \(a=2\sqrt3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{V_{\mathrm{sphere}}}{V_{\mathrm{cube}}}=\frac{\pi}{6}`,
      caption: "Отношение объёмов: шар в кубе",
      variables: String.raw`\(V_{\mathrm{sphere}}\) — объём вписанного шара.`,
      conditions: "Шар вписан в куб.",
      example: String.raw`Шар радиуса \(a/2\) и куб с ребром a.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{V_{\mathrm{sphere}}}{V_{\mathrm{cube}}}=\frac{\pi\sqrt3}{2}`,
      caption: "Отношение объёмов: шар около куба",
      variables: String.raw`\(V_{\mathrm{sphere}}\) — объём описанного шара.`,
      conditions: "Куб вписан в шар.",
      example: String.raw`Шар радиуса \(a\sqrt3/2\).`,
    },
    { t: "h", text: "Шар и цилиндр" },
    {
      t: "formula",
      latex: String.raw`R^2=r^2+\left(\frac h2\right)^2`,
      caption: "Цилиндр, вписанный в шар",
      variables: String.raw`\(R\) — радиус шара, \(r\) — радиус цилиндра, \(h\) — высота.`,
      conditions: "Цилиндр вписан в шар.",
      example: String.raw`\(R=5\), \(r=3\): \(h=8\).`,
    },
    {
      t: "formula",
      latex: String.raw`h=2\sqrt{R^2-r^2}`,
      caption: "Высота вписанного цилиндра",
      variables: String.raw`\(R\) — радиус шара, \(r\) — радиус цилиндра.`,
      conditions: "Цилиндр вписан в шар.",
      example: String.raw`\(R=5\), \(r=4\): \(h=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`r=R,\quad h=2R`,
      caption: "Шар, вписанный в цилиндр",
      variables: String.raw`\(R\) — радиус шара.`,
      conditions: "Шар касается оснований и боковой поверхности цилиндра.",
      example: String.raw`\(R=3\): цилиндр радиуса 3 и высоты 6.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{V_{\mathrm{sphere}}}{V_{\mathrm{cyl}}}=\frac23`,
      caption: "Объём шара в цилиндре",
      variables: String.raw`\(V_{\mathrm{sphere}}\) — объём шара.`,
      conditions: "Шар вписан в цилиндр.",
      example: String.raw`Шар радиуса R и цилиндр радиуса R, высоты 2R.`,
    },
    { t: "h", text: "Конус и цилиндр" },
    {
      t: "formula",
      latex: String.raw`V_{\mathrm{cone}}=\frac13V_{\mathrm{cyl}}`,
      caption: "Конус и цилиндр с общим основанием и высотой",
      variables: String.raw`\(V\) — объёмы.`,
      conditions: "Одинаковые радиус и высота.",
      example: String.raw`Цилиндр 12π, конус 4π.`,
    },
    {
      t: "theorem",
      title: "Шар, вписанный в куб",
      statement: String.raw`Радиус шара, вписанного в куб с ребром a, равен \(a/2\).`,
      conditions: "Шар касается всех граней.",
      proof: [
        { t: "p", text: "Диаметр вписанного шара равен расстоянию между противоположными гранями, то есть ребру куба." },
        { t: "p", text: "Значит, R = a/2." },
      ],
    },
    {
      t: "theorem",
      title: "Шар, описанный около куба",
      statement: String.raw`Радиус сферы, описанной около куба с ребром a, равен \(a\sqrt3/2\).`,
      conditions: "Все вершины куба лежат на сфере.",
      proof: [
        { t: "p", text: "Диаметр сферы равен диагонали куба a√3." },
        { t: "p", text: "Поэтому R = a√3/2." },
      ],
    },
    {
      t: "theorem",
      title: "Шар и цилиндр",
      statement: String.raw`Если цилиндр вписан в шар радиуса R, то \(R^2=r^2+(h/2)^2\).`,
      conditions: "Цилиндр и шар имеют общую ось.",
      proof: [
        { t: "p", text: "Расстояние от центра шара до основания цилиндра равно h/2." },
        { t: "p", text: "По теореме Пифагора получаем соотношение." },
      ],
    },
    {
      t: "theorem",
      title: "Объём шара в цилиндре",
      statement: String.raw`Если шар вписан в цилиндр, то \(V_{\mathrm{sphere}}/V_{\mathrm{cyl}}=2/3\).`,
      conditions: "Шар касается оснований и боковой поверхности.",
      proof: [
        { t: "p", text: "Радиус цилиндра равен R, высота 2R." },
        { t: "p", text: "Отношение объёмов: (4/3πR³)/(2πR³)=2/3." },
      ],
    },
    {
      t: "svg",
      title: "Шар, вписанный в куб",
      caption: "В сечении шар вписан в квадрат: R = a/2.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Шар, вписанный в куб">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="160" y="50" width="240" height="240"/>
    <circle cx="280" cy="170" r="120"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="300" y="300">a</text>
    <text x="290" y="170">R = a/2</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "В задачах на комбинации тел важно правильно определить, какое тело вписано, а какое описано, и использовать условия касания. Часто помогают сечения, проходящие через оси симметрии.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Вписанное тело касается изнутри, описанное — снаружи; ключ к задачам — условия касания и осевые сечения.",
    blocks: [
      {
        t: "p",
        text: "В куб с ребром a вписан шар радиуса a/2; около куба можно описать шар радиуса a√3/2.",
      },
      {
        t: "p",
        text: "Шар, вписанный в цилиндр, занимает 2/3 его объёма.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите радиус шара, вписанного в куб с ребром 6.`,
      steps: [
        {
          text: String.raw`\(R=a/2\).`,
          why: "Формула радиуса вписанного шара.",
        },
        {
          text: String.raw`\(R=3\).`,
          why: "Вычисление.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите радиус сферы, описанной около куба с ребром 6.`,
      steps: [
        {
          text: String.raw`\(R=a\sqrt3/2\).`,
          why: "Формула радиуса описанной сферы.",
        },
        {
          text: String.raw`\(R=3\sqrt3\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(3\sqrt3\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Шар радиуса 3 вписан в цилиндр. Найдите высоту цилиндра.`,
      steps: [
        {
          text: "Для вписанного шара высота цилиндра равна диаметру шара.",
          why: "Шар касается обоих оснований.",
        },
        {
          text: String.raw`\(h=2R=6\).`,
          why: "Вычисление.",
        },
      ],
      answer: "6",
    },
  ],

  problems: [
    {
      id: "stcomb-1",
      statement: "Найдите радиус шара, вписанного в куб с ребром 4.",
      hints: [
        String.raw`\(R=a/2\).`,
        "Ответ 2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`R=2.` },
      ],
    },
    {
      id: "stcomb-2",
      statement: "Найдите радиус сферы, описанной около куба с ребром 4.",
      hints: [
        String.raw`\(R=a\sqrt3/2\).`,
        String.raw`\(2\sqrt3\).`,
      ],
      answer: String.raw`\(2\sqrt3\)`,
      check: ["2sqrt(3)", "2√3", "2*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`R=2\sqrt3.` },
      ],
    },
    {
      id: "stcomb-3",
      statement: "Найдите радиус шара, вписанного в куб с ребром 6.",
      hints: [
        String.raw`\(R=6/2\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`R=3.` },
      ],
    },
    {
      id: "stcomb-4",
      statement: "Найдите радиус сферы, описанной около куба с ребром 6.",
      hints: [
        String.raw`\(R=6\sqrt3/2\).`,
        String.raw`\(3\sqrt3\).`,
      ],
      answer: String.raw`\(3\sqrt3\)`,
      check: ["3sqrt(3)", "3√3", "3*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`R=3\sqrt3.` },
      ],
    },
    {
      id: "stcomb-5",
      statement: String.raw`Куб вписан в сферу радиуса 3. Найдите ребро куба.`,
      hints: [
        String.raw`\(a=2R/\sqrt3\).`,
        String.raw`\(a=2\sqrt3\).`,
      ],
      answer: String.raw`\(2\sqrt3\)`,
      check: ["2sqrt(3)", "2√3", "2*sqrt(3)"],
      solution: [
        { t: "formula", latex: String.raw`a=2\sqrt3.` },
      ],
    },
    {
      id: "stcomb-6",
      statement: String.raw`Шар вписан в цилиндр радиуса 3 и высоты 6. Найдите отношение объёма шара к объёму цилиндра.`,
      hints: [
        "Шар вписан в цилиндр — отношение 2/3.",
        String.raw`\(\frac{2}{3}\).`,
      ],
      answer: String.raw`\(\frac23\)`,
      check: ["2/3", "0.667", "0,667"],
      solution: [
        { t: "formula", latex: String.raw`\frac{V_{\mathrm{sphere}}}{V_{\mathrm{cyl}}}=\frac23.` },
      ],
    },
    {
      id: "stcomb-7",
      statement: String.raw`Конус и цилиндр имеют одинаковые радиус основания и высоту. Найдите отношение объёма конуса к объёму цилиндра.`,
      hints: [
        String.raw`\(V_{\mathrm{cone}}=\frac13V_{\mathrm{cyl}}\).`,
        String.raw`\(\frac13\).`,
      ],
      answer: String.raw`\(\frac13\)`,
      check: ["1/3", "0.333", "0,333"],
      solution: [
        { t: "formula", latex: String.raw`\frac13.` },
      ],
    },
    {
      id: "stcomb-8",
      statement: "Найдите радиус сферы, описанной около куба с ребром 2.",
      hints: [
        String.raw`\(R=2\sqrt3/2\).`,
        String.raw`\(\sqrt3\).`,
      ],
      answer: String.raw`\(\sqrt3\)`,
      check: ["sqrt(3)", "√3", "sqrt3"],
      solution: [
        { t: "formula", latex: String.raw`R=\sqrt3.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают радиус вписанного и описанного шара около куба.",
    "Считают, что диаметр вписанного в куб шара равен диагонали куба.",
    "Не учитывают, что шар в цилиндре касается и оснований, и боковой поверхности.",
    "Путают отношения объёмов с отношениями радиусов.",
    "Ошибаются в условиях касания при комбинации конуса и цилиндра.",
    "Не рассматривают осевое сечение при решении задачи на комбинацию тел.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Комбинация", "Формула"],
    rows: [
      ["Шар в кубе", String.raw`\(R=a/2\)`],
      ["Шар около куба", String.raw`\(R=a\sqrt3/2\)`],
      ["Куб в сфере", String.raw`\(a=2R/\sqrt3\)`],
      ["Объёмы шар/куб", String.raw`\(\pi/6\)`],
      ["Шар около куба", String.raw`\(\pi\sqrt3/2\)`],
      ["Цилиндр в шаре", String.raw`\(R^2=r^2+(h/2)^2\)`],
      ["Шар в цилиндре", String.raw`\(r=R,\ h=2R\)`],
      ["Шар/цилиндр", String.raw`\(2/3\)`],
      ["Конус/цилиндр", String.raw`\(1/3\)`],
    ],
  },

  cards: [
    {
      id: "stcomb-card-1",
      front: "Радиус шара, вписанного в куб с ребром a?",
      back: "a/2.",
    },
    {
      id: "stcomb-card-2",
      front: "Радиус сферы, описанной около куба с ребром a?",
      back: "a√3/2.",
    },
    {
      id: "stcomb-card-3",
      front: "Какую часть объёма цилиндра занимает вписанный в него шар?",
      back: "2/3.",
    },
  ],

  related: ["math-stereo-prisms", "math-stereo-round", "math-stereo-sections"],
};
