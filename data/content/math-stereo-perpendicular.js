/* ============================================================
   Тема «Перпендикулярность в пространстве».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-perpendicular",

  theory: [
    { t: "h", text: "Перпендикулярность прямой и плоскости" },
    {
      t: "definition",
      term: "Прямая, перпендикулярная плоскости",
      text: "Прямая называется перпендикулярной плоскости, если она перпендикулярна каждой прямой, лежащей в этой плоскости.",
    },
    {
      t: "formula",
      latex: String.raw`a\perp\alpha`,
      caption: "Определение",
      variables: String.raw`\(a\) — прямая, \(\alpha\) — плоскость.`,
      conditions: "Прямая пересекает плоскость под прямым углом.",
      example: String.raw`Столб, перпендикулярный полу.`,
    },
    {
      t: "formula",
      latex: String.raw`a\perp b,\ a\perp c,\ b\cap c=A,\ b,c\subset\alpha\Rightarrow a\perp\alpha`,
      caption: "Признак перпендикулярности прямой и плоскости",
      variables: String.raw`\(b,c\) — прямые в плоскости α, пересекающиеся в A.`,
      conditions: "Прямая a перпендикулярна двум пересекающимся прямым плоскости.",
      example: String.raw`Если ребро перпендикулярно двум сторонам грани, оно перпендикулярно грани.`,
    },
    {
      t: "formula",
      latex: String.raw`a\perp\alpha,\ b\subset\alpha\Rightarrow b\perp a`,
      caption: "Следствие",
      variables: String.raw`\(b\) — прямая в плоскости.`,
      conditions: "Прямая, перпендикулярная плоскости, перпендикулярна любой прямой в ней.",
      example: String.raw`Вертикальный столб перпендикулярен любой линии пола.`,
    },
    {
      t: "formula",
      latex: String.raw`a\perp\alpha,\ b\perp\alpha\Rightarrow a\parallel b`,
      caption: "Две прямые, перпендикулярные плоскости",
      variables: String.raw`\(a,b\) — прямые.`,
      conditions: "Обе перпендикулярны одной плоскости.",
      example: String.raw`Два вертикальных столба параллельны.`,
    },
    {
      t: "formula",
      latex: String.raw`a\parallel b,\ a\perp\alpha\Rightarrow b\perp\alpha`,
      caption: "Параллельная прямая",
      variables: String.raw`\(a,b\) — параллельные прямые.`,
      conditions: "Если одна из параллельных прямых перпендикулярна плоскости, то и другая.",
      example: String.raw`Параллельный перенос вертикального отрезка.`,
    },
    { t: "h", text: "Теорема о трёх перпендикулярах" },
    {
      t: "formula",
      latex: String.raw`a\subset\alpha,\ a\perp OA\Rightarrow a\perp PA`,
      caption: "Прямая теорема о трёх перпендикулярах",
      variables: String.raw`\(P\) — точка вне плоскости, \(PO\perp\alpha\), \(PA\) — наклонная, \(OA\) — её проекция, \(a\subset\alpha\).`,
      conditions: "a проходит через основание наклонной.",
      example: String.raw`Если линия на полу перпендикулярна проекции наклонной, она перпендикулярна и наклонной.`,
    },
    {
      t: "formula",
      latex: String.raw`a\subset\alpha,\ a\perp PA\Rightarrow a\perp OA`,
      caption: "Обратная теорема о трёх перпендикулярах",
      variables: String.raw`\(OA\) — проекция наклонной PA.`,
      conditions: "a проходит через основание наклонной.",
      example: String.raw`Обратное утверждение.`,
    },
    { t: "h", text: "Перпендикулярные плоскости" },
    {
      t: "formula",
      latex: String.raw`\alpha\perp\beta`,
      caption: "Перпендикулярные плоскости",
      variables: String.raw`\(\alpha,\beta\) — плоскости.`,
      conditions: "Двугранный угол между плоскостями равен 90°.",
      example: String.raw`Соседние грани куба.`,
    },
    {
      t: "formula",
      latex: String.raw`a\subset\alpha,\ a\perp\beta\Rightarrow\alpha\perp\beta`,
      caption: "Признак перпендикулярности плоскостей",
      variables: String.raw`\(a\) — прямая в плоскости α.`,
      conditions: "Если плоскость содержит прямую, перпендикулярную другой плоскости, плоскости перпендикулярны.",
      example: String.raw`Плоскость, содержащая вертикальную прямую, перпендикулярна горизонтальной плоскости.`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha\perp\beta,\ \alpha\cap\beta=l,\ a\subset\alpha,\ a\perp l\Rightarrow a\perp\beta`,
      caption: "Свойство перпендикулярных плоскостей",
      variables: String.raw`\(l\) — линия пересечения, \(a\) — прямая в α.`,
      conditions: "a перпендикулярна линии пересечения.",
      example: String.raw`Перпендикуляр к линии пересечения в одной из перпендикулярных плоскостей перпендикулярен другой.`,
    },
    {
      t: "theorem",
      title: "Признак перпендикулярности прямой и плоскости",
      statement: String.raw`Если прямая перпендикулярна двум пересекающимся прямым плоскости, то она перпендикулярна плоскости.`,
      conditions: "Прямые пересекаются в точке A и лежат в плоскости α.",
      proof: [
        { t: "p", text: "Прямая a перпендикулярна b и c; по свойству перпендикулярных прямых она перпендикулярна любой прямой плоскости." },
        { t: "p", text: "Значит, a перпендикулярна α." },
      ],
    },
    {
      t: "theorem",
      title: "Теорема о трёх перпендикулярах",
      statement: "Если прямая в плоскости перпендикулярна проекции наклонной, то она перпендикулярна самой наклонной; верно и обратное.",
      conditions: "PO — перпендикуляр, PA — наклонная, OA — проекция.",
      proof: [
        { t: "p", text: "Прямая a перпендикулярна OA и PO, значит перпендикулярна плоскости PAO." },
        { t: "p", text: "Следовательно, a перпендикулярна PA." },
      ],
    },
    {
      t: "theorem",
      title: "Признак перпендикулярности плоскостей",
      statement: String.raw`Если плоскость α содержит прямую, перпендикулярную плоскости β, то \(\alpha\perp\beta\).`,
      conditions: "a ⊂ α и a ⊥ β.",
      proof: [
        { t: "p", text: "Прямая a перпендикулярна линии пересечения плоскостей и лежит в α." },
        { t: "p", text: "Двугранный угол между плоскостями прямой, значит плоскости перпендикулярны." },
      ],
    },
    {
      t: "theorem",
      title: "Две прямые, перпендикулярные плоскости",
      statement: "Две прямые, перпендикулярные одной плоскости, параллельны.",
      conditions: "a ⊥ α и b ⊥ α.",
      proof: [
        { t: "p", text: "Обе прямые перпендикулярны одной плоскости, значит они параллельны." },
      ],
    },
    {
      t: "svg",
      title: "Прямая, перпендикулярная плоскости",
      caption: "Прямая a перпендикулярна плоскости α: угол с любой прямой в α равен 90°.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Прямая, перпендикулярная плоскости">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="100,190 400,150 480,260 180,300"/>
    <line x1="280" y1="50" x2="280" y2="220"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="290" y="55">a</text>
    <text x="400" y="285">α</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Перпендикулярность в пространстве используется в задачах на расстояния, углы и сечения. Важно различать перпендикулярность прямой и плоскости, перпендикулярность плоскостей и теорему о трёх перпендикулярах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Прямая перпендикулярна плоскости, если она перпендикулярна всем прямым в этой плоскости.",
    blocks: [
      {
        t: "p",
        text: "Если прямая перпендикулярна двум пересекающимся прямым плоскости, то она перпендикулярна всей плоскости.",
      },
      {
        t: "p",
        text: "Теорема о трёх перпендикулярах связывает наклонную, её проекцию и прямую в плоскости.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Прямая a перпендикулярна двум пересекающимся прямым плоскости α. Что можно сказать о a и α?",
      steps: [
        {
          text: "По признаку перпендикулярности a перпендикулярна α.",
          why: "Признак.",
        },
      ],
      answer: String.raw`\(a\perp\alpha\)`,
    },
    {
      title: "Средний пример",
      statement: "Прямая a лежит в плоскости α и перпендикулярна прямой l — линии пересечения α и β. Известно, что α ⊥ β. Что можно сказать о a и β?",
      steps: [
        {
          text: "По свойству перпендикулярных плоскостей a перпендикулярна β.",
          why: "Свойство.",
        },
      ],
      answer: String.raw`\(a\perp\beta\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Плоскость α содержит прямую a, перпендикулярную плоскости β. Докажите, что α ⊥ β.",
      steps: [
        {
          text: "Это признак перпендикулярности плоскостей.",
          why: "Прямая a ⊂ α и a ⊥ β.",
        },
        {
          text: String.raw`Следовательно, \(\alpha\perp\beta\).`,
          why: "Вывод.",
        },
      ],
      answer: String.raw`\(\alpha\perp\beta\)`,
    },
  ],

  problems: [
    {
      id: "stperp-1",
      statement: String.raw`Прямая \(a\perp\alpha\), прямая \(b\subset\alpha\). Найдите угол между \(a\) и \(b\).`,
      hints: [
        "Прямая, перпендикулярная плоскости, перпендикулярна любой прямой в ней.",
        "Угол 90°.",
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "p", text: "Угол равен 90°." },
      ],
    },
    {
      id: "stperp-2",
      statement: String.raw`Прямые \(a\perp\alpha\) и \(b\perp\alpha\). Каково расположение \(a\) и \(b\)?`,
      hints: [
        "Две перпендикулярные плоскости...",
        "Они параллельны.",
      ],
      answer: "Параллельны",
      check: ["параллельны", "a∥b"],
      solution: [
        { t: "p", text: "Две прямые, перпендикулярные одной плоскости, параллельны." },
      ],
    },
    {
      id: "stperp-3",
      statement: String.raw`Прямая \(a\parallel b\), \(a\perp\alpha\). Каково расположение \(b\) и \(\alpha\)?`,
      hints: [
        "Если одна из параллельных прямых перпендикулярна плоскости...",
        String.raw`\(b\perp\alpha\).`,
      ],
      answer: String.raw`\(b\perp\alpha\)`,
      check: ["перпендикулярны", "b⊥α", "b перпендикулярна"],
      solution: [
        { t: "p", text: "Вторая прямая тоже перпендикулярна плоскости." },
      ],
    },
    {
      id: "stperp-4",
      statement: String.raw`Прямая \(a\perp b\), \(a\perp c\), \(b\) и \(c\) пересекаются в точке A и лежат в плоскости \(\alpha\). Что можно сказать о \(a\) и \(\alpha\)?`,
      hints: [
        "Признак перпендикулярности прямой и плоскости.",
        String.raw`\(a\perp\alpha\).`,
      ],
      answer: String.raw`\(a\perp\alpha\)`,
      check: ["перпендикулярны", "a⊥α", "a перпендикулярна"],
      solution: [
        { t: "p", text: "По признаку a перпендикулярна α." },
      ],
    },
    {
      id: "stperp-5",
      statement: String.raw`Прямая \(a\subset\alpha\) и \(a\perp\beta\). Каково расположение плоскостей \(\alpha\) и \(\beta\)?`,
      hints: [
        "Признак перпендикулярности плоскостей.",
        String.raw`\(\alpha\perp\beta\).`,
      ],
      answer: "Перпендикулярны",
      check: ["перпендикулярны", "α⊥β"],
      solution: [
        { t: "p", text: "Плоскости перпендикулярны." },
      ],
    },
    {
      id: "stperp-6",
      statement: String.raw`Плоскости \(\alpha\perp\beta\), \(a\subset\alpha\), \(a\perp l\), где \(l=\alpha\cap\beta\). Что можно сказать о \(a\) и \(\beta\)?`,
      hints: [
        "Свойство перпендикулярных плоскостей.",
        String.raw`\(a\perp\beta\).`,
      ],
      answer: String.raw`\(a\perp\beta\)`,
      check: ["перпендикулярны", "a⊥β", "a перпендикулярна"],
      solution: [
        { t: "p", text: "Прямая перпендикулярна другой плоскости." },
      ],
    },
    {
      id: "stperp-7",
      statement: String.raw`\(a\subset\alpha\), \(a\perp OA\), \(PO\perp\alpha\). Каково расположение \(a\) и \(PA\)?`,
      hints: [
        "Теорема о трёх перпендикулярах.",
        "Угол 90°.",
      ],
      answer: String.raw`\(a\perp PA\)`,
      check: ["перпендикулярны", "90", "a⊥PA"],
      solution: [
        { t: "p", text: "По теореме о трёх перпендикулярах a перпендикулярна PA." },
      ],
    },
    {
      id: "stperp-8",
      statement: String.raw`Плоскости \(\alpha\perp\beta\), \(a\subset\alpha\) и \(a\perp l\), где \(l=\alpha\cap\beta\). Найдите угол между \(a\) и любой прямой в \(\beta\), проходящей через точку пересечения.`,
      hints: [
        "a перпендикулярна β.",
        "Угол 90°.",
      ],
      answer: String.raw`\(90^\circ\)`,
      check: ["90", "90°"],
      solution: [
        { t: "p", text: "a перпендикулярна β, значит перпендикулярна любой прямой в β." },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что прямая, перпендикулярная одной прямой плоскости, перпендикулярна всей плоскости.",
    "Забывают, что для признака нужны две пересекающиеся прямые.",
    "Путают перпендикулярность прямой и плоскости с перпендикулярностью плоскостей.",
    "Неверно применяют теорему о трёх перпендикулярах, путая наклонную и её проекцию.",
    "Считают, что две прямые, перпендикулярные одной плоскости, перпендикулярны друг другу.",
    "Забывают проверять, что прямая лежит в плоскости, при применении признака перпендикулярности плоскостей.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Перпендикулярность", String.raw`\(a\perp\alpha\)`],
      ["Признак", String.raw`\(a\perp b,\ a\perp c,\ b\cap c=A\)`],
      ["Следствие", String.raw`\(a\perp\alpha,\ b\subset\alpha\Rightarrow a\perp b\)`],
      ["Две прямые", String.raw`\(a\perp\alpha,\ b\perp\alpha\Rightarrow a\parallel b\)`],
      ["Параллельные", String.raw`\(a\parallel b,\ a\perp\alpha\Rightarrow b\perp\alpha\)`],
      ["Три перпендикуляра", String.raw`\(a\subset\alpha,\ a\perp OA\Rightarrow a\perp PA\)`],
      ["Обратная", String.raw`\(a\subset\alpha,\ a\perp PA\Rightarrow a\perp OA\)`],
      ["Плоскости", String.raw`\(\alpha\perp\beta\)`],
      ["Признак плоскостей", String.raw`\(a\subset\alpha,\ a\perp\beta\Rightarrow\alpha\perp\beta\)`],
      ["Свойство", String.raw`\(\alpha\perp\beta,\ a\subset\alpha,\ a\perp l\Rightarrow a\perp\beta\)`],
    ],
  },

  cards: [
    {
      id: "stperp-card-1",
      front: "Признак перпендикулярности прямой и плоскости?",
      back: "Прямая перпендикулярна двум пересекающимся прямым плоскости.",
    },
    {
      id: "stperp-card-2",
      front: "Теорема о трёх перпендикулярах?",
      back: "Прямая в плоскости, перпендикулярная проекции наклонной, перпендикулярна самой наклонной.",
    },
    {
      id: "stperp-card-3",
      front: "Признак перпендикулярности плоскостей?",
      back: "Плоскость содержит прямую, перпендикулярную другой плоскости.",
    },
  ],

  related: ["math-stereo-parallel", "math-stereo-angles", "math-stereo-dihedral"],
};
