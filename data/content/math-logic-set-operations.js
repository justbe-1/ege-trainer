/* ============================================================
   Тема «Множества и операции над ними».
   Раздел: Логика и множества (математика).
   ============================================================ */

export default {
  id: "math-logic-set-operations",

  theory: [
    { t: "h", text: "Множества" },
    {
      t: "definition",
      term: "Множество",
      text: "Совокупность объектов, называемых элементами множества.",
    },
    {
      t: "definition",
      term: "Подмножество",
      text: String.raw`Множество \(A\) является подмножеством \(B\), если каждый элемент \(A\) принадлежит \(B\).`,
    },
    {
      t: "definition",
      term: "Универсум",
      text: String.raw`Множество \(U\), содержащее все рассматриваемые объекты.`,
    },
    { t: "h", text: "Операции над множествами" },
    {
      t: "definition",
      term: "Объединение",
      text: String.raw`Множество \(A\cup B\), состоящее из элементов, принадлежащих хотя бы одному из множеств.`,
    },
    {
      t: "formula",
      latex: String.raw`A\cup B=\{x\mid x\in A\lor x\in B\}`,
      caption: "Объединение",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "Элемент входит хотя бы в одно множество.",
      example: String.raw`\(\{1,2\}\cup\{2,3\}=\{1,2,3\}\).`,
    },
    {
      t: "definition",
      term: "Пересечение",
      text: String.raw`Множество \(A\cap B\), состоящее из общих элементов.`,
    },
    {
      t: "formula",
      latex: String.raw`A\cap B=\{x\mid x\in A\land x\in B\}`,
      caption: "Пересечение",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "Элемент входит в оба множества.",
      example: String.raw`\(\{1,2\}\cap\{2,3\}=\{2\}\).`,
    },
    {
      t: "definition",
      term: "Разность",
      text: String.raw`Множество \(A\setminus B\), состоящее из элементов \(A\), не принадлежащих \(B\).`,
    },
    {
      t: "formula",
      latex: String.raw`A\setminus B=\{x\mid x\in A\land x\notin B\}`,
      caption: "Разность",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "Элементы A, не входящие в B.",
      example: String.raw`\(\{1,2\}\setminus\{2,3\}=\{1\}\).`,
    },
    {
      t: "definition",
      term: "Дополнение",
      text: String.raw`Множество \(\bar A=U\setminus A\), состоящее из элементов универсума, не принадлежащих \(A\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar A=U\setminus A`,
      caption: "Дополнение",
      variables: String.raw`\(U\) — универсум.`,
      conditions: "Все элементы берутся из U.",
      example: String.raw`\(U=\{1,2,3\}\), \(A=\{1\}\): \(\bar A=\{2,3\}\).`,
    },
    { t: "h", text: "Мощность и законы" },
    {
      t: "formula",
      latex: String.raw`|A\cup B|=|A|+|B|-|A\cap B|`,
      caption: "Формула включений-исключений",
      variables: String.raw`\(|A|\) — число элементов.`,
      conditions: "Для двух множеств.",
      example: String.raw`\(3+4-2=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`A\subseteq B\Leftrightarrow A\cap B=A`,
      caption: "Подмножество через пересечение",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "A входит в B.",
      example: String.raw`\(\{1,2\}\subseteq\{1,2,3\}\).`,
    },
    {
      t: "formula",
      latex: String.raw`A\subseteq B\Leftrightarrow A\cup B=B`,
      caption: "Подмножество через объединение",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "A входит в B.",
      example: String.raw`\(\{1,2\}\cup\{1,2,3\}=\{1,2,3\}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\overline{A\cup B}=\bar A\cap\bar B`,
      caption: "Закон де Моргана",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "Дополнение объединения.",
      example: String.raw`Отрицание «A или B» — «не A и не B».`,
    },
    {
      t: "formula",
      latex: String.raw`\overline{A\cap B}=\bar A\cup\bar B`,
      caption: "Закон де Моргана",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "Дополнение пересечения.",
      example: String.raw`Отрицание «A и B» — «не A или не B».`,
    },
    {
      t: "formula",
      latex: String.raw`|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|`,
      caption: "Три множества",
      variables: String.raw`\(A,B,C\) — множества.`,
      conditions: "Формула включений-исключений для трёх множеств.",
      example: String.raw`Учитываются все пересечения.`,
    },
    {
      t: "theorem",
      title: "Объединение и пересечение",
      statement: String.raw`\(A\cup B=\{x\mid x\in A\lor x\in B\}\), \(A\cap B=\{x\mid x\in A\land x\in B\}\).`,
      conditions: "A и B — множества.",
      proof: [
        { t: "p", text: "Элемент объединения принадлежит хотя бы одному множеству." },
        { t: "p", text: "Элемент пересечения принадлежит обоим." },
      ],
    },
    {
      t: "theorem",
      title: "Формула включений-исключений",
      statement: String.raw`\(|A\cup B|=|A|+|B|-|A\cap B|\).`,
      conditions: "Конечные множества.",
      proof: [
        { t: "p", text: "Сумма |A| + |B| считает общие элементы дважды." },
        { t: "p", text: "Вычитание |A ∩ B| даёт верное число." },
      ],
    },
    {
      t: "theorem",
      title: "Законы де Моргана",
      statement: String.raw`\(\overline{A\cup B}=\bar A\cap\bar B\), \(\overline{A\cap B}=\bar A\cup\bar B\).`,
      conditions: "A, B — подмножества U.",
      proof: [
        { t: "p", text: "Элемент не входит в объединение тогда и только тогда, когда не входит ни в одно." },
        { t: "p", text: "Аналогично для пересечения." },
      ],
    },
    {
      t: "svg",
      title: "Объединение и пересечение множеств",
      caption: "Круги A и B; их пересечение — общая часть.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Диаграмма Венна">
  <g fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2">
    <circle cx="230" cy="160" r="105"/>
    <circle cx="340" cy="160" r="105"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18">
    <text x="130" y="155">A</text>
    <text x="430" y="155">B</text>
    <text x="255" y="300">A ∩ B</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Множества и операции над ними используются в логике, вероятности и статистике. Диаграммы Венна помогают наглядно представлять объединение, пересечение и дополнение.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Множество — набор объектов. Объединение — «взять всё», пересечение — «общее».",
    blocks: [
      {
        t: "p",
        text: "Если A = {1, 2, 3} и B = {2, 3, 4}, то A ∪ B = {1, 2, 3, 4}, а A ∩ B = {2, 3}.",
      },
      {
        t: "p",
        text: "Разность A ∖ B — элементы A, которых нет в B.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`\(A=\{1,2,3\}\), \(B=\{2,3,4\}\). Найдите \(A\cup B\).`,
      steps: [
        {
          text: "Берём все элементы обоих множеств без повторений.",
          why: "Определение объединения.",
        },
        {
          text: String.raw`\(A\cup B=\{1,2,3,4\}\).`,
          why: "Результат.",
        },
      ],
      answer: String.raw`\(\{1,2,3,4\}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`\(|A|=3\), \(|B|=4\), \(|A\cap B|=2\). Найдите \(|A\cup B|\).`,
      steps: [
        {
          text: String.raw`\(|A\cup B|=|A|+|B|-|A\cap B|\).`,
          why: "Формула включений-исключений.",
        },
        {
          text: String.raw`\(3+4-2=5\).`,
          why: "Вычисление.",
        },
      ],
      answer: "5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`\(U=\{1,2,\ldots,10\}\), \(A=\{1,2,3,4\}\). Найдите \(\bar A\).`,
      steps: [
        {
          text: "Дополнение — элементы U, не входящие в A.",
          why: "Определение.",
        },
        {
          text: String.raw`\(\bar A=\{5,6,7,8,9,10\}\).`,
          why: "Результат.",
        },
      ],
      answer: String.raw`\(\{5,6,7,8,9,10\}\)`,
    },
  ],

  problems: [
    {
      id: "setops-1",
      statement: String.raw`\(A=\{1,2,3\}\), \(B=\{2,3,4\}\). Найдите \(A\cup B\).`,
      hints: [
        "Все элементы без повторений.",
        "Ответ {1, 2, 3, 4}.",
      ],
      answer: String.raw`\(\{1,2,3,4\}\)`,
      check: ["{1,2,3,4}", "1,2,3,4", "{1;2;3;4}"],
      solution: [
        { t: "formula", latex: String.raw`A\cup B=\{1,2,3,4\}.` },
      ],
    },
    {
      id: "setops-2",
      statement: String.raw`\(A=\{1,2,3\}\), \(B=\{2,3,4\}\). Найдите \(A\cap B\).`,
      hints: [
        "Общие элементы.",
        "Ответ {2, 3}.",
      ],
      answer: String.raw`\(\{2,3\}\)`,
      check: ["{2,3}", "2,3", "{2;3}"],
      solution: [
        { t: "formula", latex: String.raw`A\cap B=\{2,3\}.` },
      ],
    },
    {
      id: "setops-3",
      statement: String.raw`\(A=\{1,2,3\}\), \(B=\{2,3,4\}\). Найдите \(A\setminus B\).`,
      hints: [
        "Элементы A, которых нет в B.",
        "Ответ {1}.",
      ],
      answer: String.raw`\(\{1\}\)`,
      check: ["{1}", "1"],
      solution: [
        { t: "formula", latex: String.raw`A\setminus B=\{1\}.` },
      ],
    },
    {
      id: "setops-4",
      statement: String.raw`\(|A|=3\), \(|B|=4\), \(|A\cap B|=2\). Найдите \(|A\cup B|\).`,
      hints: [
        String.raw`\(|A|+|B|-|A\cap B|\).`,
        "Ответ 5.",
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`|A\cup B|=5.` },
      ],
    },
    {
      id: "setops-5",
      statement: String.raw`\(U=\{1,2,\ldots,10\}\), \(A=\{1,2,3,4\}\). Найдите \(\bar A\).`,
      hints: [
        "Элементы U, не входящие в A.",
        "Ответ {5, 6, 7, 8, 9, 10}.",
      ],
      answer: String.raw`\(\{5,6,7,8,9,10\}\)`,
      check: ["{5,6,7,8,9,10}", "5,6,7,8,9,10", "{5;6;7;8;9;10}"],
      solution: [
        { t: "formula", latex: String.raw`\bar A=\{5,6,7,8,9,10\}.` },
      ],
    },
    {
      id: "setops-6",
      statement: String.raw`\(A=\{1,2\}\), \(B=\{2,3\}\). Верно ли, что \(A\subseteq B\)?`,
      hints: [
        "Каждый ли элемент A есть в B?",
        "Нет: 1 не входит в B.",
      ],
      answer: "Нет",
      check: ["нет", "no"],
      solution: [
        { t: "p", text: "1 ∉ B, поэтому A не является подмножеством B." },
      ],
    },
    {
      id: "setops-7",
      statement: String.raw`\(|A|=5\), \(|B|=7\), \(|A\cup B|=10\). Найдите \(|A\cap B|\).`,
      hints: [
        String.raw`\(|A\cap B|=|A|+|B|-|A\cup B|\).`,
        String.raw`\(5+7-10=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`|A\cap B|=2.` },
      ],
    },
    {
      id: "setops-8",
      statement: String.raw`Чему равно \(\overline{A\cup B}\)?`,
      hints: [
        "Закон де Моргана.",
        String.raw`\(\bar A\cap\bar B\).`,
      ],
      answer: String.raw`\(\bar A\cap\bar B\)`,
      check: ["¬A∩¬B", "Abar ∩ Bbar", "not A and not B", "A'∩B'"],
      solution: [
        { t: "formula", latex: String.raw`\overline{A\cup B}=\bar A\cap\bar B.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что в объединении элементы не повторяются.",
    "Путают объединение и пересечение.",
    "Считают разность A ∖ B равной B ∖ A.",
    "Не учитывают универсум при дополнении.",
    "Ошибаются в формуле включений-исключений.",
    "Неверно применяют законы де Моргана.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Операция", "Обозначение"],
    rows: [
      ["Объединение", String.raw`\(A\cup B\)`],
      ["Пересечение", String.raw`\(A\cap B\)`],
      ["Разность", String.raw`\(A\setminus B\)`],
      ["Дополнение", String.raw`\(\bar A=U\setminus A\)`],
      ["Мощность объединения", String.raw`\(|A|+|B|-|A\cap B|\)`],
      ["Подмножество", String.raw`\(A\subseteq B\)`],
      ["Де Морган", String.raw`\(\overline{A\cup B}=\bar A\cap\bar B\)`],
      ["Де Морган", String.raw`\(\overline{A\cap B}=\bar A\cup\bar B\)`],
    ],
  },

  cards: [
    {
      id: "setops-card-1",
      front: "Что такое A ∪ B?",
      back: "Элементы, принадлежащие хотя бы одному из множеств A и B.",
    },
    {
      id: "setops-card-2",
      front: "Что такое A ∩ B?",
      back: "Общие элементы множеств A и B.",
    },
    {
      id: "setops-card-3",
      front: "Формула включений-исключений?",
      back: "|A ∪ B| = |A| + |B| − |A ∩ B|.",
    },
  ],

  related: ["math-logic-statements", "math-logic-conditions", "math-prob-classical"],
};
