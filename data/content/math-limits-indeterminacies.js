/* ============================================================
   Тема «Раскрытие неопределённостей».
   Раздел: Пределы и непрерывность (математика).
   ============================================================ */

export default {
  id: "math-limits-indeterminacies",

  theory: [
    { t: "h", text: "Неопределённости и методы их раскрытия" },
    {
      t: "definition",
      term: "Неопределённость",
      text: String.raw`Ситуация, когда при подстановке предела выражение принимает вид \(\frac00\) или \(\frac{\infty}{\infty}\); требуется дополнительное преобразование.`,
    },
    {
      t: "p",
      text: "Для 0/0 используют разложение на множители, сокращение, умножение на сопряжённое; для ∞/∞ — деление на старшую степень. Главное — преобразовать выражение так, чтобы неопределённость исчезла.",
    },
    {
      t: "formula",
      latex: String.raw`(\sqrt A-\sqrt B)(\sqrt A+\sqrt B)=A-B`,
      caption: "Формула сопряжённого",
      variables: String.raw`\(A\ge0\), \(B\ge0\).`,
      conditions: "Позволяет избавиться от разности корней.",
      example: String.raw`\(\sqrt{x+1}-1=\frac{x}{\sqrt{x+1}+1}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{\sqrt B-\sqrt C}=\frac{A(\sqrt B+\sqrt C)}{B-C}`,
      caption: "Умножение на сопряжённое",
      variables: String.raw`\(B\ge0\), \(C\ge0\), \(B\ne C\).`,
      conditions: "Применяется для раскрытия неопределённости с корнями.",
      example: String.raw`\(\frac{1}{\sqrt{x+4}-2}=\frac{\sqrt{x+4}+2}{x}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{x^2-a^2}{x-a}=x+a,\quad x\ne a`,
      caption: "Разность квадратов",
      variables: String.raw`\(x\ne a\).`,
      conditions: "Сокращение общего множителя x − a.",
      example: String.raw`\(\frac{x^2-4}{x-2}=x+2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{x^3-a^3}{x-a}=x^2+ax+a^2,\quad x\ne a`,
      caption: "Разность кубов",
      variables: String.raw`\(x\ne a\).`,
      conditions: "Сокращение общего множителя x − a.",
      example: String.raw`\(\frac{x^3-1}{x-1}=x^2+x+1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{x^n-a^n}{x-a}=x^{n-1}+x^{n-2}a+\ldots+a^{n-1}`,
      caption: "Разность n-х степеней",
      variables: String.raw`\(n\in\mathbb{N}\), \(x\ne a\).`,
      conditions: "Формула позволяет сократить множитель x − a.",
      example: String.raw`\(\frac{x^3-8}{x-2}=x^2+2x+4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}\frac{P(x)}{Q(x)}=\lim_{x\to a}\frac{P_1(x)}{Q_1(x)}`,
      caption: "Сокращение общего множителя",
      variables: String.raw`\(P(x)=(x-a)P_1(x)\), \(Q(x)=(x-a)Q_1(x)\).`,
      conditions: String.raw`\(x\ne a\), \(Q_1(a)\ne0\).`,
      example: String.raw`\(\lim_{x\to2}\frac{x^2-4}{x-2}=\lim_{x\to2}(x+2)=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to\infty}\frac{a_kx^k+\ldots}{b_kx^k+\ldots}=\frac{a_k}{b_k}`,
      caption: "Предел с одинаковыми старшими степенями",
      variables: String.raw`\(a_k\ne0\), \(b_k\ne0\).`,
      conditions: "Степени числителя и знаменателя равны.",
      example: String.raw`\(\lim\frac{3x^2+2x}{x^2+5}=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to\infty}\frac{a_kx^k+\ldots}{b_mx^m+\ldots}=0,\quad k<m`,
      caption: "Степень числителя меньше",
      variables: String.raw`\(k<m\).`,
      conditions: "Знаменатель растёт быстрее числителя.",
      example: String.raw`\(\lim\frac{x+1}{x^2+1}=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to\infty}\frac1{x^p}=0,\quad p>0`,
      caption: "Степень в знаменателе",
      variables: String.raw`\(p>0\).`,
      conditions: "При x → +∞.",
      example: String.raw`\(\lim\frac1{x^2}=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to\infty}x^p=+\infty,\quad p>0`,
      caption: "Степень растёт",
      variables: String.raw`\(p>0\).`,
      conditions: "При x → +∞.",
      example: String.raw`\(x^2\to+\infty\).`,
    },
    {
      t: "theorem",
      title: "Сокращение общего множителя",
      statement: String.raw`Если \(P(x)=(x-a)P_1(x)\), \(Q(x)=(x-a)Q_1(x)\) и \(Q_1(a)\ne0\), то \(\lim_{x\to a}\frac{P(x)}{Q(x)}=\lim_{x\to a}\frac{P_1(x)}{Q_1(x)}\).`,
      conditions: String.raw`\(x\ne a\), \(Q_1(a)\ne0\).`,
      proof: [
        { t: "p", text: String.raw`При \(x\ne a\) дробь \(\frac{P(x)}{Q(x)}\) равна \(\frac{P_1(x)}{Q_1(x)}\).` },
        { t: "p", text: "Предел не зависит от значения в точке a, поэтому можно сократить." },
      ],
    },
    {
      t: "theorem",
      title: "Умножение на сопряжённое",
      statement: String.raw`Умножение числителя и знаменателя на \(\sqrt B+\sqrt C\) заменяет разность корней на \(B-C\).`,
      conditions: String.raw`\(B\ge0\), \(C\ge0\), \(B\ne C\).`,
      proof: [
        { t: "p", text: String.raw`По формуле разности квадратов: \((\sqrt B-\sqrt C)(\sqrt B+\sqrt C)=B-C\).` },
        { t: "p", text: "Домножение числителя и знаменателя на одно и то же выражение не меняет дробь." },
      ],
    },
    {
      t: "theorem",
      title: "Деление на старшую степень",
      statement: String.raw`При вычислении \(\lim_{x\to\infty}\frac{P(x)}{Q(x)}\) делят числитель и знаменатель на старшую степень x; при равных старших степенях предел равен отношению коэффициентов.`,
      conditions: "P, Q — многочлены.",
      proof: [
        { t: "p", text: String.raw`После деления на \(x^k\) члены с меньшими степенями стремятся к нулю.` },
        { t: "p", text: "Остаётся отношение старших коэффициентов или 0, если степень знаменателя больше." },
      ],
    },
    {
      t: "svg",
      title: "Два основных пути раскрытия неопределённостей",
      caption: "Для 0/0 разлагают на множители или умножают на сопряжённое; для ∞/∞ делят на старшую степень.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Методы раскрытия неопределённостей">
  <rect class="flow-box" x="60" y="25" width="190" height="44" rx="12"/>
  <rect class="flow-box" x="310" y="25" width="190" height="44" rx="12"/>
  <rect class="flow-box" x="60" y="105" width="190" height="44" rx="12"/>
  <rect class="flow-box" x="310" y="105" width="190" height="44" rx="12"/>
  <rect class="flow-box flow-box-result" x="120" y="200" width="320" height="44" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="155" y="53">0/0</text>
    <text x="405" y="53">∞/∞</text>
    <text x="155" y="133">множители, сопряжённое</text>
    <text x="405" y="133">деление на старшую степень</text>
    <text x="280" y="228">Преобразовать и вычислить предел</text>
  </g>
  <g class="flow-arrow">
    <line x1="155" y1="71" x2="155" y2="99"/>
    <line x1="405" y1="71" x2="405" y2="99"/>
    <line x1="155" y1="151" x2="250" y2="194"/>
    <line x1="405" y1="151" x2="330" y2="194"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="155,103 150,91 160,91"/>
    <polygon points="405,103 400,91 410,91"/>
    <polygon points="256,198 244,195 250,185"/>
    <polygon points="324,198 336,195 330,185"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Раскрытие неопределённостей применяется при вычислении пределов, исследовании непрерывности и в начале темы производной. После преобразования важно проверить, что новые выражения определены вблизи точки предела.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Если при подстановке получается 0/0 или ∞/∞, выражение нужно преобразовать.",
    blocks: [
      {
        t: "p",
        text: "В случае 0/0 часто помогает разложить числитель и знаменатель на множители и сократить общий множитель. Если есть корни — умножить на сопряжённое.",
      },
      {
        t: "p",
        text: "В случае ∞/∞ делят числитель и знаменатель на самую большую степень x. Тогда лишние степени превращаются в 1/x, 1/x² и стремятся к нулю.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\lim_{x\to2}\frac{x^2-4}{x-2}\).`,
      steps: [
        {
          text: String.raw`\(\frac{(x-2)(x+2)}{x-2}=x+2\).`,
          why: "Сократили общий множитель при x ≠ 2.",
        },
        {
          text: String.raw`\(\lim_{x\to2}(x+2)=4\).`,
          why: "Подставили x = 2.",
        },
      ],
      answer: "4",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{3x^2+2x}{x^2-5}\).`,
      steps: [
        {
          text: "Разделим на x².",
          why: "Старшая степень числителя и знаменателя одинакова.",
        },
        {
          text: String.raw`\(\frac{3+\frac2x}{1-\frac5{x^2}}\).`,
          why: "Получили дроби, стремящиеся к нулю.",
        },
        {
          text: String.raw`\(\frac{3+0}{1-0}=3\).`,
          why: "Предел.",
        },
      ],
      answer: "3",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}\).`,
      steps: [
        {
          text: "Умножим числитель и знаменатель на сопряжённое: √(x+4)+2.",
          why: "Избавляемся от разности корней.",
        },
        {
          text: String.raw`\(\frac{x+4-4}{x(\sqrt{x+4}+2)}=\frac1{\sqrt{x+4}+2}\).`,
          why: "Сократили x при x ≠ 0.",
        },
        {
          text: String.raw`\(\frac1{2+2}=\frac14\).`,
          why: "Подставили x = 0.",
        },
      ],
      answer: String.raw`\(\frac14\)`,
    },
  ],

  problems: [
    {
      id: "limind-1",
      statement: String.raw`Вычислите \(\lim_{x\to3}\frac{x^2-9}{x-3}\).`,
      hints: [
        "Разложите числитель.",
        String.raw`\(x^2-9=(x-3)(x+3)\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`\lim_{x\to3}(x+3)=6.` },
      ],
    },
    {
      id: "limind-2",
      statement: String.raw`Вычислите \(\lim_{x\to1}\frac{x^3-1}{x-1}\).`,
      hints: [
        "Разложите разность кубов.",
        String.raw`\(x^3-1=(x-1)(x^2+x+1)\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\lim_{x\to1}(x^2+x+1)=3.` },
      ],
    },
    {
      id: "limind-3",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{2x+1}{x+3}\).`,
      hints: [
        "Разделите на x.",
        String.raw`\(\frac{2+\frac1x}{1+\frac3x}\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{2x+1}{x+3}=2.` },
      ],
    },
    {
      id: "limind-4",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{3x^2+1}{x^2-2}\).`,
      hints: [
        "Старшие степени одинаковы.",
        "Отношение коэффициентов 3/1.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{3x^2+1}{x^2-2}=3.` },
      ],
    },
    {
      id: "limind-5",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\sqrt{x+1}-1}{x}\).`,
      hints: [
        "Умножьте на сопряжённое.",
        String.raw`\(\frac{x}{x(\sqrt{x+1}+1)}\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{\sqrt{x+1}-1}{x}=\frac12.` },
      ],
    },
    {
      id: "limind-6",
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{\sqrt{x+9}-3}{x}\).`,
      hints: [
        "Умножьте на сопряжённое.",
        String.raw`\(\frac{x}{x(\sqrt{x+9}+3)}\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.1667", "0,1667"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{\sqrt{x+9}-3}{x}=\frac16.` },
      ],
    },
    {
      id: "limind-7",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{x+1}{x^2+1}\).`,
      hints: [
        "Степень знаменателя больше.",
        "Разделите на x².",
      ],
      answer: "0",
      check: ["0"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{x+1}{x^2+1}=0.` },
      ],
    },
    {
      id: "limind-8",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{4x^3+2x}{2x^3-x^2+1}\).`,
      hints: [
        "Старшие степени одинаковы.",
        "Отношение коэффициентов 4/2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{4x^3+2x}{2x^3-x^2+1}=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Подставляют значение и останавливаются на неопределённости 0/0.",
    "Сокращают выражение, не убедившись, что сокращаемый множитель не равен нулю вблизи точки.",
    "При умножении на сопряжённое забывают домножить и знаменатель.",
    "Делят на неверную степень x при вычислении предела на бесконечности.",
    "Считают, что ∞/∞ всегда равно 1.",
    "Забывают, что при x → +∞ знак предела зависит от старших коэффициентов.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Ситуация", "Приём"],
    rows: [
      ["0/0, многочлены", "Разложить на множители и сократить"],
      ["0/0, корни", "Умножить на сопряжённое"],
      ["∞/∞, многочлены", "Разделить на старшую степень x"],
      ["Равные степени", "Отношение старших коэффициентов"],
      ["Степень числителя меньше", "Предел 0"],
      ["Сопряжённое", String.raw`\((\sqrt A-\sqrt B)(\sqrt A+\sqrt B)=A-B\)`],
      ["Разность квадратов", String.raw`\(\frac{x^2-a^2}{x-a}=x+a\)`],
      ["Разность кубов", String.raw`\(\frac{x^3-a^3}{x-a}=x^2+ax+a^2\)`],
    ],
  },

  cards: [
    {
      id: "limind-card-1",
      front: "Как раскрыть 0/0 с многочленами?",
      back: "Разложить числитель и знаменатель на множители и сократить.",
    },
    {
      id: "limind-card-2",
      front: "Как раскрыть неопределённость с корнями?",
      back: "Умножить числитель и знаменатель на сопряжённое выражение.",
    },
    {
      id: "limind-card-3",
      front: "Как вычислить ∞/∞ для многочленов?",
      back: "Разделить числитель и знаменатель на старшую степень x.",
    },
  ],

  related: ["math-limits-function", "math-limits-continuity", "math-pow-roots"],
};
