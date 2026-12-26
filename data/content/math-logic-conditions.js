/* ============================================================
   Тема «Необходимые и достаточные условия».
   Раздел: Логика и множества (математика).
   ============================================================ */

export default {
  id: "math-logic-conditions",

  theory: [
    { t: "h", text: "Необходимость и достаточность" },
    {
      t: "definition",
      term: "Достаточное условие",
      text: String.raw`Условие \(P\) достаточно для \(Q\), если из \(P\) следует \(Q\).`,
    },
    {
      t: "definition",
      term: "Необходимое условие",
      text: String.raw`Условие \(Q\) необходимо для \(P\), если из \(P\) следует \(Q\).`,
    },
    {
      t: "definition",
      term: "Необходимое и достаточное условие",
      text: String.raw`Условие \(P\) необходимо и достаточно для \(Q\), если \(P\Leftrightarrow Q\).`,
    },
    {
      t: "formula",
      latex: String.raw`P\Rightarrow Q`,
      caption: "P достаточно для Q",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Из P следует Q.",
      example: String.raw`\(x>2\Rightarrow x>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`Q\Rightarrow P`,
      caption: "P необходимо для Q",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Из Q следует P.",
      example: String.raw`\(x>0\) необходимо для \(x>2\).`,
    },
    {
      t: "formula",
      latex: String.raw`P\Leftrightarrow Q`,
      caption: "P необходимо и достаточно для Q",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Обе импликации истинны.",
      example: String.raw`\(x^2=4\Leftrightarrow x=\pm2\).`,
    },
    {
      t: "formula",
      latex: String.raw`P\Rightarrow Q\equiv\neg Q\Rightarrow\neg P`,
      caption: "Контрапозиция",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Импликация равносильна контрапозиции.",
      example: String.raw`«если x>2, то x>0» равносильно «если x≤0, то x≤2».`,
    },
    {
      t: "formula",
      latex: String.raw`P\Leftrightarrow Q\equiv(P\Rightarrow Q)\land(Q\Rightarrow P)`,
      caption: "Эквивалентность",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Оба следствия.",
      example: String.raw`Равносильность — это два взаимных следствия.`,
    },
    {
      t: "formula",
      latex: String.raw`x>2\Rightarrow x>0`,
      caption: "Пример достаточного условия",
      variables: String.raw`\(x\) — действительное число.`,
      conditions: "x > 2 достаточно для x > 0.",
      example: String.raw`Из \(x>2\) следует \(x>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2=1\Leftrightarrow x=\pm1`,
      caption: "Пример равносильности",
      variables: String.raw`\(x\) — действительное число.`,
      conditions: "Квадраты равны 1 при x = ±1.",
      example: String.raw`\(x=1\) или \(x=-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`2\mid n\Leftrightarrow2\mid n^2`,
      caption: "Чётность числа и квадрата",
      variables: String.raw`\(n\) — целое число.`,
      conditions: "n чётно тогда и только тогда, когда n² чётно.",
      example: String.raw`\(n=4\): \(4\) и \(16\) чётны.`,
    },
    {
      t: "formula",
      latex: String.raw`x>3\Rightarrow x>1`,
      caption: "Пример достаточного условия",
      variables: String.raw`\(x\) — действительное число.`,
      conditions: "x > 3 достаточно для x > 1.",
      example: String.raw`Из \(x>3\) следует \(x>1\).`,
    },
    {
      t: "formula",
      latex: String.raw`4\mid n\Rightarrow2\mid n`,
      caption: "Делимость на 4 достаточна для чётности",
      variables: String.raw`\(n\) — целое число.`,
      conditions: "Если n делится на 4, то n делится на 2.",
      example: String.raw`\(n=8\): 8 делится на 4 и на 2.`,
    },
    {
      t: "theorem",
      title: "Необходимость и достаточность",
      statement: String.raw`Если \(P\Rightarrow Q\), то \(P\) — достаточное условие для \(Q\), а \(Q\) — необходимое условие для \(P\).`,
      conditions: "Импликация истинна.",
      proof: [
        { t: "p", text: "По определению импликации из P следует Q." },
        { t: "p", text: "Значит, P достаточно, а Q необходимо." },
      ],
    },
    {
      t: "theorem",
      title: "Критерий равносильности",
      statement: String.raw`\(P\Leftrightarrow Q\) тогда и только тогда, когда \(P\Rightarrow Q\) и \(Q\Rightarrow P\).`,
      conditions: "Условия P и Q.",
      proof: [
        { t: "p", text: "Эквивалентность истинна при одинаковых значениях." },
        { t: "p", text: "Это равносильно истинности обеих импликаций." },
      ],
    },
    {
      t: "theorem",
      title: "Контрапозиция",
      statement: String.raw`\(P\Rightarrow Q\equiv\neg Q\Rightarrow\neg P\).`,
      conditions: "Условия P и Q.",
      proof: [
        { t: "p", text: "Импликация ложна только при P истинно, Q ложно." },
        { t: "p", text: "Контрапозиция ложна в том же случае." },
      ],
    },
    {
      t: "svg",
      title: "Достаточное и необходимое условие",
      caption: "Если P входит в Q, то P достаточно для Q, а Q необходимо для P.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Достаточное и необходимое условие">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="280" cy="160" r="120"/>
    <circle cx="280" cy="160" r="60"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="280" y="80">Q</text>
    <text x="280" y="165">P</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Различать необходимость и достаточность важно при формулировке теорем и решении задач с параметром. Импликация и её контрапозиция равносильны, а эквивалентность требует истинности обеих импликаций.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "P достаточно для Q, если из P следует Q. Q необходимо для P, если без Q не может быть P.",
    blocks: [
      {
        t: "p",
        text: "x > 2 достаточно для x > 0: если x больше 2, то оно точно больше 0.",
      },
      {
        t: "p",
        text: "x > 0 необходимо для x > 2: не может быть, чтобы x > 2 и при этом x ≤ 0.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Является ли условие \(x>2\) достаточным для \(x>0\)?`,
      steps: [
        {
          text: String.raw`\(x>2\Rightarrow x>0\).`,
          why: "Импликация.",
        },
        {
          text: "Да, достаточно.",
          why: "Из P следует Q.",
        },
      ],
      answer: "Да",
    },
    {
      title: "Средний пример",
      statement: String.raw`Является ли условие \(x>0\) необходимым для \(x>2\)?`,
      steps: [
        {
          text: String.raw`\(x>2\Rightarrow x>0\).`,
          why: "Импликация.",
        },
        {
          text: "Да, необходимо.",
          why: "Без x > 0 невозможно x > 2.",
        },
      ],
      answer: "Да",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Является ли условие \(x^2=4\) необходимым и достаточным для \(x=\pm2\)?`,
      steps: [
        {
          text: String.raw`\(x^2=4\Leftrightarrow x=\pm2\).`,
          why: "Равносильность.",
        },
        {
          text: "Да, необходимо и достаточно.",
          why: "Обе импликации истинны.",
        },
      ],
      answer: "Да",
    },
  ],

  problems: [
    {
      id: "logiccond-1",
      statement: String.raw`Является ли условие \(x>2\) достаточным для \(x>0\)?`,
      hints: [
        String.raw`\(x>2\Rightarrow x>0\).`,
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Достаточно." },
      ],
    },
    {
      id: "logiccond-2",
      statement: String.raw`Является ли условие \(x>0\) достаточным для \(x>2\)?`,
      hints: [
        "Например, x = 1.",
        "Нет.",
      ],
      answer: "Нет",
      check: ["нет", "no"],
      solution: [
        { t: "p", text: "Нет; x = 1 > 0, но 1 не больше 2." },
      ],
    },
    {
      id: "logiccond-3",
      statement: String.raw`Является ли условие \(x>0\) необходимым для \(x>2\)?`,
      hints: [
        String.raw`\(x>2\Rightarrow x>0\).`,
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Необходимо." },
      ],
    },
    {
      id: "logiccond-4",
      statement: String.raw`Является ли условие \(x>2\) необходимым для \(x>0\)?`,
      hints: [
        "Например, x = 1.",
        "Нет.",
      ],
      answer: "Нет",
      check: ["нет", "no"],
      solution: [
        { t: "p", text: "Нет; x = 1 > 0, но не больше 2." },
      ],
    },
    {
      id: "logiccond-5",
      statement: String.raw`Является ли условие \(x^2=4\) необходимым и достаточным для \(x=\pm2\)?`,
      hints: [
        "Это равносильность.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Необходимо и достаточно." },
      ],
    },
    {
      id: "logiccond-6",
      statement: String.raw`Является ли условие «n чётно» необходимым и достаточным для «n² чётно»?`,
      hints: [
        String.raw`\(2\mid n\Leftrightarrow2\mid n^2\).`,
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Да, для целых n." },
      ],
    },
    {
      id: "logiccond-7",
      statement: String.raw`Является ли условие «n делится на 4» достаточным для «n чётно»?`,
      hints: [
        "Если n делится на 4, то оно делится и на 2.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Да, достаточно, но не необходимо." },
      ],
    },
    {
      id: "logiccond-8",
      statement: String.raw`Каким условием для \(x>1\) является \(x>3\): достаточным или необходимым?`,
      hints: [
        String.raw`\(x>3\Rightarrow x>1\).`,
        "Достаточным.",
      ],
      answer: "Достаточным",
      check: ["достаточным", "достаточное", "достаточно"],
      solution: [
        { t: "p", text: "x > 3 — достаточное условие для x > 1." },
      ],
    },
  ],

  commonMistakes: [
    "Путают необходимое и достаточное условия.",
    "Считают, что достаточное условие обязательно необходимо.",
    "Не проверяют обратное следование.",
    "Считают, что из P⇒Q следует Q⇒P.",
    "Неверно формулируют контрапозицию.",
    "Не учитывают область определения условий.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Термин", "Запись"],
    rows: [
      ["P достаточно для Q", String.raw`\(P\Rightarrow Q\)`],
      ["Q необходимо для P", String.raw`\(P\Rightarrow Q\)`],
      ["P необходимо и достаточно", String.raw`\(P\Leftrightarrow Q\)`],
      ["Контрапозиция", String.raw`\(P\Rightarrow Q\equiv\neg Q\Rightarrow\neg P\)`],
      ["Эквивалентность", String.raw`\((P\Rightarrow Q)\land(Q\Rightarrow P)\)`],
      ["Пример", String.raw`\(x>2\Rightarrow x>0\)`],
      ["Пример", String.raw`\(x^2=4\Leftrightarrow x=\pm2\)`],
      ["Чётность", String.raw`\(2\mid n\Leftrightarrow2\mid n^2\)`],
    ],
  },

  cards: [
    {
      id: "logiccond-card-1",
      front: "Что означает «P достаточно для Q»?",
      back: "Из P следует Q.",
    },
    {
      id: "logiccond-card-2",
      front: "Что означает «Q необходимо для P»?",
      back: "Из P следует Q.",
    },
    {
      id: "logiccond-card-3",
      front: "Что означает «P необходимо и достаточно для Q»?",
      back: "P ⇔ Q.",
    },
  ],

  related: ["math-logic-statements", "math-logic-contradiction", "math-num-properties-proofs"],
};
