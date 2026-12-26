/* ============================================================
   Тема «Замена переменной».
   Раздел: Уравнения (математика).
   ============================================================ */

export default {
  id: "math-eq-substitution",

  theory: [
    { t: "h", text: "Метод замены переменной" },
    {
      t: "definition",
      term: "Замена переменной",
      text: "Приём, при котором повторяющееся выражение с неизвестным обозначают новой буквой, решают уравнение относительно неё, а затем возвращаются к исходной переменной.",
    },
    {
      t: "p",
      text: "Замена помогает свести сложное уравнение к квадратному или другому знакомому виду. Важно учитывать область значений новой переменной и проверять корни после возврата.",
    },
    {
      t: "formula",
      latex: String.raw`t=f(x)`,
      caption: "Обозначение повторяющегося выражения",
      variables: String.raw`\(f(x)\) — выражение, повторяющееся в уравнении.`,
      conditions: "После решения относительно t возвращаются к уравнению f(x) = t.",
      example: String.raw`В уравнении \(x^4-5x^2+4=0\): \(t=x^2\ge0\).`,
    },
    {
      t: "svg",
      title: "Алгоритм замены переменной",
      caption: "Главное — не забыть вернуться к исходной переменной и проверить ограничения новой переменной.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Алгоритм замены переменной">
  <rect class="flow-box" x="70" y="20" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="78" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="136" width="420" height="42" rx="12"/>
  <rect class="flow-box" x="70" y="194" width="420" height="42" rx="12"/>
  <rect class="flow-box flow-box-result" x="70" y="252" width="420" height="42" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="280" y="47">1. Найти повторяющееся выражение</text>
    <text x="280" y="105">2. Обозначить t и найти ограничения</text>
    <text x="280" y="163">3. Решить уравнение относительно t</text>
    <text x="280" y="221">4. Вернуться к x</text>
    <text x="280" y="279">5. Проверить корни</text>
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
    { t: "h", text: "Возвратные уравнения" },
    {
      t: "definition",
      term: "Возвратное уравнение",
      text: "Уравнение, коэффициенты которого симметричны: например, уравнение четвёртой степени вида ax⁴ + bx³ + cx² + bx + a = 0.",
    },
    {
      t: "formula",
      latex: String.raw`ax^4+bx^3+cx^2+bx+a=0\Rightarrow a(t^2-2)+bt+c=0,\quad t=x+\frac1x`,
      caption: "Замена в возвратном уравнении",
      variables: String.raw`\(x\ne0\), \(t=x+\frac1x\).`,
      conditions: "Делим уравнение на x²; проверяем x = 0 отдельно (он не является корнем при a ≠ 0).",
      example: String.raw`\(x^4-5x^3+6x^2-5x+1=0\Rightarrow t^2-5t+4=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2+\frac1{x^2}=t^2-2,\quad t=x+\frac1x`,
      caption: "Связь квадратов",
      variables: String.raw`\(x\ne0\).`,
      conditions: String.raw`\(t=x+\frac1x\); область значений \(|t|\ge2\).`,
      example: String.raw`При \(t=4\): \(x^2+\frac1{x^2}=14\).`,
    },
    {
      t: "formula",
      latex: String.raw`x^2+\frac1{x^2}=t^2+2,\quad t=x-\frac1x`,
      caption: "Связь для разности",
      variables: String.raw`\(x\ne0\).`,
      conditions: String.raw`\(t=x-\frac1x\) может принимать любые действительные значения.`,
      example: String.raw`При \(t=2\): \(x^2+\frac1{x^2}=6\).`,
    },
    {
      t: "theorem",
      title: "Область значений t = x + 1/x",
      statement: String.raw`Для любого действительного \(x\ne0\): \(\left|x+\frac1x\right|\ge2\).`,
      conditions: String.raw`\(x\ne0\).`,
      proof: [
        { t: "formula", latex: String.raw`t^2=\left(x+\frac1x\right)^2=x^2+2+\frac1{x^2}\ge2+2=4,` },
        { t: "p", text: String.raw`поскольку \(x^2+\frac1{x^2}\ge2\). Значит, \(|t|\ge2\).` },
      ],
    },
    {
      t: "theorem",
      title: "Возвратное уравнение",
      statement: String.raw`Уравнение \(ax^4+bx^3+cx^2+bx+a=0\) при \(a\ne0\), \(x\ne0\) после деления на \(x^2\) и замены \(t=x+\frac1x\) сводится к \(a(t^2-2)+bt+c=0\).`,
      conditions: String.raw`\(a\ne0\), \(x\ne0\); \(t=x+\frac1x\), \(|t|\ge2\).`,
      proof: [
        { t: "p", text: String.raw`Разделим уравнение на \(x^2\ne0\): \(a(x^2+\frac1{x^2})+b(x+\frac1x)+c=0\).` },
        { t: "p", text: String.raw`Подставим \(x^2+\frac1{x^2}=t^2-2\): \(a(t^2-2)+bt+c=0\).` },
      ],
    },
    { t: "h", text: "Однородные уравнения" },
    {
      t: "definition",
      term: "Однородное уравнение",
      text: "Уравнение, все члены которого имеют одинаковую суммарную степень относительно переменных.",
    },
    {
      t: "formula",
      latex: String.raw`ax^2+bxy+cy^2=0\Rightarrow a+bt+ct^2=0,\quad t=\frac yx`,
      caption: "Однородное уравнение второй степени",
      variables: String.raw`\(x\ne0\), \(t=\frac yx\).`,
      conditions: "Проверяем x = 0 отдельно: при x = 0 остаётся cy² = 0.",
      example: String.raw`\(x^2-3xy+2y^2=0\Rightarrow 1-3t+2t^2=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\sin^2x+b\sin x\cos x+c\cos^2x=0\Rightarrow a\tan^2x+b\tan x+c=0`,
      caption: "Однородное тригонометрическое уравнение",
      variables: String.raw`\(a,b,c\) — числа.`,
      conditions: String.raw`Делим на \(\cos^2x\ne0\); случай \(\cos x=0\) проверяем отдельно.`,
      example: String.raw`\(\sin^2x-3\sin x\cos x+2\cos^2x=0\Rightarrow \tan^2x-3\tan x+2=0\).`,
    },
    {
      t: "theorem",
      title: "Однородное уравнение",
      statement: String.raw`При \(x\ne0\) уравнение \(ax^2+bxy+cy^2=0\) равносильно \(a+bt+ct^2=0\), где \(t=\frac yx\).`,
      conditions: String.raw`\(x\ne0\); случай \(x=0\) проверяется отдельно.`,
      proof: [
        { t: "p", text: String.raw`Разделим уравнение на \(x^2\ne0\): \(a+b\frac yx+c\left(\frac yx\right)^2=0\).` },
        { t: "p", text: String.raw`Обозначим \(t=\frac yx\), получаем квадратное уравнение относительно t.` },
      ],
    },
    { t: "h", text: "Замены в показательных и логарифмических уравнениях" },
    {
      t: "formula",
      latex: String.raw`t=a^{f(x)}>0`,
      caption: "Замена в показательном уравнении",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "Новая переменная положительна; корни t ≤ 0 отбрасывают.",
      example: String.raw`\(4^x-6\cdot2^x+8=0\): \(t=2^x>0\), \(t^2-6t+8=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`A a^{2f(x)}+B a^{f(x)}+C=0\Rightarrow A t^2+B t+C=0,\quad t=a^{f(x)}`,
      caption: "Квадратное относительно t",
      variables: String.raw`\(A,B,C\) — числа.`,
      conditions: String.raw`\(t>0\).`,
      example: String.raw`\(9^x-4\cdot3^x+3=0\Rightarrow t^2-4t+3=0\), \(t=3^x>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`t=\log_a f(x)`,
      caption: "Замена в логарифмическом уравнении",
      variables: String.raw`\(a>0\), \(a\ne1\), \(f(x)>0\).`,
      conditions: String.raw`\(f(x)>0\).`,
      example: String.raw`\(\log_3^2x-4\log_3x+3=0\): \(t=\log_3x\).`,
    },
    {
      t: "formula",
      latex: String.raw`A\log_a^2 f(x)+B\log_a f(x)+C=0\Rightarrow A t^2+B t+C=0,\quad t=\log_a f(x)`,
      caption: "Квадратное относительно логарифма",
      variables: String.raw`\(A,B,C\) — числа.`,
      conditions: String.raw`\(f(x)>0\).`,
      example: String.raw`\(\log_3^2x-4\log_3x+3=0\Rightarrow t^2-4t+3=0\).`,
    },
    {
      t: "note",
      kind: "warn",
      text: "После замены обязательно учитывают ограничения новой переменной: t ≥ 0 для t = x², t > 0 для t = a^{f(x)}, |t| ≥ 2 для t = x + 1/x. Иначе можно получить посторонние корни.",
    },
    {
      t: "p",
      text: "Замена переменной используется в уравнениях разных типов: биквадратных, возвратных, однородных, показательных и логарифмических. Главное — правильно выбрать повторяющееся выражение и проверить ограничения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Замена переменной — это попытка увидеть знакомое уравнение внутри сложного.",
    blocks: [
      {
        t: "p",
        text: "Если в уравнении несколько раз встречается одно и то же выражение, обозначь его буквой t. Например, в x⁴ − 5x² + 4 = 0 удобно взять t = x².",
      },
      {
        t: "p",
        text: "После решения уравнения относительно t вспоминают, что t связано с x, и находят x. Ограничения t помогают отбросить лишние корни.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите уравнение \(x^4-5x^2+4=0\).`,
      steps: [
        {
          text: String.raw`Замена \(t=x^2\ge0\): \(t^2-5t+4=0\).`,
          why: "Биквадратное уравнение.",
        },
        {
          text: String.raw`\(t=1\) или \(t=4\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`\(x^2=1\Rightarrow x=\pm1\); \(x^2=4\Rightarrow x=\pm2\).`,
          why: "Вернулись к x.",
        },
      ],
      answer: String.raw`\(\pm1;\ \pm2\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \((x^2+3x)^2-2(x^2+3x)-8=0\).`,
      steps: [
        {
          text: String.raw`Замена \(t=x^2+3x\): \(t^2-2t-8=0\).`,
          why: "Повторяется выражение x² + 3x.",
        },
        {
          text: String.raw`\(t=4\) или \(t=-2\).`,
          why: "Решили квадратное уравнение.",
        },
        {
          text: String.raw`\(x^2+3x=4\Rightarrow x=1,\ x=-4\); \(x^2+3x=-2\Rightarrow x=-1,\ x=-2\).`,
          why: "Решили два квадратных уравнения.",
        },
      ],
      answer: String.raw`\(1;\ -1;\ -2;\ -4\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(x^4-5x^3+6x^2-5x+1=0\).`,
      steps: [
        {
          text: "Это возвратное уравнение; x = 0 не является корнем.",
          why: "Свободный член равен 1.",
        },
        {
          text: String.raw`Разделим на \(x^2\): \(x^2+\frac1{x^2}-5(x+\frac1x)+6=0\).`,
          why: "Симметрия коэффициентов.",
        },
        {
          text: String.raw`Замена \(t=x+\frac1x\), \(x^2+\frac1{x^2}=t^2-2\): \(t^2-5t+4=0\).`,
          why: "Свели к квадратному уравнению.",
        },
        {
          text: String.raw`\(t=1\) или \(t=4\). \(t=1\) не подходит, так как \(|t|\ge2\).`,
          why: "Учли область значений.",
        },
        {
          text: String.raw`\(x+\frac1x=4\Rightarrow x^2-4x+1=0\Rightarrow x=2\pm\sqrt3\).`,
          why: "Вернулись к x.",
        },
      ],
      answer: String.raw`\(2\pm\sqrt3\)`,
    },
  ],

  problems: [
    {
      id: "eqsub-1",
      statement: String.raw`Решите уравнение \(x^4-13x^2+36=0\).`,
      hints: [
        "Замена t = x² ≥ 0.",
        String.raw`\(t^2-13t+36=0\).`,
      ],
      answer: String.raw`\(\pm2;\ \pm3\)`,
      check: ["±2, ±3", "-3, -2, 2, 3", "±2 ±3", "2,3,-2,-3"],
      solution: [
        { t: "formula", latex: String.raw`t=x^2\ge0,\quad t^2-13t+36=0\Rightarrow t=4,\ t=9.` },
        { t: "formula", latex: String.raw`x=\pm2,\ x=\pm3.` },
      ],
    },
    {
      id: "eqsub-2",
      statement: String.raw`Решите уравнение \((x^2-2x)^2-3(x^2-2x)-4=0\).`,
      hints: [
        String.raw`Замена \(t=x^2-2x\).`,
        String.raw`\(t^2-3t-4=0\).`,
      ],
      answer: String.raw`\(1;\ 1\pm\sqrt5\)`,
      check: ["1, 1±sqrt(5)", "1; 1±√5", "1 и 1±√5", "1; 1+√5; 1-√5"],
      solution: [
        { t: "formula", latex: String.raw`t=x^2-2x,\quad t^2-3t-4=0\Rightarrow t=4,\ t=-1.` },
        { t: "formula", latex: String.raw`x^2-2x=4\Rightarrow x=1\pm\sqrt5;\quad x^2-2x=-1\Rightarrow x=1.` },
      ],
    },
    {
      id: "eqsub-3",
      statement: String.raw`Решите уравнение \(x^4-4x^3+5x^2-4x+1=0\).`,
      hints: [
        "Возвратное уравнение; разделите на x².",
        String.raw`\(t=x+\frac1x\), \(x^2+\frac1{x^2}=t^2-2\).`,
      ],
      answer: String.raw`\(\frac{3\pm\sqrt5}{2}\)`,
      check: ["(3±sqrt(5))/2", "(3±√5)/2", "(3+√5)/2, (3-√5)/2"],
      solution: [
        { t: "formula", latex: String.raw`x^2+\frac1{x^2}-4(x+\frac1x)+5=0\Rightarrow t^2-4t+3=0\Rightarrow t=1,\ t=3.` },
        { t: "p", text: String.raw`\(t=1\) не подходит (\(|t|\ge2\)); \(t=3\Rightarrow x^2-3x+1=0\Rightarrow x=\frac{3\pm\sqrt5}{2}\).` },
      ],
    },
    {
      id: "eqsub-4",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\sin^2x-3\sin x\cos x+2\cos^2x=0\).`,
      hints: [
        "Разделите на cos²x и введите t = tg x.",
        String.raw`\(\tan^2x-3\tan x+2=0\).`,
      ],
      answer: String.raw`\(\frac\pi4\)`,
      check: ["pi/4", "π/4"],
      solution: [
        { t: "formula", latex: String.raw`\tan^2x-3\tan x+2=0\Rightarrow \tan x=1,\ \tan x=2.` },
        { t: "p", text: String.raw`Наименьший положительный корень: \(\frac\pi4\).` },
      ],
    },
    {
      id: "eqsub-5",
      statement: String.raw`Решите уравнение \(4^x-6\cdot2^x+8=0\).`,
      hints: [
        String.raw`Замена \(t=2^x>0\).`,
        String.raw`\(t^2-6t+8=0\).`,
      ],
      answer: "1; 2",
      check: ["1,2", "1; 2", "1 и 2", "2, 1", "2; 1"],
      solution: [
        { t: "formula", latex: String.raw`t=2^x>0,\quad t^2-6t+8=0\Rightarrow t=2,\ t=4.` },
        { t: "formula", latex: String.raw`2^x=2\Rightarrow x=1;\quad 2^x=4\Rightarrow x=2.` },
      ],
    },
    {
      id: "eqsub-6",
      statement: String.raw`Решите уравнение \(\log_3^2x-4\log_3x+3=0\).`,
      hints: [
        "Замена t = log₃ x.",
        String.raw`\(t^2-4t+3=0\).`,
      ],
      answer: "3; 27",
      check: ["3,27", "3; 27", "3 и 27", "27, 3", "27; 3"],
      solution: [
        { t: "formula", latex: String.raw`t=\log_3x,\quad t^2-4t+3=0\Rightarrow t=1,\ t=3.` },
        { t: "formula", latex: String.raw`x=3,\ x=27.` },
      ],
    },
    {
      id: "eqsub-7",
      statement: String.raw`Решите уравнение \((x^2-1)^2-5(x^2-1)+4=0\).`,
      hints: [
        String.raw`Замена \(t=x^2-1\).`,
        String.raw`\(t^2-5t+4=0\).`,
      ],
      answer: String.raw`\(\pm\sqrt2;\ \pm\sqrt5\)`,
      check: ["±sqrt(2), ±sqrt(5)", "±√2; ±√5", "±√2 ±√5"],
      solution: [
        { t: "formula", latex: String.raw`t=x^2-1,\quad t^2-5t+4=0\Rightarrow t=1,\ t=4.` },
        { t: "formula", latex: String.raw`x^2=2\Rightarrow x=\pm\sqrt2;\quad x^2=5\Rightarrow x=\pm\sqrt5.` },
      ],
    },
    {
      id: "eqsub-8",
      statement: String.raw`Решите уравнение \(2^{2x+1}-5\cdot2^x+2=0\).`,
      hints: [
        String.raw`\(2^{2x+1}=2\cdot(2^x)^2\).`,
        String.raw`Замена \(t=2^x>0\).`,
      ],
      answer: "−1; 1",
      check: ["-1,1", "-1; 1", "1; -1", "1 и -1", "-1 и 1"],
      solution: [
        { t: "formula", latex: String.raw`2t^2-5t+2=0\Rightarrow t=2,\ t=\frac12.` },
        { t: "formula", latex: String.raw`2^x=2\Rightarrow x=1;\quad 2^x=\frac12\Rightarrow x=-1.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Не учитывают ограничения новой переменной: \(t=x^2\ge0\), \(t=a^{f(x)}>0\), \(|t|\ge2\) для \(t=x+\frac1x\).`,
    "Забывают вернуться к исходной переменной x.",
    "В возвратном уравнении не проверяют x = 0 перед делением на x².",
    "В однородном тригонометрическом уравнении делят на cos²x, не проверив случай cos x = 0.",
    "В логарифмическом уравнении забывают про ОДЗ: аргумент логарифма положителен.",
    "Не проверяют найденные корни в исходном уравнении.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Приём", "Запись"],
    rows: [
      ["Общая замена", String.raw`\(t=f(x)\)`],
      ["Возвратное уравнение", String.raw`\(t=x+\frac1x\), \(x^2+\frac1{x^2}=t^2-2\)`],
      ["Область t", String.raw`\(|t|\ge2\) для \(t=x+\frac1x\)`],
      ["Однородное", String.raw`\(t=\frac yx\) или \(t=\tan x\)`],
      ["Показательное", String.raw`\(t=a^{f(x)}>0\)`],
      ["Логарифмическое", String.raw`\(t=\log_a f(x)\)`],
      ["Ограничение", String.raw`Проверять t ≥ 0, t > 0, ОДЗ`],
    ],
  },

  cards: [
    {
      id: "eqsub-card-1",
      front: "Зачем нужна замена переменной?",
      back: "Чтобы свести сложное уравнение к знакомому виду, например квадратному.",
    },
    {
      id: "eqsub-card-2",
      front: "Какое ограничение у t = x + 1/x?",
      back: "|t| ≥ 2.",
    },
    {
      id: "eqsub-card-3",
      front: "Какую замену применяют в возвратном уравнении четвёртой степени?",
      back: "t = x + 1/x после деления на x².",
    },
  ],

  related: ["math-eq-quadratic", "math-eq-exponential", "math-eq-logarithmic"],
};
