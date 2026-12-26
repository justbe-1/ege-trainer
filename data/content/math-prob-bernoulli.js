/* ============================================================
   Тема «Схема Бернулли».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-bernoulli",

  theory: [
    { t: "h", text: "Испытания Бернулли" },
    {
      t: "definition",
      term: "Испытание Бернулли",
      text: "Опыт с двумя возможными исходами: успех или неудача.",
    },
    {
      t: "definition",
      term: "Схема Бернулли",
      text: "Последовательность n независимых испытаний с одинаковой вероятностью успеха p в каждом.",
    },
    {
      t: "definition",
      term: "Успех",
      text: "Выбранный исход испытания; его вероятность p, вероятность неудачи q = 1 − p.",
    },
    {
      t: "formula",
      latex: String.raw`q=1-p`,
      caption: "Вероятность неудачи",
      variables: String.raw`\(p\) — вероятность успеха.`,
      conditions: "Два исхода испытания.",
      example: String.raw`\(p=0{,}2\Rightarrow q=0{,}8\).`,
    },
    {
      t: "formula",
      latex: String.raw`P_n(k)=C_n^k p^k q^{n-k}`,
      caption: "Формула Бернулли",
      variables: String.raw`\(n\) — число испытаний, \(k\) — число успехов.`,
      conditions: "Независимые испытания с одинаковой p.",
      example: String.raw`\(n=3\), \(p=0{,}5\), \(k=2\): \(P=0{,}375\).`,
    },
    {
      t: "formula",
      latex: String.raw`P_n(0)=q^n`,
      caption: "Нет успехов",
      variables: String.raw`\(q\) — вероятность неудачи.`,
      conditions: "Все n испытаний неудачны.",
      example: String.raw`\(n=5\), \(q=0{,}8\): \(P=0{,}32768\).`,
    },
    {
      t: "formula",
      latex: String.raw`P_n(n)=p^n`,
      caption: "Все успехи",
      variables: String.raw`\(p\) — вероятность успеха.`,
      conditions: "Все n испытаний успешны.",
      example: String.raw`\(n=3\), \(p=0{,}4\): \(P=0{,}064\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sum_{k=0}^{n}P_n(k)=1`,
      caption: "Сумма вероятностей",
      variables: String.raw`\(k=0,\ldots,n\).`,
      conditions: "Полная группа исходов.",
      example: String.raw`Для n = 2: \(\frac14+\frac12+\frac14=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(k\ge1)=1-q^n`,
      caption: "Хотя бы один успех",
      variables: String.raw`\(q\) — вероятность неудачи.`,
      conditions: "Независимые испытания.",
      example: String.raw`\(n=5\), \(q=0{,}8\): \(1-0{,}8^5\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(k\ge m)=\sum_{i=m}^{n}C_n^i p^i q^{n-i}`,
      caption: "Не менее m успехов",
      variables: String.raw`\(m\) — минимальное число успехов.`,
      conditions: "Схема Бернулли.",
      example: String.raw`Не менее 2 успехов из 5.`,
    },
    {
      t: "formula",
      latex: String.raw`P(k\le m)=\sum_{i=0}^{m}C_n^i p^i q^{n-i}`,
      caption: "Не более m успехов",
      variables: String.raw`\(m\) — максимальное число успехов.`,
      conditions: "Схема Бернулли.",
      example: String.raw`Не более 1 успеха из 4.`,
    },
    {
      t: "formula",
      latex: String.raw`\frac{P_n(k+1)}{P_n(k)}=\frac{n-k}{k+1}\cdot\frac{p}{q}`,
      caption: "Отношение соседних вероятностей",
      variables: String.raw`\(q\ne0\).`,
      conditions: "Позволяет найти наиболее вероятное число успехов.",
      example: String.raw`Сравнение P_n(k+1) и P_n(k).`,
    },
    {
      t: "formula",
      latex: String.raw`M(X)=np`,
      caption: "Ожидаемое число успехов",
      variables: String.raw`\(n\) — число испытаний, \(p\) — вероятность успеха.`,
      conditions: "Схема Бернулли.",
      example: String.raw`\(n=10\), \(p=0{,}3\): \(M=3\).`,
    },
    {
      t: "theorem",
      title: "Формула Бернулли",
      statement: String.raw`\(P_n(k)=C_n^k p^k q^{n-k}\).`,
      conditions: "Независимые испытания с вероятностью успеха p.",
      proof: [
        { t: "p", text: "Выбираем k успешных испытаний из n: C_n^k способов." },
        { t: "p", text: "Каждый такой набор имеет вероятность p^k q^{n-k}." },
        { t: "p", text: "Суммирование даёт формулу." },
      ],
    },
    {
      t: "theorem",
      title: "Сумма вероятностей",
      statement: String.raw`\(\sum_{k=0}^{n}P_n(k)=1\).`,
      conditions: "Схема Бернулли.",
      proof: [
        { t: "p", text: "События «ровно k успехов» попарно несовместны и образуют полную группу." },
        { t: "p", text: "Сумма их вероятностей равна 1." },
      ],
    },
    {
      t: "theorem",
      title: "Ожидаемое число успехов",
      statement: String.raw`\(M(X)=np\).`,
      conditions: "Схема Бернулли.",
      proof: [
        { t: "p", text: "Число успехов — сумма n независимых индикаторов с вероятностью p." },
        { t: "p", text: "Ожидаемое значение суммы равно np." },
      ],
    },
    {
      t: "svg",
      title: "Распределение числа успехов",
      caption: "Для n = 4 и p = 0,5 вероятности равны 1/16, 4/16, 6/16, 4/16, 1/16.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Распределение числа успехов">
  <g fill="currentColor">
    <rect x="80" y="250" width="50" height="20"/>
    <rect x="170" y="170" width="50" height="100"/>
    <rect x="260" y="110" width="50" height="160"/>
    <rect x="350" y="170" width="50" height="100"/>
    <rect x="440" y="250" width="50" height="20"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16" text-anchor="middle">
    <text x="105" y="290">0</text>
    <text x="195" y="290">1</text>
    <text x="285" y="290">2</text>
    <text x="375" y="290">3</text>
    <text x="465" y="290">4</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Схема Бернулли применяется в задачах на повторные независимые испытания: стрельба, бросание монеты, контроль качества. Важно, чтобы вероятность успеха была одинаковой, а испытания независимыми.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Если проводят n независимых испытаний с вероятностью успеха p, число успехов распределено по формуле Бернулли.",
    blocks: [
      {
        t: "p",
        text: "Вероятность ровно k успехов: Cₙᵏ pᵏ (1 − p)ⁿ⁻ᵏ.",
      },
      {
        t: "p",
        text: "Вероятность хотя бы одного успеха равна 1 − (1 − p)ⁿ.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Вероятность успеха в одном испытании равна \(0{,}5\), проводится 3 испытания. Найдите вероятность ровно 2 успехов.`,
      steps: [
        {
          text: String.raw`\(P_3(2)=C_3^2\cdot0{,}5^2\cdot0{,}5^1\).`,
          why: "Формула Бернулли.",
        },
        {
          text: String.raw`\(P_3(2)=0{,}375\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}375\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Вероятность успеха равна \(0{,}3\), проводится 4 испытания. Найдите вероятность ровно 2 успехов.`,
      steps: [
        {
          text: String.raw`\(P_4(2)=C_4^2\cdot0{,}3^2\cdot0{,}7^2\).`,
          why: "Формула Бернулли.",
        },
        {
          text: String.raw`\(P_4(2)=0{,}2646\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}2646\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Вероятность успеха равна \(0{,}2\), проводится 5 испытаний. Найдите вероятность хотя бы одного успеха.`,
      steps: [
        {
          text: String.raw`\(P=1-0{,}8^5\).`,
          why: "Противоположное событие.",
        },
        {
          text: String.raw`\(P\approx0{,}67232\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(0{,}67232\)`,
    },
  ],

  problems: [
    {
      id: "bern-1",
      statement: String.raw`Вероятность успеха \(0{,}5\), проводится 3 испытания. Найдите вероятность ровно 2 успехов.`,
      hints: [
        String.raw`\(C_3^2\cdot0{,}5^2\cdot0{,}5\).`,
        String.raw`\(0{,}375\).`,
      ],
      answer: String.raw`\(0{,}375\)`,
      check: ["0.375", "0,375", "3/8"],
      solution: [
        { t: "formula", latex: String.raw`P_3(2)=0{,}375.` },
      ],
    },
    {
      id: "bern-2",
      statement: String.raw`Вероятность успеха \(0{,}5\), проводится 4 испытания. Найдите вероятность ровно 2 успехов.`,
      hints: [
        String.raw`\(C_4^2/16=6/16\).`,
        String.raw`\(0{,}375\).`,
      ],
      answer: String.raw`\(0{,}375\)`,
      check: ["0.375", "0,375", "3/8"],
      solution: [
        { t: "formula", latex: String.raw`P_4(2)=0{,}375.` },
      ],
    },
    {
      id: "bern-3",
      statement: String.raw`Вероятность успеха \(0{,}3\), проводится 4 испытания. Найдите вероятность ровно 2 успехов.`,
      hints: [
        String.raw`\(C_4^2\cdot0{,}3^2\cdot0{,}7^2\).`,
        String.raw`\(0{,}2646\).`,
      ],
      answer: String.raw`\(0{,}2646\)`,
      check: ["0.2646", "0,2646"],
      solution: [
        { t: "formula", latex: String.raw`P_4(2)=0{,}2646.` },
      ],
    },
    {
      id: "bern-4",
      statement: String.raw`Вероятность успеха \(0{,}2\), проводится 5 испытаний. Найдите вероятность ровно 2 успехов.`,
      hints: [
        String.raw`\(C_5^2\cdot0{,}2^2\cdot0{,}8^3\).`,
        String.raw`\(0{,}2048\).`,
      ],
      answer: String.raw`\(0{,}2048\)`,
      check: ["0.2048", "0,2048"],
      solution: [
        { t: "formula", latex: String.raw`P_5(2)=0{,}2048.` },
      ],
    },
    {
      id: "bern-5",
      statement: String.raw`Вероятность успеха \(0{,}2\), проводится 5 испытаний. Найдите вероятность хотя бы одного успеха.`,
      hints: [
        "Противоположное событие: ни одного успеха.",
        String.raw`\(1-0{,}8^5\).`,
      ],
      answer: String.raw`\(0{,}67232\)`,
      check: ["0.67232", "0,67232"],
      solution: [
        { t: "formula", latex: String.raw`P=1-0{,}8^5=0{,}67232.` },
      ],
    },
    {
      id: "bern-6",
      statement: String.raw`Вероятность успеха \(0{,}4\), проводится 3 испытания. Найдите вероятность 3 успехов.`,
      hints: [
        String.raw`\(P_3(3)=0{,}4^3\).`,
        String.raw`\(0{,}064\).`,
      ],
      answer: String.raw`\(0{,}064\)`,
      check: ["0.064", "0,064"],
      solution: [
        { t: "formula", latex: String.raw`P_3(3)=0{,}064.` },
      ],
    },
    {
      id: "bern-7",
      statement: String.raw`Вероятность успеха \(0{,}5\), проводится 4 испытания. Найдите вероятность не менее 3 успехов.`,
      hints: [
        String.raw`\(P_4(3)+P_4(4)\).`,
        String.raw`\(\frac4{16}+\frac1{16}=\frac5{16}\).`,
      ],
      answer: String.raw`\(\frac5{16}\)`,
      check: ["5/16", "0.3125", "0,3125"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac5{16}.` },
      ],
    },
    {
      id: "bern-8",
      statement: String.raw`Вероятность успеха \(0{,}5\), проводится 5 испытаний. Найдите вероятность ровно 3 успехов.`,
      hints: [
        String.raw`\(C_5^3/32\).`,
        String.raw`\(\frac{10}{32}=\frac5{16}\).`,
      ],
      answer: String.raw`\(\frac5{16}\)`,
      check: ["5/16", "0.3125", "0,3125"],
      solution: [
        { t: "formula", latex: String.raw`P_5(3)=\frac5{16}.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают испытания зависимыми или с разными вероятностями.",
    "Забывают множитель C_n^k.",
    "Путают вероятности успеха и неудачи.",
    "Неверно считают «хотя бы один успех» как p^n.",
    "Ошибаются в степени q при подсчёте неудач.",
    "Применяют формулу Бернулли, когда число испытаний не фиксировано.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Формула Бернулли", String.raw`\(P_n(k)=C_n^k p^k q^{n-k}\)`],
      ["Неудача", String.raw`\(q=1-p\)`],
      ["Нет успехов", String.raw`\(q^n\)`],
      ["Все успехи", String.raw`\(p^n\)`],
      ["Сумма", String.raw`\(\sum P_n(k)=1\)`],
      ["Хотя бы один", String.raw`\(1-q^n\)`],
      ["Не менее m", String.raw`\(\sum_{i=m}^{n}P_n(i)\)`],
      ["Не более m", String.raw`\(\sum_{i=0}^{m}P_n(i)\)`],
      ["Ожидание", String.raw`\(M=np\)`],
    ],
  },

  cards: [
    {
      id: "bern-card-1",
      front: "Формула Бернулли?",
      back: "Pₙ(k) = Cₙᵏ pᵏ qⁿ⁻ᵏ.",
    },
    {
      id: "bern-card-2",
      front: "Вероятность хотя бы одного успеха?",
      back: "1 − qⁿ.",
    },
    {
      id: "bern-card-3",
      front: "Ожидаемое число успехов?",
      back: "np.",
    },
  ],

  related: ["math-prob-conditional", "math-prob-total-bayes", "math-prob-expectation"],
};
