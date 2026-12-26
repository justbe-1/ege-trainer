/* ============================================================
   Тема «Определение производной и таблица производных».
   Раздел: Производная и исследование функций (математика).
   ============================================================ */

export default {
  id: "math-der-table",

  theory: [
    { t: "h", text: "Приращение и производная" },
    {
      t: "definition",
      term: "Приращение аргумента",
      text: String.raw`Разность \(\Delta x=x-x_0\) — изменение независимой переменной.`,
    },
    {
      t: "definition",
      term: "Приращение функции",
      text: String.raw`Разность \(\Delta y=f(x_0+\Delta x)-f(x_0)\) — изменение значения функции.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta y=f(x_0+\Delta x)-f(x_0)`,
      caption: "Приращение функции",
      variables: String.raw`\(x_0\) — точка, \(\Delta x\) — приращение.`,
      conditions: "Функция определена в окрестности точки.",
      example: String.raw`Для \(f(x)=x^2\): \(\Delta y=(x+\Delta x)^2-x^2\).`,
    },
    {
      t: "definition",
      term: "Производная функции",
      text: String.raw`Предел отношения приращения функции к приращению аргумента при \(\Delta x\to0\).`,
    },
    {
      t: "formula",
      latex: String.raw`f'(x)=\lim_{\Delta x\to0}\frac{f(x+\Delta x)-f(x)}{\Delta x}`,
      caption: "Определение производной",
      variables: String.raw`\(f\) — функция.`,
      conditions: "Предел должен существовать и быть конечным.",
      example: String.raw`Для \(f(x)=x^2\): \(f'(x)=2x\).`,
    },
    { t: "graph", title: String.raw`Касательная к \(y=x^2\) в точке \(x=1\)`, options: {
        data: [
          { fn: "x^2" },
          { fn: "2*x-1" },
          { points: [[1, 1]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-2, 3],
        yDomain: [-2, 8],
      } },
    { t: "h", text: "Таблица производных" },
    {
      t: "formula",
      latex: String.raw`(c)'=0`,
      caption: "Производная постоянной",
      variables: String.raw`\(c\) — число.`,
      conditions: "Постоянная функция не меняется.",
      example: String.raw`\((7)'=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x)'=1`,
      caption: "Производная x",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Функция y = x.",
      example: String.raw`\((x)'=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`(x^n)'=nx^{n-1}`,
      caption: "Степенная функция",
      variables: String.raw`\(n\in\mathbb{R}\).`,
      conditions: "Там, где степень определена и дифференцируема.",
      example: String.raw`\((x^3)'=3x^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sqrt x)'=\frac{1}{2\sqrt x}`,
      caption: "Корень",
      variables: String.raw`\(x>0\).`,
      conditions: String.raw`\(x>0\) для производной.`,
      example: String.raw`\((\sqrt x)'=\frac1{2\sqrt x}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac1x\right)'=-\frac1{x^2}`,
      caption: "Обратная пропорциональность",
      variables: String.raw`\(x\ne0\).`,
      conditions: String.raw`\(x\ne0\).`,
      example: String.raw`\(\left(\frac1x\right)'=-\frac1{x^2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(e^x)'=e^x`,
      caption: "Экспонента",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Производная равна самой функции.",
      example: String.raw`\((e^x)'=e^x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a^x)'=a^x\ln a`,
      caption: "Показательная функция",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Основной случай — e^x.",
      example: String.raw`\((2^x)'=2^x\ln2\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\ln x)'=\frac1x`,
      caption: "Натуральный логарифм",
      variables: String.raw`\(x>0\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\((\ln x)'=\frac1x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\log_a x)'=\frac1{x\ln a}`,
      caption: "Логарифм по основанию a",
      variables: String.raw`\(a>0\), \(a\ne1\), \(x>0\).`,
      conditions: String.raw`\(x>0\).`,
      example: String.raw`\((\log_2 x)'=\frac1{x\ln2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sin x)'=\cos x`,
      caption: "Синус",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Угол в радианах.",
      example: String.raw`\((\sin x)'=\cos x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\cos x)'=-\sin x`,
      caption: "Косинус",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Угол в радианах.",
      example: String.raw`\((\cos x)'=-\sin x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\tan x)'=\frac1{\cos^2x}`,
      caption: "Тангенс",
      variables: String.raw`\(x\ne\frac\pi2+\pi k\).`,
      conditions: String.raw`\(\cos x\ne0\).`,
      example: String.raw`\((\tan x)'=1+\tan^2x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\cot x)'=-\frac1{\sin^2x}`,
      caption: "Котангенс",
      variables: String.raw`\(x\ne\pi k\).`,
      conditions: String.raw`\(\sin x\ne0\).`,
      example: String.raw`\((\cot x)'=-1-\cot^2x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\arcsin x)'=\frac1{\sqrt{1-x^2}}`,
      caption: "Арксинус",
      variables: String.raw`\(|x|<1\).`,
      conditions: String.raw`\(|x|<1\).`,
      example: String.raw`\((\arcsin x)'=\frac1{\sqrt{1-x^2}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\arccos x)'=-\frac1{\sqrt{1-x^2}}`,
      caption: "Арккосинус",
      variables: String.raw`\(|x|<1\).`,
      conditions: String.raw`\(|x|<1\).`,
      example: String.raw`\((\arccos x)'=-\frac1{\sqrt{1-x^2}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\operatorname{arctg}x)'=\frac1{1+x^2}`,
      caption: "Арктангенс",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Верно для всех x.",
      example: String.raw`\((\operatorname{arctg}x)'=\frac1{1+x^2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\operatorname{arcctg}x)'=-\frac1{1+x^2}`,
      caption: "Арккотангенс",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Верно для всех x.",
      example: String.raw`\((\operatorname{arcctg}x)'=-\frac1{1+x^2}\).`,
    },
    {
      t: "theorem",
      title: "Производная постоянной",
      statement: String.raw`\((c)'=0\).`,
      conditions: String.raw`\(c\) — число.`,
      proof: [
        { t: "formula", latex: String.raw`\lim_{\Delta x\to0}\frac{c-c}{\Delta x}=0.` },
      ],
    },
    {
      t: "theorem",
      title: "Производная степенной функции",
      statement: String.raw`\((x^n)'=nx^{n-1}\) для натурального n.`,
      conditions: String.raw`\(n\in\mathbb{N}\).`,
      proof: [
        { t: "p", text: String.raw`Используют бином Ньютона: \((x+\Delta x)^n-x^n=n x^{n-1}\Delta x+\ldots+(\Delta x)^n\).` },
        { t: "p", text: "Деление на Δx и предельный переход дают n x^{n−1}." },
      ],
    },
    {
      t: "theorem",
      title: "Производная синуса",
      statement: String.raw`\((\sin x)'=\cos x\).`,
      conditions: String.raw`\(x\) — радианы.`,
      proof: [
        { t: "formula", latex: String.raw`\frac{\sin(x+\Delta x)-\sin x}{\Delta x}=\frac{2\cos(x+\frac{\Delta x}2)\sin\frac{\Delta x}2}{\Delta x}.` },
        { t: "p", text: String.raw`При \(\Delta x\to0\) множитель \(\frac{\sin(\Delta x/2)}{\Delta x/2}\to1\), а косинус стремится к \(\cos x\).` },
      ],
    },
    {
      t: "p",
      text: "Производная применяется для нахождения скорости изменения, уравнения касательной и исследования функций. Табличные производные — основа для применения правил дифференцирования.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Производная — это скорость изменения функции в точке; она показывает наклон касательной.",
    blocks: [
      {
        t: "p",
        text: "Для степенной функции действует правило: показатель степени становится множителем, а сама степень уменьшается на единицу. Например, (x³)' = 3x².",
      },
      {
        t: "p",
        text: "Производная константы равна нулю, потому что константа не меняется.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите производную функции \(f(x)=x^4\) и её значение при \(x=1\).`,
      steps: [
        {
          text: String.raw`\(f'(x)=4x^3\).`,
          why: "Табличная производная степени.",
        },
        {
          text: String.raw`\(f'(1)=4\).`,
          why: "Подставили x = 1.",
        },
      ],
      answer: String.raw`\(f'(x)=4x^3\), \(f'(1)=4\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите производную функции \(f(x)=\sqrt x\) при \(x=4\).`,
      steps: [
        {
          text: String.raw`\(f'(x)=\frac1{2\sqrt x}\).`,
          why: "Табличная производная корня.",
        },
        {
          text: String.raw`\(f'(4)=\frac1{2\cdot2}=\frac14\).`,
          why: "Подставили x = 4.",
        },
      ],
      answer: String.raw`\(\frac14\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите производную функции \(f(x)=x^3-2x\) и её значение при \(x=2\).`,
      steps: [
        {
          text: String.raw`\(f'(x)=3x^2-2\).`,
          why: "Производная суммы и степени.",
        },
        {
          text: String.raw`\(f'(2)=3\cdot4-2=10\).`,
          why: "Подставили x = 2.",
        },
      ],
      answer: "10",
    },
  ],

  problems: [
    {
      id: "drt-1",
      statement: String.raw`Найдите производную функции \(y=x^2\).`,
      hints: [
        String.raw`\((x^n)'=nx^{n-1}\).`,
        String.raw`\(2x^{2-1}\).`,
      ],
      answer: String.raw`\(2x\)`,
      check: ["2x", "2х"],
      solution: [
        { t: "formula", latex: String.raw`(x^2)'=2x.` },
      ],
    },
    {
      id: "drt-2",
      statement: String.raw`Найдите производную функции \(y=x^5\).`,
      hints: [
        String.raw`\((x^n)'=nx^{n-1}\).`,
        String.raw`\(5x^4\).`,
      ],
      answer: String.raw`\(5x^4\)`,
      check: ["5x^4", "5x4", "5х^4", "5х4"],
      solution: [
        { t: "formula", latex: String.raw`(x^5)'=5x^4.` },
      ],
    },
    {
      id: "drt-3",
      statement: String.raw`Найдите производную функции \(y=\frac1x\).`,
      hints: [
        String.raw`\(\left(\frac1x\right)'=-\frac1{x^2}\).`,
        "Степенная функция x⁻¹.",
      ],
      answer: String.raw`\(-\frac1{x^2}\)`,
      check: ["-1/x^2", "−1/x^2", "-1/x²", "−1/x²"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac1x\right)'=-\frac1{x^2}.` },
      ],
    },
    {
      id: "drt-4",
      statement: String.raw`Найдите производную функции \(y=\sqrt x\).`,
      hints: [
        String.raw`\((\sqrt x)'=\frac1{2\sqrt x}\).`,
        "Корень — степень 1/2.",
      ],
      answer: String.raw`\(\frac1{2\sqrt x}\)`,
      check: ["1/(2sqrt(x))", "1/(2√x)", "1/(2*sqrt(x))"],
      solution: [
        { t: "formula", latex: String.raw`(\sqrt x)'=\frac1{2\sqrt x}.` },
      ],
    },
    {
      id: "drt-5",
      statement: String.raw`Найдите производную функции \(y=\sin x\).`,
      hints: [
        "Табличная производная.",
        String.raw`\((\sin x)'=\cos x\).`,
      ],
      answer: String.raw`\(\cos x\)`,
      check: ["cos x", "cosx", "cos x"],
      solution: [
        { t: "formula", latex: String.raw`(\sin x)'=\cos x.` },
      ],
    },
    {
      id: "drt-6",
      statement: String.raw`Найдите производную функции \(y=e^x\).`,
      hints: [
        "Экспонента переходит в себя.",
        String.raw`\((e^x)'=e^x\).`,
      ],
      answer: String.raw`\(e^x\)`,
      check: ["e^x", "eˣ", "exp(x)"],
      solution: [
        { t: "formula", latex: String.raw`(e^x)'=e^x.` },
      ],
    },
    {
      id: "drt-7",
      statement: String.raw`Найдите производную функции \(y=\log_2 x\).`,
      hints: [
        String.raw`\((\log_a x)'=\frac1{x\ln a}\).`,
        String.raw`\(\frac1{x\ln2}\).`,
      ],
      answer: String.raw`\(\frac1{x\ln2}\)`,
      check: ["1/(x ln2)", "1/(x*ln2)", "1/(xln2)"],
      solution: [
        { t: "formula", latex: String.raw`(\log_2 x)'=\frac1{x\ln2}.` },
      ],
    },
    {
      id: "drt-8",
      statement: String.raw`Найдите значение производной функции \(y=x^3\) при \(x=2\).`,
      hints: [
        String.raw`\(y'=3x^2\).`,
        String.raw`\(3\cdot4=12\).`,
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`y'=3x^2,\quad y'(2)=12.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают уменьшить показатель степени на единицу: \((x^3)'\ne3x^3\).`,
    String.raw`Считают \((c)'=c\) вместо 0.`,
    String.raw`Путают производные sin x и cos x знаками.`,
    "Для производной корня забывают коэффициент 1/2.",
    String.raw`Не ограничивают область значений для \((\ln x)'\): нужно \(x>0\).`,
    "Считают, что угол в производных синуса и косинуса измеряется в градусах.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Функция", "Производная"],
    rows: [
      ["Постоянная", String.raw`\((c)'=0\)`],
      ["Степень", String.raw`\((x^n)'=nx^{n-1}\)`],
      ["Корень", String.raw`\((\sqrt x)'=\frac1{2\sqrt x}\)`],
      ["Обратная", String.raw`\((1/x)'=-\frac1{x^2}\)`],
      ["Экспонента", String.raw`\((e^x)'=e^x\)`],
      ["Показательная", String.raw`\((a^x)'=a^x\ln a\)`],
      ["Логарифм", String.raw`\((\ln x)'=\frac1x\)`],
      ["Синус", String.raw`\((\sin x)'=\cos x\)`],
      ["Косинус", String.raw`\((\cos x)'=-\sin x\)`],
    ],
  },

  cards: [
    {
      id: "drt-card-1",
      front: String.raw`Формула производной степени?`,
      back: "n·xⁿ⁻¹.",
    },
    {
      id: "drt-card-2",
      front: String.raw`Чему равна производная sin x?`,
      back: "cos x.",
    },
    {
      id: "drt-card-3",
      front: String.raw`Чему равна производная e^x?`,
      back: "e^x.",
    },
  ],

  related: ["math-der-rules", "math-der-meaning", "math-limits-function"],
};
