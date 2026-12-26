/* ============================================================
   Тема «Универсальная тригонометрическая подстановка».
   Раздел: Тригонометрия (математика).
   ============================================================ */

export default {
  id: "math-trig-universal",

  theory: [
    { t: "h", text: "Идея универсальной подстановки" },
    {
      t: "definition",
      term: "Универсальная тригонометрическая подстановка",
      text: String.raw`Замена \(t=\tan\frac{\alpha}{2}\), позволяющая выразить \(\sin\alpha\), \(\cos\alpha\), \(\tan\alpha\) и \(\cot\alpha\) через одну переменную \(t\).`,
    },
    {
      t: "p",
      text: "Подстановка сводит тригонометрическое уравнение к алгебраическому относительно t. Она покрывает все углы, кроме α = π + 2πk, где tan(α/2) не определён; такие углы проверяют отдельно.",
    },
    {
      t: "formula",
      latex: String.raw`t=\tan\frac{\alpha}{2}`,
      caption: "Подстановка",
      variables: String.raw`\(\alpha\) — угол, \(t\) — новая переменная.`,
      conditions: String.raw`\(\alpha\ne\pi+2\pi k\), \(k\in\mathbb{Z}\).`,
      example: String.raw`При \(\alpha=\frac\pi2\): \(t=\tan\frac\pi4=1\).`,
    },
    { t: "h", text: "Выражение функций через t" },
    {
      t: "formula",
      latex: String.raw`\sin\alpha=\frac{2t}{1+t^2}`,
      caption: "Синус через t",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(\alpha\ne\pi+2\pi k\).`,
      example: String.raw`При \(t=1\): \(\sin\alpha=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos\alpha=\frac{1-t^2}{1+t^2}`,
      caption: "Косинус через t",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(\alpha\ne\pi+2\pi k\).`,
      example: String.raw`При \(t=1\): \(\cos\alpha=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan\alpha=\frac{2t}{1-t^2}`,
      caption: "Тангенс через t",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(t\ne\pm1\) — иначе \(\tan\alpha\) не определён.`,
      example: String.raw`При \(t=2\): \(\tan\alpha=-\frac43\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cot\alpha=\frac{1-t^2}{2t}`,
      caption: "Котангенс через t",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(t\ne0\).`,
      example: String.raw`При \(t=2\): \(\cot\alpha=-\frac34\).`,
    },
    { t: "h", text: "Дополнительные формулы" },
    {
      t: "formula",
      latex: String.raw`\sin^2\alpha=\frac{4t^2}{(1+t^2)^2}`,
      caption: "Квадрат синуса через t",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(\alpha\ne\pi+2\pi k\).`,
      example: String.raw`При \(t=2\): \(\sin^2\alpha=\frac{16}{25}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\cos^2\alpha=\frac{(1-t^2)^2}{(1+t^2)^2}`,
      caption: "Квадрат косинуса через t",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(\alpha\ne\pi+2\pi k\).`,
      example: String.raw`При \(t=2\): \(\cos^2\alpha=\frac9{25}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin\alpha\cos\alpha=\frac{2t(1-t^2)}{(1+t^2)^2}`,
      caption: "Произведение синуса и косинуса",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(\alpha\ne\pi+2\pi k\).`,
      example: String.raw`При \(t=2\): \(\sin\alpha\cos\alpha=-\frac{12}{25}\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{\sin\alpha}{1+\cos\alpha}=t`,
      caption: "Тангенс половинного угла",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(\cos\alpha\ne-1\).`,
      example: String.raw`При \(t=2\): \(\frac{\sin\alpha}{1+\cos\alpha}=2\).`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{1-\cos\alpha}{\sin\alpha}=t`,
      caption: "Вторая форма тангенса половинного угла",
      variables: String.raw`\(t=\tan\frac\alpha2\).`,
      conditions: String.raw`\(\sin\alpha\ne0\) (то есть \(t\ne0\)).`,
      example: String.raw`При \(t=2\): \(\frac{1-\cos\alpha}{\sin\alpha}=2\).`,
    },
    {
      t: "theorem",
      title: "Универсальная подстановка",
      statement: String.raw`При \(t=\tan\frac\alpha2\) и \(\alpha\ne\pi+2\pi k\): \(\sin\alpha=\frac{2t}{1+t^2}\), \(\cos\alpha=\frac{1-t^2}{1+t^2}\), \(\tan\alpha=\frac{2t}{1-t^2}\).`,
      conditions: String.raw`\(t=\tan\frac\alpha2\), \(\alpha\ne\pi+2\pi k\); для тангенса \(t\ne\pm1\).`,
      proof: [
        { t: "p", text: String.raw`По формулам двойного угла: \(\sin\alpha=2\sin\frac\alpha2\cos\frac\alpha2\), \(\cos\alpha=\cos^2\frac\alpha2-\sin^2\frac\alpha2\).` },
        { t: "p", text: String.raw`Разделим числитель и знаменатель на \(\cos^2\frac\alpha2\), используя \(t=\tan\frac\alpha2\):` },
        { t: "formula", latex: String.raw`\sin\alpha=\frac{2\tan\frac\alpha2}{1+\tan^2\frac\alpha2}=\frac{2t}{1+t^2}.` },
        { t: "formula", latex: String.raw`\cos\alpha=\frac{1-\tan^2\frac\alpha2}{1+\tan^2\frac\alpha2}=\frac{1-t^2}{1+t^2}.` },
        { t: "p", text: String.raw`Тангенс — отношение синуса к косинусу: \(\tan\alpha=\frac{2t}{1-t^2}\).` },
      ],
    },
    {
      t: "theorem",
      title: "Обратная замена",
      statement: String.raw`При \(t=\tan\frac\alpha2\): \(\frac{\sin\alpha}{1+\cos\alpha}=t\) (если \(\cos\alpha\ne-1\)) и \(\frac{1-\cos\alpha}{\sin\alpha}=t\) (если \(\sin\alpha\ne0\)).`,
      conditions: String.raw`\(t=\tan\frac\alpha2\).`,
      proof: [
        { t: "p", text: String.raw`\(\frac{\sin\alpha}{1+\cos\alpha}=\frac{2\sin(\alpha/2)\cos(\alpha/2)}{2\cos^2(\alpha/2)}=\tan\frac\alpha2=t\).` },
        { t: "p", text: String.raw`Вторая форма получается умножением числителя и знаменателя на \(1-\cos\alpha\).` },
      ],
    },
    {
      t: "note",
      kind: "warn",
      text: String.raw`Подстановка \(t=\tan\frac\alpha2\) не работает при \(\alpha=\pi+2\pi k\), где тангенс половинного угла не определён. Проверяйте такие углы отдельно. При \(t=\pm1\) не определён \(\tan\alpha\).`,
    },
    {
      t: "svg",
      title: "Универсальная подстановка",
      caption: "Одна переменная t = tg(α/2) позволяет выразить все основные тригонометрические функции угла α.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Универсальная тригонометрическая подстановка">
  <rect class="flow-box" x="150" y="20" width="260" height="46" rx="12"/>
  <rect class="flow-box" x="100" y="86" width="360" height="42" rx="12"/>
  <rect class="flow-box" x="100" y="144" width="360" height="42" rx="12"/>
  <rect class="flow-box flow-box-result" x="100" y="202" width="360" height="42" rx="12"/>
  <g class="flow-text" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="280" y="48">t = tg(α/2)</text>
    <text x="280" y="113">sin α = 2t / (1 + t²)</text>
    <text x="280" y="171">cos α = (1 − t²) / (1 + t²)</text>
    <text x="280" y="229">tg α = 2t / (1 − t²)</text>
  </g>
  <g class="flow-arrow">
    <line x1="280" y1="68" x2="280" y2="80"/>
    <line x1="280" y1="128" x2="280" y2="138"/>
    <line x1="280" y1="186" x2="280" y2="196"/>
  </g>
  <g class="flow-arrow-head">
    <polygon points="280,84 275,72 285,72"/>
    <polygon points="280,142 275,130 285,130"/>
    <polygon points="280,200 275,188 285,188"/>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Универсальная подстановка применяется при решении тригонометрических уравнений, сводя их к уравнениям относительно t. После решения возвращаются к углу α и учитывают пропущенные случаи.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Подстановка t = tg(α/2) заменяет все тригонометрические функции одной переменной.",
    blocks: [
      {
        t: "p",
        text: "Если дано уравнение с sin α, cos α и tg α, можно обозначить t = tg(α/2) и переписать всё через дроби от t.",
      },
      {
        t: "p",
        text: "После решения алгебраического уравнения вспоминают, что t — это тангенс половинного угла, и находят α. Угол α = π + 2πk нужно проверять отдельно.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`При \(t=1\) найдите \(\sin\alpha\) и \(\cos\alpha\).`,
      steps: [
        {
          text: String.raw`\(\sin\alpha=\frac{2t}{1+t^2}=\frac{2}{2}=1\).`,
          why: "Подставили t = 1 в формулу.",
        },
        {
          text: String.raw`\(\cos\alpha=\frac{1-t^2}{1+t^2}=\frac{0}{2}=0\).`,
          why: "Подставили t = 1.",
        },
      ],
      answer: String.raw`\(\sin\alpha=1\), \(\cos\alpha=0\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`При \(t=2\) найдите \(\sin\alpha\), \(\cos\alpha\) и \(\tan\alpha\).`,
      steps: [
        {
          text: String.raw`\(\sin\alpha=\frac{4}{5}\), \(\cos\alpha=\frac{-3}{5}=-\frac35\).`,
          why: "Подставили t = 2 в формулы синуса и косинуса.",
        },
        {
          text: String.raw`\(\tan\alpha=\frac{2\cdot2}{1-4}=\frac4{-3}=-\frac43\).`,
          why: "Подставили t = 2 в формулу тангенса.",
        },
        {
          text: "Проверка: sin²α + cos²α = 16/25 + 9/25 = 1.",
          why: "Основное тригонометрическое тождество.",
        },
      ],
      answer: String.raw`\(\sin\alpha=\frac45\), \(\cos\alpha=-\frac35\), \(\tan\alpha=-\frac43\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите уравнение \(\sin\alpha+\cos\alpha=1\).`,
      steps: [
        {
          text: String.raw`Положим \(t=\tan\frac\alpha2\). Тогда уравнение примет вид \(\frac{2t+1-t^2}{1+t^2}=1\).`,
          why: "Подставили выражения синуса и косинуса через t.",
        },
        {
          text: String.raw`\(2t+1-t^2=1+t^2\), откуда \(2t-2t^2=0\), \(t=0\) или \(t=1\).`,
          why: "Привели к алгебраическому уравнению.",
        },
        {
          text: String.raw`\(t=0\Rightarrow \alpha=2\pi k\); \(t=1\Rightarrow \alpha=\frac\pi2+2\pi k\).`,
          why: "Вернулись к углу.",
        },
        {
          text: String.raw`Случай \(\alpha=\pi+2\pi k\) проверяем отдельно: \(\sin\alpha+\cos\alpha=-1\ne1\).`,
          why: "Подстановка не охватывает эти углы.",
        },
      ],
      answer: String.raw`\(\alpha=2\pi k,\ \alpha=\frac\pi2+2\pi k,\ k\in\mathbb{Z}\)`,
    },
  ],

  problems: [
    {
      id: "tu-1",
      statement: String.raw`При \(t=\frac12\) найдите \(\sin\alpha\).`,
      hints: [
        String.raw`\(\sin\alpha=\frac{2t}{1+t^2}\).`,
        String.raw`\(\frac{2\cdot\frac12}{1+\frac14}=\frac{1}{5/4}\).`,
      ],
      answer: String.raw`\(\frac45\)`,
      check: ["4/5", "0.8", "0,8"],
      solution: [
        { t: "formula", latex: String.raw`\sin\alpha=\frac{1}{1+\frac14}=\frac45.` },
      ],
    },
    {
      id: "tu-2",
      statement: String.raw`При \(t=3\) найдите \(\cos\alpha\).`,
      hints: [
        String.raw`\(\cos\alpha=\frac{1-t^2}{1+t^2}\).`,
        String.raw`\(\frac{1-9}{1+9}=-\frac{8}{10}\).`,
      ],
      answer: String.raw`\(-\frac45\)`,
      check: ["-4/5", "−4/5", "-0.8", "−0,8"],
      solution: [
        { t: "formula", latex: String.raw`\cos\alpha=\frac{1-9}{1+9}=-\frac{8}{10}=-\frac45.` },
      ],
    },
    {
      id: "tu-3",
      statement: String.raw`При каком \(t\) выполняется \(\sin\alpha=1\)?`,
      hints: [
        String.raw`\(\frac{2t}{1+t^2}=1\).`,
        String.raw`\(t^2-2t+1=0\).`,
      ],
      answer: "1",
      check: ["1"],
      solution: [
        { t: "formula", latex: String.raw`\frac{2t}{1+t^2}=1\ \Rightarrow\ t^2-2t+1=0\ \Rightarrow\ t=1.` },
      ],
    },
    {
      id: "tu-4",
      statement: String.raw`При \(t=2\) найдите \(\tan\alpha\).`,
      hints: [
        String.raw`\(\tan\alpha=\frac{2t}{1-t^2}\).`,
        String.raw`\(\frac{4}{1-4}=-\frac43\).`,
      ],
      answer: String.raw`\(-\frac43\)`,
      check: ["-4/3", "−4/3", "-1.333", "−1,333"],
      solution: [
        { t: "formula", latex: String.raw`\tan\alpha=\frac{4}{1-4}=-\frac43.` },
      ],
    },
    {
      id: "tu-5",
      statement: String.raw`При \(t=\frac12\) найдите \(\tan\alpha\).`,
      hints: [
        String.raw`\(\tan\alpha=\frac{2t}{1-t^2}\).`,
        String.raw`\(\frac{1}{1-\frac14}=\frac{1}{3/4}\).`,
      ],
      answer: String.raw`\(\frac43\)`,
      check: ["4/3", "1.333", "1,333"],
      solution: [
        { t: "formula", latex: String.raw`\tan\alpha=\frac{1}{1-\frac14}=\frac43.` },
      ],
    },
    {
      id: "tu-6",
      statement: String.raw`При \(t=\sqrt3\) найдите \(\sin\alpha\).`,
      hints: [
        String.raw`\(\sin\alpha=\frac{2t}{1+t^2}\).`,
        String.raw`\(\frac{2\sqrt3}{1+3}=\frac{2\sqrt3}{4}\).`,
      ],
      answer: String.raw`\(\frac{\sqrt3}{2}\)`,
      check: ["sqrt(3)/2", "√3/2", "sqrt3/2"],
      solution: [
        { t: "formula", latex: String.raw`\sin\alpha=\frac{2\sqrt3}{4}=\frac{\sqrt3}{2}.` },
      ],
    },
    {
      id: "tu-7",
      statement: String.raw`При \(t=\sqrt3\) найдите \(\cos\alpha\).`,
      hints: [
        String.raw`\(\cos\alpha=\frac{1-t^2}{1+t^2}\).`,
        String.raw`\(\frac{1-3}{1+3}=-\frac12\).`,
      ],
      answer: String.raw`\(-\frac12\)`,
      check: ["-1/2", "−1/2", "-0.5", "−0,5"],
      solution: [
        { t: "formula", latex: String.raw`\cos\alpha=\frac{1-3}{1+3}=-\frac12.` },
      ],
    },
    {
      id: "tu-8",
      statement: String.raw`Найдите наименьший положительный корень уравнения \(\sin\alpha-\cos\alpha=1\).`,
      hints: [
        "Примените подстановку t = tg(α/2).",
        String.raw`После подстановки \(t=1\), то есть \(\alpha=\frac\pi2+2\pi k\).`,
      ],
      answer: String.raw`\(\frac{\pi}{2}\)`,
      check: ["pi/2", "π/2", "pi/2rad", "π/2рад"],
      solution: [
        { t: "p", text: String.raw`Подстановка \(t=\tan\frac\alpha2\) даёт \(\frac{2t-(1-t^2)}{1+t^2}=1\), то есть \(t=1\).` },
        { t: "p", text: String.raw`Тогда \(\alpha=\frac\pi2+2\pi k\). Случай \(\alpha=\pi+2\pi k\) также даёт решение, но он не наименьший положительный.` },
        { t: "p", text: String.raw`Наименьший положительный корень: \(\frac\pi2\).` },
      ],
    },
  ],

  commonMistakes: [
    String.raw`Забывают, что подстановка \(t=\tan\frac\alpha2\) не охватывает \(\alpha=\pi+2\pi k\); эти углы проверяют отдельно.`,
    String.raw`Путают формулы: \(\sin\alpha=\frac{2t}{1+t^2}\), \(\cos\alpha=\frac{1-t^2}{1+t^2}\).`,
    String.raw`Пишут неверный знаменатель в формуле синуса или косинуса.`,
    String.raw`Не учитывают, что \(\tan\alpha\) не определён при \(t=\pm1\), а \(\cot\alpha\) — при \(t=0\).`,
    "Не проверяют полученные корни по области допустимых значений и не возвращаются к углу α.",
    String.raw`Считают, что t = tg α, а не tg(α/2).`,
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["Подстановка", String.raw`\(t=\tan\frac\alpha2\)`],
      ["Синус", String.raw`\(\sin\alpha=\frac{2t}{1+t^2}\)`],
      ["Косинус", String.raw`\(\cos\alpha=\frac{1-t^2}{1+t^2}\)`],
      ["Тангенс", String.raw`\(\tan\alpha=\frac{2t}{1-t^2}\)`],
      ["Котангенс", String.raw`\(\cot\alpha=\frac{1-t^2}{2t}\)`],
      ["Обратная замена", String.raw`\(t=\frac{\sin\alpha}{1+\cos\alpha}=\frac{1-\cos\alpha}{\sin\alpha}\)`],
      ["Пропущенные углы", String.raw`\(\alpha=\pi+2\pi k\) проверять отдельно`],
    ],
  },

  cards: [
    {
      id: "tu-card-1",
      front: "Что такое универсальная тригонометрическая подстановка?",
      back: "Замена t = tg(α/2), выражающая sin α, cos α, tg α через t.",
    },
    {
      id: "tu-card-2",
      front: "Как выразить sin α через t = tg(α/2)?",
      back: "sin α = 2t / (1 + t²).",
    },
    {
      id: "tu-card-3",
      front: "Какой угол не охватывает подстановка t = tg(α/2)?",
      back: "α = π + 2πk; такие углы проверяются отдельно.",
    },
  ],

  related: ["math-trig-addition", "math-trig-identity", "math-trig-inverse"],
};
