/* ============================================================
   Тема «Производная сложной функции».
   Раздел: Производная и исследование функций (математика).
   ============================================================ */

export default {
  id: "math-der-composite",

  theory: [
    { t: "h", text: "Правило дифференцирования сложной функции" },
    {
      t: "definition",
      term: "Сложная функция",
      text: String.raw`Функция \(f(g(x))\), где \(g\) — внутренняя функция, \(f\) — внешняя.`,
    },
    {
      t: "formula",
      latex: String.raw`(f(g(x)))'=f'(g(x))\cdot g'(x)`,
      caption: "Цепное правило",
      variables: String.raw`\(g\) дифференцируема в x, \(f\) — в \(g(x)\).`,
      conditions: "Указанные производные существуют.",
      example: String.raw`\((\sin2x)'=\cos2x\cdot2\).`,
    },
    {
      t: "theorem",
      title: "Производная сложной функции",
      statement: String.raw`Если \(g\) дифференцируема в \(x\), а \(f\) дифференцируема в \(g(x)\), то \((f(g(x)))'=f'(g(x))g'(x)\).`,
      conditions: "Производные существуют.",
      proof: [
        { t: "p", text: String.raw`Пусть \(u=g(x)\). Тогда \(\Delta u\approx g'(x)\Delta x\), а \(\Delta y\approx f'(u)\Delta u\).` },
        { t: "p", text: String.raw`Делим на \(\Delta x\) и переходим к пределу: \(\frac{\Delta y}{\Delta x}\to f'(g(x))g'(x)\).` },
      ],
    },
    { t: "h", text: "Частные случаи" },
    {
      t: "formula",
      latex: String.raw`((g(x))^n)'=n(g(x))^{n-1}g'(x)`,
      caption: "Степень от выражения",
      variables: String.raw`\(n\in\mathbb{R}\).`,
      conditions: "g дифференцируема.",
      example: String.raw`\(((3x+1)^2)'=6(3x+1)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sqrt{g(x)})'=\frac{g'(x)}{2\sqrt{g(x)}}`,
      caption: "Корень от выражения",
      variables: String.raw`\(g(x)>0\).`,
      conditions: String.raw`\(g(x)>0\).`,
      example: String.raw`\((\sqrt{x^2+1})'=\frac{x}{\sqrt{x^2+1}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(e^{g(x)})'=e^{g(x)}g'(x)`,
      caption: "Экспонента от выражения",
      variables: String.raw`\(g\) — дифференцируемая функция.`,
      conditions: "g дифференцируема.",
      example: String.raw`\((e^{2x+1})'=2e^{2x+1}\).`,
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
      t: "formula",
      latex: String.raw`(\ln g(x))'=\frac{g'(x)}{g(x)}`,
      caption: "Логарифм от выражения",
      variables: String.raw`\(g(x)>0\).`,
      conditions: String.raw`\(g(x)>0\).`,
      example: String.raw`\((\ln(x^2+1))'=\frac{2x}{x^2+1}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sin g(x))'=\cos g(x)\cdot g'(x)`,
      caption: "Синус от выражения",
      variables: String.raw`\(g\) — дифференцируемая функция.`,
      conditions: "g дифференцируема.",
      example: String.raw`\((\sin3x)'=3\cos3x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\cos g(x))'=-\sin g(x)\cdot g'(x)`,
      caption: "Косинус от выражения",
      variables: String.raw`\(g\) — дифференцируемая функция.`,
      conditions: "g дифференцируема.",
      example: String.raw`\((\cos x^2)'=-2x\sin x^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`(f(kx+b))'=kf'(kx+b)`,
      caption: "Линейный аргумент",
      variables: String.raw`\(k\ne0\).`,
      conditions: "f дифференцируема.",
      example: String.raw`\((\sin(2x+1))'=2\cos(2x+1)\).`,
    },
    {
      t: "formula",
      latex: String.raw`(f^{-1})'(y)=\frac1{f'(x)},\quad y=f(x)`,
      caption: "Производная обратной функции",
      variables: String.raw`\(f'(x)\ne0\).`,
      conditions: String.raw`\(f'\ne0\) и существует обратная функция.`,
      example: String.raw`Для \(y=x^2\) на \([0;+\infty)\) при x=3: \((f^{-1})'(9)=\frac16\).`,
    },
    {
      t: "theorem",
      title: "Производная обратной функции",
      statement: String.raw`Если \(y=f(x)\) и \(f'(x)\ne0\), то производная обратной функции равна \(\frac1{f'(x)}\).`,
      conditions: String.raw`\(f\) обратима и дифференцируема в окрестности x.`,
      proof: [
        { t: "p", text: String.raw`Дифференцируем тождество \(f(f^{-1}(y))=y\).` },
        { t: "p", text: String.raw`Получаем \(f'(f^{-1}(y))\cdot(f^{-1})'(y)=1\), откуда \((f^{-1})'(y)=\frac1{f'(x)}\).` },
      ],
    },
    {
      t: "svg",
      title: "Цепное правило",
      caption: "Сначала внутренняя функция g, затем внешняя f; производная равна произведению производных внешней и внутренней функций.",
      svg: String.raw`<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Цепное правило дифференцирования">
  <rect class="flow-box" x="40" y="35" width="80" height="46" rx="12"/>
  <rect class="flow-box" x="160" y="35" width="110" height="46" rx="12"/>
  <rect class="flow-box" x="310" y="35" width="110" height="46" rx="12"/>
  <rect class="flow-box flow-box-result" x="460" y="35" width="60" height="46" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="80" y="63">x</text>
    <text x="215" y="63">g(x)=u</text>
    <text x="365" y="63">f(u)=y</text>
    <text x="490" y="63">y</text>
  </g>
  <g class="flow-arrow">
    <line x1="124" y1="58" x2="154" y2="58"/>
    <line x1="274" y1="58" x2="304" y2="58"/>
    <line x1="424" y1="58" x2="454" y2="58"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="158,58 146,53 146,63"/>
    <polygon points="308,58 296,53 296,63"/>
    <polygon points="458,58 446,53 446,63"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="280" y="130">dy/dx = f'(u) · g'(x)</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Производная сложной функции применяется при дифференцировании функций вида sin(2x), e^{x²}, ln(x²+1) и в задачах, где важно правильно выделить внутреннюю и внешнюю функции.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чтобы продифференцировать сложную функцию, дифференцируйте снаружи внутрь и перемножайте производные.",
    blocks: [
      {
        t: "p",
        text: "Например, в (3x + 1)² внешняя функция — квадрат, внутренняя — 3x + 1. Берём производную квадрата (2(3x+1)) и умножаем на производную внутренней (3), получаем 6(3x+1).",
      },
      {
        t: "p",
        text: "Для корня: производная корня умножается на производную подкоренного выражения.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите производную функции \(y=(x^2+1)^3\).`,
      steps: [
        {
          text: String.raw`Внешняя функция — куб, внутренняя — x² + 1.`,
          why: "Разложение на композицию.",
        },
        {
          text: String.raw`\(y'=3(x^2+1)^2\cdot2x\).`,
          why: "Цепное правило.",
        },
        {
          text: String.raw`\(y'=6x(x^2+1)^2\).`,
          why: "Упростили.",
        },
      ],
      answer: String.raw`\(6x(x^2+1)^2\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите производную функции \(y=\sqrt{x^2+1}\).`,
      steps: [
        {
          text: String.raw`Внешняя функция — корень, внутренняя — x² + 1.`,
          why: "Композиция.",
        },
        {
          text: String.raw`\(y'=\frac1{2\sqrt{x^2+1}}\cdot2x\).`,
          why: "Цепное правило.",
        },
        {
          text: String.raw`\(y'=\frac{x}{\sqrt{x^2+1}}\).`,
          why: "Упростили.",
        },
      ],
      answer: String.raw`\(\frac{x}{\sqrt{x^2+1}}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите производную функции \(y=e^{\sin x}\).`,
      steps: [
        {
          text: String.raw`Внешняя функция — экспонента, внутренняя — sin x.`,
          why: "Композиция.",
        },
        {
          text: String.raw`\(y'=e^{\sin x}\cdot\cos x\).`,
          why: "Цепное правило.",
        },
      ],
      answer: String.raw`\(e^{\sin x}\cos x\)`,
    },
  ],

  problems: [
    {
      id: "dcomp-1",
      statement: String.raw`Найдите производную функции \(y=(3x+1)^2\).`,
      hints: [
        "Внешняя функция — квадрат.",
        String.raw`\(2(3x+1)\cdot3\).`,
      ],
      answer: String.raw`\(6(3x+1)\)`,
      check: ["6(3x+1)", "6(3x+1)", "18x+6"],
      solution: [
        { t: "formula", latex: String.raw`y'=2(3x+1)\cdot3=6(3x+1).` },
      ],
    },
    {
      id: "dcomp-2",
      statement: String.raw`Найдите производную функции \(y=(x^2+2)^5\).`,
      hints: [
        "Внешняя функция — пятая степень.",
        String.raw`\(5(x^2+2)^4\cdot2x\).`,
      ],
      answer: String.raw`\(10x(x^2+2)^4\)`,
      check: ["10x(x^2+2)^4", "10x(x²+2)^4", "10x(x^2+2)^4"],
      solution: [
        { t: "formula", latex: String.raw`y'=10x(x^2+2)^4.` },
      ],
    },
    {
      id: "dcomp-3",
      statement: String.raw`Найдите производную функции \(y=\sqrt{4x+1}\).`,
      hints: [
        "Внешняя функция — корень.",
        String.raw`\(\frac1{2\sqrt{4x+1}}\cdot4\).`,
      ],
      answer: String.raw`\(\frac{2}{\sqrt{4x+1}}\)`,
      check: ["2/sqrt(4x+1)", "2/√(4x+1)"],
      solution: [
        { t: "formula", latex: String.raw`y'=\frac2{\sqrt{4x+1}}.` },
      ],
    },
    {
      id: "dcomp-4",
      statement: String.raw`Найдите производную функции \(y=\sin3x\).`,
      hints: [
        "Внутренняя функция — 3x.",
        String.raw`\(\cos3x\cdot3\).`,
      ],
      answer: String.raw`\(3\cos3x\)`,
      check: ["3cos3x", "3cos 3x", "3cos(3x)"],
      solution: [
        { t: "formula", latex: String.raw`y'=3\cos3x.` },
      ],
    },
    {
      id: "dcomp-5",
      statement: String.raw`Найдите производную функции \(y=\cos(x^2)\).`,
      hints: [
        "Внешняя функция — косинус.",
        String.raw`\(-\sin(x^2)\cdot2x\).`,
      ],
      answer: String.raw`\(-2x\sin(x^2)\)`,
      check: ["-2xsin(x^2)", "−2xsin(x²)", "-2x sin(x^2)"],
      solution: [
        { t: "formula", latex: String.raw`y'=-2x\sin(x^2).` },
      ],
    },
    {
      id: "dcomp-6",
      statement: String.raw`Найдите производную функции \(y=e^{2x+1}\).`,
      hints: [
        "Внешняя функция — экспонента.",
        String.raw`\(e^{2x+1}\cdot2\).`,
      ],
      answer: String.raw`\(2e^{2x+1}\)`,
      check: ["2e^(2x+1)", "2e^{2x+1}", "2e^(2x+1)"],
      solution: [
        { t: "formula", latex: String.raw`y'=2e^{2x+1}.` },
      ],
    },
    {
      id: "dcomp-7",
      statement: String.raw`Найдите производную функции \(y=\ln(x^2+1)\).`,
      hints: [
        String.raw`\((\ln g)'=\frac{g'}g\).`,
        String.raw`\(\frac{2x}{x^2+1}\).`,
      ],
      answer: String.raw`\(\frac{2x}{x^2+1}\)`,
      check: ["2x/(x^2+1)", "2x/(x²+1)"],
      solution: [
        { t: "formula", latex: String.raw`y'=\frac{2x}{x^2+1}.` },
      ],
    },
    {
      id: "dcomp-8",
      statement: String.raw`Функция \(f(x)=x^2\) рассматривается на \([0;+\infty)\). Найдите производную обратной функции при \(y=9\).`,
      hints: [
        String.raw`\(f^{-1}(y)=\sqrt y\).`,
        String.raw`\(f'(3)=6\), поэтому \((f^{-1})'(9)=\frac16\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.1667", "0,1667"],
      solution: [
        { t: "formula", latex: String.raw`(f^{-1})'(9)=\frac1{f'(3)}=\frac16.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают умножить на производную внутренней функции.",
    "Неверно определяют внутреннюю и внешнюю функции.",
    "Считают, что производная сложной функции равна произведению производных без подстановки внутренней функции.",
    String.raw`Путают \((f(g(x)))'\) и \((f(x)g(x))'\).`,
    "Забывают про область определения g и f(g(x)).",
    "При производной обратной функции путают x и y.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Цепное правило", String.raw`\((f(g(x)))'=f'(g(x))g'(x)\)`],
      ["Степень", String.raw`\(((g)^n)'=ng^{n-1}g'\)`],
      ["Корень", String.raw`\((\sqrt g)'=\frac{g'}{2\sqrt g}\)`],
      ["Экспонента", String.raw`\((e^g)'=e^g g'\)`],
      ["Логарифм", String.raw`\((\ln g)'=\frac{g'}g\)`],
      ["Показательная", String.raw`\((a^g)'=a^g\ln a\cdot g'\)`],
      ["Синус", String.raw`\((\sin g)'=\cos g\cdot g'\)`],
      ["Косинус", String.raw`\((\cos g)'=-\sin g\cdot g'\)`],
      ["Обратная функция", String.raw`\((f^{-1})'(y)=\frac1{f'(x)}\)`],
    ],
  },

  cards: [
    {
      id: "dcomp-card-1",
      front: "Как дифференцировать сложную функцию?",
      back: "f(g(x))' = f'(g(x))·g'(x).",
    },
    {
      id: "dcomp-card-2",
      front: "Чему равна производная e^{g(x)}?",
      back: "e^{g(x)}·g'(x).",
    },
    {
      id: "dcomp-card-3",
      front: "Как найти производную обратной функции?",
      back: "(f⁻¹)'(y) = 1/f'(x), где y=f(x).",
    },
  ],

  related: ["math-der-rules", "math-der-table", "math-func-inverse"],
};
