/* ============================================================
   Тема «Равномерное движение».
   Раздел: Кинематика (физика).
   ============================================================ */

export default {
  id: "phys-kin-uniform",

  theory: [
    { t: "h", text: "Равномерное прямолинейное движение" },
    {
      t: "definition",
      term: "Равномерное прямолинейное движение",
      text: "Движение, при котором тело за любые равные промежутки времени проходит равные пути и движется по прямой с постоянной скоростью.",
    },
    {
      t: "law",
      title: "Закон равномерного движения",
      statement: "При равномерном прямолинейном движении скорость тела постоянна, а путь прямо пропорционален времени.",
      formula: String.raw`v=\mathrm{const}`,
      conditions: "Прямая линия, постоянная скорость.",
      meaning: "Скорость показывает, какой путь тело проходит за единицу времени.",
    },
    {
      t: "definition",
      term: "Перемещение",
      text: String.raw`Вектор, соединяющий начальное и конечное положение тела.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{s}{t}`,
      caption: "Скорость",
      variables: String.raw`\(s\) — путь, \(t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(s=100\) м, \(t=5\) с: \(v=20\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`s=vt`,
      caption: "Путь",
      variables: String.raw`\(v\) — скорость, \(t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(20\cdot10=200\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac{s}{v}`,
      caption: "Время",
      variables: String.raw`\(s\) — путь, \(v\) — скорость.`,
      conditions: String.raw`\(v\ne0\).`,
      example: String.raw`\(25/5=5\) с.`,
    },
    { t: "h", text: "Координата и проекция скорости" },
    {
      t: "formula",
      latex: String.raw`x=x_0+v_xt`,
      caption: "Координата",
      variables: String.raw`\(x_0\) — начальная координата, \(v_x\) — проекция скорости.`,
      conditions: "Равномерное прямолинейное движение.",
      example: String.raw`\(x=2+5t\).`,
    },
    {
      t: "formula",
      latex: String.raw`s_x=v_xt`,
      caption: "Проекция перемещения",
      variables: String.raw`\(s_x\) — проекция перемещения.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(v_x=5\) м/с, \(t=4\) с: \(s_x=20\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`v_x=\frac{\Delta x}{\Delta t}`,
      caption: "Проекция скорости",
      variables: String.raw`\(\Delta x\) — изменение координаты.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(\Delta x=20\) м, \(\Delta t=4\) с: \(v_x=5\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v(t)=v_0`,
      caption: "График скорости",
      variables: String.raw`\(v_0\) — постоянная скорость.`,
      conditions: "Равномерное движение.",
      example: String.raw`График — горизонтальная прямая.`,
    },
    { t: "h", text: "Средняя скорость" },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{avg}}=\frac{s_1+s_2+\ldots+s_n}{t_1+t_2+\ldots+t_n}`,
      caption: "Средняя скорость",
      variables: String.raw`\(s_i\) — участки пути, \(t_i\) — время на них.`,
      conditions: "Неравномерное движение на участках.",
      example: String.raw`100 м за 10 с и 200 м за 20 с: \(v_{\mathrm{avg}}=10\) м/с.`,
    },
    {
      t: "law",
      title: "Средняя скорость",
      statement: "Средняя скорость равна отношению всего пути ко всему времени движения.",
      formula: String.raw`v_{\mathrm{avg}}=\frac{s_1+s_2+\ldots+s_n}{t_1+t_2+\ldots+t_n}`,
      conditions: "Разные скорости на разных участках.",
      meaning: "Нельзя усреднять скорости без учёта времени движения.",
    },
    {
      t: "formula",
      latex: String.raw`s=s_1+s_2`,
      caption: "Путь на нескольких участках",
      variables: String.raw`\(s_1,s_2\) — пути на участках.`,
      conditions: "Движение по частям.",
      example: String.raw`\(100+200=300\) м.`,
    },
    { t: "h", text: "График и единицы" },
    {
      t: "theorem",
      title: "Площадь под графиком скорости",
      statement: "При равномерном движении путь равен площади под графиком модуля скорости.",
      conditions: "График v(t) — горизонтальная прямая.",
      proof: [
        { t: "p", text: "Площадь прямоугольника под графиком равна v · t." },
        { t: "p", text: "По формуле пути s = v t." },
      ],
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{km/h}=\frac{1}{3{,}6}\ \mathrm{m/s}`,
      caption: "Перевод единиц",
      variables: String.raw`\(1\) км = 1000 м, \(1\) ч = 3600 с.`,
      conditions: "Чтобы перевести км/ч в м/с, разделите на 3,6.",
      example: String.raw`\(72\ \mathrm{km/h}=20\ \mathrm{m/s}\).`,
    },
    {
      t: "derivation",
      title: "Почему делят на 3,6",
      open: true,
      blocks: [
        { t: "p", text: String.raw`\(1\ \mathrm{km/h}=1\ \mathrm{km}/1\ \mathrm{h}\).` },
        { t: "p", text: String.raw`\(1\ \mathrm{km}=1000\) м, \(1\) ч \(=3600\) с.` },
        { t: "formula", latex: String.raw`1\ \mathrm{km/h}=\frac{1000}{3600}\ \mathrm{m/s}=\frac{1}{3{,}6}\ \mathrm{m/s}.` },
        { t: "p", text: "Поэтому для перевода скорости из км/ч в м/с её делят на 3,6." },
      ],
    },
    {
      t: "graph",
      title: "График координаты при равномерном движении",
      options: {
        data: [{ fn: "5*x" }],
        xDomain: [0, 10],
        yDomain: [0, 60],
      },
    },
    {
      t: "p",
      text: "Для равномерного движения характерны постоянная скорость и линейный график координаты. Среднюю скорость считают по всему пути и всему времени, а единицы измерения переводят через деление на 3,6.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Путь = скорость × время. При равномерном движении скорость не меняется.",
    blocks: [
      {
        t: "p",
        text: "Если ехать 20 м/с в течение 10 с, проедешь 200 м.",
      },
      {
        t: "p",
        text: "Чтобы перевести км/ч в м/с, раздели на 3,6: 72 км/ч = 20 м/с.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Автомобиль движется со скоростью \(20\ \mathrm{m/s}\). Какой путь он пройдёт за \(10\) с?`,
      steps: [
        {
          text: String.raw`\(s=vt\).`,
          why: "Формула пути.",
        },
        {
          text: String.raw`\(s=20\cdot10=200\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "200 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело прошло \(100\) м за \(5\) с. Найдите его скорость.`,
      steps: [
        {
          text: String.raw`\(v=s/t\).`,
          why: "Определение скорости.",
        },
        {
          text: String.raw`\(v=100/5=20\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 м/с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Поезд едет со скоростью \(72\ \mathrm{km/h}\). Выразите её в м/с.`,
      steps: [
        {
          text: String.raw`Делим на \(3{,}6\).`,
          why: "Перевод единиц.",
        },
        {
          text: String.raw`\(72/3{,}6=20\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "20 м/с",
    },
  ],

  problems: [
    {
      id: "phku-1",
      statement: String.raw`Автомобиль движется со скоростью \(20\ \mathrm{m/s}\). Какой путь он пройдёт за \(10\) с?`,
      hints: [
        String.raw`\(s=vt\).`,
        "Ответ 200 м.",
      ],
      answer: "200 м",
      check: ["200", "200м", "200 м"],
      solution: [
        { t: "formula", latex: String.raw`s=20\cdot10=200.` },
      ],
    },
    {
      id: "phku-2",
      statement: String.raw`Тело прошло \(100\) м за \(5\) с. Найдите его скорость.`,
      hints: [
        String.raw`\(v=s/t\).`,
        "Ответ 20 м/с.",
      ],
      answer: "20 м/с",
      check: ["20", "20м/с", "20 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=100/5=20.` },
      ],
    },
    {
      id: "phku-3",
      statement: String.raw`Поезд едет со скоростью \(72\ \mathrm{km/h}\). Выразите её в м/с.`,
      hints: [
        "Разделите на 3,6.",
        "Ответ 20 м/с.",
      ],
      answer: "20 м/с",
      check: ["20", "20м/с", "20 м/с"],
      solution: [
        { t: "formula", latex: String.raw`72/3{,}6=20.` },
      ],
    },
    {
      id: "phku-4",
      statement: String.raw`Тело движется со скоростью \(5\ \mathrm{m/s}\). За какое время оно пройдёт \(25\) м?`,
      hints: [
        String.raw`\(t=s/v\).`,
        "Ответ 5 с.",
      ],
      answer: "5 с",
      check: ["5", "5с", "5 с"],
      solution: [
        { t: "formula", latex: String.raw`t=25/5=5.` },
      ],
    },
    {
      id: "phku-5",
      statement: String.raw`Тело движется со скоростью \(15\ \mathrm{m/s}\) в течение \(4\) с. Найдите путь.`,
      hints: [
        String.raw`\(s=vt\).`,
        "Ответ 60 м.",
      ],
      answer: "60 м",
      check: ["60", "60м", "60 м"],
      solution: [
        { t: "formula", latex: String.raw`s=15\cdot4=60.` },
      ],
    },
    {
      id: "phku-6",
      statement: String.raw`Первый участок пути \(100\) м пройден за \(10\) с, второй \(200\) м — за \(20\) с. Найдите среднюю скорость.`,
      hints: [
        "Весь путь разделить на всё время.",
        String.raw`\(300/30=10\) м/с.`,
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v_{\mathrm{avg}}=(100+200)/(10+20)=10.` },
      ],
    },
    {
      id: "phku-7",
      statement: String.raw`Скорость \(36\ \mathrm{km/h}\) переведите в м/с.`,
      hints: [
        "Разделите на 3,6.",
        "Ответ 10 м/с.",
      ],
      answer: "10 м/с",
      check: ["10", "10м/с", "10 м/с"],
      solution: [
        { t: "formula", latex: String.raw`36/3{,}6=10.` },
      ],
    },
    {
      id: "phku-8",
      statement: String.raw`Скорость \(18\ \mathrm{km/h}\) переведите в м/с.`,
      hints: [
        "Разделите на 3,6.",
        "Ответ 5 м/с.",
      ],
      answer: "5 м/с",
      check: ["5", "5м/с", "5 м/с"],
      solution: [
        { t: "formula", latex: String.raw`18/3{,}6=5.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают путь и перемещение.",
    "Считают среднюю скорость как среднее арифметическое скоростей без учёта времени.",
    "Забывают перевести км/ч в м/с.",
    "Считают, что при равномерном движении скорость меняется.",
    "Не учитывают направление скорости в формуле координаты.",
    "Путают единицы измерения времени и расстояния.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Скорость", String.raw`\(v=s/t\)`],
      ["Путь", String.raw`\(s=vt\)`],
      ["Время", String.raw`\(t=s/v\)`],
      ["Координата", String.raw`\(x=x_0+v_xt\)`],
      ["Проекция перемещения", String.raw`\(s_x=v_xt\)`],
      ["Средняя скорость", String.raw`\(\frac{\sum s_i}{\sum t_i}\)`],
      ["Перевод", String.raw`\(1\ \mathrm{km/h}=1/3{,}6\ \mathrm{m/s}\)`],
      ["График скорости", String.raw`\(v(t)=\mathrm{const}\)`],
    ],
  },

  cards: [
    {
      id: "phku-card-1",
      front: "Скорость при равномерном движении?",
      back: "v = s/t.",
    },
    {
      id: "phku-card-2",
      front: "Как перевести км/ч в м/с?",
      back: "Разделить на 3,6.",
    },
    {
      id: "phku-card-3",
      front: "Как найти среднюю скорость?",
      back: "Весь путь разделить на всё время.",
    },
  ],

  related: ["phys-kin-accelerated", "phys-kin-graphs", "phys-meth-units"],
};
