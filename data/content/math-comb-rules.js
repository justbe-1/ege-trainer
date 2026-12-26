/* ============================================================
   Тема «Правила суммы и произведения».
   Раздел: Комбинаторика (математика).
   ============================================================ */

export default {
  id: "math-comb-rules",

  theory: [
    { t: "h", text: "Правило суммы" },
    {
      t: "definition",
      term: "Правило суммы",
      text: "Если некоторый объект можно выбрать m способами, а другой — n несовместными способами, то выбрать один из них можно m + n способами.",
    },
    {
      t: "formula",
      latex: String.raw`N=m+n`,
      caption: "Правило суммы для двух вариантов",
      variables: String.raw`\(m,n\) — числа способов.`,
      conditions: "Случаи несовместны.",
      example: String.raw`3 супа и 4 вторых: выбрать одно блюдо — 7 способов.`,
    },
    {
      t: "formula",
      latex: String.raw`N=n_1+n_2+\ldots+n_k`,
      caption: "Обобщённое правило суммы",
      variables: String.raw`\(n_i\) — число способов в i-м случае.`,
      conditions: "Случаи попарно несовместны.",
      example: String.raw`Три группы по 2, 3 и 4 — всего 9.`,
    },
    {
      t: "formula",
      latex: String.raw`N=m+n-k`,
      caption: "Два пересекающихся множества",
      variables: String.raw`\(k\) — число общих способов.`,
      conditions: "Случаи могут пересекаться.",
      example: String.raw`\(m=5\), \(n=4\), \(k=2\): \(N=7\).`,
    },
    {
      t: "formula",
      latex: String.raw`N=m_1+m_2+m_3-m_{12}-m_{13}-m_{23}+m_{123}`,
      caption: "Три множества",
      variables: String.raw`\(m_{ij}\) — размеры пересечений.`,
      conditions: "Формула включений-исключений для трёх множеств.",
      example: String.raw`Учитываются все пересечения.`,
    },
    { t: "h", text: "Правило произведения" },
    {
      t: "definition",
      term: "Правило произведения",
      text: "Если первый выбор можно сделать m способами, а при каждом из них второй — n способами, то пару выборов можно сделать m · n способами.",
    },
    {
      t: "formula",
      latex: String.raw`N=m\cdot n`,
      caption: "Правило произведения",
      variables: String.raw`\(m,n\) — числа способов.`,
      conditions: "Выборы независимы.",
      example: String.raw`3 супа и 4 вторых: обед — 12 способов.`,
    },
    {
      t: "formula",
      latex: String.raw`N=n_1n_2\ldots n_k`,
      caption: "Обобщённое правило произведения",
      variables: String.raw`\(n_i\) — число вариантов на i-м шаге.`,
      conditions: "Выборы на шагах независимы.",
      example: String.raw`4 рубашки, 3 брюк, 2 пары обуви: 24 комплекта.`,
    },
    {
      t: "formula",
      latex: String.raw`N=n^k`,
      caption: "Выбор с повторением",
      variables: String.raw`\(n\) — число вариантов, \(k\) — число позиций.`,
      conditions: "На каждой позиции варианты независимы и повторяются.",
      example: String.raw`Кодовый замок с 10 цифрами на 3 позициях: \(10^3\).`,
    },
    {
      t: "formula",
      latex: String.raw`N=2^n`,
      caption: "Число подмножеств",
      variables: String.raw`\(n\) — число элементов.`,
      conditions: "Каждый элемент либо входит, либо нет.",
      example: String.raw`Для 3 элементов — 8 подмножеств.`,
    },
    {
      t: "formula",
      latex: String.raw`N=m_1n_1+m_2n_2`,
      caption: "Сумма произведений для двух случаев",
      variables: String.raw`\(m_i,n_i\) — числа способов.`,
      conditions: "Случаи несовместны; внутри каждого — произведение.",
      example: String.raw`Два варианта маршрута с разными этапами.`,
    },
    {
      t: "formula",
      latex: String.raw`N=m_1n_1+\ldots+m_sn_s`,
      caption: "Обобщённая сумма произведений",
      variables: String.raw`\(m_i,n_i\) — числа способов.`,
      conditions: "Случаи несовместны.",
      example: String.raw`Несколько независимых вариантов.`,
    },
    {
      t: "theorem",
      title: "Правило суммы",
      statement: String.raw`Если множества способов не пересекаются, то \(N=m+n\).`,
      conditions: "Случаи несовместны.",
      proof: [
        { t: "p", text: "Объединение двух непересекающихся множеств содержит сумму их элементов." },
      ],
    },
    {
      t: "theorem",
      title: "Правило произведения",
      statement: String.raw`Если выборы независимы, то \(N=m\cdot n\).`,
      conditions: "Для каждого из m первых выборов есть n вторых.",
      proof: [
        { t: "p", text: "Пары образуют прямоугольную таблицу m × n." },
        { t: "p", text: "Число клеток равно произведению m·n." },
      ],
    },
    {
      t: "theorem",
      title: "Формула включений-исключений",
      statement: String.raw`Для двух множеств \(N=m+n-k\), где k — размер пересечения.`,
      conditions: "Множества могут пересекаться.",
      proof: [
        { t: "p", text: "Сумма m + n считает общие элементы дважды." },
        { t: "p", text: "Вычитание k восстанавливает правильное число." },
      ],
    },
    {
      t: "svg",
      title: "Правило произведения",
      caption: "3 варианта первого выбора и 4 варианта второго дают 3 · 4 = 12 пар.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Правило произведения">
  <g fill="currentColor">
    <circle cx="150" cy="90" r="7"/><circle cx="230" cy="90" r="7"/><circle cx="310" cy="90" r="7"/><circle cx="390" cy="90" r="7"/>
    <circle cx="150" cy="160" r="7"/><circle cx="230" cy="160" r="7"/><circle cx="310" cy="160" r="7"/><circle cx="390" cy="160" r="7"/>
    <circle cx="150" cy="230" r="7"/><circle cx="230" cy="230" r="7"/><circle cx="310" cy="230" r="7"/><circle cx="390" cy="230" r="7"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="240" y="295">3 × 4 = 12</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Правила суммы и произведения — основа комбинаторики. При решении задач важно определить, складываются ли варианты («или») или перемножаются («и»), а также проверять независимость выборов.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "«И» — умножаем, «или» — складываем.",
    blocks: [
      {
        t: "p",
        text: "3 супа и 4 вторых дают 3 · 4 = 12 обедов. Выбрать один суп из 3 или одно второе из 4 — 7 способов.",
      },
      {
        t: "p",
        text: "Если варианты пересекаются, нужно вычесть общие способы.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`В меню 3 супа и 4 вторых блюда. Сколькими способами можно составить обед из одного супа и одного второго?`,
      steps: [
        {
          text: String.raw`\(N=3\cdot4\).`,
          why: "Правило произведения.",
        },
        {
          text: String.raw`\(N=12\).`,
          why: "Вычисление.",
        },
      ],
      answer: "12",
    },
    {
      title: "Средний пример",
      statement: String.raw`Из города A в B ведут 2 дороги, из B в C — 3. Сколько маршрутов из A в C через B?`,
      steps: [
        {
          text: String.raw`\(N=2\cdot3\).`,
          why: "Правило произведения.",
        },
        {
          text: String.raw`\(N=6\).`,
          why: "Вычисление.",
        },
      ],
      answer: "6",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "У Пети 4 рубашки, 5 брюк и 2 пары обуви. Сколько различных комплектов он может составить?",
      steps: [
        {
          text: String.raw`\(N=4\cdot5\cdot2\).`,
          why: "Обобщённое правило произведения.",
        },
        {
          text: String.raw`\(N=40\).`,
          why: "Вычисление.",
        },
      ],
      answer: "40",
    },
  ],

  problems: [
    {
      id: "combr-1",
      statement: String.raw`В меню 3 супа и 4 вторых блюда. Сколькими способами можно составить обед из одного супа и одного второго?`,
      hints: [
        String.raw`\(N=3\cdot4\).`,
        "Ответ 12.",
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`N=12.` },
      ],
    },
    {
      id: "combr-2",
      statement: String.raw`Из города A в B ведут 2 дороги, из B в C — 3. Сколько маршрутов из A в C через B?`,
      hints: [
        String.raw`\(2\cdot3\).`,
        "Ответ 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`N=6.` },
      ],
    },
    {
      id: "combr-3",
      statement: String.raw`У Васи 3 рубашки и 2 пары брюк. Сколько различных комплектов он может составить?`,
      hints: [
        String.raw`\(3\cdot2\).`,
        "Ответ 6.",
      ],
      answer: "6",
      check: ["6"],
      solution: [
        { t: "formula", latex: String.raw`N=6.` },
      ],
    },
    {
      id: "combr-4",
      statement: String.raw`В автомате 4 напитка и 5 закусок. Сколько пар «напиток + закуска» можно купить?`,
      hints: [
        String.raw`\(4\cdot5\).`,
        "Ответ 20.",
      ],
      answer: "20",
      check: ["20"],
      solution: [
        { t: "formula", latex: String.raw`N=20.` },
      ],
    },
    {
      id: "combr-5",
      statement: String.raw`Из A в B ведут 3 дороги, из B в C — 4. Сколько маршрутов из A в C через B?`,
      hints: [
        String.raw`\(3\cdot4\).`,
        "Ответ 12.",
      ],
      answer: "12",
      check: ["12"],
      solution: [
        { t: "formula", latex: String.raw`N=12.` },
      ],
    },
    {
      id: "combr-6",
      statement: String.raw`На полке 5 книг и 3 журнала. Сколькими способами можно выбрать одну книгу или один журнал?`,
      hints: [
        "Правило суммы.",
        String.raw`\(5+3=8\).`,
      ],
      answer: "8",
      check: ["8"],
      solution: [
        { t: "formula", latex: String.raw`N=8.` },
      ],
    },
    {
      id: "combr-7",
      statement: String.raw`В кафе 4 вида напитков и 3 вида десертов. Сколькими способами можно выбрать один напиток или один десерт?`,
      hints: [
        "Правило суммы.",
        String.raw`\(4+3=7\).`,
      ],
      answer: "7",
      check: ["7"],
      solution: [
        { t: "formula", latex: String.raw`N=7.` },
      ],
    },
    {
      id: "combr-8",
      statement: String.raw`У Пети 4 рубашки, 3 пары брюк и 2 пары обуви. Сколько комплектов он может составить?`,
      hints: [
        String.raw`\(4\cdot3\cdot2\).`,
        "Ответ 24.",
      ],
      answer: "24",
      check: ["24"],
      solution: [
        { t: "formula", latex: String.raw`N=24.` },
      ],
    },
  ],

  commonMistakes: [
    "Складывают варианты, когда выборы должны выполняться одновременно, и наоборот.",
    "Не проверяют независимость выборов.",
    "Забывают вычесть общие способы при пересекающихся множествах.",
    "Применяют правило произведения, когда варианты взаимоисключающие.",
    "Путают «и» и «или» в условии задачи.",
    "Не учитывают порядок действий в многошаговом выборе.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Сумма", String.raw`\(N=m+n\)`],
      ["Произведение", String.raw`\(N=m\cdot n\)`],
      ["Обобщённая сумма", String.raw`\(N=n_1+\ldots+n_k\)`],
      ["Обобщённое произведение", String.raw`\(N=n_1\ldots n_k\)`],
      ["Пересечение", String.raw`\(N=m+n-k\)`],
      ["Три множества", String.raw`\(N=m_1+m_2+m_3-m_{12}-m_{13}-m_{23}+m_{123}\)`],
      ["Повторение", String.raw`\(N=n^k\)`],
      ["Подмножества", String.raw`\(N=2^n\)`],
    ],
  },

  cards: [
    {
      id: "combr-card-1",
      front: "Правило произведения?",
      back: "N = m · n.",
    },
    {
      id: "combr-card-2",
      front: "Правило суммы?",
      back: "N = m + n для несовместных случаев.",
    },
    {
      id: "combr-card-3",
      front: "Что означает «И» в комбинаторике?",
      back: "Умножение.",
    },
  ],

  related: ["math-comb-arrangements", "math-comb-binomial", "math-prob-classical"],
};
