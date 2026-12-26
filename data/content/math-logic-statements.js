/* ============================================================
   Тема «Высказывания и логические связки».
   Раздел: Логика и множества (математика).
   ============================================================ */

export default {
  id: "math-logic-statements",

  theory: [
    { t: "h", text: "Высказывания" },
    {
      t: "definition",
      term: "Высказывание",
      text: "Утверждение, о котором можно однозначно сказать, истинно оно или ложно.",
    },
    {
      t: "definition",
      term: "Отрицание",
      text: String.raw`Высказывание \(\neg A\), истинное тогда и только тогда, когда A ложно.`,
    },
    {
      t: "formula",
      latex: String.raw`\neg A`,
      caption: "Отрицание",
      variables: String.raw`\(A\) — высказывание.`,
      conditions: "Истинность меняется на противоположную.",
      example: String.raw`\(\neg(2+2=5)\) истинно.`,
    },
    {
      t: "formula",
      latex: String.raw`\neg\neg A=A`,
      caption: "Двойное отрицание",
      variables: String.raw`\(A\) — высказывание.`,
      conditions: "Двойное отрицание совпадает с исходным.",
      example: String.raw`\(\neg\neg(2+2=4)\) истинно.`,
    },
    { t: "h", text: "Конъюнкция и дизъюнкция" },
    {
      t: "definition",
      term: "Конъюнкция",
      text: String.raw`Высказывание \(A\land B\), истинное только при истинности обоих.`,
    },
    {
      t: "formula",
      latex: String.raw`A\land B`,
      caption: "Конъюнкция",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Истинна, только если A и B истинны.",
      example: String.raw`«2 чётно» и «3 нечётно» — истинно.`,
    },
    {
      t: "definition",
      term: "Дизъюнкция",
      text: String.raw`Высказывание \(A\lor B\), истинное, когда истинно хотя бы одно.`,
    },
    {
      t: "formula",
      latex: String.raw`A\lor B`,
      caption: "Дизъюнкция",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Истинна, если истинно хотя бы одно.",
      example: String.raw`«2 чётно» или «2 нечётно» — истинно.`,
    },
    { t: "h", text: "Импликация и эквивалентность" },
    {
      t: "definition",
      term: "Импликация",
      text: String.raw`Высказывание \(A\Rightarrow B\), ложное только когда A истинно, а B ложно.`,
    },
    {
      t: "formula",
      latex: String.raw`A\Rightarrow B`,
      caption: "Импликация",
      variables: String.raw`\(A\) — условие, \(B\) — следствие.`,
      conditions: "Ложна только при A истинно и B ложно.",
      example: String.raw`«если 2 чётно, то 4 чётно» — истинно.`,
    },
    {
      t: "definition",
      term: "Эквивалентность",
      text: String.raw`Высказывание \(A\Leftrightarrow B\), истинное при одинаковых истинностных значениях.`,
    },
    {
      t: "formula",
      latex: String.raw`A\Leftrightarrow B`,
      caption: "Эквивалентность",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Истинна, когда A и B одинаково истинны или ложны.",
      example: String.raw`«2 чётно» эквивалентно «2 чётно».`,
    },
    { t: "h", text: "Законы логики" },
    {
      t: "formula",
      latex: String.raw`\neg(A\land B)=\neg A\lor\neg B`,
      caption: "Закон де Моргана",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Отрицание конъюнкции.",
      example: String.raw`\(\neg(A\land B)\) равносильно \(\neg A\lor\neg B\).`,
    },
    {
      t: "formula",
      latex: String.raw`\neg(A\lor B)=\neg A\land\neg B`,
      caption: "Закон де Моргана",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Отрицание дизъюнкции.",
      example: String.raw`\(\neg(A\lor B)\) равносильно \(\neg A\land\neg B\).`,
    },
    {
      t: "formula",
      latex: String.raw`A\Rightarrow B=\neg A\lor B`,
      caption: "Импликация через дизъюнкцию",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Равносильное преобразование.",
      example: String.raw`\(A\Rightarrow B\) равносильно \(\neg A\lor B\).`,
    },
    {
      t: "formula",
      latex: String.raw`A\Rightarrow B=\neg B\Rightarrow\neg A`,
      caption: "Контрапозиция",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Импликация равносильна обратной к противоположной.",
      example: String.raw`«если n² чётно, то n чётно» равносильно обратному.`,
    },
    {
      t: "formula",
      latex: String.raw`A\Leftrightarrow B=(A\Rightarrow B)\land(B\Rightarrow A)`,
      caption: "Эквивалентность через импликации",
      variables: String.raw`\(A,B\) — высказывания.`,
      conditions: "Обе импликации должны быть истинны.",
      example: String.raw`Равносильность — это два взаимных следствия.`,
    },
    {
      t: "theorem",
      title: "Законы де Моргана",
      statement: String.raw`\(\neg(A\land B)=\neg A\lor\neg B\), \(\neg(A\lor B)=\neg A\land\neg B\).`,
      conditions: "Любые высказывания A и B.",
      proof: [
        { t: "p", text: "Проверяют все четыре набора истинности A и B." },
        { t: "p", text: "В каждом случае значения совпадают." },
      ],
    },
    {
      t: "theorem",
      title: "Импликация и контрапозиция",
      statement: String.raw`\(A\Rightarrow B=\neg A\lor B=\neg B\Rightarrow\neg A\).`,
      conditions: "Любые высказывания A и B.",
      proof: [
        { t: "p", text: "Импликация ложна только при A истинно, B ложно." },
        { t: "p", text: "Это же условие у контрапозиции." },
      ],
    },
    {
      t: "theorem",
      title: "Эквивалентность",
      statement: String.raw`\(A\Leftrightarrow B=(A\Rightarrow B)\land(B\Rightarrow A)\).`,
      conditions: "Любые высказывания A и B.",
      proof: [
        { t: "p", text: "Эквивалентность означает истинность обоих следствий." },
      ],
    },
    {
      t: "svg",
      title: "Таблица истинности импликации",
      caption: "Импликация A → B ложна только при A = 1 и B = 0.",
      svg: String.raw`<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Таблица истинности импликации">
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <rect x="100" y="40" width="320" height="220"/>
    <line x1="100" y1="84" x2="420" y2="84"/>
    <line x1="100" y1="128" x2="420" y2="128"/>
    <line x1="100" y1="172" x2="420" y2="172"/>
    <line x1="100" y1="216" x2="420" y2="216"/>
    <line x1="207" y1="40" x2="207" y2="260"/>
    <line x1="313" y1="40" x2="313" y2="260"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="153" y="68">A</text><text x="260" y="68">B</text><text x="366" y="68">A → B</text>
    <text x="153" y="112">0</text><text x="260" y="112">0</text><text x="366" y="112">1</text>
    <text x="153" y="156">0</text><text x="260" y="156">1</text><text x="366" y="156">1</text>
    <text x="153" y="200">1</text><text x="260" y="200">0</text><text x="366" y="200">0</text>
    <text x="153" y="244">1</text><text x="260" y="244">1</text><text x="366" y="244">1</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Высказывания и логические связки используются для записи условий, доказательств и решения логических задач. Важно правильно определять истинность составных высказываний.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Высказывание бывает истинным или ложным. Связки «и», «или», «если… то» строят новые высказывания.",
    blocks: [
      {
        t: "p",
        text: "A ∧ B истинно, только если истинны оба; A ∨ B истинно, если истинно хотя бы одно.",
      },
      {
        t: "p",
        text: "Импликация A → B ложна только тогда, когда A истинно, а B ложно.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Истинно ли высказывание 2 + 2 = 4?",
      steps: [
        {
          text: "2 + 2 = 4 — верное равенство.",
          why: "Арифметика.",
        },
        {
          text: "Высказывание истинно.",
          why: "Определение истинности.",
        },
      ],
      answer: "Истинно",
    },
    {
      title: "Средний пример",
      statement: "A — истинно, B — ложно. Каково значение A ∧ B?",
      steps: [
        {
          text: "Конъюнкция истинна только при истинности обоих.",
          why: "Определение.",
        },
        {
          text: "Значит, A ∧ B ложно.",
          why: "B ложно.",
        },
      ],
      answer: "Ложно",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "A — истинно, B — ложно. Каково значение A → B?",
      steps: [
        {
          text: "Импликация ложна только при A истинно, B ложно.",
          why: "Таблица истинности.",
        },
        {
          text: "Значит, A → B ложно.",
          why: "Условие выполнено.",
        },
      ],
      answer: "Ложно",
    },
  ],

  problems: [
    {
      id: "stmt-1",
      statement: "Является ли высказыванием фраза «2 + 2 = 4»?",
      hints: [
        "Можно сказать, истинно или ложно.",
        "Да.",
      ],
      answer: "Да",
      check: ["да", "yes"],
      solution: [
        { t: "p", text: "Это высказывание." },
      ],
    },
    {
      id: "stmt-2",
      statement: "Истинно или ложно высказывание 2 + 2 = 5?",
      hints: [
        "2 + 2 = 4.",
        "Ложно.",
      ],
      answer: "Ложно",
      check: ["ложно", "false"],
      solution: [
        { t: "p", text: "Ложно." },
      ],
    },
    {
      id: "stmt-3",
      statement: "Сформулируйте отрицание высказывания «число чётное».",
      hints: [
        "Отрицание чётности — нечётность.",
        "Число нечётное.",
      ],
      answer: "Число нечётное",
      check: ["нечётное", "нечетное", "число нечётное"],
      solution: [
        { t: "p", text: "Число нечётное." },
      ],
    },
    {
      id: "stmt-4",
      statement: "A — истинно, B — ложно. Каково значение A ∧ B?",
      hints: [
        "Конъюнкция истинна только при истинности обоих.",
        "Ложно.",
      ],
      answer: "Ложно",
      check: ["ложно", "false"],
      solution: [
        { t: "p", text: "Ложно." },
      ],
    },
    {
      id: "stmt-5",
      statement: "A — ложно, B — ложно. Каково значение A ∨ B?",
      hints: [
        "Дизъюнкция истинна, если истинно хотя бы одно.",
        "Ложно.",
      ],
      answer: "Ложно",
      check: ["ложно", "false"],
      solution: [
        { t: "p", text: "Ложно." },
      ],
    },
    {
      id: "stmt-6",
      statement: "A — истинно, B — ложно. Каково значение A → B?",
      hints: [
        "Импликация ложна только в этом случае.",
        "Ложно.",
      ],
      answer: "Ложно",
      check: ["ложно", "false"],
      solution: [
        { t: "p", text: "Ложно." },
      ],
    },
    {
      id: "stmt-7",
      statement: "A — истинно, B — истинно. Каково значение A ↔ B?",
      hints: [
        "Эквивалентность истинна при одинаковых значениях.",
        "Истинно.",
      ],
      answer: "Истинно",
      check: ["истинно", "true"],
      solution: [
        { t: "p", text: "Истинно." },
      ],
    },
    {
      id: "stmt-8",
      statement: String.raw`Чему равносильно \(\neg(A\land B)\)?`,
      hints: [
        "Закон де Моргана.",
        String.raw`\(\neg A\lor\neg B\).`,
      ],
      answer: String.raw`\(\neg A\lor\neg B\)`,
      check: ["¬A∨¬B", "not A or not B", "¬A v ¬B", "!A || !B"],
      solution: [
        { t: "formula", latex: String.raw`\neg(A\land B)=\neg A\lor\neg B.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что импликация ложна при A ложном.",
    "Путают конъюнкцию и дизъюнкцию.",
    "Неверно применяют законы де Моргана.",
    "Считают, что отрицание конъюнкции — это конъюнкция отрицаний.",
    "Путают импликацию и эквивалентность.",
    "Не проверяют все наборы истинности.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Связка", "Запись"],
    rows: [
      ["Отрицание", String.raw`\(\neg A\)`],
      ["Конъюнкция", String.raw`\(A\land B\)`],
      ["Дизъюнкция", String.raw`\(A\lor B\)`],
      ["Импликация", String.raw`\(A\Rightarrow B\)`],
      ["Эквивалентность", String.raw`\(A\Leftrightarrow B\)`],
      ["Де Морган", String.raw`\(\neg(A\land B)=\neg A\lor\neg B\)`],
      ["Де Морган", String.raw`\(\neg(A\lor B)=\neg A\land\neg B\)`],
      ["Импликация", String.raw`\(A\Rightarrow B=\neg A\lor B\)`],
      ["Контрапозиция", String.raw`\(A\Rightarrow B=\neg B\Rightarrow\neg A\)`],
    ],
  },

  cards: [
    {
      id: "stmt-card-1",
      front: "Когда импликация A → B ложна?",
      back: "Только когда A истинно, а B ложно.",
    },
    {
      id: "stmt-card-2",
      front: "Закон де Моргана для конъюнкции?",
      back: "¬(A ∧ B) = ¬A ∨ ¬B.",
    },
    {
      id: "stmt-card-3",
      front: "Что такое эквивалентность?",
      back: "A ↔ B истинно, когда A и B имеют одинаковые значения истинности.",
    },
  ],

  related: ["math-logic-set-operations", "math-logic-conditions", "math-num-properties-proofs"],
};
