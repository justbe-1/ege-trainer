/* ============================================================
   Тема «Перестановки, размещения, сочетания».
   Раздел: Комбинаторика (математика).
   ============================================================ */

export default {
  id: "math-comb-arrangements",

  theory: [
    { t: "h", text: "Факториал и перестановки" },
    {
      t: "definition",
      term: "Факториал",
      text: String.raw`Произведение всех натуральных чисел от 1 до n: \(n!=1\cdot2\cdot\ldots\cdot n\).`,
    },
    {
      t: "formula",
      latex: String.raw`0!=1`,
      caption: "Нулевой факториал",
      variables: String.raw`\(0!\) — по определению.`,
      conditions: "Удобно для формул.",
      example: String.raw`\(0!=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`n!=1\cdot2\cdot\ldots\cdot n`,
      caption: "Факториал",
      variables: String.raw`\(n\in\mathbb{N}\).`,
      conditions: String.raw`\(n\ge1\).`,
      example: String.raw`\(4!=24\).`,
    },
    {
      t: "definition",
      term: "Перестановка",
      text: "Расположение всех n элементов в определённом порядке.",
    },
    {
      t: "formula",
      latex: String.raw`P_n=n!`,
      caption: "Число перестановок",
      variables: String.raw`\(n\) — число элементов.`,
      conditions: "Все элементы различны.",
      example: String.raw`\(3! = 6\).`,
    },
    { t: "h", text: "Размещения" },
    {
      t: "definition",
      term: "Размещение",
      text: "Выбор k элементов из n с учётом порядка.",
    },
    {
      t: "formula",
      latex: String.raw`A_n^k=\frac{n!}{(n-k)!}`,
      caption: "Число размещений",
      variables: String.raw`\(n\) — всего элементов, \(k\) — выбираем.`,
      conditions: String.raw`\(0\le k\le n\).`,
      example: String.raw`\(A_4^2=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`A_n^k=n(n-1)\ldots(n-k+1)`,
      caption: "Размещения через произведение",
      variables: String.raw`\(k\) множителей.`,
      conditions: "Последовательный выбор без повторений.",
      example: String.raw`\(A_5^3=5\cdot4\cdot3=60\).`,
    },
    { t: "h", text: "Сочетания" },
    {
      t: "definition",
      term: "Сочетание",
      text: "Выбор k элементов из n без учёта порядка.",
    },
    {
      t: "formula",
      latex: String.raw`C_n^k=\frac{n!}{k!(n-k)!}`,
      caption: "Число сочетаний",
      variables: String.raw`\(n\) — всего, \(k\) — выбираем.`,
      conditions: String.raw`\(0\le k\le n\).`,
      example: String.raw`\(C_5^2=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`C_n^k=\frac{A_n^k}{k!}`,
      caption: "Связь размещений и сочетаний",
      variables: String.raw`\(A_n^k\) — размещения.`,
      conditions: "Каждое сочетание даёт k! перестановок.",
      example: String.raw`\(A_5^2=20\), \(2!=2\): \(C_5^2=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`C_n^k=C_n^{n-k}`,
      caption: "Симметрия сочетаний",
      variables: String.raw`\(k\) — число выбранных.`,
      conditions: "Выбор k элементов равносилен выбору n − k остальных.",
      example: String.raw`\(C_5^2=C_5^3\).`,
    },
    {
      t: "formula",
      latex: String.raw`C_n^0=C_n^n=1`,
      caption: "Крайние значения",
      variables: String.raw`\(n\) — число элементов.`,
      conditions: "Выбрать 0 или все элементы можно одним способом.",
      example: String.raw`\(C_6^0=C_6^6=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`C_n^k+C_n^{k+1}=C_{n+1}^{k+1}`,
      caption: "Рекуррентное свойство",
      variables: String.raw`\(n,k\) — натуральные.`,
      conditions: "Свойство треугольника Паскаля.",
      example: String.raw`\(C_5^2+C_5^3=20=C_6^3\).`,
    },
    {
      t: "theorem",
      title: "Число перестановок",
      statement: String.raw`\(P_n=n!\).`,
      conditions: "Все n элементов различны.",
      proof: [
        { t: "p", text: "На первое место можно поставить любой из n элементов, на второе — любой из n − 1 оставшихся, и так далее." },
        { t: "p", text: "Произведение равно n!." },
      ],
    },
    {
      t: "theorem",
      title: "Число размещений",
      statement: String.raw`\(A_n^k=\frac{n!}{(n-k)!}\).`,
      conditions: "Порядок важен, повторений нет.",
      proof: [
        { t: "p", text: "Выбираем k элементов последовательно: n способов на первое место, n − 1 на второе и т. д." },
        { t: "p", text: "Получаем n(n−1)...(n−k+1) = n!/(n−k)!." },
      ],
    },
    {
      t: "theorem",
      title: "Число сочетаний",
      statement: String.raw`\(C_n^k=\frac{n!}{k!(n-k)!}\).`,
      conditions: "Порядок не важен, повторений нет.",
      proof: [
        { t: "p", text: "Каждое сочетание из k элементов можно упорядочить k! способами." },
        { t: "p", text: "Поэтому A_n^k = C_n^k · k!, откуда C_n^k = A_n^k/k!." },
      ],
    },
    {
      t: "theorem",
      title: "Рекуррентное свойство сочетаний",
      statement: String.raw`\(C_n^k+C_n^{k+1}=C_{n+1}^{k+1}\).`,
      conditions: String.raw`\(0\le k\le n\).`,
      proof: [
        { t: "p", text: "Выбор k + 1 элемента из n + 1 разбивают на два случая: выбран фиксированный элемент или нет." },
        { t: "p", text: "Это даёт сумму C_n^k + C_n^{k+1}." },
      ],
    },
    {
      t: "svg",
      title: "Порядок важен или нет",
      caption: "При выборе k элементов из n: если порядок важен — размещения, если нет — сочетания.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Размещения и сочетания">
  <rect class="flow-box" x="60" y="40" width="180" height="44" rx="12"/>
  <rect class="flow-box" x="60" y="150" width="180" height="44" rx="12"/>
  <rect class="flow-box flow-box-result" x="330" y="40" width="150" height="44" rx="12"/>
  <rect class="flow-box flow-box-result" x="330" y="150" width="150" height="44" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="150" y="67">порядок важен</text>
    <text x="150" y="177">порядок не важен</text>
    <text x="405" y="67">A_n^k</text>
    <text x="405" y="177">C_n^k</text>
  </g>
  <g class="flow-arrow">
    <line x1="240" y1="62" x2="324" y2="62"/>
    <line x1="240" y1="172" x2="324" y2="172"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="328,62 316,57 316,67"/>
    <polygon points="328,172 316,167 316,177"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Перестановки, размещения и сочетания используются в комбинаторике и теории вероятностей. Главное — определить, важен ли порядок и допускаются ли повторения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Порядок важен — размещение, не важен — сочетание; перестановка — это упорядочивание всех элементов.",
    blocks: [
      {
        t: "p",
        text: "3 книги можно расставить 3! = 6 способами. Выбрать 2 из 5 без порядка — C₅² = 10.",
      },
      {
        t: "p",
        text: "Если выбирают председателя и секретаря, порядок важен: A₄² = 12.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Сколькими способами можно расставить 4 книги на полке?",
      steps: [
        {
          text: String.raw`\(P_4=4!\).`,
          why: "Формула перестановок.",
        },
        {
          text: String.raw`\(4!=24\).`,
          why: "Вычисление.",
        },
      ],
      answer: "24",
    },
    {
      title: "Средний пример",
      statement: "Сколькими способами можно выбрать 3 человек из 7?",
      steps: [
        {
          text: String.raw`\(C_7^3\).`,
          why: "Порядок не важен.",
        },
        {
          text: String.raw`\(\frac{7!}{3!4!}=35\).`,
          why: "Формула сочетаний.",
        },
      ],
      answer: "35",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Из 5 человек выбирают председателя и секретаря. Сколькими способами это можно сделать?",
      steps: [
        {
          text: String.raw`\(A_5^2\).`,
          why: "Порядок важен.",
        },
        {
          text: String.raw`\(5\cdot4=20\).`,
          why: "Вычисление.",
        },
      ],
      answer: "20",
    },
  ],

  problems: [
    {
      id: "comba-1",
      statement: "Сколькими способами можно расставить 3 книги на полке?",
      hints: [
        String.raw`\(P_3=3!\).`,
        "Ответ 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`P_3=6.` },
      ],
    },
    {
      id: "comba-2",
      statement: "Сколькими способами можно расставить 4 книги на полке?",
      hints: [
        String.raw`\(4!\).`,
        "Ответ 24.",
      ],
      answer: "24",
      check: ["24"],
      solution: [
        { t: "formula", latex: String.raw`P_4=24.` },
      ],
    },
    {
      id: "comba-3",
      statement: "Сколькими способами можно расставить 5 книг на полке?",
      hints: [
        String.raw`\(5!\).`,
        "Ответ 120.",
      ],
      answer: "120",
      check: ["120"],
      solution: [
        { t: "formula", latex: String.raw`P_5=120.` },
      ],
    },
    {
      id: "comba-4",
      statement: "Сколькими способами можно выбрать 2 человек из 5?",
      hints: [
        String.raw`\(C_5^2\).`,
        String.raw`\(10\).`,
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`C_5^2=10.` },
      ],
    },
    {
      id: "comba-5",
      statement: "Сколькими способами можно выбрать 3 человек из 6?",
      hints: [
        String.raw`\(C_6^3\).`,
        String.raw`\(20\).`,
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`C_6^3=20.` },
      ],
    },
    {
      id: "comba-6",
      statement: "Сколькими способами можно выбрать 3 человек из 7, если порядок важен?",
      hints: [
        String.raw`\(A_7^3\).`,
        String.raw`\(7\cdot6\cdot5=210\).`,
      ],
      answer: "210",
      check: ["210"],
      solution: [
        { t: "formula", latex: String.raw`A_7^3=210.` },
      ],
    },
    {
      id: "comba-7",
      statement: String.raw`Вычислите \(C_8^2\).`,
      hints: [
        String.raw`\(C_n^k=C_n^{n-k}\).`,
        String.raw`\(C_8^2=\frac{8\cdot7}{2}=28\).`,
      ],
      answer: "28",
      check: ["28"],
      solution: [
        { t: "formula", latex: String.raw`C_8^2=28.` },
      ],
    },
    {
      id: "comba-8",
      statement: "Из 4 человек выбирают председателя и его заместителя. Сколькими способами это можно сделать?",
      hints: [
        String.raw`\(A_4^2\).`,
        String.raw`\(4\cdot3=12\).`,
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`A_4^2=12.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают размещения и сочетания, не определяя, важен ли порядок.",
    "Неверно вычисляют факториалы.",
    "Забывают, что 0! = 1.",
    "Считают, что порядок всегда важен.",
    "Ошибаются в делении на k! при переходе от размещений к сочетаниям.",
    "Применяют формулу сочетаний без учёта повторений, если они разрешены.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Понятие", "Формула"],
    rows: [
      ["Факториал", String.raw`\(n!=1\cdot2\cdots n\)`],
      ["Перестановки", String.raw`\(P_n=n!\)`],
      ["Размещения", String.raw`\(A_n^k=\frac{n!}{(n-k)!}\)`],
      ["Размещения", String.raw`\(A_n^k=n(n-1)\cdots(n-k+1)\)`],
      ["Сочетания", String.raw`\(C_n^k=\frac{n!}{k!(n-k)!}\)`],
      ["Связь", String.raw`\(C_n^k=\frac{A_n^k}{k!}\)`],
      ["Симметрия", String.raw`\(C_n^k=C_n^{n-k}\)`],
      ["Крайние", String.raw`\(C_n^0=C_n^n=1\)`],
      ["Рекуррентность", String.raw`\(C_n^k+C_n^{k+1}=C_{n+1}^{k+1}\)`],
    ],
  },

  cards: [
    {
      id: "comba-card-1",
      front: "Число перестановок из n элементов?",
      back: "Pₙ = n!.",
    },
    {
      id: "comba-card-2",
      front: "Число сочетаний Cₙᵏ?",
      back: "n! / (k!(n−k)!).",
    },
    {
      id: "comba-card-3",
      front: "Порядок важен: размещение или сочетание?",
      back: "Размещение.",
    },
  ],

  related: ["math-comb-rules", "math-comb-binomial", "math-prob-classical"],
};
