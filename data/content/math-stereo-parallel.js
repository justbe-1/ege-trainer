/* ============================================================
   Тема «Параллельность в пространстве».
   Раздел: Стереометрия (математика).
   ============================================================ */

export default {
  id: "math-stereo-parallel",

  theory: [
    { t: "h", text: "Параллельные прямые" },
    {
      t: "definition",
      term: "Параллельные прямые в пространстве",
      text: "Прямые, лежащие в одной плоскости и не пересекающиеся.",
    },
    {
      t: "formula",
      latex: String.raw`a\parallel b,\quad b\parallel c\Rightarrow a\parallel c`,
      caption: "Транзитивность параллельности",
      variables: String.raw`\(a,b,c\) — прямые.`,
      conditions: "Две прямые, параллельные третьей, параллельны между собой.",
      example: String.raw`Ребро и противоположное ребро грани.`,
    },
    {
      t: "formula",
      latex: String.raw`a\parallel b\Rightarrow\exists\alpha:\ a,b\subset\alpha`,
      caption: "Плоскость через параллельные прямые",
      variables: String.raw`\(a,b\) — параллельные прямые.`,
      conditions: "Через две параллельные прямые проходит единственная плоскость.",
      example: String.raw`Противоположные стороны прямоугольника.`,
    },
    { t: "h", text: "Прямая и плоскость" },
    {
      t: "definition",
      term: "Прямая, параллельная плоскости",
      text: "Прямая, не лежащая в плоскости и не имеющая с ней общих точек.",
    },
    {
      t: "formula",
      latex: String.raw`a\parallel\alpha\Leftrightarrow a\cap\alpha=\varnothing`,
      caption: "Определение",
      variables: String.raw`\(a\) — прямая, \(\alpha\) — плоскость.`,
      conditions: "Общих точек нет.",
      example: String.raw`Прямая на расстоянии от плоскости.`,
    },
    {
      t: "formula",
      latex: String.raw`a\not\subset\alpha,\ a\parallel b,\ b\subset\alpha\Rightarrow a\parallel\alpha`,
      caption: "Признак параллельности прямой и плоскости",
      variables: String.raw`\(a\) — прямая, \(\alpha\) — плоскость.`,
      conditions: "a не лежит в α и параллельна прямой b в α.",
      example: String.raw`Прямая, параллельная стороне треугольника, не лежащая в его плоскости.`,
    },
    {
      t: "formula",
      latex: String.raw`a\parallel\alpha,\ a\subset\beta,\ \alpha\cap\beta=b\Rightarrow a\parallel b`,
      caption: "Свойство параллельности прямой и плоскости",
      variables: String.raw`\(\beta\) — плоскость через a.`,
      conditions: "Плоскость β проходит через a и пересекает α.",
      example: String.raw`Линия пересечения плоскости с α параллельна a.`,
    },
    {
      t: "formula",
      latex: String.raw`a\parallel b,\ a\subset\alpha,\ b\not\subset\alpha\Rightarrow b\parallel\alpha`,
      caption: "Признак в другой записи",
      variables: String.raw`\(a\) — прямая в α.`,
      conditions: "b не лежит в α и параллельна a.",
      example: String.raw`Прямая, параллельная стороне плоскости, сама параллельна плоскости.`,
    },
    { t: "h", text: "Параллельные плоскости" },
    {
      t: "definition",
      term: "Параллельные плоскости",
      text: "Плоскости, не имеющие общих точек.",
    },
    {
      t: "formula",
      latex: String.raw`\alpha\parallel\beta\Leftrightarrow\alpha\cap\beta=\varnothing`,
      caption: "Определение",
      variables: String.raw`\(\alpha,\beta\) — плоскости.`,
      conditions: "Общих точек нет.",
      example: String.raw`Противоположные грани куба.`,
    },
    {
      t: "formula",
      latex: String.raw`a\cap b=A,\ a,b\subset\alpha,\ a\parallel\beta,\ b\parallel\beta\Rightarrow\alpha\parallel\beta`,
      caption: "Признак параллельности плоскостей",
      variables: String.raw`\(a,b\) — прямые в α.`,
      conditions: "Две пересекающиеся прямые одной плоскости параллельны другой плоскости.",
      example: String.raw`Две пересекающиеся стороны одного основания призмы параллельны другому основанию.`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha\parallel\beta,\ \gamma\cap\alpha=a,\ \gamma\cap\beta=b\Rightarrow a\parallel b`,
      caption: "Свойство параллельных плоскостей",
      variables: String.raw`\(\gamma\) — секущая плоскость.`,
      conditions: "Третья плоскость пересекает параллельные плоскости.",
      example: String.raw`Линии пересечения двух параллельных граней с третьей гранью параллельны.`,
    },
    {
      t: "formula",
      latex: String.raw`\alpha\parallel\beta,\ a\subset\alpha\Rightarrow a\parallel\beta`,
      caption: "Прямая в одной из параллельных плоскостей",
      variables: String.raw`\(a\) — прямая в α.`,
      conditions: "α и β параллельны.",
      example: String.raw`Любая прямая в верхнем основании призмы параллельна нижнему основанию.`,
    },
    {
      t: "theorem",
      title: "Признак параллельности прямой и плоскости",
      statement: String.raw`Если \(a\not\subset\alpha\), \(a\parallel b\) и \(b\subset\alpha\), то \(a\parallel\alpha\).`,
      conditions: "b — прямая в плоскости α.",
      proof: [
        { t: "p", text: "Прямые a и b параллельны и лежат в одной плоскости." },
        { t: "p", text: "Эта плоскость пересекает α по b; общих точек с α у a нет, иначе a пересекала бы b." },
      ],
    },
    {
      t: "theorem",
      title: "Свойство параллельности прямой и плоскости",
      statement: String.raw`Если \(a\parallel\alpha\), \(\beta\) проходит через a и пересекает α по прямой b, то \(a\parallel b\).`,
      conditions: "β — плоскость через a.",
      proof: [
        { t: "p", text: "a и b лежат в плоскости β и не имеют общих точек, иначе a пересекала бы α." },
        { t: "p", text: "Значит, они параллельны." },
      ],
    },
    {
      t: "theorem",
      title: "Признак параллельности плоскостей",
      statement: String.raw`Если две пересекающиеся прямые одной плоскости параллельны другой плоскости, плоскости параллельны.`,
      conditions: "a и b пересекаются и лежат в α.",
      proof: [
        { t: "p", text: "Если бы плоскости пересекались, линия пересечения была бы параллельна a и b." },
        { t: "p", text: "Но a и b пересекаются, а две прямые, параллельные одной, параллельны между собой — противоречие." },
      ],
    },
    {
      t: "theorem",
      title: "Свойство параллельных плоскостей",
      statement: String.raw`Если две параллельные плоскости пересечены третьей, то линии пересечения параллельны.`,
      conditions: "γ пересекает α и β.",
      proof: [
        { t: "p", text: "Линии пересечения лежат в одной плоскости γ и не могут пересекаться." },
        { t: "p", text: "Иначе точка их пересечения принадлежала бы обеим параллельным плоскостям." },
      ],
    },
    {
      t: "svg",
      title: "Прямая, параллельная плоскости",
      caption: "Прямая a параллельна прямой b в плоскости α, поэтому a ∥ α.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Прямая, параллельная плоскости">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="100,180 400,130 480,240 180,290"/>
    <line x1="200" y1="90" x2="420" y2="65"/>
    <line x1="180" y1="190" x2="420" y2="165"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="425" y="65">a</text>
    <text x="425" y="165">b</text>
    <text x="395" y="305">α</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Признаки и свойства параллельности используются в стереометрии для доказательства параллельности прямых и плоскостей, в задачах на призмы, пирамиды и сечения. Важно проверять условия применимости каждого признака.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Прямая параллельна плоскости, если не имеет с ней общих точек; плоскости параллельны, если не имеют общих точек.",
    blocks: [
      {
        t: "p",
        text: "Если прямая не лежит в плоскости и параллельна какой-то прямой в этой плоскости, то она параллельна плоскости.",
      },
      {
        t: "p",
        text: "Если две пересекающиеся прямые одной плоскости параллельны другой плоскости, то плоскости параллельны.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Прямая \(a\) не лежит в плоскости \(\alpha\) и параллельна прямой \(b\subset\alpha\). Докажите, что \(a\parallel\alpha\).`,
      steps: [
        {
          text: "Это признак параллельности прямой и плоскости.",
          why: "Условия признака выполнены.",
        },
        {
          text: String.raw`Следовательно, \(a\parallel\alpha\).`,
          why: "Вывод.",
        },
      ],
      answer: String.raw`\(a\parallel\alpha\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Две пересекающиеся прямые плоскости \(\alpha\) параллельны плоскости \(\beta\). Что можно сказать о \(\alpha\) и \(\beta\)?`,
      steps: [
        {
          text: "По признаку параллельности плоскостей они параллельны.",
          why: "Две пересекающиеся прямые одной плоскости параллельны другой.",
        },
      ],
      answer: String.raw`\(\alpha\parallel\beta\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Параллельные плоскости \(\alpha\) и \(\beta\) пересечены плоскостью \(\gamma\). Что можно сказать о линиях пересечения?`,
      steps: [
        {
          text: "По свойству параллельных плоскостей линии пересечения параллельны.",
          why: "Третья плоскость пересекает обе.",
        },
      ],
      answer: "Линии параллельны",
    },
  ],

  problems: [
    {
      id: "stpar-1",
      statement: String.raw`Даны прямые \(a\parallel b\) и \(b\parallel c\). Верно ли, что \(a\parallel c\)?`,
      hints: [
        "Транзитивность параллельности.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "верно", "yes"],
      solution: [
        { t: "p", text: "Две прямые, параллельные третьей, параллельны." },
      ],
    },
    {
      id: "stpar-2",
      statement: String.raw`Прямая \(a\not\subset\alpha\), \(a\parallel b\), \(b\subset\alpha\). Каково расположение \(a\) и \(\alpha\)?`,
      hints: [
        "Признак параллельности прямой и плоскости.",
        String.raw`\(a\parallel\alpha\).`,
      ],
      answer: "Параллельны",
      check: ["параллельны", "a параллельна плоскости", "a∥α"],
      solution: [
        { t: "p", text: "По признаку a параллельна α." },
      ],
    },
    {
      id: "stpar-3",
      statement: String.raw`Прямая \(a\parallel\alpha\), плоскость \(\beta\) проходит через \(a\) и пересекает \(\alpha\) по прямой \(b\). Каково расположение \(a\) и \(b\)?`,
      hints: [
        "Свойство параллельности прямой и плоскости.",
        String.raw`\(a\parallel b\).`,
      ],
      answer: "Параллельны",
      check: ["параллельны", "a∥b"],
      solution: [
        { t: "p", text: "Линия пересечения параллельна a." },
      ],
    },
    {
      id: "stpar-4",
      statement: String.raw`Две пересекающиеся прямые плоскости \(\alpha\) параллельны плоскости \(\beta\). Каково расположение \(\alpha\) и \(\beta\)?`,
      hints: [
        "Признак параллельности плоскостей.",
        String.raw`\(\alpha\parallel\beta\).`,
      ],
      answer: "Параллельны",
      check: ["параллельны", "α∥β"],
      solution: [
        { t: "p", text: "По признаку плоскости параллельны." },
      ],
    },
    {
      id: "stpar-5",
      statement: String.raw`Плоскости \(\alpha\) и \(\beta\) параллельны, плоскость \(\gamma\) пересекает их. Каково расположение линий пересечения?`,
      hints: [
        "Свойство параллельных плоскостей.",
        "Линии параллельны.",
      ],
      answer: "Параллельны",
      check: ["параллельны", "линии параллельны"],
      solution: [
        { t: "p", text: "Линии пересечения параллельны." },
      ],
    },
    {
      id: "stpar-6",
      statement: String.raw`Прямая \(a\subset\alpha\), плоскости \(\alpha\) и \(\beta\) параллельны. Каково расположение \(a\) и \(\beta\)?`,
      hints: [
        "a лежит в плоскости, параллельной β.",
        String.raw`\(a\parallel\beta\).`,
      ],
      answer: "Параллельны",
      check: ["параллельны", "a∥β"],
      solution: [
        { t: "p", text: "Прямая в одной из параллельных плоскостей параллельна другой." },
      ],
    },
    {
      id: "stpar-7",
      statement: String.raw`Верно ли, что две параллельные прямые определяют плоскость?`,
      hints: [
        "Следствие из аксиом.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "верно", "yes"],
      solution: [
        { t: "p", text: "Через две параллельные прямые проходит единственная плоскость." },
      ],
    },
    {
      id: "stpar-8",
      statement: String.raw`Прямая \(a\) параллельна плоскости \(\alpha\). Сколько общих точек у \(a\) и \(\alpha\)?`,
      hints: [
        "Определение параллельности.",
        "Ноль.",
      ],
      answer: "0",
      check: ["0", "ноль", "ни одной"],
      solution: [
        { t: "p", text: "Общих точек нет." },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что прямая, параллельная прямой в плоскости, обязательно лежит в плоскости.",
    "Путают признак и свойство параллельности прямой и плоскости.",
    "Не проверяют, что прямая не лежит в плоскости, при применении признака.",
    "Считают, что две плоскости, не имеющие общих точек, пересекаются по прямой.",
    "Путают параллельные плоскости с перпендикулярными.",
    "Забывают, что для признака параллельности плоскостей нужны две пересекающиеся прямые.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Ситуация", "Условие"],
    rows: [
      ["Параллельные прямые", String.raw`\(a\parallel b,\ b\parallel c\Rightarrow a\parallel c\)`],
      ["Прямая и плоскость", String.raw`\(a\cap\alpha=\varnothing\)`],
      ["Признак", String.raw`\(a\parallel b,\ b\subset\alpha,\ a\not\subset\alpha\Rightarrow a\parallel\alpha\)`],
      ["Свойство", String.raw`\(a\parallel\alpha,\ a\subset\beta,\ \alpha\cap\beta=b\Rightarrow a\parallel b\)`],
      ["Плоскости", String.raw`\(\alpha\cap\beta=\varnothing\)`],
      ["Признак", String.raw`Две пересекающиеся прямые α параллельны β`],
      ["Свойство", String.raw`Линии пересечения параллельных плоскостей параллельны`],
      ["Прямая в плоскости", String.raw`\(a\subset\alpha,\ \alpha\parallel\beta\Rightarrow a\parallel\beta\)`],
    ],
  },

  cards: [
    {
      id: "stpar-card-1",
      front: "Когда прямая параллельна плоскости?",
      back: "Когда она не лежит в плоскости и не имеет с ней общих точек.",
    },
    {
      id: "stpar-card-2",
      front: "Признак параллельности прямой и плоскости?",
      back: "Прямая не лежит в плоскости и параллельна прямой в этой плоскости.",
    },
    {
      id: "stpar-card-3",
      front: "Признак параллельности плоскостей?",
      back: "Две пересекающиеся прямые одной плоскости параллельны другой плоскости.",
    },
  ],

  related: ["math-stereo-axioms", "math-stereo-perpendicular", "math-plan-angles-parallel"],
};
