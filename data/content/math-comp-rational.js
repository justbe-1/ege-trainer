/* ============================================================
   Тема «Алгебраические дроби».
   Раздел: Выражения (математика).
   ============================================================ */

export default {
  id: "math-comp-rational",

  theory: [
    { t: "h", text: "Рациональные выражения и ОДЗ" },
    {
      t: "definition",
      term: "Рациональное выражение",
      text: "Выражение, составленное из чисел и переменных с помощью сложения, вычитания, умножения и деления, в котором знаменатели не равны нулю.",
    },
    {
      t: "definition",
      term: "Область допустимых значений",
      text: "Множество значений переменных, при которых выражение имеет смысл (все знаменатели не равны нулю).",
    },
    {
      t: "formula",
      latex: String.raw`\frac AB\quad (B\ne0)`,
      caption: "Условие существования дроби",
      variables: String.raw`\(A\) — числитель, \(B\) — знаменатель.`,
      conditions: "Знаменатель не равен нулю; числитель может быть любым.",
      example: String.raw`\(\frac{5}{x-3}\) имеет смысл при \(x\ne3\).`,
    },
    {
      t: "p",
      text: "Чтобы найти ОДЗ, выписывают все знаменатели и приравнивают их к нулю; исключают значения, при которых какой-либо знаменатель обращается в нуль. После сокращения ОДЗ исходного выражения сохраняется.",
    },
    { t: "h", text: "Основное свойство дроби" },
    {
      t: "formula",
      latex: String.raw`\frac AB=\frac{AC}{BC},\qquad C\ne0`,
      caption: "Основное свойство дроби",
      variables: String.raw`\(A,B,C\) — алгебраические выражения.`,
      conditions: String.raw`\(B\ne0\), \(C\ne0\).`,
      example: String.raw`\(\frac{x}{x+1}=\frac{x(x-1)}{(x+1)(x-1)}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac AB=\frac CD\Leftrightarrow AD=BC`,
      caption: "Равенство дробей",
      variables: String.raw`\(A,B,C,D\) — выражения, знаменатели не равны нулю.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{x+1}=\frac{2x}{2(x+1)}\), так как \(x\cdot2(x+1)=(x+1)\cdot2x\).`,
    },
    {
      t: "theorem",
      title: "Основное свойство алгебраической дроби",
      statement: String.raw`Если \(B\ne0\) и \(C\ne0\), то \(\frac AB=\frac{AC}{BC}\) для всех допустимых значений переменных.`,
      conditions: String.raw`\(B\ne0\), \(C\ne0\).`,
      proof: [
        { t: "p", text: String.raw`По критерию равенства дробей нужно проверить равенство \(A\cdot BC=B\cdot AC\).` },
        { t: "formula", latex: String.raw`A\cdot BC=ABC=B\cdot AC.` },
        { t: "p", text: String.raw`Обе части равны, значит дроби равны при всех допустимых значениях.` },
      ],
    },
    { t: "h", text: "Сокращение дробей" },
    {
      t: "p",
      text: "Чтобы сократить дробь, раскладывают числитель и знаменатель на множители и делят их на общий ненулевой множитель. Сокращать можно только множители, а не отдельные слагаемые.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{AC}{BC}=\frac AB,\qquad C\ne0`,
      caption: "Сокращение дроби",
      variables: String.raw`\(A,B,C\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(C\ne0\).`,
      example: String.raw`\(\frac{x^2-4}{x+2}=\frac{(x-2)(x+2)}{x+2}=x-2\) при \(x\ne-2\).`,
    },
    {
      t: "theorem",
      title: "Сокращение алгебраической дроби",
      statement: String.raw`Если \(C\ne0\), то \(\frac{AC}{BC}=\frac AB\) при всех допустимых значениях.`,
      conditions: String.raw`\(B\ne0\), \(C\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Применим основное свойство дроби в обратном порядке: \(\frac AB=\frac{AC}{BC}\). Значит, \(\frac{AC}{BC}=\frac AB\).` },
      ],
    },
    { t: "h", text: "Сложение и вычитание" },
    {
      t: "formula",
      latex: String.raw`\frac AC\pm\frac BC=\frac{A\pm B}{C}`,
      caption: "Сложение и вычитание с одинаковыми знаменателями",
      variables: String.raw`\(A,B,C\) — выражения.`,
      conditions: String.raw`\(C\ne0\).`,
      example: String.raw`\(\frac{2}{x}+\frac{3}{x}=\frac5x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac AB\pm\frac CD=\frac{AD\pm BC}{BD}`,
      caption: "Сложение и вычитание с разными знаменателями",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{1}{x-1}+\frac{1}{x+1}=\frac{x+1+x-1}{x^2-1}=\frac{2x}{x^2-1}\).`,
    },
    {
      t: "p",
      text: "Для дробей с разными знаменателями находят общий знаменатель (часто наименьшее общее кратное) и умножают числитель и знаменатель каждой дроби на недостающий множитель.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{A\pm B}{C}=\frac AC\pm\frac BC`,
      caption: "Разделение дроби на слагаемые",
      variables: String.raw`\(A,B,C\) — выражения.`,
      conditions: String.raw`\(C\ne0\).`,
      example: String.raw`\(\frac{x^2+1}{x}=x+\frac1x\) при \(x\ne0\).`,
    },
    { t: "h", text: "Умножение и деление" },
    {
      t: "formula",
      latex: String.raw`\frac AB\cdot\frac CD=\frac{AC}{BD}`,
      caption: "Умножение дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{y}\cdot\frac{y}{x}=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac AB:\frac CD=\frac AB\cdot\frac DC=\frac{AD}{BC}`,
      caption: "Деление дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(C\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{y}:\frac{x}{y^2}=\frac{x}{y}\cdot\frac{y^2}{x}=y\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac AB\right)^{-1}=\frac BA`,
      caption: "Обратная дробь",
      variables: String.raw`\(A,B\) — ненулевые выражения.`,
      conditions: String.raw`\(A\ne0\), \(B\ne0\).`,
      example: String.raw`\(\left(\frac{x}{x+1}\right)^{-1}=\frac{x+1}{x}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac AB\cdot\frac BA=1`,
      caption: "Произведение взаимно обратных дробей",
      variables: String.raw`\(A,B\) — выражения.`,
      conditions: String.raw`\(A\ne0\), \(B\ne0\).`,
      example: String.raw`\(\frac{x-1}{x+2}\cdot\frac{x+2}{x-1}=1\).`,
    },
    { t: "h", text: "Тождественные преобразования" },
    {
      t: "olist",
      items: [
        "Находят ОДЗ исходного выражения.",
        "Раскладывают числители и знаменатели на множители.",
        "Сокращают общие множители.",
        "Приводят дроби к общему знаменателю и выполняют действия.",
        "Проверяют результат по ОДЗ и по смыслу.",
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Нельзя сокращать слагаемые: \(\frac{x+2}{2}\ne x+1\). Сокращают только общие множители, например \(\frac{x(x+2)}{2(x+2)}=\frac x2\) при \(x\ne-2\).`,
    },
    {
      t: "svg",
      title: "Алгоритм преобразования рационального выражения",
      caption: "Порядок действий при упрощении алгебраической дроби: ОДЗ, разложение на множители, сокращение, общий знаменатель, проверка.",
      svg: String.raw`<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Алгоритм преобразования рационального выражения">
  <rect class="flow-box" x="50" y="20" width="460" height="44" rx="12"/>
  <rect class="flow-box" x="50" y="80" width="460" height="44" rx="12"/>
  <rect class="flow-box" x="50" y="140" width="460" height="44" rx="12"/>
  <rect class="flow-box" x="50" y="200" width="460" height="44" rx="12"/>
  <rect class="flow-box flow-box-result" x="50" y="260" width="460" height="44" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="280" y="48">1. Найти ОДЗ: знаменатели не равны нулю</text>
    <text x="280" y="108">2. Разложить числители и знаменатели на множители</text>
    <text x="280" y="168">3. Сократить общие множители</text>
    <text x="280" y="228">4. Привести к общему знаменателю и выполнить действия</text>
    <text x="280" y="288">5. Проверить результат по ОДЗ</text>
  </g>
  <g class="flow-arrow">
    <line x1="280" y1="66" x2="280" y2="72"/>
    <line x1="280" y1="126" x2="280" y2="132"/>
    <line x1="280" y1="186" x2="280" y2="192"/>
    <line x1="280" y1="246" x2="280" y2="252"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="280,76 275,64 285,64"/>
    <polygon points="280,136 275,124 285,124"/>
    <polygon points="280,196 275,184 285,184"/>
    <polygon points="280,256 275,244 285,244"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Алгебраические дроби используются при сокращении выражений, решении рациональных уравнений и в задачах с формулами. Основной инструмент упрощения — разложение на множители и учёт ОДЗ.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Алгебраическая дробь — та же обыкновенная дробь, только в числителе и знаменателе стоят выражения с буквами.",
    blocks: [
      {
        t: "p",
        text: "Сокращать можно только общие множители: x(x+2)/(2(x+2)) = x/2, а (x+2)/2 сокращать нельзя.",
      },
      {
        t: "p",
        text: "После сокращения нельзя забывать про ОДЗ: выражение x² − 1 / (x − 1) равно x + 1, но только при x ≠ 1.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сократите дробь \(\frac{12x^3y}{18xy^2}\) при \(x\ne0\), \(y\ne0\).`,
      steps: [
        {
          text: "Числитель и знаменатель раскладываем на числовой и буквенный множители.",
          why: "Так видно, что именно сокращается.",
        },
        {
          text: String.raw`\(\frac{12x^3y}{18xy^2}=\frac{2x^2}{3y}\).`,
          why: "Сократили 12 и 18 на 6, x³ и x на x, y и y² на y.",
        },
      ],
      answer: String.raw`\(\frac{2x^2}{3y}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Упростите выражение \(\frac{1}{x-1}+\frac{1}{x+1}\) при \(x\ne\pm1\).`,
      steps: [
        {
          text: "Общий знаменатель: (x − 1)(x + 1) = x² − 1.",
          why: "Знаменатели различны, нужно привести к общему.",
        },
        {
          text: "Дополнительные множители: x + 1 и x − 1.",
          why: "Умножаем числитель первой дроби на x + 1, второй — на x − 1.",
        },
        {
          text: String.raw`\(\frac{x+1+x-1}{x^2-1}=\frac{2x}{x^2-1}\).`,
          why: "Сложили числители.",
        },
      ],
      answer: String.raw`\(\frac{2x}{x^2-1}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Упростите выражение \(\frac{x^2-9}{x^2+6x+9}\cdot\frac{x+3}{x-3}\) при \(x\ne\pm3\).`,
      steps: [
        {
          text: String.raw`Разложим: \(x^2-9=(x-3)(x+3)\), \(x^2+6x+9=(x+3)^2\).`,
          why: "Формулы разности квадратов и квадрата суммы.",
        },
        {
          text: String.raw`Перепишем: \(\frac{(x-3)(x+3)}{(x+3)^2}\cdot\frac{x+3}{x-3}\).`,
          why: "Заменили числитель и знаменатель.",
        },
        {
          text: "Сокращаем на x + 3 и на x − 3: получаем 1.",
          why: "Все множители сокращаются; условие x ≠ ±3 сохраняется.",
        },
      ],
      answer: "1",
    },
  ],

  problems: [
    {
      id: "rat-1",
      statement: String.raw`Найдите ОДЗ выражения \(\frac{5}{x-3}\).`,
      hints: [
        "Знаменатель не должен быть равен нулю.",
        String.raw`\(x-3\ne0\).`,
      ],
      answer: String.raw`\(x\ne3\)`,
      check: ["x!=3", "x≠3", "x<>3", "xнеравно3"],
      solution: [
        { t: "p", text: "Знаменатель x − 3 не равен нулю, значит x ≠ 3." },
      ],
    },
    {
      id: "rat-2",
      statement: String.raw`Сократите дробь \(\frac{15a^3b}{25ab^2}\) при \(a\ne0\), \(b\ne0\).`,
      hints: [
        "Разделите коэффициенты и степени с одинаковыми основаниями.",
        String.raw`\(\frac{15}{25}=\frac35\), \(a^3:a=a^2\), \(b:b^2=1/b\).`,
      ],
      answer: String.raw`\(\frac{3a^2}{5b}\)`,
      check: ["3a^2/(5b)", "3a^2/5b", "3a2/(5b)", "3a2/5b"],
      solution: [
        { t: "formula", latex: String.raw`\frac{15a^3b}{25ab^2}=\frac{3a^2}{5b}.` },
      ],
    },
    {
      id: "rat-3",
      statement: String.raw`Сократите дробь \(\frac{x^2-4}{x+2}\) при \(x\ne-2\).`,
      hints: [
        "Разложите числитель как разность квадратов.",
        String.raw`\(x^2-4=(x-2)(x+2)\).`,
      ],
      answer: String.raw`\(x-2\)`,
      check: ["x-2"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x^2-4}{x+2}=\frac{(x-2)(x+2)}{x+2}=x-2.` },
      ],
    },
    {
      id: "rat-4",
      statement: String.raw`Выполните сложение: \(\frac{2}{x}+\frac{3}{x}\).`,
      hints: [
        "Знаменатели одинаковы.",
        "Сложите числители: 2 + 3.",
      ],
      answer: String.raw`\(\frac5x\)`,
      check: ["5/x"],
      solution: [
        { t: "formula", latex: String.raw`\frac2x+\frac3x=\frac5x.` },
      ],
    },
    {
      id: "rat-5",
      statement: String.raw`Упростите \(\frac{x}{x-1}-\frac{1}{x-1}\) при \(x\ne1\).`,
      hints: [
        "Знаменатели одинаковы.",
        "Вычтите числители: x − 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x}{x-1}-\frac{1}{x-1}=\frac{x-1}{x-1}=1.` },
      ],
    },
    {
      id: "rat-6",
      statement: String.raw`Умножьте \(\frac ab\cdot\frac ba\) при \(a\ne0\), \(b\ne0\).`,
      hints: [
        "Перемножьте числители и знаменатели.",
        String.raw`\(\frac{ab}{ba}=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac ab\cdot\frac ba=\frac{ab}{ab}=1.` },
      ],
    },
    {
      id: "rat-7",
      statement: String.raw`Разделите \(\frac{x^2}{y}\) на \(\frac{x}{y^2}\) при \(x\ne0\), \(y\ne0\).`,
      hints: [
        "Деление на дробь — умножение на обратную.",
        String.raw`\(\frac{x^2}{y}\cdot\frac{y^2}{x}\).`,
      ],
      answer: "xy",
      check: ["xy", "x*y", "yx"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x^2}{y}:\frac{x}{y^2}=\frac{x^2}{y}\cdot\frac{y^2}{x}=xy.` },
      ],
    },
    {
      id: "rat-8",
      statement: String.raw`Упростите \(\left(\frac{x}{x-1}-\frac{x}{x+1}\right):\frac{2x}{x^2-1}\) при \(x\ne-1,0,1\).`,
      hints: [
        "Сначала упростите выражение в скобках.",
        String.raw`В скобках получится \(\frac{2x}{x^2-1}\); разделите на ту же дробь.`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x}{x-1}-\frac{x}{x+1}=\frac{x(x+1)-x(x-1)}{x^2-1}=\frac{2x}{x^2-1}.` },
        { t: "formula", latex: String.raw`\frac{2x}{x^2-1}:\frac{2x}{x^2-1}=1.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Сокращают слагаемые: \(\frac{x+2}{2}\) считают равным \(x+1\). Сокращать можно только множители.`,
    String.raw`Забывают про ОДЗ после сокращения: \(\frac{x^2-1}{x-1}=x+1\), но при этом \(x\ne1\).`,
    "При вычитании дробей меняют знак только у одного слагаемого.",
    "При умножении дробей приводят их к общему знаменателю, хотя это нужно только для сложения и вычитания.",
    "При делении на дробь умножают на ту же дробь, а не на обратную.",
    "Складывают числители отдельно, а знаменатели отдельно.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["ОДЗ", String.raw`Все знаменатели не равны нулю`],
      ["Основное свойство", String.raw`\(\frac AB=\frac{AC}{BC}\), \(C\ne0\)`],
      ["Равенство дробей", String.raw`\(\frac AB=\frac CD\Leftrightarrow AD=BC\)`],
      ["Сокращение", String.raw`\(\frac{AC}{BC}=\frac AB\)`],
      ["Сложение и вычитание", String.raw`\(\frac AB\pm\frac CD=\frac{AD\pm BC}{BD}\)`],
      ["Умножение", String.raw`\(\frac AB\cdot\frac CD=\frac{AC}{BD}\)`],
      ["Деление", String.raw`\(\frac AB:\frac CD=\frac{AD}{BC}\)`],
      ["Обратная дробь", String.raw`\(\left(\frac AB\right)^{-1}=\frac BA\)`],
    ],
  },

  cards: [
    {
      id: "rat-card-1",
      front: "Когда алгебраическая дробь не имеет смысла?",
      back: "Когда знаменатель равен нулю.",
    },
    {
      id: "rat-card-2",
      front: "Основное свойство алгебраической дроби?",
      back: "Числитель и знаменатель можно умножить или разделить на одно и то же ненулевое выражение.",
    },
    {
      id: "rat-card-3",
      front: "Как разделить одну дробь на другую?",
      back: "Умножить первую дробь на дробь, обратную второй.",
    },
  ],

  related: ["math-comp-short-mult", "math-expressions-factoring", "math-comp-fractions"],
};
