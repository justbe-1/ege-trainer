/* ============================================================
   Тема «Предел функции».
   Раздел: Пределы и непрерывность (математика).
   ============================================================ */

export default {
  id: "math-limits-function",

  theory: [
    { t: "h", text: "Предел функции в точке" },
    {
      t: "definition",
      term: "Предел функции",
      text: String.raw`Число \(L\) называют пределом функции \(f(x)\) при \(x\to a\), если для любого \(\varepsilon>0\) найдётся такое \(\delta>0\), что при \(0<|x-a|<\delta\) выполняется \(|f(x)-L|<\varepsilon\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}f(x)=L\Leftrightarrow\forall\varepsilon>0\ \exists\delta>0:\ 0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon`,
      caption: "Определение предела",
      variables: String.raw`\(a,L\) — числа.`,
      conditions: "Значение функции в самой точке a не важно.",
      example: String.raw`\(\lim_{x\to2}(x+1)=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}f(x)=L\Leftrightarrow\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`,
      caption: "Односторонние пределы",
      variables: String.raw`\(f\) — функция.`,
      conditions: "Предел существует тогда и только тогда, когда оба односторонних предела равны.",
      example: String.raw`\(\lim_{x\to0^-}\frac{|x|}{x}=-1\), \(\lim_{x\to0^+}\frac{|x|}{x}=1\); предела нет.`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}c=c`,
      caption: "Предел постоянной",
      variables: String.raw`\(c\) — число.`,
      conditions: "Постоянная функция непрерывна.",
      example: String.raw`\(\lim_{x\to5}7=7\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}x=a`,
      caption: "Предел тождественной функции",
      variables: String.raw`\(a\in\mathbb{R}\).`,
      conditions: "Функция y = x непрерывна.",
      example: String.raw`\(\lim_{x\to3}x=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to\infty}\frac1x=0`,
      caption: "Предел на бесконечности",
      variables: String.raw`\(x\to+\infty\).`,
      conditions: "При увеличении x дробь стремится к нулю.",
      example: String.raw`\(1,\frac12,\frac13,\ldots\to0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}(f(x)\pm g(x))=\lim_{x\to a}f(x)\pm\lim_{x\to a}g(x)`,
      caption: "Предел суммы и разности",
      variables: String.raw`\(f,g\) — функции.`,
      conditions: "Оба предела существуют и конечны.",
      example: String.raw`\(\lim_{x\to1}(x+2)=1+2=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}(f(x)g(x))=\lim_{x\to a}f(x)\cdot\lim_{x\to a}g(x)`,
      caption: "Предел произведения",
      variables: String.raw`\(f,g\) — функции.`,
      conditions: "Оба предела существуют и конечны.",
      example: String.raw`\(\lim_{x\to2}((x+1)(x-1))=3\cdot1=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)},\quad \lim_{x\to a}g(x)\ne0`,
      caption: "Предел частного",
      variables: String.raw`\(f,g\) — функции.`,
      conditions: String.raw`\(\lim g(x)\ne0\).`,
      example: String.raw`\(\lim_{x\to3}\frac{x+1}{x}=4/3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to a}cf(x)=c\lim_{x\to a}f(x)`,
      caption: "Постоянный множитель",
      variables: String.raw`\(c\) — число.`,
      conditions: "Предел f(x) существует.",
      example: String.raw`\(\lim_{x\to2}5x=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`\lim_{x\to+\infty}f(x)=L\Leftrightarrow\forall\varepsilon>0\ \exists M>0:\ x>M\Rightarrow|f(x)-L|<\varepsilon`,
      caption: "Определение предела на бесконечности",
      variables: String.raw`\(L\) — число.`,
      conditions: "Аналогично определяется предел при x → −∞.",
      example: String.raw`\(\lim_{x\to+\infty}\frac{2x+1}{x}=2\).`,
    },
    {
      t: "theorem",
      title: "Единственность предела функции",
      statement: "Если предел функции в точке существует, то он единственен.",
      conditions: "Предел существует.",
      proof: [
        { t: "p", text: "Предположим, что L₁ и L₂ — два разных предела." },
        { t: "p", text: "Тогда для достаточно близких x одновременно |f(x) − L₁| < ε и |f(x) − L₂| < ε, значит |L₁ − L₂| < 2ε для любого ε, откуда L₁ = L₂." },
      ],
    },
    {
      t: "theorem",
      title: "Арифметические свойства пределов",
      statement: "Пределы суммы, разности, произведения и частного функций равны соответствующим операциям над пределами при условии, что пределы существуют и предел знаменателя не равен нулю.",
      conditions: "Все пределы конечны; для частного предел знаменателя не равен нулю.",
      proof: [
        { t: "p", text: "Оценки для суммы и произведения получаются из неравенства треугольника." },
        { t: "p", text: "Для частного дополнительно используют отделённость знаменателя от нуля вблизи точки." },
      ],
    },
    {
      t: "theorem",
      title: "Связь односторонних пределов",
      statement: String.raw`\(\lim_{x\to a}f(x)=L\) тогда и только тогда, когда оба односторонних предела равны L.`,
      conditions: "Оба односторонних предела существуют.",
      proof: [
        { t: "p", text: "Если предел равен L, то условие выполняется как слева, так и справа." },
        { t: "p", text: "Обратно, если оба односторонних предела равны L, то для любого ε можно выбрать δ отдельно слева и справа; меньшее из них даёт общий предел." },
      ],
    },
    {
      t: "graph",
      title: String.raw`График \(y=\frac{x^2-4}{x-2}\)`,
      options: {
        data: [{ fn: "(x^2-4)/(x-2)" }],
        xDomain: [0, 4],
        yDomain: [0, 6],
      },
    },
    {
      t: "p",
      text: "Пределы функций используются при исследовании поведения графиков, в задачах на непрерывность и при вычислении производных. Важно различать значение функции в точке и её предел в этой точке.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Предел функции показывает, к какому числу стремится значение y, когда x приближается к точке или уходит в бесконечность.",
    blocks: [
      {
        t: "p",
        text: "Если подставить x = 2 в выражение и получается обычное число, то чаще всего это и есть предел. Если получается 0/0, нужны дополнительные преобразования.",
      },
      {
        t: "p",
        text: "Односторонние пределы: слева и справа. Если они разные, общего предела нет.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\lim_{x\to2}\frac{x^2-4}{x-2}\).`,
      steps: [
        {
          text: String.raw`\(\frac{(x-2)(x+2)}{x-2}=x+2\) при \(x\ne2\).`,
          why: "Разложили числитель и сократили.",
        },
        {
          text: String.raw`\(\lim_{x\to2}(x+2)=4\).`,
          why: "Подставили x = 2 в упрощённое выражение.",
        },
        {
          text: "В точке x = 2 функция не определена, но предел существует.",
          why: "Предел не зависит от значения в точке.",
        },
      ],
      answer: "4",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{3x^2+1}{x^2-2}\).`,
      steps: [
        {
          text: "Разделим числитель и знаменатель на x².",
          why: "Старшая степень одинакова.",
        },
        {
          text: String.raw`\(\frac{3+\frac1{x^2}}{1-\frac2{x^2}}\).`,
          why: "Получили выражения, стремящиеся к нулю.",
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
      statement: String.raw`Вычислите \(\lim_{x\to0}\frac{|x|}{x}\) или объясните, почему он не существует.`,
      steps: [
        {
          text: String.raw`При \(x>0\): \(\frac{|x|}{x}=1\).`,
          why: "Модуль положительного числа равен числу.",
        },
        {
          text: String.raw`При \(x<0\): \(\frac{|x|}{x}=-1\).`,
          why: "Модуль отрицательного числа равен противоположному.",
        },
        {
          text: "Односторонние пределы разные, значит общего предела нет.",
          why: "Критерий существования предела.",
        },
      ],
      answer: "Предел не существует",
    },
  ],

  problems: [
    {
      id: "limf-1",
      statement: String.raw`Вычислите \(\lim_{x\to2}\frac{x^2-4}{x-2}\).`,
      hints: [
        "Разложите числитель на множители.",
        String.raw`\(\frac{(x-2)(x+2)}{x-2}=x+2\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\lim_{x\to2}\frac{x^2-4}{x-2}=\lim_{x\to2}(x+2)=4.` },
      ],
    },
    {
      id: "limf-2",
      statement: String.raw`Вычислите \(\lim_{x\to3}\frac{x^2-9}{x-3}\).`,
      hints: [
        String.raw`\(x^2-9=(x-3)(x+3)\).`,
        String.raw`\(\lim(x+3)=6\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`\lim_{x\to3}(x+3)=6.` },
      ],
    },
    {
      id: "limf-3",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{2x+1}{x}\).`,
      hints: [
        "Разделите на x.",
        String.raw`\(2+\frac1x\to2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\lim\left(2+\frac1x\right)=2.` },
      ],
    },
    {
      id: "limf-4",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{3x^2+2}{x^2+1}\).`,
      hints: [
        "Старшие степени одинаковы.",
        "Отношение коэффициентов при x².",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{3x^2+2}{x^2+1}=3.` },
      ],
    },
    {
      id: "limf-5",
      statement: String.raw`Вычислите \(\lim_{x\to0}(2x+1)\).`,
      hints: [
        "Подставьте x = 0.",
        String.raw`\(2\cdot0+1=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\lim_{x\to0}(2x+1)=1.` },
      ],
    },
    {
      id: "limf-6",
      statement: String.raw`Вычислите \(\lim_{x\to1}(x^2+2x+3)\).`,
      hints: [
        "Подставьте x = 1.",
        String.raw`\(1+2+3=6\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`1+2+3=6.` },
      ],
    },
    {
      id: "limf-7",
      statement: String.raw`Существует ли \(\lim_{x\to0}\frac{|x|}{x}\)?`,
      hints: [
        "Найдите предел слева.",
        "Найдите предел справа.",
      ],
      answer: "Не существует",
      check: ["нет", "не существует", "предела нет"],
      solution: [
        { t: "p", text: String.raw`Слева предел равен −1, справа — 1; они различны, поэтому предела нет.` },
      ],
    },
    {
      id: "limf-8",
      statement: String.raw`Вычислите \(\lim_{x\to+\infty}\frac{4x^3+2x}{2x^3-x^2+1}\).`,
      hints: [
        "Старшие степени одинаковы (x³).",
        "Отношение коэффициентов 4/2.",
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`\lim\frac{4x^3+2x}{2x^3-x^2+1}=\frac42=2.` },
      ],
    },
  ],

  commonMistakes: [
    "Подставляют значение в точку, когда получается неопределённость 0/0, и делают неверный вывод.",
    "Считают, что предел зависит от значения функции в самой точке.",
    "Путают односторонние пределы и считают, что общего предела не существует при их равенстве.",
    "При вычислении предела на бесконечности делят на неверную степень x.",
    "Применяют правило предела частного, когда предел знаменателя равен нулю.",
    "Забывают проверять, что оба односторонних предела существуют.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Определение", String.raw`\(\lim_{x\to a}f(x)=L\)`],
      ["Односторонние пределы", String.raw`\(\lim_{x\to a^-}f=\lim_{x\to a^+}f=L\)`],
      ["Постоянная", String.raw`\(\lim c=c\)`],
      ["Тождественная", String.raw`\(\lim_{x\to a}x=a\)`],
      ["На бесконечности", String.raw`\(\lim_{x\to\infty}\frac1x=0\)`],
      ["Сумма", String.raw`\(\lim(f\pm g)=\lim f\pm\lim g\)`],
      ["Произведение", String.raw`\(\lim(fg)=\lim f\cdot\lim g\)`],
      ["Частное", String.raw`\(\lim\frac fg=\frac{\lim f}{\lim g}\)`],
    ],
  },

  cards: [
    {
      id: "limf-card-1",
      front: "Что значит lim f(x) = L при x → a?",
      back: "Значения f(x) сколь угодно близки к L, когда x близко к a (но не равно a).",
    },
    {
      id: "limf-card-2",
      front: "Когда предел функции существует?",
      back: "Когда оба односторонних предела существуют и равны.",
    },
    {
      id: "limf-card-3",
      front: "Чему равен lim 1/x при x → +∞?",
      back: "0.",
    },
  ],

  related: ["math-sequences-limit", "math-limits-indeterminacies", "math-limits-continuity"],
};
