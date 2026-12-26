/* ============================================================
   Тема «Рациональные уравнения».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-rational",

  theory: [
    { t: "h", text: "Рациональные и дробно-рациональные уравнения" },
    {
      t: "definition",
      term: "Рациональное уравнение",
      text: "Уравнение, в котором обе части являются рациональными выражениями от неизвестного.",
    },
    {
      t: "definition",
      term: "Дробно-рациональное уравнение",
      text: "Рациональное уравнение, содержащее деление на выражение с неизвестным.",
    },
    {
      t: "definition",
      term: "ОДЗ",
      text: "Область допустимых значений — все значения неизвестного, при которых выражения в уравнении определены.",
    },
    {
      t: "definition",
      term: "Посторонний корень",
      text: "Корень уравнения-следствия, который не удовлетворяет исходному уравнению.",
    },
    { t: "h", text: "Дробь и её область определения" },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B},\quad B\ne0`,
      caption: "Область определения дроби",
      variables: String.raw`\(A,B\) — выражения с переменной.`,
      conditions: String.raw`\(B\ne0\).`,
      example: String.raw`\(\frac{1}{x-2}\) определено при \(x\ne2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}=0\Leftrightarrow A=0,\ B\ne0`,
      caption: "Дробь равна нулю",
      variables: String.raw`\(A,B\) — выражения.`,
      conditions: String.raw`Числитель равен нулю, а знаменатель не равен нулю.`,
      example: String.raw`\(\frac{x-3}{x-1}=0\Rightarrow x=3\) (при \(x\ne1\)).`,
    },
    {
      t: "theorem",
      title: "Условие равенства дроби нулю",
      statement: String.raw`Дробь \(\frac{A}{B}\) равна нулю тогда и только тогда, когда \(A=0\) и \(B\ne0\).`,
      conditions: String.raw`\(B\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Если \(\frac{A}{B}=0\), то \(A=B\cdot0=0\), причём знаменатель \(B\ne0\).` },
        { t: "p", text: String.raw`Обратно, если \(A=0\) и \(B\ne0\), то дробь равна \(0/B=0\).` },
      ],
    },
    { t: "h", text: "Умножение на общий знаменатель" },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}=\frac{C}{D}\Leftrightarrow AD=BC,\quad B\ne0,\ D\ne0`,
      caption: "Равенство двух дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{x-1}=2\Rightarrow x=2(x-1)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}=C\Leftrightarrow A=BC,\quad B\ne0`,
      caption: "Умножение на знаменатель",
      variables: String.raw`\(A,B,C\) — выражения.`,
      conditions: String.raw`\(B\ne0\); иначе умножение на \(B\) недопустимо.`,
      example: String.raw`\(\frac{3}{x-1}=x+1\Rightarrow 3=(x-1)(x+1)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}\pm\frac{C}{D}=\frac{AD\pm BC}{BD},\quad B\ne0,\ D\ne0`,
      caption: "Сложение и вычитание дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac1{x-1}+\frac1{x+1}=\frac{2x}{x^2-1}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}\cdot\frac{C}{D}=\frac{AC}{BD},\quad B\ne0,\ D\ne0`,
      caption: "Умножение дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{x-1}\cdot\frac{x-1}{x+2}=\frac{x}{x+2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}:\frac{C}{D}=\frac{AD}{BC},\quad B\ne0,\ C\ne0,\ D\ne0`,
      caption: "Деление дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(C\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{x-1}:\frac{2}{x-1}=\frac{x}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}=\frac{C}{B}\Leftrightarrow A=C,\quad B\ne0`,
      caption: "Дроби с одинаковым знаменателем",
      variables: String.raw`\(A,B,C\) — выражения.`,
      conditions: String.raw`\(B\ne0\).`,
      example: String.raw`\(\frac{x+1}{x-2}=\frac{3}{x-2}\Rightarrow x+1=3,\ x\ne2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}=1\Leftrightarrow A=B,\quad B\ne0`,
      caption: "Дробь равна единице",
      variables: String.raw`\(A,B\) — выражения.`,
      conditions: String.raw`\(B\ne0\).`,
      example: String.raw`\(\frac{x+1}{x-2}=1\Rightarrow x+1=x-2\) — решений нет.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}=-1\Leftrightarrow A=-B,\quad B\ne0`,
      caption: "Дробь равна минус единице",
      variables: String.raw`\(A,B\) — выражения.`,
      conditions: String.raw`\(B\ne0\).`,
      example: String.raw`\(\frac{x+1}{x-2}=-1\Rightarrow x+1=-x+2\Rightarrow x=\frac12\).`,
    },
    {
      t: "theorem",
      title: "Умножение на общий знаменатель",
      statement: String.raw`Если \(B\ne0\), то \(\frac{A}{B}=C\Leftrightarrow A=BC\).`,
      conditions: String.raw`\(B\ne0\) на рассматриваемой области.`,
      proof: [
        { t: "p", text: String.raw`Умножим обе части уравнения \(\frac{A}{B}=C\) на ненулевое выражение \(B\): получим \(A=BC\).` },
        { t: "p", text: String.raw`Обратно, из \(A=BC\) при \(B\ne0\) делением обеих частей на \(B\) получаем \(\frac{A}{B}=C\).` },
      ],
    },
    { t: "h", text: "Алгоритм решения" },
    {
      t: "olist",
      items: [
        "Найти ОДЗ: все знаменатели не равны нулю.",
        "Привести дроби к общему знаменателю или умножить обе части на общий знаменатель.",
        "Решить полученное уравнение.",
        "Проверить корни по ОДЗ и отбросить посторонние.",
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: "Умножение на выражение с переменной может расширить область определения. Поэтому после решения обязательна проверка: знаменатели исходного уравнения не должны обращаться в нуль.",
    },
    {
      t: "svg",
      title: "Алгоритм решения дробно-рационального уравнения",
      caption: "Каждый шаг важен: ОДЗ защищает от деления на нуль, а проверка отбрасывает посторонние корни.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Алгоритм решения рационального уравнения">
  <rect class="flow-box" x="70" y="20" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="78" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="136" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="194" width="420" height="42" rx="12"/>
  <rect class="flow-box flow-box-result" x="70" y="252" width="420" height="42" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="280" y="47">1. Найти ОДЗ</text>
    <text x="280" y="105">2. Умножить на общий знаменатель</text>
    <text x="280" y="163">3. Решить полученное уравнение</text>
    <text x="280" y="221">4. Проверить корни по ОДЗ</text>
    <text x="280" y="279">5. Записать ответ</text>
  </g>
  <g class="flow-arrow">
    <line x1="280" y1="62" x2="280" y2="72"/>
    <line x1="280" y1="120" x2="280" y2="130"/>
    <line x1="280" y1="178" x2="280" y2="188"/>
    <line x1="280" y1="236" x2="280" y2="246"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="280,76 275,64 285,64"/>
    <polygon points="280,134 275,122 285,122"/>
    <polygon points="280,192 275,180 285,180"/>
    <polygon points="280,250 275,238 285,238"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Дробно-рациональные уравнения встречаются в задачах на движение, работу и смеси. В них важно не только найти корни числителя, но и исключить значения, обращающие знаменатель в нуль.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Дробно-рациональное уравнение — это уравнение с дробями, где неизвестное может быть в знаменателе.",
    blocks: [
      {
        t: "p",
        text: "Сначала выписывают запрещённые значения: знаменатель не должен быть нулём. Затем умножают обе части на общий знаменатель и решают получившееся уравнение.",
      },
      {
        t: "p",
        text: "После решения проверяют корни: если корень делает исходный знаменатель нулём, его отбрасывают.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(\frac{x}{x-2}=3\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x\ne2\).`,
          why: "Знаменатель не равен нулю.",
        },
        {
          text: String.raw`Умножим обе части на \(x-2\): \(x=3(x-2)\).`,
          why: "Умножение на ненулевой при x ≠ 2 знаменатель.",
        },
        {
          text: String.raw`\(x=3x-6\Rightarrow x=3\).`,
          why: "Решили линейное уравнение.",
        },
        {
          text: String.raw`\(x=3\ne2\) — корень подходит.`,
          why: "Проверили по ОДЗ.",
        },
      ],
      answer: "3",
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(\frac{3}{x-1}=x+1\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x\ne1\).`,
          why: "Знаменатель не равен нулю.",
        },
        {
          text: String.raw`\(3=(x-1)(x+1)=x^2-1\).`,
          why: "Умножили обе части на x − 1.",
        },
        {
          text: String.raw`\(x^2=4\Rightarrow x=\pm2\).`,
          why: "Решили неполное квадратное уравнение.",
        },
        {
          text: String.raw`Оба корня не равны 1, значит подходят.`,
          why: "Проверка по ОДЗ.",
        },
      ],
      answer: String.raw`\(-2\); \(2\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(\frac{x^2-5x+6}{x-2}=0\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x\ne2\).`,
          why: "Знаменатель не равен нулю.",
        },
        {
          text: String.raw`Числитель: \(x^2-5x+6=(x-2)(x-3)\).`,
          why: "Разложили квадратный трёхчлен.",
        },
        {
          text: String.raw`Получаем \(x=2\) или \(x=3\).`,
          why: "Дробь равна нулю, когда числитель равен нулю.",
        },
        {
          text: String.raw`\(x=2\) не входит в ОДЗ, остаётся \(x=3\).`,
          why: "Отбросили посторонний корень.",
        },
      ],
      answer: "3",
    },
  ],

  problems: [
    {
      id: "eqr-1",
      statement: String.raw`Решите уравнение \(\frac{4}{x}=2\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne0\).`,
        String.raw`Умножьте обе части на \(x\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\frac4x=2\Rightarrow 4=2x\Rightarrow x=2.` },
      ],
    },
    {
      id: "eqr-2",
      statement: String.raw`Решите уравнение \(\frac{x}{x-3}=2\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne3\).`,
        String.raw`\(x=2(x-3)\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x}{x-3}=2\Rightarrow x=2x-6\Rightarrow x=6.` },
      ],
    },
    {
      id: "eqr-3",
      statement: String.raw`Решите уравнение \(\frac{8}{x-1}=x+1\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne1\).`,
        String.raw`\(8=x^2-1\).`,
      ],
      answer: String.raw`\(-3\); \(3\)`,
      check: ["-3,3", "-3; 3", "3; -3", "3 и -3", "-3 и 3"],
      solution: [
        { t: "formula", latex: String.raw`8=(x-1)(x+1)=x^2-1\Rightarrow x^2=9\Rightarrow x=\pm3.` },
      ],
    },
    {
      id: "eqr-4",
      statement: String.raw`Решите уравнение \(\frac{x-1}{x+1}=2\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne-1\).`,
        String.raw`\(x-1=2(x+1)\).`,
      ],
      answer: "−3",
      check: ["-3", "−3"],
      solution: [
        { t: "formula", latex: String.raw`x-1=2x+2\Rightarrow x=-3.` },
      ],
    },
    {
      id: "eqr-5",
      statement: String.raw`Решите уравнение \(\frac{1}{x-2}+\frac{1}{x+2}=\frac{4}{x^2-4}\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne2\), \(x\ne-2\).`,
        String.raw`Сложите дроби слева.`,
      ],
      answer: "Решений нет",
      check: ["нет", "решений нет", "нет решений"],
      solution: [
        { t: "formula", latex: String.raw`\frac{2x}{x^2-4}=\frac{4}{x^2-4}\Rightarrow 2x=4\Rightarrow x=2.` },
        { t: "p", text: "Но x = 2 не входит в ОДЗ, поэтому решений нет." },
      ],
    },
    {
      id: "eqr-6",
      statement: String.raw`Решите уравнение \(\frac{x^2-9}{x-3}=0\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne3\).`,
        String.raw`\(x^2-9=(x-3)(x+3)\).`,
      ],
      answer: "−3",
      check: ["-3", "−3"],
      solution: [
        { t: "formula", latex: String.raw`x^2-9=(x-3)(x+3)=0\Rightarrow x=3,\ x=-3.` },
        { t: "p", text: "x = 3 не входит в ОДЗ, поэтому корень −3." },
      ],
    },
    {
      id: "eqr-7",
      statement: String.raw`Решите уравнение \(\frac{2x+1}{x-2}=3\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne2\).`,
        String.raw`\(2x+1=3(x-2)\).`,
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "formula", latex: String.raw`2x+1=3x-6\Rightarrow x=7.` },
      ],
    },
    {
      id: "eqr-8",
      statement: String.raw`Решите уравнение \(\frac{x^2-4x+3}{x-1}=0\).`,
      hints: [
        String.raw`ОДЗ: \(x\ne1\).`,
        String.raw`\(x^2-4x+3=(x-1)(x-3)\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`(x-1)(x-3)=0\Rightarrow x=1,\ x=3.` },
        { t: "p", text: "x = 1 не входит в ОДЗ, поэтому ответ 3." },
      ],
    },
  ],

  commonMistakes: [
    "Забывают найти ОДЗ и исключить значения, обращающие знаменатель в нуль.",
    "Умножают на знаменатель, не проверив, что он не равен нулю.",
    String.raw`Считают, что любой корень числителя в \(\frac{P}{Q}=0\) подходит, и не проверяют \(Q\ne0\).`,
    "Делят обе части на выражение с переменной и теряют корни.",
    "Неверно приводят дроби к общему знаменателю или теряют знак.",
    "Не проверяют найденные корни подстановкой и не отбрасывают посторонние.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Дробь определена", String.raw`\(B\ne0\)`],
      ["Дробь равна нулю", String.raw`\(\frac{A}{B}=0\Leftrightarrow A=0,\ B\ne0\)`],
      ["Равенство дробей", String.raw`\(\frac{A}{B}=\frac{C}{D}\Leftrightarrow AD=BC\)`],
      ["Умножение на знаменатель", String.raw`\(\frac{A}{B}=C\Leftrightarrow A=BC,\ B\ne0\)`],
      ["Сумма дробей", String.raw`\(\frac{A}{B}\pm\frac{C}{D}=\frac{AD\pm BC}{BD}\)`],
      ["Дробь равна 1", String.raw`\(\frac{A}{B}=1\Leftrightarrow A=B\)`],
      ["Дробь равна −1", String.raw`\(\frac{A}{B}=-1\Leftrightarrow A=-B\)`],
    ],
  },

  cards: [
    {
      id: "eqr-card-1",
      front: "Что такое ОДЗ дробно-рационального уравнения?",
      back: "Все значения x, при которых знаменатели не равны нулю.",
    },
    {
      id: "eqr-card-2",
      front: "Когда дробь равна нулю?",
      back: "Когда числитель равен нулю, а знаменатель не равен нулю.",
    },
    {
      id: "eqr-card-3",
      front: "Зачем проверять корни после умножения на знаменатель?",
      back: "Могут появиться посторонние корни, обращающие знаменатель в нуль.",
    },
  ],

  related: ["math-comp-rational", "math-eq-linear", "math-eq-modulus"],
};
