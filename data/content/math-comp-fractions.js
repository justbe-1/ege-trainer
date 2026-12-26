/* ============================================================
   Тема «Дроби и проценты».
   Раздел: Числа и вычисления (математика).
   ============================================================ */

export default {
  id: "math-comp-fractions",

  theory: [
    { t: "h", text: "Обыкновенная дробь" },
    {
      t: "definition",
      term: "Обыкновенная дробь",
      text: String.raw`Запись \(\frac ab\), где \(a\) — целое число, \(b\) — натуральное; \(a\) — числитель, \(b\) — знаменатель. Знаменатель показывает, на сколько равных частей разделили целое, числитель — сколько таких частей взяли.`,
    },
    {
      t: "definition",
      term: "Правильная и неправильная дробь",
      text: String.raw`Правильная дробь имеет числитель меньше знаменателя: \(|a|<b\). Неправильная дробь имеет числитель больше или равный знаменателю: \(|a|\ge b\).`,
    },
    {
      t: "definition",
      term: "Смешанное число",
      text: String.raw`Запись \(a\frac bc\), где \(a\) — целая часть, \(\frac bc\) — правильная дробь.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab=\frac{ak}{bk}`,
      caption: "Основное свойство дроби",
      variables: String.raw`\(a\) — целое, \(b\) — натуральное, \(k\) — ненулевое целое.`,
      conditions: String.raw`\(b\ne0\), \(k\ne0\).`,
      example: String.raw`\(\frac23=\frac{2\cdot4}{3\cdot4}=\frac8{12}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab=\frac cd\Leftrightarrow ad=bc`,
      caption: "Равенство дробей",
      variables: String.raw`\(a,c\) — целые, \(b,d\) — ненулевые.`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\).`,
      example: String.raw`\(\frac23=\frac46\), так как \(2\cdot6=3\cdot4=12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab=\frac{a:d}{b:d},\qquad d=\gcd(a,b)`,
      caption: "Сокращение дроби",
      variables: String.raw`\(a,b\) — целые числа, \(d\) — их наибольший общий делитель.`,
      conditions: String.raw`\(b>0\), \(d>0\); делим числитель и знаменатель на общий делитель.`,
      example: String.raw`\(\frac{18}{24}=\frac{18:6}{24:6}=\frac34\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\frac bc=\frac{ac+b}{c}`,
      caption: "Перевод смешанного числа в дробь",
      variables: String.raw`\(a\) — целая часть, \(b,c\) — числитель и знаменатель правильной дроби.`,
      conditions: String.raw`\(c\ne0\), \(0\le b<c\).`,
      example: String.raw`\(2\frac34=\frac{2\cdot4+3}{4}=\frac{11}{4}\).`,
    },
    { t: "h", text: "Сложение и вычитание дробей" },
    {
      t: "formula",
      latex: String.raw`\frac ac\pm\frac bc=\frac{a\pm b}{c}`,
      caption: "Сложение и вычитание с одинаковыми знаменателями",
      variables: String.raw`\(a,b\) — целые, \(c\) — натуральное.`,
      conditions: String.raw`\(c\ne0\).`,
      example: String.raw`\(\frac37+\frac27=\frac57\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab\pm\frac cd=\frac{ad\pm bc}{bd}`,
      caption: "Сложение и вычитание с разными знаменателями",
      variables: String.raw`\(a,c\) — целые, \(b,d\) — натуральные.`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\).`,
      example: String.raw`\(\frac12+\frac13=\frac{3+2}{6}=\frac56\).`,
    },
    {
      t: "p",
      text: String.raw`Дроби с разными знаменателями приводят к общему знаменателю. Удобно брать наименьшее общее кратное знаменателей: для \(12\) и \(18\) это \(36\), а не \(216\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab<\frac cd\Leftrightarrow ad<bc`,
      caption: "Сравнение дробей",
      variables: String.raw`\(a,c\) — целые, \(b,d\) — положительные.`,
      conditions: String.raw`\(b>0\), \(d>0\).`,
      example: String.raw`\(\frac23<\frac34\), так как \(2\cdot4=8<9=3\cdot3\).`,
    },
    { t: "h", text: "Умножение и деление дробей" },
    {
      t: "formula",
      latex: String.raw`\frac ab\cdot\frac cd=\frac{ac}{bd}`,
      caption: "Умножение дробей",
      variables: String.raw`\(a,c\) — целые, \(b,d\) — натуральные.`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\).`,
      example: String.raw`\(\frac25\cdot\frac34=\frac6{20}=\frac3{10}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab:\frac cd=\frac ab\cdot\frac dc=\frac{ad}{bc}`,
      caption: "Деление на дробь",
      variables: String.raw`\(a,c\) — целые, \(b,d\) — натуральные.`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\), \(c\ne0\).`,
      example: String.raw`\(\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac ab\right)^{-1}=\frac ba`,
      caption: "Обратная дробь",
      variables: String.raw`\(a,b\) — ненулевые целые числа.`,
      conditions: String.raw`\(a\ne0\), \(b\ne0\).`,
      example: String.raw`\(\left(\frac23\right)^{-1}=\frac32\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab\cdot n=\frac{an}{b}`,
      caption: "Дробь от числа",
      variables: String.raw`\(a\) — целое, \(b\) — натуральное, \(n\) — число.`,
      conditions: String.raw`\(b\ne0\).`,
      example: String.raw`\(\frac23\) от \(15\) равно \(\frac{2\cdot15}{3}=10\).`,
    },
    { t: "h", text: "Десятичные дроби" },
    {
      t: "definition",
      term: "Десятичная дробь",
      text: String.raw`Дробь, знаменатель которой равен степени \(10\). Её записывают с запятой: например, \(\frac3{10}=0{,}3\), \(\frac{27}{100}=0{,}27\).`,
    },
    {
      t: "formula",
      latex: String.raw`0{,}a_1a_2\ldots a_k=\frac{a_1\cdot10^{k-1}+a_2\cdot10^{k-2}+\ldots+a_k}{10^k}`,
      caption: "Перевод десятичной дроби в обыкновенную",
      variables: String.raw`\(a_1,\ldots,a_k\) — цифры дробной части, \(k\ge1\).`,
      conditions: "Десятичная запись конечна.",
      example: String.raw`\(0{,}375=\frac{3\cdot100+7\cdot10+5}{1000}=\frac{375}{1000}=\frac38\).`,
    },
    {
      t: "formula",
      latex: String.raw`b=2^m5^n`,
      caption: "Условие конечной десятичной записи дроби",
      variables: String.raw`\(b\) — знаменатель несократимой дроби \(\frac ab\), \(b>0\).`,
      conditions: String.raw`\(\gcd(a,b)=1\); \(m,n\) — неотрицательные целые.`,
      example: String.raw`\(\frac38=\frac3{2^3}\) — конечная дробь; \(\frac13\) — бесконечная периодическая.`,
    },
    {
      t: "formula",
      latex: String.raw`a\cdot10^{-m}\pm b\cdot10^{-m}=(a\pm b)\cdot10^{-m}`,
      caption: "Сложение и вычитание десятичных дробей",
      variables: String.raw`\(a,b\) — целые, \(m\) — натуральное.`,
      conditions: "Записывать числа с одинаковым числом знаков после запятой.",
      example: String.raw`\(1{,}25+0{,}3=1{,}25+0{,}30=1{,}55\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a\cdot10^{-m})(b\cdot10^{-n})=ab\cdot10^{-(m+n)}`,
      caption: "Умножение десятичных дробей",
      variables: String.raw`\(a,b\) — целые, \(m,n\) — натуральные.`,
      conditions: "Число знаков после запятой в произведении равно сумме их количеств в множителях.",
      example: String.raw`\(1{,}2\cdot0{,}3=(12\cdot10^{-1})(3\cdot10^{-1})=36\cdot10^{-2}=0{,}36\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a}{10^n}=a\cdot10^{-n}`,
      caption: "Деление на степень десяти",
      variables: String.raw`\(a\) — число, \(n\) — натуральное.`,
      conditions: "Запятая переносится на n знаков влево.",
      example: String.raw`\(4{,}5:10=4{,}5\cdot10^{-1}=0{,}45\).`,
    },
    {
      t: "p",
      text: "Десятичные дроби сравнивают по разрядам слева направо. При сложении и вычитании запятые ставят друг под другом, а при умножении отделяют справа столько цифр, сколько их после запятой в обоих множителях.",
    },
    { t: "h", text: "Проценты" },
    {
      t: "definition",
      term: "Процент",
      text: String.raw`Одна сотая часть числа: \(1\%=\frac{1}{100}=0{,}01\).`,
    },
    {
      t: "formula",
      latex: String.raw`1\%=\frac{1}{100}=0{,}01`,
      caption: "Процент как сотая доля",
      variables: "—",
      conditions: "Процент — доля от целого.",
      example: String.raw`\(1\%\) от \(200\) равно \(2\).`,
    },
    {
      t: "formula",
      latex: String.raw`p\%=\frac{p}{100}`,
      caption: "Перевод процентов в дробь",
      variables: String.raw`\(p\) — число процентов.`,
      conditions: String.raw`\(p\) может быть дробным.`,
      example: String.raw`\(15\%=\frac{15}{100}=0{,}15\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\cdot\frac{p}{100}`,
      caption: "Процент от числа",
      variables: String.raw`\(a\) — число, \(p\) — число процентов.`,
      conditions: "Нужно найти p% от a.",
      example: String.raw`\(15\%\) от \(200\): \(200\cdot\frac{15}{100}=30\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a\cdot100}{p}`,
      caption: "Число по его проценту",
      variables: String.raw`\(a\) — известная часть числа, \(p\) — её процент.`,
      conditions: String.raw`\(p\ne0\).`,
      example: String.raw`Если \(20\%\) числа равны \(12\), то всё число равно \(\frac{12\cdot100}{20}=60\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac ab\cdot100\%`,
      caption: "Сколько процентов составляет одно число от другого",
      variables: String.raw`\(a\) — часть, \(b\) — целое.`,
      conditions: String.raw`\(b\ne0\).`,
      example: String.raw`\(9\) от \(45\): \(\frac9{45}\cdot100\%=20\%\).`,
    },
    {
      t: "formula",
      latex: String.raw`a\left(1\pm\frac{p}{100}\right)`,
      caption: "Увеличение и уменьшение на процент",
      variables: String.raw`\(a\) — первоначальное число, \(p\) — число процентов.`,
      conditions: "Для увеличения берут плюс, для уменьшения — минус.",
      example: String.raw`\(800\) увеличить на \(20\%\): \(800\cdot1{,}2=960\).`,
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Процент и процентный пункт — не одно и то же. Если ставка выросла с \(10\%\) до \(12\%\), она выросла на \(2\) процентных пункта, или на \(\frac2{10}\cdot100\%=20\%\).`,
    },
    {
      t: "svg",
      title: "Дробь и проценты",
      caption: String.raw`Три закрашенные части из четырёх — это \(\frac34\), или \(75\%\).`,
      svg: String.raw`<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Квадрат, разделённый на четыре части, три из которых закрашены">
  <rect class="frac-on" x="40" y="30" width="80" height="80" rx="4"/>
  <rect class="frac-on" x="120" y="30" width="80" height="80" rx="4"/>
  <rect class="frac-on" x="40" y="110" width="80" height="80" rx="4"/>
  <rect class="frac-off" x="120" y="110" width="80" height="80" rx="4"/>
  <g class="frac-label" font-family="Inter Variable, Inter, sans-serif" text-anchor="middle">
    <text x="260" y="100" font-size="30">3/4</text>
    <text x="260" y="140" font-size="26">75%</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Дроби и проценты используются в задачах на пропорции, движение, концентрации и банковские проценты. Умение переводить процент в дробь и обратно упрощает вычисления.",
    },
    { t: "h", text: "Теоремы" },
    {
      t: "theorem",
      title: "Основное свойство дроби",
      statement: String.raw`Если числитель и знаменатель дроби умножить на одно и то же ненулевое число, получится равная дробь: \(\frac ab=\frac{ak}{bk}\).`,
      conditions: String.raw`\(b\ne0\), \(k\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Проверим равенство по критерию равенства дробей: нужно сравнить \(a\cdot bk\) и \(b\cdot ak\).` },
        { t: "formula", latex: String.raw`a\cdot bk=abk,\qquad b\cdot ak=abk.` },
        { t: "p", text: String.raw`Произведения равны, значит \(\frac ab=\frac{ak}{bk}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Деление на дробь",
      statement: String.raw`Для ненулевых дробей \(\frac ab:\frac cd=\frac ab\cdot\frac dc\).`,
      conditions: String.raw`\(b\ne0\), \(d\ne0\), \(c\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(x=\frac ab\cdot\frac dc\). Тогда` },
        { t: "formula", latex: String.raw`x\cdot\frac cd=\left(\frac ab\cdot\frac dc\right)\cdot\frac cd=\frac ab\cdot\frac{dc}{cd}=\frac ab.` },
        { t: "p", text: String.raw`Значит, по определению деления \(x=\frac ab:\frac cd\).` },
      ],
    },
    {
      t: "theorem",
      title: "Конечная десятичная запись дроби",
      statement: String.raw`Несократимая дробь \(\frac ab\) записывается конечной десятичной дробью тогда и только тогда, когда \(b=2^m5^n\) для некоторых неотрицательных целых \(m,n\).`,
      conditions: String.raw`\(b>0\), \(\gcd(a,b)=1\).`,
      proof: [
        { t: "p", text: String.raw`Если \(b=2^m5^n\), умножим числитель и знаменатель на недостающие множители \(2\) и \(5\) так, чтобы знаменатель стал степенью \(10\). Получим конечную десятичную запись.` },
        { t: "p", text: String.raw`Обратно, пусть \(\frac ab=\frac{c}{10^s}\). Тогда \(a\cdot10^s=bc\). Так как \(\gcd(a,b)=1\), число \(b\) делит \(10^s\). Значит, у \(b\) нет простых делителей, кроме \(2\) и \(5\), то есть \(b=2^m5^n\).` },
      ],
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Дробь — это доля целого, а процент — та же доля, только знаменатель у неё 100.",
    blocks: [
      {
        t: "p",
        text: "Если шоколадку разделили на 4 равные части и взяли 3, получили 3/4 шоколадки. Это то же самое, что 75%: ведь 3/4 · 100% = 75%.",
      },
      {
        t: "p",
        text: "Чтобы найти дробь от числа, число умножают на дробь. Чтобы найти число по его проценту, известную часть делят на процент и умножают на 100.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\frac23+\frac16\).`,
      steps: [
        {
          text: String.raw`Приведём дроби к общему знаменателю 6: \(\frac23=\frac46\).`,
          why: "Знаменатели 3 и 6; общий знаменатель — 6.",
        },
        {
          text: String.raw`Складываем: \(\frac46+\frac16=\frac56\).`,
          why: "При одинаковых знаменателях складываем числители.",
        },
      ],
      answer: String.raw`\(\frac56\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\left(\frac34+\frac12\right)\cdot\frac25\).`,
      steps: [
        {
          text: String.raw`В скобках приведём к знаменателю 4: \(\frac34+\frac24=\frac54\).`,
          why: "Действия в скобках выполняются первыми.",
        },
        {
          text: String.raw`Умножим: \(\frac54\cdot\frac25=\frac{5\cdot2}{4\cdot5}=\frac{10}{20}\).`,
          why: "Умножаем числители и знаменатели.",
        },
        {
          text: String.raw`Сократим: \(\frac{10}{20}=\frac12\).`,
          why: "Числитель и знаменатель делятся на 10.",
        },
      ],
      answer: String.raw`\(\frac12\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Товар стоил 800 рублей. Сначала его цену увеличили на 20%, а затем уменьшили на 20%. Сколько стал стоить товар?",
      steps: [
        {
          text: "После увеличения на 20% цена стала 800 · 1,2 = 960 рублей.",
          why: "Увеличение на 20% — это умножение на 1 + 0,2 = 1,2.",
        },
        {
          text: "После уменьшения на 20% новая цена равна 960 · 0,8 = 768 рублей.",
          why: "Уменьшение на 20% — это умножение на 1 − 0,2 = 0,8.",
        },
        {
          text: "Цена не вернулась к первоначальной: проценты считаются от разных величин.",
          why: "Второй процент берётся от новой цены, а не от исходной 800.",
        },
      ],
      answer: "768 рублей",
    },
  ],

  problems: [
    {
      id: "frac-1",
      statement: String.raw`Вычислите \(\frac25+\frac1{10}\).`,
      hints: [
        "Приведите дроби к общему знаменателю.",
        String.raw`\(\frac25=\frac4{10}\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5"],
      solution: [
        { t: "formula", latex: String.raw`\frac25+\frac1{10}=\frac4{10}+\frac1{10}=\frac5{10}=\frac12.` },
      ],
    },
    {
      id: "frac-2",
      statement: String.raw`Вычислите \(\frac34:\frac98\).`,
      hints: [
        "Деление на дробь замените умножением на обратную дробь.",
        String.raw`\(\frac34\cdot\frac89\).`,
      ],
      answer: String.raw`\(\frac23\)`,
      check: ["2/3"],
      solution: [
        { t: "formula", latex: String.raw`\frac34:\frac98=\frac34\cdot\frac89=\frac{24}{36}=\frac23.` },
      ],
    },
    {
      id: "frac-3",
      statement: String.raw`Сократите дробь \(\frac{18}{24}\).`,
      hints: [
        "Найдите НОД числителя и знаменателя.",
        String.raw`\(\gcd(18,24)=6\).`,
      ],
      answer: String.raw`\(\frac34\)`,
      check: ["3/4", "0.75"],
      solution: [
        { t: "formula", latex: String.raw`\frac{18}{24}=\frac{18:6}{24:6}=\frac34.` },
      ],
    },
    {
      id: "frac-4",
      statement: "Найдите 15% от числа 200.",
      hints: [
        "Переведите 15% в дробь.",
        "Умножьте 200 на 0,15.",
      ],
      answer: "30",
      check: ["30"],
      solution: [
        { t: "formula", latex: String.raw`200\cdot\frac{15}{100}=200\cdot0{,}15=30.` },
      ],
    },
    {
      id: "frac-5",
      statement: "Найдите число, 20% которого равны 12.",
      hints: [
        "Пусть искомое число равно x; тогда 0,2x = 12.",
        "Разделите 12 на 0,2.",
      ],
      answer: "60",
      check: ["60"],
      solution: [
        { t: "formula", latex: String.raw`\frac{12\cdot100}{20}=60.` },
      ],
    },
    {
      id: "frac-6",
      statement: "Выразите десятичную дробь 0,125 в процентах.",
      hints: [
        "Умножьте число на 100%.",
        "0,125 · 100 = 12,5.",
      ],
      answer: "12,5%",
      check: ["12.5", "12,5", "12.5%", "12,5%"],
      solution: [
        { t: "formula", latex: String.raw`0{,}125\cdot100\%=12{,}5\%.` },
      ],
    },
    {
      id: "frac-7",
      statement: "Сколько процентов составляет число 9 от числа 45?",
      hints: [
        "Разделите часть на целое.",
        "Умножьте результат на 100%.",
      ],
      answer: "20%",
      check: ["20", "20%"],
      solution: [
        { t: "formula", latex: String.raw`\frac9{45}\cdot100\%=0{,}2\cdot100\%=20\%.` },
      ],
    },
    {
      id: "frac-8",
      statement: "Цена товара 1200 рублей. Её повысили на 10%, а затем новую цену уменьшили на 10%. Сколько рублей стоит товар после этих изменений?",
      hints: [
        "После повышения цена умножается на 1,1.",
        "После уменьшения новая цена умножается на 0,9.",
      ],
      answer: "1188",
      check: ["1188"],
      solution: [
        { t: "formula", latex: String.raw`1200\cdot1{,}1=1320,\qquad 1320\cdot0{,}9=1188.` },
        { t: "p", text: "Цена после двух изменений равна 1188 рублям." },
      ],
    },
  ],

  commonMistakes: [
    "При умножении дробей приводят их к общему знаменателю. При умножении это не нужно: перемножают числители и знаменатели.",
    "При делении на дробь умножают на ту же дробь, а не на обратную.",
    String.raw`Складывают отдельно числители и отдельно знаменатели: \(\frac12+\frac13\) считают как \(\frac25\). Это неверно.`,
    "Считают, что увеличение на 20% и уменьшение на 20% возвращают исходную цену. Проценты берутся от разных величин.",
    "Путают процент от числа и число по его проценту: в первом случае умножают, во втором — делят на дробь.",
    String.raw`Считают, что \(1\%=0{,}1\). На самом деле \(1\%=0{,}01\), ведь процент — сотая доля.`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Основное свойство", String.raw`\(\frac ab=\frac{ak}{bk}\)`],
      ["Равенство дробей", String.raw`\(\frac ab=\frac cd\Leftrightarrow ad=bc\)`],
      ["Сложение и вычитание", String.raw`\(\frac ab\pm\frac cd=\frac{ad\pm bc}{bd}\)`],
      ["Умножение", String.raw`\(\frac ab\cdot\frac cd=\frac{ac}{bd}\)`],
      ["Деление", String.raw`\(\frac ab:\frac cd=\frac{ad}{bc}\)`],
      ["Дробь от числа", String.raw`\(\frac ab\cdot n=\frac{an}{b}\)`],
      ["Десятичная дробь", String.raw`\(0{,}a_1\ldots a_k=\frac{a_1\cdot10^{k-1}+\ldots+a_k}{10^k}\)`],
      ["Процент", String.raw`\(1\%=\frac1{100}=0{,}01\)`],
      ["Процент от числа", String.raw`\(a\cdot\frac p{100}\)`],
      ["Число по проценту", String.raw`\(\frac{a\cdot100}{p}\)`],
      ["Сколько процентов", String.raw`\(\frac ab\cdot100\%\)`],
      ["Изменение на p%", String.raw`\(a\left(1\pm\frac p{100}\right)\)`],
    ],
  },

  cards: [
    {
      id: "frac-card-1",
      front: "Как умножить дробь на дробь?",
      back: String.raw`Перемножить числители и знаменатели: \(\frac ab\cdot\frac cd=\frac{ac}{bd}\).`,
    },
    {
      id: "frac-card-2",
      front: "Как разделить на дробь?",
      back: String.raw`Умножить на обратную дробь: \(\frac ab:\frac cd=\frac ab\cdot\frac dc\).`,
    },
    {
      id: "frac-card-3",
      front: "Как найти число по его проценту?",
      back: "Известную часть умножить на 100 и разделить на число процентов.",
    },
  ],

  related: ["math-comp-arithmetic", "math-numbers-proportions", "math-word-percent"],
};
