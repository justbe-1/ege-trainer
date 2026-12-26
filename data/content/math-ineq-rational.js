/* ============================================================
   Тема «Рациональные неравенства».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-rational",

  theory: [
    { t: "h", text: "Рациональные неравенства" },
    {
      t: "definition",
      term: "Рациональное неравенство",
      text: "Неравенство, в котором обе части являются рациональными выражениями от неизвестного.",
    },
    {
      t: "definition",
      term: "Дробно-рациональное неравенство",
      text: "Рациональное неравенство, содержащее деление на выражение с неизвестным.",
    },
    {
      t: "p",
      text: "ОДЗ: все знаменатели должны быть не равны нулю. Нули знаменателя исключаются из ответа всегда; нули числителя могут включаться при нестрогом неравенстве.",
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}>0\Leftrightarrow P(x)Q(x)>0,\quad Q(x)\ne0`,
      caption: "Рациональное неравенство со знаком >",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x-1}{x+2}>0\Leftrightarrow (x-1)(x+2)>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}<0\Leftrightarrow P(x)Q(x)<0,\quad Q(x)\ne0`,
      caption: "Рациональное неравенство со знаком <",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x+2}{x-4}<0\Leftrightarrow (x+2)(x-4)<0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}\ge0\Leftrightarrow P(x)Q(x)\ge0,\quad Q(x)\ne0`,
      caption: "Нестрогое неравенство ≥",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x}{x-2}\ge0\Leftrightarrow x(x-2)\ge0,\ x\ne2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}\le0\Leftrightarrow P(x)Q(x)\le0,\quad Q(x)\ne0`,
      caption: "Нестрогое неравенство ≤",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x+1}{x-2}\le0\Leftrightarrow (x+1)(x-2)\le0,\ x\ne2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}=0\Leftrightarrow P(x)=0,\ Q(x)\ne0`,
      caption: "Дробь равна нулю",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x-1}{x+2}=0\Rightarrow x=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}+\frac{C}{D}=\frac{AD+BC}{BD},\quad B\ne0,\ D\ne0`,
      caption: "Сложение дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac1{x-1}+\frac1{x+1}=\frac{2x}{x^2-1}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{A}{B}-\frac{C}{D}=\frac{AD-BC}{BD},\quad B\ne0,\ D\ne0`,
      caption: "Вычитание дробей",
      variables: String.raw`\(A,B,C,D\) — выражения.`,
      conditions: String.raw`\(B\ne0\), \(D\ne0\).`,
      example: String.raw`\(\frac{x}{x-1}-\frac{1}{x-1}=\frac{x-1}{x-1}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}\ge1\Leftrightarrow \frac{P(x)-Q(x)}{Q(x)}\ge0,\quad Q(x)\ne0`,
      caption: "Неравенство с единицей",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{x+1}{x-1}\ge1\Rightarrow \frac{2}{x-1}\ge0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P(x)}{Q(x)}\le1\Leftrightarrow \frac{P(x)-Q(x)}{Q(x)}\le0,\quad Q(x)\ne0`,
      caption: "Неравенство с единицей со знаком ≤",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{2x-1}{x+3}\le1\Rightarrow \frac{x-4}{x+3}\le0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}\frac{P(x)}{Q(x)}=\operatorname{sign}(P(x)Q(x)),\quad Q(x)\ne0`,
      caption: "Знак дроби",
      variables: String.raw`\(P,Q\) — выражения.`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      example: String.raw`\(\frac{P}{Q}>0\Leftrightarrow PQ>0\).`,
    },
    {
      t: "theorem",
      title: "Знак дроби",
      statement: String.raw`При \(Q(x)\ne0\) знак дроби \(\frac{P(x)}{Q(x)}\) совпадает со знаком произведения \(P(x)Q(x)\).`,
      conditions: String.raw`\(Q(x)\ne0\).`,
      proof: [
        { t: "formula", latex: String.raw`\frac{P}{Q}=\frac{PQ}{Q^2}.` },
        { t: "p", text: String.raw`При \(Q\ne0\) знаменатель \(Q^2>0\), поэтому знак дроби равен знаку числителя \(PQ\).` },
      ],
    },
    {
      t: "theorem",
      title: "Метод интервалов для рациональных неравенств",
      statement: String.raw`Знак рационального выражения постоянен на каждом промежутке между нулями его числителя и знаменателя.`,
      conditions: "Выражение представлено в виде P(x)/Q(x), Q(x) ≠ 0; числитель и знаменатель разложены на множители.",
      proof: [
        { t: "p", text: "На промежутке без нулей числителя и знаменателя каждый множитель сохраняет знак." },
        { t: "p", text: "Следовательно, произведение и частное сохраняют знак; нули знаменателя исключаются, нули числителя включаются по строгости неравенства." },
      ],
    },
    {
      t: "svg",
      title: "Знаки рационального выражения",
      caption: String.raw`Для \(f(x)=\frac{(x-1)(x-3)}{x+2}\) нули числителя: 1 и 3, нуль знаменателя: −2. Для нестрогого неравенства точки 1 и 3 включаются, −2 исключается.`,
      svg: String.raw`<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема знаков рационального выражения">
  <line x1="30" y1="105" x2="530" y2="105" stroke="currentColor" stroke-width="2"/>
  <polygon points="540,105 528,99 528,111" fill="currentColor"/>
  <circle cx="140" cy="105" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="280" cy="105" r="5" fill="currentColor"/>
  <circle cx="420" cy="105" r="5" fill="currentColor"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="85" y="82">−</text>
    <text x="210" y="82">+</text>
    <text x="350" y="82">−</text>
    <text x="475" y="82">+</text>
    <text x="140" y="138">−2</text>
    <text x="280" y="138">1</text>
    <text x="420" y="138">3</text>
    <text x="280" y="32">f(x) = ((x−1)(x−3))/(x+2)</text>
  </g>
</svg>`,
    },
    {
      t: "olist",
      items: [
        "Привести неравенство к виду P(x)/Q(x) > 0 (или <, ≥, ≤).",
        "Разложить числитель и знаменатель на множители.",
        "Найти нули числителя и знаменателя, исключить нули знаменателя.",
        "Расставить знаки на промежутках и выбрать нужные.",
        "Записать ответ с учётом строгости неравенства.",
      ],
    },
    {
      t: "p",
      text: "Рациональные неравенства применяются при решении задач с ограничениями, в исследовании функций и в методе интервалов. Если неравенство содержит параметр или несколько дробей, его сначала приводят к одной дроби.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Дробное неравенство превращают в неравенство для произведения, не забывая про знаменатель.",
    blocks: [
      {
        t: "p",
        text: "Дробь P/Q положительна ровно тогда, когда P и Q одного знака. Поэтому можно решать неравенство P·Q > 0, но обязательно исключить Q = 0.",
      },
      {
        t: "p",
        text: "Числитель и знаменатель раскладывают на множители, отмечают нули на прямой и расставляют знаки.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите неравенство \(\frac{x-1}{x+2}>0\).`,
      steps: [
        {
          text: "Переходим к произведению: (x − 1)(x + 2) > 0.",
          why: "Знак дроби совпадает со знаком произведения.",
        },
        {
          text: "Нули: −2 и 1; оба выколоты.",
          why: "Неравенство строгое.",
        },
        {
          text: String.raw`Решение: \((-\infty;-2)\cup(1;+\infty)\).`,
          why: "Произведение положительно вне корней.",
        },
      ],
      answer: String.raw`\((-\infty;-2)\cup(1;+\infty)\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите неравенство \(\frac{(x-1)(x-3)}{x+2}\ge0\).`,
      steps: [
        {
          text: "Нули числителя: 1 и 3; нуль знаменателя: −2.",
          why: "Нуль знаменателя исключается.",
        },
        {
          text: "Знаки: (−∞;−2) — минус, (−2;1) — плюс, (1;3) — минус, (3;+∞) — плюс.",
          why: "Определили знаки на промежутках.",
        },
        {
          text: String.raw`Так как неравенство нестрогое, включаем 1 и 3, исключаем −2.`,
          why: "Нули числителя входят, нуль знаменателя нет.",
        },
      ],
      answer: String.raw`\((-2;1]\cup[3;+\infty)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите неравенство \(\frac{x^2-9}{x-1}\ge0\).`,
      steps: [
        {
          text: String.raw`\(x^2-9=(x-3)(x+3)\).`,
          why: "Разложили числитель.",
        },
        {
          text: "Нули: −3, 1, 3; x = 1 исключается.",
          why: "Нуль знаменателя.",
        },
        {
          text: "Знаки: (−∞;−3) — минус, (−3;1) — плюс, (1;3) — минус, (3;+∞) — плюс.",
          why: "Метод интервалов.",
        },
        {
          text: String.raw`Ответ: \([-3;1)\cup[3;+\infty)\).`,
          why: "Включаем нули числителя, исключаем нуль знаменателя.",
        },
      ],
      answer: String.raw`\([-3;1)\cup[3;+\infty)\)`,
    },
  ],

  problems: [
    {
      id: "inr-1",
      statement: String.raw`Решите неравенство \(\frac{x-1}{x-3}>0\).`,
      hints: [
        "Нули 1 и 3; оба выколоты.",
        "Знак плюс вне корней.",
      ],
      answer: String.raw`\((-\infty;1)\cup(3;+\infty)\)`,
      check: ["x<1 or x>3", "x<1 или x>3", "(-inf,1) U (3,inf)", "(-∞;1)∪(3;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x-1}{x-3}>0\Leftrightarrow (x-1)(x-3)>0,\ x\ne3.` },
      ],
    },
    {
      id: "inr-2",
      statement: String.raw`Решите неравенство \(\frac{x+2}{x-4}<0\).`,
      hints: [
        "Нули −2 и 4; оба выколоты.",
        "Знак минус между корнями.",
      ],
      answer: String.raw`\((-2;4)\)`,
      check: ["-2<x<4", "(-2;4)"],
      solution: [
        { t: "formula", latex: String.raw`\frac{x+2}{x-4}<0\Leftrightarrow (x+2)(x-4)<0,\ x\ne4\Rightarrow -2<x<4.` },
      ],
    },
    {
      id: "inr-3",
      statement: String.raw`Решите неравенство \(\frac{x}{x-2}\ge0\).`,
      hints: [
        "Нули 0 и 2; x = 2 исключается.",
        "Ноль числителя включается.",
      ],
      answer: String.raw`\((-\infty;0]\cup(2;+\infty)\)`,
      check: ["x<=0 or x>2", "x≤0 или x>2", "(-inf,0] U (2,inf)", "(-∞;0]∪(2;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`x(x-2)\ge0,\ x\ne2\Rightarrow x\le0\ \vee\ x>2.` },
      ],
    },
    {
      id: "inr-4",
      statement: String.raw`Решите неравенство \(\frac{x+1}{x-2}\le0\).`,
      hints: [
        "Нули −1 и 2; x = 2 исключается.",
        "Знак минус между корнями.",
      ],
      answer: String.raw`\([-1;2)\)`,
      check: ["-1<=x<2", "[-1;2)", "−1≤x<2"],
      solution: [
        { t: "formula", latex: String.raw`(x+1)(x-2)\le0,\ x\ne2\Rightarrow -1\le x<2.` },
      ],
    },
    {
      id: "inr-5",
      statement: String.raw`Решите неравенство \(\frac{x^2-4}{x-1}\ge0\).`,
      hints: [
        "Числитель: (x − 2)(x + 2).",
        "Нуль знаменателя x = 1 исключается.",
      ],
      answer: String.raw`\([-2;1)\cup[2;+\infty)\)`,
      check: ["-2<=x<1 or x>=2", "-2≤x<1 или x≥2", "[-2,1) U [2,inf)", "[-2;1)∪[2;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`\frac{(x-2)(x+2)}{x-1}\ge0,\ x\ne1.` },
        { t: "p", text: String.raw`Знаки: минус на \((-\infty;-2)\), плюс на \((-2;1)\), минус на \((1;2)\), плюс на \((2;+\infty)\). Нули числителя −2 и 2 включаются, нуль знаменателя 1 исключается. Ответ: \([-2;1)\cup[2;+\infty)\).` },
      ],
    },
    {
      id: "inr-6",
      statement: String.raw`Решите неравенство \(\frac{x^2-9}{x+1}>0\).`,
      hints: [
        "Числитель: (x − 3)(x + 3).",
        "Нужны промежутки со знаком плюс.",
      ],
      answer: String.raw`\((-3;-1)\cup(3;+\infty)\)`,
      check: ["-3<x<-1 or x>3", "-3<x<-1 или x>3", "(-3,-1) U (3,inf)", "(-3;−1)∪(3;+∞)"],
      solution: [
        { t: "formula", latex: String.raw`\frac{(x-3)(x+3)}{x+1}>0,\ x\ne-1\Rightarrow -3<x<-1\ \vee\ x>3.` },
      ],
    },
    {
      id: "inr-7",
      statement: String.raw`Решите неравенство \(\frac{2x-1}{x+3}\le1\).`,
      hints: [
        "Перенесите 1 влево.",
        String.raw`\(\frac{2x-1-(x+3)}{x+3}\le0\).`,
      ],
      answer: String.raw`\((-3;4]\)`,
      check: ["-3<x<=4", "(-3;4]", "−3<x≤4"],
      solution: [
        { t: "formula", latex: String.raw`\frac{2x-1}{x+3}-1\le0\Rightarrow \frac{x-4}{x+3}\le0.` },
        { t: "p", text: String.raw`Ответ: \((-3;4]\).` },
      ],
    },
    {
      id: "inr-8",
      statement: String.raw`Решите неравенство \(\frac{x^2-4}{x^2-9}\le0\).`,
      hints: [
        "Числитель: (x − 2)(x + 2); знаменатель: (x − 3)(x + 3).",
        "Нули знаменателя ±3 исключаются.",
      ],
      answer: String.raw`\((-3;-2]\cup(2;3)\)`,
      check: ["-3<x<=-2 or 2<x<3", "-3<x≤-2 или 2<x<3", "(-3,-2] U (2,3)", "(−3;−2]∪(2;3)"],
      solution: [
        { t: "formula", latex: String.raw`\frac{(x-2)(x+2)}{(x-3)(x+3)}\le0,\ x\ne\pm3.` },
        { t: "p", text: String.raw`Знаки: минус на \((-3;-2)\) и на \((2;3)\). Ответ: \((-3;-2]\cup(2;3)\).` },
      ],
    },
  ],

  commonMistakes: [
    "Умножают неравенство на знаменатель, не учитывая его знак и ОДЗ.",
    "Не исключают нули знаменателя из ответа.",
    "Путают, когда нули числителя включаются, а когда исключаются.",
    "Не учитывают кратность корней при расстановке знаков.",
    "Сокращают дробь до нахождения ОДЗ и теряют выколотые точки.",
    "Неверно приводят дроби к общему знаменателю или теряют знак.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Знак дроби", String.raw`\(\frac PQ>0\Leftrightarrow PQ>0,\ Q\ne0\)`],
      ["Минус", String.raw`\(\frac PQ<0\Leftrightarrow PQ<0,\ Q\ne0\)`],
      ["Нестрогое ≥", String.raw`\(\frac PQ\ge0\Leftrightarrow PQ\ge0,\ Q\ne0\)`],
      ["Нестрогое ≤", String.raw`\(\frac PQ\le0\Leftrightarrow PQ\le0,\ Q\ne0\)`],
      ["Ноль дроби", String.raw`\(\frac PQ=0\Leftrightarrow P=0,\ Q\ne0\)`],
      ["Дробь и единица", String.raw`\(\frac PQ\ge1\Leftrightarrow \frac{P-Q}{Q}\ge0\)`],
      ["Нули знаменателя", "Всегда исключаются"],
      ["Нули числителя", "Включаются при нестрогом неравенстве"],
    ],
  },

  cards: [
    {
      id: "inr-card-1",
      front: "Как перейти от P/Q > 0 к многочленам?",
      back: "P·Q > 0 при Q ≠ 0.",
    },
    {
      id: "inr-card-2",
      front: "Что исключают из ответа в дробном неравенстве?",
      back: "Нули знаменателя.",
    },
    {
      id: "inr-card-3",
      front: "Как решить P/Q ≥ 1?",
      back: "Перенести 1: (P − Q)/Q ≥ 0 при Q ≠ 0.",
    },
  ],

  related: ["math-ineq-intervals", "math-eq-rational", "math-ineq-linear-quad"],
};
