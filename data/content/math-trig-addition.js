/* ============================================================
   Тема «Формулы сложения, двойного и половинного угла».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-addition",

  theory: [
    { t: "h", text: "Формулы сложения" },
    {
      t: "definition",
      term: "Формулы сложения",
      text: "Тождества, выражающие синус, косинус и тангенс суммы или разности двух углов через функции этих углов.",
    },
    {
      t: "formula",
      latex: String.raw`\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta`,
      caption: "Синус суммы",
      variables: String.raw`\(\alpha,\beta\) — любые углы.`,
      conditions: "Формула верна для любых углов.",
      example: String.raw`\(\sin(30^\circ+60^\circ)=\sin30^\circ\cos60^\circ+\cos30^\circ\sin60^\circ=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta`,
      caption: "Синус разности",
      variables: String.raw`\(\alpha,\beta\) — любые углы.`,
      conditions: "Знак между слагаемыми минус.",
      example: String.raw`\(\sin(60^\circ-30^\circ)=\sin30^\circ=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta`,
      caption: "Косинус суммы",
      variables: String.raw`\(\alpha,\beta\) — любые углы.`,
      conditions: "Знак между слагаемыми минус.",
      example: String.raw`\(\cos(60^\circ+30^\circ)=\cos90^\circ=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta`,
      caption: "Косинус разности",
      variables: String.raw`\(\alpha,\beta\) — любые углы.`,
      conditions: "Знак между слагаемыми плюс.",
      example: String.raw`\(\cos(60^\circ-30^\circ)=\cos30^\circ=\frac{\sqrt3}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}`,
      caption: "Тангенс суммы",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: String.raw`\(\cos\alpha\cos\beta\ne0\), \(1-\tan\alpha\tan\beta\ne0\).`,
      example: String.raw`\(\tan(45^\circ+30^\circ)=\frac{1+\frac1{\sqrt3}}{1-\frac1{\sqrt3}}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan(\alpha-\beta)=\frac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}`,
      caption: "Тангенс разности",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: String.raw`\(\cos\alpha\cos\beta\ne0\), \(1+\tan\alpha\tan\beta\ne0\).`,
      example: String.raw`\(\tan(45^\circ-30^\circ)=\frac{1-\frac1{\sqrt3}}{1+\frac1{\sqrt3}}\).`,
    },
    {
      t: "theorem",
      title: "Формулы синуса и косинуса суммы и разности",
      statement: String.raw`Для любых углов \(\alpha,\beta\): \(\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta\), \(\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta\), \(\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta\), \(\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta\).`,
      conditions: String.raw`\(\alpha,\beta\) — любые углы.`,
      proof: [
        { t: "p", text: String.raw`Возьмём на единичной окружности точки \(A(\cos\alpha;\sin\alpha)\) и \(B(\cos\beta;\sin\beta)\). Угол между радиусами \(OA\) и \(OB\) равен \(\alpha-\beta\).` },
        { t: "p", text: String.raw`По теореме косинусов в треугольнике \(AOB\): \(AB^2=2-2\cos(\alpha-\beta)\).` },
        { t: "p", text: String.raw`По формуле расстояния: \(AB^2=(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)\).` },
        { t: "formula", latex: String.raw`\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta.` },
        { t: "p", text: String.raw`Заменяя \(\beta\) на \(-\beta\), получаем формулу для \(\cos(\alpha+\beta)\).` },
        { t: "p", text: String.raw`Далее \(\sin(\alpha+\beta)=\cos\left(\frac\pi2-\alpha-\beta\right)=\cos\left((\frac\pi2-\alpha)-\beta\right)=\sin\alpha\cos\beta+\cos\alpha\sin\beta\). Синус разности получается заменой \(\beta\) на \(-\beta\).` },
      ],
    },
    { t: "h", text: "Формулы двойного угла" },
    {
      t: "formula",
      latex: String.raw`\sin2\alpha=2\sin\alpha\cos\alpha`,
      caption: "Синус двойного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Получается из формулы синуса суммы при β = α.",
      example: String.raw`\(\sin60^\circ=2\sin30^\circ\cos30^\circ=2\cdot\frac12\cdot\frac{\sqrt3}{2}=\frac{\sqrt3}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos2\alpha=\cos^2\alpha-\sin^2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha`,
      caption: "Косинус двойного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Три равносильные формы.",
      example: String.raw`\(\cos60^\circ=1-2\sin^230^\circ=1-\frac12=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}`,
      caption: "Тангенс двойного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne0\), \(1-\tan^2\alpha\ne0\).`,
      example: String.raw`\(\tan60^\circ=\frac{2\tan30^\circ}{1-\tan^230^\circ}=\frac{2/\sqrt3}{1-1/3}=\sqrt3\).`,
    },
    {
      t: "theorem",
      title: "Формулы двойного угла",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin2\alpha=2\sin\alpha\cos\alpha\), \(\cos2\alpha=\cos^2\alpha-\sin^2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha\).`,
      conditions: String.raw`\(\alpha\) — любой угол.`,
      proof: [
        { t: "p", text: String.raw`Положим \(\beta=\alpha\) в формулах сложения:` },
        { t: "formula", latex: String.raw`\sin(\alpha+\alpha)=\sin\alpha\cos\alpha+\cos\alpha\sin\alpha=2\sin\alpha\cos\alpha.` },
        { t: "formula", latex: String.raw`\cos(\alpha+\alpha)=\cos^2\alpha-\sin^2\alpha.` },
        { t: "p", text: String.raw`Заменяя \(\sin^2\alpha\) на \(1-\cos^2\alpha\) или \(\cos^2\alpha\) на \(1-\sin^2\alpha\), получаем две другие формы косинуса двойного угла.` },
      ],
    },
    { t: "h", text: "Формулы половинного угла" },
    {
      t: "formula",
      latex: String.raw`\sin^2\frac{\alpha}{2}=\frac{1-\cos\alpha}{2}`,
      caption: "Квадрат синуса половинного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`Следует из формулы \(1-\cos2x=2\sin^2x\) при x = α/2.`,
      example: String.raw`\(\sin^230^\circ=\frac{1-\cos60^\circ}{2}=\frac{1-\frac12}{2}=\frac14\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos^2\frac{\alpha}{2}=\frac{1+\cos\alpha}{2}`,
      caption: "Квадрат косинуса половинного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`Следует из формулы \(1+\cos2x=2\cos^2x\) при x = α/2.`,
      example: String.raw`\(\cos^230^\circ=\frac{1+\cos60^\circ}{2}=\frac{1+\frac12}{2}=\frac34\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\frac{\alpha}{2}=\frac{\sin\alpha}{1+\cos\alpha}=\frac{1-\cos\alpha}{\sin\alpha}`,
      caption: "Тангенс половинного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Первая форма требует cos α ≠ −1, вторая — sin α ≠ 0.",
      example: String.raw`\(\tan30^\circ=\frac{1-\cos60^\circ}{\sin60^\circ}=\frac{1/2}{\sqrt3/2}=\frac1{\sqrt3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\frac{\alpha}{2}=\pm\sqrt{\frac{1-\cos\alpha}{1+\cos\alpha}}`,
      caption: "Тангенс половинного угла через корень",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne-1\); знак выбирается по четверти, в которой находится \(\alpha/2\).`,
      example: String.raw`При \(\alpha\in(0^\circ;180^\circ)\): \(\tan\frac\alpha2>0\).`,
    },
    {
      t: "theorem",
      title: "Формулы половинного угла",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin^2\frac\alpha2=\frac{1-\cos\alpha}{2}\), \(\cos^2\frac\alpha2=\frac{1+\cos\alpha}{2}\). При допустимых значениях \(\tan\frac\alpha2=\frac{\sin\alpha}{1+\cos\alpha}=\frac{1-\cos\alpha}{\sin\alpha}\).`,
      conditions: "Для тангенса — условия из знаменателей.",
      proof: [
        { t: "p", text: String.raw`В формуле \(\cos2x=1-2\sin^2x\) положим \(x=\alpha/2\):` },
        { t: "formula", latex: String.raw`1-\cos\alpha=2\sin^2\frac\alpha2.` },
        { t: "p", text: String.raw`Аналогично из \(\cos2x=2\cos^2x-1\) получаем \(1+\cos\alpha=2\cos^2\frac\alpha2\).` },
        { t: "p", text: String.raw`Для тангенса: \(\tan\frac\alpha2=\frac{\sin(\alpha/2)}{\cos(\alpha/2)}=\frac{2\sin(\alpha/2)\cos(\alpha/2)}{2\cos^2(\alpha/2)}=\frac{\sin\alpha}{1+\cos\alpha}\).` },
        { t: "p", text: String.raw`Вторая форма получается умножением числителя и знаменателя на \(1-\cos\alpha\).` },
      ],
    },
    {
      t: "theorem",
      title: "Тангенс суммы и двойного угла",
      statement: String.raw`При допустимых значениях: \(\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}\) и \(\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}\).`,
      conditions: String.raw`\(\cos\alpha\ne0\), \(\cos\beta\ne0\); знаменатели не равны нулю.`,
      proof: [
        { t: "p", text: String.raw`Разделим числитель и знаменатель \(\frac{\sin(\alpha+\beta)}{\cos(\alpha+\beta)}\) на \(\cos\alpha\cos\beta\).` },
        { t: "formula", latex: String.raw`\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}.` },
        { t: "p", text: String.raw`Полагая \(\beta=\alpha\), получаем формулу двойного угла.` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`При извлечении корня в формуле половинного угла нужно выбирать знак по четверти, в которой находится \(\alpha/2\). Формулы с \(2\cos^2\alpha-1\) и \(1-2\sin^2\alpha\) равносильны, но удобны в разных случаях.`,
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=\sin x\) и \(y=\sin2x\)`,
      options: {
        data: [
          { fn: "sin(x)" },
          { fn: "sin(2*x)" },
        ],
        xDomain: [-6.28, 6.28],
        yDomain: [-1.2, 1.2],
      },
    },
    {
      t: "p",
      text: "Формулы сложения, двойного и половинного угла используются для вычисления значений, упрощения выражений, решения тригонометрических уравнений и доказательства тождеств. Они связаны с формулами приведения и основным тригонометрическим тождеством.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Формулы сложения — это способ раскрыть синус и косинус суммы или разности углов.",
    blocks: [
      {
        t: "p",
        text: "Синус суммы: sin(α+β) = sinα cosβ + cosα sinβ. Косинус суммы: cos(α+β) = cosα cosβ − sinα sinβ. В косинусе знак меняется на противоположный.",
      },
      {
        t: "p",
        text: "Если α = β, получаются формулы двойного угла. Из них же выражают квадраты синуса и косинуса половинного угла.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\sin75^\circ\).`,
      steps: [
        {
          text: String.raw`\(\sin75^\circ=\sin(45^\circ+30^\circ)\).`,
          why: "Представили угол суммой табличных углов.",
        },
        {
          text: String.raw`\(\sin45^\circ\cos30^\circ+\cos45^\circ\sin30^\circ\).`,
          why: "Формула синуса суммы.",
        },
        {
          text: String.raw`\(\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}\).`,
          why: "Подставили табличные значения.",
        },
      ],
      answer: String.raw`\(\frac{\sqrt6+\sqrt2}{4}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Дано \(\sin\alpha=\frac35\), угол \(\alpha\) в I четверти. Найдите \(\sin2\alpha\).`,
      steps: [
        {
          text: String.raw`Найдём \(\cos\alpha=\sqrt{1-\frac{9}{25}}=\frac45\).`,
          why: "Основное тригонометрическое тождество; в I четверти косинус положителен.",
        },
        {
          text: String.raw`\(\sin2\alpha=2\sin\alpha\cos\alpha\).`,
          why: "Формула синуса двойного угла.",
        },
        {
          text: String.raw`\(\sin2\alpha=2\cdot\frac35\cdot\frac45=\frac{24}{25}\).`,
          why: "Подставили значения.",
        },
      ],
      answer: String.raw`\(\frac{24}{25}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Упростите \(\frac{1-\cos2\alpha}{\sin2\alpha}\) при \(\sin2\alpha\ne0\).`,
      steps: [
        {
          text: String.raw`\(1-\cos2\alpha=2\sin^2\alpha\).`,
          why: "Формула половинного угла для квадрата синуса.",
        },
        {
          text: String.raw`\(\sin2\alpha=2\sin\alpha\cos\alpha\).`,
          why: "Формула синуса двойного угла.",
        },
        {
          text: String.raw`\(\frac{2\sin^2\alpha}{2\sin\alpha\cos\alpha}=\tan\alpha\).`,
          why: "Сократили на 2sinα при условии sin2α ≠ 0.",
        },
      ],
      answer: String.raw`\(\tan\alpha\)`,
    },
  ],

  problems: [
    {
      id: "tra-1",
      statement: String.raw`Вычислите \(\cos15^\circ\).`,
      hints: [
        String.raw`\(15^\circ=45^\circ-30^\circ\).`,
        "Примените формулу косинуса разности.",
      ],
      answer: String.raw`\(\frac{\sqrt6+\sqrt2}{4}\)`,
      check: ["(sqrt(6)+sqrt(2))/4", "(√6+√2)/4", "(sqrt6+sqrt2)/4"],
      solution: [
        { t: "formula", latex: String.raw`\cos15^\circ=\cos(45^\circ-30^\circ)=\cos45^\circ\cos30^\circ+\sin45^\circ\sin30^\circ=\frac{\sqrt6+\sqrt2}{4}.` },
      ],
    },
    {
      id: "tra-2",
      statement: String.raw`Вычислите \(\tan15^\circ\).`,
      hints: [
        String.raw`\(15^\circ=45^\circ-30^\circ\).`,
        String.raw`\(\tan15^\circ=\frac{1-\frac1{\sqrt3}}{1+\frac1{\sqrt3}}\).`,
      ],
      answer: String.raw`\(2-\sqrt3\)`,
      check: ["2-sqrt(3)", "2-√3", "2-sqrt3"],
      solution: [
        { t: "formula", latex: String.raw`\tan15^\circ=\frac{\tan45^\circ-\tan30^\circ}{1+\tan45^\circ\tan30^\circ}=\frac{1-\frac1{\sqrt3}}{1+\frac1{\sqrt3}}=2-\sqrt3.` },
      ],
    },
    {
      id: "tra-3",
      statement: String.raw`Дано \(\sin\alpha=\frac35\), \(\alpha\) в I четверти. Найдите \(\cos2\alpha\).`,
      hints: [
        String.raw`\(\cos2\alpha=1-2\sin^2\alpha\).`,
        String.raw`\(1-2\cdot\frac9{25}=\frac7{25}\).`,
      ],
      answer: String.raw`\(\frac7{25}\)`,
      check: ["7/25", "0.28", "0,28"],
      solution: [
        { t: "formula", latex: String.raw`\cos2\alpha=1-2\sin^2\alpha=1-\frac{18}{25}=\frac7{25}.` },
      ],
    },
    {
      id: "tra-4",
      statement: String.raw`Дано \(\tan\alpha=\frac12\). Найдите \(\tan2\alpha\).`,
      hints: [
        String.raw`\(\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}\).`,
        String.raw`\(\frac{2\cdot\frac12}{1-\frac14}\).`,
      ],
      answer: String.raw`\(\frac43\)`,
      check: ["4/3"],
      solution: [
        { t: "formula", latex: String.raw`\tan2\alpha=\frac{2\cdot\frac12}{1-\frac14}=\frac1{3/4}=\frac43.` },
      ],
    },
    {
      id: "tra-5",
      statement: String.raw`Найдите \(\sin^2\frac{\alpha}{2}\), если \(\cos\alpha=\frac13\).`,
      hints: [
        String.raw`\(\sin^2\frac{\alpha}{2}=\frac{1-\cos\alpha}{2}\).`,
        String.raw`\(\frac{1-\frac13}{2}=\frac13\).`,
      ],
      answer: String.raw`\(\frac13\)`,
      check: ["1/3"],
      solution: [
        { t: "formula", latex: String.raw`\sin^2\frac{\alpha}{2}=\frac{1-\cos\alpha}{2}=\frac{1-\frac13}{2}=\frac13.` },
      ],
    },
    {
      id: "tra-6",
      statement: String.raw`Упростите \(\sin(\alpha+\beta)+\sin(\alpha-\beta)\).`,
      hints: [
        "Раскройте обе формулы.",
        "Сложите результаты.",
      ],
      answer: String.raw`\(2\sin\alpha\cos\beta\)`,
      check: ["2sin a cos b", "2sinαcosβ", "2 sin a cos b", "2sinacosb"],
      solution: [
        { t: "formula", latex: String.raw`\sin(\alpha+\beta)+\sin(\alpha-\beta)=2\sin\alpha\cos\beta.` },
      ],
    },
    {
      id: "tra-7",
      statement: String.raw`Упростите \(\cos(\alpha+\beta)+\cos(\alpha-\beta)\).`,
      hints: [
        "Раскройте формулы косинуса суммы и разности.",
        "Сложите результаты.",
      ],
      answer: String.raw`\(2\cos\alpha\cos\beta\)`,
      check: ["2cos a cos b", "2cosαcosβ", "2 cos a cos b", "2cosacosb"],
      solution: [
        { t: "formula", latex: String.raw`\cos(\alpha+\beta)+\cos(\alpha-\beta)=2\cos\alpha\cos\beta.` },
      ],
    },
    {
      id: "tra-8",
      statement: String.raw`Упростите \(\frac{\sin2\alpha}{1+\cos2\alpha}\) при \(\cos\alpha\ne0\).`,
      hints: [
        String.raw`\(\sin2\alpha=2\sin\alpha\cos\alpha\).`,
        String.raw`\(1+\cos2\alpha=2\cos^2\alpha\).`,
      ],
      answer: String.raw`\(\tan\alpha\)`,
      check: ["tan a", "tanα", "tga", "tgα", "tan a"],
      solution: [
        { t: "formula", latex: String.raw`\frac{\sin2\alpha}{1+\cos2\alpha}=\frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}=\tan\alpha.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают знаки: в косинусе суммы ставится минус, а в синусе суммы — плюс.`,
    String.raw`Считают \(\sin2\alpha=2\sin\alpha\), забывая множитель \(\cos\alpha\).`,
    String.raw`Путают половинные формулы: \(\sin^2\frac\alpha2=\frac{1-\cos\alpha}{2}\), \(\cos^2\frac\alpha2=\frac{1+\cos\alpha}{2}\).`,
    "При извлечении корня в формуле половинного угла забывают знак ± и четверть.",
    String.raw`Применяют \(\tan(\alpha+\beta)\) без условий: тангенсы должны существовать, а знаменатель не равен нулю.`,
    String.raw`Путают три формы \(\cos2\alpha\) и подставляют неверную.`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Формула", "Запись"],
    rows: [
      ["Синус суммы", String.raw`\(\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta\)`],
      ["Синус разности", String.raw`\(\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta\)`],
      ["Косинус суммы", String.raw`\(\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta\)`],
      ["Косинус разности", String.raw`\(\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta\)`],
      ["Синус двойного", String.raw`\(\sin2\alpha=2\sin\alpha\cos\alpha\)`],
      ["Косинус двойного", String.raw`\(\cos2\alpha=\cos^2\alpha-\sin^2\alpha\)`],
      ["Тангенс суммы", String.raw`\(\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}\)`],
      ["Тангенс половинного", String.raw`\(\tan\frac\alpha2=\frac{\sin\alpha}{1+\cos\alpha}\)`],
    ],
  },

  cards: [
    {
      id: "tra-card-1",
      front: "Формула синуса суммы?",
      back: "sin(α + β) = sin α cos β + cos α sin β.",
    },
    {
      id: "tra-card-2",
      front: "Формула косинуса двойного угла?",
      back: "cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α.",
    },
    {
      id: "tra-card-3",
      front: "Формула синуса двойного угла?",
      back: "sin 2α = 2 sin α cos α.",
    },
  ],

  related: ["math-trig-identity", "math-trig-reduction", "math-trig-sum-product"],
};
