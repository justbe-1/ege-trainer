/* ============================================================
   Тема «Системы и совокупности неравенств».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-systems",

  theory: [
    { t: "h", text: "Системы и совокупности неравенств" },
    {
      t: "definition",
      term: "Система неравенств",
      text: "Несколько неравенств, для которых нужно найти значения переменной, удовлетворяющие всем неравенствам одновременно.",
    },
    {
      t: "definition",
      term: "Совокупность неравенств",
      text: "Несколько неравенств, для которых нужно найти значения переменной, удовлетворяющие хотя бы одному из них.",
    },
    {
      t: "definition",
      term: "Пересечение и объединение",
      text: "Система соответствует пересечению множеств решений, совокупность — их объединению.",
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}x>a,\\x<b\end{cases}\Leftrightarrow a<x<b,\quad a<b`,
      caption: "Система двух неравенств",
      variables: String.raw`\(a<b\) — числа.`,
      conditions: String.raw`При \(a\ge b\) решений нет.`,
      example: String.raw`\(\begin{cases}x>2,\\x<5\end{cases}\Leftrightarrow 2<x<5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}x\ge a,\\x\le b\end{cases}\Leftrightarrow a\le x\le b,\quad a\le b`,
      caption: "Система с нестрогими неравенствами",
      variables: String.raw`\(a\le b\).`,
      conditions: String.raw`При \(a>b\) решений нет.`,
      example: String.raw`\(\begin{cases}x\ge2,\\x\le5\end{cases}\Leftrightarrow 2\le x\le5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}x>a,\\x>c\end{cases}\Leftrightarrow x>\max(a,c)`,
      caption: "Система двух нижних ограничений",
      variables: String.raw`\(a,c\) — числа.`,
      conditions: "Берётся большее из двух ограничений.",
      example: String.raw`\(\begin{cases}x>2,\\x>5\end{cases}\Leftrightarrow x>5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}x<a,\\x<c\end{cases}\Leftrightarrow x<\min(a,c)`,
      caption: "Система двух верхних ограничений",
      variables: String.raw`\(a,c\) — числа.`,
      conditions: "Берётся меньшее из двух ограничений.",
      example: String.raw`\(\begin{cases}x<2,\\x<5\end{cases}\Leftrightarrow x<2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}x\le a,\\x\ge c\end{cases}\Leftrightarrow c\le x\le a,\quad c\le a`,
      caption: "Система с противоположными знаками",
      variables: String.raw`\(c\le a\).`,
      conditions: String.raw`При \(c>a\) решений нет.`,
      example: String.raw`\(\begin{cases}x\le5,\\x\ge2\end{cases}\Leftrightarrow 2\le x\le5\).`,
    },
    {
      t: "formula",
      latex: String.raw`x\in A\cap B\Leftrightarrow x\in A\ \wedge\ x\in B`,
      caption: "Пересечение множеств",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "Система неравенств — это пересечение.",
      example: String.raw`\(x\in(2;5)\cap[3;7)\Leftrightarrow x\in[3;5)\).`,
    },
    {
      t: "formula",
      latex: String.raw`x\in A\cup B\Leftrightarrow x\in A\ \vee\ x\in B`,
      caption: "Объединение множеств",
      variables: String.raw`\(A,B\) — множества.`,
      conditions: "Совокупность неравенств — это объединение.",
      example: String.raw`\(x\in(-\infty;1)\cup(3;+\infty)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left[\begin{gathered}x<a,\\x>b\end{gathered}\right.\Leftrightarrow x<a\ \vee\ x>b`,
      caption: "Совокупность двух неравенств",
      variables: String.raw`\(a,b\) — числа.`,
      conditions: "Любое из условий подходит.",
      example: String.raw`\(\left[\begin{gathered}x<-1,\\x>2\end{gathered}\right.\Leftrightarrow x<-1\ \vee\ x>2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}x\ge a,\\x\le a\end{cases}\Leftrightarrow x=a`,
      caption: "Единственное решение системы",
      variables: String.raw`\(a\) — число.`,
      conditions: "Оба неравенства выполняются только в одной точке.",
      example: String.raw`\(\begin{cases}x\ge3,\\x\le3\end{cases}\Leftrightarrow x=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\begin{cases}x<a,\\x>a\end{cases}\Leftrightarrow x\in\varnothing`,
      caption: "Система без решений",
      variables: String.raw`\(a\) — число.`,
      conditions: "Строгие неравенства в противоположные стороны.",
      example: String.raw`\(\begin{cases}x<1,\\x>1\end{cases}\) — решений нет.`,
    },
    {
      t: "theorem",
      title: "Система — пересечение решений",
      statement: "Множество решений системы неравенств равно пересечению множеств решений каждого неравенства.",
      conditions: "Все неравенства рассматриваются на одной числовой прямой.",
      proof: [
        { t: "p", text: "Значение x удовлетворяет системе тогда и только тогда, когда оно удовлетворяет каждому неравенству." },
        { t: "p", text: "Это и есть определение пересечения множеств." },
      ],
    },
    {
      t: "theorem",
      title: "Совокупность — объединение решений",
      statement: "Множество решений совокупности неравенств равно объединению множеств решений каждого неравенства.",
      conditions: "Достаточно выполнения хотя бы одного неравенства.",
      proof: [
        { t: "p", text: "Значение x удовлетворяет совокупности тогда и только тогда, когда удовлетворяет хотя бы одному неравенству." },
        { t: "p", text: "Это определение объединения множеств." },
      ],
    },
    {
      t: "theorem",
      title: "Два неравенства с одной переменной",
      statement: String.raw`Система \(\begin{cases}x>a,\\x<b\end{cases}\) при \(a<b\) имеет решение \((a;b)\); при \(a\ge b\) решений нет.`,
      conditions: String.raw`\(a,b\) — числа.`,
      proof: [
        { t: "p", text: "Нужно одновременно быть правее a и левее b." },
        { t: "p", text: "Это возможно ровно при a < b; иначе промежутки не пересекаются." },
      ],
    },
    {
      t: "svg",
      title: "Система и совокупность на числовой прямой",
      caption: "Сверху показана система x > −1 и x ≤ 3: пересечение даёт (−1; 3]. Снизу — совокупность x ≤ −2 или x > 4: объединение даёт два луча.",
      svg: String.raw`<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Система и совокупность неравенств на числовой прямой">
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="14" text-anchor="middle">
    <text x="280" y="24">Система: x &gt; −1 и x ≤ 3</text>
    <text x="280" y="144">Совокупность: x ≤ −2 или x &gt; 4</text>
  </g>
  <line x1="40" y1="80" x2="520" y2="80" stroke="currentColor" stroke-width="2"/>
  <line x1="200" y1="80" x2="380" y2="80" stroke="currentColor" stroke-width="6"/>
  <polygon points="532,80 520,74 520,86" fill="currentColor"/>
  <circle cx="200" cy="80" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="380" cy="80" r="6" fill="currentColor"/>
  <line x1="40" y1="200" x2="520" y2="200" stroke="currentColor" stroke-width="2"/>
  <line x1="40" y1="200" x2="180" y2="200" stroke="currentColor" stroke-width="6"/>
  <line x1="400" y1="200" x2="520" y2="200" stroke="currentColor" stroke-width="6"/>
  <polygon points="532,200 520,194 520,206" fill="currentColor"/>
  <circle cx="180" cy="200" r="6" fill="currentColor"/>
  <circle cx="400" cy="200" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="200" y="110">−1</text>
    <text x="380" y="110">3</text>
    <text x="180" y="230">−2</text>
    <text x="400" y="230">4</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Системы и совокупности неравенств применяются при решении уравнений с модулем, логарифмических и показательных неравенств, а также в задачах с несколькими ограничениями. Решения удобно изображать на числовой прямой.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Система — это «И», совокупность — это «ИЛИ».",
    blocks: [
      {
        t: "p",
        text: "В системе должны выполняться все неравенства сразу, поэтому решения пересекаются. В совокупности достаточно одного неравенства, поэтому решения объединяются.",
      },
      {
        t: "p",
        text: "На числовой прямой систему удобно показывать наложением штриховок, а совокупность — объединением двух лучей.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите систему \(\begin{cases}x>2,\\x\le5.\end{cases}\)`,
      steps: [
        {
          text: "Нужны числа больше 2 и не больше 5.",
          why: "Условия системы выполняются одновременно.",
        },
        {
          text: String.raw`\(2<x\le5\).`,
          why: "Пересечение промежутков.",
        },
      ],
      answer: String.raw`\((2;5]\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите систему \(\begin{cases}x^2-4<0,\\x\ge1.\end{cases}\)`,
      steps: [
        {
          text: String.raw`\(x^2-4<0\Leftrightarrow -2<x<2\).`,
          why: "Разложили на множители.",
        },
        {
          text: String.raw`Пересекаем с \(x\ge1\): \(1\le x<2\).`,
          why: "Система — пересечение.",
        },
      ],
      answer: String.raw`\([1;2)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите систему \(\begin{cases}x^2-9\ge0,\\x<4.\end{cases}\)`,
      steps: [
        {
          text: String.raw`\(x^2-9\ge0\Leftrightarrow x\le-3\) или \(x\ge3\).`,
          why: "Квадратное неравенство.",
        },
        {
          text: String.raw`Пересекаем с \(x<4\): \(x\le-3\) или \(3\le x<4\).`,
          why: "Система.",
        },
      ],
      answer: String.raw`\((-\infty;-3]\cup[3;4)\)`,
    },
  ],

  problems: [
    {
      id: "insys-1",
      statement: String.raw`Решите систему \(\begin{cases}x>1,\\x\le4.\end{cases}\)`,
      hints: [
        "Пересечение промежутков.",
        String.raw`\(1<x\le4\).`,
      ],
      answer: String.raw`\((1;4]\)`,
      check: ["1<x<=4", "(1;4]"],
      solution: [
        { t: "formula", latex: String.raw`\begin{cases}x>1,\\x\le4\end{cases}\Leftrightarrow 1<x\le4.` },
      ],
    },
    {
      id: "insys-2",
      statement: String.raw`Решите систему \(\begin{cases}x\le-2,\\x>-5.\end{cases}\)`,
      hints: [
        "Нужно одновременно быть больше −5 и не больше −2.",
        String.raw`\(-5<x\le-2\).`,
      ],
      answer: String.raw`\((-5;-2]\)`,
      check: ["-5<x<=-2", "(-5;-2]"],
      solution: [
        { t: "formula", latex: String.raw`-5<x\le-2.` },
      ],
    },
    {
      id: "insys-3",
      statement: String.raw`Решите систему \(\begin{cases}x\ge0,\\x<3.\end{cases}\)`,
      hints: [
        "Условия: x не меньше 0 и x меньше 3.",
        String.raw`\(0\le x<3\).`,
      ],
      answer: String.raw`\([0;3)\)`,
      check: ["0<=x<3", "[0;3)"],
      solution: [
        { t: "formula", latex: String.raw`0\le x<3.` },
      ],
    },
    {
      id: "insys-4",
      statement: String.raw`Решите систему \(\begin{cases}x^2-1\le0,\\x>0.\end{cases}\)`,
      hints: [
        String.raw`\(x^2-1\le0\Leftrightarrow -1\le x\le1\).`,
        "Пересеките с x > 0.",
      ],
      answer: String.raw`\((0;1]\)`,
      check: ["0<x<=1", "(0;1]"],
      solution: [
        { t: "formula", latex: String.raw`-1\le x\le1,\ x>0\Rightarrow 0<x\le1.` },
      ],
    },
    {
      id: "insys-5",
      statement: String.raw`Решите систему \(\begin{cases}x^2-4>0,\\x\le3.\end{cases}\)`,
      hints: [
        String.raw`\(x^2-4>0\Leftrightarrow x<-2\) или \(x>2\).`,
        "Пересеките с x ≤ 3.",
      ],
      answer: String.raw`\((-\infty;-2)\cup(2;3]\)`,
      check: ["x<-2 or 2<x<=3", "x<−2 или 2<x≤3", "(-inf,-2) U (2,3]", "(−∞;−2)∪(2;3]"],
      solution: [
        { t: "formula", latex: String.raw`x<-2\ \vee\ x>2,\quad x\le3\Rightarrow x<-2\ \vee\ 2<x\le3.` },
      ],
    },
    {
      id: "insys-6",
      statement: String.raw`Решите совокупность \(\left[\begin{gathered}x<-1,\\x\ge2.\end{gathered}\right.\)`,
      hints: [
        "Это объединение двух лучей.",
        String.raw`\((-\infty;-1)\cup[2;+\infty)\).`,
      ],
      answer: String.raw`\((-\infty;-1)\cup[2;+\infty)\)`,
      check: ["x<-1 or x>=2", "x<−1 или x≥2", "(-inf,-1) U [2,inf)", "(−∞;−1)∪[2;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`x<-1\ \vee\ x\ge2.` },
      ],
    },
    {
      id: "insys-7",
      statement: String.raw`Решите систему \(\begin{cases}\frac{x-1}{x+2}\ge0,\\x\le3.\end{cases}\)`,
      hints: [
        String.raw`Первое неравенство: \((-\infty;-2)\cup[1;+\infty)\).`,
        "Пересеките с x ≤ 3.",
      ],
      answer: String.raw`\((-\infty;-2)\cup[1;3]\)`,
      check: ["x<-2 or 1<=x<=3", "x<−2 или 1≤x≤3", "(-inf,-2) U [1,3]", "(−∞;−2)∪[1;3]"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x-1}{x+2}\ge0\Leftrightarrow x<-2\ \vee\ x\ge1.` },
        { t: "formula", latex: String.raw`x\le3\Rightarrow x<-2\ \vee\ 1\le x\le3.` },
      ],
    },
    {
      id: "insys-8",
      statement: String.raw`Решите систему \(\begin{cases}x^2-5x+6\le0,\\x^2-4>0.\end{cases}\)`,
      hints: [
        String.raw`Первое: \(2\le x\le3\).`,
        String.raw`Второе: \(x<-2\) или \(x>2\).`,
      ],
      answer: String.raw`\((2;3]\)`,
      check: ["2<x<=3", "(2;3]"],
      solution: [
        { t: "formula", latex: String.raw`2\le x\le3,\quad x<-2\ \vee\ x>2\Rightarrow 2<x\le3.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают систему и совокупность: система — «И», совокупность — «ИЛИ».",
    "Берут объединение вместо пересечения или наоборот.",
    "Неверно изображают решения на числовой прямой и теряют концы.",
    "Не учитывают, что строгое неравенство не включает границу.",
    "Забывают проверить ОДЗ при переходе к произведению или дроби.",
    "Не учитывают пустое пересечение: система может не иметь решений.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Смысл"],
    rows: [
      ["Система", "Пересечение решений, «И»"],
      ["Совокупность", "Объединение решений, «ИЛИ»"],
      ["x > a и x < b", String.raw`\((a;b)\) при \(a<b\)`],
      ["x > a и x > c", String.raw`\(x>\max(a,c)\)`],
      ["x < a и x < c", String.raw`\(x<\min(a,c)\)`],
      ["x ≥ a и x ≤ b", String.raw`\([a;b]\) при \(a\le b\)`],
      ["x ∈ A ∩ B", String.raw`\(x\in A\wedge x\in B\)`],
      ["x ∈ A ∪ B", String.raw`\(x\in A\vee x\in B\)`],
    ],
  },

  cards: [
    {
      id: "insys-card-1",
      front: "Чем система отличается от совокупности?",
      back: "Система — все условия одновременно (пересечение), совокупность — хотя бы одно (объединение).",
    },
    {
      id: "insys-card-2",
      front: String.raw`Как решить \(\begin{cases}x>a\\x<b\end{cases}\)?`,
      back: String.raw`\((a;b)\) при \(a<b\), иначе решений нет.`,
    },
    {
      id: "insys-card-3",
      front: "Как изобразить решение системы на прямой?",
      back: "Наложить штриховки и взять их пересечение.",
    },
  ],

  related: ["math-ineq-linear-quad", "math-ineq-intervals", "math-ineq-rational"],
};
