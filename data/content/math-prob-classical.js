/* ============================================================
   Тема «Классическое определение вероятности».
   Раздел: Вероятность и статистика (математика).
   ============================================================ */

export default {
  id: "math-prob-classical",

  theory: [
    { t: "h", text: "Случайный эксперимент и событие" },
    {
      t: "definition",
      term: "Случайный эксперимент",
      text: "Опыт, результат которого нельзя предсказать заранее.",
    },
    {
      t: "definition",
      term: "Событие",
      text: "Подмножество множества всех исходов эксперимента.",
    },
    {
      t: "definition",
      term: "Равновозможные исходы",
      text: "Исходы, которые имеют одинаковые шансы наступления.",
    },
    {
      t: "definition",
      term: "Классическая вероятность",
      text: "Отношение числа благоприятных исходов к общему числу равновозможных исходов.",
    },
    {
      t: "formula",
      latex: String.raw`P(A)=\frac{m}{n}`,
      caption: "Классическое определение",
      variables: String.raw`\(m\) — число благоприятных исходов, \(n\) — общее число исходов.`,
      conditions: "Все исходы равновозможны, их конечное число.",
      example: String.raw`В урне 5 белых и 3 чёрных: \(P=5/8\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A)=\frac{|A|}{|\Omega|}`,
      caption: "Через мощность множеств",
      variables: String.raw`\(\Omega\) — множество исходов.`,
      conditions: "Равновозможные исходы.",
      example: String.raw`\(|A|=3\), \(|\Omega|=6\): \(P=\frac12\).`,
    },
    {
      t: "formula",
      latex: String.raw`0\le P(A)\le1`,
      caption: "Свойство вероятности",
      variables: String.raw`\(A\) — событие.`,
      conditions: "Вероятность лежит в отрезке от 0 до 1.",
      example: String.raw`\(P=0{,}4\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(\Omega)=1`,
      caption: "Достоверное событие",
      variables: String.raw`\(\Omega\) — всё пространство исходов.`,
      conditions: "Достоверное событие происходит всегда.",
      example: String.raw`При броске кубика выпадет число от 1 до 6.`,
    },
    {
      t: "formula",
      latex: String.raw`P(\varnothing)=0`,
      caption: "Невозможное событие",
      variables: String.raw`\(\varnothing\) — пустое множество исходов.`,
      conditions: "Невозможное событие не происходит.",
      example: String.raw`Выпадение 7 на кубике.`,
    },
    {
      t: "formula",
      latex: String.raw`P(\bar A)=1-P(A)`,
      caption: "Противоположное событие",
      variables: String.raw`\(\bar A\) — событие, противоположное A.`,
      conditions: String.raw`События \(A\) и \(\bar A\) образуют полную группу.`,
      example: String.raw`\(P(A)=0{,}4\Rightarrow P(\bar A)=0{,}6\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A\cup B)=P(A)+P(B)`,
      caption: "Несовместные события",
      variables: String.raw`\(A,B\) — несовместные события.`,
      conditions: String.raw`\(A\cap B=\varnothing\).`,
      example: String.raw`Выпадение 1 или 2 на кубике: \(\frac16+\frac16=\frac13\).`,
    },
    {
      t: "formula",
      latex: String.raw`P(A)=1`,
      caption: "Достоверное событие",
      variables: String.raw`\(A\) — событие.`,
      conditions: "Событие происходит при любом исходе.",
      example: String.raw`Выпадение числа меньше 7 на кубике.`,
    },
    {
      t: "formula",
      latex: String.raw`P(A)=0`,
      caption: "Невозможное событие",
      variables: String.raw`\(A\) — событие.`,
      conditions: "Событие невозможно.",
      example: String.raw`Выпадение 0 на кубике.`,
    },
    {
      t: "formula",
      latex: String.raw`P(A)=\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}`,
      caption: "Выбор без возвращения",
      variables: String.raw`\(M\) — благоприятных, \(N\) — всего, \(k\) — выбрано.`,
      conditions: "Выбирают n объектов без возвращения; A — ровно k благоприятных.",
      example: String.raw`Гипергеометрическая вероятность.`,
    },
    {
      t: "theorem",
      title: "Свойства классической вероятности",
      statement: "Вероятность события лежит в отрезке [0; 1]; вероятность достоверного события равна 1, невозможного — 0.",
      conditions: "Конечное число равновозможных исходов.",
      proof: [
        { t: "p", text: "Число благоприятных исходов 0 ≤ m ≤ n." },
        { t: "p", text: "Поэтому 0 ≤ m/n ≤ 1; при m = n получаем 1, при m = 0 — 0." },
      ],
    },
    {
      t: "theorem",
      title: "Вероятность суммы несовместных событий",
      statement: String.raw`\(P(A\cup B)=P(A)+P(B)\) для несовместных событий.`,
      conditions: String.raw`\(A\cap B=\varnothing\).`,
      proof: [
        { t: "p", text: "Множества благоприятных исходов не пересекаются." },
        { t: "p", text: "Число благоприятных исходов объединения равно сумме, поэтому и вероятности складываются." },
      ],
    },
    {
      t: "theorem",
      title: "Противоположное событие",
      statement: String.raw`\(P(\bar A)=1-P(A)\).`,
      conditions: String.raw`\(A\) и \(\bar A\) — противоположные события.`,
      proof: [
        { t: "p", text: String.raw`События \(A\) и \(\bar A\) несовместны и вместе образуют всё пространство исходов.` },
        { t: "p", text: String.raw`По свойству суммы: \(P(A)+P(\bar A)=1\).` },
      ],
    },
    {
      t: "svg",
      title: "Урна с шарами",
      caption: "5 белых и 3 чёрных шара: вероятность вынуть белый равна 5/8.",
      svg: String.raw`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Урна с шарами">
  <g fill="currentColor" stroke="currentColor" stroke-width="2">
    <circle cx="120" cy="100" r="18" fill-opacity="0.15"/>
    <circle cx="170" cy="100" r="18" fill-opacity="0.15"/>
    <circle cx="220" cy="100" r="18" fill-opacity="0.15"/>
    <circle cx="120" cy="150" r="18" fill-opacity="0.15"/>
    <circle cx="170" cy="150" r="18" fill-opacity="0.15"/>
    <circle cx="270" cy="100" r="18"/>
    <circle cx="270" cy="150" r="18"/>
    <circle cx="220" cy="150" r="18"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="120" y="210">5 белых</text>
    <text x="250" y="210">3 чёрных</text>
    <text x="190" y="255">P = 5/8</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Классическая вероятность применяется в задачах на кубики, монеты, карты, урны и случайный выбор. Важно правильно определить общее число равновозможных исходов и число благоприятных.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Вероятность — доля удачных исходов среди всех равновозможных.",
    blocks: [
      {
        t: "p",
        text: "Если в урне 5 белых и 3 чёрных шара, вероятность белого — 5/8.",
      },
      {
        t: "p",
        text: "Вероятность всегда от 0 до 1; сумма вероятностей противоположных событий равна 1.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В урне 5 белых и 3 чёрных шара. Найдите вероятность вынуть белый шар.`,
      steps: [
        {
          text: "Всего исходов 8.",
          why: "5 + 3 = 8.",
        },
        {
          text: String.raw`\(P=\frac58\).`,
          why: "Классическое определение.",
        },
      ],
      answer: String.raw`\(\frac58\)`,
    },
    {
      title: "Средний пример",
      statement: "Бросают игральный кубик. Найдите вероятность выпадения шестёрки.",
      steps: [
        {
          text: "Всего исходов 6, благоприятный один.",
          why: "Классическое определение.",
        },
        {
          text: String.raw`\(P=\frac16\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac16\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Бросают игральный кубик. Найдите вероятность выпадения чётного числа.",
      steps: [
        {
          text: "Чётные грани: 2, 4, 6 — три исхода.",
          why: "Подсчёт благоприятных.",
        },
        {
          text: String.raw`\(P=\frac36=\frac12\).`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\frac12\)`,
    },
  ],

  problems: [
    {
      id: "prob-1",
      statement: String.raw`В урне 5 белых и 3 чёрных шара. Какова вероятность вынуть белый шар?`,
      hints: [
        "Всего шаров 8.",
        String.raw`\(5/8\).`,
      ],
      answer: String.raw`\(\frac58\)`,
      check: ["5/8", "0.625", "0,625"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac58.` },
      ],
    },
    {
      id: "prob-2",
      statement: "Бросают игральный кубик. Найдите вероятность выпадения шестёрки.",
      hints: [
        "Благоприятный исход один из шести.",
        String.raw`\(1/6\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.167", "0,167"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac16.` },
      ],
    },
    {
      id: "prob-3",
      statement: "Бросают игральный кубик. Найдите вероятность выпадения чётного числа.",
      hints: [
        "Чётные грани: 2, 4, 6.",
        String.raw`\(3/6=1/2\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac12.` },
      ],
    },
    {
      id: "prob-4",
      statement: "В классе 20 учеников, из них 8 мальчиков. Найдите вероятность случайно выбрать мальчика.",
      hints: [
        "Благоприятных 8 из 20.",
        String.raw`\(8/20=2/5\).`,
      ],
      answer: String.raw`\(\frac25\)`,
      check: ["2/5", "0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac25.` },
      ],
    },
    {
      id: "prob-5",
      statement: "Монету бросают один раз. Найдите вероятность выпадения орла.",
      hints: [
        "Два равновозможных исхода.",
        String.raw`\(1/2\).`,
      ],
      answer: String.raw`\(\frac12\)`,
      check: ["1/2", "0.5", "0,5"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac12.` },
      ],
    },
    {
      id: "prob-6",
      statement: "В коробке 4 красных и 6 синих карандашей. Найдите вероятность вынуть красный карандаш.",
      hints: [
        "Всего 10 карандашей.",
        String.raw`\(4/10=2/5\).`,
      ],
      answer: String.raw`\(\frac25\)`,
      check: ["2/5", "0.4", "0,4"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac25.` },
      ],
    },
    {
      id: "prob-7",
      statement: "Бросают игральный кубик. Найдите вероятность выпадения числа больше 4.",
      hints: [
        "Подходят 5 и 6.",
        String.raw`\(2/6=1/3\).`,
      ],
      answer: String.raw`\(\frac13\)`,
      check: ["1/3", "0.333", "0,333"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac13.` },
      ],
    },
    {
      id: "prob-8",
      statement: "В коробке 5 исправных и 1 бракованная деталь. Найдите вероятность вынуть бракованную деталь.",
      hints: [
        "Одна бракованная из шести.",
        String.raw`\(1/6\).`,
      ],
      answer: String.raw`\(\frac16\)`,
      check: ["1/6", "0.167", "0,167"],
      solution: [
        { t: "formula", latex: String.raw`P=\frac16.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают вероятность больше 1 или меньше 0.",
    "Неверно определяют общее число равновозможных исходов.",
    "Путают благоприятные и все исходы.",
    "Применяют классическое определение, когда исходы неравновозможны.",
    "Забывают, что сумма вероятностей противоположных событий равна 1.",
    "Не учитывают, что события могут быть зависимыми.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Классическая вероятность", String.raw`\(P=m/n\)`],
      ["Через множества", String.raw`\(P=|A|/|\Omega|\)`],
      ["Диапазон", String.raw`\(0\le P\le1\)`],
      ["Достоверное", String.raw`\(P=1\)`],
      ["Невозможное", String.raw`\(P=0\)`],
      ["Противоположное", String.raw`\(P(\bar A)=1-P(A)\)`],
      ["Несовместные", String.raw`\(P(A\cup B)=P(A)+P(B)\)`],
      ["Выбор без возвращения", String.raw`\(\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}\)`],
    ],
  },

  cards: [
    {
      id: "prob-card-1",
      front: "Классическая вероятность?",
      back: "P = m/n.",
    },
    {
      id: "prob-card-2",
      front: "Вероятность выпадения 6 на кубике?",
      back: "1/6.",
    },
    {
      id: "prob-card-3",
      front: "Чему равна вероятность противоположного события?",
      back: "1 − P(A).",
    },
  ],

  related: ["math-prob-theorems", "math-comb-rules", "math-prob-stats"],
};
