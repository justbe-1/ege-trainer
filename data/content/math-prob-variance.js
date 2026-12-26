/* ============================================================
   Тема «Дисперсия».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-variance",

  theory: [
    { t: "h", text: "Дисперсия" },
    {
      t: "definition",
      term: "Дисперсия",
      text: String.raw`Математическое ожидание квадрата отклонения случайной величины от её среднего: \(D(X)=M((X-M(X))^2)\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(X)=M\left((X-M(X))^2\right)`,
      caption: "Определение дисперсии",
      variables: String.raw`\(X\) — случайная величина.`,
      conditions: "Дисперсия неотрицательна.",
      example: String.raw`Для \(X\) с \(M(X)=2{,}1\): дисперсия \(0{,}49\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(X)=M(X^2)-(M(X))^2`,
      caption: "Удобная формула",
      variables: String.raw`\(M(X^2)\) — ожидание квадрата.`,
      conditions: "Конечные моменты.",
      example: String.raw`\(4{,}9-(2{,}1)^2=0{,}49\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sigma=\sqrt{D(X)}`,
      caption: "Среднее квадратическое отклонение",
      variables: String.raw`\(\sigma\) — стандартное отклонение.`,
      conditions: "Дисперсия неотрицательна.",
      example: String.raw`\(D=0{,}49\): \(\sigma=0{,}7\).`,
    },
    { t: "h", text: "Свойства дисперсии" },
    {
      t: "formula",
      latex: String.raw`D(c)=0`,
      caption: "Дисперсия константы",
      variables: String.raw`\(c\) — число.`,
      conditions: "Постоянная величина не имеет разброса.",
      example: String.raw`\(D(5)=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(X+c)=D(X)`,
      caption: "Сдвиг",
      variables: String.raw`\(c\) — число.`,
      conditions: "Сдвиг не меняет разброс.",
      example: String.raw`\(D(X+2)=D(X)\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(kX)=k^2D(X)`,
      caption: "Умножение на число",
      variables: String.raw`\(k\) — число.`,
      conditions: "Дисперсия умножается на квадрат модуля k.",
      example: String.raw`\(D(3X)=9D(X)\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(X+Y)=D(X)+D(Y)`,
      caption: "Дисперсия суммы",
      variables: String.raw`\(X,Y\) — независимые случайные величины.`,
      conditions: "Независимость.",
      example: String.raw`Для независимых \(X,Y\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sigma(X+Y)=\sqrt{\sigma_X^2+\sigma_Y^2}`,
      caption: "Отклонение суммы",
      variables: String.raw`\(X,Y\) — независимые величины.`,
      conditions: "Независимость.",
      example: String.raw`Дисперсии складываются, отклонения — нет.`,
    },
    {
      t: "formula",
      latex: String.raw`D(X)=pq`,
      caption: "Индикатор события",
      variables: String.raw`\(p\) — вероятность, \(q=1-p\).`,
      conditions: "Бернуллиевская случайная величина.",
      example: String.raw`\(p=0{,}3\): \(D=0{,}21\).`,
    },
    {
      t: "formula",
      latex: String.raw`D(X)=npq`,
      caption: "Число успехов в схеме Бернулли",
      variables: String.raw`\(n\) — число испытаний, \(q=1-p\).`,
      conditions: "Схема Бернулли.",
      example: String.raw`\(n=10\), \(p=0{,}2\): \(D=1{,}6\).`,
    },
    {
      t: "theorem",
      title: "Формула дисперсии",
      statement: String.raw`\(D(X)=M(X^2)-(M(X))^2\).`,
      conditions: "M(X²) и M(X) существуют.",
      proof: [
        { t: "p", text: "Раскрывают квадрат отклонения: (X − M(X))² = X² − 2XM(X) + M(X)²." },
        { t: "p", text: "Берут математическое ожидание; линейность даёт формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Свойства дисперсии",
      statement: String.raw`\(D(c)=0\), \(D(X+c)=D(X)\), \(D(kX)=k^2D(X)\).`,
      conditions: "Случайная величина X и числа c, k.",
      proof: [
        { t: "p", text: "Сдвиг не меняет отклонения от среднего." },
        { t: "p", text: "При умножении на k отклонение умножается на k, квадрат — на k²." },
      ],
    },
    {
      t: "theorem",
      title: "Дисперсия суммы независимых величин",
      statement: String.raw`\(D(X+Y)=D(X)+D(Y)\) для независимых X и Y.`,
      conditions: "X и Y независимы.",
      proof: [
        { t: "p", text: "Ковариация независимых величин равна нулю." },
        { t: "p", text: "Поэтому дисперсия суммы равна сумме дисперсий." },
      ],
    },
    {
      t: "svg",
      title: "Дисперсия как мера разброса",
      caption: "Чем больше дисперсия, тем сильнее значения отклоняются от среднего.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Дисперсия как мера разброса">
  <g fill="currentColor">
    <circle cx="240" cy="90" r="7"/><circle cx="250" cy="90" r="7"/><circle cx="260" cy="90" r="7"/><circle cx="270" cy="90" r="7"/><circle cx="280" cy="90" r="7"/>
    <circle cx="130" cy="200" r="7"/><circle cx="180" cy="200" r="7"/><circle cx="230" cy="200" r="7"/><circle cx="280" cy="200" r="7"/><circle cx="330" cy="200" r="7"/><circle cx="380" cy="200" r="7"/><circle cx="430" cy="200" r="7"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15">
    <text x="80" y="60">малый разброс</text>
    <text x="80" y="245">большой разброс</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Дисперсия и среднее квадратическое отклонение применяются для оценки разброса данных, в статистике и в задачах на вероятностные распределения. Важно помнить, что дисперсия имеет квадратные единицы.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Дисперсия показывает, насколько значения случайной величины разбросаны вокруг среднего.",
    blocks: [
      {
        t: "p",
        text: "Если значения близки к среднему, дисперсия мала; если далеко — велика.",
      },
      {
        t: "p",
        text: "Среднее квадратическое отклонение — корень из дисперсии; оно измеряется в тех же единицах, что и величина.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Случайная величина \(X\) принимает значения 1, 2, 3 с вероятностями \(0{,}2\), \(0{,}5\), \(0{,}3\). Найдите дисперсию.`,
      steps: [
        {
          text: String.raw`\(M(X)=2{,}1\).`,
          why: "Математическое ожидание.",
        },
        {
          text: String.raw`\(M(X^2)=1\cdot0{,}2+4\cdot0{,}5+9\cdot0{,}3=4{,}9\).`,
          why: "Ожидание квадрата.",
        },
        {
          text: String.raw`\(D(X)=4{,}9-(2{,}1)^2=0{,}49\).`,
          why: "Формула дисперсии.",
        },
      ],
      answer: String.raw`\(0{,}49\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Бернуллиевская величина имеет \(p=0{,}3\). Найдите дисперсию.`,
      steps: [
        {
          text: String.raw`\(D(X)=pq\).`,
          why: "Формула для индикатора.",
        },
        {
          text: String.raw`\(D(X)=0{,}3\cdot0{,}7=0{,}21\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}21\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`В схеме Бернулли \(n=10\), \(p=0{,}2\). Найдите дисперсию числа успехов.`,
      steps: [
        {
          text: String.raw`\(D(X)=npq\).`,
          why: "Формула биномиальной дисперсии.",
        },
        {
          text: String.raw`\(D(X)=10\cdot0{,}2\cdot0{,}8=1{,}6\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(1{,}6\)`,
    },
  ],

  problems: [
    {
      id: "disp-1",
      statement: String.raw`Случайная величина \(X\) принимает значения 1, 2, 3 с вероятностями \(0{,}2\), \(0{,}5\), \(0{,}3\). Найдите \(D(X)\).`,
      hints: [
        String.raw`\(M(X)=2{,}1\), \(M(X^2)=4{,}9\).`,
        String.raw`\(D=4{,}9-4{,}41=0{,}49\).`,
      ],
      answer: String.raw`\(0{,}49\)`,
      check: ["0.49", "0,49"],
      solution: [
        { t: "formula", latex: String.raw`D(X)=0{,}49.` },
      ],
    },
    {
      id: "disp-2",
      statement: String.raw`Случайная величина \(X\) принимает значения 0, 1, 2 с вероятностями \(0{,}3\), \(0{,}4\), \(0{,}3\). Найдите \(D(X)\).`,
      hints: [
        String.raw`\(M(X)=1\), \(M(X^2)=1{,}6\).`,
        String.raw`\(D=0{,}6\).`,
      ],
      answer: String.raw`\(0{,}6\)`,
      check: ["0.6", "0,6", "3/5"],
      solution: [
        { t: "formula", latex: String.raw`D(X)=0{,}6.` },
      ],
    },
    {
      id: "disp-3",
      statement: String.raw`Бернуллиевская величина имеет \(p=0{,}3\). Найдите дисперсию.`,
      hints: [
        String.raw`\(D=pq\).`,
        String.raw`\(0{,}21\).`,
      ],
      answer: String.raw`\(0{,}21\)`,
      check: ["0.21", "0,21"],
      solution: [
        { t: "formula", latex: String.raw`D(X)=0{,}21.` },
      ],
    },
    {
      id: "disp-4",
      statement: String.raw`В схеме Бернулли \(n=10\), \(p=0{,}2\). Найдите дисперсию.`,
      hints: [
        String.raw`\(D=npq\).`,
        String.raw`\(1{,}6\).`,
      ],
      answer: String.raw`\(1{,}6\)`,
      check: ["1.6", "1,6", "8/5"],
      solution: [
        { t: "formula", latex: String.raw`D(X)=1{,}6.` },
      ],
    },
    {
      id: "disp-5",
      statement: String.raw`В схеме Бернулли \(n=20\), \(p=0{,}5\). Найдите дисперсию.`,
      hints: [
        String.raw`\(D=20\cdot0{,}5\cdot0{,}5\).`,
        String.raw`\(5\).`,
      ],
      answer: "5",
      check: ["5"],
      solution: [
        { t: "formula", latex: String.raw`D(X)=5.` },
      ],
    },
    {
      id: "disp-6",
      statement: String.raw`\(D(X)=4\). Найдите \(D(3X)\).`,
      hints: [
        String.raw`\(D(kX)=k^2D(X)\).`,
        String.raw`\(9\cdot4=36\).`,
      ],
      answer: "36",
      check: ["36"],
      solution: [
        { t: "formula", latex: String.raw`D(3X)=36.` },
      ],
    },
    {
      id: "disp-7",
      statement: String.raw`Дисперсия равна \(0{,}49\). Найдите среднее квадратическое отклонение.`,
      hints: [
        String.raw`\(\sigma=\sqrt{0{,}49}\).`,
        String.raw`\(0{,}7\).`,
      ],
      answer: String.raw`\(0{,}7\)`,
      check: ["0.7", "0,7", "7/10"],
      solution: [
        { t: "formula", latex: String.raw`\sigma=0{,}7.` },
      ],
    },
    {
      id: "disp-8",
      statement: String.raw`Дисперсия равна 9. Найдите среднее квадратическое отклонение.`,
      hints: [
        String.raw`\(\sigma=\sqrt9\).`,
        String.raw`\(3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\sigma=3.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают возвести отклонение в квадрат.",
    "Считают, что дисперсия может быть отрицательной.",
    "Путают дисперсию и среднее квадратическое отклонение.",
    "Забывают возвести коэффициент в квадрат: D(kX)=k²D(X).",
    "Применяют D(X+Y)=D(X)+D(Y) для зависимых величин.",
    "Путают дисперсию индикатора pq с p.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Определение", String.raw`\(D(X)=M((X-M(X))^2)\)`],
      ["Формула", String.raw`\(D(X)=M(X^2)-(M(X))^2\)`],
      ["Отклонение", String.raw`\(\sigma=\sqrt{D(X)}\)`],
      ["Константа", String.raw`\(D(c)=0\)`],
      ["Сдвиг", String.raw`\(D(X+c)=D(X)\)`],
      ["Множитель", String.raw`\(D(kX)=k^2D(X)\)`],
      ["Сумма", String.raw`\(D(X+Y)=D(X)+D(Y)\)`],
      ["Бернулли", String.raw`\(D(X)=pq\)`],
      ["Биномиальное", String.raw`\(D(X)=npq\)`],
    ],
  },

  cards: [
    {
      id: "disp-card-1",
      front: "Определение дисперсии?",
      back: "D(X) = M((X − M(X))²).",
    },
    {
      id: "disp-card-2",
      front: "Рабочая формула дисперсии?",
      back: "D(X) = M(X²) − (M(X))².",
    },
    {
      id: "disp-card-3",
      front: "Дисперсия биномиальной величины?",
      back: "npq.",
    },
  ],

  related: ["math-prob-expectation", "math-prob-bernoulli", "math-prob-normal"],
};
