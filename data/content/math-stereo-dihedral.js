/* ============================================================
   Тема «Двугранный угол».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-dihedral",

  theory: [
    { t: "h", text: "Двугранный угол" },
    {
      t: "definition",
      term: "Двугранный угол",
      text: "Фигура, образованная двумя полуплоскостями с общей граничной прямой.",
    },
    {
      t: "definition",
      term: "Ребро и грани",
      text: "Общая прямая полуплоскостей — ребро двугранного угла, сами полуплоскости — его грани.",
    },
    {
      t: "formula",
      latex: String.raw`\alpha\cap\beta=l`,
      caption: "Ребро двугранного угла",
      variables: String.raw`\(l\) — общая прямая плоскостей.`,
      conditions: "Плоскости пересекаются по прямой l.",
      example: String.raw`Грани куба, пересекающиеся по ребру.`,
    },
    { t: "h", text: "Линейный угол двугранного угла" },
    {
      t: "formula",
      latex: String.raw`OA\subset\alpha,\quad OA\perp l`,
      caption: "Первый луч",
      variables: String.raw`\(O\in l\), \(OA\) лежит в грани α.`,
      conditions: "Луч перпендикулярен ребру.",
      example: String.raw`В грани куба перпендикуляр к ребру.`,
    },
    {
      t: "formula",
      latex: String.raw`OB\subset\beta,\quad OB\perp l`,
      caption: "Второй луч",
      variables: String.raw`\(OB\) лежит в грани β.`,
      conditions: "Луч перпендикулярен ребру.",
      example: String.raw`Во второй грани перпендикуляр к тому же ребру.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\angle AOB`,
      caption: "Линейный угол",
      variables: String.raw`\(\varphi\) — угол между лучами OA и OB.`,
      conditions: "Лучи перпендикулярны ребру в одной точке.",
      example: String.raw`Если \(\angle AOB=60^\circ\), двугранный угол равен \(60^\circ\).`,
    },
    { t: "h", text: "Угол между плоскостями" },
    {
      t: "formula",
      latex: String.raw`\vec n_1\perp\alpha,\quad \vec n_2\perp\beta`,
      caption: "Нормали плоскостей",
      variables: String.raw`\(\vec n_1,\vec n_2\) — нормали.`,
      conditions: "Плоскости заданы.",
      example: String.raw`Нормаль к плоскости x = 0 — (1; 0; 0).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}`,
      caption: "Угол между плоскостями",
      variables: String.raw`\(\varphi\) — острый угол между плоскостями.`,
      conditions: "Нормали ненулевые.",
      example: String.raw`Нормали \((1;1;0)\) и \((1;0;0)\): \(\varphi=45^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi\in[0^\circ;90^\circ]`,
      caption: "Диапазон угла между плоскостями",
      variables: String.raw`\(\varphi\) — угол между плоскостями.`,
      conditions: "Берётся меньший из смежных двугранных углов.",
      example: String.raw`Угол не превосходит \(90^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=90^\circ\Leftrightarrow\alpha\perp\beta`,
      caption: "Перпендикулярные плоскости",
      variables: String.raw`\(\varphi\) — угол между плоскостями.`,
      conditions: "Двугранный угол прямой.",
      example: String.raw`Соседние грани куба.`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=0^\circ\Leftrightarrow\alpha\parallel\beta`,
      caption: "Параллельные плоскости",
      variables: String.raw`\(\varphi\) — угол между плоскостями.`,
      conditions: "Плоскости совпадают или параллельны.",
      example: String.raw`Противоположные грани куба.`,
    },
    {
      t: "formula",
      latex: String.raw`\angle(\alpha,\beta)=\varphi`,
      caption: "Обозначение угла между плоскостями",
      variables: String.raw`\(\varphi\) — линейный угол.`,
      conditions: "Угол между плоскостями равен линейному углу.",
      example: String.raw`\(\angle(\alpha,\beta)=60^\circ\).`,
    },
    {
      t: "theorem",
      title: "Независимость линейного угла от выбора точки",
      statement: "Линейный угол двугранного угла не зависит от выбора точки на ребре.",
      conditions: "Лучи проведены перпендикулярно ребру в гранях.",
      proof: [
        { t: "p", text: "При переходе к другой точке на ребре получаются равные углы, так как соответствующие лучи параллельны." },
        { t: "p", text: "Значит, величина двугранного угла определена однозначно." },
      ],
    },
    {
      t: "theorem",
      title: "Угол между плоскостями через нормали",
      statement: String.raw`\(\cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}\).`,
      conditions: "n₁, n₂ — нормали плоскостей.",
      proof: [
        { t: "p", text: "Угол между плоскостями равен острому углу между их нормалями." },
        { t: "p", text: "Модуль скалярного произведения даёт косинус острого угла." },
      ],
    },
    {
      t: "theorem",
      title: "Перпендикулярность плоскостей",
      statement: String.raw`\(\alpha\perp\beta\Leftrightarrow\varphi=90^\circ\).`,
      conditions: "φ — угол между плоскостями.",
      proof: [
        { t: "p", text: String.raw`При \(\varphi=90^\circ\) линейный угол прямой, значит плоскости перпендикулярны.` },
        { t: "p", text: "Обратно, если плоскости перпендикулярны, их линейный угол равен 90°." },
      ],
    },
    {
      t: "svg",
      title: "Двугранный угол",
      caption: "Линейный угол AOB измеряет двугранный угол между гранями α и β.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Двугранный угол">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="110,150 280,90 280,250 110,210"/>
    <polygon points="450,150 280,90 280,250 450,210"/>
    <line x1="280" y1="90" x2="280" y2="250"/>
    <line x1="280" y1="190" x2="160" y2="180"/>
    <line x1="280" y1="190" x2="400" y2="180"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="265" y="192">O</text>
    <text x="145" y="175">A</text>
    <text x="400" y="170">B</text>
    <text x="290" y="278">l</text>
    <text x="330" y="190">φ</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Двугранные углы и углы между плоскостями применяются при вычислении углов в многогранниках, в задачах на сечения и в координатном методе. Важно правильно строить линейный угол и использовать нормали.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Двугранный угол — угол между двумя полуплоскостями с общей границей; его измеряют линейным углом.",
    blocks: [
      {
        t: "p",
        text: "На ребре выбирают точку и проводят в каждой грани перпендикуляр к ребру; угол между этими перпендикулярами и есть линейный угол.",
      },
      {
        t: "p",
        text: "Угол между плоскостями — меньший из двугранных углов; он не превышает 90°.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Линейный угол двугранного угла равен \(60^\circ\). Чему равен двугранный угол?`,
      steps: [
        {
          text: "Двугранный угол измеряется линейным углом.",
          why: "Определение.",
        },
        {
          text: String.raw`Значит, \(60^\circ\).`,
          why: "Ответ.",
        },
      ],
      answer: String.raw`\(60^\circ\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((1;0;0)\) и \((0;1;0)\).`,
      steps: [
        {
          text: String.raw`\(\vec n_1\cdot\vec n_2=0\).`,
          why: "Скалярное произведение.",
        },
        {
          text: String.raw`\(\cos\varphi=0\Rightarrow\varphi=90^\circ\).`,
          why: "Формула угла.",
        },
      ],
      answer: String.raw`\(90^\circ\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((1;1;0)\) и \((1;0;0)\).`,
      steps: [
        {
          text: String.raw`\(\vec n_1\cdot\vec n_2=1\).`,
          why: "Скалярное произведение.",
        },
        {
          text: String.raw`\(\cos\varphi=\frac1{\sqrt2}\Rightarrow\varphi=45^\circ\).`,
          why: "Формула угла.",
        },
      ],
      answer: String.raw`\(45^\circ\)`,
    },
  ],

  problems: [
    {
      id: "dihed-1",
      statement: String.raw`Линейный угол двугранного угла равен \(70^\circ\). Найдите двугранный угол.`,
      hints: [
        "Двугранный угол равен линейному.",
        String.raw`\(70^\circ\).`,
      ],
      answer: String.raw`\(70^\circ\)`,
      check: ["70", "70°"],
      solution: [
        { t: "p", text: "Двугранный угол равен 70°." },
      ],
    },
    {
      id: "dihed-2",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((1;0;0)\) и \((0;1;0)\).`,
      hints: [
        String.raw`\(\vec n_1\cdot\vec n_2=0\).`,
        "Угол 90°.",
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=90^\circ.` },
      ],
    },
    {
      id: "dihed-3",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((1;1;0)\) и \((1;0;0)\).`,
      hints: [
        String.raw`\(\cos\varphi=\frac{1}{\sqrt2}\).`,
        String.raw`\(45^\circ\).`,
      ],
      answer: String.raw`\(45^\circ\)`,
      check: ["45", "45°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=45^\circ.` },
      ],
    },
    {
      id: "dihed-4",
      statement: String.raw`Найдите косинус угла между плоскостями с нормалями \((1;2;0)\) и \((1;-2;0)\).`,
      hints: [
        "Модуль скалярного произведения равен 3.",
        String.raw`\(\cos\varphi=3/5\).`,
      ],
      answer: String.raw`\(\frac35\)`,
      check: ["3/5", "0.6", "0,6"],
      solution: [
        { t: "formula", latex: String.raw`\cos\varphi=\frac35.` },
      ],
    },
    {
      id: "dihed-5",
      statement: String.raw`Найдите угол между плоскостями с нормалями \((2;0;0)\) и \((0;3;0)\).`,
      hints: [
        "Нормали перпендикулярны.",
        String.raw`\(90^\circ\).`,
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "formula", latex: String.raw`\varphi=90^\circ.` },
      ],
    },
    {
      id: "dihed-6",
      statement: "Если угол между плоскостями равен 0°, как они расположены?",
      hints: [
        "Плоскости совпадают или параллельны.",
        "Параллельны.",
      ],
      answer: "Параллельны",
      check: ["параллельны", "совпадают", "параллельны или совпадают"],
      solution: [
        { t: "p", text: "Угол 0° соответствует параллельным или совпадающим плоскостям." },
      ],
    },
    {
      id: "dihed-7",
      statement: "Если двугранный угол равен 90°, как расположены плоскости?",
      hints: [
        "Прямой двугранный угол.",
        "Перпендикулярны.",
      ],
      answer: "Перпендикулярны",
      check: ["перпендикулярны", "перпендикулярные"],
      solution: [
        { t: "p", text: "Плоскости перпендикулярны." },
      ],
    },
    {
      id: "dihed-8",
      statement: String.raw`Нормали плоскостей образуют угол \(60^\circ\). Найдите угол между плоскостями.`,
      hints: [
        "Угол между плоскостями равен острому углу между нормалями.",
        String.raw`\(60^\circ\).`,
      ],
      answer: String.raw`\(60^\circ\)`,
      check: ["60", "60°"],
      solution: [
        { t: "p", text: "Угол между плоскостями равен 60°." },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что линейный угол можно провести в любом месте, не перпендикулярно ребру.",
    "Путают угол между плоскостями с углом между нормалями без взятия острого угла.",
    "Считают, что угол между плоскостями может быть больше 90°.",
    "Неверно выбирают нормали к плоскостям.",
    "Путают перпендикулярные и параллельные плоскости.",
    "Забывают, что угол 0° между плоскостями означает их параллельность или совпадение.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Понятие", "Формула"],
    rows: [
      ["Ребро", String.raw`\(l=\alpha\cap\beta\)`],
      ["Линейный угол", String.raw`\(OA\perp l,\ OB\perp l\)`],
      ["Величина", String.raw`\(\varphi=\angle AOB\)`],
      ["Нормали", String.raw`\(\vec n_1\perp\alpha,\ \vec n_2\perp\beta\)`],
      ["Угол", String.raw`\(\cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}\)`],
      ["Диапазон", String.raw`\(\varphi\in[0^\circ;90^\circ]\)`],
      ["Перпендикулярны", String.raw`\(\varphi=90^\circ\)`],
      ["Параллельны", String.raw`\(\varphi=0^\circ\)`],
    ],
  },

  cards: [
    {
      id: "dihed-card-1",
      front: "Что такое линейный угол двугранного угла?",
      back: "Угол между перпендикулярами к ребру в его гранях, проведёнными из одной точки.",
    },
    {
      id: "dihed-card-2",
      front: "Как найти угол между плоскостями через нормали?",
      back: "cos φ = |n₁·n₂| / (|n₁||n₂|).",
    },
    {
      id: "dihed-card-3",
      front: "Когда плоскости перпендикулярны?",
      back: "Когда угол между ними равен 90°.",
    },
  ],

  related: ["math-stereo-angles", "math-stereo-perpendicular", "math-stereo-parallel"],
};
