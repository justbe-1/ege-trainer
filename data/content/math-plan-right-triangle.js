/* ============================================================
   Тема «Прямоугольный треугольник».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-right-triangle",

  theory: [
    { t: "h", text: "Теорема Пифагора" },
    {
      t: "definition",
      term: "Прямоугольный треугольник",
      text: "Треугольник, один угол которого равен 90°; стороны, образующие прямой угол, называются катетами, а противолежащая сторона — гипотенузой.",
    },
    {
      t: "formula",
      latex: String.raw`a^2+b^2=c^2`,
      caption: "Теорема Пифагора",
      variables: String.raw`\(a,b\) — катеты, \(c\) — гипотенуза.`,
      conditions: "Прямоугольный треугольник.",
      example: String.raw`\(3^2+4^2=5^2\).`,
    },
    { t: "h", text: "Метрические соотношения" },
    {
      t: "formula",
      latex: String.raw`h=\frac{ab}{c}`,
      caption: "Высота к гипотенузе",
      variables: String.raw`\(h\) — высота из прямого угла.`,
      conditions: "Прямоугольный треугольник.",
      example: String.raw`\(a=3\), \(b=4\), \(c=5\): \(h=\frac{12}{5}\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^2=c\,a_c`,
      caption: "Проекция катета a",
      variables: String.raw`\(a_c\) — проекция катета a на гипотенузу.`,
      conditions: "a — катет, c — гипотенуза.",
      example: String.raw`\(a=3\), \(c=5\): \(a_c=\frac95\).`,
    },
    {
      t: "formula",
      latex: String.raw`b^2=c\,b_c`,
      caption: "Проекция катета b",
      variables: String.raw`\(b_c\) — проекция катета b на гипотенузу.`,
      conditions: "b — катет, c — гипотенуза.",
      example: String.raw`\(b=4\), \(c=5\): \(b_c=\frac{16}{5}\).`,
    },
    {
      t: "formula",
      latex: String.raw`h^2=a_c\,b_c`,
      caption: "Высота и проекции",
      variables: String.raw`\(a_c,b_c\) — проекции катетов.`,
      conditions: "Прямоугольный треугольник.",
      example: String.raw`\(a_c=\frac95\), \(b_c=\frac{16}{5}\): \(h^2=\frac{144}{25}\).`,
    },
    { t: "h", text: "Тригонометрические функции острого угла" },
    {
      t: "formula",
      latex: String.raw`\sin A=\frac ac`,
      caption: "Синус",
      variables: String.raw`\(a\) — противолежащий катет, \(c\) — гипотенуза.`,
      conditions: "A — острый угол.",
      example: String.raw`\(a=3\), \(c=5\): \(\sin A=\frac35\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos A=\frac bc`,
      caption: "Косинус",
      variables: String.raw`\(b\) — прилежащий катет.`,
      conditions: "A — острый угол.",
      example: String.raw`\(b=4\), \(c=5\): \(\cos A=\frac45\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan A=\frac ab`,
      caption: "Тангенс",
      variables: String.raw`\(a\) — противолежащий, \(b\) — прилежащий катет.`,
      conditions: "A — острый угол.",
      example: String.raw`\(a=3\), \(b=4\): \(\tan A=\frac34\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cot A=\frac ba`,
      caption: "Котангенс",
      variables: String.raw`\(b\) — прилежащий, \(a\) — противолежащий катет.`,
      conditions: "A — острый угол.",
      example: String.raw`\(a=3\), \(b=4\): \(\cot A=\frac43\).`,
    },
    { t: "h", text: "Вписанная и описанная окружности" },
    {
      t: "formula",
      latex: String.raw`R=\frac c2`,
      caption: "Радиус описанной окружности",
      variables: String.raw`\(c\) — гипотенуза.`,
      conditions: "Центр — середина гипотенузы.",
      example: String.raw`\(c=10\): \(R=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`r=\frac{a+b-c}{2}`,
      caption: "Радиус вписанной окружности",
      variables: String.raw`\(a,b\) — катеты, \(c\) — гипотенуза.`,
      conditions: "Прямоугольный треугольник.",
      example: String.raw`\(3,4,5\): \(r=1\).`,
    },
    {
      t: "theorem",
      title: "Теорема Пифагора",
      statement: String.raw`В прямоугольном треугольнике \(a^2+b^2=c^2\).`,
      conditions: "c — гипотенуза, a и b — катеты.",
      proof: [
        { t: "p", text: "Опустим высоту из прямого угла на гипотенузу; получаются два треугольника, подобных исходному." },
        { t: "p", text: String.raw`Из пропорций сторон \(a^2=c\,a_c\), \(b^2=c\,b_c\) и \(a_c+b_c=c\) следует \(a^2+b^2=c^2\).` },
      ],
    },
    {
      t: "theorem",
      title: "Метрические соотношения",
      statement: String.raw`\(h=\frac{ab}{c}\), \(a^2=c\,a_c\), \(b^2=c\,b_c\), \(h^2=a_c\,b_c\).`,
      conditions: "h — высота к гипотенузе.",
      proof: [
        { t: "p", text: "Три треугольника, образованные высотой, подобны исходному." },
        { t: "p", text: "Из подобия получаются все четыре соотношения." },
      ],
    },
    {
      t: "theorem",
      title: "Радиусы окружностей прямоугольного треугольника",
      statement: String.raw`\(R=\frac c2\), \(r=\frac{a+b-c}{2}\).`,
      conditions: "a,b — катеты, c — гипотенуза.",
      proof: [
        { t: "p", text: "Центр описанной окружности прямоугольного треугольника — середина гипотенузы." },
        { t: "p", text: String.raw`Из равенства \(S=pr=\frac12ab\) и \(p=\frac{a+b+c}{2}\) получается \(r=\frac{a+b-c}{2}\).` },
      ],
    },
    {
      t: "svg",
      title: "Прямоугольный треугольник",
      caption: "Катеты a и b, гипотенуза c, высота h к гипотенузе.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Прямоугольный треугольник с высотой к гипотенузе">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="80,240 480,240 80,50"/>
    <line x1="80" y1="240" x2="154" y2="85"/>
  </g>
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <polyline points="80,220 100,220 100,240"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="68" y="262">C</text>
    <text x="65" y="42">A</text>
    <text x="488" y="262">B</text>
    <text x="145" y="78">H</text>
    <text x="270" y="260">a</text>
    <text x="55" y="150">b</text>
    <text x="280" y="140">c</text>
    <text x="118" y="180">h</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Прямоугольный треугольник — базовая фигура для тригонометрии и метрических задач. Теорема Пифагора, соотношения с высотой и формулы радиусов постоянно используются в планиметрии и стереометрии.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "В прямоугольном треугольнике квадрат гипотенузы равен сумме квадратов катетов; синус и косинус — отношения сторон.",
    blocks: [
      {
        t: "p",
        text: "Если катеты 3 и 4, гипотенуза 5: 3² + 4² = 5². Синус угла — противолежащий катет на гипотенузу.",
      },
      {
        t: "p",
        text: "Центр описанной окружности лежит на середине гипотенузы, поэтому R = c/2.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В прямоугольном треугольнике катеты равны 6 и 8. Найдите гипотенузу.`,
      steps: [
        {
          text: String.raw`\(c^2=6^2+8^2\).`,
          why: "Теорема Пифагора.",
        },
        {
          text: String.raw`\(c^2=100\Rightarrow c=10\).`,
          why: "Вычисление.",
        },
      ],
      answer: "10",
    },
    {
      title: "Средний пример",
      statement: String.raw`В прямоугольном треугольнике катеты равны 3 и 4. Найдите высоту к гипотенузе.`,
      steps: [
        {
          text: String.raw`\(c=5\).`,
          why: "Теорема Пифагора.",
        },
        {
          text: String.raw`\(h=\frac{ab}{c}=\frac{3\cdot4}{5}=\frac{12}{5}\).`,
          why: "Метрическое соотношение.",
        },
      ],
      answer: String.raw`\(\frac{12}{5}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "В прямоугольном треугольнике катеты равны 3 и 4. Найдите радиусы описанной и вписанной окружностей.",
      steps: [
        {
          text: String.raw`\(c=5\).`,
          why: "Теорема Пифагора.",
        },
        {
          text: String.raw`\(R=\frac c2=\frac52\).`,
          why: "Гипотенуза — диаметр описанной окружности.",
        },
        {
          text: String.raw`\(r=\frac{3+4-5}{2}=1\).`,
          why: "Формула радиуса вписанной окружности.",
        },
      ],
      answer: String.raw`\(R=\frac52\), \(r=1\)`,
    },
  ],

  problems: [
    {
      id: "plrt-1",
      statement: String.raw`В прямоугольном треугольнике катеты равны 5 и 12. Найдите гипотенузу.`,
      hints: [
        "Теорема Пифагора.",
        String.raw`\(\sqrt{25+144}=13\).`,
      ],
      answer: "13",
      check: ["13"],
      solution: [
        { t: "formula", latex: String.raw`c=\sqrt{25+144}=13.` },
      ],
    },
    {
      id: "plrt-2",
      statement: String.raw`Гипотенуза равна 13, один катет равен 5. Найдите другой катет.`,
      hints: [
        String.raw`\(b^2=13^2-5^2\).`,
        String.raw`\(\sqrt{169-25}=12\).`,
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`b=\sqrt{169-25}=12.` },
      ],
    },
    {
      id: "plrt-3",
      statement: String.raw`В прямоугольном треугольнике катеты равны 6 и 8. Найдите высоту к гипотенузе.`,
      hints: [
        String.raw`\(c=10\).`,
        String.raw`\(h=ab/c=48/10\).`,
      ],
      answer: String.raw`\(\frac{24}{5}\)`,
      check: ["24/5", "4.8", "4,8"],
      solution: [
        { t: "formula", latex: String.raw`h=\frac{24}{5}.` },
      ],
    },
    {
      id: "plrt-4",
      statement: String.raw`В прямоугольном треугольнике \(\sin A=0{,}6\). Найдите \(\cos A\).`,
      hints: [
        String.raw`\(\sin^2A+\cos^2A=1\).`,
        String.raw`\(\cos A=\sqrt{1-0{,}36}=0{,}8\).`,
      ],
      answer: String.raw`\(0{,}8\)`,
      check: ["0.8", "0,8", "4/5"],
      solution: [
        { t: "formula", latex: String.raw`\cos A=0{,}8.` },
      ],
    },
    {
      id: "plrt-5",
      statement: String.raw`В прямоугольном треугольнике катеты равны 3 и 4. Найдите радиус описанной окружности.`,
      hints: [
        String.raw`\(c=5\).`,
        String.raw`\(R=c/2\).`,
      ],
      answer: String.raw`\(\frac52\)`,
      check: ["5/2", "2.5", "2,5"],
      solution: [
        { t: "formula", latex: String.raw`R=\frac52.` },
      ],
    },
    {
      id: "plrt-6",
      statement: String.raw`В прямоугольном треугольнике катеты равны 3 и 4. Найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(c=5\).`,
        String.raw`\(r=(3+4-5)/2=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`r=1.` },
      ],
    },
    {
      id: "plrt-7",
      statement: String.raw`В прямоугольном треугольнике катеты равны 8 и 15. Найдите гипотенузу.`,
      hints: [
        String.raw`\(\sqrt{64+225}\).`,
        String.raw`\(\sqrt{289}=17\).`,
      ],
      answer: "17",
      check: ["17"],
      solution: [
        { t: "formula", latex: String.raw`c=17.` },
      ],
    },
    {
      id: "plrt-8",
      statement: String.raw`В прямоугольном треугольнике катеты равны 7 и 24. Найдите радиус вписанной окружности.`,
      hints: [
        String.raw`\(c=\sqrt{7^2+24^2}=25\).`,
        String.raw`\(r=(7+24-25)/2=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`r=3.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают катеты и гипотенузу в теореме Пифагора.",
    "Считают, что гипотенуза меньше катета.",
    "Путают синус и косинус: синус — противолежащий катет, косинус — прилежащий.",
    String.raw`Забывают, что \(R=c/2\) только для прямоугольного треугольника.`,
    "Неверно применяют формулу r = (a+b−c)/2, путая катеты и гипотенузу.",
    "Не проверяют, что угол острый, при работе с тригонометрическими функциями.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Пифагор", String.raw`\(a^2+b^2=c^2\)`],
      ["Высота", String.raw`\(h=ab/c\)`],
      ["Проекция", String.raw`\(a^2=ca_c\)`],
      ["Проекция", String.raw`\(b^2=cb_c\)`],
      ["Высота и проекции", String.raw`\(h^2=a_cb_c\)`],
      ["Синус", String.raw`\(\sin A=a/c\)`],
      ["Косинус", String.raw`\(\cos A=b/c\)`],
      ["Тангенс", String.raw`\(\tan A=a/b\)`],
      ["Описанная", String.raw`\(R=c/2\)`],
      ["Вписанная", String.raw`\(r=(a+b-c)/2\)`],
    ],
  },

  cards: [
    {
      id: "plrt-card-1",
      front: "Запишите теорему Пифагора.",
      back: "a² + b² = c², где c — гипотенуза.",
    },
    {
      id: "plrt-card-2",
      front: "Как найти высоту к гипотенузе?",
      back: "h = ab/c.",
    },
    {
      id: "plrt-card-3",
      front: "Чему равны радиусы окружностей прямоугольного треугольника?",
      back: "R = c/2, r = (a+b−c)/2.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-triangle-theorems", "math-plan-triangle-area"],
};
