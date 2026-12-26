/* ============================================================
   Тема «Метод интервалов».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-intervals",

  theory: [
    { t: "h", text: "Метод интервалов" },
    {
      t: "definition",
      term: "Метод интервалов",
      text: "Способ решения неравенств, при котором находят нули выражения, разбивают числовую прямую на промежутки и определяют знак на каждом промежутке.",
    },
    {
      t: "p",
      text: "Метод применяется к неравенствам вида f(x) > 0, f(x) < 0, f(x) ≥ 0, f(x) ≤ 0, где f(x) разложено на множители или задано дробью.",
    },
    { t: "h", text: "Нули числителя и знаменателя" },
    {
      t: "definition",
      term: "Нули числителя и знаменателя",
      text: "Значения переменной, при которых соответствующий множитель или знаменатель обращается в нуль.",
    },
    {
      t: "p",
      text: "Нули числителя могут входить в ответ для нестрогих неравенств, а нули знаменателя не входят никогда, поскольку деление на нуль не определено.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}>0\Leftrightarrow P(x)Q(x)>0,\quad Q(x)\ne0`,
      caption: "Дробное неравенство со знаком >",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x-1}{x+2}>0\Leftrightarrow (x-1)(x+2)>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}<0\Leftrightarrow P(x)Q(x)<0,\quad Q(x)\ne0`,
      caption: "Дробное неравенство со знаком <",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x+2}{x-4}<0\Leftrightarrow (x+2)(x-4)<0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}\ge0\Leftrightarrow P(x)Q(x)\ge0,\quad Q(x)\ne0`,
      caption: "Нестрогое дробное неравенство",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x}{x-2}\ge0\Leftrightarrow x(x-2)\ge0,\ x\ne2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}\le0\Leftrightarrow P(x)Q(x)\le0,\quad Q(x)\ne0`,
      caption: "Второе нестрогое дробное неравенство",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x+1}{x-2}\le0\Leftrightarrow (x+1)(x-2)\le0,\ x\ne2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}\frac{P(x)}{Q(x)}=\operatorname{sign}(P(x)Q(x)),\quad Q(x)\ne0`,
      caption: "Знак дроби",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{2}{-3}<0\) и \(2\cdot(-3)<0\).`,
    },
    { t: "h", text: "Знаки на промежутках" },
    {
      t: "formula",
      latex: String.raw`AB>0\Leftrightarrow (A>0\ \wedge\ B>0)\ \vee\ (A<0\ \wedge\ B<0)`,
      caption: "Произведение положительно",
      variables: String.raw`\(A,B\) — выражения.`,
      conditions: "Оба множителя одного знака.",
      example: String.raw`\((x-1)(x-3)>0\) — вне корней.`,
    },
    {
      t: "formula",
      latex: String.raw`AB<0\Leftrightarrow (A>0\ \wedge\ B<0)\ \vee\ (A<0\ \wedge\ B>0)`,
      caption: "Произведение отрицательно",
      variables: String.raw`\(A,B\) — выражения.`,
      conditions: "Множители разных знаков.",
      example: String.raw`\((x-1)(x-3)<0\) — между корнями.`,
    },
    {
      t: "formula",
      latex: String.raw`(x-a)^{2k}\ge0`,
      caption: "Чётная кратность",
      variables: String.raw`\(k\in\mathbb{N}\).`,
      conditions: "При переходе через точку a знак не меняется.",
      example: String.raw`\((x-2)^2\ge0\) при всех x.`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}((x-a)^{2k+1})=\operatorname{sign}(x-a)`,
      caption: "Нечётная кратность",
      variables: String.raw`\(k\in\mathbb{N}\).`,
      conditions: "При переходе через точку a знак меняется.",
      example: String.raw`\((x-1)^3<0\Leftrightarrow x<1\).`,
    },
    {
      t: "formula",
      latex: String.raw`f(x)=a(x-x_1)^{k_1}\cdots(x-x_m)^{k_m}`,
      caption: "Разложение на множители",
      variables: String.raw`\(k_i\) — кратности корней.`,
      conditions: "Знак определяется чётностью показателей и знаком a.",
      example: String.raw`\((x-1)^2(x+2)\): кратность 2 у корня 1, кратность 1 у корня −2.`,
    },
    {
      t: "theorem",
      title: "Знак дроби",
      statement: String.raw`При \(Q(x)\ne0\) знак дроби \(\frac{P(x)}{Q(x)}\) совпадает со знаком произведения \(P(x)Q(x)\).`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      proof: [
        { t: "formula", latex: String.raw`\frac{P}{Q}=\frac{PQ}{Q^2}.` },
        { t: "p", text: String.raw`При \(Q\ne0\) знаменатель \(Q^2>0\), поэтому знак совпадает со знаком числителя \(PQ\).` },
      ],
    },
    {
      t: "theorem",
      title: "Кратность корня и знак",
      statement: String.raw`Множитель \((x-a)\) с чётной кратностью не меняет знак при переходе через a, а с нечётной кратностью меняет знак.`,
      conditions: String.raw`\(a\) — корень, кратность — показатель степени.`,
      proof: [
        { t: "p", text: String.raw`При чётном k выражение \((x-a)^{2k}\ge0\) с обеих сторон от a.` },
        { t: "p", text: String.raw`При нечётном k знак \((x-a)^{2k+1}\) совпадает со знаком \(x-a\), поэтому при переходе через a знак меняется.` },
      ],
    },
    {
      t: "theorem",
      title: "Метод интервалов",
      statement: String.raw`На каждом промежутке между соседними нулями выражения f(x) знак постоянен.`,
      conditions: "f(x) разложено на множители; нули — точки, где множитель равен нулю.",
      proof: [
        { t: "p", text: "Внутри промежутка ни один множитель не обращается в нуль, поэтому каждый множитель сохраняет знак." },
        { t: "p", text: "Произведение и дробь сохраняют знак на этом промежутке." },
      ],
    },
    {
      t: "svg",
      title: "Знаки на промежутках",
      caption: String.raw`Для \(f(x)=\frac{(x+1)(x-2)}{x}\) нули числителя: −1 и 2, нуль знаменателя: 0. Знаки интервалов: −, +, −, +.`,
      svg: String.raw`<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема знаков на промежутках">
  <line x1="30" y1="105" x2="530" y2="105" stroke="currentColor" stroke-width="2"/>
  <polygon points="540,105 528,99 528,111" fill="currentColor"/>
  <circle cx="140" cy="105" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="280" cy="105" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="420" cy="105" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="85" y="82">−</text>
    <text x="210" y="82">+</text>
    <text x="350" y="82">−</text>
    <text x="475" y="82">+</text>
    <text x="140" y="138">−1</text>
    <text x="280" y="138">0</text>
    <text x="420" y="138">2</text>
    <text x="280" y="32">f(x) = ((x+1)(x−2))/x</text>
  </g>
</svg>`,
    },
    { t: "h", text: "Алгоритм" },
    {
      t: "olist",
      items: [
        "Разложить числитель и знаменатель на множители.",
        "Найти нули числителя и знаменателя.",
        "Отметить нули на числовой прямой; нули знаменателя — выколотые точки.",
        "Определить знаки на промежутках (контрольной точкой или по кратностям).",
        "Выбрать промежутки нужного знака и записать ответ с учётом строгости неравенства.",
      ],
    },
    {
      t: "p",
      text: "Метод интервалов удобен для рациональных неравенств и неравенств с произведением нескольких множителей. При этом важно не сокращать дробь до нахождения ОДЗ, чтобы не потерять выколотые точки.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Метод интервалов — это расстановка знаков на числовой прямой между нулями выражения.",
    blocks: [
      {
        t: "p",
        text: "Находят точки, где выражение равно нулю, отмечают их на прямой и проверяют знак на каждом промежутке. Если множитель в чётной степени, знак при переходе через его корень не меняется.",
      },
      {
        t: "p",
        text: "Нули знаменателя всегда выколоты: при них выражение не определено.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите неравенство \((x-1)(x-3)<0\).`,
      steps: [
        {
          text: "Нули: 1 и 3; это выколотые точки.",
          why: "Неравенство строгое.",
        },
        {
          text: "Слева от 1 произведение положительно, между 1 и 3 — отрицательно, справа — положительно.",
          why: "Проверили знаки на промежутках.",
        },
        {
          text: String.raw`\(1<x<3\).`,
          why: "Выбрали промежуток с минусом.",
        },
      ],
      answer: String.raw`\((1;3)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите неравенство \(\frac{(x+1)(x-2)}{x}>0\).`,
      steps: [
        {
          text: String.raw`Нули числителя: \(-1\) и \(2\); нуль знаменателя: \(0\). Все точки выколоты.`,
          why: "Строгое неравенство и ОДЗ.",
        },
        {
          text: "Знаки на промежутках: (−∞;−1) — минус, (−1;0) — плюс, (0;2) — минус, (2;+∞) — плюс.",
          why: "Определили знак на каждом промежутке.",
        },
        {
          text: String.raw`Решение: \((-1;0)\cup(2;+\infty)\).`,
          why: "Выбрали промежутки с плюсом.",
        },
      ],
      answer: String.raw`\((-1;0)\cup(2;+\infty)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите неравенство \((x-2)^2(x+1)>0\).`,
      steps: [
        {
          text: "Корень 2 имеет чётную кратность, знак через него не меняется; корень −1 имеет нечётную кратность.",
          why: "Анализ кратностей.",
        },
        {
          text: "Знак выражения: слева от −1 минус, справа от −1 плюс; в точке 2 знак не меняется, но там нуль.",
          why: "Метод интервалов.",
        },
        {
          text: String.raw`\(x>-1\), \(x\ne2\).`,
          why: "Неравенство строгое, x = 2 исключаем.",
        },
      ],
      answer: String.raw`\((-1;2)\cup(2;+\infty)\)`,
    },
  ],

  problems: [
    {
      id: "ini-1",
      statement: String.raw`Решите неравенство \((x-1)(x-4)<0\).`,
      hints: [
        "Нули 1 и 4.",
        "Знак минус между корнями.",
      ],
      answer: String.raw`\((1;4)\)`,
      check: ["1<x<4", "(1;4)"],
      solution: [
        { t: "formula", latex: String.raw`(x-1)(x-4)<0\Rightarrow 1<x<4.` },
      ],
    },
    {
      id: "ini-2",
      statement: String.raw`Решите неравенство \((x+2)(x-3)>0\).`,
      hints: [
        "Нули −2 и 3.",
        "Знак плюс вне корней.",
      ],
      answer: String.raw`\((-\infty;-2)\cup(3;+\infty)\)`,
      check: ["x<-2 or x>3", "x<-2 или x>3", "(-inf,-2) U (3,inf)", "(-∞;-2)∪(3;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`(x+2)(x-3)>0\Rightarrow x<-2\ \vee\ x>3.` },
      ],
    },
    {
      id: "ini-3",
      statement: String.raw`Решите неравенство \(x(x-5)\le0\).`,
      hints: [
        "Нули 0 и 5.",
        "Неравенство нестрогое.",
      ],
      answer: String.raw`\([0;5]\)`,
      check: ["0<=x<=5", "[0;5]", "0≤x≤5"],
      solution: [
        { t: "formula", latex: String.raw`x(x-5)\le0\Rightarrow 0\le x\le5.` },
      ],
    },
    {
      id: "ini-4",
      statement: String.raw`Решите неравенство \(\frac{x-1}{x+2}>0\).`,
      hints: [
        "Нули числителя: 1; знаменателя: −2.",
        "Знак плюс вне корней.",
      ],
      answer: String.raw`\((-\infty;-2)\cup(1;+\infty)\)`,
      check: ["x<-2 or x>1", "x<-2 или x>1", "(-inf,-2) U (1,inf)", "(-∞;-2)∪(1;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x-1}{x+2}>0\Leftrightarrow (x-1)(x+2)>0,\ x\ne-2.` },
        { t: "formula", latex: String.raw`x<-2\ \vee\ x>1.` },
      ],
    },
    {
      id: "ini-5",
      statement: String.raw`Решите неравенство \(\frac{x+2}{x-3}\le0\).`,
      hints: [
        "Нули −2 и 3; x = 3 исключается.",
        "Числитель включается, знаменатель — нет.",
      ],
      answer: String.raw`\([-2;3)\)`,
      check: ["-2<=x<3", "[-2;3)", "−2≤x<3"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x+2}{x-3}\le0\Leftrightarrow (x+2)(x-3)\le0,\ x\ne3` },
        { t: "formula", latex: String.raw`-2\le x<3.` },
      ],
    },
    {
      id: "ini-6",
      statement: String.raw`Решите неравенство \((x-2)^2(x+1)<0\).`,
      hints: [
        "Корень 2 имеет чётную кратность.",
        "Знак минус слева от −1.",
      ],
      answer: String.raw`\((-\infty;-1)\)`,
      check: ["x<-1", "(-inf,-1)", "(−∞;−1)"],
      solution: [
        { t: "p", text: String.raw`\((x-2)^2\ge0\); произведение отрицательно только при \(x<-1\).` },
      ],
    },
    {
      id: "ini-7",
      statement: String.raw`Решите неравенство \((x-1)^2(x+2)\ge0\).`,
      hints: [
        "Квадрат неотрицателен.",
        "Знак определяется множителем x + 2.",
      ],
      answer: String.raw`\([-2;+\infty)\)`,
      check: ["x>=-2", "x≥−2", "[-2;inf)", "[-2;+∞)"],
      solution: [
        { t: "p", text: String.raw`\((x-1)^2\ge0\), поэтому произведение неотрицательно при \(x\ge-2\).` },
      ],
    },
    {
      id: "ini-8",
      statement: String.raw`Решите неравенство \(\frac{x^2-4}{x-2}\ge0\).`,
      hints: [
        "Разложите числитель: (x − 2)(x + 2).",
        "ОДЗ: x ≠ 2.",
      ],
      answer: String.raw`\([-2;2)\cup(2;+\infty)\)`,
      check: ["-2<=x<2 or x>2", "-2≤x<2 или x>2", "[-2,2) U (2,inf)", "[-2;2)∪(2;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`\frac{(x-2)(x+2)}{x-2}\ge0,\quad x\ne2.` },
        { t: "p", text: String.raw`После сокращения: \(x+2\ge0\), но x = 2 остаётся выколотым. Ответ: \([-2;2)\cup(2;+\infty)\).` },
      ],
    },
  ],

  commonMistakes: [
    "Не исключают нули знаменателя из ответа.",
    "Не учитывают кратность: при чётной кратности знак не меняется.",
    "Ставят знаки наугад, не проверяя контрольную точку или кратности.",
    "Забывают включить или исключить концы в зависимости от строгости неравенства.",
    "Сокращают дробь до нахождения ОДЗ и теряют выколотые точки.",
    "При переходе к произведению забывают условие Q(x) ≠ 0.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Дробь больше нуля", String.raw`\(\frac PQ>0\Leftrightarrow PQ>0,\ Q\ne0\)`],
      ["Дробь меньше нуля", String.raw`\(\frac PQ<0\Leftrightarrow PQ<0,\ Q\ne0\)`],
      ["Нестрогое ≥", String.raw`\(\frac PQ\ge0\Leftrightarrow PQ\ge0,\ Q\ne0\)`],
      ["Нестрогое ≤", String.raw`\(\frac PQ\le0\Leftrightarrow PQ\le0,\ Q\ne0\)`],
      ["Чётная кратность", "Знак не меняется"],
      ["Нечётная кратность", "Знак меняется"],
      ["Нули знаменателя", "Всегда выколоты"],
      ["Нули числителя", "Включаются при нестрогом неравенстве"],
    ],
  },

  cards: [
    {
      id: "ini-card-1",
      front: "Какие точки выкалывают в методе интервалов?",
      back: "Нули знаменателя, а для строгих неравенств — все нули.",
    },
    {
      id: "ini-card-2",
      front: "Как кратность влияет на знак?",
      back: "Чётная кратность — знак не меняется, нечётная — меняется.",
    },
    {
      id: "ini-card-3",
      front: "Как решить дробное неравенство P/Q > 0?",
      back: "Перейти к PQ > 0 при Q ≠ 0.",
    },
  ],

  related: ["math-ineq-linear-quad", "math-ineq-rational", "math-eq-rational"],
};
