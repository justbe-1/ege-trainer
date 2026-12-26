/* ============================================================
   Тема «Делимость, НОД и НОК».
   Раздел: Числа и вычисления (математика).
   ============================================================ */

export default {
  id: "math-num-divisibility",

  theory: [
    { t: "h", text: "Делимость и кратные" },
    {
      t: "definition",
      term: "Делимость",
      text: String.raw`Говорят, что целое число \(a\) делится на целое число \(b\ne0\), если существует целое \(q\), для которого \(a=bq\). Запись: \(b\mid a\).`,
    },
    {
      t: "formula",
      latex: String.raw`b\mid a \Leftrightarrow \exists q\in\mathbb{Z}: a=bq`,
      caption: "Определение делимости",
      variables: String.raw`\(a,b\) — целые числа, \(b\ne0\); \(q\) — целое число.`,
      conditions: String.raw`Делитель \(b\) не равен нулю.`,
      example: String.raw`\(3\mid12\), \(5\nmid12\).`,
    },
    {
      t: "definition",
      term: "Кратное",
      text: String.raw`Число \(m\) называют кратным числа \(a\), если \(m=ak\) для некоторого целого \(k\).`,
    },
    { t: "h", text: "Деление с остатком" },
    {
      t: "formula",
      latex: String.raw`a=bq+r,\qquad 0\le r<b`,
      caption: "Деление с остатком",
      variables: String.raw`\(a\) — целое число, \(b\in\mathbb{N}\), \(q\) — неполное частное, \(r\) — остаток.`,
      conditions: String.raw`\(b>0\), \(0\le r<b\).`,
      example: String.raw`\(47=5\cdot9+2\).`,
    },
    {
      t: "theorem",
      title: "Теорема о делении с остатком",
      statement: String.raw`Для любых целых \(a\) и натурального \(b\) существуют единственные целые \(q\) и \(r\) такие, что \(a=bq+r\) и \(0\le r<b\).`,
      conditions: String.raw`\(a\in\mathbb{Z}\), \(b\in\mathbb{N}\).`,
      proof: [
        { t: "p", text: String.raw`Существование. Среди чисел вида \(bq\) возьмём наибольшее, не превосходящее \(a\). Обозначим его через \(bq\); тогда \(bq\le a<b(q+1)\).` },
        { t: "p", text: String.raw`Положим \(r=a-bq\). Из неравенства следует \(0\le r<b\), а равенство \(a=bq+r\) выполнено по определению.` },
        { t: "p", text: String.raw`Единственность. Пусть \(a=bq_1+r_1=bq_2+r_2\), где \(0\le r_1,r_2<b\). Тогда` },
        { t: "formula", latex: String.raw`b(q_1-q_2)=r_2-r_1.` },
        { t: "p", text: String.raw`Правая часть по модулю меньше \(b\), а левая кратна \(b\). Значит, обе части равны нулю: \(q_1=q_2\) и \(r_1=r_2\).` },
      ],
    },
    {
      t: "note",
      kind: "info",
      text: String.raw`Остаток всегда выбирают неотрицательным. Например, \(-7=3\cdot(-3)+2\), а запись \(-7=3\cdot(-2)-1\) не удовлетворяет условию \(0\le r<3\).`,
    },
    { t: "h", text: "НОД и НОК" },
    {
      t: "definition",
      term: "Наибольший общий делитель",
      text: String.raw`Наибольший общий делитель чисел \(a\) и \(b\) — наибольшее натуральное число, на которое делятся и \(a\), и \(b\). Обозначается \(\gcd(a,b)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\gcd(a,b)=\max\{d\in\mathbb{N}: d\mid a,\ d\mid b\}`,
      caption: "Определение НОД",
      variables: String.raw`\(a,b\) — целые числа, не равные нулю одновременно.`,
      conditions: "НОД берётся положительным.",
      example: String.raw`\(\gcd(12,18)=6\).`,
    },
    {
      t: "definition",
      term: "Наименьшее общее кратное",
      text: String.raw`Наименьшее натуральное число, которое делится и на \(a\), и на \(b\), называют наименьшим общим кратным и обозначают \(\operatorname{lcm}(a,b)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{lcm}(a,b)=\min\{m\in\mathbb{N}: a\mid m,\ b\mid m\}`,
      caption: "Определение НОК",
      variables: String.raw`\(a,b\) — ненулевые целые числа.`,
      conditions: "НОК берётся положительным.",
      example: String.raw`\(\operatorname{lcm}(12,18)=36\).`,
    },
    {
      t: "definition",
      term: "Взаимно простые числа",
      text: String.raw`Целые числа, НОД которых равен \(1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\gcd(a,b)=\gcd(b,a)=\gcd(|a|,|b|)`,
      caption: "Свойства НОД",
      variables: String.raw`\(a,b\) — целые числа.`,
      conditions: "НОД не зависит от порядка аргументов и от их знаков.",
      example: String.raw`\(\gcd(-12,18)=\gcd(12,18)=6\).`,
    },
    { t: "h", text: "Свойства делимости" },
    {
      t: "formula",
      latex: String.raw`a\mid b,\ b\mid c \Rightarrow a\mid c`,
      caption: "Транзитивность делимости",
      variables: String.raw`\(a,b,c\) — целые числа, \(a\ne0\), \(b\ne0\).`,
      conditions: String.raw`Оба отношения делимости должны иметь ненулевые делители.`,
      example: String.raw`\(4\mid12\) и \(12\mid36\), значит \(4\mid36\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\mid b,\ a\mid c \Rightarrow a\mid(b\pm c)`,
      caption: "Делимость суммы и разности",
      variables: String.raw`\(a,b,c\) — целые числа, \(a\ne0\).`,
      conditions: String.raw`Если \(a\) делит каждое слагаемое, то делит и их сумму или разность.`,
      example: String.raw`\(6\mid12\) и \(6\mid18\), значит \(6\mid30\) и \(6\mid(-6)\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\mid b \Rightarrow a\mid bc`,
      caption: "Умножение на целое число",
      variables: String.raw`\(a,b,c\) — целые числа, \(a\ne0\).`,
      conditions: String.raw`\(c\) — любое целое число.`,
      example: String.raw`\(7\mid14\), значит \(7\mid(14\cdot3)\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\mid b,\ a\mid c \Rightarrow a\mid(bx+cy)`,
      caption: "Линейная комбинация",
      variables: String.raw`\(a,b,c,x,y\) — целые числа, \(a\ne0\).`,
      conditions: "Верно для любых целых x и y.",
      example: String.raw`\(4\mid8\), \(4\mid12\), значит \(4\mid(8\cdot2+12\cdot3)=52\).`,
    },
    {
      t: "theorem",
      title: "Свойства делимости",
      statement: String.raw`Пусть \(a\ne0\), \(a\mid b\) и \(a\mid c\). Тогда \(a\mid(b+c)\), \(a\mid(b-c)\) и \(a\mid(bx+cy)\) для любых целых \(x,y\). Если дополнительно \(b\ne0\) и \(b\mid c\), то \(a\mid c\). Если \(a\mid b\), то \(a\mid bc\) для любого целого \(c\).`,
      conditions: String.raw`\(a\ne0\); в утверждении о транзитивности также \(b\ne0\).`,
      proof: [
        { t: "p", text: String.raw`По определению \(a\mid b\) означает, что \(b=ak\) для некоторого целого \(k\).` },
        { t: "p", text: String.raw`Пусть \(b=ak\), \(c=am\). Тогда` },
        { t: "formula", latex: String.raw`b+c=a(k+m),\qquad b-c=a(k-m),\qquad bx+cy=a(kx+my).` },
        { t: "p", text: String.raw`Во всех случаях получаем целое кратное числа \(a\), значит делимость доказана.` },
        { t: "p", text: String.raw`Если \(b=ak\) и \(c=bm\), то \(c=a(km)\), поэтому \(a\mid c\).` },
        { t: "p", text: String.raw`Если \(b=ak\), то \(bc=a(kc)\), значит \(a\mid bc\).` },
      ],
    },
    { t: "h", text: "Алгоритм Евклида" },
    {
      t: "formula",
      latex: String.raw`\gcd(a,b)=\gcd(b,r),\qquad a=bq+r,\ 0\le r<b`,
      caption: "Шаг алгоритма Евклида",
      variables: String.raw`\(a,b\) — положительные целые числа, \(r\) — остаток.`,
      conditions: String.raw`\(b>0\), \(0\le r<b\).`,
      example: String.raw`\(\gcd(48,18)=\gcd(18,12)=6\).`,
    },
    {
      t: "theorem",
      title: "Алгоритм Евклида",
      statement: String.raw`Пусть \(a,b\) — положительные целые числа. Если \(a=bq+r\) и \(0\le r<b\), то \(\gcd(a,b)=\gcd(b,r)\). Повторяя замену \((a,b)\mapsto(b,r)\), процесс завершается и даёт НОД исходных чисел.`,
      conditions: String.raw`\(a,b\) — положительные целые числа.`,
      proof: [
        { t: "p", text: String.raw`Пусть \(d\) — общий делитель \(a\) и \(b\). Тогда \(a=dx\), \(b=dy\), и` },
        { t: "formula", latex: String.raw`r=a-bq=d(x-yq).` },
        { t: "p", text: String.raw`Значит, \(d\) делит и \(r\). Обратно, если \(d\) — общий делитель \(b\) и \(r\), то из \(a=bq+r\) следует, что \(d\mid a\).` },
        { t: "p", text: String.raw`Поэтому множества общих делителей пар \((a,b)\) и \((b,r)\) совпадают, а значит, совпадают их наибольшие элементы: \(\gcd(a,b)=\gcd(b,r)\).` },
        { t: "p", text: String.raw`На каждом шаге новый остаток меньше предыдущего делителя, поэтому рано или поздно остаток станет равным нулю. Если \(r=0\), то \(\gcd(b,0)=b\).` },
      ],
    },
    {
      t: "svg",
      title: "Алгоритм Евклида для чисел 48 и 18",
      caption: "На каждом шаге большее число заменяется остатком от деления на меньшее; последний ненулевой остаток равен НОД.",
      svg: String.raw`<svg viewBox="0 0 460 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Пример алгоритма Евклида">
  <rect class="flow-box" x="50" y="20" width="360" height="54" rx="14"/>
  <rect class="flow-box" x="50" y="100" width="360" height="54" rx="14"/>
  <rect class="flow-box" x="50" y="180" width="360" height="54" rx="14"/>
  <rect class="flow-box flow-box-result" x="50" y="260" width="360" height="54" rx="14"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="18" text-anchor="middle">
    <text x="230" y="54">48 = 18 · 2 + 12</text>
    <text x="230" y="134">18 = 12 · 1 + 6</text>
    <text x="230" y="214">12 = 6 · 2 + 0</text>
    <text x="230" y="294">НОД(48, 18) = 6</text>
  </g>
  <g class="flow-arrow">
    <line x1="230" y1="76" x2="230" y2="86"/>
    <line x1="230" y1="156" x2="230" y2="166"/>
    <line x1="230" y1="236" x2="230" y2="246"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="230,98 225,86 235,86"/>
    <polygon points="230,178 225,166 235,166"/>
    <polygon points="230,258 225,246 235,246"/>
  </g>
</svg>`,
    },
    { t: "h", text: "Связь НОД и НОК" },
    {
      t: "formula",
      latex: String.raw`\gcd(a,b)\cdot\operatorname{lcm}(a,b)=|ab|`,
      caption: "Связь НОД и НОК",
      variables: String.raw`\(a,b\) — ненулевые целые числа.`,
      conditions: "НОД и НОК берутся положительными.",
      example: String.raw`\(12\cdot18=216=6\cdot36\).`,
    },
    {
      t: "theorem",
      title: "Произведение НОД и НОК",
      statement: String.raw`Для любых ненулевых целых чисел \(a\) и \(b\) произведение их НОД и НОК равно \(|ab|\).`,
      conditions: String.raw`\(a,b\ne0\); НОД и НОК — положительные числа.`,
      proof: [
        { t: "p", text: String.raw`Перейдём к модулям чисел и разложим \(|a|\) и \(|b|\) на простые множители (основная теорема арифметики):` },
        { t: "formula", latex: String.raw`|a|=\prod_p p^{\alpha_p},\qquad |b|=\prod_p p^{\beta_p}.` },
        { t: "p", text: String.raw`Тогда в НОД каждого простого множителя берётся минимальная степень, а в НОК — максимальная:` },
        { t: "formula", latex: String.raw`\gcd(a,b)=\prod_p p^{\min(\alpha_p,\beta_p)},\qquad \operatorname{lcm}(a,b)=\prod_p p^{\max(\alpha_p,\beta_p)}.` },
        { t: "p", text: String.raw`При умножении показатели складываются: \(\min(\alpha_p,\beta_p)+\max(\alpha_p,\beta_p)=\alpha_p+\beta_p\). Значит, произведение НОД и НОК имеет то же разложение, что и \(|ab|\).` },
      ],
    },
    {
      t: "note",
      kind: "info",
      text: String.raw`Для взаимно простых чисел \(\gcd(a,b)=1\), поэтому \(\operatorname{lcm}(a,b)=|ab|\). Например, \(\gcd(8,9)=1\), \(\operatorname{lcm}(8,9)=72\).`,
    },
    {
      t: "p",
      text: "НОД и НОК используются при сокращении дробей и приведении их к общему знаменателю. Алгоритм Евклида позволяет находить НОД без разложения на простые множители и особенно удобен для больших чисел.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Представь два отрезка разной длины. НОД — это самая длинная общая мерка, которая укладывается в оба отрезка целое число раз.",
    blocks: [
      {
        t: "p",
        text: "Алгоритм Евклида работает как отрезание: от большего отрезка отрезаем целые части меньшего, пока не останется отрезок, который делит остальные без остатка.",
      },
      {
        t: "p",
        text: "НОК — наоборот, самая короткая общая длина, на которой оба отрезка укладываются целиком. Для чисел 12 и 18 общая мерка равна 6, а общая длина — 36.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите \(\gcd(12,18)\).`,
      steps: [
        {
          text: String.raw`Разложим числа на простые множители: \(12=2^2\cdot3\), \(18=2\cdot3^2\).`,
          why: "Разложение на множители удобно для перебора общих делителей.",
        },
        {
          text: String.raw`Общие простые множители — 2 и 3; берём наименьшие показатели степени.`,
          why: "Общий делитель должен входить в оба разложения.",
        },
        {
          text: String.raw`\(\gcd(12,18)=2^1\cdot3^1=6\).`,
          why: "Минимальные степени дают наибольший общий делитель.",
        },
      ],
      answer: "6",
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите \(\gcd(252,105)\) с помощью алгоритма Евклида.`,
      steps: [
        {
          text: String.raw`Делим большее число на меньшее с остатком: \(252=105\cdot2+42\).`,
          why: "Алгоритм Евклида заменяет пару (252, 105) парой (105, 42).",
        },
        {
          text: String.raw`Теперь \(105=42\cdot2+21\).`,
          why: "Продолжаем применять тот же шаг.",
        },
        {
          text: String.raw`Далее \(42=21\cdot2+0\).`,
          why: "Остаток стал равен нулю — процесс остановился.",
        },
        {
          text: String.raw`Последний ненулевой остаток равен 21, значит \(\gcd(252,105)=21\).`,
          why: "По теореме алгоритма Евклида НОД равен последнему ненулевому остатку.",
        },
      ],
      answer: "21",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Докажите, что число \(n^2+n\) делится на 2 при любом натуральном \(n\).`,
      steps: [
        {
          text: String.raw`Вынесем общий множитель: \(n^2+n=n(n+1)\).`,
          why: "Произведение удобнее исследовать на чётность.",
        },
        {
          text: "Числа n и n + 1 — два соседних целых числа, поэтому одно из них чётно, а другое нечётно.",
          why: "Среди двух последовательных целых чисел всегда есть чётное.",
        },
        {
          text: "Произведение содержит чётный множитель, значит число n(n + 1) чётно, то есть делится на 2.",
          why: "Если один из множителей делится на 2, то и произведение делится на 2.",
        },
      ],
      answer: "Доказано",
    },
  ],

  problems: [
    {
      id: "mnd-1",
      statement: "Найдите остаток от деления 47 на 5.",
      hints: [
        String.raw`Запишите 47 в виде \(5q+r\), где \(0\le r<5\).`,
        String.raw`\(5\cdot9=45\), значит остаток равен \(47-45\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`47=5\cdot9+2,\qquad 0\le2<5.` },
      ],
    },
    {
      id: "mnd-2",
      statement: "Делится ли число 132 на 6?",
      hints: [
        "Попробуйте разделить 132 на 6.",
        String.raw`\(6\cdot22=132\).`,
      ],
      answer: "Да",
      check: ["да", "делится"],
      solution: [
        { t: "formula", latex: String.raw`132=6\cdot22,` },
        { t: "p", text: String.raw`поэтому \(132\) делится на \(6\).` },
      ],
    },
    {
      id: "mnd-3",
      statement: String.raw`Найдите \(\gcd(18,24)\).`,
      hints: [
        "Выпишите общие делители чисел.",
        String.raw`\(18=2\cdot3^2\), \(24=2^3\cdot3\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`\gcd(18,24)=2^1\cdot3^1=6.` },
      ],
    },
    {
      id: "mnd-4",
      statement: String.raw`Найдите \(\operatorname{lcm}(8,12)\).`,
      hints: [
        String.raw`\(8=2^3\), \(12=2^2\cdot3\).`,
        String.raw`В НОК каждый простой множитель берётся с наибольшим показателем.`,
      ],
      answer: "24",
      check: ["24"],
      solution: [
        { t: "formula", latex: String.raw`\operatorname{lcm}(8,12)=2^3\cdot3=24.` },
      ],
    },
    {
      id: "mnd-5",
      statement: String.raw`Найдите \(\gcd(48,18)\) с помощью алгоритма Евклида.`,
      hints: [
        String.raw`Начните с деления \(48\) на \(18\) с остатком.`,
        String.raw`\(48=18\cdot2+12\), затем \(18=12\cdot1+6\), \(12=6\cdot2+0\).`,
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`48=18\cdot2+12,\qquad 18=12\cdot1+6,\qquad 12=6\cdot2+0.` },
        { t: "p", text: "Последний ненулевой остаток равен 6, значит НОД равен 6." },
      ],
    },
    {
      id: "mnd-6",
      statement: String.raw`Найдите \(\gcd(35,64)\).`,
      hints: [
        String.raw`Разложите числа на простые множители: \(35=5\cdot7\), \(64=2^6\).`,
        "Общих простых множителей нет.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "p", text: String.raw`Числа \(35\) и \(64\) не имеют общих простых множителей, поэтому они взаимно просты и \(\gcd(35,64)=1\).` },
      ],
    },
    {
      id: "mnd-7",
      statement: String.raw`Найдите \(\operatorname{lcm}(15,20)\).`,
      hints: [
        String.raw`\(15=3\cdot5\), \(20=2^2\cdot5\).`,
        String.raw`Наибольшие показатели: \(2^2\), \(3\), \(5\).`,
      ],
      answer: "60",
      check: ["60"],
      solution: [
        { t: "formula", latex: String.raw`\operatorname{lcm}(15,20)=2^2\cdot3\cdot5=60.` },
      ],
    },
    {
      id: "mnd-8",
      statement: String.raw`Найдите \(\operatorname{lcm}(72,96)\).`,
      hints: [
        String.raw`Сначала найдите \(\gcd(72,96)\) по алгоритму Евклида.`,
        String.raw`\(\gcd(72,96)=24\), используйте связь НОД и НОК.`,
      ],
      answer: "288",
      check: ["288"],
      solution: [
        { t: "formula", latex: String.raw`96=72\cdot1+24,\qquad 72=24\cdot3+0,` },
        { t: "p", text: String.raw`значит \(\gcd(72,96)=24\). Тогда` },
        { t: "formula", latex: String.raw`\operatorname{lcm}(72,96)=\frac{72\cdot96}{24}=3\cdot96=288.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Считают, что если \(a\mid b\), то и \(b\mid a\). Например, \(2\mid6\), но \(6\nmid2\).`,
    "Путают НОД и НОК: НОД — наибольший общий делитель, он не больше каждого числа; НОК — наименьшее общее кратное, оно не меньше каждого.",
    String.raw`При делении с остатком берут отрицательный остаток: \(-7=3\cdot(-2)-1\) неверно, правильно \(-7=3\cdot(-3)+2\).`,
    String.raw`Считают, что НОД всегда больше 1. Например, \(\gcd(35,64)=1\): числа взаимно простые.`,
    String.raw`Забывают брать модули при вычислении НОД и НОК отрицательных чисел: \(\gcd(-12,18)=\gcd(12,18)=6\).`,
    String.raw`Пишут \(\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab\) для отрицательных \(a\) и \(b\) без модуля. Верно: произведение равно \(|ab|\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Понятие или правило", "Запись"],
    rows: [
      ["Делимость", String.raw`\(b\mid a\Leftrightarrow a=bq\)`],
      ["Деление с остатком", String.raw`\(a=bq+r,\ 0\le r<b\)`],
      ["НОД", String.raw`\(\gcd(a,b)=\max\{d: d\mid a,\ d\mid b\}\)`],
      ["НОК", String.raw`\(\operatorname{lcm}(a,b)=\min\{m: a\mid m,\ b\mid m\}\)`],
      ["Сумма и разность", String.raw`\(a\mid b,\ a\mid c\Rightarrow a\mid(b\pm c)\)`],
      ["Алгоритм Евклида", String.raw`\(\gcd(a,b)=\gcd(b,r)\), где \(a=bq+r\)`],
      ["Связь НОД и НОК", String.raw`\(\gcd(a,b)\cdot\operatorname{lcm}(a,b)=|ab|\)`],
      ["Взаимно простые", String.raw`\(\gcd(a,b)=1\)`],
    ],
  },

  cards: [
    {
      id: "mnd-card-1",
      front: "Что называют наибольшим общим делителем?",
      back: "Наибольшее натуральное число, на которое делятся оба данных числа.",
    },
    {
      id: "mnd-card-2",
      front: "Как связаны НОД и НОК?",
      back: String.raw`\(\gcd(a,b)\cdot\operatorname{lcm}(a,b)=|ab|\).`,
    },
    {
      id: "mnd-card-3",
      front: "Как работает алгоритм Евклида?",
      back: String.raw`Заменяют пару \((a,b)\) на \((b,r)\), где \(r\) — остаток от деления \(a\) на \(b\), пока \(r\ne0\); последний ненулевой остаток равен НОД.`,
    },
  ],

  related: ["math-numbers-primes", "math-num-tests", "math-comp-fractions"],
};
