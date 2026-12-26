/* ============================================================
   Тема «Формулы суммы и произведения».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-sum-product",

  theory: [
    { t: "h", text: "Сумма и разность синусов" },
    {
      t: "definition",
      term: "Формулы суммы и произведения",
      text: "Тождества, позволяющие переходить от суммы или разности синусов и косинусов к произведению и наоборот.",
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha+\sin\beta=2\sin\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}`,
      caption: "Сумма синусов",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Сумма двух синусов равна удвоенному произведению синуса полусуммы на косинус полуразности.",
      example: String.raw`\(\sin75^\circ+\sin15^\circ=2\sin45^\circ\cos30^\circ=\frac{\sqrt6}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha-\sin\beta=2\cos\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}`,
      caption: "Разность синусов",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Второй множитель — синус полуразности.",
      example: String.raw`\(\sin75^\circ-\sin15^\circ=2\cos45^\circ\sin30^\circ=\frac{\sqrt2}{2}\).`,
    },
    { t: "h", text: "Сумма и разность косинусов" },
    {
      t: "formula",
      latex: String.raw`\cos\alpha+\cos\beta=2\cos\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}`,
      caption: "Сумма косинусов",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Произведение двух косинусов.",
      example: String.raw`\(\cos75^\circ+\cos15^\circ=2\cos45^\circ\cos30^\circ=\frac{\sqrt6}{2}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\alpha-\cos\beta=-2\sin\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}`,
      caption: "Разность косинусов",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Перед произведением стоит минус.",
      example: String.raw`\(\cos15^\circ-\cos75^\circ=-2\sin45^\circ\sin(-30^\circ)=\frac{\sqrt2}{2}\).`,
    },
    { t: "h", text: "Произведение в сумму" },
    {
      t: "formula",
      latex: String.raw`\sin\alpha\cos\beta=\frac12(\sin(\alpha+\beta)+\sin(\alpha-\beta))`,
      caption: "Синус на косинус",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Произведение синуса и косинуса.",
      example: String.raw`\(\sin45^\circ\cos15^\circ=\frac12(\sin60^\circ+\sin30^\circ)=\frac{\sqrt3+1}{4}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\alpha\sin\beta=\frac12(\sin(\alpha+\beta)-\sin(\alpha-\beta))`,
      caption: "Косинус на синус",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Во втором слагаемом стоит минус.",
      example: String.raw`\(\cos45^\circ\sin15^\circ=\frac12(\sin60^\circ-\sin30^\circ)=\frac{\sqrt3-1}{4}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\alpha\cos\beta=\frac12(\cos(\alpha+\beta)+\cos(\alpha-\beta))`,
      caption: "Косинус на косинус",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Сумма косинусов.",
      example: String.raw`\(\cos75^\circ\cos15^\circ=\frac12(\cos90^\circ+\cos60^\circ)=\frac14\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha\sin\beta=\frac12(\cos(\alpha-\beta)-\cos(\alpha+\beta))`,
      caption: "Синус на синус",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Разность косинусов с обратным порядком.",
      example: String.raw`\(\sin75^\circ\sin15^\circ=\frac12(\cos60^\circ-\cos90^\circ)=\frac14\).`,
    },
    { t: "h", text: "Обратные формы" },
    {
      t: "formula",
      latex: String.raw`\sin(\alpha+\beta)+\sin(\alpha-\beta)=2\sin\alpha\cos\beta`,
      caption: "Сумма синусов α ± β",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Следствие формулы произведения в сумму.",
      example: String.raw`\(\sin60^\circ+\sin30^\circ=2\sin45^\circ\cos15^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(\alpha+\beta)-\sin(\alpha-\beta)=2\cos\alpha\sin\beta`,
      caption: "Разность синусов α ± β",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Следствие формулы произведения в сумму.",
      example: String.raw`\(\sin60^\circ-\sin30^\circ=2\cos45^\circ\sin15^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos(\alpha+\beta)+\cos(\alpha-\beta)=2\cos\alpha\cos\beta`,
      caption: "Сумма косинусов α ± β",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Следствие формулы произведения в сумму.",
      example: String.raw`\(\cos60^\circ+\cos30^\circ=2\cos45^\circ\cos15^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos(\alpha-\beta)-\cos(\alpha+\beta)=2\sin\alpha\sin\beta`,
      caption: "Разность косинусов α ± β",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Следствие формулы произведения в сумму.",
      example: String.raw`\(\cos30^\circ-\cos60^\circ=2\sin45^\circ\sin15^\circ\).`,
    },
    {
      t: "theorem",
      title: "Сумма и разность синусов",
      statement: String.raw`Для любых углов \(\alpha,\beta\): \(\sin\alpha+\sin\beta=2\sin\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}\) и \(\sin\alpha-\sin\beta=2\cos\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}\).`,
      conditions: String.raw`\(\alpha,\beta\) — любые углы.`,
      proof: [
        { t: "p", text: String.raw`Обозначим \(A=\frac{\alpha+\beta}{2}\), \(B=\frac{\alpha-\beta}{2}\). Тогда \(\alpha=A+B\), \(\beta=A-B\).` },
        { t: "formula", latex: String.raw`\sin\alpha+\sin\beta=\sin(A+B)+\sin(A-B)=2\sin A\cos B.` },
        { t: "formula", latex: String.raw`\sin\alpha-\sin\beta=\sin(A+B)-\sin(A-B)=2\cos A\sin B.` },
        { t: "p", text: String.raw`Возвращаясь к \(\alpha,\beta\), получаем формулы.` },
      ],
    },
    {
      t: "theorem",
      title: "Сумма и разность косинусов",
      statement: String.raw`Для любых углов \(\alpha,\beta\): \(\cos\alpha+\cos\beta=2\cos\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}\) и \(\cos\alpha-\cos\beta=-2\sin\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}\).`,
      conditions: String.raw`\(\alpha,\beta\) — любые углы.`,
      proof: [
        { t: "p", text: String.raw`Снова \(A=\frac{\alpha+\beta}{2}\), \(B=\frac{\alpha-\beta}{2}\), \(\alpha=A+B\), \(\beta=A-B\).` },
        { t: "formula", latex: String.raw`\cos\alpha+\cos\beta=\cos(A+B)+\cos(A-B)=2\cos A\cos B.` },
        { t: "formula", latex: String.raw`\cos\alpha-\cos\beta=\cos(A+B)-\cos(A-B)=-2\sin A\sin B.` },
      ],
    },
    {
      t: "theorem",
      title: "Произведение в сумму",
      statement: String.raw`Для любых углов \(\alpha,\beta\): \(\sin\alpha\cos\beta=\frac12(\sin(\alpha+\beta)+\sin(\alpha-\beta))\), \(\cos\alpha\sin\beta=\frac12(\sin(\alpha+\beta)-\sin(\alpha-\beta))\), \(\cos\alpha\cos\beta=\frac12(\cos(\alpha+\beta)+\cos(\alpha-\beta))\), \(\sin\alpha\sin\beta=\frac12(\cos(\alpha-\beta)-\cos(\alpha+\beta))\).`,
      conditions: String.raw`\(\alpha,\beta\) — любые углы.`,
      proof: [
        { t: "p", text: String.raw`Сложим и вычтем формулы синуса суммы и разности:` },
        { t: "formula", latex: String.raw`\sin(\alpha+\beta)+\sin(\alpha-\beta)=2\sin\alpha\cos\beta.` },
        { t: "formula", latex: String.raw`\sin(\alpha+\beta)-\sin(\alpha-\beta)=2\cos\alpha\sin\beta.` },
        { t: "p", text: String.raw`Аналогично для косинусов:` },
        { t: "formula", latex: String.raw`\cos(\alpha+\beta)+\cos(\alpha-\beta)=2\cos\alpha\cos\beta,` },
        { t: "formula", latex: String.raw`\cos(\alpha-\beta)-\cos(\alpha+\beta)=2\sin\alpha\sin\beta.` },
      ],
    },
    {
      t: "svg",
      title: "Сумма → произведение и произведение → сумма",
      caption: "Сумма синусов превращается в произведение синуса полусуммы на косинус полуразности, а произведение синуса на косинус — в сумму синусов.",
      svg: String.raw`<svg viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Переходы между суммой и произведением">
  <rect class="flow-box" x="30" y="35" width="220" height="50" rx="12"/>
  <rect class="flow-box" x="330" y="35" width="240" height="50" rx="12"/>
  <rect class="flow-box" x="30" y="135" width="220" height="50" rx="12"/>
  <rect class="flow-box flow-box-result" x="330" y="135" width="240" height="50" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="14" text-anchor="middle">
    <text x="140" y="65">sin α + sin β</text>
    <text x="450" y="65">2 sin((α+β)/2) cos((α−β)/2)</text>
    <text x="140" y="165">sin α · cos β</text>
    <text x="450" y="165">1/2 (sin(α+β) + sin(α−β))</text>
  </g>
  <g class="flow-arrow">
    <line x1="255" y1="60" x2="318" y2="60"/>
    <line x1="255" y1="160" x2="318" y2="160"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="330,60 316,54 316,66"/>
    <polygon points="330,160 316,154 316,166"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Формулы суммы и произведения используются для упрощения выражений, вычисления значений, решения уравнений и доказательства тождеств. Они особенно удобны, когда нужно перейти от суммы к произведению или определить знак выражения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Сумму синусов можно превратить в произведение, а произведение — в сумму.",
    blocks: [
      {
        t: "p",
        text: "Сумма синусов: sin α + sin β = 2 sin((α+β)/2) cos((α−β)/2). Полусумма и полуразность углов — ключ к формуле.",
      },
      {
        t: "p",
        text: "Произведение: sin α cos β = 1/2 (sin(α+β) + sin(α−β)). Знаки в формулах зависят от того, какие функции перемножаются или складываются.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вычислите \(\sin75^\circ+\sin15^\circ\).`,
      steps: [
        {
          text: "Полусумма углов: (75° + 15°)/2 = 45°; полуразность: (75° − 15°)/2 = 30°.",
          why: "Формула суммы синусов.",
        },
        {
          text: String.raw`\(\sin75^\circ+\sin15^\circ=2\sin45^\circ\cos30^\circ\).`,
          why: "Применили формулу.",
        },
        {
          text: String.raw`\(2\cdot\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}=\frac{\sqrt6}{2}\).`,
          why: "Подставили табличные значения.",
        },
      ],
      answer: String.raw`\(\frac{\sqrt6}{2}\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\cos15^\circ-\cos75^\circ\).`,
      steps: [
        {
          text: "Полусумма: 45°, полуразность: (15° − 75°)/2 = −30°.",
          why: "Формула разности косинусов.",
        },
        {
          text: String.raw`\(\cos15^\circ-\cos75^\circ=-2\sin45^\circ\sin(-30^\circ)\).`,
          why: "Применили формулу.",
        },
        {
          text: String.raw`\(-2\cdot\frac{\sqrt2}{2}\cdot\left(-\frac12\right)=\frac{\sqrt2}{2}\).`,
          why: "Учли знак синуса отрицательного угла.",
        },
      ],
      answer: String.raw`\(\frac{\sqrt2}{2}\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Упростите \(\frac{\sin\alpha+\sin\beta}{\cos\alpha+\cos\beta}\) при допустимых значениях.`,
      steps: [
        {
          text: String.raw`\(\sin\alpha+\sin\beta=2\sin\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}\).`,
          why: "Сумма синусов.",
        },
        {
          text: String.raw`\(\cos\alpha+\cos\beta=2\cos\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}\).`,
          why: "Сумма косинусов.",
        },
        {
          text: String.raw`Сокращаем на \(2\cos\frac{\alpha-\beta}{2}\): получаем \(\frac{\sin\frac{\alpha+\beta}{2}}{\cos\frac{\alpha+\beta}{2}}=\tan\frac{\alpha+\beta}{2}\).`,
          why: "При допустимых значениях знаменатель не равен нулю.",
        },
      ],
      answer: String.raw`\(\tan\frac{\alpha+\beta}{2}\)`,
    },
  ],

  problems: [
    {
      id: "tsp-1",
      statement: String.raw`Вычислите \(\sin75^\circ+\sin15^\circ\).`,
      hints: [
        "Примените сумму синусов.",
        String.raw`Полусумма 45°, полуразность 30°.`,
      ],
      answer: String.raw`\(\frac{\sqrt6}{2}\)`,
      check: ["sqrt(6)/2", "√6/2", "sqrt6/2"],
      solution: [
        { t: "formula", latex: String.raw`\sin75^\circ+\sin15^\circ=2\sin45^\circ\cos30^\circ=\frac{\sqrt6}{2}.` },
      ],
    },
    {
      id: "tsp-2",
      statement: String.raw`Вычислите \(\cos15^\circ-\cos75^\circ\).`,
      hints: [
        "Примените разность косинусов.",
        String.raw`Полуразность равна \(-30^\circ\).`,
      ],
      answer: String.raw`\(\frac{\sqrt2}{2}\)`,
      check: ["sqrt(2)/2", "√2/2", "sqrt2/2"],
      solution: [
        { t: "formula", latex: String.raw`\cos15^\circ-\cos75^\circ=-2\sin45^\circ\sin(-30^\circ)=\frac{\sqrt2}{2}.` },
      ],
    },
    {
      id: "tsp-3",
      statement: String.raw`Вычислите \(\sin75^\circ-\sin15^\circ\).`,
      hints: [
        "Разность синусов.",
        String.raw`\(2\cos45^\circ\sin30^\circ\).`,
      ],
      answer: String.raw`\(\frac{\sqrt2}{2}\)`,
      check: ["sqrt(2)/2", "√2/2", "sqrt2/2"],
      solution: [
        { t: "formula", latex: String.raw`\sin75^\circ-\sin15^\circ=2\cos45^\circ\sin30^\circ=\frac{\sqrt2}{2}.` },
      ],
    },
    {
      id: "tsp-4",
      statement: String.raw`Вычислите \(\sin45^\circ\cos15^\circ\).`,
      hints: [
        "Произведение синуса на косинус.",
        String.raw`\(\frac12(\sin60^\circ+\sin30^\circ)\).`,
      ],
      answer: String.raw`\(\frac{\sqrt3+1}{4}\)`,
      check: ["(sqrt(3)+1)/4", "(√3+1)/4", "(sqrt3+1)/4"],
      solution: [
        { t: "formula", latex: String.raw`\sin45^\circ\cos15^\circ=\frac12(\sin60^\circ+\sin30^\circ)=\frac{\sqrt3+1}{4}.` },
      ],
    },
    {
      id: "tsp-5",
      statement: String.raw`Вычислите \(\cos75^\circ\cos15^\circ\).`,
      hints: [
        "Произведение косинусов.",
        String.raw`\(\frac12(\cos90^\circ+\cos60^\circ)\).`,
      ],
      answer: String.raw`\(\frac14\)`,
      check: ["1/4", "0.25", "0,25"],
      solution: [
        { t: "formula", latex: String.raw`\cos75^\circ\cos15^\circ=\frac12(\cos90^\circ+\cos60^\circ)=\frac14.` },
      ],
    },
    {
      id: "tsp-6",
      statement: String.raw`Упростите \(\sin\alpha+\sin3\alpha\).`,
      hints: [
        "Сумма синусов.",
        String.raw`\(2\sin2\alpha\cos\alpha\).`,
      ],
      answer: String.raw`\(2\sin2\alpha\cos\alpha\)`,
      check: ["2sin2a cosa", "2sin2αcosα", "2 sin2a cos a", "2sin2a*cosa", "2sin2αcosα"],
      solution: [
        { t: "formula", latex: String.raw`\sin\alpha+\sin3\alpha=2\sin2\alpha\cos\alpha.` },
      ],
    },
    {
      id: "tsp-7",
      statement: String.raw`Упростите \(\cos\alpha-\cos3\alpha\).`,
      hints: [
        "Разность косинусов.",
        String.raw`\(-2\sin2\alpha\sin(-\alpha)=2\sin2\alpha\sin\alpha\).`,
      ],
      answer: String.raw`\(2\sin2\alpha\sin\alpha\)`,
      check: ["2sin2a sina", "2sin2αsinα", "2 sin2a sin a", "2sin2a*sina", "2sin2αsinα"],
      solution: [
        { t: "formula", latex: String.raw`\cos\alpha-\cos3\alpha=-2\sin2\alpha\sin(-\alpha)=2\sin2\alpha\sin\alpha.` },
      ],
    },
    {
      id: "tsp-8",
      statement: String.raw`Вычислите \(\frac{\sin70^\circ+\sin20^\circ}{\cos70^\circ+\cos20^\circ}\).`,
      hints: [
        "Примените суммы синусов и косинусов.",
        "Получится tan 45°.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{\sin70^\circ+\sin20^\circ}{\cos70^\circ+\cos20^\circ}=\frac{2\sin45^\circ\cos25^\circ}{2\cos45^\circ\cos25^\circ}=\tan45^\circ=1.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Путают знак в разности косинусов: \(\cos\alpha-\cos\beta=-2\sin\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}\).`,
    String.raw`Считают \(\sin\alpha+\sin\beta=\sin(\alpha+\beta)\). Это неверно.`,
    "В формулах произведения в сумму теряют множитель 1/2.",
    String.raw`Путают \(\sin\alpha\cos\beta\) и \(\cos\alpha\sin\beta\): во втором случае во втором слагаемом минус.`,
    "Забывают разделить углы на 2 в суммах и разностях.",
    "Не проверяют область допустимых значений при делении на сумму косинусов.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Формула", "Запись"],
    rows: [
      ["Сумма синусов", String.raw`\(\sin\alpha+\sin\beta=2\sin\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}\)`],
      ["Разность синусов", String.raw`\(\sin\alpha-\sin\beta=2\cos\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}\)`],
      ["Сумма косинусов", String.raw`\(\cos\alpha+\cos\beta=2\cos\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}\)`],
      ["Разность косинусов", String.raw`\(\cos\alpha-\cos\beta=-2\sin\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}\)`],
      ["Синус на косинус", String.raw`\(\sin\alpha\cos\beta=\frac12(\sin(\alpha+\beta)+\sin(\alpha-\beta))\)`],
      ["Косинус на синус", String.raw`\(\cos\alpha\sin\beta=\frac12(\sin(\alpha+\beta)-\sin(\alpha-\beta))\)`],
      ["Косинус на косинус", String.raw`\(\cos\alpha\cos\beta=\frac12(\cos(\alpha+\beta)+\cos(\alpha-\beta))\)`],
      ["Синус на синус", String.raw`\(\sin\alpha\sin\beta=\frac12(\cos(\alpha-\beta)-\cos(\alpha+\beta))\)`],
    ],
  },

  cards: [
    {
      id: "tsp-card-1",
      front: "Сумма синусов?",
      back: "sin α + sin β = 2 sin((α+β)/2) cos((α−β)/2).",
    },
    {
      id: "tsp-card-2",
      front: "Разность косинусов?",
      back: "cos α − cos β = −2 sin((α+β)/2) sin((α−β)/2).",
    },
    {
      id: "tsp-card-3",
      front: "Произведение sin α cos β в сумму?",
      back: "sin α cos β = 1/2 (sin(α+β) + sin(α−β)).",
    },
  ],

  related: ["math-trig-addition", "math-trig-identity", "math-trig-transform"],
};
