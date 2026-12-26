/* ============================================================
   Тема «Виды чисел».
   Раздел: Числа и вычисления (математика).
   ============================================================ */

export default {
  id: "math-numbers-types",

  theory: [
    { t: "h", text: "Множества чисел" },
    {
      t: "p",
      text: String.raw`Числа, которыми мы пользуемся, образуют вложенные множества: \(\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}\). Каждое следующее множество добавляет числа, которых не было в предыдущем.`,
    },
    {
      t: "definition",
      term: "Натуральные числа",
      text: String.raw`Числа, которые используются при счёте предметов: \(1, 2, 3, \ldots\). Обозначение — \(\mathbb{N}\). Нуль к натуральным числам не относят.`,
    },
    {
      t: "definition",
      term: "Целые числа",
      text: String.raw`Натуральные числа, им противоположные и нуль: \(\ldots, -2, -1, 0, 1, 2, \ldots\). Обозначение — \(\mathbb{Z}\).`,
    },
    {
      t: "definition",
      term: "Рациональные числа",
      text: String.raw`Числа, которые можно записать в виде \(\frac{m}{n}\), где \(m\) — целое число, \(n\) — натуральное. Обозначение — \(\mathbb{Q}\).`,
    },
    {
      t: "definition",
      term: "Действительные числа",
      text: String.raw`Все числа, которые изображаются точками координатной прямой. Каждое действительное число либо рационально, либо иррационально.`,
    },
    {
      t: "definition",
      term: "Иррациональные числа",
      text: String.raw`Действительные числа, которые нельзя записать в виде \(\frac{m}{n}\) с целым \(m\) и натуральным \(n\). Их множество обозначают \(\mathbb{R}\setminus\mathbb{Q}\); примеры — \(\sqrt{2}\), \(\pi\).`,
    },
    { t: "h", text: "Запись множеств и законы действий" },
    {
      t: "formula",
      latex: String.raw`\mathbb{N}=\{1,2,3,\ldots\}`,
      caption: "Натуральные числа",
      variables: String.raw`\(\mathbb{N}\) — множество натуральных чисел.`,
      conditions: "Числа применяются при счёте; нуль в множество не входит.",
      example: String.raw`\(3\in\mathbb{N}\), \(0\notin\mathbb{N}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\mathbb{Z}=\{\ldots,-2,-1,0,1,2,\ldots\}`,
      caption: "Целые числа",
      variables: String.raw`\(\mathbb{Z}\) — множество целых чисел.`,
      conditions: "Каждое целое число является натуральным, противоположным натуральному или нулём.",
      example: String.raw`\(-4\in\mathbb{Z}\), \(\frac12\notin\mathbb{Z}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\mathbb{Q}=\left\{\frac{m}{n}\mid m\in\mathbb{Z},\ n\in\mathbb{N}\right\}`,
      caption: "Рациональные числа",
      variables: String.raw`\(m\) — целое число, \(n\) — натуральное.`,
      conditions: String.raw`Знаменатель \(n\) не равен нулю; его всегда можно считать положительным.`,
      example: String.raw`\(\frac34\in\mathbb{Q}\), \(-5=\frac{-5}{1}\in\mathbb{Q}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\mathbb{R}\setminus\mathbb{Q}=\{x\in\mathbb{R}\mid x\notin\mathbb{Q}\}`,
      caption: "Иррациональные числа",
      variables: String.raw`\(\mathbb{R}\) — множество действительных чисел, \(\mathbb{Q}\) — рациональных.`,
      conditions: "Число нельзя представить дробью с целым числителем и натуральным знаменателем.",
      example: String.raw`\(\sqrt2\approx1{,}4142\), \(\pi\approx3{,}1416\).`,
    },
    {
      t: "formula",
      latex: String.raw`a+b=b+a,\quad ab=ba,\quad (a+b)+c=a+(b+c),\quad a(b+c)=ab+ac`,
      caption: "Законы арифметических действий",
      variables: String.raw`\(a,b,c\) — действительные числа.`,
      conditions: "Законы выполняются для любых действительных чисел.",
      example: String.raw`\(2\cdot(3+4)=2\cdot7=14=6+8\).`,
    },
    {
      t: "p",
      text: String.raw`Рациональные числа имеют конечную или бесконечную периодическую десятичную запись, а иррациональные — бесконечную непериодическую. Например, \(\frac12=0{,}5\), \(\frac13=0{,}333\ldots\), \(\sqrt2=1{,}4142\ldots\).`,
    },
    { t: "h", text: "Координатная прямая и сравнение" },
    {
      t: "svg",
      title: "Числа на координатной прямой",
      caption: "Целые точки отмечены с шагом 1; между ними расположены рациональные и иррациональные числа.",
      svg: String.raw`<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Числа на координатной прямой">
  <line x1="30" y1="120" x2="730" y2="120" stroke="currentColor" stroke-width="2"/>
  <polygon points="730,120 716,113 716,127" fill="currentColor"/>
  <g stroke="currentColor" stroke-width="2">
    <line x1="40" y1="110" x2="40" y2="130"/>
    <line x1="174" y1="110" x2="174" y2="130"/>
    <line x1="308" y1="110" x2="308" y2="130"/>
    <line x1="442" y1="110" x2="442" y2="130"/>
    <line x1="576" y1="110" x2="576" y2="130"/>
    <line x1="710" y1="110" x2="710" y2="130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="15" text-anchor="middle">
    <text x="40" y="152">−1</text>
    <text x="174" y="152">0</text>
    <text x="308" y="152">1</text>
    <text x="442" y="152">2</text>
    <text x="576" y="152">3</text>
    <text x="710" y="152">4</text>
  </g>
  <g class="numeric-point">
    <circle cx="241" cy="120" r="5"/>
    <circle cx="364" cy="120" r="5"/>
    <circle cx="595" cy="120" r="5"/>
  </g>
  <g class="numeric-label" font-family="Inter Variable, Inter, sans-serif" font-size="13" text-anchor="middle">
    <text x="241" y="96">1/2</text>
    <text x="364" y="96">√2</text>
    <text x="595" y="96">π</text>
  </g>
</svg>`,
    },
    {
      t: "formula",
      latex: String.raw`a<b \Leftrightarrow a-b<0`,
      caption: "Сравнение через разность",
      variables: String.raw`\(a,b\) — действительные числа.`,
      conditions: "Разность определена для любых действительных чисел.",
      example: String.raw`\(2<5\), так как \(2-5=-3<0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a}{b}<\frac{c}{d} \Leftrightarrow ad<bc`,
      caption: "Сравнение дробей",
      variables: String.raw`\(a,c\in\mathbb{Z}\), \(b,d\in\mathbb{N}\).`,
      conditions: String.raw`Знаменатели положительны: \(b>0\), \(d>0\).`,
      example: String.raw`\(\frac23<\frac34\), так как \(2\cdot4=8<9=3\cdot3\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a}{b}>0 \Leftrightarrow (a>0\land b>0)\lor(a<0\land b<0)`,
      caption: "Знак дроби",
      variables: String.raw`\(a\) — целое число, \(b\ne0\).`,
      conditions: "Знаменатель ненулевой; знак дроби определяется знаками числителя и знаменателя.",
      example: String.raw`\(\frac{-2}{-3}>0\), так как оба числа отрицательны.`,
    },
    {
      t: "p",
      text: "Десятичные дроби сравнивают по разрядам слева направо: сначала сравнивают целые части, затем десятые, сотые и так далее. Если одна запись является началом другой, к более короткой приписывают нули.",
    },
    { t: "h", text: "Арифметические действия с дробями" },
    {
      t: "formula",
      latex: String.raw`\frac{a}{b}+\frac{c}{d}=\frac{ad+bc}{bd}`,
      caption: "Сложение дробей",
      variables: String.raw`\(a,c\in\mathbb{Z}\); \(b,d\in\mathbb{N}\).`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\).`,
      example: String.raw`\(\frac12+\frac13=\frac{3+2}{6}=\frac56\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a}{b}-\frac{c}{d}=\frac{ad-bc}{bd}`,
      caption: "Вычитание дробей",
      variables: String.raw`\(a,c\in\mathbb{Z}\); \(b,d\in\mathbb{N}\).`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\).`,
      example: String.raw`\(\frac34-\frac13=\frac{9-4}{12}=\frac5{12}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a}{b}\cdot\frac{c}{d}=\frac{ac}{bd}`,
      caption: "Умножение дробей",
      variables: String.raw`\(a,c\in\mathbb{Z}\); \(b,d\in\mathbb{N}\).`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\).`,
      example: String.raw`\(\frac25\cdot\frac34=\frac6{20}=\frac3{10}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a}{b}:\frac{c}{d}=\frac{ad}{bc}`,
      caption: "Деление дробей",
      variables: String.raw`\(a,c\in\mathbb{Z}\); \(b,d\in\mathbb{N}\).`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\), \(c\ne0\).`,
      example: String.raw`\(\frac23:\frac45=\frac{2\cdot5}{3\cdot4}=\frac{10}{12}=\frac56\).`,
    },
    {
      t: "formula",
      latex: String.raw`0{,}a_1a_2\ldots a_k=\frac{a_1\cdot10^{k-1}+a_2\cdot10^{k-2}+\ldots+a_k}{10^k}`,
      caption: "Перевод конечной десятичной дроби в обыкновенную",
      variables: String.raw`\(a_1,\ldots,a_k\) — цифры дробной части, \(k\ge1\).`,
      conditions: "Десятичная запись конечна.",
      example: String.raw`\(0{,}375=\frac{3\cdot100+7\cdot10+5}{1000}=\frac{375}{1000}=\frac38\).`,
    },
    { t: "h", text: "Теоремы о рациональных и иррациональных числах" },
    {
      t: "theorem",
      title: "Замкнутость множества рациональных чисел",
      statement: String.raw`Если \(x\) и \(y\) — рациональные числа, то \(x+y\), \(x-y\) и \(xy\) — рациональные числа, а при \(y\ne0\) частное \(x:y\) также рационально.`,
      conditions: String.raw`Для деления необходимо \(y\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(x=\frac{a}{b}\), \(y=\frac{c}{d}\), где \(a,c\in\mathbb{Z}\), \(b,d\in\mathbb{N}\).` },
        { t: "formula", latex: String.raw`x+y=\frac{a}{b}+\frac{c}{d}=\frac{ad+bc}{bd}` },
        { t: "p", text: String.raw`Числитель \(ad+bc\) — целое число, знаменатель \(bd\) — натуральное, поэтому сумма рациональна.` },
        { t: "formula", latex: String.raw`x-y=\frac{ad-bc}{bd},\qquad xy=\frac{ac}{bd}` },
        { t: "p", text: String.raw`Разность и произведение также имеют целый числитель и натуральный знаменатель.` },
        { t: "formula", latex: String.raw`x:y=\frac{ad}{bc}` },
        { t: "p", text: String.raw`Если \(y\ne0\), то \(c\ne0\); после возможной смены знаков числителя и знаменателя получаем дробь с натуральным знаменателем. Значит, частное рационально.` },
      ],
    },
    {
      t: "theorem",
      title: "Сумма рационального и иррационального",
      statement: String.raw`Если \(x\in\mathbb{Q}\), а \(y\notin\mathbb{Q}\), то \(x+y\notin\mathbb{Q}\).`,
      conditions: String.raw`\(x\) — рациональное число, \(y\) — иррациональное число.`,
      proof: [
        { t: "p", text: String.raw`Предположим противное: \(x+y\in\mathbb{Q}\). Тогда` },
        { t: "formula", latex: String.raw`y=(x+y)-x.` },
        { t: "p", text: String.raw`Разность двух рациональных чисел рациональна по предыдущей теореме, значит \(y\in\mathbb{Q}\). Это противоречит условию \(y\notin\mathbb{Q}\). Следовательно, \(x+y\) иррационально.` },
      ],
    },
    {
      t: "theorem",
      title: "Произведение рационального и иррационального",
      statement: String.raw`Если \(x\in\mathbb{Q}\), \(x\ne0\), а \(y\notin\mathbb{Q}\), то \(xy\notin\mathbb{Q}\).`,
      conditions: String.raw`\(x\) — ненулевое рациональное число, \(y\) — иррациональное число.`,
      proof: [
        { t: "p", text: String.raw`Допустим, что \(xy\in\mathbb{Q}\). Тогда` },
        { t: "formula", latex: String.raw`y=\frac{xy}{x}.` },
        { t: "p", text: String.raw`Частное двух рациональных чисел рационально, так как \(x\ne0\). Получаем \(y\in\mathbb{Q}\), что противоречит условию. Значит, \(xy\notin\mathbb{Q}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Иррациональность квадратного корня из 2",
      statement: String.raw`Число \(\sqrt{2}\) иррационально.`,
      conditions: String.raw`Рассматривается положительный корень уравнения \(x^2=2\).`,
      proof: [
        { t: "p", text: String.raw`Предположим, что \(\sqrt{2}=\frac{a}{b}\), где \(a,b\in\mathbb{N}\) и дробь несократима. Тогда` },
        { t: "formula", latex: String.raw`a^2=2b^2.` },
        { t: "p", text: String.raw`Правая часть чётна, значит \(a^2\) чётно, а тогда и \(a\) чётно. Пусть \(a=2k\). Получаем` },
        { t: "formula", latex: String.raw`4k^2=2b^2,\qquad b^2=2k^2.` },
        { t: "p", text: String.raw`Теперь \(b^2\) чётно, значит и \(b\) чётно. Числа \(a\) и \(b\) оба чётные, что противоречит несократимости дроби. Следовательно, \(\sqrt{2}\) нельзя представить в виде \(\frac{a}{b}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Корень из натурального числа",
      statement: String.raw`Если \(n\in\mathbb{N}\) и \(n\) не является квадратом целого числа, то \(\sqrt{n}\) иррационально.`,
      conditions: String.raw`\(n\) — натуральное число, не равное \(k^2\) ни при каком целом \(k\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(\sqrt{n}=\frac{a}{b}\) — несократимая дробь, \(a,b\in\mathbb{N}\). Тогда` },
        { t: "formula", latex: String.raw`a^2=nb^2.` },
        { t: "p", text: String.raw`Если \(b>1\), возьмём простой делитель \(p\) числа \(b\). Тогда \(p\mid nb^2=a^2\), а по свойству простого числа \(p\mid a\). Получаем, что \(p\) делит и \(a\), и \(b\), что противоречит несократимости дроби.` },
        { t: "p", text: String.raw`Значит, \(b=1\), то есть \(\sqrt{n}=a\) — целое число. Но тогда \(n=a^2\) — полный квадрат, что противоречит условию.` },
      ],
    },
    {
      t: "note",
      kind: "info",
      text: String.raw`Числа \(\pi\) и \(e\) также иррациональны: их десятичные записи бесконечны и непериодичны. Сумма двух иррациональных чисел не всегда иррациональна: \(\sqrt2+(-\sqrt2)=0\).`,
    },
    {
      t: "p",
      text: "Понятия сравнения и координатной прямой применяются в темах о модуле, неравенствах и функциях; действия с дробями — в теме о рациональных выражениях.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Представь числовую прямую как длинную дорогу, на которой расставлены числа.",
    blocks: [
      {
        t: "p",
        text: "Натуральные числа — это ступеньки 1, 2, 3, ... Целые добавляют нуль и ступеньки вниз. Рациональные числа получаются делением целого на натуральное; иррациональные — все остальные точки дороги.",
      },
      {
        t: "p",
        text: String.raw`Например, \(\frac12\) — рациональное число, \(\sqrt2\) — иррациональное, но оба лежат на одной координатной прямой.`,
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Определите вид каждого числа: \(0;\ \frac{3}{4};\ -5;\ \sqrt{2};\ 7\).`,
      steps: [
        {
          text: String.raw`Число \(0\) — целое и рациональное, но не натуральное.`,
          why: "Нуль показывает отсутствие предметов, а натуральные числа начинаются с 1.",
        },
        {
          text: String.raw`Число \(7\) — натуральное, целое и рациональное.`,
          why: String.raw`Оно используется при счёте и записывается дробью \(\frac71\).`,
        },
        {
          text: String.raw`Число \(-5\) — целое и рациональное, но не натуральное.`,
          why: "Отрицательные числа не входят в множество натуральных.",
        },
        {
          text: String.raw`Число \(\frac34\) — рациональное, но не целое.`,
          why: String.raw`Оно имеет вид \(\frac{m}{n}\) с целым \(m\) и натуральным \(n\), но при делении не получается целое число.`,
        },
        {
          text: String.raw`Число \(\sqrt{2}\) — иррациональное.`,
          why: String.raw`Его нельзя представить в виде \(\frac{m}{n}\); это доказано в теории.`,
        },
      ],
      answer: String.raw`Натуральное: \(7\); целые: \(0,-5,7\); рациональные: \(0,\frac34,-5,7\); иррациональное: \(\sqrt2\).`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Сравните числа \(\frac{5}{7}\) и \(\frac{7}{10}\).`,
      steps: [
        {
          text: "Оба знаменателя положительны, поэтому можно сравнить произведения крест-накрест.",
          why: "При умножении обеих частей неравенства на положительное число его знак не меняется.",
        },
        {
          text: String.raw`Вычисляем: \(5\cdot10=50\), \(7\cdot7=49\).`,
          why: "Числитель первой дроби умножаем на знаменатель второй, и наоборот.",
        },
        {
          text: String.raw`Так как \(50>49\), то \(\frac57>\frac7{10}\).`,
          why: "Это правило сравнения дробей с положительными знаменателями.",
        },
      ],
      answer: String.raw`\(\frac57>\frac7{10}\).`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Докажите, что число \(\sqrt{2}+\sqrt{3}\) иррационально.`,
      steps: [
        {
          text: String.raw`Предположим противное: пусть \(s=\sqrt2+\sqrt3\) — рациональное число.`,
          why: "Метод от противного: отрицаем то, что требуется доказать.",
        },
        {
          text: String.raw`Тогда \(s^2=5+2\sqrt6\) — тоже рациональное число.`,
          why: "Квадрат рационального числа рационален.",
        },
        {
          text: String.raw`Значит, \(\sqrt6=\frac{s^2-5}{2}\) рационально.`,
          why: "Мы выразили корень через рациональное число s.",
        },
        {
          text: String.raw`Но \(\sqrt6\) иррационально: если бы \(\sqrt6=\frac{a}{b}\) было несократимой дробью, то \(a^2=6b^2\); отсюда a и b были бы чётными, что противоречит несократимости.`,
          why: String.raw`Это то же рассуждение, что и для \(\sqrt2\), с заменой 2 на 6.`,
        },
        {
          text: String.raw`Получили противоречие. Следовательно, \(\sqrt2+\sqrt3\) — иррациональное число.`,
          why: "Отрицание привело к невозможному выводу.",
        },
      ],
      answer: String.raw`\(\sqrt2+\sqrt3\) иррационально.`,
    },
  ],

  problems: [
    {
      id: "mnt-1",
      statement: "Является ли число 0 натуральным?",
      hints: [
        "Вспомните, с какого числа начинают счёт предметов.",
        "Нуль показывает отсутствие предметов.",
      ],
      answer: "Нет",
      check: ["нет", "не является"],
      solution: [
        { t: "p", text: "Натуральные числа — это 1, 2, 3, ...; нуль в это множество не входит. Значит, 0 не является натуральным числом." },
      ],
    },
    {
      id: "mnt-2",
      statement: String.raw`Какое из чисел больше: \(\frac47\) или \(\frac59\)?`,
      hints: [
        "Сравните дроби крест-накрест.",
        String.raw`Сравните \(4\cdot9\) и \(5\cdot7\).`,
      ],
      answer: String.raw`\(\frac47\)`,
      check: ["4/7"],
      solution: [
        { t: "p", text: "Сравним произведения крест-накрест:" },
        {
          t: "formula",
          latex: String.raw`4\cdot9=36,\qquad 5\cdot7=35.`,
        },
        { t: "p", text: String.raw`Так как \(36>35\), то \(\frac47>\frac59\).` },
      ],
    },
    {
      id: "mnt-3",
      statement: String.raw`Вычислите \(\frac38+\frac5{12}\).`,
      hints: [
        "Приведите дроби к общему знаменателю.",
        String.raw`\(\mathrm{lcm}(8,12)=24\).`,
      ],
      answer: String.raw`\(\frac{19}{24}\)`,
      check: ["19/24"],
      solution: [
        {
          t: "formula",
          latex: String.raw`\frac38+\frac5{12}=\frac9{24}+\frac{10}{24}=\frac{19}{24}.`,
        },
      ],
    },
    {
      id: "mnt-4",
      statement: String.raw`Является ли число \(\sqrt{25}\) рациональным?`,
      hints: [
        "Извлеките квадратный корень.",
        String.raw`\(25=5^2\).`,
      ],
      answer: "Да",
      check: ["да", "5"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt{25}=5=\frac51.` },
        { t: "p", text: "Получили целое число, а любое целое число рационально." },
      ],
    },
    {
      id: "mnt-5",
      statement: String.raw`Запишите число \(0{,}375\) в виде обыкновенной несократимой дроби.`,
      hints: [
        String.raw`Представьте число как \(\frac{375}{1000}\).`,
        "Сократите дробь на 125.",
      ],
      answer: String.raw`\(\frac38\)`,
      check: ["3/8"],
      solution: [
        {
          t: "formula",
          latex: String.raw`0{,}375=\frac{375}{1000}=\frac{3}{8}.`,
        },
      ],
    },
    {
      id: "mnt-6",
      statement: String.raw`Какое из чисел больше: \(0{,}3\) или \(\frac13\)?`,
      hints: [
        String.raw`Переведите \(\frac13\) в десятичную дробь.`,
        String.raw`\(\frac13=0{,}333\ldots\)`,
      ],
      answer: String.raw`\(\frac13\)`,
      check: ["1/3"],
      solution: [
        {
          t: "formula",
          latex: String.raw`\frac13=0{,}333\ldots>0{,}3.`,
        },
      ],
    },
    {
      id: "mnt-7",
      statement: String.raw`Вычислите \(\sqrt2\cdot\sqrt8\).`,
      hints: [
        "Перемножьте подкоренные выражения.",
        String.raw`\(\sqrt2\cdot\sqrt8=\sqrt{16}\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt2\cdot\sqrt8=\sqrt{2\cdot8}=\sqrt{16}=4.` },
      ],
    },
    {
      id: "mnt-8",
      statement: "Может ли сумма двух иррациональных чисел быть рациональной? Ответьте «может» или «не может».",
      hints: [
        "Попробуйте взять два противоположных иррациональных числа.",
        String.raw`Например, \(\sqrt2\) и \(-\sqrt2\).`,
      ],
      answer: "Может",
      check: ["может", "да"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt2+(-\sqrt2)=0,` },
        { t: "p", text: "а 0 — рациональное число. Значит, сумма двух иррациональных может быть рациональной." },
      ],
    },
  ],

  commonMistakes: [
    "Считают 0 натуральным числом. Нуль не входит в N: он показывает отсутствие предметов.",
    String.raw`Считают иррациональным любое число с корнем. Например, \(\sqrt{16}=4\), \(\sqrt{0{,}25}=0{,}5\) — рациональные числа.`,
    String.raw`Путают рациональные и целые числа: \(\frac34\) — рациональное, но не целое.`,
    "Считают, что сумма двух иррациональных чисел всегда иррациональна. Контрпример: √2 + (−√2) = 0.",
    String.raw`При сравнении дробей забывают про знак знаменателя. Правило \(\frac ab<\frac cd\Leftrightarrow ad<bc\) верно для \(b>0\), \(d>0\).`,
    "Считают, что между двумя рациональными числами нет других чисел. Например, между 1/3 и 1/2 есть 5/12.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Понятие", "Запись или правило"],
    rows: [
      ["Натуральные числа", String.raw`\(\mathbb{N}=\{1,2,3,\ldots\}\)`],
      ["Целые числа", String.raw`\(\mathbb{Z}=\{\ldots,-1,0,1,\ldots\}\)`],
      ["Рациональные числа", String.raw`\(\mathbb{Q}=\{m/n\mid m\in\mathbb{Z},\,n\in\mathbb{N}\}\)`],
      ["Иррациональные числа", "Нельзя записать дробью m/n; примеры: √2, π"],
      ["Сравнение чисел", String.raw`\(a<b\Leftrightarrow a-b<0\)`],
      ["Сравнение дробей", String.raw`\(\frac ab<\frac cd\Leftrightarrow ad<bc\) при \(b,d>0\)`],
      ["Рациональное + иррациональное", "Всегда иррационально"],
      ["Ненулевое рациональное × иррациональное", "Всегда иррационально"],
      ["Корень из 2", "Иррациональное число"],
    ],
  },

  cards: [
    {
      id: "mnt-card-1",
      front: "Какие числа называют рациональными?",
      back: String.raw`Числа вида \(\frac{m}{n}\), где \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\).`,
    },
    {
      id: "mnt-card-2",
      front: String.raw`Является ли \(\sqrt2\) рациональным числом?`,
      back: "Нет, это иррациональное число.",
    },
    {
      id: "mnt-card-3",
      front: String.raw`Как связаны \(\mathbb{N}\), \(\mathbb{Z}\), \(\mathbb{Q}\) и \(\mathbb{R}\)?`,
      back: String.raw`\(\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}\).`,
    },
  ],

  related: ["math-comp-arithmetic", "math-comp-fractions", "math-pow-roots"],
};
