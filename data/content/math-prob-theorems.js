/* ============================================================
   Тема «Сложение и умножение вероятностей».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-theorems",

  theory: [
    { t: "h", text: "Сложение вероятностей" },
    {
      t: "definition",
      term: "Несовместные события",
      text: "События, которые не могут произойти одновременно.",
    },
    {
      t: "formula",
      latex: String.raw`P(A\cup B)=P(A)+P(B)`,
      caption: "Сумма несовместных событий",
      variables: String.raw`\(A,B\) — несовместные события.`,
      conditions: String.raw`\(A\cap B=\varnothing\).`,
      example: String.raw`\(P(A)=0{,}3\), \(P(B)=0{,}4\): \(P(A\cup B)=0{,}7\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cup B)=P(A)+P(B)-P(A\cap B)`,
      caption: "Общая формула сложения",
      variables: String.raw`\(A,B\) — любые события.`,
      conditions: "События могут пересекаться.",
      example: String.raw`\(P(A)=0{,}2\), \(P(B)=0{,}4\), \(P(A\cap B)=0{,}1\): \(P(A\cup B)=0{,}5\).`,
    },
    { t: "h", text: "Умножение вероятностей" },
    {
      t: "definition",
      term: "Независимые события",
      text: "События, вероятность каждого из которых не зависит от наступления другого.",
    },
    {
      t: "formula",
      latex: String.raw`P(A\cap B)=P(A)P(B)`,
      caption: "Произведение независимых событий",
      variables: String.raw`\(A,B\) — независимые события.`,
      conditions: "События независимы.",
      example: String.raw`\(P(A)=0{,}3\), \(P(B)=0{,}4\): \(P(A\cap B)=0{,}12\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cap B)=P(A)P(B|A)`,
      caption: "Условная формула",
      variables: String.raw`\(P(B|A)\) — условная вероятность.`,
      conditions: "Для любых событий с P(A) > 0.",
      example: String.raw`При независимости \(P(B|A)=P(B)\).`,
    },
    { t: "h", text: "Противоположное событие" },
    {
      t: "formula",
      latex: String.raw`P(\bar A)=1-P(A)`,
      caption: "Противоположное событие",
      variables: String.raw`\(\bar A\) — событие, противоположное A.`,
      conditions: String.raw`\(A\) и \(\bar A\) образуют полную группу.`,
      example: String.raw`\(P(A)=0{,}4\Rightarrow P(\bar A)=0{,}6\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A)+P(\bar A)=1`,
      caption: "Полная группа",
      variables: String.raw`\(A\) — событие.`,
      conditions: "События противоположны.",
      example: String.raw`\(P=0{,}7\) и \(0{,}3\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cup B)=1-P(\bar A\cap\bar B)`,
      caption: "Хотя бы одно событие",
      variables: String.raw`\(A,B\) — события.`,
      conditions: "Дополнение объединения — пересечение дополнений.",
      example: String.raw`Хотя бы одно из двух событий.`,
    },
    {
      t: "formula",
      latex: String.raw`P(\bar A\cap\bar B)=1-P(A\cup B)`,
      caption: "Ни одно из событий",
      variables: String.raw`\(\bar A,\bar B\) — противоположные события.`,
      conditions: "Следствие предыдущей формулы.",
      example: String.raw`Вероятность, что не произошло ни A, ни B.`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cup B)=1-P(\bar A)P(\bar B)`,
      caption: "Хотя бы одно при независимости",
      variables: String.raw`\(A,B\) — независимые события.`,
      conditions: "Независимость.",
      example: String.raw`\(P(A)=0{,}5\), \(P(B)=0{,}6\): \(1-0{,}5\cdot0{,}4=0{,}8\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cap\bar B)=P(A)-P(A\cap B)`,
      caption: "Событие A без B",
      variables: String.raw`\(A,B\) — события.`,
      conditions: String.raw`\(A\) разбивается на \(A\cap B\) и \(A\cap\bar B\).`,
      example: String.raw`\(P(A)=0{,}5\), \(P(A\cap B)=0{,}2\): \(P(A\cap\bar B)=0{,}3\).`,
    },
    {
      t: "theorem",
      title: "Теорема сложения",
      statement: String.raw`\(P(A\cup B)=P(A)+P(B)-P(A\cap B)\).`,
      conditions: "A и B — любые события.",
      proof: [
        { t: "p", text: "Множества благоприятных исходов объединяются; пересечение учитывается дважды." },
        { t: "p", text: "Поэтому из суммы вероятностей вычитают вероятность пересечения." },
      ],
    },
    {
      t: "theorem",
      title: "Теорема умножения",
      statement: String.raw`Для независимых событий \(P(A\cap B)=P(A)P(B)\).`,
      conditions: "A и B независимы.",
      proof: [
        { t: "p", text: "Вероятность B не зависит от наступления A." },
        { t: "p", text: "Поэтому вероятность совместного наступления равна произведению." },
      ],
    },
    {
      t: "theorem",
      title: "Противоположное событие",
      statement: String.raw`\(P(\bar A)=1-P(A)\).`,
      conditions: String.raw`\(A\) и \(\bar A\) — противоположные события.`,
      proof: [
        { t: "p", text: String.raw`\(A\) и \(\bar A\) несовместны и образуют всё пространство исходов.` },
        { t: "p", text: String.raw`По теореме сложения \(P(A)+P(\bar A)=1\).` },
      ],
    },
    {
      t: "theorem",
      title: "Хотя бы одно событие",
      statement: String.raw`\(P(A\cup B)=1-P(\bar A\cap\bar B)\).`,
      conditions: "A и B — события.",
      proof: [
        { t: "p", text: "Событие «не произошло ни A, ни B» противоположно событию «произошло хотя бы одно»." },
        { t: "p", text: "Дополнение объединения равно пересечению дополнений." },
      ],
    },
    {
      t: "svg",
      title: "Объединение и пересечение событий",
      caption: "Вероятность объединения равна сумме вероятностей минус вероятность пересечения.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Диаграмма Венна">
  <g fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2">
    <circle cx="240" cy="160" r="100"/>
    <circle cx="340" cy="160" r="100"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="150" y="160">A</text>
    <text x="420" y="160">B</text>
    <text x="275" y="300">A ∩ B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Теоремы сложения и умножения применяются в задачах на вероятность. Важно правильно определять несовместность и независимость событий.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Для несовместных событий вероятности складывают, для независимых — перемножают; вероятность противоположного события дополняет до 1.",
    blocks: [
      {
        t: "p",
        text: "Если вероятность дождя 0,3, а независимой прогулки 0,4, то вероятность обоих событий 0,12.",
      },
      {
        t: "p",
        text: "Вероятность хотя бы одного из двух событий удобно считать через противоположное: 1 − P(ни одного).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вероятности двух несовместных событий равны \(0{,}3\) и \(0{,}4\). Найдите вероятность их объединения.`,
      steps: [
        {
          text: "События несовместны, поэтому вероятности складываются.",
          why: "Теорема сложения.",
        },
        {
          text: String.raw`\(P=0{,}7\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}7\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вероятности двух независимых событий равны \(0{,}3\) и \(0{,}4\). Найдите вероятность их совместного наступления.`,
      steps: [
        {
          text: "События независимы, поэтому вероятности перемножаются.",
          why: "Теорема умножения.",
        },
        {
          text: String.raw`\(P=0{,}12\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}12\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вероятность события A равна \(0{,}4\). Найдите вероятность противоположного события.`,
      steps: [
        {
          text: String.raw`\(P(\bar A)=1-P(A)\).`,
          why: "Формула противоположного события.",
        },
        {
          text: String.raw`\(P(\bar A)=0{,}6\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}6\)`,
    },
  ],

  problems: [
    {
      id: "prob2-1",
      statement: String.raw`Вероятности двух несовместных событий равны \(0{,}2\) и \(0{,}5\). Найдите вероятность их объединения.`,
      hints: [
        "Несовместные: складываем.",
        String.raw`\(0{,}7\).`,
      ],
      answer: String.raw`\(0{,}7\)`,
      check: ["0.7", "0,7"],
      solution: [
        { t: "formula", latex: String.raw`P=0{,}7.` },
      ],
    },
    {
      id: "prob2-2",
      statement: String.raw`Вероятности двух независимых событий равны \(0{,}3\) и \(0{,}4\). Найдите вероятность их совместного наступления.`,
      hints: [
        "Независимые: перемножаем.",
        String.raw`\(0{,}12\).`,
      ],
      answer: String.raw`\(0{,}12\)`,
      check: ["0.12", "0,12"],
      solution: [
        { t: "formula", latex: String.raw`P=0{,}12.` },
      ],
    },
    {
      id: "prob2-3",
      statement: String.raw`Вероятность события A равна \(0{,}4\). Найдите вероятность противоположного события.`,
      hints: [
        String.raw`\(1-P(A)\).`,
        String.raw`\(0{,}6\).`,
      ],
      answer: String.raw`\(0{,}6\)`,
      check: ["0.6", "0,6"],
      solution: [
        { t: "formula", latex: String.raw`P(\bar A)=0{,}6.` },
      ],
    },
    {
      id: "prob2-4",
      statement: String.raw`Вероятность события A равна \(0{,}7\). Найдите вероятность противоположного события.`,
      hints: [
        String.raw`\(1-0{,}7\).`,
        String.raw`\(0{,}3\).`,
      ],
      answer: String.raw`\(0{,}3\)`,
      check: ["0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`P(\bar A)=0{,}3.` },
      ],
    },
    {
      id: "prob2-5",
      statement: String.raw`\(P(A)=0{,}2\), \(P(B)=0{,}4\), \(P(A\cap B)=0{,}1\). Найдите \(P(A\cup B)\).`,
      hints: [
        String.raw`\(P(A\cup B)=P(A)+P(B)-P(A\cap B)\).`,
        String.raw`\(0{,}2+0{,}4-0{,}1=0{,}5\).`,
      ],
      answer: String.raw`\(0{,}5\)`,
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`P(A\cup B)=0{,}5.` },
      ],
    },
    {
      id: "prob2-6",
      statement: String.raw`Вероятности двух независимых событий равны \(0{,}5\) и \(0{,}6\). Найдите вероятность их совместного наступления.`,
      hints: [
        "Независимые: перемножаем.",
        String.raw`\(0{,}3\).`,
      ],
      answer: String.raw`\(0{,}3\)`,
      check: ["0.3", "0,3"],
      solution: [
        { t: "formula", latex: String.raw`P=0{,}3.` },
      ],
    },
    {
      id: "prob2-7",
      statement: String.raw`Вероятности двух независимых событий равны \(0{,}5\) и \(0{,}6\). Найдите вероятность того, что наступит хотя бы одно из них.`,
      hints: [
        String.raw`\(1-P(\bar A)P(\bar B)\).`,
        String.raw`\(1-0{,}5\cdot0{,}4=0{,}8\).`,
      ],
      answer: String.raw`\(0{,}8\)`,
      check: ["0.8", "0,8"],
      solution: [
        { t: "formula", latex: String.raw`P=0{,}8.` },
      ],
    },
    {
      id: "prob2-8",
      statement: String.raw`Вероятности двух независимых событий равны \(0{,}8\) и \(0{,}5\). Найдите вероятность их совместного наступления.`,
      hints: [
        "Независимые: перемножаем.",
        String.raw`\(0{,}4\).`,
      ],
      answer: String.raw`\(0{,}4\)`,
      check: ["0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`P=0{,}4.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают вероятности независимых событий вместо умножения.",
    "Перемножают вероятности несовместных событий.",
    "Не проверяют независимость событий.",
    "Забывают вычесть вероятность пересечения в общей формуле сложения.",
    "Считают, что вероятность противоположного события равна P(A), а не 1 − P(A).",
    "Не различают события «хотя бы одно» и «ни одного».",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Ситуация", "Формула"],
    rows: [
      ["Несовместные", String.raw`\(P(A\cup B)=P(A)+P(B)\)`],
      ["Общая сумма", String.raw`\(P(A\cup B)=P(A)+P(B)-P(A\cap B)\)`],
      ["Независимые", String.raw`\(P(A\cap B)=P(A)P(B)\)`],
      ["Общая", String.raw`\(P(A\cap B)=P(A)P(B|A)\)`],
      ["Противоположное", String.raw`\(P(\bar A)=1-P(A)\)`],
      ["Хотя бы одно", String.raw`\(P(A\cup B)=1-P(\bar A\cap\bar B)\)`],
      ["Независимые: хотя бы одно", String.raw`\(1-P(\bar A)P(\bar B)\)`],
      ["A без B", String.raw`\(P(A\cap\bar B)=P(A)-P(A\cap B)\)`],
    ],
  },

  cards: [
    {
      id: "prob2-card-1",
      front: "Два независимых события вместе?",
      back: "P(A) · P(B).",
    },
    {
      id: "prob2-card-2",
      front: "Противоположное событие?",
      back: "1 − P(A).",
    },
    {
      id: "prob2-card-3",
      front: "Формула сложения для любых событий?",
      back: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
    },
  ],

  related: ["math-prob-classical", "math-prob-conditional", "math-comb-rules"],
};
