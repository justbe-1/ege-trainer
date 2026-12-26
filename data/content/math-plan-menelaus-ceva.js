/* ============================================================
   Тема «Теоремы Менелая и Чевы».
   Раздел: Планиметрия (математика).
   ============================================================ */

export default {
  id: "math-plan-menelaus-ceva",

  theory: [
    { t: "h", text: "Теорема Менелая" },
    {
      t: "definition",
      term: "Теорема Менелая",
      text: "Условие того, что три точки на прямых, содержащих стороны треугольника, лежат на одной прямой.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{BM}{MC}\cdot\frac{CN}{NA}\cdot\frac{AP}{PB}=-1`,
      caption: "Теорема Менелая (направленные отрезки)",
      variables: String.raw`\(M\in BC\), \(N\in CA\), \(P\in AB\) (на прямых).`,
      conditions: "Точки M, N, P коллинеарны; отрезки направленные.",
      example: String.raw`Для прямой, пересекающей две стороны и продолжение третьей, произведение направленных отношений равно −1.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{BM}{MC}\cdot\frac{CN}{NA}\cdot\frac{AP}{PB}=1`,
      caption: "Теорема Менелая (длины)",
      variables: String.raw`\(BM,MC,CN,NA,AP,PB\) — длины.`,
      conditions: "В обычной конфигурации: две точки на сторонах, одна на продолжении.",
      example: String.raw`\(BM/MC=2\), \(CN/NA=3\): \(AP/PB=1/6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{BM}{MC}\cdot\frac{CN}{NA}\cdot\frac{AP}{PB}=-1`,
      caption: "Обратная теорема Менелая",
      variables: String.raw`\(M,N,P\) — точки на прямых сторон.`,
      conditions: "Если произведение направленных отношений равно −1, точки M, N, P лежат на одной прямой.",
      example: String.raw`Можно проверять коллинеарность.`,
    },
    { t: "h", text: "Теорема Чевы" },
    {
      t: "definition",
      term: "Чевиана",
      text: "Отрезок, соединяющий вершину треугольника с точкой на противоположной стороне (или её продолжении).",
    },
    {
      t: "formula",
      latex: String.raw`\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1`,
      caption: "Теорема Чевы (длины)",
      variables: String.raw`\(D\in BC\), \(E\in CA\), \(F\in AB\).`,
      conditions: "Чевианы AD, BE, CF пересекаются в одной точке.",
      example: String.raw`Медианы: \(1\cdot1\cdot1=1\), значит, они конкурентны.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=-1`,
      caption: "Теорема Чевы (направленные отрезки)",
      variables: String.raw`\(D,E,F\) — точки на прямых сторон.`,
      conditions: "Чевианы конкурентны; отрезки направленные.",
      example: String.raw`Для внутренних точек произведение длин равно 1.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1`,
      caption: "Обратная теорема Чевы",
      variables: String.raw`\(D,E,F\) — точки на сторонах.`,
      conditions: "Если произведение отношений равно 1, чевианы AD, BE, CF конкурентны.",
      example: String.raw`Признак конкурентности чевиан.`,
    },
    { t: "h", text: "Отношения на сторонах" },
    {
      t: "formula",
      latex: String.raw`\frac{BM}{MC}=\frac{AB\sin\angle BAM}{AC\sin\angle MAC}`,
      caption: "Отношение для чевианы AM",
      variables: String.raw`\(M\in BC\).`,
      conditions: "AM — чевиана.",
      example: String.raw`Если AM — биссектриса, отношение равно AB/AC.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{CN}{NA}=\frac{BC\sin\angle CBN}{BA\sin\angle NBA}`,
      caption: "Отношение для чевианы BN",
      variables: String.raw`\(N\in CA\).`,
      conditions: "BN — чевиана.",
      example: String.raw`Для биссектрисы BN отношение равно BC/BA.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{AP}{PB}=\frac{CA\sin\angle ACP}{CB\sin\angle PCB}`,
      caption: "Отношение для чевианы CP",
      variables: String.raw`\(P\in AB\).`,
      conditions: "CP — чевиана.",
      example: String.raw`Для биссектрисы CP отношение равно CA/CB.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{BM}{MC}=\frac{[ABM]}{[ACM]}`,
      caption: "Отношение через площади",
      variables: String.raw`\([ABM]\) — площадь треугольника ABM.`,
      conditions: "Точка M на BC.",
      example: String.raw`Отношение отрезков равно отношению площадей с общей высотой.`,
    },
    {
      t: "theorem",
      title: "Теорема Менелая",
      statement: String.raw`Точки \(M,N,P\) на прямых \(BC,CA,AB\) коллинеарны тогда и только тогда, когда \(\frac{BM}{MC}\cdot\frac{CN}{NA}\cdot\frac{AP}{PB}=-1\) в направленных отрезках.`,
      conditions: "M, N, P не совпадают с вершинами.",
      proof: [
        { t: "p", text: "Проводят прямую через одну из вершин параллельно поперечной и применяют подобие треугольников." },
        { t: "p", text: "Из подобия получают произведения соответствующих отношений; знак определяется направлением отрезков." },
      ],
    },
    {
      t: "theorem",
      title: "Теорема Чевы",
      statement: String.raw`Чевианы \(AD,BE,CF\) конкурентны тогда и только тогда, когда \(\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1\) в направленных отрезках.`,
      conditions: "D, E, F лежат на прямых сторон.",
      proof: [
        { t: "p", text: "Если чевианы пересекаются в точке O, отношения отрезков на сторонах выражаются через площади треугольников с вершиной O." },
        { t: "p", text: "При перемножении трёх отношений площади сокращаются, остаётся 1." },
        { t: "p", text: "Обратное утверждение доказывается через точку пересечения двух чевиан и пропорцию для третьей." },
      ],
    },
    {
      t: "svg",
      title: "Теорема Чевы",
      caption: "Чевианы AD, BE и CF пересекаются в одной точке; произведение отношений равно 1.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Треугольник с конкурентными чевианами">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="280,40 80,260 480,260"/>
    <line x1="280" y1="40" x2="280" y2="260"/>
    <line x1="80" y1="260" x2="380" y2="150"/>
    <line x1="480" y1="260" x2="180" y2="150"/>
  </g>
  <circle cx="280" cy="187" r="5" fill="currentColor"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="270" y="32">A</text>
    <text x="62" y="278">B</text>
    <text x="490" y="278">C</text>
    <text x="288" y="278">D</text>
    <text x="390" y="155">E</text>
    <text x="165" y="155">F</text>
    <text x="290" y="195">O</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Теоремы Менелая и Чевы применяются для доказательства коллинеарности и конкурентности, а также для вычисления отношений отрезков в треугольнике. Важно следить за порядком вершин и направлением отрезков.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Теорема Чевы — про три чевианы, которые пересекаются в одной точке; теорема Менелая — про три точки на одной прямой.",
    blocks: [
      {
        t: "p",
        text: "Для Чевы произведение трёх отношений на сторонах равно 1. Для Менелая в длинах произведение тоже равно 1, а в направленных отрезках — −1.",
      },
      {
        t: "p",
        text: "Медианы дают отношения 1, 1, 1, поэтому они пересекаются в одной точке.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В треугольнике \(ABC\) чевианы \(AD, BE, CF\) пересекаются в одной точке. \(BD/DC=2/3\), \(CE/EA=3/5\). Найдите \(AF/FB\).`,
      steps: [
        {
          text: String.raw`\(\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1\).`,
          why: "Теорема Чевы.",
        },
        {
          text: String.raw`\(\frac23\cdot\frac35\cdot\frac{AF}{FB}=1\Rightarrow\frac{AF}{FB}=\frac52\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac52\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Точки \(M,N,P\) лежат на одной прямой; \(BM/MC=2\), \(CN/NA=3\). Найдите \(AP/PB\).`,
      steps: [
        {
          text: String.raw`\(\frac{BM}{MC}\cdot\frac{CN}{NA}\cdot\frac{AP}{PB}=1\).`,
          why: "Теорема Менелая в длинах.",
        },
        {
          text: String.raw`\(2\cdot3\cdot\frac{AP}{PB}=1\Rightarrow\frac{AP}{PB}=\frac16\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac16\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Чевианы \(AD,BE,CF\) пересекаются в одной точке; \(BD/DC=2\), \(CE/EA=4\). Найдите \(AF/FB\).`,
      steps: [
        {
          text: String.raw`\(\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1\).`,
          why: "Теорема Чевы.",
        },
        {
          text: String.raw`\(2\cdot4\cdot\frac{AF}{FB}=1\Rightarrow\frac{AF}{FB}=\frac18\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac18\)`,
    },
  ],

  problems: [
    {
      id: "mencev-1",
      statement: String.raw`Чевианы \(AD,BE,CF\) конкурентны; \(BD/DC=2\), \(CE/EA=3\). Найдите \(AF/FB\).`,
      hints: [
        String.raw`\(\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1\).`,
        String.raw`\(AF/FB=1/6\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.167", "0,167"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AF}{FB}=\frac16.` },
      ],
    },
    {
      id: "mencev-2",
      statement: String.raw`Чевианы \(AD,BE,CF\) конкурентны; \(BD/DC=3\), \(CE/EA=2\). Найдите \(AF/FB\).`,
      hints: [
        "Теорема Чевы.",
        String.raw`\(AF/FB=1/6\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.167", "0,167"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AF}{FB}=\frac16.` },
      ],
    },
    {
      id: "mencev-3",
      statement: String.raw`Точки \(M,N,P\) коллинеарны; \(BM/MC=3\), \(CN/NA=2\). Найдите \(AP/PB\).`,
      hints: [
        "Теорема Менелая.",
        String.raw`\(AP/PB=1/6\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.167", "0,167"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AP}{PB}=\frac16.` },
      ],
    },
    {
      id: "mencev-4",
      statement: String.raw`Точки \(M,N,P\) коллинеарны; \(BM/MC=4\), \(CN/NA=1/2\). Найдите \(AP/PB\).`,
      hints: [
        String.raw`\(4\cdot\frac12\cdot\frac{AP}{PB}=1\).`,
        String.raw`\(AP/PB=1/2\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AP}{PB}=\frac12.` },
      ],
    },
    {
      id: "mencev-5",
      statement: String.raw`В треугольнике \(BD/DC=1\), \(CE/EA=1\). Найдите \(AF/FB\), если чевианы конкурентны.`,
      hints: [
        "Теорема Чевы.",
        String.raw`\(AF/FB=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AF}{FB}=1.` },
      ],
    },
    {
      id: "mencev-6",
      statement: String.raw`Точки \(M,N,P\) коллинеарны; \(BM/MC=1/2\), \(CN/NA=2\). Найдите \(AP/PB\).`,
      hints: [
        "Теорема Менелая.",
        String.raw`\(AP/PB=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AP}{PB}=1.` },
      ],
    },
    {
      id: "mencev-7",
      statement: String.raw`Чевианы конкурентны; \(BD/DC=1/2\), \(CE/EA=2\). Найдите \(AF/FB\).`,
      hints: [
        "Теорема Чевы.",
        String.raw`\(AF/FB=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AF}{FB}=1.` },
      ],
    },
    {
      id: "mencev-8",
      statement: String.raw`Точки \(M,N,P\) коллинеарны; \(BM/MC=2\), \(CN/NA=4\). Найдите \(AP/PB\).`,
      hints: [
        "Теорема Менелая.",
        String.raw`\(AP/PB=1/8\).`,
      ],
      answer: String.raw`\(\frac18\)`,
      check: ["1/8", "0.125", "0,125"],
      solution: [
        { t: "formula", latex: String.raw`\frac{AP}{PB}=\frac18.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают теоремы Менелая и Чевы: одна про прямую, другая про точку.",
    "Неверно расставляют отношения на сторонах, путая вершины.",
    "Забывают про направленные отрезки и знак −1 в теореме Менелая.",
    "Применяют теорему без проверки, что точки лежат на прямых сторон, а не на продолжениях в неверной конфигурации.",
    "Считают, что равенство произведения 1 гарантирует конкурентность без обратной теоремы.",
    "Ошибаются в знаке при работе с внешними точками.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Теорема", "Условие"],
    rows: [
      ["Менелая (направленные)", String.raw`\(\frac{BM}{MC}\cdot\frac{CN}{NA}\cdot\frac{AP}{PB}=-1\)`],
      ["Менелая (длины)", String.raw`\(\frac{BM}{MC}\cdot\frac{CN}{NA}\cdot\frac{AP}{PB}=1\)`],
      ["Чевы", String.raw`\(\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1\)`],
      ["Чевы (направленные)", String.raw`\(\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=-1\)`],
      ["Чевиана AM", String.raw`\(\frac{BM}{MC}=\frac{AB\sin\angle BAM}{AC\sin\angle MAC}\)`],
      ["Чевиана BN", String.raw`\(\frac{CN}{NA}=\frac{BC\sin\angle CBN}{BA\sin\angle NBA}\)`],
      ["Чевиана CP", String.raw`\(\frac{AP}{PB}=\frac{CA\sin\angle ACP}{CB\sin\angle PCB}\)`],
      ["Площади", String.raw`\(\frac{BM}{MC}=\frac{[ABM]}{[ACM]}\)`],
    ],
  },

  cards: [
    {
      id: "mencev-card-1",
      front: "Теорема Чевы: условие конкурентности?",
      back: "Произведение отношений на сторонах равно 1.",
    },
    {
      id: "mencev-card-2",
      front: "Теорема Менелая: условие коллинеарности?",
      back: "Произведение направленных отношений равно −1.",
    },
    {
      id: "mencev-card-3",
      front: "Как проверить конкурентность медиан по теореме Чевы?",
      back: "Все три отношения равны 1, произведение равно 1.",
    },
  ],

  related: ["math-plan-triangles", "math-plan-triangle-elements", "math-plan-transformations"],
};
