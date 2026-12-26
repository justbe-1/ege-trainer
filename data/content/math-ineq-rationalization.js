/* ============================================================
   Тема «Метод рационализации».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-rationalization",

  theory: [
    { t: "h", text: "Метод рационализации" },
    {
      t: "definition",
      term: "Метод рационализации",
      text: "Приём решения неравенств, при котором разность выражений заменяют на произведение или дробь, имеющие тот же знак на области определения.",
    },
    {
      t: "p",
      text: "Метод особенно удобен для показательных и логарифмических неравенств. Важно: заменяющие выражения должны иметь тот же знак, а не быть равны исходным; ОДЗ при этом сохраняется.",
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(a^u-a^v)=\operatorname{sign}((a-1)(u-v)),\quad a>0,\ a\ne1`,
      caption: "Разность степеней",
      variables: String.raw`\(a>0\), \(a\ne1\), \(u,v\) — выражения.`,
      conditions: "Равенство знаков на всей области определения выражений.",
      example: String.raw`\(2^x-8>0\Leftrightarrow (2-1)(x-3)>0\Leftrightarrow x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(\log_a f-\log_a g)=\operatorname{sign}((a-1)(f-g)),\quad f,g>0`,
      caption: "Разность логарифмов",
      variables: String.raw`\(a>0\), \(a\ne1\), \(f>0\), \(g>0\).`,
      conditions: String.raw`\(f>0\), \(g>0\).`,
      example: String.raw`\(\log_2 x-\log_2 3>0\Leftrightarrow (2-1)(x-3)>0,\ x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(\log_a f-b)=\operatorname{sign}((a-1)(f-a^b)),\quad f>0`,
      caption: "Логарифм и число",
      variables: String.raw`\(a>0\), \(a\ne1\), \(f>0\).`,
      conditions: String.raw`\(f>0\).`,
      example: String.raw`\(\log_2(x-1)>1\Leftrightarrow (2-1)(x-1-2)>0\Rightarrow x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(a^f-b)=\operatorname{sign}((a-1)(f-\log_a b)),\quad b>0`,
      caption: "Степень и число",
      variables: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      conditions: String.raw`Если \(b\le0\), то \(a^f-b>0\) при всех f.`,
      example: String.raw`\(3^{x+1}-27>0\Leftrightarrow (3-1)(x+1-3)>0\Rightarrow x>2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(\log_a f)=\operatorname{sign}((a-1)(f-1)),\quad f>0`,
      caption: "Знак логарифма",
      variables: String.raw`\(a>0\), \(a\ne1\), \(f>0\).`,
      conditions: String.raw`\(f>0\).`,
      example: String.raw`\(\log_{1/2}(x-1)<0\Leftrightarrow (-1/2)(x-2)<0\Rightarrow x>2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(\sqrt f-\sqrt g)=\operatorname{sign}(f-g),\quad f,g\ge0`,
      caption: "Разность квадратных корней",
      variables: String.raw`\(f\ge0\), \(g\ge0\).`,
      conditions: String.raw`\(f\ge0\), \(g\ge0\).`,
      example: String.raw`\(\sqrt{x+1}<\sqrt{5-x}\Leftrightarrow x+1<5-x\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(\sqrt f-g)=\operatorname{sign}(f-g^2),\quad f\ge0,\ g\ge0`,
      caption: "Корень и выражение",
      variables: String.raw`\(f\ge0\), \(g\ge0\).`,
      conditions: String.raw`\(g\ge0\); при \(g<0\) левая часть положительна.`,
      example: String.raw`\(\sqrt{x+1}>2\Leftrightarrow x+1-4>0\Rightarrow x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(f-g)=\operatorname{sign}(f^2-g^2),\quad f,g\ge0`,
      caption: "Замена разности квадратов",
      variables: String.raw`\(f\ge0\), \(g\ge0\).`,
      conditions: String.raw`\(f+g>0\).`,
      example: String.raw`\(\sqrt f-3>0\Leftrightarrow f-9>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(f-g)=\operatorname{sign}(f^3-g^3)`,
      caption: "Замена разности кубов",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: String.raw`\(f^2+fg+g^2>0\) при \(f\ne0\) или \(g\ne0\).`,
      example: String.raw`\(x-2>0\Leftrightarrow x^3-8>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{sign}(a^f-b)=+1,\quad b\le0`,
      caption: "Отрицательная правая часть",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: String.raw`\(b\le0\).`,
      example: String.raw`\(2^x+3>0\) при всех x.`,
    },
    {
      t: "theorem",
      title: "Знак разности степеней",
      statement: String.raw`При \(a>0\), \(a\ne1\) знак \(a^u-a^v\) совпадает со знаком \((a-1)(u-v)\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\).`,
      proof: [
        { t: "p", text: String.raw`При \(a>1\) функция \(a^t\) возрастает, поэтому знак разности равен знаку \(u-v\).` },
        { t: "p", text: String.raw`При \(0<a<1\) функция убывает, знак меняется; это учитывает множитель \(a-1<0\).` },
      ],
    },
    {
      t: "theorem",
      title: "Знак разности логарифмов",
      statement: String.raw`При \(f>0\), \(g>0\), \(a>0\), \(a\ne1\) знак \(\log_a f-\log_a g\) совпадает со знаком \((a-1)(f-g)\).`,
      conditions: String.raw`\(f>0\), \(g>0\).`,
      proof: [
        { t: "p", text: String.raw`\(\log_a f-\log_a g=\log_a(f/g)\).` },
        { t: "p", text: String.raw`Знак \(\log_a t\) при \(t>0\) совпадает со знаком \((a-1)(t-1)\). Положим \(t=f/g\); так как \(g>0\), знак \(t-1\) совпадает со знаком \(f-g\).` },
      ],
    },
    {
      t: "theorem",
      title: "Замена разности на произведение",
      statement: String.raw`Если на области определения \(M(x)>0\), то знак \(f-g\) совпадает со знаком \((f-g)\cdot M(x)\).`,
      conditions: String.raw`\(M(x)>0\).`,
      proof: [
        { t: "p", text: String.raw`Умножение на положительное выражение не меняет знак.` },
      ],
    },
    {
      t: "svg",
      title: "Алгоритм рационализации",
      caption: "Нужно сохранить ОДЗ и заменить разность на знакосовпадающее произведение, после чего применить метод интервалов.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Алгоритм метода рационализации">
  <rect class="flow-box" x="70" y="20" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="78" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="136" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="194" width="420" height="42" rx="12"/>
  <rect class="flow-box flow-box-result" x="70" y="252" width="420" height="42" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="280" y="47">1. Найти ОДЗ</text>
    <text x="280" y="105">2. Перенести всё в одну сторону</text>
    <text x="280" y="163">3. Заменить разность знакосовпадающим выражением</text>
    <text x="280" y="221">4. Применить метод интервалов</text>
    <text x="280" y="279">5. Проверить ОДЗ и записать ответ</text>
  </g>
  <g class="flow-arrow">
    <line x1="280" y1="62" x2="280" y2="72"/>
    <line x1="280" y1="120" x2="280" y2="130"/>
    <line x1="280" y1="178" x2="280" y2="188"/>
    <line x1="280" y1="236" x2="280" y2="246"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="280,76 275,64 285,64"/>
    <polygon points="280,134 275,122 285,122"/>
    <polygon points="280,192 275,180 285,180"/>
    <polygon points="280,250 275,238 285,238"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Метод рационализации не заменяет знание свойств показательной и логарифмической функций, а помогает быстрее перейти к методу интервалов. ОДЗ логарифмов и корней проверяется до и после преобразований.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Рационализация — это замена разности на более удобное выражение с тем же знаком.",
    blocks: [
      {
        t: "p",
        text: "Например, знак 2^x − 8 совпадает со знаком x − 3: основание 2 больше 1, поэтому знак разности степеней определяется разностью показателей.",
      },
      {
        t: "p",
        text: "Для логарифмов появляется дополнительный множитель (a − 1): он отвечает за то, возрастает функция или убывает.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите неравенство \(2^x-8>0\).`,
      steps: [
        {
          text: String.raw`\(8=2^3\); знак разности \(2^x-2^3\) совпадает со знаком \(x-3\).`,
          why: "Основание 2 > 1.",
        },
        {
          text: String.raw`\(x-3>0\Rightarrow x>3\).`,
          why: "Перешли к показательному неравенству.",
        },
      ],
      answer: String.raw`\(x>3\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите неравенство \(\log_{1/2}(x-1)>\log_{1/2}(3-x)\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x>1\) и \(x<3\), то есть \(1<x<3\).`,
          why: "Аргументы логарифмов положительны.",
        },
        {
          text: String.raw`Знак разности логарифмов совпадает со знаком \((a-1)(f-g)\), где \(a=\frac12\).`,
          why: "Рационализация.",
        },
        {
          text: String.raw`\(\left(\frac12-1\right)((x-1)-(3-x))>0\).`,
          why: "Подставили f и g.",
        },
        {
          text: String.raw`\(-\frac12(2x-4)>0\Rightarrow x<2\).`,
          why: "Решили линейное неравенство.",
        },
        {
          text: String.raw`С учётом \(1<x<3\): \(1<x<2\).`,
          why: "Пересечение с ОДЗ.",
        },
      ],
      answer: String.raw`\((1;2)\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите неравенство \(\log_2(x^2-4)<\log_2(3x)\).`,
      steps: [
        {
          text: String.raw`ОДЗ: \(x^2-4>0\) и \(3x>0\). Отсюда \(x>2\).`,
          why: "Аргументы положительны.",
        },
        {
          text: String.raw`Основание 2 > 1, поэтому знак разности логарифмов совпадает со знаком \(x^2-4-3x\).`,
          why: "Рационализация.",
        },
        {
          text: String.raw`\(x^2-3x-4<0\Rightarrow (x-4)(x+1)<0\Rightarrow -1<x<4\).`,
          why: "Решили квадратное неравенство.",
        },
        {
          text: String.raw`Пересекаем с \(x>2\): \(2<x<4\).`,
          why: "Учитываем ОДЗ.",
        },
      ],
      answer: String.raw`\((2;4)\)`,
    },
  ],

  problems: [
    {
      id: "ratz-1",
      statement: String.raw`Решите неравенство \(2^{x^2}>2^{3x}\).`,
      hints: [
        "Основание 2 > 1.",
        String.raw`\(x^2>3x\).`,
      ],
      answer: String.raw`\(x<0\ \vee\ x>3\)`,
      check: ["x<0 or x>3", "x<0 или x>3", "x<0∪x>3"],
      solution: [
        { t: "formula", latex: String.raw`x^2>3x\Rightarrow x(x-3)>0\Rightarrow x<0\ \vee\ x>3.` },
      ],
    },
    {
      id: "ratz-2",
      statement: String.raw`Решите неравенство \(3^x<27\).`,
      hints: [
        String.raw`\(27=3^3\).`,
        "Основание 3 > 1.",
      ],
      answer: String.raw`\(x<3\)`,
      check: ["x<3"],
      solution: [
        { t: "formula", latex: String.raw`3^x<3^3\Rightarrow x<3.` },
      ],
    },
    {
      id: "ratz-3",
      statement: String.raw`Решите неравенство \(\log_2x>\log_2 3\).`,
      hints: [
        "ОДЗ: x > 0.",
        "Основание 2 > 1.",
      ],
      answer: String.raw`\(x>3\)`,
      check: ["x>3"],
      solution: [
        { t: "formula", latex: String.raw`\log_2x>\log_2 3\Rightarrow x>3.` },
      ],
    },
    {
      id: "ratz-4",
      statement: String.raw`Решите неравенство \(\log_{1/2}x<\log_{1/2}4\).`,
      hints: [
        "ОДЗ: x > 0.",
        "Основание 1/2 < 1.",
      ],
      answer: String.raw`\(x>4\)`,
      check: ["x>4"],
      solution: [
        { t: "formula", latex: String.raw`\log_{1/2}x<\log_{1/2}4\Rightarrow x>4.` },
      ],
    },
    {
      id: "ratz-5",
      statement: String.raw`Решите неравенство \(\log_2(x-1)<\log_2 3\).`,
      hints: [
        "ОДЗ: x > 1.",
        "Основание 2 > 1.",
      ],
      answer: String.raw`\(1<x<4\)`,
      check: ["1<x<4", "(1;4)"],
      solution: [
        { t: "formula", latex: String.raw`x-1<3\Rightarrow x<4,\quad x>1.` },
      ],
    },
    {
      id: "ratz-6",
      statement: String.raw`Решите неравенство \(\log_3(x^2-9)>\log_3(2x)\).`,
      hints: [
        "ОДЗ: x² − 9 > 0 и x > 0, откуда x > 3.",
        String.raw`\(x^2-9>2x\).`,
      ],
      answer: String.raw`\(x>1+\sqrt{10}\)`,
      check: ["x>1+sqrt(10)", "x>1+√10", "x>1+sqrt10"],
      solution: [
        { t: "formula", latex: String.raw`x^2-2x-9>0\Rightarrow x<1-\sqrt{10}\ \vee\ x>1+\sqrt{10}.` },
        { t: "p", text: String.raw`С учётом \(x>3\): \(x>1+\sqrt{10}\).` },
      ],
    },
    {
      id: "ratz-7",
      statement: String.raw`Решите неравенство \(\sqrt{x+1}<\sqrt{5-x}\).`,
      hints: [
        "ОДЗ: x + 1 ≥ 0 и 5 − x ≥ 0.",
        "Знак разности корней совпадает со знаком разности подкоренных выражений.",
      ],
      answer: String.raw`\([-1;2)\)`,
      check: ["-1<=x<2", "[-1;2)"],
      solution: [
        { t: "formula", latex: String.raw`x+1<5-x\Rightarrow x<2,\quad -1\le x\le5.` },
        { t: "p", text: String.raw`Пересечение: \([-1;2)\).` },
      ],
    },
    {
      id: "ratz-8",
      statement: String.raw`Решите неравенство \(\log_2(x^2-x-2)>\log_2(x+1)\).`,
      hints: [
        "ОДЗ: x² − x − 2 > 0 и x + 1 > 0.",
        "Основание 2 > 1.",
      ],
      answer: String.raw`\(x>3\)`,
      check: ["x>3"],
      solution: [
        { t: "formula", latex: String.raw`x^2-x-2>x+1\Rightarrow x^2-2x-3>0.` },
        { t: "p", text: String.raw`\((x-3)(x+1)>0\Rightarrow x< -1\ \vee\ x>3\). С учётом ОДЗ \(x>2\): \(x>3\).` },
      ],
    },
  ],

  commonMistakes: [
    "Заменяют разность на произведение как точное равенство, а не как знакосовпадающее выражение.",
    "Забывают ОДЗ логарифмов и корней.",
    "Теряют множитель (a − 1) при основании 0 < a < 1.",
    "Применяют рационализацию вне области определения и получают лишние корни.",
    "Путают знак разности логарифмов со знаком f − g без множителя (a − 1).",
    "Не проверяют знаменатели и условия неотрицательности подкоренных выражений.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Степени", String.raw`\(\operatorname{sign}(a^u-a^v)=\operatorname{sign}((a-1)(u-v))\)`],
      ["Логарифмы", String.raw`\(\operatorname{sign}(\log_a f-\log_a g)=\operatorname{sign}((a-1)(f-g))\)`],
      ["Логарифм и число", String.raw`\(\operatorname{sign}(\log_a f-b)=\operatorname{sign}((a-1)(f-a^b))\)`],
      ["Степень и число", String.raw`\(\operatorname{sign}(a^f-b)=\operatorname{sign}((a-1)(f-\log_a b))\)`],
      ["Корни", String.raw`\(\operatorname{sign}(\sqrt f-\sqrt g)=\operatorname{sign}(f-g)\)`],
      ["Корень и число", String.raw`\(\operatorname{sign}(\sqrt f-g)=\operatorname{sign}(f-g^2)\)`],
      ["ОДЗ", "Аргументы логарифмов > 0, подкоренные ≥ 0"],
      ["Проверка", "Знак замены должен совпадать с исходным"],
    ],
  },

  cards: [
    {
      id: "ratz-card-1",
      front: String.raw`Чему равен знак \(a^u-a^v\)?`,
      back: String.raw`Он совпадает со знаком \((a-1)(u-v)\).`,
    },
    {
      id: "ratz-card-2",
      front: String.raw`Чему равен знак \(\log_a f-\log_a g\)?`,
      back: String.raw`Он совпадает со знаком \((a-1)(f-g)\) при \(f,g>0\).`,
    },
    {
      id: "ratz-card-3",
      front: "Что обязательно проверить при рационализации?",
      back: "ОДЗ исходного неравенства и знак заменяющего выражения.",
    },
  ],

  related: ["math-ineq-logarithmic", "math-ineq-exponential", "math-ineq-intervals"],
};
