/* ============================================================
   Тема «Условная вероятность».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-conditional",

  theory: [
    { t: "h", text: "Условная вероятность" },
    {
      t: "definition",
      term: "Условная вероятность",
      text: String.raw`Вероятность события B при условии, что произошло событие A: \(P(B|A)\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(B|A)=\frac{P(A\cap B)}{P(A)}`,
      caption: "Определение условной вероятности",
      variables: String.raw`\(P(A)>0\).`,
      conditions: "Событие A имеет положительную вероятность.",
      example: String.raw`\(P(A)=0{,}5\), \(P(A\cap B)=0{,}2\): \(P(B|A)=0{,}4\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A|B)=\frac{P(A\cap B)}{P(B)}`,
      caption: "Симметричная форма",
      variables: String.raw`\(P(B)>0\).`,
      conditions: "Событие B имеет положительную вероятность.",
      example: String.raw`\(P(B)=0{,}8\), \(P(A\cap B)=0{,}2\): \(P(A|B)=0{,}25\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cap B)=P(A)P(B|A)`,
      caption: "Теорема умножения",
      variables: String.raw`\(P(A)>0\).`,
      conditions: "Для любых событий.",
      example: String.raw`\(P(A)=0{,}6\), \(P(B|A)=0{,}5\): \(P(A\cap B)=0{,}3\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cap B)=P(B)P(A|B)`,
      caption: "Умножение в другой форме",
      variables: String.raw`\(P(B)>0\).`,
      conditions: "Для любых событий.",
      example: String.raw`Позволяет выбирать удобный порядок.`,
    },
    { t: "h", text: "Независимость" },
    {
      t: "definition",
      term: "Независимые события",
      text: String.raw`События A и B независимы, если \(P(B|A)=P(B)\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(B|A)=P(B)`,
      caption: "Критерий независимости",
      variables: String.raw`\(A,B\) — события.`,
      conditions: String.raw`\(P(A)>0\).`,
      example: String.raw`\(P(B)=0{,}4\), \(P(B|A)=0{,}4\): события независимы.`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cap B)=P(A)P(B)`,
      caption: "Независимость через произведение",
      variables: String.raw`\(A,B\) — события.`,
      conditions: "Эквивалентное условие для независимых событий.",
      example: String.raw`\(P(A)=0{,}4\), \(P(B)=0{,}5\): \(P(A\cap B)=0{,}2\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cup B|C)=P(A|C)+P(B|C)-P(A\cap B|C)`,
      caption: "Условная формула сложения",
      variables: String.raw`\(A,B,C\) — события.`,
      conditions: "При условии события C.",
      example: String.raw`Условная вероятность объединения.`,
    },
    {
      t: "formula",
      latex: String.raw`P(\bar A|B)=1-P(A|B)`,
      caption: "Условная вероятность противоположного",
      variables: String.raw`\(A,B\) — события.`,
      conditions: "При условии B.",
      example: String.raw`\(P(A|B)=0{,}3\Rightarrow P(\bar A|B)=0{,}7\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A|B)=1-P(\bar A|B)`,
      caption: "Дополнение при условии",
      variables: String.raw`\(A,B\) — события.`,
      conditions: "При условии B.",
      example: String.raw`\(P(\bar A|B)=0{,}7\Rightarrow P(A|B)=0{,}3\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cap B|C)=P(A|C)P(B|A\cap C)`,
      caption: "Цепная формула",
      variables: String.raw`\(A,B,C\) — события.`,
      conditions: "При условии C.",
      example: String.raw`Последовательное вычисление условной вероятности.`,
    },
    {
      t: "theorem",
      title: "Формула условной вероятности",
      statement: String.raw`\(P(B|A)=P(A\cap B)/P(A)\) при \(P(A)>0\).`,
      conditions: "Событие A имеет положительную вероятность.",
      proof: [
        { t: "p", text: "При наступлении A возможные исходы ограничиваются множеством A." },
        { t: "p", text: "Доля исходов B внутри A равна P(A∩B)/P(A)." },
      ],
    },
    {
      t: "theorem",
      title: "Критерий независимости",
      statement: String.raw`События A и B независимы тогда и только тогда, когда \(P(A\cap B)=P(A)P(B)\).`,
      conditions: String.raw`\(P(A)>0\), \(P(B)>0\).`,
      proof: [
        { t: "p", text: "Если независимы, то P(B|A)=P(B)." },
        { t: "p", text: "По формуле умножения P(A∩B)=P(A)P(B|A)=P(A)P(B)." },
      ],
    },
    {
      t: "theorem",
      title: "Теорема умножения",
      statement: String.raw`\(P(A\cap B)=P(A)P(B|A)\) при \(P(A)>0\).`,
      conditions: "A и B — события.",
      proof: [
        { t: "p", text: "Следует напрямую из определения условной вероятности." },
      ],
    },
    {
      t: "svg",
      title: "Условная вероятность",
      caption: "Вероятность B при условии A — доля пересечения внутри A.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Диаграмма Венна для условной вероятности">
  <g fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2">
    <circle cx="230" cy="160" r="105"/>
    <circle cx="340" cy="160" r="105"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="130" y="155">A</text>
    <text x="430" y="155">B</text>
    <text x="260" y="305">A ∩ B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Условная вероятность используется в задачах на зависимые события, диагностику и последовательные испытания. Важно проверять положительность вероятности условия.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Условная вероятность — это вероятность события B, если уже известно, что произошло A.",
    blocks: [
      {
        t: "p",
        text: "Если P(A) = 0,5 и P(A и B) = 0,2, то P(B|A) = 0,2 / 0,5 = 0,4.",
      },
      {
        t: "p",
        text: "Если знание A не меняет вероятность B, события независимы.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`\(P(A)=0{,}5\), \(P(A\cap B)=0{,}2\). Найдите \(P(B|A)\).`,
      steps: [
        {
          text: String.raw`\(P(B|A)=\frac{P(A\cap B)}{P(A)}\).`,
          why: "Определение условной вероятности.",
        },
        {
          text: String.raw`\(P(B|A)=\frac{0{,}2}{0{,}5}=0{,}4\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}4\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`\(P(A)=0{,}4\), \(P(B)=0{,}5\), \(P(A\cap B)=0{,}2\). Независимы ли события?`,
      steps: [
        {
          text: "Проверяем равенство P(A∩B)=P(A)P(B).",
          why: "Критерий независимости.",
        },
        {
          text: String.raw`\(0{,}2=0{,}4\cdot0{,}5\) — верно.`,
          why: "События независимы.",
        },
      ],
      answer: "Да, независимы",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`\(P(A)=0{,}6\), \(P(B|A)=0{,}5\). Найдите \(P(A\cap B)\).`,
      steps: [
        {
          text: String.raw`\(P(A\cap B)=P(A)P(B|A)\).`,
          why: "Теорема умножения.",
        },
        {
          text: String.raw`\(P(A\cap B)=0{,}3\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}3\)`,
    },
  ],

  problems: [
    {
      id: "probcond-1",
      statement: String.raw`\(P(A)=0{,}5\), \(P(A\cap B)=0{,}2\). Найдите \(P(B|A)\).`,
      hints: [
        String.raw`\(P(B|A)=P(A\cap B)/P(A)\).`,
        String.raw`\(0{,}4\).`,
      ],
      answer: String.raw`\(0{,}4\)`,
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`P(B|A)=0{,}4.` },
      ],
    },
    {
      id: "probcond-2",
      statement: String.raw`\(P(A)=0{,}4\), \(P(B)=0{,}5\), \(P(A\cap B)=0{,}2\). Независимы ли события A и B?`,
      hints: [
        String.raw`Проверьте \(P(A\cap B)=P(A)P(B)\).`,
        "Да, независимы.",
      ],
      answer: "Да",
      check: ["да", "независимы", "yes"],
      solution: [
        { t: "p", text: "0,2 = 0,4 · 0,5, события независимы." },
      ],
    },
    {
      id: "probcond-3",
      statement: String.raw`\(P(A)=0{,}6\), \(P(B|A)=0{,}5\). Найдите \(P(A\cap B)\).`,
      hints: [
        String.raw`\(P(A\cap B)=P(A)P(B|A)\).`,
        String.raw`\(0{,}3\).`,
      ],
      answer: String.raw`\(0{,}3\)`,
      check: ["0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`P(A\cap B)=0{,}3.` },
      ],
    },
    {
      id: "probcond-4",
      statement: String.raw`\(P(A)=0{,}3\), \(P(A\cap B)=0{,}12\). Найдите \(P(B|A)\).`,
      hints: [
        String.raw`\(\frac{0{,}12}{0{,}3}\).`,
        String.raw`\(0{,}4\).`,
      ],
      answer: String.raw`\(0{,}4\)`,
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`P(B|A)=0{,}4.` },
      ],
    },
    {
      id: "probcond-5",
      statement: String.raw`\(P(A)=0{,}5\), \(P(B|A)=0{,}2\). Найдите \(P(A\cap B)\).`,
      hints: [
        String.raw`\(P(A\cap B)=0{,}5\cdot0{,}2\).`,
        String.raw`\(0{,}1\).`,
      ],
      answer: String.raw`\(0{,}1\)`,
      check: ["0.1", "0,1"],
      solution: [
        { t: "formula", latex: String.raw`P(A\cap B)=0{,}1.` },
      ],
    },
    {
      id: "probcond-6",
      statement: String.raw`\(P(A)=0{,}4\), \(P(B)=0{,}8\), события независимы. Найдите \(P(A\cap B)\).`,
      hints: [
        String.raw`\(P(A\cap B)=P(A)P(B)\).`,
        String.raw`\(0{,}32\).`,
      ],
      answer: String.raw`\(0{,}32\)`,
      check: ["0.32", "0,32"],
      solution: [
        { t: "formula", latex: String.raw`P(A\cap B)=0{,}32.` },
      ],
    },
    {
      id: "probcond-7",
      statement: String.raw`\(P(A)=0{,}7\), \(P(B|A)=0{,}3\). Найдите \(P(A\cap B)\).`,
      hints: [
        String.raw`\(0{,}7\cdot0{,}3\).`,
        String.raw`\(0{,}21\).`,
      ],
      answer: String.raw`\(0{,}21\)`,
      check: ["0.21", "0,21"],
      solution: [
        { t: "formula", latex: String.raw`P(A\cap B)=0{,}21.` },
      ],
    },
    {
      id: "probcond-8",
      statement: String.raw`\(P(A)=0{,}6\), \(P(B)=0{,}5\), события независимы. Найдите \(P(A\cap B)\).`,
      hints: [
        String.raw`\(P(A\cap B)=P(A)P(B)\).`,
        String.raw`\(0{,}3\).`,
      ],
      answer: String.raw`\(0{,}3\)`,
      check: ["0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`P(A\cap B)=0{,}3.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают P(B|A) и P(A|B).",
    "Делят на P(A)=0.",
    "Считают, что условная вероятность всегда равна безусловной.",
    "Путают независимость и несовместность событий.",
    "Ошибаются в формуле умножения вероятностей.",
    "Не проверяют, что событие-условие имеет положительную вероятность.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Условная", String.raw`\(P(B|A)=P(A\cap B)/P(A)\)`],
      ["Симметричная", String.raw`\(P(A|B)=P(A\cap B)/P(B)\)`],
      ["Умножение", String.raw`\(P(A\cap B)=P(A)P(B|A)\)`],
      ["Независимость", String.raw`\(P(B|A)=P(B)\)`],
      ["Независимость", String.raw`\(P(A\cap B)=P(A)P(B)\)`],
      ["Условная сумма", String.raw`\(P(A\cup B|C)=P(A|C)+P(B|C)-P(A\cap B|C)\)`],
      ["Противоположное", String.raw`\(P(\bar A|B)=1-P(A|B)\)`],
      ["Цепная", String.raw`\(P(A\cap B|C)=P(A|C)P(B|A\cap C)\)`],
    ],
  },

  cards: [
    {
      id: "probcond-card-1",
      front: "Определение условной вероятности?",
      back: "P(B|A) = P(A∩B) / P(A).",
    },
    {
      id: "probcond-card-2",
      front: "Критерий независимости событий?",
      back: "P(A∩B) = P(A)P(B).",
    },
    {
      id: "probcond-card-3",
      front: "Как найти P(A∩B) через условную вероятность?",
      back: "P(A∩B) = P(A)P(B|A).",
    },
  ],

  related: ["math-prob-theorems", "math-prob-total-bayes", "math-comb-rules"],
};
