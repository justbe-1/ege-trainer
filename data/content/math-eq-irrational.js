/* ============================================================
   Тема «Иррациональные уравнения».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-irrational",

  theory: [
    { t: "h", text: "Иррациональное уравнение" },
    {
      t: "definition",
      term: "Иррациональное уравнение",
      text: "Уравнение, в котором неизвестное находится под знаком корня.",
    },
    {
      t: "p",
      text: "Корень чётной степени определён только при неотрицательном подкоренном выражении. Поэтому ОДЗ и проверка корней — обязательные части решения.",
    },
    { t: "h", text: "Простейшие уравнения с корнем" },
    {
      t: "formula",
      latex: String.raw`\sqrt{f(x)}=g(x)\Leftrightarrow f(x)=g^2(x),\ g(x)\ge0`,
      caption: "Уравнение с квадратным корнем",
      variables: String.raw`\(f,g\) — выражения с переменной.`,
      conditions: String.raw`\(g(x)\ge0\); при этом \(f(x)=g^2(x)\ge0\) автоматически.`,
      example: String.raw`\(\sqrt{x+3}=2\Rightarrow x+3=4\Rightarrow x=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[2k]{f(x)}=g(x)\Leftrightarrow f(x)=g^{2k}(x),\ g(x)\ge0`,
      caption: "Корень чётной степени",
      variables: String.raw`\(k\in\mathbb{N}\).`,
      conditions: String.raw`\(g(x)\ge0\).`,
      example: String.raw`\(\sqrt[4]{x}=2\Rightarrow x=16\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[2k+1]{f(x)}=g(x)\Leftrightarrow f(x)=g^{2k+1}(x)`,
      caption: "Корень нечётной степени",
      variables: String.raw`\(k\in\mathbb{N}\).`,
      conditions: "Для нечётного корня дополнительное условие на знак не нужно.",
      example: String.raw`\(\sqrt[3]{x-1}=2\Rightarrow x-1=8\Rightarrow x=9\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt{f(x)}=\sqrt{g(x)}\Leftrightarrow f(x)=g(x)\ge0`,
      caption: "Равенство двух квадратных корней",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: String.raw`\(f(x)\ge0\), \(g(x)\ge0\).`,
      example: String.raw`\(\sqrt{2x+1}=\sqrt{x+4}\Rightarrow 2x+1=x+4\Rightarrow x=3\).`,
    },
    { t: "h", text: "Свойства корней" },
    {
      t: "formula",
      latex: String.raw`\sqrt{f^2}=|f|`,
      caption: "Квадрат под корнем",
      variables: String.raw`\(f\) — выражение.`,
      conditions: "Модуль обязателен: корень не может быть отрицательным.",
      example: String.raw`\(\sqrt{(-3)^2}=3=|-3|\).`,
    },
    {
      t: "formula",
      latex: String.raw`(\sqrt f)^2=f,\quad f\ge0`,
      caption: "Квадрат корня",
      variables: String.raw`\(f\) — выражение.`,
      conditions: String.raw`\(f\ge0\).`,
      example: String.raw`\((\sqrt5)^2=5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt{f(x)}\quad (f(x)\ge0)`,
      caption: "Область определения корня",
      variables: String.raw`\(f\) — выражение.`,
      conditions: "Подкоренное выражение неотрицательно.",
      example: String.raw`\(\sqrt{x-2}\) определён при \(x\ge2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt{fg}=\sqrt f\cdot\sqrt g,\quad f\ge0,\ g\ge0`,
      caption: "Корень произведения",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: String.raw`\(f\ge0\), \(g\ge0\).`,
      example: String.raw`\(\sqrt{4\cdot9}=2\cdot3=6\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt{\frac fg}=\frac{\sqrt f}{\sqrt g},\quad f\ge0,\ g>0`,
      caption: "Корень частного",
      variables: String.raw`\(f,g\) — выражения.`,
      conditions: String.raw`\(f\ge0\), \(g>0\).`,
      example: String.raw`\(\sqrt{\frac94}=\frac32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[2k]{f^{2k}}=|f|`,
      caption: "Корень чётной степени из степени",
      variables: String.raw`\(f\) — выражение, \(k\in\mathbb{N}\).`,
      conditions: "Результат неотрицателен, поэтому нужен модуль.",
      example: String.raw`\(\sqrt[4]{(-2)^4}=2=|-2|\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[3]{f^3}=f,\qquad (\sqrt[3]{f})^3=f`,
      caption: "Корень нечётной степени",
      variables: String.raw`\(f\) — выражение.`,
      conditions: "Верно для любых f.",
      example: String.raw`\(\sqrt[3]{(-2)^3}=-2\).`,
    },
    {
      t: "theorem",
      title: "Равносильность уравнения sqrt(f) = g",
      statement: String.raw`Уравнение \(\sqrt{f(x)}=g(x)\) равносильно системе \(f(x)=g^2(x)\), \(g(x)\ge0\).`,
      conditions: String.raw`\(f,g\) — выражения с переменной.`,
      proof: [
        { t: "p", text: String.raw`Если x — решение \(\sqrt{f}=g\), то левая часть неотрицательна, значит \(g(x)\ge0\); возведением в квадрат получаем \(f(x)=g^2(x)\).` },
        { t: "p", text: String.raw`Обратно, если \(f=g^2\) и \(g\ge0\), то \(\sqrt{f}=\sqrt{g^2}=|g|=g\).` },
      ],
    },
    {
      t: "theorem",
      title: "Равенство двух корней",
      statement: String.raw`\(\sqrt{f(x)}=\sqrt{g(x)}\Leftrightarrow f(x)=g(x)\ge0\).`,
      conditions: String.raw`\(f,g\ge0\).`,
      proof: [
        { t: "p", text: String.raw`Если корни равны, их квадраты равны: \(f=g\); оба подкоренных выражения неотрицательны.` },
        { t: "p", text: String.raw`Обратно, если \(f=g\ge0\), то равны и корни.` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: "Возведение обеих частей в квадрат не является равносильным преобразованием: могут появиться корни уравнения-следствия. Каждый найденный корень нужно проверить в исходном уравнении или учесть условие g(x) ≥ 0.",
    },
    {
      t: "svg",
      title: "Алгоритм решения иррационального уравнения",
      caption: "После возведения в степень обязательно проверяют корни: часть из них может не подойти.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Алгоритм решения иррационального уравнения">
  <rect class="flow-box" x="70" y="20" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="78" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="136" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="194" width="420" height="42" rx="12"/>
  <rect class="flow-box flow-box-result" x="70" y="252" width="420" height="42" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="280" y="47">1. Уединить корень</text>
    <text x="280" y="105">2. Возвести в степень</text>
    <text x="280" y="163">3. Решить полученное уравнение</text>
    <text x="280" y="221">4. Проверить корни</text>
    <text x="280" y="279">5. Отбросить посторонние</text>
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
      text: "Иррациональные уравнения применяются в задачах на расстояния, скорости и геометрию. Если в уравнении несколько корней, их уединяют по одному и возводят в степень несколько раз, проверяя корни после каждого шага.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Корень убирается возведением в степень, но после этого нужно проверить ответ.",
    blocks: [
      {
        t: "p",
        text: "В уравнении √(x+3) = 2 возводим обе части в квадрат и получаем x+3=4, то есть x=1. Проверка: √4=2 — верно.",
      },
      {
        t: "p",
        text: "Но если правая часть может быть отрицательной, возводить в квадрат безопасно не всегда: часть корней окажется посторонней.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(\sqrt{x+3}=2\).`,
      steps: [
        {
          text: "Правая часть неотрицательна, можно возвести в квадрат.",
          why: "Условие g ≥ 0 выполнено.",
        },
        {
          text: String.raw`\(x+3=4\Rightarrow x=1\).`,
          why: "Возвели в квадрат и решили линейное уравнение.",
        },
        {
          text: String.raw`Проверка: \(\sqrt{1+3}=2\).`,
          why: "Корень подходит.",
        },
      ],
      answer: "1",
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(\sqrt{2x-1}=x-2\).`,
      steps: [
        {
          text: String.raw`Правая часть должна быть неотрицательна: \(x\ge2\).`,
          why: "Корень не может равняться отрицательному числу.",
        },
        {
          text: String.raw`\(2x-1=(x-2)^2=x^2-4x+4\).`,
          why: "Возвели обе части в квадрат.",
        },
        {
          text: String.raw`\(x^2-6x+5=0\Rightarrow x=1\) или \(x=5\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`\(x=1\) не подходит по условию \(x\ge2\), остаётся \(x=5\).`,
          why: "Отбросили посторонний корень.",
        },
      ],
      answer: "5",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(\sqrt{x+1}=x-1\).`,
      steps: [
        {
          text: String.raw`Требуется \(x-1\ge0\), то есть \(x\ge1\).`,
          why: "Правая часть неотрицательна.",
        },
        {
          text: String.raw`\(x+1=(x-1)^2=x^2-2x+1\).`,
          why: "Возвели в квадрат.",
        },
        {
          text: String.raw`\(x^2-3x=0\Rightarrow x=0\) или \(x=3\).`,
          why: "Вынесли x за скобки.",
        },
        {
          text: String.raw`\(x=0\) не подходит, \(x=3\) подходит.`,
          why: "Условие x ≥ 1.",
        },
      ],
      answer: "3",
    },
  ],

  problems: [
    {
      id: "eqi-1",
      statement: String.raw`Решите уравнение \(\sqrt{x}=5\).`,
      hints: [
        "Возведите обе части в квадрат.",
        String.raw`\(x=25\).`,
      ],
      answer: "25",
      check: ["25"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt{x}=5\Rightarrow x=25.` },
      ],
    },
    {
      id: "eqi-2",
      statement: String.raw`Решите уравнение \(\sqrt{x-4}=3\).`,
      hints: [
        "Возведите в квадрат.",
        String.raw`\(x-4=9\).`,
      ],
      answer: "13",
      check: ["13"],
      solution: [
        { t: "formula", latex: String.raw`x-4=9\Rightarrow x=13.` },
      ],
    },
    {
      id: "eqi-3",
      statement: String.raw`Решите уравнение \(\sqrt{2x+1}=3\).`,
      hints: [
        "Возведите в квадрат.",
        String.raw`\(2x+1=9\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`2x+1=9\Rightarrow x=4.` },
      ],
    },
    {
      id: "eqi-4",
      statement: String.raw`Решите уравнение \(\sqrt{3x-2}=x\).`,
      hints: [
        "Возведите в квадрат.",
        String.raw`\(3x-2=x^2\).`,
      ],
      answer: "1; 2",
      check: ["1,2", "1; 2", "1 и 2", "2, 1", "2; 1"],
      solution: [
        { t: "formula", latex: String.raw`3x-2=x^2\Rightarrow x^2-3x+2=0\Rightarrow x=1,\ x=2.` },
      ],
    },
    {
      id: "eqi-5",
      statement: String.raw`Решите уравнение \(\sqrt{x+2}=x\).`,
      hints: [
        "Возведите в квадрат.",
        String.raw`\(x+2=x^2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`x^2-x-2=0\Rightarrow x=2,\ x=-1.` },
        { t: "p", text: "Корень −1 не подходит, так как правая часть x должна быть неотрицательной." },
      ],
    },
    {
      id: "eqi-6",
      statement: String.raw`Решите уравнение \(\sqrt{x+6}=x\).`,
      hints: [
        "Возведите в квадрат.",
        String.raw`\(x+6=x^2\).`,
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "formula", latex: String.raw`x^2-x-6=0\Rightarrow x=3,\ x=-2.` },
        { t: "p", text: "Корень −2 посторонний." },
      ],
    },
    {
      id: "eqi-7",
      statement: String.raw`Решите уравнение \(\sqrt{x+3}=x+1\).`,
      hints: [
        "Нужно x + 1 ≥ 0.",
        String.raw`\(x+3=(x+1)^2\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`x+3=x^2+2x+1\Rightarrow x^2+x-2=0\Rightarrow x=1,\ x=-2.` },
        { t: "p", text: "Корень −2 не подходит: x + 1 = −1 < 0." },
      ],
    },
    {
      id: "eqi-8",
      statement: String.raw`Решите уравнение \(\sqrt{5x-1}=2x-1\).`,
      hints: [
        "Нужно 2x − 1 ≥ 0.",
        String.raw`\(5x-1=(2x-1)^2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`5x-1=4x^2-4x+1\Rightarrow 4x^2-9x+2=0\Rightarrow x=2,\ x=\frac14.` },
        { t: "p", text: String.raw`Корень \(\frac14\) не подходит: \(2\cdot\frac14-1=-\frac12<0\).` },
      ],
    },
  ],

  commonMistakes: [
    "Возводят обе части в квадрат, не проверяя условие g(x) ≥ 0 для уравнения √f = g.",
    "Не проверяют найденные корни подстановкой и оставляют посторонние.",
    "Забывают, что подкоренное выражение должно быть неотрицательным.",
    String.raw`Считают, что \((\sqrt f)^2=f\) при любом f; на самом деле нужно \(f\ge0\).`,
    "При возведении суммы корней в квадрат теряют удвоенное произведение.",
    String.raw`Пишут \(\sqrt{f^2}=f\) вместо \(\sqrt{f^2}=|f|\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Квадратный корень", String.raw`\(\sqrt{f}=g\Leftrightarrow f=g^2,\ g\ge0\)`],
      ["Равенство корней", String.raw`\(\sqrt f=\sqrt g\Leftrightarrow f=g\ge0\)`],
      ["Корень чётной степени", String.raw`\(\sqrt[2k]{f}=g\Leftrightarrow f=g^{2k},\ g\ge0\)`],
      ["Корень нечётной степени", String.raw`\(\sqrt[2k+1]{f}=g\Leftrightarrow f=g^{2k+1}\)`],
      ["Квадрат под корнем", String.raw`\(\sqrt{f^2}=|f|\)`],
      ["Квадрат корня", String.raw`\((\sqrt f)^2=f\), \(f\ge0\)`],
      ["Проверка", "Подставить корень в исходное уравнение"],
    ],
  },

  cards: [
    {
      id: "eqi-card-1",
      front: "Как решить уравнение √f(x) = g(x)?",
      back: "f(x) = g²(x) при условии g(x) ≥ 0.",
    },
    {
      id: "eqi-card-2",
      front: "Почему после возведения в квадрат нужна проверка?",
      back: "Могут появиться посторонние корни.",
    },
    {
      id: "eqi-card-3",
      front: "Чему равен √(f²)?",
      back: "|f|, а не просто f.",
    },
  ],

  related: ["math-pow-roots", "math-pow-transform", "math-eq-quadratic"],
};
