/* ============================================================
   Тема «Преобразование тригонометрических выражений».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-transform",

  theory: [
    { t: "h", text: "Основные приёмы преобразования" },
    {
      t: "definition",
      term: "Тригонометрическое выражение",
      text: "Выражение, содержащее тригонометрические функции углов и переменных.",
    },
    {
      t: "p",
      text: "При упрощении тригонометрических выражений используют основное тождество, формулы сложения, двойного и половинного угла, формулы суммы и произведения. Важно следить за допустимыми значениями углов.",
    },
    {
      t: "formula",
      latex: String.raw`\sin^2\alpha+\cos^2\alpha=1`,
      caption: "Основное тождество",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Применяется для замены суммы квадратов на 1 или выражения одной функции через другую.",
      example: String.raw`\(\sin^2\alpha+\cos^2\alpha-1=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin2\alpha=2\sin\alpha\cos\alpha`,
      caption: "Синус двойного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Позволяет сворачивать произведение в синус двойного угла.",
      example: String.raw`\(\sin15^\circ\cos15^\circ=\frac12\sin30^\circ=\frac14\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos2\alpha=\cos^2\alpha-\sin^2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha`,
      caption: "Косинус двойного угла",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Три равносильные формы.",
      example: String.raw`\(\cos^2\alpha-\sin^2\alpha=\cos2\alpha\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin^2\alpha=\frac{1-\cos2\alpha}{2}`,
      caption: "Понижение степени синуса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Удобно при упрощении квадратов.",
      example: String.raw`\(\sin^2 30^\circ=\frac{1-\cos60^\circ}{2}=\frac14\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos^2\alpha=\frac{1+\cos2\alpha}{2}`,
      caption: "Понижение степени косинуса",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: "Удобно при упрощении квадратов.",
      example: String.raw`\(\cos^2 30^\circ=\frac{1+\cos60^\circ}{2}=\frac34\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta`,
      caption: "Синус суммы и разности",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Знак плюс для суммы, минус для разности.",
      example: String.raw`\(\sin30^\circ\cos60^\circ+\cos30^\circ\sin60^\circ=\sin90^\circ=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta`,
      caption: "Косинус суммы и разности",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Знаки противоположны знакам в формуле синуса.",
      example: String.raw`\(\cos60^\circ\cos30^\circ-\sin60^\circ\sin30^\circ=\cos90^\circ=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha+\sin\beta=2\sin\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}`,
      caption: "Сумма синусов",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Позволяет перейти от суммы к произведению.",
      example: String.raw`\(\sin70^\circ+\sin20^\circ=2\sin45^\circ\cos25^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\alpha-\cos\beta=-2\sin\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}`,
      caption: "Разность косинусов",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Перед произведением стоит минус.",
      example: String.raw`\(\cos60^\circ-\cos30^\circ=-2\sin45^\circ\sin15^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha\cos\beta=\frac12(\sin(\alpha+\beta)+\sin(\alpha-\beta))`,
      caption: "Произведение в сумму",
      variables: String.raw`\(\alpha,\beta\) — углы.`,
      conditions: "Произведение синуса на косинус.",
      example: String.raw`\(\sin45^\circ\cos15^\circ=\frac12(\sin60^\circ+\sin30^\circ)\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{\sin2\alpha}{1+\cos2\alpha}=\tan\alpha`,
      caption: "Тождество с двойным углом",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      example: String.raw`\(\frac{\sin60^\circ}{1+\cos60^\circ}=\frac{\sqrt3/2}{3/2}=\frac1{\sqrt3}=\tan30^\circ\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{1-\cos2\alpha}{\sin2\alpha}=\tan\alpha`,
      caption: "Второе тождество с двойным углом",
      variables: String.raw`\(\alpha\) — угол.`,
      conditions: String.raw`\(\sin2\alpha\ne0\).`,
      example: String.raw`\(\frac{1-\cos60^\circ}{\sin60^\circ}=\frac{1/2}{\sqrt3/2}=\frac1{\sqrt3}=\tan30^\circ\).`,
    },
    {
      t: "theorem",
      title: "Формулы понижения степени",
      statement: String.raw`Для любого угла \(\alpha\): \(\sin^2\alpha=\frac{1-\cos2\alpha}{2}\) и \(\cos^2\alpha=\frac{1+\cos2\alpha}{2}\).`,
      conditions: String.raw`\(\alpha\) — любой угол.`,
      proof: [
        { t: "p", text: String.raw`Из формулы \(\cos2\alpha=1-2\sin^2\alpha\) выражаем \(\sin^2\alpha\).` },
        { t: "formula", latex: String.raw`\sin^2\alpha=\frac{1-\cos2\alpha}{2}.` },
        { t: "p", text: String.raw`Из формулы \(\cos2\alpha=2\cos^2\alpha-1\) выражаем \(\cos^2\alpha\).` },
        { t: "formula", latex: String.raw`\cos^2\alpha=\frac{1+\cos2\alpha}{2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Тождество с двойным углом",
      statement: String.raw`Для углов с \(\cos\alpha\ne0\): \(\frac{\sin2\alpha}{1+\cos2\alpha}=\tan\alpha\).`,
      conditions: String.raw`\(\cos\alpha\ne0\).`,
      proof: [
        { t: "p", text: String.raw`Подставим формулы двойного угла:` },
        { t: "formula", latex: String.raw`\frac{\sin2\alpha}{1+\cos2\alpha}=\frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}=\frac{\sin\alpha}{\cos\alpha}=\tan\alpha.` },
      ],
    },
    {
      t: "svg",
      title: "Как выбирать приём",
      caption: "При упрощении выражения сначала замечают структуру: квадраты, двойной угол, сумму или произведение.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Приёмы преобразования тригонометрических выражений">
  <rect class="flow-box" x="50" y="20" width="460" height="44" rx="12"/>
  <rect class="flow-box" x="50" y="80" width="460" height="44" rx="12"/>
  <rect class="flow-box" x="50" y="140" width="460" height="44" rx="12"/>
  <rect class="flow-box flow-box-result" x="50" y="200" width="460" height="44" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="280" y="48">sin² и cos² → основное тождество</text>
    <text x="280" y="108">2α → формулы двойного угла</text>
    <text x="280" y="168">Сумма → формулы суммы в произведение</text>
    <text x="280" y="228">Произведение → формулы произведения в сумму</text>
  </g>
  <g class="flow-arrow">
    <line x1="280" y1="64" x2="280" y2="74"/>
    <line x1="280" y1="124" x2="280" y2="134"/>
    <line x1="280" y1="184" x2="280" y2="194"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="280,78 275,66 285,66"/>
    <polygon points="280,138 275,126 285,126"/>
    <polygon points="280,198 275,186 285,186"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При доказательстве тождеств преобразуют одну часть до совпадения с другой, используют замену переменной, двойной угол и разложение на множители. При вычислении значений сначала упрощают выражение, затем подставляют табличные значения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Тригонометрические преобразования — это умение узнавать формулы в выражении.",
    blocks: [
      {
        t: "p",
        text: "Если видишь sin² и cos², вспоминай основное тождество или формулы понижения степени. Если видишь 2α — формулы двойного угла.",
      },
      {
        t: "p",
        text: "Сумму синусов удобно превратить в произведение, а произведение — в сумму. После упрощения не забудь про допустимые значения.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Упростите \(1-\cos^2\alpha\).`,
      steps: [
        {
          text: String.raw`Из основного тождества \(1-\cos^2\alpha=\sin^2\alpha\).`,
          why: "Выразили квадрат синуса через косинус.",
        },
      ],
      answer: String.raw`\(\sin^2\alpha\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вычислите \(\sin15^\circ\cos15^\circ\).`,
      steps: [
        {
          text: String.raw`\(\sin15^\circ\cos15^\circ=\frac12\sin(2\cdot15^\circ)=\frac12\sin30^\circ\).`,
          why: "Формула синуса двойного угла.",
        },
        {
          text: String.raw`\(\frac12\cdot\frac12=\frac14\).`,
          why: "Подставили табличное значение.",
        },
      ],
      answer: String.raw`\(\frac14\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Докажите тождество \(\frac{\sin2\alpha}{1+\cos2\alpha}=\tan\alpha\) при \(\cos\alpha\ne0\).`,
      steps: [
        {
          text: String.raw`\(\sin2\alpha=2\sin\alpha\cos\alpha\).`,
          why: "Формула синуса двойного угла.",
        },
        {
          text: String.raw`\(1+\cos2\alpha=2\cos^2\alpha\).`,
          why: "Формула косинуса двойного угла.",
        },
        {
          text: String.raw`\(\frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}=\frac{\sin\alpha}{\cos\alpha}=\tan\alpha\).`,
          why: "Сократили на 2cosα при cosα ≠ 0.",
        },
      ],
      answer: "Тождество доказано",
    },
  ],

  problems: [
    {
      id: "trt-1",
      statement: String.raw`Упростите \(\sin^2\alpha+\cos^2\alpha\).`,
      hints: [
        "Основное тригонометрическое тождество.",
        "Сумма равна 1.",
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\sin^2\alpha+\cos^2\alpha=1.` },
      ],
    },
    {
      id: "trt-2",
      statement: String.raw`Упростите \(1-\cos^2\alpha\).`,
      hints: [
        "Выразите sin²α из основного тождества.",
        String.raw`\(1-\cos^2\alpha=\sin^2\alpha\).`,
      ],
      answer: String.raw`\(\sin^2\alpha\)`,
      check: ["sin^2a", "sin²α", "sin^2 α", "sin²a", "sin^2α"],
      solution: [
        { t: "formula", latex: String.raw`1-\cos^2\alpha=\sin^2\alpha.` },
      ],
    },
    {
      id: "trt-3",
      statement: String.raw`Вычислите \(\sin15^\circ\cos15^\circ\).`,
      hints: [
        "Это половина синуса двойного угла.",
        String.raw`\(\frac12\sin30^\circ\).`,
      ],
      answer: String.raw`\(\frac14\)`,
      check: ["1/4", "0.25", "0,25"],
      solution: [
        { t: "formula", latex: String.raw`\sin15^\circ\cos15^\circ=\frac12\sin30^\circ=\frac14.` },
      ],
    },
    {
      id: "trt-4",
      statement: String.raw`Упростите \(\frac{\sin2\alpha}{2\sin\alpha}\) при \(\sin\alpha\ne0\).`,
      hints: [
        String.raw`\(\sin2\alpha=2\sin\alpha\cos\alpha\).`,
        "Сократите на 2sinα.",
      ],
      answer: String.raw`\(\cos\alpha\)`,
      check: ["cos a", "cosα", "cos α", "cosα"],
      solution: [
        { t: "formula", latex: String.raw`\frac{\sin2\alpha}{2\sin\alpha}=\cos\alpha.` },
      ],
    },
    {
      id: "trt-5",
      statement: String.raw`Упростите \(\frac{1-\cos2\alpha}{1+\cos2\alpha}\) при \(\cos\alpha\ne0\).`,
      hints: [
        "Примените формулы понижения степени.",
        String.raw`\(\frac{2\sin^2\alpha}{2\cos^2\alpha}\).`,
      ],
      answer: String.raw`\(\tan^2\alpha\)`,
      check: ["tan^2a", "tg^2a", "tan²α", "tg²α", "tan^2 α"],
      solution: [
        { t: "formula", latex: String.raw`\frac{1-\cos2\alpha}{1+\cos2\alpha}=\frac{2\sin^2\alpha}{2\cos^2\alpha}=\tan^2\alpha.` },
      ],
    },
    {
      id: "trt-6",
      statement: String.raw`Упростите \(\sin\alpha+\sin3\alpha\).`,
      hints: [
        "Сумма синусов.",
        String.raw`\(2\sin2\alpha\cos\alpha\).`,
      ],
      answer: String.raw`\(2\sin2\alpha\cos\alpha\)`,
      check: ["2sin2a cosa", "2sin2αcosα", "2sin2a*cosa", "2 sin2a cos a", "2sin2αcosα"],
      solution: [
        { t: "formula", latex: String.raw`\sin\alpha+\sin3\alpha=2\sin2\alpha\cos\alpha.` },
      ],
    },
    {
      id: "trt-7",
      statement: String.raw`Докажите тождество \((1+\cos2\alpha)\tan\alpha=\sin2\alpha\) при \(\cos\alpha\ne0\).`,
      hints: [
        String.raw`\(1+\cos2\alpha=2\cos^2\alpha\).`,
        String.raw`\(\tan\alpha=\frac{\sin\alpha}{\cos\alpha}\).`,
      ],
      answer: "Доказано",
      check: ["доказано", "да", "верно"],
      solution: [
        { t: "p", text: String.raw`Левая часть: \(2\cos^2\alpha\cdot\frac{\sin\alpha}{\cos\alpha}=2\sin\alpha\cos\alpha=\sin2\alpha\). Тождество доказано.` },
      ],
    },
    {
      id: "trt-8",
      statement: String.raw`Вычислите \(\frac{\sin20^\circ+\sin40^\circ}{\cos20^\circ+\cos40^\circ}\).`,
      hints: [
        "Примените формулы суммы синусов и косинусов.",
        String.raw`Получится \(\tan30^\circ\).`,
      ],
      answer: String.raw`\(\frac{\sqrt3}{3}\)`,
      check: ["sqrt(3)/3", "√3/3", "sqrt3/3", "1/sqrt(3)", "1/√3"],
      solution: [
        { t: "formula", latex: String.raw`\frac{\sin20^\circ+\sin40^\circ}{\cos20^\circ+\cos40^\circ}=\frac{2\sin30^\circ\cos(-10^\circ)}{2\cos30^\circ\cos(-10^\circ)}=\tan30^\circ=\frac{\sqrt3}{3}.` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Пишут \(\sin2\alpha=2\sin\alpha\), забывая множитель \(\cos\alpha\).`,
    String.raw`Путают \(\cos2\alpha=\cos^2\alpha-\sin^2\alpha\) с основным тождеством.`,
    "Не учитывают область допустимых значений при делении на sin α или cos α.",
    "Сокращают сумму или разность без разложения на множители.",
    "Путают формулы суммы и произведения, теряют множитель 1/2.",
    "Не проверяют, что преобразование верно на всех допустимых значениях.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Приём", "Формула"],
    rows: [
      ["Основное тождество", String.raw`\(\sin^2\alpha+\cos^2\alpha=1\)`],
      ["Синус двойного угла", String.raw`\(\sin2\alpha=2\sin\alpha\cos\alpha\)`],
      ["Косинус двойного угла", String.raw`\(\cos2\alpha=\cos^2\alpha-\sin^2\alpha\)`],
      ["Понижение степени", String.raw`\(\sin^2\alpha=\frac{1-\cos2\alpha}{2}\), \(\cos^2\alpha=\frac{1+\cos2\alpha}{2}\)`],
      ["Сумма синусов", String.raw`\(\sin\alpha+\sin\beta=2\sin\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}\)`],
      ["Произведение в сумму", String.raw`\(\sin\alpha\cos\beta=\frac12(\sin(\alpha+\beta)+\sin(\alpha-\beta))\)`],
      ["Тождество с двойным углом", String.raw`\(\frac{\sin2\alpha}{1+\cos2\alpha}=\tan\alpha\)`],
    ],
  },

  cards: [
    {
      id: "trt-card-1",
      front: "Как свернуть sin 2α?",
      back: "sin 2α = 2 sin α cos α.",
    },
    {
      id: "trt-card-2",
      front: "Как понизить степень sin²α?",
      back: "sin²α = (1 − cos 2α) / 2.",
    },
    {
      id: "trt-card-3",
      front: "Как проверить тождество?",
      back: "Преобразовать одну часть к другой с учётом допустимых значений углов.",
    },
  ],

  related: ["math-trig-addition", "math-trig-identity", "math-trig-sum-product"],
};
