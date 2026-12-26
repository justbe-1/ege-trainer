/* ============================================================
   Тема «Задачи на движение».
   Раздел: Текстовые задачи (математика).
   ============================================================ */

export default {
  id: "math-word-motion",

  theory: [
    { t: "h", text: "Основная формула движения" },
    {
      t: "definition",
      term: "Скорость",
      text: String.raw`Путь, пройденный за единицу времени: \(v=S/t\).`,
    },
    {
      t: "formula",
      latex: String.raw`S=vt`,
      caption: "Формула пути",
      variables: String.raw`\(S\) — путь, \(v\) — скорость, \(t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(60\cdot3=180\) км.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{S}{t}`,
      caption: "Скорость",
      variables: String.raw`\(S\) — путь, \(t\) — время.`,
      conditions: String.raw`\(t>0\).`,
      example: String.raw`\(240/4=60\) км/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac{S}{v}`,
      caption: "Время",
      variables: String.raw`\(S\) — путь, \(v\) — скорость.`,
      conditions: String.raw`\(v>0\).`,
      example: String.raw`\(20/5=4\) ч.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{avg}}=\frac{S_1+S_2+\ldots+S_n}{t_1+t_2+\ldots+t_n}`,
      caption: "Средняя скорость",
      variables: String.raw`\(S_i\) — участки пути, \(t_i\) — время на них.`,
      conditions: "Средняя скорость — весь путь на всё время.",
      example: String.raw`Туда 60 км/ч, обратно 40 км/ч: средняя 48 км/ч.`,
    },
    { t: "h", text: "Встречное движение и вдогонку" },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{app}}=v_1+v_2`,
      caption: "Скорость сближения",
      variables: String.raw`\(v_1,v_2\) — скорости тел.`,
      conditions: "Движение навстречу.",
      example: String.raw`\(40+20=60\) км/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac{S}{v_1+v_2}`,
      caption: "Время до встречи",
      variables: String.raw`\(S\) — расстояние между телами.`,
      conditions: "Движение навстречу.",
      example: String.raw`\(120/(40+20)=2\) ч.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{purs}}=v_1-v_2`,
      caption: "Скорость сближения при погоне",
      variables: String.raw`\(v_1>v_2\) — скорости.`,
      conditions: "Движение в одном направлении.",
      example: String.raw`\(80-60=20\) км/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac{S}{v_1-v_2}`,
      caption: "Время до догоняния",
      variables: String.raw`\(S\) — начальное расстояние.`,
      conditions: "Движение в одном направлении, v₁ > v₂.",
      example: String.raw`\(40/(80-60)=2\) ч.`,
    },
    { t: "h", text: "Движение по реке" },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{down}}=v+u`,
      caption: "Скорость по течению",
      variables: String.raw`\(v\) — собственная скорость, \(u\) — скорость течения.`,
      conditions: "Движение по течению.",
      example: String.raw`\(18+2=20\) км/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{up}}=v-u`,
      caption: "Скорость против течения",
      variables: String.raw`\(v\) — собственная скорость, \(u\) — скорость течения.`,
      conditions: "Движение против течения.",
      example: String.raw`\(18-2=16\) км/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`u=\frac{v_{\mathrm{down}}-v_{\mathrm{up}}}{2}`,
      caption: "Скорость течения",
      variables: String.raw`\(v_{\mathrm{down}},v_{\mathrm{up}}\) — скорости по и против течения.`,
      conditions: "По известным скоростям.",
      example: String.raw`\((20-16)/2=2\) км/ч.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{v_{\mathrm{down}}+v_{\mathrm{up}}}{2}`,
      caption: "Собственная скорость",
      variables: String.raw`\(v_{\mathrm{down}},v_{\mathrm{up}}\) — скорости по и против течения.`,
      conditions: "По известным скоростям.",
      example: String.raw`\((20+16)/2=18\) км/ч.`,
    },
    {
      t: "theorem",
      title: "Формула пути",
      statement: String.raw`\(S=vt\), \(v=S/t\), \(t=S/v\).`,
      conditions: "Равномерное движение.",
      proof: [
        { t: "p", text: "Скорость — путь за единицу времени." },
        { t: "p", text: "Умножение скорости на время даёт путь." },
      ],
    },
    {
      t: "theorem",
      title: "Встречное движение и погоня",
      statement: String.raw`При встречном движении скорости складываются, при погоне — вычитаются.`,
      conditions: "Движение по одной прямой.",
      proof: [
        { t: "p", text: "При встречном движении расстояние сокращается со скоростью v₁ + v₂." },
        { t: "p", text: "При погоне — со скоростью v₁ − v₂." },
      ],
    },
    {
      t: "theorem",
      title: "Движение по реке",
      statement: String.raw`\(v_{\mathrm{down}}=v+u\), \(v_{\mathrm{up}}=v-u\).`,
      conditions: "Собственная скорость v, течение u.",
      proof: [
        { t: "p", text: "Течение помогает при движении по течению и мешает против." },
        { t: "p", text: "Скорости складываются или вычитаются." },
      ],
    },
    {
      t: "graph",
      title: "Встречное движение",
      options: {
        data: [
          { fn: "60*x" },
          { fn: "180-40*x" },
        ],
        xDomain: [0, 3],
        yDomain: [0, 200],
      },
    },
    {
      t: "p",
      text: "В задачах на движение важно правильно определить, складываются или вычитаются скорости, и следить за единицами измерения. При встречном движении расстояние сокращается со скоростью сближения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Путь = скорость × время. При встрече скорости складываются, при погоне — вычитаются, течение помогает по течению и мешает против.",
    blocks: [
      {
        t: "p",
        text: "Если ехать 3 часа со скоростью 60 км/ч, проедешь 180 км.",
      },
      {
        t: "p",
        text: "Лодка с собственной скоростью 18 км/ч по течению 2 км/ч пойдёт 20 км/ч, против — 16 км/ч.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: "Автомобиль ехал 3 часа со скоростью 60 км/ч. Какое расстояние он проехал?",
      steps: [
        {
          text: String.raw`\(S=vt\).`,
          why: "Формула пути.",
        },
        {
          text: "S = 60 · 3 = 180 км.",
          why: "Вычисление.",
        },
      ],
      answer: "180 км",
    },
    {
      title: "Средний пример",
      statement: "Из пунктов A и B, расстояние между которыми 120 км, навстречу друг другу выехали два автомобиля со скоростями 40 и 20 км/ч. Через сколько часов они встретятся?",
      steps: [
        {
          text: String.raw`\(t=\frac{120}{40+20}\).`,
          why: "Скорость сближения.",
        },
        {
          text: "t = 2 ч.",
          why: "Вычисление.",
        },
      ],
      answer: "2 часа",
    },
    {
      title: "Уровень ЕГЭ",
      statement: "Собственная скорость катера 18 км/ч, скорость течения 2 км/ч. Найдите скорости катера по течению и против течения.",
      steps: [
        {
          text: String.raw`\(v_{\mathrm{down}}=18+2=20\) км/ч.`,
          why: "Формула по течению.",
        },
        {
          text: String.raw`\(v_{\mathrm{up}}=18-2=16\) км/ч.`,
          why: "Формула против течения.",
        },
      ],
      answer: "20 км/ч и 16 км/ч",
    },
  ],

  problems: [
    {
      id: "mot-1",
      statement: "Автомобиль ехал 3 часа со скоростью 60 км/ч. Какое расстояние он проехал?",
      hints: [
        String.raw`\(S=vt\).`,
        "Ответ 180 км.",
      ],
      answer: "180 км",
      check: ["180", "180км", "180 км"],
      solution: [
        { t: "formula", latex: String.raw`S=180.` },
      ],
    },
    {
      id: "mot-2",
      statement: "Поезд прошёл 240 км за 4 часа. Найдите его скорость.",
      hints: [
        String.raw`\(v=S/t\).`,
        "Ответ 60 км/ч.",
      ],
      answer: "60 км/ч",
      check: ["60", "60км/ч", "60 км/ч"],
      solution: [
        { t: "formula", latex: String.raw`v=60.` },
      ],
    },
    {
      id: "mot-3",
      statement: "Пешеход идёт со скоростью 5 км/ч. За какое время он пройдёт 20 км?",
      hints: [
        String.raw`\(t=S/v\).`,
        "Ответ 4 часа.",
      ],
      answer: "4 часа",
      check: ["4", "4ч", "4часа", "4 часа"],
      solution: [
        { t: "formula", latex: String.raw`t=4.` },
      ],
    },
    {
      id: "mot-4",
      statement: "Из пункта A в пункт B, расстояние между которыми 120 км, автомобиль едет со скоростью 40 км/ч. За какое время он доедет?",
      hints: [
        String.raw`\(t=S/v\).`,
        "Ответ 3 часа.",
      ],
      answer: "3 часа",
      check: ["3", "3ч", "3часа", "3 часа"],
      solution: [
        { t: "formula", latex: String.raw`t=3.` },
      ],
    },
    {
      id: "mot-5",
      statement: "Велосипедист проехал 45 км со скоростью 15 км/ч. Сколько времени он был в пути?",
      hints: [
        String.raw`\(t=S/v\).`,
        "Ответ 3 часа.",
      ],
      answer: "3 часа",
      check: ["3", "3ч", "3часа", "3 часа"],
      solution: [
        { t: "formula", latex: String.raw`t=3.` },
      ],
    },
    {
      id: "mot-6",
      statement: "Из пунктов A и B, расстояние между которыми 200 км, навстречу друг другу выехали два автомобиля со скоростями 60 и 40 км/ч. Через сколько часов они встретятся?",
      hints: [
        String.raw`\(t=\frac{200}{60+40}\).`,
        "Ответ 2 часа.",
      ],
      answer: "2 часа",
      check: ["2", "2ч", "2часа", "2 часа"],
      solution: [
        { t: "formula", latex: String.raw`t=2.` },
      ],
    },
    {
      id: "mot-7",
      statement: "Собственная скорость катера 18 км/ч, скорость течения 2 км/ч. Найдите скорость катера по течению.",
      hints: [
        String.raw`\(v_{\mathrm{down}}=v+u\).`,
        "Ответ 20 км/ч.",
      ],
      answer: "20 км/ч",
      check: ["20", "20км/ч", "20 км/ч"],
      solution: [
        { t: "formula", latex: String.raw`v_{\mathrm{down}}=20.` },
      ],
    },
    {
      id: "mot-8",
      statement: "Скорость катера по течению 20 км/ч, против течения 16 км/ч. Найдите собственную скорость катера.",
      hints: [
        String.raw`\(v=\frac{v_{\mathrm{down}}+v_{\mathrm{up}}}{2}\).`,
        String.raw`\((20+16)/2=18\).`,
      ],
      answer: "18 км/ч",
      check: ["18", "18км/ч", "18 км/ч"],
      solution: [
        { t: "formula", latex: String.raw`v=18.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают перевести минуты в часы или километры в метры.",
    "Путают скорость сближения и скорость удаления.",
    "При погоне складывают скорости вместо вычитания.",
    "Неверно учитывают течение: прибавляют его при движении против течения.",
    "Считают среднюю скорость как среднее арифметическое скоростей без учёта времени.",
    "Путают собственную скорость и скорость относительно земли.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Ситуация", "Формула"],
    rows: [
      ["Путь", String.raw`\(S=vt\)`],
      ["Скорость", String.raw`\(v=S/t\)`],
      ["Время", String.raw`\(t=S/v\)`],
      ["Средняя скорость", String.raw`\(\frac{\sum S_i}{\sum t_i}\)`],
      ["Навстречу", String.raw`\(v_1+v_2\)`],
      ["Вдогонку", String.raw`\(v_1-v_2\)`],
      ["По течению", String.raw`\(v+u\)`],
      ["Против течения", String.raw`\(v-u\)`],
      ["Скорость течения", String.raw`\((v_{\mathrm{down}}-v_{\mathrm{up}})/2\)`],
      ["Собственная скорость", String.raw`\((v_{\mathrm{down}}+v_{\mathrm{up}})/2\)`],
    ],
  },

  cards: [
    {
      id: "mot-card-1",
      front: "Формула пути?",
      back: "S = v · t.",
    },
    {
      id: "mot-card-2",
      front: "Как найти скорость?",
      back: "v = S / t.",
    },
    {
      id: "mot-card-3",
      front: "Как найти время?",
      back: "t = S / v.",
    },
  ],

  related: ["math-comp-arithmetic", "math-word-work", "math-eq-rational"],
};
