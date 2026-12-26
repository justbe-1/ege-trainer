/* ============================================================
   Тема «Теоремы синусов и косинусов».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-triangle-theorems",

  theory: [
    { t: "h", text: "Теорема косинусов" },
    {
      t: "definition",
      term: "Теорема косинусов",
      text: String.raw`Квадрат стороны треугольника равен сумме квадратов двух других сторон минус удвоенное произведение этих сторон на косинус угла между ними.`,
    },
    {
      t: "formula",
      latex: String.raw`c^2=a^2+b^2-2ab\cos C`,
      caption: "Для стороны c",
      variables: String.raw`\(a,b,c\) — стороны, \(C\) — угол между a и b.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=3\), \(b=4\), \(C=60^\circ\): \(c^2=13\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^2=b^2+c^2-2bc\cos A`,
      caption: "Для стороны a",
      variables: String.raw`\(A\) — угол между b и c.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(b=5\), \(c=7\), \(A=60^\circ\): \(a^2=39\).`,
    },
    {
      t: "formula",
      latex: String.raw`b^2=a^2+c^2-2ac\cos B`,
      caption: "Для стороны b",
      variables: String.raw`\(B\) — угол между a и c.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=5\), \(c=7\), \(B=60^\circ\): \(b^2=39\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos C=\frac{a^2+b^2-c^2}{2ab}`,
      caption: "Косинус угла",
      variables: String.raw`\(C\) — угол между a и b.`,
      conditions: "Удобно для нахождения угла по трём сторонам.",
      example: String.raw`\(a=3\), \(b=5\), \(c=7\): \(\cos C=-\frac12\).`,
    },
    { t: "h", text: "Теорема синусов" },
    {
      t: "formula",
      latex: String.raw`\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}`,
      caption: "Теорема синусов",
      variables: String.raw`\(A,B,C\) — углы, \(a,b,c\) — противолежащие стороны.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=8\), \(\sin A=\frac12\): \(\frac{a}{\sin A}=16\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a}{\sin A}=2R`,
      caption: "Расширенная теорема синусов",
      variables: String.raw`\(R\) — радиус описанной окружности.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=8\), \(\sin A=\frac12\): \(R=8\).`,
    },
    { t: "h", text: "Решение треугольников" },
    {
      t: "p",
      text: "В зависимости от известных элементов различают: по двум сторонам и углу между ними; по трём сторонам; по стороне и двум прилежащим углам; по двум сторонам и углу, противолежащему одной из них.",
    },
    {
      t: "olist",
      items: [
        "Сделать рисунок и обозначить элементы.",
        "Выбрать теорему косинусов или синусов.",
        "Найти неизвестные стороны и углы.",
        "Проверить сумму углов и знаки косинусов.",
      ],
    },
    { t: "h", text: "Площадь через синус" },
    {
      t: "formula",
      latex: String.raw`S=\frac12ab\sin C`,
      caption: "Площадь по двум сторонам и углу",
      variables: String.raw`\(C\) — угол между a и b.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=6\), \(b=8\), \(C=30^\circ\): \(S=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12bc\sin A`,
      caption: "Другая пара сторон",
      variables: String.raw`\(A\) — угол между b и c.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(b=6\), \(c=8\), \(A=30^\circ\): \(S=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac12ac\sin B`,
      caption: "Третья пара сторон",
      variables: String.raw`\(B\) — угол между a и c.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=6\), \(c=8\), \(B=30^\circ\): \(S=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=\frac{abc}{4R}`,
      caption: "Площадь через радиус описанной окружности",
      variables: String.raw`\(R\) — радиус описанной окружности.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(a=3\), \(b=4\), \(c=5\), \(R=\frac52\): \(S=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=pr`,
      caption: "Площадь через радиус вписанной окружности",
      variables: String.raw`\(p\) — полупериметр, \(r\) — радиус вписанной окружности.`,
      conditions: "Любой треугольник.",
      example: String.raw`\(p=12\), \(r=2\): \(S=24\).`,
    },
    {
      t: "theorem",
      title: "Теорема косинусов",
      statement: String.raw`\(c^2=a^2+b^2-2ab\cos C\).`,
      conditions: "a, b — стороны, C — угол между ними.",
      proof: [
        { t: "p", text: String.raw`Поместим вершину C в начало координат, сторону a — вдоль оси Ox.` },
        { t: "p", text: String.raw`Координаты третьей вершины: \((b\cos C; b\sin C)\). Расстояние до точки (a; 0) даёт \(c^2=(a-b\cos C)^2+b^2\sin^2 C\).` },
        { t: "p", text: String.raw`После упрощения: \(c^2=a^2+b^2-2ab\cos C\).` },
      ],
    },
    {
      t: "theorem",
      title: "Теорема синусов",
      statement: String.raw`\(\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R\).`,
      conditions: "R — радиус описанной окружности.",
      proof: [
        { t: "p", text: String.raw`Если A — вписанный угол, опирающийся на дугу BC, то \(BC=2R\sin A\).` },
        { t: "p", text: "Для остальных сторон аналогично: a = 2R sin A и т. д." },
      ],
    },
    {
      t: "theorem",
      title: "Площадь через синус",
      statement: String.raw`\(S=\frac12ab\sin C\).`,
      conditions: "C — угол между сторонами a и b.",
      proof: [
        { t: "p", text: String.raw`Проведём высоту h из вершины A к стороне a = BC. Тогда \(h=b\sin C\).` },
        { t: "formula", latex: String.raw`S=\frac12 a h=\frac12ab\sin C.` },
      ],
    },
    {
      t: "svg",
      title: "Треугольник и обозначения",
      caption: "Стороны a, b, c лежат против углов A, B, C соответственно.",
      svg: String.raw`<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Треугольник с обозначениями сторон и углов">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="260,40 70,250 470,250"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="250" y="30">A</text>
    <text x="52" y="270">B</text>
    <text x="478" y="270">C</text>
    <text x="180" y="155">c</text>
    <text x="355" y="155">b</text>
    <text x="260" y="275">a</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Теоремы синусов и косинусов позволяют решать треугольники по трём элементам и находить площади. При решении важно следить за тем, какой угол лежит против какой стороны.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Теорема косинусов — обобщение Пифагора; теорема синусов связывает стороны с противоположными углами.",
    blocks: [
      {
        t: "p",
        text: "Если угол прямой, косинус равен нулю, и теорема косинусов превращается в теорему Пифагора.",
      },
      {
        t: "p",
        text: "Отношение стороны к синусу противолежащего угла одинаково для всех трёх сторон и равно диаметру описанной окружности.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В треугольнике \(a=3\), \(b=4\), угол между ними \(60^\circ\). Найдите сторону \(c\).`,
      steps: [
        {
          text: String.raw`\(c^2=a^2+b^2-2ab\cos60^\circ\).`,
          why: "Теорема косинусов.",
        },
        {
          text: String.raw`\(c^2=9+16-2\cdot3\cdot4\cdot\frac12=25-12=13\).`,
          why: "Подставили значения.",
        },
        {
          text: String.raw`\(c=\sqrt{13}\).`,
          why: "Извлекли корень.",
        },
      ],
      answer: String.raw`\(\sqrt{13}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`В треугольнике стороны равны 5, 7 и 8. Найдите косинус угла, противолежащего стороне 8.`,
      steps: [
        {
          text: String.raw`\(\cos C=\frac{5^2+7^2-8^2}{2\cdot5\cdot7}\).`,
          why: "Формула из теоремы косинусов.",
        },
        {
          text: String.raw`\(\cos C=\frac{25+49-64}{70}=\frac{10}{70}=\frac17\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac17\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите площадь треугольника со сторонами 6 и 8, если угол между ними равен \(30^\circ\).`,
      steps: [
        {
          text: String.raw`\(S=\frac12ab\sin C\).`,
          why: "Формула площади.",
        },
        {
          text: String.raw`\(S=\frac12\cdot6\cdot8\cdot\frac12=12\).`,
          why: "Подставили значения.",
        },
      ],
      answer: "12",
    },
  ],

  problems: [
    {
      id: "pltt-1",
      statement: String.raw`В треугольнике \(a=3\), \(b=4\), угол между ними \(60^\circ\). Найдите \(c^2\).`,
      hints: [
        String.raw`\(c^2=a^2+b^2-2ab\cos C\).`,
        String.raw`\(9+16-12=13\).`,
      ],
      answer: "13",
      check: ["13"],
      solution: [
        { t: "formula", latex: String.raw`c^2=9+16-12=13.` },
      ],
    },
    {
      id: "pltt-2",
      statement: String.raw`В треугольнике \(a=5\), \(b=7\), угол между ними \(60^\circ\). Найдите \(c^2\).`,
      hints: [
        String.raw`\(c^2=25+49-2\cdot5\cdot7\cdot\frac12\).`,
        String.raw`\(74-35=39\).`,
      ],
      answer: "39",
      check: ["39"],
      solution: [
        { t: "formula", latex: String.raw`c^2=39.` },
      ],
    },
    {
      id: "pltt-3",
      statement: String.raw`В треугольнике стороны равны 3, 5 и 7. Найдите косинус угла, противолежащего стороне 7.`,
      hints: [
        String.raw`\(\cos C=\frac{3^2+5^2-7^2}{2\cdot3\cdot5}\).`,
        String.raw`\(\frac{9+25-49}{30}=-\frac12\).`,
      ],
      answer: String.raw`\(-\frac12\)`,
      check: ["-1/2", "−1/2", "-0.5", "−0,5"],
      solution: [
        { t: "formula", latex: String.raw`\cos C=-\frac12.` },
      ],
    },
    {
      id: "pltt-4",
      statement: String.raw`Найдите площадь треугольника со сторонами 5 и 8, если угол между ними равен \(30^\circ\).`,
      hints: [
        String.raw`\(S=\frac12\cdot5\cdot8\cdot\sin30^\circ\).`,
        String.raw`\(\sin30^\circ=\frac12\).`,
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`S=10.` },
      ],
    },
    {
      id: "pltt-5",
      statement: String.raw`Найдите площадь треугольника со сторонами 6 и 10, если угол между ними равен \(30^\circ\).`,
      hints: [
        String.raw`\(S=\frac12\cdot6\cdot10\cdot\frac12\).`,
        "Ответ 15.",
      ],
      answer: "15",
      check: ["15"],
      solution: [
        { t: "formula", latex: String.raw`S=15.` },
      ],
    },
    {
      id: "pltt-6",
      statement: String.raw`В треугольнике \(a=8\), \(\sin A=\frac12\). Найдите радиус описанной окружности.`,
      hints: [
        String.raw`\(\frac{a}{\sin A}=2R\).`,
        String.raw`\(\frac8{1/2}=16=2R\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`2R=16\Rightarrow R=8.` },
      ],
    },
    {
      id: "pltt-7",
      statement: String.raw`В треугольнике \(b=10\), \(\sin B=0{,}8\). Найдите радиус описанной окружности.`,
      hints: [
        String.raw`\(2R=\frac{b}{\sin B}\).`,
        String.raw`\(2R=\frac{10}{0{,}8}=12{,}5\).`,
      ],
      answer: String.raw`\(6{,}25\)`,
      check: ["6.25", "6,25", "25/4"],
      solution: [
        { t: "formula", latex: String.raw`R=6{,}25.` },
      ],
    },
    {
      id: "pltt-8",
      statement: String.raw`Найдите площадь треугольника со сторонами 5 и 6, если угол между ними равен \(30^\circ\).`,
      hints: [
        String.raw`\(S=\frac12\cdot5\cdot6\cdot\frac12\).`,
        "Ответ 7,5.",
      ],
      answer: String.raw`\(7{,}5\)`,
      check: ["7.5", "7,5", "15/2"],
      solution: [
        { t: "formula", latex: String.raw`S=7{,}5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают угол между сторонами при применении теоремы косинусов.",
    "Забывают, что косинус может быть отрицательным для тупого угла.",
    "Неправильно определяют соответствие стороны и противолежащего угла в теореме синусов.",
    String.raw`Забывают множитель \(2R\) в расширенной теореме синусов.`,
    String.raw`При вычислении площади берут синус угла, прилежащего к одной стороне, но не к другой.`,
    "Оставляют лишний корень при решении уравнения для стороны.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Теорема", "Формула"],
    rows: [
      ["Косинусов", String.raw`\(c^2=a^2+b^2-2ab\cos C\)`],
      ["Косинус угла", String.raw`\(\cos C=\frac{a^2+b^2-c^2}{2ab}\)`],
      ["Синусов", String.raw`\(\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}\)`],
      ["Расширенная", String.raw`\(\frac a{\sin A}=2R\)`],
      ["Площадь", String.raw`\(S=\frac12ab\sin C\)`],
      ["Площадь", String.raw`\(S=\frac12bc\sin A\)`],
      ["Через R", String.raw`\(S=\frac{abc}{4R}\)`],
      ["Через r", String.raw`\(S=pr\)`],
    ],
  },

  cards: [
    {
      id: "pltt-card-1",
      front: "Запишите теорему косинусов.",
      back: "c² = a² + b² − 2ab cos C.",
    },
    {
      id: "pltt-card-2",
      front: "Запишите теорему синусов.",
      back: "a/sin A = b/sin B = c/sin C = 2R.",
    },
    {
      id: "pltt-card-3",
      front: "Как найти площадь треугольника через две стороны и угол?",
      back: "S = ½ab sin C.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-triangle-elements", "math-plan-triangle-area"],
};
