/* ============================================================
   Тема «Треугольники: признаки равенства и подобия».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-triangles",

  theory: [
    { t: "h", text: "Треугольники" },
    { t: "definition", term: "Треугольник", text: "Фигура из трёх точек, не лежащих на одной прямой, и трёх соединяющих их отрезков." },
    { t: "p", text: "По углам треугольники бывают остроугольными, прямоугольными и тупоугольными; по сторонам — разносторонними, равнобедренными и равносторонними." },
    {
      t: "formula",
      latex: String.raw`\alpha+\beta+\gamma=180^\circ`,
      caption: "Сумма углов треугольника",
      variables: String.raw`\(\alpha,\beta,\gamma\) — углы треугольника.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(40^\circ+60^\circ+80^\circ=180^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha_{\mathrm{ext}}=\beta+\gamma`,
      caption: "Внешний угол",
      variables: String.raw`\(\alpha_{\mathrm{ext}}\) — внешний угол при вершине A.`,
      conditions: "Внешний угол равен сумме двух внутренних, не смежных с ним.",
      example: String.raw`Внешний угол \(120^\circ\), внутренние \(70^\circ\) и \(50^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`a<b+c`,
      caption: "Неравенство треугольника",
      variables: String.raw`\(a,b,c\) — стороны.`,
      conditions: "Каждая сторона меньше суммы двух других.",
      example: String.raw`Стороны 3, 4, 5: \(5<3+4\).`,
    },
    { t: "h", text: "Признаки равенства треугольников" },
    { t: "p", text: "Треугольники равны: по двум сторонам и углу между ними; по стороне и двум прилежащим углам; по трём сторонам." },
    {
      t: "theorem",
      title: "Признаки равенства треугольников",
      statement: "Треугольники равны, если равны две стороны и угол между ними; сторона и два прилежащих угла; три стороны.",
      conditions: "Соответствующие элементы одного треугольника равны элементам другого.",
      proof: [
        { t: "p", text: "При равенстве двух сторон и угла между ними треугольник однозначно восстанавливается; третий признак сводится к наложению." },
        { t: "p", text: "Равенство стороны и двух прилежащих углов определяет третью вершину как пересечение двух лучей." },
      ],
    },
    { t: "h", text: "Подобие треугольников" },
    {
      t: "definition",
      term: "Подобные треугольники",
      text: "Треугольники, у которых углы соответственно равны, а сходственные стороны пропорциональны.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{a'}{a}=\frac{b'}{b}=\frac{c'}{c}=k`,
      caption: "Коэффициент подобия",
      variables: String.raw`\(k\) — коэффициент подобия.`,
      conditions: "Сходственные стороны пропорциональны.",
      example: String.raw`Стороны 3, 4, 5 и 6, 8, 10: \(k=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P'}{P}=k`,
      caption: "Отношение периметров",
      variables: String.raw`\(P,P'\) — периметры.`,
      conditions: "Подобные треугольники.",
      example: String.raw`При k = 2 периметр увеличивается в 2 раза.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{S'}{S}=k^2`,
      caption: "Отношение площадей",
      variables: String.raw`\(S,S'\) — площади.`,
      conditions: "Подобные треугольники.",
      example: String.raw`При k = 2 площадь увеличивается в 4 раза.`,
    },
    {
      t: "theorem",
      title: "Признаки подобия треугольников",
      statement: "Треугольники подобны: по двум равным углам; по двум пропорциональным сторонам и равному углу между ними; по трём пропорциональным сторонам.",
      conditions: "Соответствующие углы/стороны.",
      proof: [
        { t: "p", text: "По двум углам третий угол также равен, а стороны оказываются пропорциональными." },
        { t: "p", text: "Формулировки с пропорциональными сторонами следуют из построения подобного треугольника и равенства исходного." },
      ],
    },
    { t: "h", text: "Теорема Фалеса и средняя линия" },
    {
      t: "formula",
      latex: String.raw`\frac{AM}{MB}=\frac{AN}{NC}`,
      caption: "Теорема Фалеса",
      variables: String.raw`\(M,N\) — точки на сторонах AB и AC.`,
      conditions: String.raw`\(MN\parallel BC\).`,
      example: String.raw`\(AM=3\), \(MB=6\), \(AN=2\Rightarrow NC=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`MN=\frac12BC`,
      caption: "Средняя линия треугольника",
      variables: String.raw`\(M,N\) — середины сторон.`,
      conditions: "MN — средняя линия.",
      example: String.raw`\(BC=10\Rightarrow MN=5\).`,
    },
    { t: "formula", latex: String.raw`MN\parallel BC`, caption: "Параллельность средней линии", variables: String.raw`\(M,N\) — середины сторон.`, conditions: "Средняя линия параллельна третьей стороне.", example: String.raw`MN ∥ BC.` },
    {
      t: "formula",
      latex: String.raw`a^2+b^2=c^2`,
      caption: "Теорема Пифагора",
      variables: String.raw`\(a,b\) — катеты, \(c\) — гипотенуза.`,
      conditions: "Прямоугольный треугольник.",
      example: String.raw`\(3^2+4^2=5^2\).`,
    },
    {
      t: "theorem",
      title: "Теорема Фалеса",
      statement: "Если на двух сторонах угла отложены пропорциональные отрезки, то соединяющая их прямая параллельна третьей стороне треугольника.",
      conditions: "M на AB, N на AC.",
      proof: [
        { t: "p", text: "Из пропорции и общего угла следует подобие треугольников AMN и ABC." },
        { t: "p", text: "Равенство соответствующих углов даёт параллельность MN и BC." },
      ],
    },
    {
      t: "theorem",
      title: "Средняя линия треугольника",
      statement: "Средняя линия треугольника параллельна одной из его сторон и равна её половине.",
      conditions: "Отрезок соединяет середины двух сторон.",
      proof: [
        { t: "p", text: "Треугольник, образованный средней линией, подобен исходному с коэффициентом 1/2." },
        { t: "p", text: "Значит, средняя линия параллельна третьей стороне и равна её половине." },
      ],
    },
    {
      t: "svg",
      title: "Средняя линия треугольника",
      caption: "MN — средняя линия: MN ∥ BC и MN = BC/2.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Треугольник со средней линией">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="280,30 70,260 490,260"/>
    <line x1="175" y1="145" x2="385" y2="145"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="270" y="22">A</text>
    <text x="55" y="278">B</text>
    <text x="495" y="278">C</text>
    <text x="155" y="158">M</text>
    <text x="392" y="158">N</text>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="225" y="200">MN ∥ BC</text>
    <text x="205" y="225">MN = BC/2</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Признаки равенства и подобия, теорема Фалеса и средняя линия используются при решении геометрических задач, доказательствах и вычислении площадей.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Равенство — треугольники одинаковые, подобие — одинаковой формы, но разного размера.",
    blocks: [
      {
        t: "p",
        text: "Подобные треугольники имеют равные углы, а их стороны пропорциональны. Коэффициент подобия k показывает, во сколько раз увеличены стороны.",
      },
      {
        t: "p",
        text: "Средняя линия соединяет середины двух сторон и равна половине третьей стороны.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В треугольнике два угла равны \(50^\circ\) и \(60^\circ\). Найдите третий.`,
      steps: [
        {
          text: String.raw`\(\alpha+\beta+\gamma=180^\circ\).`,
          why: "Сумма углов треугольника.",
        },
        {
          text: String.raw`\(\gamma=180^\circ-110^\circ=70^\circ\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(70^\circ\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Треугольники подобны с коэффициентом \(k=2\). Найдите отношение их периметров и площадей.`,
      steps: [
        {
          text: String.raw`\(\frac{P'}{P}=k=2\).`,
          why: "Отношение периметров.",
        },
        {
          text: String.raw`\(\frac{S'}{S}=k^2=4\).`,
          why: "Отношение площадей.",
        },
      ],
      answer: String.raw`периметры 2, площади 4`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Средняя линия треугольника равна 6. Найдите параллельную ей сторону.`,
      steps: [
        {
          text: String.raw`\(MN=\frac12BC\).`,
          why: "Свойство средней линии.",
        },
        {
          text: String.raw`\(BC=2\cdot6=12\).`,
          why: "Вычисление.",
        },
      ],
      answer: "12",
    },
  ],

  problems: [
    {
      id: "pltr-1",
      statement: String.raw`В треугольнике два угла равны \(45^\circ\) и \(65^\circ\). Найдите третий.`,
      hints: [
        "Сумма углов 180°.",
        String.raw`\(180-45-65=70\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "formula", latex: String.raw`180^\circ-45^\circ-65^\circ=70^\circ.` },
      ],
    },
    {
      id: "pltr-2",
      statement: String.raw`В равнобедренном треугольнике угол при вершине равен \(40^\circ\). Найдите угол при основании.`,
      hints: [
        "Углы при основании равны.",
        String.raw`\((180-40)/2=70\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "formula", latex: String.raw`\frac{180^\circ-40^\circ}{2}=70^\circ.` },
      ],
    },
    {
      id: "pltr-3",
      statement: String.raw`Треугольники подобны с коэффициентом \(k=3\). Найдите отношение их периметров.`,
      hints: [
        String.raw`\(\frac{P'}{P}=k\).`,
        "Ответ 3.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\frac{P'}{P}=3.` },
      ],
    },
    {
      id: "pltr-4",
      statement: String.raw`Треугольники подобны с коэффициентом \(k=2\). Найдите отношение их площадей.`,
      hints: [
        String.raw`\(\frac{S'}{S}=k^2\).`,
        String.raw`\(2^2=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\frac{S'}{S}=4.` },
      ],
    },
    {
      id: "pltr-5",
      statement: "Средняя линия треугольника равна 5. Найдите параллельную ей сторону.",
      hints: [
        String.raw`\(MN=\frac12BC\).`,
        String.raw`\(BC=10\).`,
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`BC=2\cdot5=10.` },
      ],
    },
    {
      id: "pltr-6",
      statement: String.raw`В треугольнике \(MN\parallel BC\), \(AM=2\), \(MB=4\), \(AN=3\). Найдите \(NC\).`,
      hints: [
        String.raw`\(\frac{AM}{MB}=\frac{AN}{NC}\).`,
        String.raw`\(\frac24=\frac3{NC}\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`\frac24=\frac3{NC}\Rightarrow NC=6.` },
      ],
    },
    {
      id: "pltr-7",
      statement: String.raw`В прямоугольном треугольнике катеты равны 3 и 4. Найдите гипотенузу.`,
      hints: [
        "Теорема Пифагора.",
        String.raw`\(\sqrt{9+16}\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`c=\sqrt{3^2+4^2}=5.` },
      ],
    },
    {
      id: "pltr-8",
      statement: String.raw`Площади подобных треугольников относятся как \(16:25\). Найдите коэффициент подобия.`,
      hints: [
        String.raw`\(\frac{S_1}{S_2}=k^2\).`,
        String.raw`\(k=\sqrt{\frac{16}{25}}\).`,
      ],
      answer: String.raw`\(\frac45\)`,
      check: ["4/5", "0.8", "0,8", "16/25"],
      solution: [
        { t: "formula", latex: String.raw`k=\sqrt{\frac{16}{25}}=\frac45.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают признаки равенства и подобия.",
    "Считают, что равные углы гарантируют равенство треугольников, а не только подобие.",
    String.raw`Забывают, что отношение площадей равно \(k^2\), а не \(k\).`,
    "Применяют теорему Фалеса без проверки параллельности.",
    "Считают среднюю линию равной третьей стороне, а не её половине.",
    "Неверно определяют соответственные стороны при подобии.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Понятие", "Формула/правило"],
    rows: [
      ["Сумма углов", String.raw`\(180^\circ\)`],
      ["Внешний угол", "Сумма двух внутренних, не смежных с ним"],
      ["Неравенство", String.raw`\(a<b+c\)`],
      ["Подобие", String.raw`\(\frac{a'}{a}=\frac{b'}{b}=\frac{c'}{c}=k\)`],
      ["Периметры", String.raw`\(\frac{P'}{P}=k\)`],
      ["Площади", String.raw`\(\frac{S'}{S}=k^2\)`],
      ["Фалес", String.raw`\(\frac{AM}{MB}=\frac{AN}{NC}\)`],
      ["Средняя линия", String.raw`\(MN=\frac12BC\), \(MN\parallel BC\)`],
    ],
  },

  cards: [
    {
      id: "pltr-card-1",
      front: "Чему равна сумма углов треугольника?",
      back: "180°.",
    },
    {
      id: "pltr-card-2",
      front: "Что такое коэффициент подобия?",
      back: "Отношение соответственных сторон подобных треугольников.",
    },
    {
      id: "pltr-card-3",
      front: "Чему равна средняя линия треугольника?",
      back: "Половине параллельной ей стороны.",
    },
  ],

  related: ["math-plan-angles-parallel", "math-plan-triangle-theorems", "math-plan-triangle-area"],
};
