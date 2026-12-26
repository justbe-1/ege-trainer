/* ============================================================
   Тема «Таблица интегралов».
   Раздел: Первообразная и интеграл (математика).
   ============================================================ */

export default {
  id: "math-int-table",

  theory: [
    { t: "h", text: "Таблица основных интегралов" },
    {
      t: "definition",
      term: "Таблица интегралов",
      text: "Набор базовых первообразных, который проверяется дифференцированием правой части.",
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
      latex: String.raw`\int 1\,dx=x+C`,
      caption: "Интеграл единицы",
      variables: String.raw`\(C\) — постоянная.`,
      conditions: "Основная формула.",
      example: String.raw`\(\int 1\,dx=x+C\).`,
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
      latex: String.raw`\int\frac1x\,dx=\ln|x|+C`,
      caption: "Обратная пропорциональность",
      variables: String.raw`\(x\ne0\).`,
      conditions: "На промежутке, не содержащем ноль.",
      example: String.raw`\(\int\frac1x\,dx=\ln|x|+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int e^x\,dx=e^x+C`,
      caption: "Экспонента",
      variables: String.raw`\(C\) — постоянная.`,
      conditions: "Производная e^x равна e^x.",
      example: String.raw`\(\int e^x\,dx=e^x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int a^x\,dx=\frac{a^x}{\ln a}+C,\quad a>0,\ a\ne1`,
      caption: "Показательная функция",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "При a = e получается e^x.",
      example: String.raw`\(\int 2^x\,dx=\frac{2^x}{\ln2}+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\sin x\,dx=-\cos x+C`,
      caption: "Синус",
      variables: String.raw`\(x\) — радианы.`,
      conditions: "Угол в радианах.",
      example: String.raw`\(\int\sin x\,dx=-\cos x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\cos x\,dx=\sin x+C`,
      caption: "Косинус",
      variables: String.raw`\(x\) — радианы.`,
      conditions: "Угол в радианах.",
      example: String.raw`\(\int\cos x\,dx=\sin x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\frac{dx}{\cos^2x}=\tan x+C`,
      caption: "Секанс в квадрате",
      variables: String.raw`\(\cos x\ne0\).`,
      conditions: String.raw`\(\cos x\ne0\).`,
      example: String.raw`\(\int\frac{dx}{\cos^2x}=\tan x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\frac{dx}{\sin^2x}=-\cot x+C`,
      caption: "Косеканс в квадрате",
      variables: String.raw`\(\sin x\ne0\).`,
      conditions: String.raw`\(\sin x\ne0\).`,
      example: String.raw`\(\int\frac{dx}{\sin^2x}=-\cot x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C`,
      caption: "Арксинус",
      variables: String.raw`\(|x|<1\).`,
      conditions: String.raw`\(|x|<1\).`,
      example: String.raw`\(\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\frac{dx}{1+x^2}=\operatorname{arctg}x+C`,
      caption: "Арктангенс",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Верно на всей оси.",
      example: String.raw`\(\int\frac{dx}{1+x^2}=\operatorname{arctg}x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\frac{dx}{2\sqrt x}=\sqrt x+C`,
      caption: "Корень",
      variables: String.raw`\(x>0\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\(\int\frac{dx}{2\sqrt x}=\sqrt x+C\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int\frac{dx}{x^2}=-\frac1x+C`,
      caption: "Обратный квадрат",
      variables: String.raw`\(x\ne0\).`,
      conditions: String.raw`\(x\ne0\).`,
      example: String.raw`\(\int\frac{dx}{x^2}=-\frac1x+C\).`,
    },
    {
      t: "theorem",
      title: "Проверка табличных интегралов",
      statement: "Каждая формула таблицы верна, если производная правой части равна подынтегральной функции.",
      conditions: "Функции определены на соответствующем промежутке.",
      proof: [
        { t: "p", text: String.raw`Например, \(\left(\frac{x^{n+1}}{n+1}+C\right)'=x^n\).` },
        { t: "p", text: String.raw`Аналогично \((\ln|x|+C)'=\frac1x\) и \((-\cos x+C)'=\sin x\).` },
      ],
    },
    {
      t: "theorem",
      title: "Интеграл степенной функции",
      statement: String.raw`\(\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\) при \(n\ne-1\).`,
      conditions: String.raw`\(n\ne-1\).`,
      proof: [
        { t: "formula", latex: String.raw`\left(\frac{x^{n+1}}{n+1}\right)'=x^n.` },
      ],
    },
    {
      t: "theorem",
      title: "Интеграл показательной функции",
      statement: String.raw`\(\int a^x\,dx=\frac{a^x}{\ln a}+C\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      proof: [
        { t: "formula", latex: String.raw`\left(\frac{a^x}{\ln a}\right)'=a^x.` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Связь \(y=\frac1x\) и первообразной \(y=\ln x\)`,
      options: {
        data: [{ fn: "1/x" }, { fn: "ln(x)" }],
        xDomain: [0.1, 5],
        yDomain: [-2, 3],
      },
    },
    {
      t: "p",
      text: "Таблица интегралов используется вместе со свойствами линейности. Для сложных функций применяют замену переменной и интегрирование по частям, которые разбираются в следующих темах.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Таблица интегралов — это обратная таблица производных: подбираем функцию, производная которой равна подынтегральному выражению.",
    blocks: [
      {
        t: "p",
        text: "Например, производная sin x равна cos x, поэтому интеграл cos x равен sin x + C.",
      },
      {
        t: "p",
        text: "Для степеней: степень увеличиваем на 1 и делим на новую степень. Исключение — x⁻¹: там получается логарифм.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите \(\int x^4\,dx\).`,
      steps: [
        {
          text: String.raw`Степень увеличиваем на 1: x^5.`,
          why: "Правило степени.",
        },
        {
          text: String.raw`\(\int x^4\,dx=\frac{x^5}{5}+C\).`,
          why: "Делим на новую степень.",
        },
      ],
      answer: String.raw`\(\frac{x^5}{5}+C\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите \(\int\left(3x^2-\frac2x\right)\,dx\).`,
      steps: [
        {
          text: String.raw`\(\int 3x^2\,dx=x^3\).`,
          why: "Степенная формула.",
        },
        {
          text: String.raw`\(\int\frac2x\,dx=2\ln|x|\).`,
          why: "Табличный интеграл 1/x.",
        },
        {
          text: String.raw`\(x^3-2\ln|x|+C\).`,
          why: "Разность интегралов.",
        },
      ],
      answer: String.raw`\(x^3-2\ln|x|+C\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите \(\int(\sin x+2e^x)\,dx\).`,
      steps: [
        {
          text: String.raw`\(\int\sin x\,dx=-\cos x\).`,
          why: "Табличный интеграл.",
        },
        {
          text: String.raw`\(\int 2e^x\,dx=2e^x\).`,
          why: "Постоянный множитель.",
        },
        {
          text: String.raw`\(-\cos x+2e^x+C\).`,
          why: "Сумма интегралов.",
        },
      ],
      answer: String.raw`\(-\cos x+2e^x+C\)`,
    },
  ],

  problems: [
    {
      id: "inttab-1",
      statement: String.raw`Найдите \(\int x^3\,dx\).`,
      hints: [
        String.raw`\(\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\).`,
        String.raw`\(\frac{x^4}{4}+C\).`,
      ],
      answer: String.raw`\(\frac{x^4}{4}+C\)`,
      check: ["x^4/4+C", "x^4/4+C", "x⁴/4+C"],
      solution: [
        { t: "formula", latex: String.raw`\int x^3\,dx=\frac{x^4}{4}+C.` },
      ],
    },
    {
      id: "inttab-2",
      statement: String.raw`Найдите \(\int x^5\,dx\).`,
      hints: [
        String.raw`\(\frac{x^6}{6}+C\).`,
        "Увеличьте степень на 1.",
      ],
      answer: String.raw`\(\frac{x^6}{6}+C\)`,
      check: ["x^6/6+C", "x⁶/6+C"],
      solution: [
        { t: "formula", latex: String.raw`\int x^5\,dx=\frac{x^6}{6}+C.` },
      ],
    },
    {
      id: "inttab-3",
      statement: String.raw`Найдите \(\int\frac1x\,dx\).`,
      hints: [
        "Табличный интеграл.",
        String.raw`\(\ln|x|+C\).`,
      ],
      answer: String.raw`\(\ln|x|+C\)`,
      check: ["ln|x|+C", "ln|x|+c", "ln|x|+C"],
      solution: [
        { t: "formula", latex: String.raw`\int\frac1x\,dx=\ln|x|+C.` },
      ],
    },
    {
      id: "inttab-4",
      statement: String.raw`Найдите \(\int e^x\,dx\).`,
      hints: [
        "Экспонента переходит в себя.",
        String.raw`\(e^x+C\).`,
      ],
      answer: String.raw`\(e^x+C\)`,
      check: ["e^x+C", "e^x+c", "eˣ+C"],
      solution: [
        { t: "formula", latex: String.raw`\int e^x\,dx=e^x+C.` },
      ],
    },
    {
      id: "inttab-5",
      statement: String.raw`Найдите \(\int\cos x\,dx\).`,
      hints: [
        String.raw`\((\sin x)'=\cos x\).`,
        String.raw`\(\sin x+C\).`,
      ],
      answer: String.raw`\(\sin x+C\)`,
      check: ["sin x+C", "sinx+C", "sin x+c"],
      solution: [
        { t: "formula", latex: String.raw`\int\cos x\,dx=\sin x+C.` },
      ],
    },
    {
      id: "inttab-6",
      statement: String.raw`Найдите \(\int\sin x\,dx\).`,
      hints: [
        String.raw`\((-\cos x)'=\sin x\).`,
        String.raw`\(-\cos x+C\).`,
      ],
      answer: String.raw`\(-\cos x+C\)`,
      check: ["-cos x+C", "−cos x+C", "-cosx+C"],
      solution: [
        { t: "formula", latex: String.raw`\int\sin x\,dx=-\cos x+C.` },
      ],
    },
    {
      id: "inttab-7",
      statement: String.raw`Найдите \(\int(2x+3)\,dx\).`,
      hints: [
        String.raw`\(\int 2x\,dx=x^2\).`,
        String.raw`\(\int 3\,dx=3x\).`,
      ],
      answer: String.raw`\(x^2+3x+C\)`,
      check: ["x^2+3x+C", "x^2+3x+c", "x²+3x+C"],
      solution: [
        { t: "formula", latex: String.raw`\int(2x+3)\,dx=x^2+3x+C.` },
      ],
    },
    {
      id: "inttab-8",
      statement: String.raw`Найдите \(\int\frac1{x^2}\,dx\).`,
      hints: [
        String.raw`\(\int x^{-2}\,dx=\frac{x^{-1}}{-1}+C\).`,
        String.raw`\(-\frac1x+C\).`,
      ],
      answer: String.raw`\(-\frac1x+C\)`,
      check: ["-1/x+C", "−1/x+C", "-1/x+c"],
      solution: [
        { t: "formula", latex: String.raw`\int\frac1{x^2}\,dx=-\frac1x+C.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают \(+C\) в неопределённом интеграле.`,
    String.raw`Применяют формулу степени при \(n=-1\) вместо логарифма.`,
    "Путают знаки интегралов синуса и косинуса.",
    String.raw`Забывают модуль в \(\ln|x|\).`,
    String.raw`Не учитывают область определения: \(\frac1x\), \(\ln x\), \(\arcsin x\).`,
    "Неверно выносят постоянный множитель только из одного слагаемого.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Интеграл", "Значение"],
    rows: [
      ["Степень", String.raw`\(\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\)`],
      ["Обратная", String.raw`\(\int\frac1x\,dx=\ln|x|+C\)`],
      ["Экспонента", String.raw`\(\int e^x\,dx=e^x+C\)`],
      ["Показательная", String.raw`\(\int a^x\,dx=\frac{a^x}{\ln a}+C\)`],
      ["Синус", String.raw`\(\int\sin x\,dx=-\cos x+C\)`],
      ["Косинус", String.raw`\(\int\cos x\,dx=\sin x+C\)`],
      ["Тангенс", String.raw`\(\int\frac{dx}{\cos^2x}=\tan x+C\)`],
      ["Котангенс", String.raw`\(\int\frac{dx}{\sin^2x}=-\cot x+C\)`],
    ],
  },

  cards: [
    {
      id: "inttab-card-1",
      front: String.raw`Чему равен \(\int x^n\,dx\)?`,
      back: "xⁿ⁺¹/(n+1) + C при n ≠ −1.",
    },
    {
      id: "inttab-card-2",
      front: String.raw`Чему равен \(\int \cos x\,dx\)?`,
      back: "sin x + C.",
    },
    {
      id: "inttab-card-3",
      front: String.raw`Чему равен \(\int \frac1x\,dx\)?`,
      back: "ln|x| + C.",
    },
  ],

  related: ["math-int-antiderivative", "math-der-table", "math-int-definite"],
};
