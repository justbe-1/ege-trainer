/* ============================================================
   Тема «Равноускоренное движение».
   Раздел: Кинематика (физика).
   ============================================================ */

export default {
  id: "phys-kin-accelerated",

  theory: [
    { t: "h", text: "Ускорение" },
    {
      t: "definition",
      term: "Равноускоренное движение",
      text: "Движение с постоянным ускорением, при котором скорость за равные промежутки времени изменяется на одну и ту же величину.",
    },
    {
      t: "definition",
      term: "Ускорение",
      text: String.raw`Быстрота изменения скорости: \(a=\frac{v-v_0}{t}\).`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{v-v_0}{t}`,
      caption: "Ускорение",
      variables: String.raw`\(v_0\) — начальная скорость, \(v\) — конечная скорость.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(v_0=0\), \(v=10\) м/с, \(t=5\) с: \(a=2\) м/с².`,
    },
    {
      t: "law",
      title: "Скорость при равноускоренном движении",
      statement: String.raw`Скорость линейно зависит от времени: \(v=v_0+at\).`,
      formula: String.raw`v=v_0+at`,
      conditions: "Постоянное ускорение.",
      meaning: "За каждую секунду скорость изменяется на величину a.",
    },
    {
      t: "formula",
      latex: String.raw`v=v_0+at`,
      caption: "Скорость",
      variables: String.raw`\(a\) — ускорение, \(t\) — время.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(4+2\cdot3=10\) м/с.`,
    },
    { t: "h", text: "Путь и перемещение" },
    {
      t: "formula",
      latex: String.raw`s=v_0t+\frac{at^2}{2}`,
      caption: "Путь",
      variables: String.raw`\(s\) — путь (проекция перемещения).`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(4\cdot3+2\cdot9/2=21\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`s=\frac{v+v_0}{2}t`,
      caption: "Путь через среднюю скорость",
      variables: String.raw`\(v,v_0\) — конечная и начальная скорости.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\((10+4)/2\cdot3=21\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`v^2-v_0^2=2as`,
      caption: "Формула без времени",
      variables: String.raw`\(a\) — ускорение, \(s\) — путь.`,
      conditions: String.raw`\(a\ne0\).`,
      example: String.raw`\(10^2-4^2=2\cdot2\cdot21\).`,
    },
    {
      t: "formula",
      latex: String.raw`s=vt-\frac{at^2}{2}`,
      caption: "Путь через конечную скорость",
      variables: String.raw`\(v\) — конечная скорость.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\(10\cdot3-2\cdot9/2=21\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{avg}}=\frac{v_0+v}{2}`,
      caption: "Средняя скорость",
      variables: String.raw`\(v_0,v\) — начальная и конечная скорости.`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\((4+10)/2=7\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`s=\frac{v^2-v_0^2}{2a}`,
      caption: "Путь через скорости",
      variables: String.raw`\(a\ne0\).`,
      conditions: "Равноускоренное движение.",
      example: String.raw`\((100-16)/(2\cdot2)=21\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`x=x_0+v_0t+\frac{at^2}{2}`,
      caption: "Координата",
      variables: String.raw`\(x_0\) — начальная координата.`,
      conditions: "Движение вдоль оси Ox.",
      example: String.raw`\(x=2+4t+t^2\).`,
    },
    { t: "h", text: "Свободное падение" },
    {
      t: "formula",
      latex: String.raw`v=gt`,
      caption: "Скорость при свободном падении",
      variables: String.raw`\(g\approx10\ \mathrm{m/s^2}\).`,
      conditions: "Падение из состояния покоя.",
      example: String.raw`\(t=3\) с: \(v=30\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{gt^2}{2}`,
      caption: "Высота свободного падения",
      variables: String.raw`\(h\) — пройденный путь.`,
      conditions: "Падение из состояния покоя.",
      example: String.raw`\(t=2\) с: \(h=20\) м.`,
    },
    {
      t: "law",
      title: "Свободное падение",
      statement: String.raw`Вблизи поверхности Земли все тела падают с одинаковым ускорением \(g\approx10\ \mathrm{m/s^2}\).`,
      formula: String.raw`a=g`,
      conditions: "Сопротивлением воздуха пренебрегают.",
      meaning: "Ускорение направлено вниз.",
    },
    {
      t: "derivation",
      title: "Вывод формулы без времени",
      open: true,
      blocks: [
        { t: "p", text: String.raw`Из \(v=v_0+at\) выразим время: \(t=\frac{v-v_0}{a}\).` },
        { t: "p", text: String.raw`Подставим в \(s=\frac{v+v_0}{2}t\).` },
        { t: "formula", latex: String.raw`s=\frac{v+v_0}{2}\cdot\frac{v-v_0}{a}=\frac{v^2-v_0^2}{2a}.` },
        { t: "formula", latex: String.raw`v^2-v_0^2=2as.` },
      ],
    },
    {
      t: "theorem",
      title: "Площадь под графиком скорости",
      statement: "При равноускоренном движении путь равен площади трапеции под графиком v(t).",
      conditions: "График v(t) — наклонная прямая.",
      proof: [
        { t: "p", text: "Площадь трапеции равна полусумме оснований, умноженной на высоту." },
        { t: "p", text: String.raw`Основания \(v_0\) и \(v\), высота \(t\), поэтому \(s=\frac{v_0+v}{2}t\).` },
      ],
    },
    {
      t: "graph",
      title: "График скорости при равноускоренном движении",
      options: {
        data: [{ fn: "2*x" }],
        xDomain: [0, 5],
        yDomain: [0, 12],
      },
    },
    {
      t: "p",
      text: "При равноускоренном движении скорость меняется линейно, а график скорости — наклонная прямая. Ускорение равно угловому коэффициенту этого графика; площадь под графиком даёт путь.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "При равноускоренном движении скорость каждый раз увеличивается на одно и то же значение.",
    blocks: [
      {
        t: "p",
        text: "Из состояния покоя с ускорением 2 м/с² через 5 с скорость равна 10 м/с.",
      },
      {
        t: "p",
        text: "Путь из состояния покоя равен at²/2: при a = 2 и t = 3 путь 9 м.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело из состояния покоя движется с ускорением \(2\ \mathrm{m/s^2}\). Найдите скорость через \(5\) с.`,
      steps: [
        {
          text: String.raw`\(v=v_0+at\).`,
          why: "Формула скорости.",
        },
        {
          text: String.raw`\(v=0+2\cdot5=10\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 м/с",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело из состояния покоя движется с ускорением \(3\ \mathrm{m/s^2}\). Найдите путь за \(2\) с.`,
      steps: [
        {
          text: String.raw`\(s=v_0t+\frac{at^2}{2}\).`,
          why: "Формула пути.",
        },
        {
          text: String.raw`\(s=0+3\cdot4/2=6\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "6 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Начальная скорость \(4\ \mathrm{m/s}\), ускорение \(2\ \mathrm{m/s^2}\). Найдите скорость через \(3\) с.`,
      steps: [
        {
          text: String.raw`\(v=4+2\cdot3\).`,
          why: "Формула скорости.",
        },
        {
          text: String.raw`\(v=10\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 м/с",
    },
  ],

  problems: [
    {
      id: "phka-1",
      statement: String.raw`Тело из состояния покоя движется с ускорением \(2\ \mathrm{m/s^2}\). Найдите скорость через \(5\) с.`,
      hints: [
        String.raw`\(v=at\).`,
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=2\cdot5=10.` },
      ],
    },
    {
      id: "phka-2",
      statement: String.raw`Тело из состояния покоя движется с ускорением \(3\ \mathrm{m/s^2}\). Найдите путь за \(2\) с.`,
      hints: [
        String.raw`\(s=at^2/2\).`,
        "Ответ 6 м.",
      ],
      answer: "6 м",
      check: ["6", "6м", "6 м"],
      solution: [
        { t: "formula", latex: String.raw`s=3\cdot4/2=6.` },
      ],
    },
    {
      id: "phka-3",
      statement: String.raw`Начальная скорость \(4\ \mathrm{m/s}\), ускорение \(2\ \mathrm{m/s^2}\). Найдите скорость через \(3\) с.`,
      hints: [
        String.raw`\(v=v_0+at\).`,
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=4+2\cdot3=10.` },
      ],
    },
    {
      id: "phka-4",
      statement: String.raw`Тело из состояния покоя движется с ускорением \(1\ \mathrm{m/s^2}\). Найдите скорость через \(10\) с.`,
      hints: [
        String.raw`\(v=at\).`,
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=1\cdot10=10.` },
      ],
    },
    {
      id: "phka-5",
      statement: String.raw`Тело из состояния покоя движется с ускорением \(2\ \mathrm{m/s^2}\). Найдите путь за \(3\) с.`,
      hints: [
        String.raw`\(s=at^2/2\).`,
        "Ответ 9 м.",
      ],
      answer: "9 м",
      check: ["9", "9м", "9 м"],
      solution: [
        { t: "formula", latex: String.raw`s=2\cdot9/2=9.` },
      ],
    },
    {
      id: "phka-6",
      statement: String.raw`Начальная скорость \(5\ \mathrm{m/s}\), ускорение \(2\ \mathrm{m/s^2}\). Найдите путь за \(4\) с.`,
      hints: [
        String.raw`\(s=v_0t+\frac{at^2}{2}\).`,
        String.raw`\(5\cdot4+2\cdot16/2=36\).`,
      ],
      answer: "36 м",
      check: ["36", "36м", "36 м"],
      solution: [
        { t: "formula", latex: String.raw`s=5\cdot4+2\cdot16/2=36.` },
      ],
    },
    {
      id: "phka-7",
      statement: String.raw`Начальная скорость \(20\ \mathrm{m/s}\), ускорение \(-2\ \mathrm{m/s^2}\). Найдите скорость через \(5\) с.`,
      hints: [
        String.raw`\(v=v_0+at\).`,
        String.raw`\(20-2\cdot5=10\).`,
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=20-2\cdot5=10.` },
      ],
    },
    {
      id: "phka-8",
      statement: String.raw`Тело из состояния покоя движется с ускорением \(4\ \mathrm{m/s^2}\). Найдите скорость через \(3\) с.`,
      hints: [
        String.raw`\(v=at\).`,
        "Ответ 12 м/с.",
      ],
      answer: "12 м/с",
      check: ["12", "12м/с", "12 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=4\cdot3=12.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что ускорение может быть отрицательным.",
    "Путают начальную и конечную скорости.",
    "Неверно выбирают формулу пути: через начальную или конечную скорость.",
    "Забывают, что при свободном падении ускорение направлено вниз.",
    "Считают, что путь пропорционален времени при равноускоренном движении.",
    "Не учитывают единицы измерения ускорения.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Ускорение", String.raw`\(a=(v-v_0)/t\)`],
      ["Скорость", String.raw`\(v=v_0+at\)`],
      ["Путь", String.raw`\(s=v_0t+at^2/2\)`],
      ["Путь через скорости", String.raw`\(s=(v+v_0)t/2\)`],
      ["Без времени", String.raw`\(v^2-v_0^2=2as\)`],
      ["Без ускорения", String.raw`\(s=(v^2-v_0^2)/(2a)\)`],
      ["Свободное падение", String.raw`\(v=gt\)`],
      ["Высота падения", String.raw`\(h=gt^2/2\)`],
      ["Средняя скорость", String.raw`\(v_{\mathrm{avg}}=(v_0+v)/2\)`],
    ],
  },

  cards: [
    {
      id: "phka-card-1",
      front: "Скорость при равноускоренном движении?",
      back: "v = v₀ + at.",
    },
    {
      id: "phka-card-2",
      front: "Путь из состояния покоя?",
      back: "s = at²/2.",
    },
    {
      id: "phka-card-3",
      front: "Формула без времени?",
      back: "v² − v₀² = 2as.",
    },
  ],

  related: ["phys-kin-uniform", "phys-kin-projectile", "phys-dyn-newton"],
};
