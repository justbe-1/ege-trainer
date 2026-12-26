/* ============================================================
   Тема «Задачи на оптимизацию».
   Раздел: Экономические задачи (математика).
   ============================================================ */

export default {
  id: "math-econ-optimization",

  theory: [
    { t: "h", text: "Что такое оптимизация" },
    {
      t: "definition",
      term: "Целевая функция",
      text: "Функция, наибольшее или наименьшее значение которой нужно найти.",
    },
    {
      t: "definition",
      term: "Ограничения",
      text: "Условия на переменные, задающие допустимую область.",
    },
    {
      t: "formula",
      latex: String.raw`P(x)=R(x)-C(x)`,
      caption: "Прибыль",
      variables: String.raw`\(R(x)\) — выручка, \(C(x)\) — затраты.`,
      conditions: "Экономическая модель.",
      example: String.raw`\(R=20x\), \(C=x^2+75\): \(P=-x^2+20x-75\).`,
    },
    {
      t: "formula",
      latex: String.raw`R(x)=p(x)\cdot x`,
      caption: "Выручка",
      variables: String.raw`\(p(x)\) — цена, \(x\) — объём.`,
      conditions: "Цена может зависеть от объёма.",
      example: String.raw`\(p=10-x\): \(R=10x-x^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`C(x)=C_0+cx`,
      caption: "Линейные затраты",
      variables: String.raw`\(C_0\) — постоянные, \(c\) — переменные затраты.`,
      conditions: "Линейная модель.",
      example: String.raw`\(C=100+5x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\bar C(x)=\frac{C(x)}{x}`,
      caption: "Средние затраты",
      variables: String.raw`\(C(x)\) — общие затраты.`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\(C=x^2-8x+20\): средние затраты.`,
    },
    { t: "h", text: "Поиск максимума и минимума" },
    {
      t: "formula",
      latex: String.raw`x_0=-\frac{b}{2a}`,
      caption: "Вершина параболы",
      variables: String.raw`\(y=ax^2+bx+c\).`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(P=-x^2+20x-75\): \(x_0=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(x_0)=c-\frac{b^2}{4a}`,
      caption: "Значение в вершине",
      variables: String.raw`\(f(x)=ax^2+bx+c\).`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(P=-x^2+20x-75\): \(P(10)=25\).`,
    },
    {
      t: "formula",
      latex: String.raw`f'(x)=0`,
      caption: "Критические точки",
      variables: String.raw`\(f\) — целевая функция.`,
      conditions: "Внутренние точки области.",
      example: String.raw`\(P'(x)=-2x+20=0\Rightarrow x=10\).`,
    },
    {
      t: "formula",
      latex: String.raw`f''(x)<0`,
      caption: "Максимум",
      variables: String.raw`\(f''\) — вторая производная.`,
      conditions: "В критической точке.",
      example: String.raw`\(P''=-2<0\): максимум.`,
    },
    {
      t: "formula",
      latex: String.raw`f''(x)>0`,
      caption: "Минимум",
      variables: String.raw`\(f''\) — вторая производная.`,
      conditions: "В критической точке.",
      example: String.raw`\(C''=2>0\): минимум.`,
    },
    {
      t: "formula",
      latex: String.raw`f'(x)>0`,
      caption: "Функция возрастает",
      variables: String.raw`\(f'\) — производная.`,
      conditions: "На промежутке.",
      example: String.raw`До вершины прибыль растёт.`,
    },
    {
      t: "theorem",
      title: "Оптимум квадратичной функции",
      statement: String.raw`Вершина параболы \(y=ax^2+bx+c\) находится при \(x=-b/(2a)\); при \(a<0\) это максимум, при \(a>0\) — минимум.`,
      conditions: String.raw`\(a\ne0\).`,
      proof: [
        { t: "p", text: "Выделение полного квадрата даёт координаты вершины." },
        { t: "p", text: "Знак a определяет направление ветвей." },
      ],
    },
    {
      t: "theorem",
      title: "Критерий второй производной",
      statement: String.raw`Если \(f'(x_0)=0\) и \(f''(x_0)<0\), то \(x_0\) — точка максимума; если \(f''(x_0)>0\) — минимума.`,
      conditions: "Функция дважды дифференцируема.",
      proof: [
        { t: "p", text: "Знак второй производной определяет выпуклость." },
        { t: "p", text: "В первом случае график направлен вниз, во втором — вверх." },
      ],
    },
    {
      t: "theorem",
      title: "Максимум прибыли",
      statement: String.raw`Если \(P(x)=R(x)-C(x)\), то в точке максимума \(P'(x)=0\), то есть \(R'(x)=C'(x)\).`,
      conditions: "Дифференцируемые функции.",
      proof: [
        { t: "p", text: "Производная прибыли равна разности производных." },
        { t: "p", text: "В точке максимума она равна нулю." },
      ],
    },
    {
      t: "graph",
      title: "Максимум прибыли",
      options: {
        data: [{ fn: "-x^2+20*x-75" }],
        xDomain: [0, 20],
        yDomain: [-100, 40],
      },
    },
    {
      t: "p",
      text: "При решении задачи на оптимизацию составляют целевую функцию, учитывают ограничения и находят наибольшее или наименьшее значение на допустимой области. Для квадратичной функции используют вершину параболы, для более сложных — производную.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Оптимизация — поиск наибольшего или наименьшего значения функции с учётом ограничений.",
    blocks: [
      {
        t: "p",
        text: "Для параболы максимум или минимум находится в вершине: x = −b/(2a).",
      },
      {
        t: "p",
        text: "Если прибыль задана формулой, её максимум — это наибольшее значение функции прибыли.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Прибыль фирмы задаётся функцией \(P(x)=-x^2+20x-75\) (тыс. руб.). Найдите максимальную прибыль.`,
      steps: [
        {
          text: String.raw`\(x_0=-\frac{20}{2\cdot(-1)}=10\).`,
          why: "Вершина параболы.",
        },
        {
          text: String.raw`\(P(10)=-100+200-75=25\).`,
          why: "Подстановка.",
        },
      ],
      answer: "25 тыс. руб.",
    },
    {
      title: "Средний пример",
      statement: String.raw`Затраты задаются функцией \(C(x)=x^2-8x+20\). Найдите минимальные затраты.`,
      steps: [
        {
          text: String.raw`\(x_0=\frac{8}{2}=4\).`,
          why: "Вершина параболы.",
        },
        {
          text: String.raw`\(C(4)=16-32+20=4\).`,
          why: "Подстановка.",
        },
      ],
      answer: "4",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Прибыль задаётся функцией \(P(x)=-2x^2+16x-14\). Найдите максимум.`,
      steps: [
        {
          text: String.raw`\(x_0=-\frac{16}{2\cdot(-2)}=4\).`,
          why: "Вершина параболы.",
        },
        {
          text: String.raw`\(P(4)=-32+64-14=18\).`,
          why: "Подстановка.",
        },
      ],
      answer: "18",
    },
  ],

  problems: [
    {
      id: "opt-1",
      statement: String.raw`Прибыль фирмы задаётся функцией \(P(x)=-x^2+20x-75\) (тыс. руб.). Найдите максимальную прибыль.`,
      hints: [
        String.raw`\(x=-20/(2\cdot(-1))=10\).`,
        "Ответ 25.",
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`P_{\max}=25.` },
      ],
    },
    {
      id: "opt-2",
      statement: String.raw`Прибыль задаётся функцией \(P(x)=-x^2+12x-20\). Найдите максимум.`,
      hints: [
        String.raw`\(x=6\).`,
        String.raw`\(P(6)=16\).`,
      ],
      answer: "16",
      check: ["16"],
      solution: [
        { t: "formula", latex: String.raw`P_{\max}=16.` },
      ],
    },
    {
      id: "opt-3",
      statement: String.raw`Доход задаётся функцией \(R(x)=10x-x^2\). Найдите максимальный доход.`,
      hints: [
        String.raw`\(x=5\).`,
        String.raw`\(R(5)=25\).`,
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`R_{\max}=25.` },
      ],
    },
    {
      id: "opt-4",
      statement: String.raw`Прибыль \(P(x)=-2x^2+16x-14\). Найдите максимум.`,
      hints: [
        String.raw`\(x=4\).`,
        String.raw`\(P(4)=18\).`,
      ],
      answer: "18",
      check: ["18"],
      solution: [
        { t: "formula", latex: String.raw`P_{\max}=18.` },
      ],
    },
    {
      id: "opt-5",
      statement: String.raw`Затраты задаются функцией \(C(x)=x^2-8x+20\). Найдите минимальные затраты.`,
      hints: [
        String.raw`\(x=4\).`,
        String.raw`\(C(4)=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`C_{\min}=4.` },
      ],
    },
    {
      id: "opt-6",
      statement: String.raw`Прибыль задаётся функцией \(P(x)=-x^2+30x-200\). Найдите максимум.`,
      hints: [
        String.raw`\(x=15\).`,
        String.raw`\(P(15)=25\).`,
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`P_{\max}=25.` },
      ],
    },
    {
      id: "opt-7",
      statement: String.raw`Затраты задаются функцией \(C(x)=x^2-12x+40\). Найдите минимальные затраты.`,
      hints: [
        String.raw`\(x=6\).`,
        String.raw`\(C(6)=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`C_{\min}=4.` },
      ],
    },
    {
      id: "opt-8",
      statement: String.raw`Прибыль задаётся функцией \(P(x)=-2x^2+24x-50\). Найдите максимум.`,
      hints: [
        String.raw`\(x=6\).`,
        String.raw`\(P(6)=22\).`,
      ],
      answer: "22",
      check: ["22"],
      solution: [
        { t: "formula", latex: String.raw`P_{\max}=22.` },
      ],
    },
  ],

  commonMistakes: [
    "Не учитывают ограничения на переменную.",
    "Путают максимум и минимум.",
    "Неверно находят вершину параболы.",
    "Забывают проверить концы допустимого промежутка.",
    "Неверно составляют функцию прибыли или затрат.",
    "Считают, что максимум всегда в вершине, даже если функция не квадратичная.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Прибыль", String.raw`\(P=R-C\)`],
      ["Выручка", String.raw`\(R=p\cdot x\)`],
      ["Затраты", String.raw`\(C=C_0+cx\)`],
      ["Средние затраты", String.raw`\(\bar C=C/x\)`],
      ["Вершина", String.raw`\(x_0=-b/(2a)\)`],
      ["Значение в вершине", String.raw`\(c-b^2/(4a)\)`],
      ["Критическая точка", String.raw`\(f'(x)=0\)`],
      ["Максимум", String.raw`\(f''<0\)`],
      ["Минимум", String.raw`\(f''>0\)`],
      ["Рост", String.raw`\(f'>0\)`],
    ],
  },

  cards: [
    {
      id: "opt-card-1",
      front: "Вершина параболы?",
      back: "x₀ = −b/(2a).",
    },
    {
      id: "opt-card-2",
      front: "Максимум квадратичной функции?",
      back: "В вершине параболы при a < 0.",
    },
    {
      id: "opt-card-3",
      front: "Условие критической точки?",
      back: "f′(x) = 0.",
    },
  ],

  related: ["math-der-extremes", "math-func-linear-quad", "math-econ-deposits"],
};
