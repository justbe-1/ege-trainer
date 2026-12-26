/* ============================================================
   Тема «Формула полной вероятности и формула Байеса».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-total-bayes",

  theory: [
    { t: "h", text: "Полная группа событий" },
    {
      t: "definition",
      term: "Полная группа событий",
      text: "Набор попарно несовместных событий, объединение которых совпадает со всем пространством исходов.",
    },
    {
      t: "definition",
      term: "Гипотеза",
      text: "Событие из полной группы, вероятность которого рассматривается до наблюдения результата.",
    },
    {
      t: "formula",
      latex: String.raw`H_i\cap H_j=\varnothing,\quad i\ne j`,
      caption: "Попарная несовместность",
      variables: String.raw`\(H_i,H_j\) — гипотезы.`,
      conditions: "Гипотезы образуют полную группу.",
      example: String.raw`Два цеха, производящие детали.`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_{i=1}^{n}P(H_i)=1`,
      caption: "Сумма вероятностей гипотез",
      variables: String.raw`\(H_i\) — полная группа.`,
      conditions: "Гипотезы образуют полную группу.",
      example: String.raw`\(P(H_1)=0{,}6\), \(P(H_2)=0{,}4\).`,
    },
    { t: "h", text: "Формула полной вероятности" },
    {
      t: "formula",
      latex: String.raw`P(A)=\sum_{i=1}^{n}P(H_i)P(A|H_i)`,
      caption: "Формула полной вероятности",
      variables: String.raw`\(H_i\) — полная группа, \(A\) — событие.`,
      conditions: "Гипотезы образуют полную группу.",
      example: String.raw`\(0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}032\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A)=P(H)P(A|H)+P(\bar H)P(A|\bar H)`,
      caption: "Две гипотезы",
      variables: String.raw`\(H,\bar H\) — полная группа.`,
      conditions: "Разбиение на две гипотезы.",
      example: String.raw`\(0{,}3\cdot0{,}1+0{,}7\cdot0{,}2=0{,}17\).`,
    },
    { t: "h", text: "Формула Байеса" },
    {
      t: "formula",
      latex: String.raw`P(H_i|A)=\frac{P(H_i)P(A|H_i)}{P(A)}`,
      caption: "Формула Байеса",
      variables: String.raw`\(P(A)\) — полная вероятность.`,
      conditions: String.raw`\(P(A)>0\).`,
      example: String.raw`\(P(H_1|A)=0{,}012/0{,}032=0{,}375\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(H_i|A)=\frac{P(H_i)P(A|H_i)}{\sum_jP(H_j)P(A|H_j)}`,
      caption: "Формула Байеса с подстановкой",
      variables: String.raw`\(H_j\) — гипотезы полной группы.`,
      conditions: String.raw`\(P(A)>0\).`,
      example: String.raw`Удобно для прямого вычисления.`,
    },
    {
      t: "formula",
      latex: String.raw`P(H|A)=\frac{P(H)P(A|H)}{P(H)P(A|H)+P(\bar H)P(A|\bar H)}`,
      caption: "Формула Байеса для двух гипотез",
      variables: String.raw`\(H,\bar H\) — полная группа.`,
      conditions: String.raw`\(P(A)>0\).`,
      example: String.raw`\(P(H|A)=\frac{0{,}2}{0{,}2+0{,}1}=\frac23\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(H_i|A)}{P(H_j|A)}=\frac{P(H_i)}{P(H_j)}\cdot\frac{P(A|H_i)}{P(A|H_j)}`,
      caption: "Отношение шансов",
      variables: String.raw`\(H_i,H_j\) — гипотезы.`,
      conditions: String.raw`\(P(A)>0\), \(P(H_j)>0\).`,
      example: String.raw`Апостериорные шансы пропорциональны правдоподобиям.`,
    },
    {
      t: "formula",
      latex: String.raw`P(\bar H|A)=1-P(H|A)`,
      caption: "Дополнительная гипотеза",
      variables: String.raw`\(H,\bar H\) — полная группа.`,
      conditions: "Для двух гипотез.",
      example: String.raw`Если \(P(H|A)=0{,}375\), то \(P(\bar H|A)=0{,}625\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_iP(H_i|A)=1`,
      caption: "Сумма апостериорных вероятностей",
      variables: String.raw`\(H_i\) — полная группа.`,
      conditions: "После наблюдения события A.",
      example: String.raw`Условные вероятности гипотез в сумме дают 1.`,
    },
    {
      t: "theorem",
      title: "Формула полной вероятности",
      statement: String.raw`\(P(A)=\sum_iP(H_i)P(A|H_i)\).`,
      conditions: "Гипотезы образуют полную группу.",
      proof: [
        { t: "p", text: "Событие A разбивается на несовместные части A∩H_i." },
        { t: "p", text: "По теореме сложения и умножения получаем сумму P(H_i)P(A|H_i)." },
      ],
    },
    {
      t: "theorem",
      title: "Формула Байеса",
      statement: String.raw`\(P(H_i|A)=\frac{P(H_i)P(A|H_i)}{P(A)}\).`,
      conditions: String.raw`\(P(A)>0\).`,
      proof: [
        { t: "p", text: "По определению условной вероятности P(H_i|A)=P(H_i∩A)/P(A)." },
        { t: "p", text: "Числитель равен P(H_i)P(A|H_i) по теореме умножения." },
      ],
    },
    {
      t: "theorem",
      title: "Сумма апостериорных вероятностей",
      statement: String.raw`\(\sum_iP(H_i|A)=1\).`,
      conditions: "Полная группа гипотез.",
      proof: [
        { t: "p", text: "События H_i∩A образуют разбиение A." },
        { t: "p", text: "Их вероятности в сумме дают P(A), поэтому после деления на P(A) получаем 1." },
      ],
    },
    {
      t: "svg",
      title: "Дерево гипотез",
      caption: "Полная вероятность учитывает все ветви через гипотезы H₁ и H₂.",
      svg: String.raw`<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Дерево гипотез">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="280" y1="40" x2="170" y2="130"/>
    <line x1="280" y1="40" x2="390" y2="130"/>
    <line x1="170" y1="130" x2="110" y2="230"/>
    <line x1="170" y1="130" x2="230" y2="230"/>
    <line x1="390" y1="130" x2="330" y2="230"/>
    <line x1="390" y1="130" x2="450" y2="230"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="150" y="125">H₁</text>
    <text x="400" y="125">H₂</text>
    <text x="80" y="250">A</text>
    <text x="225" y="250">¬A</text>
    <text x="300" y="250">A</text>
    <text x="445" y="250">¬A</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Формулы полной вероятности и Байеса применяются в задачах на диагностику, контроль качества и переоценку гипотез. Важно правильно выделить полную группу событий.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Полная вероятность — сумма вероятностей всех сценариев; формула Байеса пересчитывает вероятность гипотезы после наблюдения события.",
    blocks: [
      {
        t: "p",
        text: "Если деталь поступает из двух цехов, вероятность брака — сумма долей брака каждого цеха с учётом доли продукции.",
      },
      {
        t: "p",
        text: "Формула Байеса отвечает на вопрос: какова вероятность, что бракованная деталь из первого цеха.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Деталь производится в цехе 1 с вероятностью \(0{,}6\) (брак \(0{,}02\)) и в цехе 2 с вероятностью \(0{,}4\) (брак \(0{,}05\)). Найдите вероятность брака.`,
      steps: [
        {
          text: String.raw`\(P(A)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05\).`,
          why: "Формула полной вероятности.",
        },
        {
          text: String.raw`\(P(A)=0{,}032\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}032\)`,
    },
    {
      title: "Средний пример",
      statement: "В условиях предыдущей задачи деталь оказалась бракованной. Найдите вероятность того, что она изготовлена в цехе 1.",
      steps: [
        {
          text: String.raw`\(P(H_1|A)=\frac{0{,}6\cdot0{,}02}{0{,}032}\).`,
          why: "Формула Байеса.",
        },
        {
          text: String.raw`\(P(H_1|A)=0{,}375\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}375\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`\(P(H_1)=0{,}4\), \(P(A|H_1)=0{,}1\); \(P(H_2)=0{,}6\), \(P(A|H_2)=0{,}2\). Найдите \(P(A)\).`,
      steps: [
        {
          text: String.raw`\(P(A)=0{,}4\cdot0{,}1+0{,}6\cdot0{,}2\).`,
          why: "Формула полной вероятности.",
        },
        {
          text: String.raw`\(P(A)=0{,}16\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}16\)`,
    },
  ],

  problems: [
    {
      id: "bayes-1",
      statement: String.raw`Деталь производится в цехе 1 с вероятностью \(0{,}6\) (брак \(0{,}02\)) и в цехе 2 с вероятностью \(0{,}4\) (брак \(0{,}05\)). Найдите вероятность брака.`,
      hints: [
        String.raw`\(P(A)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05\).`,
        String.raw`\(0{,}032\).`,
      ],
      answer: String.raw`\(0{,}032\)`,
      check: ["0.032", "0,032"],
      solution: [
        { t: "formula", latex: String.raw`P(A)=0{,}032.` },
      ],
    },
    {
      id: "bayes-2",
      statement: String.raw`В условиях предыдущей задачи деталь оказалась бракованной. Найдите вероятность того, что она изготовлена в цехе 1.`,
      hints: [
        "Формула Байеса.",
        String.raw`\(\frac{0{,}012}{0{,}032}=0{,}375\).`,
      ],
      answer: String.raw`\(0{,}375\)`,
      check: ["0.375", "0,375", "3/8"],
      solution: [
        { t: "formula", latex: String.raw`P(H_1|A)=0{,}375.` },
      ],
    },
    {
      id: "bayes-3",
      statement: String.raw`\(P(H_1)=0{,}3\), \(P(A|H_1)=0{,}1\); \(P(H_2)=0{,}7\), \(P(A|H_2)=0{,}2\). Найдите \(P(A)\).`,
      hints: [
        "Формула полной вероятности.",
        String.raw`\(0{,}3\cdot0{,}1+0{,}7\cdot0{,}2=0{,}17\).`,
      ],
      answer: String.raw`\(0{,}17\)`,
      check: ["0.17", "0,17"],
      solution: [
        { t: "formula", latex: String.raw`P(A)=0{,}17.` },
      ],
    },
    {
      id: "bayes-4",
      statement: String.raw`В условиях предыдущей задачи событие A произошло. Найдите \(P(H_1|A)\).`,
      hints: [
        String.raw`\(P(H_1|A)=\frac{0{,}03}{0{,}17}\).`,
        String.raw`\(\frac{3}{17}\).`,
      ],
      answer: String.raw`\(\frac3{17}\)`,
      check: ["3/17", "0.176", "0,176"],
      solution: [
        { t: "formula", latex: String.raw`P(H_1|A)=\frac3{17}.` },
      ],
    },
    {
      id: "bayes-5",
      statement: String.raw`\(P(H_1)=0{,}5\), \(P(A|H_1)=0{,}4\); \(P(H_2)=0{,}5\), \(P(A|H_2)=0{,}6\). Найдите \(P(A)\).`,
      hints: [
        String.raw`\(0{,}5\cdot0{,}4+0{,}5\cdot0{,}6\).`,
        String.raw`\(0{,}5\).`,
      ],
      answer: String.raw`\(0{,}5\)`,
      check: ["0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`P(A)=0{,}5.` },
      ],
    },
    {
      id: "bayes-6",
      statement: String.raw`В условиях предыдущей задачи событие A произошло. Найдите \(P(H_1|A)\).`,
      hints: [
        String.raw`\(P(H_1|A)=\frac{0{,}2}{0{,}5}\).`,
        String.raw`\(0{,}4\).`,
      ],
      answer: String.raw`\(0{,}4\)`,
      check: ["0.4", "0,4", "2/5"],
      solution: [
        { t: "formula", latex: String.raw`P(H_1|A)=0{,}4.` },
      ],
    },
    {
      id: "bayes-7",
      statement: String.raw`\(P(H_1)=P(H_2)=0{,}5\), \(P(A|H_1)=0{,}4\), \(P(A|H_2)=0{,}2\). Найдите \(P(H_1|A)\).`,
      hints: [
        String.raw`\(P(A)=0{,}2+0{,}1=0{,}3\).`,
        String.raw`\(P(H_1|A)=\frac{0{,}2}{0{,}3}=\frac23\).`,
      ],
      answer: String.raw`\(\frac23\)`,
      check: ["2/3", "0.667", "0,667"],
      solution: [
        { t: "formula", latex: String.raw`P(H_1|A)=\frac23.` },
      ],
    },
    {
      id: "bayes-8",
      statement: String.raw`\(P(H_1)=0{,}7\), \(P(A|H_1)=0{,}01\); \(P(H_2)=0{,}3\), \(P(A|H_2)=0{,}02\). Найдите \(P(H_1|A)\).`,
      hints: [
        String.raw`\(P(A)=0{,}007+0{,}006=0{,}013\).`,
        String.raw`\(P(H_1|A)=\frac{0{,}007}{0{,}013}=\frac7{13}\).`,
      ],
      answer: String.raw`\(\frac7{13}\)`,
      check: ["7/13", "0.538", "0,538"],
      solution: [
        { t: "formula", latex: String.raw`P(H_1|A)=\frac7{13}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают умножить вероятность гипотезы на условную вероятность события.",
    "Не проверяют, что гипотезы образуют полную группу.",
    "Путают P(H|A) и P(A|H).",
    "Неверно определяют знаменатель в формуле Байеса.",
    "Считают, что после наблюдения события вероятности гипотез остаются прежними.",
    "Ошибаются в сумме апостериорных вероятностей.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Полная группа", String.raw`\(\sum P(H_i)=1\)`],
      ["Несовместность", String.raw`\(H_i\cap H_j=\varnothing\)`],
      ["Полная вероятность", String.raw`\(P(A)=\sum P(H_i)P(A|H_i)\)`],
      ["Две гипотезы", String.raw`\(P(A)=P(H)P(A|H)+P(\bar H)P(A|\bar H)\)`],
      ["Байес", String.raw`\(P(H_i|A)=\frac{P(H_i)P(A|H_i)}{P(A)}\)`],
      ["Байес (развёрнутый)", String.raw`\(\frac{P(H_i)P(A|H_i)}{\sum P(H_j)P(A|H_j)}\)`],
      ["Шансы", String.raw`\(\frac{P(H_i|A)}{P(H_j|A)}=\frac{P(H_i)}{P(H_j)}\cdot\frac{P(A|H_i)}{P(A|H_j)}\)`],
      ["Сумма после опыта", String.raw`\(\sum P(H_i|A)=1\)`],
    ],
  },

  cards: [
    {
      id: "bayes-card-1",
      front: "Формула полной вероятности?",
      back: "P(A) = Σ P(Hᵢ)P(A|Hᵢ).",
    },
    {
      id: "bayes-card-2",
      front: "Формула Байеса?",
      back: "P(Hᵢ|A) = P(Hᵢ)P(A|Hᵢ) / P(A).",
    },
    {
      id: "bayes-card-3",
      front: "Что такое полная группа событий?",
      back: "Попарно несовместные события, объединение которых — всё пространство исходов.",
    },
  ],

  related: ["math-prob-conditional", "math-prob-theorems", "math-prob-bernoulli"],
};
