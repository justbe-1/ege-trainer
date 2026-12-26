/* ============================================================
   Тема «Правила дифференцирования».
   Раздел: Производная и исследование функций (математика).
   ============================================================ */

export default {
  id: "math-der-rules",

  theory: [
    { t: "h", text: "Правила дифференцирования" },
    { t: "definition", term: "Правила дифференцирования", text: "Формулы, позволяющие находить производную суммы, произведения, частного и сложной конструкции по известным производным." },
    {
      t: "formula",
      latex: String.raw`(u+v)'=u'+v'`,
      caption: "Производная суммы",
      variables: String.raw`\(u,v\) — дифференцируемые функции.`,
      conditions: "Обе функции дифференцируемы в точке.",
      example: String.raw`\((x^2+x)'=2x+1\).`,
    },
    {
      t: "formula",
      latex: String.raw`(u-v)'=u'-v'`,
      caption: "Производная разности",
      variables: String.raw`\(u,v\) — дифференцируемые функции.`,
      conditions: "Обе функции дифференцируемы.",
      example: String.raw`\((x^2-x)'=2x-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`(cu)'=c\cdot u'`,
      caption: "Постоянный множитель",
      variables: String.raw`\(c\) — число.`,
      conditions: "u дифференцируема.",
      example: String.raw`\((5x^2)'=5\cdot2x=10x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(uv)'=u'v+uv'`,
      caption: "Производная произведения",
      variables: String.raw`\(u,v\) — дифференцируемые функции.`,
      conditions: "Обе функции дифференцируемы.",
      example: String.raw`\((x\sin x)'=\sin x+x\cos x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(uvw)'=u'vw+uv'w+uvw'`,
      caption: "Производная произведения трёх функций",
      variables: String.raw`\(u,v,w\) — функции.`,
      conditions: "Все функции дифференцируемы.",
      example: String.raw`\((x^2e^x\sin x)'=2xe^x\sin x+x^2e^x\sin x+x^2e^x\cos x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`,
      caption: "Производная частного",
      variables: String.raw`\(u,v\) — дифференцируемые функции.`,
      conditions: String.raw`\(v\ne0\).`,
      example: String.raw`\(\left(\frac{x^2+1}{x}\right)'=\frac{2x\cdot x-(x^2+1)}{x^2}=\frac{x^2-1}{x^2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac1v\right)'=-\frac{v'}{v^2}`,
      caption: "Производная обратной величины",
      variables: String.raw`\(v\) — дифференцируемая функция.`,
      conditions: String.raw`\(v\ne0\).`,
      example: String.raw`\(\left(\frac1{x+2}\right)'=-\frac1{(x+2)^2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(ax^n)'=anx^{n-1}`,
      caption: "Производная одночлена",
      variables: String.raw`\(a\) — число, \(n\in\mathbb{R}\).`,
      conditions: "Степень определена и дифференцируема.",
      example: String.raw`\((3x^2)'=6x\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a_nx^n+\ldots+a_0)'=na_nx^{n-1}+\ldots+a_1`,
      caption: "Производная многочлена",
      variables: String.raw`\(a_i\) — коэффициенты.`,
      conditions: "Многочлен дифференцируем на всей прямой.",
      example: String.raw`\((x^3-2x+1)'=3x^2-2\).`,
    },
    {
      t: "formula",
      latex: String.raw`(c)'=0`,
      caption: "Производная постоянной",
      variables: String.raw`\(c\) — число.`,
      conditions: "Постоянная не меняется.",
      example: String.raw`\((7)'=0\).`,
    },
    {
      t: "theorem",
      title: "Производная суммы и разности",
      statement: String.raw`\((u\pm v)'=u'\pm v'\).`,
      conditions: "u и v дифференцируемы в точке.",
      proof: [
        { t: "p", text: String.raw`По определению производной: \(\lim_{\Delta x\to0}\frac{(u+v)(x+\Delta x)-(u+v)(x)}{\Delta x}\).` },
        { t: "p", text: "Разность в числителе разбивается на две разности, предел суммы равен сумме пределов." },
      ],
    },
    {
      t: "theorem",
      title: "Производная произведения",
      statement: String.raw`\((uv)'=u'v+uv'\).`,
      conditions: "u и v дифференцируемы в точке.",
      proof: [
        { t: "p", text: String.raw`\(\Delta(uv)=u(x+\Delta x)v(x+\Delta x)-u(x)v(x)=u(x+\Delta x)\Delta v+v(x)\Delta u\).` },
        { t: "p", text: String.raw`Делим на Δx и переходим к пределу: \(u v' + v u'\).` },
      ],
    },
    {
      t: "theorem",
      title: "Производная частного",
      statement: String.raw`\(\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}\) при \(v\ne0\).`,
      conditions: String.raw`\(u,v\) дифференцируемы, \(v\ne0\).`,
      proof: [
        { t: "p", text: String.raw`\(\Delta(u/v)=\frac{(u+\Delta u)(v+\Delta v)^{-1}-uv^{-1}}{\Delta x}\).` },
        { t: "p", text: String.raw`После приведения к общему знаменателю и перехода к пределу получается \(\frac{u'v-uv'}{v^2}\).` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Касательная к \(y=x^2+2x\) в точке \(x=1\)`,
      options: {
        data: [
          { fn: "x^2+2*x" },
          { fn: "4*x-1" },
          { points: [[1, 3]], fnType: "points", graphType: "scatter" },
        ],
        xDomain: [-2, 3],
        yDomain: [-2, 10],
      },
    },
    {
      t: "p",
      text: "Правила дифференцирования позволяют находить производные многочленов, произведений и дробей без применения определения. Они используются при исследовании функций и в задачах на скорость и касательную.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Сумма, произведение и частное дифференцируются по своим правилам.",
    blocks: [
      {
        t: "p",
        text: "Производная суммы — сумма производных. Постоянный множитель можно вынести за знак производной.",
      },
      {
        t: "p",
        text: "Для произведения: производная первого на второе плюс первое на производную второго. Для частного — формула с вычитанием и квадратом знаменателя.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите производную функции \(f(x)=x^2+x\).`,
      steps: [
        {
          text: String.raw`\((x^2)'=2x\), \((x)'=1\).`,
          why: "Табличные производные.",
        },
        {
          text: String.raw`\(f'(x)=2x+1\).`,
          why: "Правило суммы.",
        },
      ],
      answer: String.raw`\(2x+1\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите производную функции \(f(x)=(x^2+1)(x-1)\).`,
      steps: [
        {
          text: String.raw`\((x^2+1)'=2x\), \((x-1)'=1\).`,
          why: "Производные множителей.",
        },
        {
          text: String.raw`\(f'(x)=2x(x-1)+(x^2+1)\).`,
          why: "Правило произведения.",
        },
        {
          text: String.raw`\(f'(x)=3x^2-2x+1\).`,
          why: "Привели подобные.",
        },
      ],
      answer: String.raw`\(3x^2-2x+1\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите производную функции \(f(x)=\frac{2x+1}{x-1}\) и её значение при \(x=2\).`,
      steps: [
        {
          text: String.raw`\(f'(x)=\frac{2(x-1)-(2x+1)}{(x-1)^2}\).`,
          why: "Правило частного.",
        },
        {
          text: String.raw`\(f'(x)=\frac{-3}{(x-1)^2}\).`,
          why: "Упростили числитель.",
        },
        {
          text: String.raw`\(f'(2)=-3\).`,
          why: "Подставили x = 2.",
        },
      ],
      answer: "−3",
    },
  ],

  problems: [
    {
      id: "drr-1",
      statement: String.raw`Найдите производную функции \(y=x^2+x\).`,
      hints: [
        "Производная суммы.",
        String.raw`\(2x+1\).`,
      ],
      answer: String.raw`\(2x+1\)`,
      check: ["2x+1", "2х+1", "1+2x", "1+2х"],
      solution: [
        { t: "formula", latex: String.raw`(x^2+x)'=2x+1.` },
      ],
    },
    {
      id: "drr-2",
      statement: String.raw`Найдите производную функции \(y=3x^2\).`,
      hints: [
        "Постоянный множитель выносится.",
        String.raw`\(3\cdot2x\).`,
      ],
      answer: String.raw`\(6x\)`,
      check: ["6x", "6х"],
      solution: [
        { t: "formula", latex: String.raw`(3x^2)'=6x.` },
      ],
    },
    {
      id: "drr-3",
      statement: String.raw`Найдите производную функции \(y=x^3+2x\).`,
      hints: [
        String.raw`\((x^3)'=3x^2\).`,
        String.raw`\((2x)'=2\).`,
      ],
      answer: String.raw`\(3x^2+2\)`,
      check: ["3x^2+2", "3x2+2", "3х^2+2", "3х2+2"],
      solution: [
        { t: "formula", latex: String.raw`(x^3+2x)'=3x^2+2.` },
      ],
    },
    {
      id: "drr-4",
      statement: String.raw`Найдите производную функции \(y=x\sin x\).`,
      hints: [
        "Правило произведения.",
        String.raw`\(1\cdot\sin x+x\cos x\).`,
      ],
      answer: String.raw`\(\sin x+x\cos x\)`,
      check: ["sin x+x cos x", "sinx+xcosx", "sin x + x cos x"],
      solution: [
        { t: "formula", latex: String.raw`(x\sin x)'=\sin x+x\cos x.` },
      ],
    },
    {
      id: "drr-5",
      statement: String.raw`Найдите производную функции \(y=(x^2+1)(x-1)\).`,
      hints: [
        "Правило произведения.",
        String.raw`\(2x(x-1)+(x^2+1)\).`,
      ],
      answer: String.raw`\(3x^2-2x+1\)`,
      check: ["3x^2-2x+1", "3x²−2x+1", "3x2-2x+1"],
      solution: [
        { t: "formula", latex: String.raw`(x^2+1)'=2x,\quad f'=2x(x-1)+x^2+1=3x^2-2x+1.` },
      ],
    },
    {
      id: "drr-6",
      statement: String.raw`Найдите производную функции \(y=\frac{2x+1}{x-1}\).`,
      hints: [
        "Правило частного.",
        String.raw`\(\frac{2(x-1)-(2x+1)}{(x-1)^2}\).`,
      ],
      answer: String.raw`\(-\frac3{(x-1)^2}\)`,
      check: ["-3/(x-1)^2", "−3/(x−1)²", "-3/(x-1)²"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac{2x+1}{x-1}\right)'=\frac{-3}{(x-1)^2}.` },
      ],
    },
    {
      id: "drr-7",
      statement: String.raw`Найдите производную функции \(y=\frac1{x+2}\).`,
      hints: [
        String.raw`\(\left(\frac1v\right)'=-\frac{v'}{v^2}\).`,
        String.raw`\(v'=1\).`,
      ],
      answer: String.raw`\(-\frac1{(x+2)^2}\)`,
      check: ["-1/(x+2)^2", "−1/(x+2)²", "-1/(x+2)²"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac1{x+2}\right)'=-\frac1{(x+2)^2}.` },
      ],
    },
    {
      id: "drr-8",
      statement: String.raw`Найдите значение производной функции \(y=\frac{3x-1}{x+2}\) при \(x=1\).`,
      hints: [
        "Правило частного.",
        String.raw`\(f'(x)=\frac{3(x+2)-(3x-1)}{(x+2)^2}\).`,
      ],
      answer: String.raw`\(\frac79\)`,
      check: ["7/9", "0.777", "0,777"],
      solution: [
        { t: "formula", latex: String.raw`f'(x)=\frac7{(x+2)^2},\quad f'(1)=\frac79.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Пишут \((uv)'=u'v'\) вместо \(u'v+uv'\).`,
    String.raw`Забывают вычитание в числителе формулы частного: \(\frac{u'v-uv'}{v^2}\).`,
    String.raw`Теряют квадрат знаменателя в производной частного.`,
    "Неверно применяют правило суммы к произведению.",
    "Забывают, что постоянный множитель выносится за знак производной.",
    "Не проверяют область определения функции перед дифференцированием.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Формула"],
    rows: [
      ["Сумма", String.raw`\((u+v)'=u'+v'\)`],
      ["Разность", String.raw`\((u-v)'=u'-v'\)`],
      ["Постоянный множитель", String.raw`\((cu)'=cu'\)`],
      ["Произведение", String.raw`\((uv)'=u'v+uv'\)`],
      ["Три множителя", String.raw`\((uvw)'=u'vw+uv'w+uvw'\)`],
      ["Частное", String.raw`\(\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}\)`],
      ["Обратная величина", String.raw`\(\left(\frac1v\right)'=-\frac{v'}{v^2}\)`],
      ["Одночлен", String.raw`\((ax^n)'=anx^{n-1}\)`],
    ],
  },

  cards: [
    {
      id: "drr-card-1",
      front: "Формула производной произведения?",
      back: "(uv)' = u'v + uv'.",
    },
    {
      id: "drr-card-2",
      front: "Формула производной частного?",
      back: "(u/v)' = (u'v − uv') / v².",
    },
    {
      id: "drr-card-3",
      front: "Чему равна производная постоянной?",
      back: "0.",
    },
  ],

  related: ["math-der-table", "math-der-meaning", "math-der-composite"],
};
