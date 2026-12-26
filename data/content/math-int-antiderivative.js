/* ============================================================
   Тема «Первообразная и неопределённый интеграл».
   Раздел: Первообразная и интеграл (математика).
   ============================================================ */

export default {
  id: "math-int-antiderivative",

  theory: [
    { t: "h", text: "Первообразная" },
    {
      t: "definition",
      term: "Первообразная",
      text: String.raw`Функция \(F(x)\), производная которой равна \(f(x)\): \(F'(x)=f(x)\).`,
    },
    {
      t: "formula",
      latex: String.raw`F'(x)=f(x)`,
      caption: "Определение первообразной",
      variables: String.raw`\(f\) — заданная функция, \(F\) — её первообразная.`,
      conditions: "F дифференцируема на промежутке.",
      example: String.raw`\(F(x)=x^2\) — первообразная \(f(x)=2x\).`,
    },
    {
      t: "definition",
      term: "Неопределённый интеграл",
      text: String.raw`Совокупность всех первообразных функции f(x): \(\int f(x)\,dx=F(x)+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int f(x)\,dx=F(x)+C`,
      caption: "Неопределённый интеграл",
      variables: String.raw`\(C\) — постоянная интегрирования.`,
      conditions: "F — первообразная f.",
      example: String.raw`\(\int 2x\,dx=x^2+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\int f(x)\,dx\right)'=f(x)`,
      caption: "Производная интеграла",
      variables: String.raw`\(f\) — непрерывная функция.`,
      conditions: "Интеграл существует.",
      example: String.raw`\(\left(\int 2x\,dx\right)'=2x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int F'(x)\,dx=F(x)+C`,
      caption: "Интеграл производной",
      variables: String.raw`\(F\) — дифференцируемая функция.`,
      conditions: "F' интегрируема.",
      example: String.raw`\(\int 2x\,dx=x^2+C\).`,
    },
    { t: "h", text: "Свойства и правила интегрирования" },
    {
      t: "formula",
      latex: String.raw`\int kf(x)\,dx=k\int f(x)\,dx`,
      caption: "Постоянный множитель",
      variables: String.raw`\(k\) — число.`,
      conditions: "Интеграл f существует.",
      example: String.raw`\(\int 3x^2\,dx=3\int x^2\,dx=x^3+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int(f(x)\pm g(x))\,dx=\int f(x)\,dx\pm\int g(x)\,dx`,
      caption: "Интеграл суммы и разности",
      variables: String.raw`\(f,g\) — интегрируемые функции.`,
      conditions: "Оба интеграла существуют.",
      example: String.raw`\(\int(2x+3)\,dx=x^2+3x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int x^n\,dx=\frac{x^{n+1}}{n+1}+C,\quad n\ne-1`,
      caption: "Степенная функция",
      variables: String.raw`\(n\in\mathbb{R}\).`,
      conditions: String.raw`\(n\ne-1\).`,
      example: String.raw`\(\int x^3\,dx=\frac{x^4}{4}+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int 1\,dx=x+C`,
      caption: "Интеграл единицы",
      variables: String.raw`\(C\) — постоянная.`,
      conditions: "Основная формула.",
      example: String.raw`\(\int 1\,dx=x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int 0\,dx=C`,
      caption: "Интеграл нуля",
      variables: String.raw`\(C\) — постоянная.`,
      conditions: "Первообразная нуля — константа.",
      example: String.raw`\(\int 0\,dx=C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\frac1x\,dx=\ln|x|+C`,
      caption: "Обратная пропорциональность",
      variables: String.raw`\(x\ne0\).`,
      conditions: "На промежутке, не содержащем ноль.",
      example: String.raw`\(\int\frac1x\,dx=\ln|x|+C\).`,
    },
    {
      t: "theorem",
      title: "Разность первообразных постоянна",
      statement: "Если F и G — первообразные одной и той же функции на промежутке, то F − G = C.",
      conditions: "f определена на промежутке.",
      proof: [
        { t: "p", text: String.raw`\((F-G)'=F'-G'=f-f=0\).` },
        { t: "p", text: "Функция с нулевой производной на промежутке постоянна." },
      ],
    },
    {
      t: "theorem",
      title: "Линейность неопределённого интеграла",
      statement: String.raw`\(\int(kf(x)+g(x))\,dx=k\int f(x)\,dx+\int g(x)\,dx\).`,
      conditions: "Интегралы f и g существуют.",
      proof: [
        { t: "p", text: "Дифференцируем правую часть и получаем kf(x) + g(x)." },
        { t: "p", text: "Значит, она является первообразной подынтегральной функции." },
      ],
    },
    {
      t: "theorem",
      title: "Интеграл степенной функции",
      statement: String.raw`\(\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\) при \(n\ne-1\).`,
      conditions: String.raw`\(n\ne-1\).`,
      proof: [
        { t: "p", text: String.raw`\(\left(\frac{x^{n+1}}{n+1}\right)'=x^n\).` },
        { t: "p", text: "По определению первообразной формула верна." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Семейство первообразных \(y=x^2+C\)`,
      options: {
        data: [
          { fn: "x^2-1" },
          { fn: "x^2" },
          { fn: "x^2+1" },
        ],
        xDomain: [-2, 2],
        yDomain: [-2, 6],
      },
    },
    {
      t: "p",
      text: "Неопределённый интеграл применяется для восстановления функции по её скорости изменения, при решении задач на движение и в вычислении площадей через определённый интеграл.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Первообразная — это функция, производная которой равна данной.",
    blocks: [
      {
        t: "p",
        text: "Если производная x² равна 2x, то первообразная 2x — это x². Но подходит и x² + 5, и x² − 3, поэтому пишут x² + C.",
      },
      {
        t: "p",
        text: "Правило для степеней: показатель увеличивается на 1, а результат делится на новый показатель.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите неопределённый интеграл \(\int 2x\,dx\).`,
      steps: [
        {
          text: String.raw`Показатель степени x увеличивается на 1: x².`,
          why: "Правило степени.",
        },
        {
          text: String.raw`\(\int 2x\,dx=x^2+C\).`,
          why: "Постоянный множитель и формула.",
        },
      ],
      answer: String.raw`\(x^2+C\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите \(\int(3x^2-2x)\,dx\).`,
      steps: [
        {
          text: String.raw`\(\int 3x^2\,dx=x^3\), \(\int 2x\,dx=x^2\).`,
          why: "Степенные формулы.",
        },
        {
          text: String.raw`\(x^3-x^2+C\).`,
          why: "Разность интегралов.",
        },
      ],
      answer: String.raw`\(x^3-x^2+C\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите \(\int\frac1x\,dx\) на промежутке \(x>0\).`,
      steps: [
        {
          text: String.raw`\((\ln x)'=\frac1x\).`,
          why: "Производная логарифма.",
        },
        {
          text: String.raw`\(\int\frac1x\,dx=\ln x+C\).`,
          why: "Первообразная.",
        },
      ],
      answer: String.raw`\(\ln x+C\)`,
    },
  ],

  problems: [
    {
      id: "ant-1",
      statement: String.raw`Найдите первообразную функции \(f(x)=2x\).`,
      hints: [
        String.raw`\((x^2)'=2x\).`,
        "Прибавьте C.",
      ],
      answer: String.raw`\(x^2+C\)`,
      check: ["x^2+c", "x^2+C", "x²+C"],
      solution: [
        { t: "formula", latex: String.raw`\int 2x\,dx=x^2+C.` },
      ],
    },
    {
      id: "ant-2",
      statement: String.raw`Найдите первообразную функции \(f(x)=3x^2\).`,
      hints: [
        String.raw`\((x^3)'=3x^2\).`,
        "Прибавьте C.",
      ],
      answer: String.raw`\(x^3+C\)`,
      check: ["x^3+c", "x^3+C", "x³+C"],
      solution: [
        { t: "formula", latex: String.raw`\int 3x^2\,dx=x^3+C.` },
      ],
    },
    {
      id: "ant-3",
      statement: String.raw`Найдите первообразную функции \(f(x)=4x^3\).`,
      hints: [
        String.raw`\((x^4)'=4x^3\).`,
        "Прибавьте C.",
      ],
      answer: String.raw`\(x^4+C\)`,
      check: ["x^4+c", "x^4+C", "x⁴+C"],
      solution: [
        { t: "formula", latex: String.raw`\int 4x^3\,dx=x^4+C.` },
      ],
    },
    {
      id: "ant-4",
      statement: String.raw`Найдите первообразную функции \(f(x)=1\).`,
      hints: [
        String.raw`\((x)'=1\).`,
        "Прибавьте C.",
      ],
      answer: String.raw`\(x+C\)`,
      check: ["x+c", "x+C"],
      solution: [
        { t: "formula", latex: String.raw`\int 1\,dx=x+C.` },
      ],
    },
    {
      id: "ant-5",
      statement: String.raw`Найдите первообразную функции \(f(x)=6x\).`,
      hints: [
        String.raw`\((3x^2)'=6x\).`,
        "Прибавьте C.",
      ],
      answer: String.raw`\(3x^2+C\)`,
      check: ["3x^2+c", "3x^2+C", "3x²+C"],
      solution: [
        { t: "formula", latex: String.raw`\int 6x\,dx=3x^2+C.` },
      ],
    },
    {
      id: "ant-6",
      statement: String.raw`Найдите первообразную функции \(f(x)=2x+3\).`,
      hints: [
        String.raw`\(\int 2x\,dx=x^2\).`,
        String.raw`\(\int 3\,dx=3x\).`,
      ],
      answer: String.raw`\(x^2+3x+C\)`,
      check: ["x^2+3x+c", "x^2+3x+C", "x²+3x+C"],
      solution: [
        { t: "formula", latex: String.raw`\int(2x+3)\,dx=x^2+3x+C.` },
      ],
    },
    {
      id: "ant-7",
      statement: String.raw`Найдите первообразную функции \(f(x)=\frac1x\) на промежутке \(x>0\).`,
      hints: [
        String.raw`\((\ln x)'=\frac1x\).`,
        "Прибавьте C.",
      ],
      answer: String.raw`\(\ln x+C\)`,
      check: ["ln x+C", "ln(x)+C", "lnx+C"],
      solution: [
        { t: "formula", latex: String.raw`\int\frac1x\,dx=\ln x+C.` },
      ],
    },
    {
      id: "ant-8",
      statement: String.raw`Найдите первообразную функции \(f(x)=3x^2-4x\).`,
      hints: [
        String.raw`\(\int 3x^2\,dx=x^3\).`,
        String.raw`\(\int 4x\,dx=2x^2\).`,
      ],
      answer: String.raw`\(x^3-2x^2+C\)`,
      check: ["x^3-2x^2+c", "x^3-2x^2+C", "x³−2x²+C"],
      solution: [
        { t: "formula", latex: String.raw`\int(3x^2-4x)\,dx=x^3-2x^2+C.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают прибавить постоянную C.",
    String.raw`Путают первообразную с производной: ищут производную вместо интеграла.`,
    String.raw`Применяют формулу степени при \(n=-1\), хотя нужен логарифм.`,
    String.raw`Забывают, что \(\int 1/x\,dx=\ln|x|+C\), а не \(\ln x\) без модуля.`,
    "Неверно обращаются с постоянным множителем: выносят его только из слагаемого.",
    "Не учитывают область определения функции при интегрировании.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Определение", String.raw`\(F'=f\)`],
      ["Неопределённый интеграл", String.raw`\(\int f\,dx=F+C\)`],
      ["Константа", String.raw`\(\int kf\,dx=k\int f\,dx\)`],
      ["Сумма", String.raw`\(\int(f\pm g)=\int f\pm\int g\)`],
      ["Степень", String.raw`\(\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\)`],
      ["Единица", String.raw`\(\int 1\,dx=x+C\)`],
      ["Ноль", String.raw`\(\int 0\,dx=C\)`],
      ["Обратная", String.raw`\(\int\frac1x\,dx=\ln|x|+C\)`],
    ],
  },

  cards: [
    {
      id: "ant-card-1",
      front: "Что такое первообразная?",
      back: "Функция F, для которой F'(x) = f(x).",
    },
    {
      id: "ant-card-2",
      front: String.raw`Чему равен \(\int x^n\,dx\)?`,
      back: "xⁿ⁺¹/(n+1) + C при n ≠ −1.",
    },
    {
      id: "ant-card-3",
      front: String.raw`Чему равен \(\int \frac1x\,dx\)?`,
      back: "ln|x| + C.",
    },
  ],

  related: ["math-der-table", "math-int-table", "math-int-definite"],
};
