/* ============================================================
   Тема «Релятивистское сложение скоростей».
   Раздел: Специальная теория относительности (физика).
   ============================================================ */

export default {
  id: "phys-srt-velocity-addition",

  theory: [
    { t: "h", text: "Релятивистское сложение скоростей" },
    {
      t: "definition",
      term: "Релятивистское сложение скоростей",
      text: "Закон сложения скоростей в специальной теории относительности, отличающийся от классического при больших скоростях.",
    },
    {
      t: "law",
      title: "Релятивистское сложение скоростей",
      statement: "Скорость тела в неподвижной системе равна сумме скоростей, делённой на знаменатель, учитывающий релятивистскую поправку.",
      formula: String.raw`u=\frac{u'+v}{1+\frac{u'v}{c^2}}`,
      conditions: "Скорости направлены вдоль одной прямой.",
      meaning: "Результат всегда меньше скорости света.",
    },
    {
      t: "formula",
      latex: String.raw`u=\frac{u'+v}{1+\frac{u'v}{c^2}}`,
      caption: "Сложение скоростей",
      variables: String.raw`\(u'\) — скорость тела в движущейся системе, \(v\) — скорость системы.`,
      conditions: "Сонаправленные скорости.",
      example: String.raw`\(u'=0{,}5c\), \(v=0{,}5c\): \(u=0{,}8c\).`,
    },
    {
      t: "formula",
      latex: String.raw`u'=\frac{u-v}{1-\frac{uv}{c^2}}`,
      caption: "Скорость в движущейся системе",
      variables: String.raw`\(u\) — скорость в неподвижной системе.`,
      conditions: "Сонаправленные скорости.",
      example: String.raw`\(u=0{,}8c\), \(v=0{,}5c\): \(u'=0{,}5c\).`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{u-u'}{1-\frac{uu'}{c^2}}`,
      caption: "Скорость системы",
      variables: String.raw`\(u,u'\) — скорости.`,
      conditions: "Сонаправленные скорости.",
      example: String.raw`\(v=0{,}5c\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta=\frac{\beta_1+\beta_2}{1+\beta_1\beta_2}`,
      caption: "Через β",
      variables: String.raw`\(\beta_i=u_i/c\).`,
      conditions: "Сонаправленные скорости.",
      example: String.raw`\(\beta_1=\beta_2=0{,}5\): \(\beta=0{,}8\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta_1=\frac{u'}{c}`,
      caption: "Относительная скорость тела",
      variables: String.raw`\(u'\) — скорость тела.`,
      conditions: "СТО.",
      example: String.raw`\(\beta_1=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`\beta_2=\frac vc`,
      caption: "Относительная скорость системы",
      variables: String.raw`\(v\) — скорость системы.`,
      conditions: "СТО.",
      example: String.raw`\(\beta_2=0{,}5\).`,
    },
    {
      t: "formula",
      latex: String.raw`u<c`,
      caption: "Предел скорости",
      variables: String.raw`\(u\) — результирующая скорость.`,
      conditions: "СТО.",
      example: String.raw`Скорость не превышает c.`,
    },
    {
      t: "formula",
      latex: String.raw`u'=c\Rightarrow u=c`,
      caption: "Свет в любой системе",
      variables: String.raw`\(u'\) — скорость света.`,
      conditions: "СТО.",
      example: String.raw`Скорость света одинакова.`,
    },
    {
      t: "formula",
      latex: String.raw`c=3\cdot10^8`,
      caption: "Скорость света",
      variables: String.raw`\(c\) — скорость света.`,
      conditions: "Вакуум.",
      example: String.raw`\(c\approx3\cdot10^8\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`u=c`,
      caption: "Предельная скорость",
      variables: String.raw`\(u\) — скорость.`,
      conditions: "СТО.",
      example: String.raw`Скорость света — предел.`,
    },
    {
      t: "law",
      title: "Предел скорости света",
      statement: "При сложении релятивистских скоростей результат не может превысить скорость света.",
      formula: String.raw`u<c`,
      conditions: "СТО.",
      meaning: "Скорость света — максимальная скорость.",
    },
    {
      t: "derivation",
      title: "Предел скорости света",
      open: true,
      blocks: [
        { t: "p", text: "Пусть скорости равны c." },
        { t: "formula", latex: String.raw`u=\frac{c+c}{1+\frac{c^2}{c^2}}=c.` },
        { t: "p", text: "Скорость света остаётся равной c." },
      ],
    },
    {
      t: "theorem",
      title: "Предел скорости света",
      statement: String.raw`\(u<c\) для массивных тел.`,
      conditions: "СТО.",
      proof: [
        { t: "p", text: "При сложении скоростей знаменатель больше единицы." },
        { t: "p", text: "Результат не превышает c." },
      ],
    },
    {
      t: "svg",
      title: "Сложение скоростей",
      caption: "Скорости складываются с релятивистской поправкой.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сложение скоростей">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="80" y1="140" x2="480" y2="140"/>
    <circle cx="160" cy="140" r="10"/>
    <line x1="160" y1="140" x2="260" y2="140"/>
    <line x1="260" y1="140" x2="360" y2="140"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="200" y="125">u′</text>
    <text x="300" y="125">v</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Релятивистский закон сложения скоростей не позволяет превысить скорость света. При малых скоростях он переходит в классический закон сложения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Скорости складываются не так просто, как кажется.",
    blocks: [
      {
        t: "p",
        text: "0,5c + 0,5c даёт 0,8c, а не c.",
      },
      {
        t: "p",
        text: "Быстрее света не бывает.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`\(u'=0{,}5c\), \(v=0{,}5c\). Найдите результирующую скорость.`,
      steps: [
        {
          text: String.raw`\(u=(u'+v)/(1+u'v/c^2)\).`,
          why: "Релятивистское сложение.",
        },
        {
          text: String.raw`\(u=0{,}8c\).`,
          why: "Вычисление.",
        },
      ],
      answer: "0,8c",
    },
    {
      title: "Средний пример",
      statement: String.raw`\(u'=0{,}6c\), \(v=0{,}6c\). Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(u=(0{,}6c+0{,}6c)/(1+0{,}36)\).`,
          why: "Релятивистское сложение.",
        },
        {
          text: String.raw`\(u\approx0{,}882c\).`,
          why: "Вычисление.",
        },
      ],
      answer: "≈0,882c",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`\(u'=c\), \(v=0{,}5c\). Найдите скорость.`,
      steps: [
        {
          text: String.raw`\(u=(c+0{,}5c)/(1+0{,}5)\).`,
          why: "Релятивистское сложение.",
        },
        {
          text: String.raw`\(u=c\).`,
          why: "Вычисление.",
        },
      ],
      answer: "c",
    },
  ],

  problems: [
    {
      id: "phsv-1",
      statement: String.raw`\(u'=0{,}5c\), \(v=0{,}5c\). Найдите результирующую скорость.`,
      hints: [
        String.raw`\(u=(u'+v)/(1+u'v/c^2)\).`,
        "Ответ 0,8c.",
      ],
      answer: "0,8c",
      check: ["0.8", "0,8", "0.8c", "0,8c"],
      solution: [
        { t: "formula", latex: String.raw`u=0{,}8c.` },
      ],
    },
    {
      id: "phsv-2",
      statement: String.raw`\(u'=0{,}6c\), \(v=0{,}6c\). Найдите скорость.`,
      hints: [
        String.raw`\(1{,}2c/(1+0{,}36)\).`,
        "Ответ ≈0,882c.",
      ],
      answer: "≈0,882c",
      check: ["0.882", "0,882", "0.882c", "0,882c"],
      solution: [
        { t: "formula", latex: String.raw`u\approx0{,}882c.` },
      ],
    },
    {
      id: "phsv-3",
      statement: String.raw`\(u'=c\), \(v=0{,}5c\). Найдите скорость.`,
      hints: [
        String.raw`\(1{,}5c/1{,}5\).`,
        "Ответ c.",
      ],
      answer: "c",
      check: ["c", "1c", "1"],
      solution: [
        { t: "formula", latex: String.raw`u=c.` },
      ],
    },
    {
      id: "phsv-4",
      statement: String.raw`\(u'=0{,}9c\), \(v=0{,}9c\). Найдите скорость.`,
      hints: [
        String.raw`\(1{,}8c/(1+0{,}81)\).`,
        "Ответ ≈0,9945c.",
      ],
      answer: "≈0,9945c",
      check: ["0.9945", "0,9945", "0.995", "0,995"],
      solution: [
        { t: "formula", latex: String.raw`u\approx0{,}9945c.` },
      ],
    },
    {
      id: "phsv-5",
      statement: String.raw`\(u'=0{,}5c\), \(v=0{,}8c\). Найдите скорость.`,
      hints: [
        String.raw`\(1{,}3c/(1+0{,}4)\).`,
        "Ответ ≈0,9286c.",
      ],
      answer: "≈0,9286c",
      check: ["0.9286", "0,9286", "0.929", "0,929"],
      solution: [
        { t: "formula", latex: String.raw`u\approx0{,}9286c.` },
      ],
    },
    {
      id: "phsv-6",
      statement: String.raw`\(\beta_1=0{,}5\), \(\beta_2=0{,}5\). Найдите \(\beta\).`,
      hints: [
        String.raw`\(\beta=(\beta_1+\beta_2)/(1+\beta_1\beta_2)\).`,
        "Ответ 0,8.",
      ],
      answer: "0,8",
      check: ["0.8", "0,8"],
      solution: [
        { t: "formula", latex: String.raw`\beta=0{,}8.` },
      ],
    },
    {
      id: "phsv-7",
      statement: String.raw`\(u'=0{,}8c\), \(v=0{,}8c\). Найдите скорость.`,
      hints: [
        String.raw`\(1{,}6c/(1+0{,}64)\).`,
        "Ответ ≈0,9756c.",
      ],
      answer: "≈0,9756c",
      check: ["0.9756", "0,9756", "0.976", "0,976"],
      solution: [
        { t: "formula", latex: String.raw`u\approx0{,}9756c.` },
      ],
    },
    {
      id: "phsv-8",
      statement: String.raw`\(u'=0{,}3c\), \(v=0{,}4c\). Найдите скорость.`,
      hints: [
        String.raw`\(0{,}7c/(1+0{,}12)\).`,
        "Ответ ≈0,625c.",
      ],
      answer: "≈0,625c",
      check: ["0.625", "0,625", "0.625c", "0,625c"],
      solution: [
        { t: "formula", latex: String.raw`u\approx0{,}625c.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают скорости по классической формуле.",
    "Получают скорость больше скорости света.",
    "Забывают о знаменателе.",
    "Путают u и u′.",
    "Считают, что скорость света зависит от системы.",
    "Ошибаются в единицах измерения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сложение", String.raw`\(u=(u'+v)/(1+u'v/c^2)\)`],
      ["Обратная формула", String.raw`\(u'=(u-v)/(1-uv/c^2)\)`],
      ["Скорость системы", String.raw`\(v=(u-u')/(1-uu'/c^2)\)`],
      ["Через β", String.raw`\(\beta=(\beta_1+\beta_2)/(1+\beta_1\beta_2)\)`],
      ["Предел", String.raw`\(u<c\)`],
      ["Свет", String.raw`\(u'=c\Rightarrow u=c\)`],
      ["Скорость света", String.raw`\(c=3\cdot10^8\)`],
      ["Максимум", String.raw`\(u=c\)`],
    ],
  },

  cards: [
    {
      id: "phsv-card-1",
      front: "Релятивистское сложение скоростей?",
      back: "u = (u′ + v)/(1 + u′v/c²).",
    },
    {
      id: "phsv-card-2",
      front: "Предел скорости?",
      back: "u < c.",
    },
    {
      id: "phsv-card-3",
      front: "Свет в движущейся системе?",
      back: "Скорость света равна c.",
    },
  ],

  related: ["phys-srt-postulates", "phys-srt-effects", "phys-srt-energy"],
};
