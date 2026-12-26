/* ============================================================
   Тема «Степень с рациональным показателем».
   Раздел: Степени и корни (математика).
   ============================================================ */

export default {
  id: "math-pow-transform",

  theory: [
    { t: "h", text: "Определение степени с рациональным показателем" },
    {
      t: "definition",
      term: "Степень с рациональным показателем",
      text: String.raw`Для \(a>0\), целого \(m\) и натурального \(n\ge2\): \(a^{m/n}=\sqrt[n]{a^m}=(\sqrt[n]{a})^m\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{m/n}=\sqrt[n]{a^m}`,
      caption: "Определение рациональной степени",
      variables: String.raw`\(a>0\), \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: String.raw`\(a>0\); знаменатель показателя задаёт степень корня.`,
      example: String.raw`\(8^{2/3}=\sqrt[3]{8^2}=\sqrt[3]{64}=4\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{-m/n}=\frac{1}{\sqrt[n]{a^m}}`,
      caption: "Отрицательный дробный показатель",
      variables: String.raw`\(a>0\), \(m\in\mathbb{N}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Отрицательный показатель означает обратную величину.",
      example: String.raw`\(8^{-2/3}=\frac{1}{\sqrt[3]{8^2}}=\frac14\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{1/n}=\sqrt[n]{a}`,
      caption: "Единичный дробный показатель",
      variables: String.raw`\(a>0\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: String.raw`\(a>0\).`,
      example: String.raw`\(16^{1/4}=\sqrt[4]{16}=2\).`,
    },
    {
      t: "p",
      text: "Основание степени с дробным показателем берут положительным. Это гарантирует, что выражение определено и свойства степеней выполняются без дополнительных оговорок.",
    },
    { t: "h", text: "Свойства степеней с рациональным показателем" },
    {
      t: "formula",
      latex: String.raw`a^r a^s=a^{r+s}`,
      caption: "Произведение степеней",
      variables: String.raw`\(a>0\), \(r,s\in\mathbb{Q}\).`,
      conditions: "При умножении степеней с одинаковым основанием показатели складываются.",
      example: String.raw`\(a^{1/2}a^{1/3}=a^{1/2+1/3}=a^{5/6}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{a^r}{a^s}=a^{r-s}`,
      caption: "Частное степеней",
      variables: String.raw`\(a>0\), \(r,s\in\mathbb{Q}\).`,
      conditions: "При делении показатели вычитаются.",
      example: String.raw`\(\frac{a^{3/4}}{a^{1/4}}=a^{3/4-1/4}=a^{1/2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(a^r)^s=a^{rs}`,
      caption: "Степень степени",
      variables: String.raw`\(a>0\), \(r,s\in\mathbb{Q}\).`,
      conditions: "При возведении степени в степень показатели перемножаются.",
      example: String.raw`\((a^{1/2})^4=a^{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`(ab)^r=a^r b^r`,
      caption: "Степень произведения",
      variables: String.raw`\(a,b>0\), \(r\in\mathbb{Q}\).`,
      conditions: "В степень возводится каждый множитель.",
      example: String.raw`\((4a)^{1/2}=2a^{1/2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\left(\frac ab\right)^r=\frac{a^r}{b^r}`,
      caption: "Степень частного",
      variables: String.raw`\(a,b>0\), \(r\in\mathbb{Q}\).`,
      conditions: "В степень возводятся числитель и знаменатель.",
      example: String.raw`\(\left(\frac{4}{9}\right)^{1/2}=\frac{2}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^0=1`,
      caption: "Нулевой показатель",
      variables: String.raw`\(a>0\).`,
      conditions: "Для положительного основания.",
      example: String.raw`\(5^0=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{-r}=\frac{1}{a^r}`,
      caption: "Отрицательный показатель",
      variables: String.raw`\(a>0\), \(r\in\mathbb{Q}\).`,
      conditions: "Отрицательный показатель переворачивает величину.",
      example: String.raw`\(4^{-1/2}=\frac{1}{\sqrt4}=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sqrt[n]{a^m}=a^{m/n}`,
      caption: "Корень как степень",
      variables: String.raw`\(a>0\), \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Позволяет перейти от корней к степеням.",
      example: String.raw`\(\sqrt[3]{a^2}=a^{2/3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^{m/n}=(\sqrt[n]{a})^m`,
      caption: "Другая форма определения",
      variables: String.raw`\(a>0\), \(m\in\mathbb{Z}\), \(n\in\mathbb{N}\), \(n\ge2\).`,
      conditions: "Сначала извлекаем корень, затем возводим в степень.",
      example: String.raw`\(16^{3/4}=(\sqrt[4]{16})^3=2^3=8\).`,
    },
    {
      t: "theorem",
      title: "Произведение и частное степеней с рациональными показателями",
      statement: String.raw`Для \(a>0\) и рациональных \(r,s\): \(a^r a^s=a^{r+s}\), \(\frac{a^r}{a^s}=a^{r-s}\).`,
      conditions: String.raw`\(a>0\), \(r,s\in\mathbb{Q}\).`,
      proof: [
        { t: "p", text: String.raw`Запишем \(r=\frac mn\), \(s=\frac pq\), где \(m,p\in\mathbb{Z}\), \(n,q\in\mathbb{N}\). Приведём показатели к общему знаменателю \(nq\).` },
        { t: "formula", latex: String.raw`a^r a^s=a^{mq/(nq)}a^{pn/(nq)}=(a^{1/(nq)})^{mq+pn}=a^{(mq+pn)/(nq)}=a^{r+s}.` },
        { t: "p", text: String.raw`Для частного аналогично: \(\frac{a^r}{a^s}=(a^{1/(nq)})^{mq-pn}=a^{r-s}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Степень степени с рациональным показателем",
      statement: String.raw`Для \(a>0\) и рациональных \(r,s\): \((a^r)^s=a^{rs}\).`,
      conditions: String.raw`\(a>0\), \(r,s\in\mathbb{Q}\).`,
      proof: [
        { t: "p", text: String.raw`Пусть \(r=\frac mn\), \(s=\frac pq\). Тогда \(a^r=(a^{1/n})^m\), а возведение в степень \(s\) даёт` },
        { t: "formula", latex: String.raw`(a^r)^s=\left((a^{1/n})^m\right)^{p/q}=(a^{1/n})^{mp/q}=a^{mp/(nq)}=a^{rs}.` },
      ],
    },
    { t: "h", text: "Преобразование выражений со степенями и корнями" },
    {
      t: "olist",
      items: [
        "Переводят корни в степени с дробными показателями.",
        "Приводят показатели к общему знаменателю, если это нужно.",
        "Применяют свойства степеней: сложение, вычитание, умножение показателей.",
        "Возвращаются к корням или степеням с удобным показателем.",
        "Следят за условием a > 0 и допустимыми значениями переменных.",
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Не путайте \(a^{m/n}\) и \(a^{n/m}\): показатель \(m/n\) означает корень \(n\)-й степени из \(a^m\). Например, \(8^{2/3}=4\), а не \(8^{3/2}\).`,
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=x^{1/2}\) и \(y=x^{1/3}\)`,
      options: {
        data: [
          { fn: "x^(1/2)" },
          { fn: "x^(1/3)" },
        ],
        xDomain: [0, 4],
        yDomain: [0, 2],
      },
    },
    {
      t: "p",
      text: "Степени с рациональным показателем связывают степени и корни. Они используются при упрощении иррациональных выражений, в задачах с формулами и при решении показательных уравнений.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Дробный показатель — это способ записать корень через степень.",
    blocks: [
      {
        t: "p",
        text: "Запись a^(m/n) означает: возвести a в степень m, а затем извлечь корень n-й степени. Например, 8^(2/3) = корень 3-й степени из 8² = 4.",
      },
      {
        t: "p",
        text: "После перехода к дробным показателям можно пользоваться обычными свойствами степеней: показатели складываются, вычитаются и перемножаются.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(8^{2/3}\).`,
      steps: [
        {
          text: String.raw`\(8^{2/3}=\sqrt[3]{8^2}\).`,
          why: "По определению степени с рациональным показателем.",
        },
        {
          text: String.raw`\(\sqrt[3]{8^2}=\sqrt[3]{64}=4\).`,
          why: "Вычислили корень.",
        },
      ],
      answer: "4",
    },
    {
      title: "Средний пример",
      statement: String.raw`Упростите \(\frac{a^{5/6}\cdot a^{1/3}}{a^{1/2}}\) при \(a>0\).`,
      steps: [
        {
          text: String.raw`Сложим показатели в числителе: \(5/6+1/3=5/6+2/6=7/6\).`,
          why: "При умножении степеней показатели складываются.",
        },
        {
          text: String.raw`Вычтем показатель знаменателя: \(7/6-1/2=7/6-3/6=4/6=2/3\).`,
          why: "При делении показатели вычитаются.",
        },
        {
          text: String.raw`Получаем \(a^{2/3}\).`,
          why: "Записали результат.",
        },
      ],
      answer: String.raw`\(a^{2/3}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Упростите \(\frac{\sqrt[3]{x^2}\cdot x^{-1/2}}{x^{1/6}}\) при \(x>0\).`,
      steps: [
        {
          text: String.raw`Перейдём к степеням: \(\sqrt[3]{x^2}=x^{2/3}\).`,
          why: "Корень n-й степени — это степень с показателем 1/n.",
        },
        {
          text: String.raw`Сложим показатели в числителе: \(2/3-1/2=4/6-3/6=1/6\).`,
          why: "Степени с одинаковым основанием умножаются сложением показателей.",
        },
        {
          text: String.raw`Вычтем показатель знаменателя: \(1/6-1/6=0\).`,
          why: "При делении показатели вычитаются.",
        },
        {
          text: String.raw`Получаем \(x^0=1\).`,
          why: "Для x > 0 это законно.",
        },
      ],
      answer: "1",
    },
  ],

  problems: [
    {
      id: "pt-1",
      statement: String.raw`Вычислите \(8^{1/3}\).`,
      hints: [
        "Показатель 1/3 означает кубический корень.",
        String.raw`\(\sqrt[3]{8}=2\).`,
      ],
      answer: "2",
      check: ["2"],
      solution: [
        { t: "formula", latex: String.raw`8^{1/3}=\sqrt[3]{8}=2.` },
      ],
    },
    {
      id: "pt-2",
      statement: String.raw`Вычислите \(16^{3/4}\).`,
      hints: [
        String.raw`\(16^{1/4}=2\).`,
        "Возведите 2 в куб.",
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`16^{3/4}=(\sqrt[4]{16})^3=2^3=8.` },
      ],
    },
    {
      id: "pt-3",
      statement: String.raw`Вычислите \(27^{-2/3}\).`,
      hints: [
        "Сначала извлеките кубический корень из 27.",
        String.raw`\(27^{-2/3}=\frac{1}{(\sqrt[3]{27})^2}\).`,
      ],
      answer: String.raw`\(\frac19\)`,
      check: ["1/9"],
      solution: [
        { t: "formula", latex: String.raw`27^{-2/3}=\frac{1}{(\sqrt[3]{27})^2}=\frac{1}{3^2}=\frac19.` },
      ],
    },
    {
      id: "pt-4",
      statement: String.raw`Упростите \(a^{2/3}\cdot a^{1/6}\) при \(a>0\).`,
      hints: [
        "Сложите показатели.",
        String.raw`\(2/3+1/6=4/6+1/6=5/6\).`,
      ],
      answer: String.raw`\(a^{5/6}\)`,
      check: ["a^(5/6)", "a^{5/6}", "a^5/6", "a(5/6)"],
      solution: [
        { t: "formula", latex: String.raw`a^{2/3}\cdot a^{1/6}=a^{2/3+1/6}=a^{5/6}.` },
      ],
    },
    {
      id: "pt-5",
      statement: String.raw`Упростите \(\frac{b^{3/4}}{b^{1/4}}\) при \(b>0\).`,
      hints: [
        "Вычтите показатели.",
        String.raw`\(3/4-1/4=1/2\).`,
      ],
      answer: String.raw`\(b^{1/2}\)`,
      check: ["b^(1/2)", "b^{1/2}", "b^1/2", "sqrt(b)", "√b"],
      solution: [
        { t: "formula", latex: String.raw`\frac{b^{3/4}}{b^{1/4}}=b^{3/4-1/4}=b^{1/2}.` },
      ],
    },
    {
      id: "pt-6",
      statement: String.raw`Упростите \((a^{1/2})^4\) при \(a>0\).`,
      hints: [
        "При возведении степени в степень показатели перемножаются.",
        String.raw`\(\frac12\cdot4=2\).`,
      ],
      answer: String.raw`\(a^2\)`,
      check: ["a^2", "a2"],
      solution: [
        { t: "formula", latex: String.raw`(a^{1/2})^4=a^{2}.` },
      ],
    },
    {
      id: "pt-7",
      statement: String.raw`Упростите \(\sqrt[3]{x^2}\cdot x^{1/3}\) при \(x>0\).`,
      hints: [
        String.raw`\(\sqrt[3]{x^2}=x^{2/3}\).`,
        "Сложите показатели: 2/3 + 1/3.",
      ],
      answer: "x",
      check: ["x"],
      solution: [
        { t: "formula", latex: String.raw`\sqrt[3]{x^2}\cdot x^{1/3}=x^{2/3}\cdot x^{1/3}=x.` },
      ],
    },
    {
      id: "pt-8",
      statement: String.raw`Упростите \(\frac{a^{3/4}\cdot a^{-1/2}}{a^{1/4}}\) при \(a>0\).`,
      hints: [
        "Сложите показатели в числителе: 3/4 − 1/2.",
        String.raw`\(3/4-1/2-1/4=0\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{a^{3/4}\cdot a^{-1/2}}{a^{1/4}}=a^{3/4-1/2-1/4}=a^0=1.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают \(a^{m/n}\) и \(a^{n/m}\). Например, \(8^{2/3}=4\), а не \(8^{3/2}\).`,
    "Забывают условие a > 0 при дробном показателе.",
    String.raw`При возведении степени в степень складывают показатели вместо умножения: \((a^r)^s=a^{rs}\).`,
    String.raw`Неверно переводят корень: \(\sqrt[3]{a^2}=a^{2/3}\), а не \(a^{3/2}\).`,
    String.raw`Считают \(a^{1/2}\) отрицательным числом или забывают, что арифметический корень неотрицателен.`,
    String.raw`При умножении степеней с разными основаниями складывают показатели: \(2^3\cdot3^2\) нельзя заменить на \(6^5\).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Рациональная степень", String.raw`\(a^{m/n}=\sqrt[n]{a^m}\), \(a>0\)`],
      ["Произведение степеней", String.raw`\(a^r a^s=a^{r+s}\)`],
      ["Частное степеней", String.raw`\(\frac{a^r}{a^s}=a^{r-s}\)`],
      ["Степень степени", String.raw`\((a^r)^s=a^{rs}\)`],
      ["Степень произведения", String.raw`\((ab)^r=a^r b^r\)`],
      ["Степень частного", String.raw`\(\left(\frac ab\right)^r=\frac{a^r}{b^r}\)`],
      ["Нулевой показатель", String.raw`\(a^0=1\)`],
      ["Отрицательный показатель", String.raw`\(a^{-r}=\frac1{a^r}\)`],
    ],
  },

  cards: [
    {
      id: "pt-card-1",
      front: "Как определить степень с рациональным показателем?",
      back: "a^(m/n) = корень n-й степени из aᵐ при a > 0.",
    },
    {
      id: "pt-card-2",
      front: "Как умножить степени с одинаковым основанием?",
      back: "Сложить показатели: a^r · a^s = a^(r+s).",
    },
    {
      id: "pt-card-3",
      front: "Как возвести степень в степень?",
      back: "Перемножить показатели: (a^r)^s = a^(rs).",
    },
  ],

  related: ["math-pow-properties", "math-pow-roots", "math-log-def"],
};
