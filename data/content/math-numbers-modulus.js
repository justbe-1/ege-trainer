/* ============================================================
   Тема «Модуль числа».
   Раздел: Числа и вычисления (математика).
   ============================================================ */

export default {
  id: "math-numbers-modulus",

  theory: [
    { t: "h", text: "Определение и геометрический смысл" },
    {
      t: "definition",
      term: "Модуль числа",
      text: String.raw`Модуль числа \(a\) — расстояние от точки \(a\) на координатной прямой до начала координат. Обозначается \(|a|\).`,
    },
    {
      t: "formula",
      latex: String.raw`|a|=\begin{cases}a, & a\ge0,\\-a, & a<0.\end{cases}`,
      caption: "Определение модуля",
      variables: String.raw`\(a\) — действительное число.`,
      conditions: "Модуль неотрицателен; знак числа не влияет на его модуль.",
      example: String.raw`\(|5|=5,\quad |-5|=5,\quad |0|=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`|a|\ge0`,
      caption: "Неотрицательность модуля",
      variables: String.raw`\(a\) — действительное число.`,
      conditions: "Расстояние не может быть отрицательным.",
      example: String.raw`\(|-3|=3\ge0\).`,
    },
    {
      t: "formula",
      latex: String.raw`|a|=0\Leftrightarrow a=0`,
      caption: "Модуль равен нулю",
      variables: String.raw`\(a\) — действительное число.`,
      conditions: "Только нуль находится на расстоянии 0 от начала координат.",
      example: String.raw`\(|0|=0\); для \(a\ne0\) модуль положителен.`,
    },
    {
      t: "formula",
      latex: String.raw`|-a|=|a|`,
      caption: "Модуль противоположного числа",
      variables: String.raw`\(a\) — действительное число.`,
      conditions: "Числа a и −a равноудалены от начала координат.",
      example: String.raw`\(|-7|=|7|=7\).`,
    },
    {
      t: "formula",
      latex: String.raw`\rho(a,b)=|a-b|`,
      caption: "Расстояние между точками",
      variables: String.raw`\(a,b\) — координаты точек на прямой, \(\rho(a,b)\) — расстояние между ними.`,
      conditions: "Расстояние неотрицательно и равно длине отрезка между точками.",
      example: String.raw`Расстояние между точками \(1\) и \(4\): \(|4-1|=3\).`,
    },
    {
      t: "p",
      text: String.raw`Геометрический смысл модуля помогает решать уравнения и неравенства: \(|x|=r\) — это точки, удалённые от \(0\) на расстояние \(r\), а \(|x-c|=r\) — точки, удалённые от \(c\) на расстояние \(r\).`,
    },
    {
      t: "definition",
      term: "Уравнение с модулем",
      text: "Уравнение, в котором переменная находится под знаком модуля.",
    },
    {
      t: "definition",
      term: "Неравенство с модулем",
      text: "Неравенство, в котором переменная находится под знаком модуля.",
    },
    { t: "h", text: "Свойства модуля" },
    {
      t: "formula",
      latex: String.raw`|ab|=|a|\,|b|`,
      caption: "Модуль произведения",
      variables: String.raw`\(a,b\) — действительные числа.`,
      conditions: "Модуль произведения равен произведению модулей.",
      example: String.raw`\(|-3\cdot4|=|-12|=12=|-3|\cdot|4|\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left|\frac ab\right|=\frac{|a|}{|b|}`,
      caption: "Модуль частного",
      variables: String.raw`\(a,b\) — действительные числа.`,
      conditions: String.raw`\(b\ne0\).`,
      example: String.raw`\(\left|\frac{-6}{2}\right|=3=\frac62\).`,
    },
    {
      t: "formula",
      latex: String.raw`|a|^2=a^2`,
      caption: "Квадрат модуля",
      variables: String.raw`\(a\) — действительное число.`,
      conditions: "Квадрат числа равен квадрату его модуля.",
      example: String.raw`\(|-4|^2=4^2=16=(-4)^2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt{a^2}=|a|`,
      caption: "Корень из квадрата",
      variables: String.raw`\(a\) — действительное число.`,
      conditions: String.raw`Арифметический квадратный корень неотрицателен.`,
      example: String.raw`\(\sqrt{(-3)^2}=\sqrt9=3=|-3|\).`,
    },
    {
      t: "formula",
      latex: String.raw`|a+b|\le|a|+|b|`,
      caption: "Неравенство треугольника",
      variables: String.raw`\(a,b\) — действительные числа.`,
      conditions: "Равенство достигается, когда a и b имеют одинаковый знак (или одно из них равно нулю).",
      example: String.raw`\(|3+(-5)|=2\le|3|+|-5|=8\).`,
    },
    {
      t: "theorem",
      title: "Модуль произведения",
      statement: String.raw`Для любых действительных чисел \(a\) и \(b\) выполняется равенство \(|ab|=|a|\,|b|\).`,
      conditions: String.raw`\(a,b\) — действительные числа.`,
      proof: [
        { t: "p", text: String.raw`Обе части равенства неотрицательны. Возведём их в квадрат:` },
        { t: "formula", latex: String.raw`|ab|^2=(ab)^2=a^2b^2=|a|^2|b|^2=(|a|\,|b|)^2.` },
        { t: "p", text: String.raw`Из равенства квадратов неотрицательных чисел следует равенство самих чисел: \(|ab|=|a|\,|b|\).` },
      ],
    },
    {
      t: "theorem",
      title: "Неравенство треугольника",
      statement: String.raw`Для любых действительных чисел \(a\) и \(b\) выполняется \(|a+b|\le|a|+|b|\).`,
      conditions: String.raw`\(a,b\) — действительные числа.`,
      proof: [
        { t: "p", text: String.raw`Оценим квадрат модуля суммы:` },
        { t: "formula", latex: String.raw`|a+b|^2=(a+b)^2=a^2+2ab+b^2\le a^2+2|ab|+b^2=|a|^2+2|a||b|+|b|^2=(|a|+|b|)^2.` },
        { t: "p", text: String.raw`Обе части неотрицательны, поэтому из неравенства квадратов следует \(|a+b|\le|a|+|b|\).` },
      ],
    },
    { t: "h", text: "Уравнения с модулем" },
    {
      t: "formula",
      latex: String.raw`|x|=c\Leftrightarrow x=\pm c,\qquad c>0`,
      caption: "Уравнение |x| = c",
      variables: String.raw`\(x\) — переменная, \(c\) — положительное число.`,
      conditions: "При c < 0 решений нет; при c = 0 решение одно: x = 0.",
      example: String.raw`\(|x|=6\Leftrightarrow x=6\) или \(x=-6\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|=|a|\Leftrightarrow x=\pm a`,
      caption: "Равенство модулей",
      variables: String.raw`\(x,a\) — числа.`,
      conditions: "Точки, равноудалённые от начала координат, имеют противоположные координаты.",
      example: String.raw`\(|x|=|4|\Leftrightarrow x=4\) или \(x=-4\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x-c|=r\Leftrightarrow x=c\pm r,\qquad r\ge0`,
      caption: "Уравнение |x − c| = r",
      variables: String.raw`\(x\) — переменная, \(c\) — центр, \(r\) — расстояние.`,
      conditions: "При r < 0 решений нет; при r = 0 одно решение x = c.",
      example: String.raw`\(|x-3|=5\Leftrightarrow x=8\) или \(x=-2\).`,
    },
    {
      t: "theorem",
      title: "Решение уравнения |x| = c",
      statement: String.raw`Уравнение \(|x|=c\): при \(c<0\) не имеет решений; при \(c=0\) имеет единственное решение \(x=0\); при \(c>0\) имеет два решения \(x=\pm c\).`,
      conditions: String.raw`\(c\) — действительное число.`,
      proof: [
        { t: "p", text: String.raw`Модуль неотрицателен, поэтому при \(c<0\) равенство \(|x|=c\) невозможно.` },
        { t: "p", text: String.raw`Если \(c=0\), то \(|x|=0\) только при \(x=0\).` },
        { t: "p", text: String.raw`Если \(c>0\), то по определению модуля \(|x|=c\) означает \(x=c\) при \(x\ge0\) или \(-x=c\) при \(x<0\). Отсюда \(x=c\) или \(x=-c\).` },
      ],
    },
    { t: "h", text: "Простейшие неравенства с модулем" },
    {
      t: "formula",
      latex: String.raw`|x|\le c\Leftrightarrow -c\le x\le c,\qquad c\ge0`,
      caption: "Неравенство |x| ≤ c",
      variables: String.raw`\(x\) — переменная, \(c\) — неотрицательное число.`,
      conditions: "Точки, расстояние которых до нуля не превосходит c.",
      example: String.raw`\(|x|\le3\Leftrightarrow -3\le x\le3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x|\ge c\Leftrightarrow x\le -c\ \lor\ x\ge c,\qquad c>0`,
      caption: "Неравенство |x| ≥ c",
      variables: String.raw`\(x\) — переменная, \(c\) — положительное число.`,
      conditions: "Точки, расстояние которых до нуля не меньше c.",
      example: String.raw`\(|x|\ge3\Leftrightarrow x\le-3\) или \(x\ge3\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x-c|\le r\Leftrightarrow c-r\le x\le c+r,\qquad r\ge0`,
      caption: "Неравенство |x − c| ≤ r",
      variables: String.raw`\(x\) — переменная, \(c\) — центр, \(r\) — расстояние.`,
      conditions: "Точки, расстояние от которых до c не превосходит r.",
      example: String.raw`\(|x-1|\le3\Leftrightarrow -2\le x\le4\).`,
    },
    {
      t: "formula",
      latex: String.raw`|x-c|\ge r\Leftrightarrow x\le c-r\ \lor\ x\ge c+r,\qquad r>0`,
      caption: "Неравенство |x − c| ≥ r",
      variables: String.raw`\(x\) — переменная, \(c\) — центр, \(r\) — расстояние.`,
      conditions: "Точки, расстояние от которых до c не меньше r.",
      example: String.raw`\(|x-1|\ge3\Leftrightarrow x\le-2\) или \(x\ge4\).`,
    },
    {
      t: "theorem",
      title: "Неравенства с модулем",
      statement: String.raw`При \(c\ge0\): \(|x|\le c\Leftrightarrow -c\le x\le c\). При \(c>0\): \(|x|\ge c\Leftrightarrow x\le -c\) или \(x\ge c\).`,
      conditions: String.raw`\(x\) — переменная, \(c\) — число.`,
      proof: [
        { t: "p", text: String.raw`Рассмотрим \(c\ge0\). Если \(x\ge0\), то \(|x|=x\), и неравенство \(|x|\le c\) равносильно \(x\le c\); также \(-c\le0\le x\). Если \(x<0\), то \(|x|=-x\), и \(|x|\le c\Leftrightarrow -x\le c\Leftrightarrow x\ge-c\); при этом \(x<0\le c\). В обоих случаях получаем \(-c\le x\le c\).` },
        { t: "p", text: String.raw`Неравенство \(|x|\ge c\) при \(c>0\) равносильно отрицанию \(|x|<c\). А \(|x|<c\Leftrightarrow -c<x<c\). Значит, дополнение — это \(x\le-c\) или \(x\ge c\).` },
      ],
    },
    {
      t: "svg",
      title: "Модуль как расстояние",
      caption: String.raw`Расстояние от точки \(4\) до начала координат равно \(4\); расстояние между точками \(1\) и \(4\) равно \(|4-1|=3\).`,
      svg: String.raw`<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Числовая прямая и расстояния">
  <line x1="40" y1="120" x2="560" y2="120" stroke="currentColor" stroke-width="2"/>
  <polygon points="560,120 546,113 546,127" fill="currentColor"/>
  <g stroke="currentColor" stroke-width="2">
    <line x1="60" y1="110" x2="60" y2="130"/>
    <line x1="155" y1="110" x2="155" y2="130"/>
    <line x1="250" y1="110" x2="250" y2="130"/>
    <line x1="345" y1="110" x2="345" y2="130"/>
    <line x1="440" y1="110" x2="440" y2="130"/>
    <line x1="535" y1="110" x2="535" y2="130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="60" y="150">0</text>
    <text x="155" y="150">1</text>
    <text x="250" y="150">2</text>
    <text x="345" y="150">3</text>
    <text x="440" y="150">4</text>
    <text x="535" y="150">5</text>
  </g>
  <g class="numeric-point">
    <circle cx="60" cy="120" r="5"/>
    <circle cx="155" cy="120" r="5"/>
    <circle cx="440" cy="120" r="5"/>
  </g>
  <g class="dim-line">
    <line x1="60" y1="80" x2="440" y2="80"/>
    <line x1="60" y1="74" x2="60" y2="86"/>
    <line x1="440" y1="74" x2="440" y2="86"/>
    <line x1="155" y1="42" x2="440" y2="42"/>
    <line x1="155" y1="36" x2="155" y2="48"/>
    <line x1="440" y1="36" x2="440" y2="48"/>
  </g>
  <g class="dim-label" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="250" y="68">|4| = 4</text>
    <text x="297" y="30">|4 − 1| = 3</text>
  </g>
</svg>`,
    },
    {
      t: "graph",
      title: String.raw`График \(y=|x|\)`,
      options: {
        data: [{ fn: "abs(x)" }],
        xDomain: [-5, 5],
        yDomain: [-1, 6],
      },
    },
    {
      t: "p",
      text: "Модуль числа связан с координатной прямой и квадратными корнями. При решении уравнений и неравенств с модулем полезно переходить к геометрической интерпретации расстояния.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Модуль — это расстояние от точки до начала координат. Расстояние не бывает отрицательным.",
    blocks: [
      {
        t: "p",
        text: "Числа 5 и −5 находятся на одинаковом расстоянии 5 от нуля, поэтому |5| = |−5| = 5.",
      },
      {
        t: "p",
        text: "Выражение |x − 3| — расстояние от точки x до точки 3. Поэтому уравнение |x − 3| = 2 означает: найти точки, удалённые от 3 на 2.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(|-7|+|3|\).`,
      steps: [
        {
          text: String.raw`\(|-7|=7\), потому что модуль отрицательного числа равен противоположному числу.`,
          why: String.raw`По определению \(|a|=-a\) при \(a<0\).`,
        },
        {
          text: "|3| = 3.",
          why: "Модуль положительного числа равен самому числу.",
        },
        {
          text: "7 + 3 = 10.",
          why: "Сложили полученные значения.",
        },
      ],
      answer: "10",
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите уравнение \(|2x-3|=5\).`,
      steps: [
        {
          text: String.raw`Уравнение разбивается на два случая: \(2x-3=5\) или \(2x-3=-5\).`,
          why: "Модуль равен 5, значит выражение под модулем равно 5 или −5.",
        },
        {
          text: String.raw`В первом случае \(2x=8\), откуда \(x=4\).`,
          why: "Перенесли −3 вправо и разделили на 2.",
        },
        {
          text: String.raw`Во втором случае \(2x=-2\), откуда \(x=-1\).`,
          why: "Решили второе линейное уравнение.",
        },
        {
          text: String.raw`Проверка: \(|2\cdot4-3|=5\), \(|2\cdot(-1)-3|=|-5|=5\).`,
          why: "Оба найденных значения удовлетворяют уравнению.",
        },
      ],
      answer: "−1; 4",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(|x-1|+|x+2|=5\).`,
      steps: [
        {
          text: "Выражения |x − 1| и |x + 2| — расстояния от x до точек 1 и −2. Расстояние между точками 1 и −2 равно 3.",
          why: "Геометрический смысл модуля: |a − b| — расстояние между точками.",
        },
        {
          text: "Сумма расстояний до двух точек равна 5. Если x находится между −2 и 1, сумма равна 3, а не 5.",
          why: "Для точек внутри отрезка сумма расстояний до концов равна длине отрезка.",
        },
        {
          text: "Значит, x лежит вне отрезка. При x > 1: (x − 1) + (x + 2) = 5, откуда 2x + 1 = 5 и x = 2.",
          why: "На промежутке x > 1 модули раскрываются с плюсом.",
        },
        {
          text: "При x < −2: (1 − x) + (−2 − x) = 5, откуда −1 − 2x = 5 и x = −3.",
          why: "На промежутке x < −2 оба выражения под модулем отрицательны.",
        },
        {
          text: "Ответ: x = −3 или x = 2. Проверка: |-3-1|+|-3+2|=4+1=5; |2-1|+|2+2|=1+4=5.",
          why: "Оба значения удовлетворяют исходному уравнению.",
        },
      ],
      answer: "−3; 2",
    },
  ],

  problems: [
    {
      id: "mod-1",
      statement: String.raw`Вычислите \(|-7|+|3|\).`,
      hints: [
        "Модуль отрицательного числа равен противоположному числу.",
        String.raw`\(|-7|=7\), \(|3|=3\).`,
      ],
      answer: "10",
      check: ["10"],
      solution: [
        { t: "formula", latex: String.raw`|-7|+|3|=7+3=10.` },
      ],
    },
    {
      id: "mod-2",
      statement: String.raw`Решите уравнение \(|x|=6\).`,
      hints: [
        "Модуль равен 6, значит расстояние от x до нуля равно 6.",
        "Таких точек две: x = 6 и x = −6.",
      ],
      answer: "±6",
      check: ["±6", "-6;6", "-6,6", "6;-6", "6,-6"],
      solution: [
        { t: "formula", latex: String.raw`|x|=6\Leftrightarrow x=6\ \lor\ x=-6.` },
      ],
    },
    {
      id: "mod-3",
      statement: String.raw`Решите уравнение \(|x-3|=5\).`,
      hints: [
        "Раскройте модуль двумя случаями.",
        String.raw`\(x-3=5\) или \(x-3=-5\).`,
      ],
      answer: "−2; 8",
      check: ["-2;8", "-2,8", "8;-2", "8,-2"],
      solution: [
        { t: "formula", latex: String.raw`x-3=5\Rightarrow x=8,\qquad x-3=-5\Rightarrow x=-2.` },
      ],
    },
    {
      id: "mod-4",
      statement: String.raw`Сколько целых чисел удовлетворяют неравенству \(|x|<4\)?`,
      hints: [
        String.raw`Неравенство равносильно \(-4<x<4\).`,
        "Целые значения: −3, −2, −1, 0, 1, 2, 3.",
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "p", text: "Неравенство равносильно −4 < x < 4. Целые решения: −3, −2, −1, 0, 1, 2, 3 — всего 7 чисел." },
      ],
    },
    {
      id: "mod-5",
      statement: String.raw`Найдите наименьшее натуральное число, являющееся решением неравенства \(|x|\ge3\).`,
      hints: [
        String.raw`\(|x|\ge3\Leftrightarrow x\le-3\) или \(x\ge3\).`,
        "Натуральные числа начинаются с 1.",
      ],
      answer: "3",
      check: ["3"],
      solution: [
        { t: "p", text: "Натуральные решения неравенства: x ≥ 3. Наименьшее из них — 3." },
      ],
    },
    {
      id: "mod-6",
      statement: String.raw`Решите уравнение \(|2x-1|=7\).`,
      hints: [
        "Рассмотрите два случая: 2x − 1 = 7 и 2x − 1 = −7.",
        "Получите x = 4 и x = −3.",
      ],
      answer: "−3; 4",
      check: ["-3;4", "-3,4", "4;-3", "4,-3"],
      solution: [
        { t: "formula", latex: String.raw`2x-1=7\Rightarrow x=4,\qquad 2x-1=-7\Rightarrow x=-3.` },
      ],
    },
    {
      id: "mod-7",
      statement: String.raw`Решите уравнение \(|x-1|=|x+3|\).`,
      hints: [
        "Модули равны, значит выражения под ними равны или противоположны: x − 1 = x + 3 или x − 1 = −(x + 3).",
        "Первое уравнение решений не имеет; решите второе.",
      ],
      answer: "−1",
      check: ["-1"],
      solution: [
        { t: "p", text: "Равенство модулей означает равенство или противоположность выражений: x − 1 = x + 3 или x − 1 = −x − 3." },
        { t: "p", text: "Первое уравнение не имеет решений. Из второго 2x = −2, x = −1." },
        { t: "p", text: "Проверка: |-1-1| = |-2| = 2; |-1+3| = |2| = 2." },
      ],
    },
    {
      id: "mod-8",
      statement: String.raw`Решите уравнение \(|x|+|x-2|=4\).`,
      hints: [
        "Рассмотрите промежутки: x < 0, 0 ≤ x ≤ 2, x > 2.",
        "Вне отрезка [0; 2] сумма расстояний больше 2; ищите решения там.",
      ],
      answer: "−1; 3",
      check: ["-1;3", "-1,3", "3;-1", "3,-1"],
      solution: [
        { t: "p", text: "При 0 ≤ x ≤ 2 сумма равна x + (2 − x) = 2, это не 4; решений на отрезке нет." },
        { t: "p", text: "При x < 0: −x + (2 − x) = 4, откуда 2 − 2x = 4 и x = −1." },
        { t: "p", text: "При x > 2: x + (x − 2) = 4, откуда 2x = 6 и x = 3." },
        { t: "p", text: "Проверка: x = −1: 1 + 3 = 4; x = 3: 3 + 1 = 4." },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что модуль числа равен самому числу всегда. Для отрицательного числа модуль равен противоположному положительному числу.",
    String.raw`Пишут \(|a+b|=|a|+|b|\). На самом деле верно неравенство \(|a+b|\le|a|+|b|\); равенство — только при одинаковых знаках.`,
    String.raw`Считают, что \(|-a|=-|a|\). Неверно: \(|-a|=|a|\).`,
    String.raw`При решении уравнения \(|x|=c\) забывают, что при \(c<0\) решений нет, а при \(c>0\) решений два.`,
    String.raw`В неравенстве \(|x|<a\) пишут \(x<a\) вместо \(-a<x<a\).`,
    String.raw`Считают, что \(\sqrt{a^2}=a\). Верно \(\sqrt{a^2}=|a|\): например, \(\sqrt{(-3)^2}=3\), а не \(-3\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Понятие или правило", "Запись"],
    rows: [
      ["Определение модуля", String.raw`\(|a|=a\) при \(a\ge0\); \(|a|=-a\) при \(a<0\)`],
      ["Геометрический смысл", String.raw`\(|a-b|\) — расстояние между точками \(a\) и \(b\)`],
      ["Модуль произведения", String.raw`\(|ab|=|a|\,|b|\)`],
      ["Модуль частного", String.raw`\(\left|\frac ab\right|=\frac{|a|}{|b|}\), \(b\ne0\)`],
      ["Корень из квадрата", String.raw`\(\sqrt{a^2}=|a|\)`],
      ["Неравенство треугольника", String.raw`\(|a+b|\le|a|+|b|\)`],
      ["Уравнение |x| = c", String.raw`\(c>0\): \(x=\pm c\); \(c=0\): \(x=0\); \(c<0\): нет решений`],
      ["Неравенство |x| ≤ c", String.raw`\(-c\le x\le c\) при \(c\ge0\)`],
      ["Неравенство |x| ≥ c", String.raw`\(x\le-c\) или \(x\ge c\) при \(c>0\)`],
    ],
  },

  cards: [
    {
      id: "mod-card-1",
      front: "Что такое модуль числа?",
      back: "Это расстояние от точки на координатной прямой до начала координат; модуль неотрицателен.",
    },
    {
      id: "mod-card-2",
      front: "Чему равно |a − b| геометрически?",
      back: "Расстоянию между точками с координатами a и b.",
    },
    {
      id: "mod-card-3",
      front: "Как решить неравенство |x| < c?",
      back: "При c > 0 оно равносильно −c < x < c.",
    },
  ],

  related: ["math-numbers-types", "math-ineq-linear-quad", "math-ineq-modulus"],
};
