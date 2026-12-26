/* ============================================================
   Тема «Доказательство от противного».
   Раздел: Логика и множества (математика).
   ============================================================ */

export default {
  id: "math-logic-contradiction",

  theory: [
    { t: "h", text: "Метод от противного" },
    {
      t: "definition",
      term: "Метод от противного",
      text: "Способ доказательства, при котором предполагают отрицание утверждения и приходят к противоречию.",
    },
    {
      t: "definition",
      term: "Противоречие",
      text: "Одновременная истинность утверждения и его отрицания.",
    },
    {
      t: "definition",
      term: "Закон исключённого третьего",
      text: String.raw`Из двух утверждений \(P\) и \(\neg P\) одно обязательно истинно.`,
    },
    {
      t: "formula",
      latex: String.raw`P\Rightarrow Q`,
      caption: "Доказываемое утверждение",
      variables: String.raw`\(P\) — условие, \(Q\) — заключение.`,
      conditions: "Импликация.",
      example: String.raw`«если n² чётно, то n чётно».`,
    },
    {
      t: "formula",
      latex: String.raw`P\land\neg Q`,
      caption: "Предположение для противоречия",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Предполагают условие и отрицание заключения.",
      example: String.raw`n чётно? Нет, предполагают n нечётно.`,
    },
    {
      t: "formula",
      latex: String.raw`C\land\neg C`,
      caption: "Противоречие",
      variables: String.raw`\(C\) — некоторое утверждение.`,
      conditions: "Пришли к противоречию.",
      example: String.raw`Число одновременно чётно и нечётно.`,
    },
    {
      t: "formula",
      latex: String.raw`\neg Q\Rightarrow\neg P`,
      caption: "Контрапозиция",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Равносильно P ⇒ Q.",
      example: String.raw`«если n нечётно, то n² нечётно».`,
    },
    {
      t: "formula",
      latex: String.raw`P\lor\neg P`,
      caption: "Закон исключённого третьего",
      variables: String.raw`\(P\) — высказывание.`,
      conditions: "Одно из двух должно быть истинно.",
      example: String.raw`Либо n чётно, либо n нечётно.`,
    },
    {
      t: "formula",
      latex: String.raw`\neg(P\Rightarrow Q)\equiv P\land\neg Q`,
      caption: "Отрицание импликации",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Импликация ложна только при P истинно, Q ложно.",
      example: String.raw`Отрицание «если A, то B» — «A и не B».`,
    },
    {
      t: "formula",
      latex: String.raw`P\Rightarrow Q\equiv\neg Q\Rightarrow\neg P`,
      caption: "Равносильность",
      variables: String.raw`\(P,Q\) — условия.`,
      conditions: "Импликация и контрапозиция.",
      example: String.raw`Доказывают контрапозицию вместо исходной импликации.`,
    },
    {
      t: "formula",
      latex: String.raw`(\neg P\Rightarrow C\land\neg C)\Rightarrow P`,
      caption: "Схема доказательства от противного",
      variables: String.raw`\(C\) — некоторое утверждение.`,
      conditions: "Отрицание P приводит к противоречию.",
      example: String.raw`Если ¬P невозможно, то P истинно.`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt2=\frac pq`,
      caption: "Предположение для √2",
      variables: String.raw`\(p,q\) — целые, взаимно простые.`,
      conditions: "Предположение от противного.",
      example: String.raw`Приводит к противоречию.`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt2\notin\mathbb{Q}`,
      caption: "Иррациональность √2",
      variables: String.raw`\(\mathbb{Q}\) — множество рациональных чисел.`,
      conditions: "Доказывается от противного.",
      example: String.raw`√2 нельзя представить дробью.`,
    },
    {
      t: "theorem",
      title: "Логическая схема метода",
      statement: String.raw`Чтобы доказать \(P\Rightarrow Q\), предполагают \(P\land\neg Q\) и приходят к противоречию.`,
      conditions: "Закон исключённого третьего.",
      proof: [
        { t: "p", text: "Если из P и ¬Q следует противоречие, то ¬Q невозможно при P." },
        { t: "p", text: "Значит, при P истинно Q." },
      ],
    },
    {
      t: "theorem",
      title: "Связь с контрапозицией",
      statement: String.raw`\(P\Rightarrow Q\equiv\neg Q\Rightarrow\neg P\).`,
      conditions: "Любые высказывания P, Q.",
      proof: [
        { t: "p", text: "Обе импликации ложны только при P истинно и Q ложно." },
      ],
    },
    {
      t: "theorem",
      title: "Иррациональность √2",
      statement: String.raw`\(\sqrt2\) не является рациональным числом.`,
      conditions: String.raw`\(\sqrt2\) — положительный корень из 2.`,
      proof: [
        { t: "p", text: String.raw`Предположим, что \(\sqrt2=p/q\) — несократимая дробь.` },
        { t: "p", text: String.raw`Тогда \(2q^2=p^2\), значит, p чётно: p=2r.` },
        { t: "p", text: String.raw`Подстановка даёт \(q^2=2r^2\), значит, q тоже чётно — противоречие с несократимостью.` },
      ],
    },
    {
      t: "svg",
      title: "Схема доказательства от противного",
      caption: "Предположение об отрицании приводит к противоречию, значит, утверждение истинно.",
      svg: String.raw`<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема доказательства от противного">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="40" y="40" width="150" height="60" rx="10"/>
    <rect x="230" y="120" width="150" height="60" rx="10"/>
    <rect x="420" y="40" width="100" height="60" rx="10"/>
    <line x1="190" y1="70" x2="230" y2="140"/>
    <line x1="380" y1="150" x2="420" y2="80"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="115" y="75">P и ¬Q</text>
    <text x="305" y="155">Противоречие</text>
    <text x="470" y="75">Q</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Метод от противного применяется, когда прямое доказательство затруднено. Важно корректно сформулировать отрицание и получить явное противоречие.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чтобы доказать утверждение, временно предполагают, что оно неверно, и показывают, что это невозможно.",
    blocks: [
      {
        t: "p",
        text: "Если предположить, что n нечётно, а n² чётно, получается противоречие.",
      },
      {
        t: "p",
        text: "Если из отрицания следует невозможная ситуация, отрицание неверно, а утверждение истинно.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Докажите, что если n² чётно, то n чётно.",
      steps: [
        {
          text: "Предположим, что n нечётно.",
          why: "Отрицание заключения.",
        },
        {
          text: "Тогда n = 2k + 1, n² — нечётно, противоречие.",
          why: "Противоречие с условием.",
        },
      ],
      answer: "Доказано",
    },
    {
      title: "Средний пример",
      statement: "Докажите, что √2 — иррациональное число.",
      steps: [
        {
          text: "Предположим, что √2 = p/q — несократимая дробь.",
          why: "Отрицание утверждения.",
        },
        {
          text: "Тогда 2q² = p², откуда p и q чётны — противоречие.",
          why: "Несократимость дроби.",
        },
      ],
      answer: "Доказано",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Докажите, что если a + b > 10, то хотя бы одно из чисел a и b больше 5.",
      steps: [
        {
          text: "Предположим, что a ≤ 5 и b ≤ 5.",
          why: "Отрицание заключения.",
        },
        {
          text: "Тогда a + b ≤ 10 — противоречие.",
          why: "Противоречие с условием.",
        },
      ],
      answer: "Доказано",
    },
  ],

  problems: [
    {
      id: "contra-1",
      statement: String.raw`Что предполагают при доказательстве от противного утверждения \(P\Rightarrow Q\)?`,
      hints: [
        "Условие P и отрицание Q.",
        String.raw`\(P\) и \(\neg Q\).`,
      ],
      answer: String.raw`\(P\) и \(\neg Q\)`,
      check: ["P и ¬Q", "P и не Q", "P and not Q", "P и Q'"],
      solution: [
        { t: "p", text: "Предполагают P и ¬Q." },
      ],
    },
    {
      id: "contra-2",
      statement: String.raw`Является ли \(\sqrt2\) рациональным числом?`,
      hints: [
        "√2 иррационально.",
        "Нет.",
      ],
      answer: "Нет",
      check: ["нет", "no"],
      solution: [
        { t: "p", text: "√2 иррационально." },
      ],
    },
    {
      id: "contra-3",
      statement: "Верно ли, что если a + b > 10, то хотя бы одно из чисел a и b больше 5?",
      hints: [
        "Если оба ≤ 5, сумма ≤ 10.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Верно." },
      ],
    },
    {
      id: "contra-4",
      statement: "Верно ли, что если n² нечётно, то n нечётно?",
      hints: [
        "Обратное утверждение к чётности.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Верно." },
      ],
    },
    {
      id: "contra-5",
      statement: "Может ли простое число быть чётным?",
      hints: [
        "Число 2.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "2 — чётное простое число." },
      ],
    },
    {
      id: "contra-6",
      statement: "Верно ли, что если ab = 0, то a = 0 или b = 0?",
      hints: [
        "Если оба не нули, произведение не ноль.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Верно." },
      ],
    },
    {
      id: "contra-7",
      statement: "Какое предположение делают при доказательстве от противного утверждения: если a + b > 10, то a > 5 или b > 5?",
      hints: [
        "Отрицание: a ≤ 5 и b ≤ 5.",
        "a ≤ 5 и b ≤ 5.",
      ],
      answer: "a ≤ 5 и b ≤ 5",
      check: ["a<=5 и b<=5", "a≤5 и b≤5", "a<=5 and b<=5"],
      solution: [
        { t: "p", text: "Предполагают a ≤ 5 и b ≤ 5." },
      ],
    },
    {
      id: "contra-8",
      statement: "Что предполагают при доказательстве от противного утверждения «если n² чётно, то n чётно»?",
      hints: [
        "Отрицание заключения.",
        "n нечётно.",
      ],
      answer: "n нечётно",
      check: ["n нечётно", "n нечетно", "n чётно? нет"],
      solution: [
        { t: "p", text: "Предполагают, что n нечётно, а n² чётно." },
      ],
    },
  ],

  commonMistakes: [
    "Неверно формулируют отрицание утверждения.",
    "В предположении используют не отрицание заключения, а отрицание условия.",
    "Не приходят к явному противоречию.",
    "Считают, что доказательство от противного доказывает только частный случай.",
    "Путают противоположное утверждение и обратное.",
    "Не учитывают область определения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Запись"],
    rows: [
      ["Утверждение", String.raw`\(P\Rightarrow Q\)`],
      ["Предположение", String.raw`\(P\land\neg Q\)`],
      ["Противоречие", String.raw`\(C\land\neg C\)`],
      ["Контрапозиция", String.raw`$\neg Q\Rightarrow\neg P$`],
      ["Импликация", String.raw`\(P\lor\neg P\)`],
      ["Отрицание импликации", String.raw`\(\neg(P\Rightarrow Q)=P\land\neg Q\)`],
      ["√2", String.raw`\(\sqrt2\notin\mathbb{Q}\)`],
    ],
  },

  cards: [
    {
      id: "contra-card-1",
      front: "Какова схема доказательства от противного?",
      back: "Предположить P и ¬Q и прийти к противоречию.",
    },
    {
      id: "contra-card-2",
      front: "Является ли √2 рациональным?",
      back: "Нет, √2 иррационально.",
    },
    {
      id: "contra-card-3",
      front: "Что такое закон исключённого третьего?",
      back: "P или ¬P — одно из них истинно.",
    },
  ],

  related: ["math-logic-conditions", "math-num-properties-proofs", "math-logic-induction"],
};
