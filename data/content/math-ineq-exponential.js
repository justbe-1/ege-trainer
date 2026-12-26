/* ============================================================
   Тема «Показательные неравенства».
   Раздел: Неравенства и метод интервалов (математика).
   ============================================================ */

export default {
  id: "math-ineq-exponential",

  theory: [
    { t: "h", text: "Показательные неравенства" },
    {
      t: "definition",
      term: "Показательное неравенство",
      text: "Неравенство, в котором неизвестное находится в показателе степени.",
    },
    {
      t: "p",
      text: "При приведении к одному основанию нужно учитывать, больше ли основание единицы. При a > 1 показательная функция возрастает, при 0 < a < 1 — убывает.",
    },
    {
      t: "formula",
      latex: String.raw`a>1:\ a^u>a^v\Leftrightarrow u>v`,
      caption: "Сравнение степеней при a > 1",
      variables: String.raw`\(a>1\).`,
      conditions: "Функция a^x возрастает; знак неравенства сохраняется.",
      example: String.raw`\(2^x>8=2^3\Rightarrow x>3\).`,
    },
    {
      t: "formula",
      latex: String.raw`0<a<1:\ a^u>a^v\Leftrightarrow u<v`,
      caption: "Сравнение степеней при 0 < a < 1",
      variables: String.raw`\(0<a<1\).`,
      conditions: "Функция a^x убывает; знак неравенства меняется.",
      example: String.raw`\(\left(\frac12\right)^x>4=\left(\frac12\right)^{-2}\Rightarrow x<-2\).`,
    },
    {
      t: "formula",
      latex: String.raw`a>1:\ a^u<a^v\Leftrightarrow u<v`,
      caption: "Неравенство со знаком < при a > 1",
      variables: String.raw`\(a>1\).`,
      conditions: "Знак сохраняется.",
      example: String.raw`\(3^x<27\Rightarrow x<3\).`,
    },
    {
      t: "formula",
      latex: String.raw`0<a<1:\ a^u<a^v\Leftrightarrow u>v`,
      caption: "Неравенство со знаком < при 0 < a < 1",
      variables: String.raw`\(0<a<1\).`,
      conditions: "Знак меняется на противоположный.",
      example: String.raw`\(\left(\frac13\right)^x<9\Rightarrow x>-2\).`,
    },
    {
      t: "formula",
      latex: String.raw`a>1,\ b>0:\ a^x>b\Leftrightarrow x>\log_a b`,
      caption: "Неравенство a^x > b при a > 1",
      variables: String.raw`\(a>1\), \(b>0\).`,
      conditions: "Переход к логарифму сохраняет знак.",
      example: String.raw`\(2^x>5\Leftrightarrow x>\log_2 5\).`,
    },
    {
      t: "formula",
      latex: String.raw`0<a<1,\ b>0:\ a^x>b\Leftrightarrow x<\log_a b`,
      caption: "Неравенство a^x > b при 0 < a < 1",
      variables: String.raw`\(0<a<1\), \(b>0\).`,
      conditions: "Знак неравенства меняется.",
      example: String.raw`\(\left(\frac12\right)^x>3\Leftrightarrow x<\log_{1/2}3\).`,
    },
    {
      t: "formula",
      latex: String.raw`a^x>0`,
      caption: "Положительность степени",
      variables: String.raw`\(a>0\).`,
      conditions: "При любом x значение положительно.",
      example: String.raw`\(2^x>0\) для всех x.`,
    },
    {
      t: "formula",
      latex: String.raw`a>1:\ a^x>1\Leftrightarrow x>0`,
      caption: "Сравнение с единицей при a > 1",
      variables: String.raw`\(a>1\).`,
      conditions: "Единица — это a^0.",
      example: String.raw`\(5^x>1\Leftrightarrow x>0\).`,
    },
    {
      t: "formula",
      latex: String.raw`0<a<1:\ a^x>1\Leftrightarrow x<0`,
      caption: "Сравнение с единицей при 0 < a < 1",
      variables: String.raw`\(0<a<1\).`,
      conditions: "При убывающей функции знак меняется.",
      example: String.raw`\(\left(\frac12\right)^x>1\Leftrightarrow x<0\).`,
    },
    {
      t: "formula",
      latex: String.raw`t=a^{f(x)}>0`,
      caption: "Замена переменной",
      variables: String.raw`\(a>0\), \(a\ne1\).`,
      conditions: "После замены учитывают t > 0.",
      example: String.raw`\(4^x-5\cdot2^x+4>0\): \(t=2^x>0\), \(t^2-5t+4>0\).`,
    },
    {
      t: "theorem",
      title: "Сравнение степеней при a > 1",
      statement: String.raw`При \(a>1\): \(a^u>a^v\Leftrightarrow u>v\) и \(a^u<a^v\Leftrightarrow u<v\).`,
      conditions: String.raw`\(a>1\).`,
      proof: [
        { t: "p", text: String.raw`Показательная функция \(y=a^x\) при \(a>1\) строго возрастает.` },
        { t: "p", text: "Поэтому большему показателю соответствует большее значение степени, и знак неравенства сохраняется." },
      ],
    },
    {
      t: "theorem",
      title: "Сравнение степеней при 0 < a < 1",
      statement: String.raw`При \(0<a<1\): \(a^u>a^v\Leftrightarrow u<v\) и \(a^u<a^v\Leftrightarrow u>v\).`,
      conditions: String.raw`\(0<a<1\).`,
      proof: [
        { t: "p", text: String.raw`Показательная функция \(y=a^x\) при \(0<a<1\) строго убывает.` },
        { t: "p", text: "Поэтому при переходе к показателям знак неравенства меняется на противоположный." },
      ],
    },
    {
      t: "theorem",
      title: "Переход к логарифму",
      statement: String.raw`При \(a>1\), \(b>0\): \(a^x>b\Leftrightarrow x>\log_a b\). При \(0<a<1\), \(b>0\): \(a^x>b\Leftrightarrow x<\log_a b\).`,
      conditions: String.raw`\(a>0\), \(a\ne1\), \(b>0\).`,
      proof: [
        { t: "p", text: String.raw`Логарифмируем обе части по основанию a.` },
        { t: "p", text: String.raw`При \(a>1\) знак сохраняется, при \(0<a<1\) меняется.` },
      ],
    },
    {
      t: "graph",
      title: String.raw`Графики \(y=2^x\) и \(y=(1/2)^x\)`,
      options: {
        data: [
          { fn: "2^x" },
          { fn: "0.5^x" },
        ],
        xDomain: [-2, 2],
        yDomain: [-0.2, 4.2],
      },
    },
    {
      t: "olist",
      items: [
        "Привести обе части к степеням с одинаковым основанием.",
        "Если основание больше 1, знак неравенства сохраняется; если от 0 до 1 — меняется.",
        "При замене t = a^{f(x)} учитывать t > 0.",
        "Записать ответ с учётом строгости неравенства.",
      ],
    },
    {
      t: "p",
      text: "Показательные неравенства применяются в задачах на рост и распад, сложные проценты и оценки. Если основание меньше единицы, удобно перейти к основанию больше 1, например заменить (1/2)^x на 2^{-x}.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Приведи степени к одному основанию и сравнивай показатели.",
    blocks: [
      {
        t: "p",
        text: "Если основание больше 1, при переходе к показателям знак неравенства не меняется. Если основание между 0 и 1 — меняется.",
      },
      {
        t: "p",
        text: "Например, 2^x > 8 = 2³ даёт x > 3, а (1/2)^x > 4 = (1/2)^(-2) даёт x < −2.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Решите неравенство \(2^x>8\).`,
      steps: [
        {
          text: String.raw`\(8=2^3\); основание 2 > 1.`,
          why: "Привели к одному основанию.",
        },
        {
          text: String.raw`\(x>3\).`,
          why: "Знак неравенства сохраняется.",
        },
      ],
      answer: String.raw`\(x>3\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Решите неравенство \(3^{2x-1}\ge27\).`,
      steps: [
        {
          text: String.raw`\(27=3^3\); основание 3 > 1.`,
          why: "Одинаковое основание.",
        },
        {
          text: String.raw`\(2x-1\ge3\).`,
          why: "Знак сохраняется.",
        },
        {
          text: String.raw`\(x\ge2\).`,
          why: "Решили линейное неравенство.",
        },
      ],
      answer: String.raw`\(x\ge2\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Решите неравенство \(4^x-5\cdot2^x+4>0\).`,
      steps: [
        {
          text: String.raw`\(4^x=(2^x)^2\); замена \(t=2^x>0\).`,
          why: "Свели к квадратному неравенству.",
        },
        {
          text: String.raw`\(t^2-5t+4>0\Rightarrow t<1\) или \(t>4\).`,
          why: "Решили квадратное неравенство.",
        },
        {
          text: String.raw`С учётом \(t>0\): \(0<t<1\) или \(t>4\).`,
          why: "Условие положительности.",
        },
        {
          text: String.raw`\(2^x<1\Rightarrow x<0\); \(2^x>4\Rightarrow x>2\).`,
          why: "Вернулись к x.",
        },
      ],
      answer: String.raw`\(x<0\ \vee\ x>2\)`,
    },
  ],

  problems: [
    {
      id: "ine-1",
      statement: String.raw`Решите неравенство \(2^x>16\).`,
      hints: [
        String.raw`\(16=2^4\).`,
        "Основание 2 > 1.",
      ],
      answer: String.raw`\(x>4\)`,
      check: ["x>4"],
      solution: [
        { t: "formula", latex: String.raw`2^x>2^4\Rightarrow x>4.` },
      ],
    },
    {
      id: "ine-2",
      statement: String.raw`Решите неравенство \(3^x<\frac19\).`,
      hints: [
        String.raw`\(\frac19=3^{-2}\).`,
        "Основание 3 > 1.",
      ],
      answer: String.raw`\(x<-2\)`,
      check: ["x<-2", "x<−2"],
      solution: [
        { t: "formula", latex: String.raw`3^x<3^{-2}\Rightarrow x<-2.` },
      ],
    },
    {
      id: "ine-3",
      statement: String.raw`Решите неравенство \(\left(\frac13\right)^x<9\).`,
      hints: [
        String.raw`\(9=3^2\).`,
        "Основание 1/3 < 1, знак меняется.",
      ],
      answer: String.raw`\(x>-2\)`,
      check: ["x>-2", "x>−2"],
      solution: [
        { t: "formula", latex: String.raw`\left(\frac13\right)^x<3^2\Rightarrow 3^{-x}<3^2\Rightarrow -x<2\Rightarrow x>-2.` },
      ],
    },
    {
      id: "ine-4",
      statement: String.raw`Решите неравенство \(5^{2x-1}\le125\).`,
      hints: [
        String.raw`\(125=5^3\).`,
        String.raw`\(2x-1\le3\).`,
      ],
      answer: String.raw`\(x\le2\)`,
      check: ["x<=2", "x≤2", "x≤2"],
      solution: [
        { t: "formula", latex: String.raw`2x-1\le3\Rightarrow x\le2.` },
      ],
    },
    {
      id: "ine-5",
      statement: String.raw`Решите неравенство \(2^{x+1}+2^x>12\).`,
      hints: [
        String.raw`\(2^{x+1}=2\cdot2^x\).`,
        String.raw`\(3\cdot2^x>12\).`,
      ],
      answer: String.raw`\(x>2\)`,
      check: ["x>2"],
      solution: [
        { t: "formula", latex: String.raw`3\cdot2^x>12\Rightarrow 2^x>4\Rightarrow x>2.` },
      ],
    },
    {
      id: "ine-6",
      statement: String.raw`Решите неравенство \(4^x-3\cdot2^x-4>0\).`,
      hints: [
        "Замена t = 2^x > 0.",
        String.raw`\(t^2-3t-4>0\).`,
      ],
      answer: String.raw`\(x>2\)`,
      check: ["x>2"],
      solution: [
        { t: "formula", latex: String.raw`t=2^x>0,\quad t^2-3t-4>0\Rightarrow t>4.` },
        { t: "formula", latex: String.raw`2^x>4\Rightarrow x>2.` },
      ],
    },
    {
      id: "ine-7",
      statement: String.raw`Решите неравенство \(9^x<3^{x+1}\).`,
      hints: [
        String.raw`\(9^x=3^{2x}\).`,
        String.raw`\(2x<x+1\).`,
      ],
      answer: String.raw`\(x<1\)`,
      check: ["x<1"],
      solution: [
        { t: "formula", latex: String.raw`3^{2x}<3^{x+1}\Rightarrow 2x<x+1\Rightarrow x<1.` },
      ],
    },
    {
      id: "ine-8",
      statement: String.raw`Решите неравенство \(2^{x^2}>2^{3x}\).`,
      hints: [
        "Основание 2 > 1.",
        String.raw`\(x^2>3x\).`,
      ],
      answer: String.raw`\(x<0\ \vee\ x>3\)`,
      check: ["x<0 or x>3", "x<0 или x>3", "x<0∪x>3"],
      solution: [
        { t: "formula", latex: String.raw`x^2>3x\Rightarrow x(x-3)>0\Rightarrow x<0\ \vee\ x>3.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают поменять знак неравенства при основании 0 < a < 1.",
    "Приводят к одинаковому основанию, но не учитывают направление монотонности.",
    String.raw`Считают, что \(a^x>0\) можно не учитывать; это важно при замене t = a^x.`,
    "Не проверяют условие t > 0 после замены.",
    "Забывают, что основание должно быть положительным и не равным единице.",
    "Не учитывают строгость неравенства при записи ответа.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Правило", "Запись"],
    rows: [
      ["a > 1", String.raw`\(a^u>a^v\Leftrightarrow u>v\)`],
      ["0 < a < 1", String.raw`\(a^u>a^v\Leftrightarrow u<v\)`],
      ["a > 1, b > 0", String.raw`\(a^x>b\Leftrightarrow x>\log_a b\)`],
      ["0 < a < 1, b > 0", String.raw`\(a^x>b\Leftrightarrow x<\log_a b\)`],
      ["Положительность", String.raw`\(a^x>0\)`],
      ["Сравнение с 1", String.raw`\(a>1: a^x>1\Leftrightarrow x>0\)`],
      ["Сравнение с 1", String.raw`\(0<a<1: a^x>1\Leftrightarrow x<0\)`],
      ["Замена", String.raw`\(t=a^{f(x)}>0\)`],
    ],
  },

  cards: [
    {
      id: "ine-card-1",
      front: "Как решить a^x > a^y при a > 1?",
      back: "x > y.",
    },
    {
      id: "ine-card-2",
      front: "Как решить a^x > a^y при 0 < a < 1?",
      back: "x < y.",
    },
    {
      id: "ine-card-3",
      front: "Какое условие для t = a^{f(x)}?",
      back: "t > 0.",
    },
  ],

  related: ["math-eq-exponential", "math-pow-properties", "math-log-def"],
};
