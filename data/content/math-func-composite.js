/* ============================================================
   Тема «Сложная функция».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-composite",

  theory: [
    { t: "h", text: "Сложная функция" },
    {
      t: "definition",
      term: "Сложная функция",
      text: String.raw`Функция вида \(f(g(x))\), где сначала применяется внутренняя функция \(g\), а затем внешняя \(f\).`,
    },
    {
      t: "definition",
      term: "Композиция функций",
      text: String.raw`Операция \((f\circ g)(x)=f(g(x))\); порядок применения функций важен.`,
    },
    {
      t: "formula",
      latex: String.raw`(f\circ g)(x)=f(g(x))`,
      caption: "Композиция",
      variables: String.raw`\(g\) — внутренняя функция, \(f\) — внешняя.`,
      conditions: String.raw`\(x\in D(g)\) и \(g(x)\in D(f)\).`,
      example: String.raw`\(f(x)=x^2\), \(g(x)=3x+1\): \(f(g(x))=(3x+1)^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(f\circ g)=\{x\in D(g):\ g(x)\in D(f)\}`,
      caption: "Область определения композиции",
      variables: String.raw`\(D(g),D(f)\) — области определения.`,
      conditions: "Нужно учитывать ограничения внутренней и внешней функций.",
      example: String.raw`\(f(x)=\sqrt x\), \(g(x)=x-2\): \(D(f\circ g)=[2;+\infty)\).`,
    },
    {
      t: "formula",
      latex: String.raw`f\circ g\ne g\circ f`,
      caption: "Порядок композиции",
      variables: String.raw`\(f,g\) — функции.`,
      conditions: "В общем случае композиция некоммутативна.",
      example: String.raw`\(f(x)=x^2\), \(g(x)=x+1\): \(f(g(x))=(x+1)^2\), \(g(f(x))=x^2+1\).`,
    },
    {
      t: "formula",
      latex: String.raw`(f\circ g)^{-1}=g^{-1}\circ f^{-1}`,
      caption: "Обратная к композиции",
      variables: String.raw`\(f,g\) — обратимые функции.`,
      conditions: "Обе функции обратимы на соответствующих областях.",
      example: String.raw`\(f(x)=2x\), \(g(x)=x+1\): \((f\circ g)^{-1}=g^{-1}\circ f^{-1}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(f(g(x)))'=f'(g(x))\cdot g'(x)`,
      caption: "Производная сложной функции",
      variables: String.raw`\(f,g\) — дифференцируемые функции.`,
      conditions: "Функция g дифференцируема в точке x, f — в точке g(x).",
      example: String.raw`\((\sin(2x))'=\cos(2x)\cdot2\).`,
    },
    {
      t: "formula",
      latex: String.raw`((g(x))^n)'=n(g(x))^{n-1}g'(x)`,
      caption: "Степенная функция от выражения",
      variables: String.raw`\(n\in\mathbb{R}\).`,
      conditions: "g дифференцируема; выражение в области определения степени.",
      example: String.raw`\(((3x-1)^4)'=4(3x-1)^3\cdot3\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sqrt{g(x)})'=\frac{g'(x)}{2\sqrt{g(x)}}`,
      caption: "Корень от выражения",
      variables: String.raw`\(g(x)>0\).`,
      conditions: String.raw`\(g(x)>0\).`,
      example: String.raw`\((\sqrt{x^2+1})'=\frac{2x}{2\sqrt{x^2+1}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(e^{g(x)})'=e^{g(x)}g'(x)`,
      caption: "Экспонента от выражения",
      variables: String.raw`\(g\) — дифференцируемая функция.`,
      conditions: "g дифференцируема.",
      example: String.raw`\((e^{2x+1})'=e^{2x+1}\cdot2\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\ln g(x))'=\frac{g'(x)}{g(x)}`,
      caption: "Логарифм от выражения",
      variables: String.raw`\(g(x)>0\).`,
      conditions: String.raw`\(g(x)>0\).`,
      example: String.raw`\((\ln(x^2+1))'=\frac{2x}{x^2+1}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a^{g(x)})'=a^{g(x)}\ln a\cdot g'(x)`,
      caption: "Показательная функция от выражения",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "g дифференцируема.",
      example: String.raw`\((2^{3x})'=2^{3x}\ln2\cdot3\).`,
    },
    {
      t: "theorem",
      title: "Область определения сложной функции",
      statement: String.raw`\(D(f\circ g)=\{x\in D(g): g(x)\in D(f)\}\).`,
      conditions: "f и g — функции.",
      proof: [
        { t: "p", text: "Сначала должен быть определён g(x), значит x ∈ D(g)." },
        { t: "p", text: "Затем значение g(x) должно входить в область определения f." },
      ],
    },
    {
      t: "theorem",
      title: "Некоммутативность композиции",
      statement: String.raw`В общем случае \(f\circ g\ne g\circ f\).`,
      conditions: "Композиции определены.",
      proof: [
        { t: "p", text: String.raw`Возьмём \(f(x)=x^2\), \(g(x)=x+1\).` },
        { t: "p", text: String.raw`\(f(g(x))=(x+1)^2\), а \(g(f(x))=x^2+1\). Эти функции различны, например при x = 1.` },
      ],
    },
    {
      t: "theorem",
      title: "Производная сложной функции",
      statement: String.raw`Если g дифференцируема в x, а f дифференцируема в g(x), то \((f(g(x)))'=f'(g(x))g'(x)\).`,
      conditions: "Указанные производные существуют.",
      proof: [
        { t: "p", text: String.raw`Обозначим \(u=g(x)\). При малом приращении \(\Delta x\): \(\Delta u\approx g'(x)\Delta x\).` },
        { t: "p", text: String.raw`Тогда \(\Delta y\approx f'(u)\Delta u\).` },
        { t: "p", text: String.raw`Делим на \(\Delta x\) и переходим к пределу: \(\frac{\Delta y}{\Delta x}\to f'(g(x))g'(x)\).` },
      ],
    },
    {
      t: "svg",
      title: "Схема сложной функции",
      caption: "Сначала значение x проходит через внутреннюю функцию g, затем результат — через внешнюю функцию f.",
      svg: String.raw`<svg viewBox="0 0 560 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема композиции функций">
  <rect class="flow-box" x="20" y="55" width="70" height="46" rx="12"/>
  <rect class="flow-box" x="120" y="55" width="100" height="46" rx="12"/>
  <rect class="flow-box" x="250" y="55" width="100" height="46" rx="12"/>
  <rect class="flow-box" x="380" y="55" width="50" height="46" rx="12"/>
  <rect class="flow-box flow-box-result" x="460" y="55" width="70" height="46" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="55" y="83">x</text>
    <text x="170" y="83">g</text>
    <text x="300" y="83">u = g(x)</text>
    <text x="405" y="83">f</text>
    <text x="495" y="83">y</text>
  </g>
  <g class="flow-arrow">
    <line x1="92" y1="78" x2="114" y2="78"/>
    <line x1="222" y1="78" x2="244" y2="78"/>
    <line x1="352" y1="78" x2="374" y2="78"/>
    <line x1="432" y1="78" x2="454" y2="78"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="118,78 108,73 108,83"/>
    <polygon points="248,78 238,73 238,83"/>
    <polygon points="378,78 368,73 368,83"/>
    <polygon points="458,78 448,73 448,83"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Сложные функции применяются при построении графиков, преобразованиях выражений и в задачах на производную. Важно правильно определить внутреннюю и внешнюю функции и проверить область определения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Сложная функция — это две функции, соединённые последовательно.",
    blocks: [
      {
        t: "p",
        text: "Сначала подставляем x во внутреннюю функцию g, а затем полученный результат — во внешнюю функцию f.",
      },
      {
        t: "p",
        text: "В производной сложной функции появляется множитель — производная внутренней функции: (f(g(x)))' = f'(g(x))·g'(x).",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Даны \(f(x)=x^2\) и \(g(x)=3x+1\). Найдите \(f(g(x))\) и \(g(f(x))\).`,
      steps: [
        {
          text: String.raw`\(f(g(x))=(3x+1)^2\).`,
          why: "Подставили g(x) во внешнюю функцию.",
        },
        {
          text: String.raw`\(g(f(x))=3x^2+1\).`,
          why: "Порядок применения другой.",
        },
      ],
      answer: String.raw`\(f(g(x))=(3x+1)^2\), \(g(f(x))=3x^2+1\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите область определения функции \(h(x)=\sqrt{x^2-1}\).`,
      steps: [
        {
          text: "Внутренняя функция: x² − 1; внешняя: корень.",
          why: "Разложение на композицию.",
        },
        {
          text: String.raw`\(x^2-1\ge0\).`,
          why: "Подкоренное выражение неотрицательно.",
        },
        {
          text: String.raw`\(x\le-1\) или \(x\ge1\).`,
          why: "Решили квадратное неравенство.",
        },
      ],
      answer: String.raw`\((-\infty;-1]\cup[1;+\infty)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите производную \(h(x)=\sqrt{x^2+1}\).`,
      steps: [
        {
          text: "Внешняя функция — корень, внутренняя — x² + 1.",
          why: "Разложение на композицию.",
        },
        {
          text: String.raw`h'(x)=\frac{1}{2\sqrt{x^2+1}}\cdot2x`,
          why: "Правило производной сложной функции.",
        },
        {
          text: String.raw`h'(x)=\frac{x}{\sqrt{x^2+1}}`,
          why: "Сократили на 2.",
        },
      ],
      answer: String.raw`\(h'(x)=\frac{x}{\sqrt{x^2+1}}\)`,
    },
  ],

  problems: [
    {
      id: "fcomp-1",
      statement: String.raw`Даны \(f(x)=x+1\), \(g(x)=2x\). Найдите \(f(g(x))\).`,
      hints: [
        "Подставьте g(x) в f.",
        String.raw`\(f(2x)=2x+1\).`,
      ],
      answer: String.raw`\(2x+1\)`,
      check: ["2x+1", "2x + 1"],
      solution: [
        { t: "formula", latex: String.raw`f(g(x))=g(x)+1=2x+1.` },
      ],
    },
    {
      id: "fcomp-2",
      statement: String.raw`Даны \(f(x)=x^2\), \(g(x)=x-3\). Найдите \(f(g(x))\).`,
      hints: [
        String.raw`\(f(g(x))=(g(x))^2\).`,
        String.raw`\((x-3)^2\).`,
      ],
      answer: String.raw`\((x-3)^2\)`,
      check: ["(x-3)^2", "(x−3)^2", "x^2-6x+9", "x²−6x+9"],
      solution: [
        { t: "formula", latex: String.raw`f(g(x))=(x-3)^2.` },
      ],
    },
    {
      id: "fcomp-3",
      statement: String.raw`Даны \(f(x)=\sqrt x\), \(g(x)=x^2+1\). Найдите \(f(g(x))\).`,
      hints: [
        String.raw`\(f(g(x))=\sqrt{g(x)}\).`,
        String.raw`\(\sqrt{x^2+1}\).`,
      ],
      answer: String.raw`\(\sqrt{x^2+1}\)`,
      check: ["sqrt(x^2+1)", "√(x²+1)", "√(x^2+1)"],
      solution: [
        { t: "formula", latex: String.raw`f(g(x))=\sqrt{x^2+1}.` },
      ],
    },
    {
      id: "fcomp-4",
      statement: String.raw`Даны \(f(x)=\frac1x\), \(g(x)=x-2\). Найдите \(f(g(x))\).`,
      hints: [
        String.raw`\(f(g(x))=\frac{1}{g(x)}\).`,
        String.raw`\(\frac{1}{x-2}\), \(x\ne2\).`,
      ],
      answer: String.raw`\(\frac{1}{x-2}\)`,
      check: ["1/(x-2)", "1/(x−2)", "1/(x-2), x!=2"],
      solution: [
        { t: "formula", latex: String.raw`f(g(x))=\frac1{x-2},\quad x\ne2.` },
      ],
    },
    {
      id: "fcomp-5",
      statement: String.raw`Найдите область определения функции \(h(x)=\sqrt{x^2-4}\).`,
      hints: [
        String.raw`\(x^2-4\ge0\).`,
        String.raw`\(x\le-2\) или \(x\ge2\).`,
      ],
      answer: String.raw`\((-\infty;-2]\cup[2;+\infty)\)`,
      check: ["x<=-2 or x>=2", "x≤−2 или x≥2", "(-inf,-2] U [2,inf)", "(−∞;−2]∪[2;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`x^2-4\ge0\Rightarrow x\le-2\ \vee\ x\ge2.` },
      ],
    },
    {
      id: "fcomp-6",
      statement: String.raw`Найдите производную функции \(h(x)=(3x-1)^4\).`,
      hints: [
        "Внешняя функция — четвёртая степень.",
        String.raw`\(4(3x-1)^3\cdot3\).`,
      ],
      answer: String.raw`\(12(3x-1)^3\)`,
      check: ["12(3x-1)^3", "12(3x−1)^3"],
      solution: [
        { t: "formula", latex: String.raw`h'(x)=4(3x-1)^3\cdot3=12(3x-1)^3.` },
      ],
    },
    {
      id: "fcomp-7",
      statement: String.raw`Найдите производную функции \(h(x)=\sqrt{4x+1}\).`,
      hints: [
        String.raw`\(g(x)=4x+1\).`,
        String.raw`\(\frac{1}{2\sqrt{4x+1}}\cdot4\).`,
      ],
      answer: String.raw`\(\frac{2}{\sqrt{4x+1}}\)`,
      check: ["2/sqrt(4x+1)", "2/√(4x+1)", "2/sqrt(4x+1)"],
      solution: [
        { t: "formula", latex: String.raw`h'(x)=\frac{4}{2\sqrt{4x+1}}=\frac2{\sqrt{4x+1}}.` },
      ],
    },
    {
      id: "fcomp-8",
      statement: String.raw`Найдите производную функции \(h(x)=e^{2x+1}\).`,
      hints: [
        "Внешняя функция — экспонента.",
        String.raw`\(e^{2x+1}\cdot(2x+1)'\).`,
      ],
      answer: String.raw`\(2e^{2x+1}\)`,
      check: ["2e^(2x+1)", "2e^{2x+1}", "2e^(2x+1)", "2exp(2x+1)"],
      solution: [
        { t: "formula", latex: String.raw`h'(x)=e^{2x+1}\cdot2.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают порядок: \(f(g(x))\) и \(g(f(x))\) — разные функции.`,
    "Не проверяют, что g(x) входит в область определения f.",
    "Считают композицию коммутативной.",
    "В производной сложной функции забывают производную внутренней функции.",
    "Не учитывают ограничения внутренней функции (корни, логарифмы, дроби).",
    "Неверно определяют внешнюю и внутреннюю функции.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Композиция", String.raw`\((f\circ g)(x)=f(g(x))\)`],
      ["Область определения", String.raw`\(D(f\circ g)=\{x\in D(g): g(x)\in D(f)\}\)`],
      ["Порядок", String.raw`Обычно \(f\circ g\ne g\circ f\)`],
      ["Производная", String.raw`\((f(g(x)))'=f'(g(x))g'(x)\)`],
      ["Степень", String.raw`\(((g)^n)'=ng^{n-1}g'\)`],
      ["Корень", String.raw`\((\sqrt g)'=\frac{g'}{2\sqrt g}\)`],
      ["Экспонента", String.raw`\((e^g)'=e^g g'\)`],
      ["Логарифм", String.raw`\((\ln g)'=\frac{g'}g\)`],
    ],
  },

  cards: [
    {
      id: "fcomp-card-1",
      front: "Что такое сложная функция?",
      back: "f(g(x)): сначала внутренняя g, затем внешняя f.",
    },
    {
      id: "fcomp-card-2",
      front: "Как найти область определения f(g(x))?",
      back: "x ∈ D(g) и g(x) ∈ D(f).",
    },
    {
      id: "fcomp-card-3",
      front: "Правило производной сложной функции?",
      back: "(f(g(x)))' = f'(g(x))·g'(x).",
    },
  ],

  related: ["math-func-def", "math-func-inverse", "math-func-power-exp-log"],
};
