/* ============================================================
   Тема «Формула Ньютона–Лейбница».
   Раздел: Первообразная и интеграл (математика).
   ============================================================ */

export default {
  id: "math-int-newton-leibniz",

  theory: [
    { t: "h", text: "Формула Ньютона–Лейбница" },
    {
      t: "definition",
      term: "Формула Ньютона–Лейбница",
      text: String.raw`Формула, связывающая определённый интеграл с первообразной: \(\int_a^b f(x)\,dx=F(b)-F(a)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b f(x)\,dx=F(b)-F(a)`,
      caption: "Формула Ньютона–Лейбница",
      variables: String.raw`\(F\) — первообразная f.`,
      conditions: "f непрерывна на [a; b].",
      example: String.raw`\(\int_0^1 2x\,dx=x^2\big|_0^1=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`F(x)\big|_a^b=F(b)-F(a)`,
      caption: "Запись подстановки",
      variables: String.raw`\(F\) — первообразная.`,
      conditions: "Используется для краткой записи вычисления.",
      example: String.raw`\(x^2\big|_1^2=4-1=3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b x^n\,dx=\frac{b^{n+1}-a^{n+1}}{n+1},\quad n\ne-1`,
      caption: "Интеграл степенной функции",
      variables: String.raw`\(n\ne-1\).`,
      conditions: "f непрерывна на отрезке.",
      example: String.raw`\(\int_0^2 x^2\,dx=\frac83\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b\frac1x\,dx=\ln\frac ba,\quad 0<a<b`,
      caption: "Интеграл обратной пропорциональности",
      variables: String.raw`\(0<a<b\).`,
      conditions: "Отрезок не содержит ноль.",
      example: String.raw`\(\int_1^2\frac1x\,dx=\ln2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b e^x\,dx=e^b-e^a`,
      caption: "Интеграл экспоненты",
      variables: String.raw`\(a,b\) — пределы.`,
      conditions: "f непрерывна.",
      example: String.raw`\(\int_0^1 e^x\,dx=e-1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b\cos x\,dx=\sin b-\sin a`,
      caption: "Интеграл косинуса",
      variables: String.raw`\(x\) — радианы.`,
      conditions: "Угол в радианах.",
      example: String.raw`\(\int_0^{\frac\pi2}\cos x\,dx=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b\sin x\,dx=\cos a-\cos b`,
      caption: "Интеграл синуса",
      variables: String.raw`\(x\) — радианы.`,
      conditions: "Угол в радианах.",
      example: String.raw`\(\int_0^\pi\sin x\,dx=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b kf(x)\,dx=k\int_a^b f(x)\,dx`,
      caption: "Постоянный множитель",
      variables: String.raw`\(k\) — число.`,
      conditions: "Интеграл существует.",
      example: String.raw`\(\int_0^1 4x^3\,dx=4\cdot\frac14=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b(f(x)\pm g(x))\,dx=\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx`,
      caption: "Сумма и разность",
      variables: String.raw`\(f,g\) — интегрируемые функции.`,
      conditions: "Оба интеграла существуют.",
      example: String.raw`\(\int_0^1(x^2+1)\,dx=\frac13+1=\frac43\).`,
    },
    {
      t: "formula",
      latex: String.raw`\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx`,
      caption: "Перестановка пределов",
      variables: String.raw`\(a,b\) — пределы.`,
      conditions: "Интеграл существует.",
      example: String.raw`\(\int_1^2 2x\,dx=3\), \(\int_2^1 2x\,dx=-3\).`,
    },
    {
      t: "theorem",
      title: "Формула Ньютона–Лейбница",
      statement: String.raw`Если f непрерывна на [a; b] и F — её первообразная, то \(\int_a^b f(x)\,dx=F(b)-F(a)\).`,
      conditions: "f непрерывна на [a; b].",
      proof: [
        { t: "p", text: String.raw`Функция \(\Phi(x)=\int_a^x f(t)\,dt\) имеет производную \(\Phi'(x)=f(x)\).` },
        { t: "p", text: "Значит, Φ(x) = F(x) + C для некоторой первообразной F." },
        { t: "p", text: String.raw`При x = a: \(\Phi(a)=0\), поэтому C = −F(a). Тогда \(\int_a^b f=F(b)-F(a)\).` },
      ],
    },
    {
      t: "theorem",
      title: "Независимость от выбора первообразной",
      statement: "Если F и G — первообразные одной функции, то F(b) − F(a) = G(b) − G(a).",
      conditions: "f непрерывна на [a; b].",
      proof: [
        { t: "p", text: "G(x) = F(x) + C." },
        { t: "p", text: "Тогда G(b) − G(a) = F(b) + C − (F(a) + C) = F(b) − F(a)." },
      ],
    },
    {
      t: "graph",
      title: String.raw`Площадь под графиком \(y=\sin x\) на \([0;\pi]\)`,
      options: {
        data: [{ fn: "sin(x)" }],
        xDomain: [0, 3.5],
        yDomain: [0, 1.2],
      },
    },
    {
      t: "p",
      text: "Формула Ньютона–Лейбница сводит вычисление определённого интеграла к нахождению первообразной и подстановке пределов. Она применяется для площадей, объёмов, работы и других приложений интеграла.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чтобы вычислить определённый интеграл, находят первообразную, подставляют верхний предел, затем нижний и вычитают.",
    blocks: [
      {
        t: "p",
        text: "Например, для 2x первообразная x². Тогда интеграл от 0 до 2 равен 2² − 0² = 4.",
      },
      {
        t: "p",
        text: "Постоянная C при вычитании уничтожается, поэтому её можно не писать.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\int_0^1 2x\,dx\).`,
      steps: [
        {
          text: String.raw`\(F(x)=x^2\).`,
          why: "Первообразная.",
        },
        {
          text: String.raw`\(x^2\big|_0^1=1-0=1\).`,
          why: "Подстановка пределов.",
        },
      ],
      answer: "1",
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\int_1^2(3x^2-2x)\,dx\).`,
      steps: [
        {
          text: String.raw`\(F(x)=x^3-x^2\).`,
          why: "Первообразная.",
        },
        {
          text: String.raw`\((x^3-x^2)\big|_1^2=(8-4)-(1-1)=4\).`,
          why: "Подстановка.",
        },
      ],
      answer: "4",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вычислите \(\int_0^\pi\sin x\,dx\).`,
      steps: [
        {
          text: String.raw`\(F(x)=-\cos x\).`,
          why: "Первообразная синуса.",
        },
        {
          text: String.raw`\(-\cos x\big|_0^\pi=1-(-1)=2\).`,
          why: "Подстановка.",
        },
      ],
      answer: "2",
    },
  ],

  problems: [
    {
      id: "intnl-1",
      statement: String.raw`Вычислите \(\int_0^2 3x^2\,dx\).`,
      hints: [
        String.raw`\(F(x)=x^3\).`,
        String.raw`\(x^3\big|_0^2=8\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`x^3\big|_0^2=8.` },
      ],
    },
    {
      id: "intnl-2",
      statement: String.raw`Вычислите \(\int_1^2 2x\,dx\).`,
      hints: [
        String.raw`\(F(x)=x^2\).`,
        String.raw`\(x^2\big|_1^2=3\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`x^2\big|_1^2=3.` },
      ],
    },
    {
      id: "intnl-3",
      statement: String.raw`Вычислите \(\int_0^1 4x^3\,dx\).`,
      hints: [
        String.raw`\(F(x)=x^4\).`,
        String.raw`\(1-0=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`x^4\big|_0^1=1.` },
      ],
    },
    {
      id: "intnl-4",
      statement: String.raw`Вычислите \(\int_1^2 x^2\,dx\).`,
      hints: [
        String.raw`\(F(x)=\frac{x^3}{3}\).`,
        String.raw`\(\frac83-\frac13=\frac73\).`,
      ],
      answer: String.raw`\(\frac73\)`,
      check: ["7/3", "2.333", "2,333"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x^3}{3}\Big|_1^2=\frac73.` },
      ],
    },
    {
      id: "intnl-5",
      statement: String.raw`Вычислите \(\int_0^\pi\sin x\,dx\).`,
      hints: [
        String.raw`\(F(x)=-\cos x\).`,
        String.raw`\(1-(-1)=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`-\cos x\big|_0^\pi=2.` },
      ],
    },
    {
      id: "intnl-6",
      statement: String.raw`Вычислите \(\int_0^{\frac\pi2}\cos x\,dx\).`,
      hints: [
        String.raw`\(F(x)=\sin x\).`,
        String.raw`\(\sin\frac\pi2-\sin0=1\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\sin x\big|_0^{\frac\pi2}=1.` },
      ],
    },
    {
      id: "intnl-7",
      statement: String.raw`Вычислите \(\int_1^2\frac1x\,dx\).`,
      hints: [
        String.raw`\(F(x)=\ln x\).`,
        String.raw`\(\ln2-\ln1=\ln2\).`,
      ],
      answer: String.raw`\(\ln2\)`,
      check: ["ln2", "ln(2)", "0.693"],
      solution: [
        { t: "formula", latex: String.raw`\ln x\big|_1^2=\ln2.` },
      ],
    },
    {
      id: "intnl-8",
      statement: String.raw`Вычислите \(\int_0^2(x^2+1)\,dx\).`,
      hints: [
        String.raw`\(F(x)=\frac{x^3}{3}+x\).`,
        String.raw`\(\frac83+2=\frac{14}{3}\).`,
      ],
      answer: String.raw`\(\frac{14}{3}\)`,
      check: ["14/3", "4.667", "4,667"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac{x^3}{3}+x\right)\Big|_0^2=\frac{14}{3}.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают подставить нижний предел.",
    "Переставляют пределы без изменения знака.",
    String.raw`Оставляют \(+C\) в определённом интеграле.`,
    "Не проверяют непрерывность подынтегральной функции на отрезке.",
    String.raw`Не учитывают область определения \(\ln x\): интеграл \(\int_1^2\frac1x\,dx\) считают как \(\ln2\).`,
    "Путают первообразную с производной и берут не ту функцию.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Формула", String.raw`\(\int_a^b f=F(b)-F(a)\)`],
      ["Подстановка", String.raw`\(F(x)\big|_a^b\)`],
      ["Степень", String.raw`\(\int_a^b x^n\,dx=\frac{b^{n+1}-a^{n+1}}{n+1}\)`],
      ["1/x", String.raw`\(\int_a^b\frac1x\,dx=\ln\frac ba\)`],
      ["Экспонента", String.raw`\(\int_a^b e^x\,dx=e^b-e^a\)`],
      ["Косинус", String.raw`\(\int_a^b\cos x\,dx=\sin b-\sin a\)`],
      ["Синус", String.raw`\(\int_a^b\sin x\,dx=\cos a-\cos b\)`],
      ["Перестановка", String.raw`\(\int_a^b=-\int_b^a\)`],
    ],
  },

  cards: [
    {
      id: "intnl-card-1",
      front: "Запишите формулу Ньютона–Лейбница.",
      back: "∫ₐᵇ f(x) dx = F(b) − F(a), где F — первообразная f.",
    },
    {
      id: "intnl-card-2",
      front: String.raw`Чему равно \(\int_0^\pi \sin x\,dx\)?`,
      back: "2.",
    },
    {
      id: "intnl-card-3",
      front: String.raw`Почему в определённом интеграле не пишут \(+C\)?`,
      back: "Константа уничтожается при вычитании F(b) − F(a).",
    },
  ],

  related: ["math-int-antiderivative", "math-int-definite", "math-int-area"],
};
