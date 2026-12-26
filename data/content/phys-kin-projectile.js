/* ============================================================
   Тема «Свободное падение и движение под углом к горизонту».
   Раздел: Кинематика (физика).
   ============================================================ */

export default {
  id: "phys-kin-projectile",

  theory: [
    { t: "h", text: "Свободное падение" },
    {
      t: "definition",
      term: "Свободное падение",
      text: "Движение тела под действием силы тяжести без начальной скорости (или с начальной скоростью, направленной вертикально).",
    },
    {
      t: "law",
      title: "Свободное падение",
      statement: String.raw`Вблизи поверхности Земли тело движется с постоянным ускорением \(g\approx10\ \mathrm{m/s^2}\), направленным вниз.`,
      formula: String.raw`a=g`,
      conditions: "Сопротивлением воздуха пренебрегают.",
      meaning: "Скорость падения увеличивается на 10 м/с каждую секунду.",
    },
    {
      t: "formula",
      latex: String.raw`v=gt`,
      caption: "Скорость при падении",
      variables: String.raw`\(g\approx10\ \mathrm{m/s^2}\).`,
      conditions: "Падение из состояния покоя.",
      example: String.raw`\(t=3\) с: \(v=30\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{gt^2}{2}`,
      caption: "Высота падения",
      variables: String.raw`\(h\) — пройденный путь.`,
      conditions: "Падение из состояния покоя.",
      example: String.raw`\(t=2\) с: \(h=20\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\sqrt{2gh}`,
      caption: "Скорость у земли",
      variables: String.raw`\(h\) — высота.`,
      conditions: "Падение из состояния покоя.",
      example: String.raw`\(h=20\) м: \(v=20\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\sqrt{\frac{2h}{g}}`,
      caption: "Время падения",
      variables: String.raw`\(h\) — высота.`,
      conditions: "Падение из состояния покоя.",
      example: String.raw`\(h=20\) м: \(t=2\) с.`,
    },
    { t: "h", text: "Движение под углом к горизонту" },
    {
      t: "definition",
      term: "Движение под углом к горизонту",
      text: String.raw`Движение тела, брошенного с начальной скоростью \(v_0\) под углом \(\alpha\) к горизонту, под действием силы тяжести.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{0x}=v_0\cos\alpha`,
      caption: "Горизонтальная проекция скорости",
      variables: String.raw`\(v_0\) — начальная скорость.`,
      conditions: "Угол α — с горизонтом.",
      example: String.raw`\(v_0=20\), \(\alpha=60^\circ\): \(v_{0x}=10\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{0y}=v_0\sin\alpha`,
      caption: "Вертикальная проекция скорости",
      variables: String.raw`\(v_0\) — начальная скорость.`,
      conditions: "Угол α — с горизонтом.",
      example: String.raw`\(v_0=20\), \(\alpha=60^\circ\): \(v_{0y}\approx17{,}3\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`x=v_0\cos\alpha\,t`,
      caption: "Горизонтальная координата",
      variables: String.raw`\(x\) — координата по горизонтали.`,
      conditions: "Сопротивление воздуха не учитывается.",
      example: String.raw`\(v_0=20\), \(\alpha=60^\circ\), \(t=2\): \(x=20\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`y=v_0\sin\alpha\,t-\frac{gt^2}{2}`,
      caption: "Вертикальная координата",
      variables: String.raw`\(y\) — высота над точкой броска.`,
      conditions: "Сопротивление воздуха не учитывается.",
      example: String.raw`\(v_0=20\), \(\alpha=60^\circ\), \(t=2\): \(y\approx14{,}6\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{2v_0\sin\alpha}{g}`,
      caption: "Время полёта",
      variables: String.raw`\(T\) — время до возвращения на ту же высоту.`,
      conditions: "Бросок с земли на ту же высоту.",
      example: String.raw`\(v_0=20\), \(\alpha=45^\circ\): \(T\approx2{,}8\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`H=\frac{v_0^2\sin^2\alpha}{2g}`,
      caption: "Максимальная высота",
      variables: String.raw`\(H\) — подъём над точкой броска.`,
      conditions: "Сопротивление воздуха не учитывается.",
      example: String.raw`\(v_0=20\), \(\alpha=45^\circ\): \(H=10\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`L=\frac{v_0^2\sin2\alpha}{g}`,
      caption: "Дальность полёта",
      variables: String.raw`\(L\) — дальность по горизонтали.`,
      conditions: "Бросок с земли на ту же высоту.",
      example: String.raw`\(v_0=20\), \(\alpha=45^\circ\): \(L=40\) м.`,
    },
    { t: "h", text: "Горизонтальный бросок" },
    {
      t: "formula",
      latex: String.raw`L=v_0\sqrt{\frac{2h}{g}}`,
      caption: "Дальность горизонтального броска",
      variables: String.raw`\(L\) — дальность, \(h\) — высота.`,
      conditions: "Тело брошено горизонтально с высоты h.",
      example: String.raw`\(h=20\) м, \(v_0=10\) м/с: \(L=20\) м.`,
    },
    {
      t: "law",
      title: "Независимость движений",
      statement: "Горизонтальное и вертикальное движения при броске под углом происходят независимо друг от друга.",
      formula: String.raw`x=v_0\cos\alpha\,t,\quad y=v_0\sin\alpha\,t-\frac{gt^2}{2}`,
      conditions: "Сопротивлением воздуха пренебрегают.",
      meaning: "По горизонтали скорость постоянна, по вертикали действует ускорение g.",
    },
    {
      t: "theorem",
      title: "Максимальная высота и дальность",
      statement: String.raw`\(H=\frac{v_0^2\sin^2\alpha}{2g}\), \(L=\frac{v_0^2\sin2\alpha}{g}\).`,
      conditions: "Бросок с земли на ту же высоту.",
      proof: [
        { t: "p", text: String.raw`В верхней точке \(v_y=0\): \(t_{\mathrm{up}}=\frac{v_0\sin\alpha}{g}\).` },
        { t: "p", text: String.raw`Подстановка в \(y\) даёт \(H=\frac{v_0^2\sin^2\alpha}{2g}\).` },
        { t: "p", text: String.raw`Время полёта \(T=2t_{\mathrm{up}}\), дальность \(L=v_0\cos\alpha\cdot T\).` },
      ],
    },
    {
      t: "derivation",
      title: "Уравнение траектории",
      open: true,
      blocks: [
        { t: "p", text: String.raw`Из \(x=v_0\cos\alpha\,t\) выразим \(t=\frac{x}{v_0\cos\alpha}\).` },
        { t: "p", text: String.raw`Подставим в \(y=v_0\sin\alpha\,t-\frac{gt^2}{2}\).` },
        { t: "formula", latex: String.raw`y=x\tan\alpha-\frac{gx^2}{2v_0^2\cos^2\alpha}.` },
        { t: "p", text: "Получается парабола с ветвями вниз." },
      ],
    },
    {
      t: "graph",
      title: "Траектория полёта под углом 45 градусов",
      options: {
        data: [{ fn: "x-x^2/40" }],
        xDomain: [0, 40],
        yDomain: [0, 12],
      },
    },
    {
      t: "p",
      text: "При броске под углом горизонтальная и вертикальная скорости независимы. Время полёта, максимальная высота и дальность определяются начальной скоростью и углом; максимальная дальность для броска с земли достигается при угле 45°.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Падающее тело каждую секунду прибавляет 10 м/с к скорости; при броске под углом движение можно рассматривать по горизонтали и вертикали отдельно.",
    blocks: [
      {
        t: "p",
        text: "Через 3 с свободного падения скорость равна 30 м/с, а путь — 45 м.",
      },
      {
        t: "p",
        text: "При броске под углом 45° со скоростью 20 м/с максимальная высота 10 м, дальность 40 м.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело свободно падает \(3\) с. Найдите скорость и путь (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(v=gt=10\cdot3=30\) м/с.`,
          why: "Формула скорости.",
        },
        {
          text: String.raw`\(h=gt^2/2=10\cdot9/2=45\) м.`,
          why: "Формула высоты.",
        },
      ],
      answer: "30 м/с, 45 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Тело брошено под углом \(45^\circ\) со скоростью \(20\ \mathrm{m/s}\). Найдите максимальную высоту и дальность (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(H=\frac{v_0^2\sin^245^\circ}{2g}=10\) м.`,
          why: "Формула высоты.",
        },
        {
          text: String.raw`\(L=\frac{v_0^2\sin90^\circ}{g}=40\) м.`,
          why: "Формула дальности.",
        },
      ],
      answer: "10 м, 40 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Тело брошено под углом \(30^\circ\) со скоростью \(10\ \mathrm{m/s}\). Найдите время полёта (\(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(T=\frac{2v_0\sin30^\circ}{g}\).`,
          why: "Формула времени полёта.",
        },
        {
          text: String.raw`\(T=\frac{2\cdot10\cdot0{,}5}{10}=1\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "1 с",
    },
  ],

  problems: [
    {
      id: "phkp-1",
      statement: String.raw`Тело свободно падает \(2\) с. Найдите скорость (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(v=gt\).`,
        "Ответ 20 м/с.",
      ],
      answer: "20 м/с",
      check: ["20", "20м/с", "20 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=10\cdot2=20.` },
      ],
    },
    {
      id: "phkp-2",
      statement: String.raw`С какой высоты падало тело \(2\) с (\(g=10\ \mathrm{m/s^2}\))?`,
      hints: [
        String.raw`\(h=gt^2/2\).`,
        "Ответ 20 м.",
      ],
      answer: "20 м",
      check: ["20", "20м", "20 м"],
      solution: [
        { t: "formula", latex: String.raw`h=10\cdot4/2=20.` },
      ],
    },
    {
      id: "phkp-3",
      statement: String.raw`Тело брошено под углом \(45^\circ\) со скоростью \(20\ \mathrm{m/s}\). Найдите максимальную высоту (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(H=\frac{v_0^2\sin^2\alpha}{2g}\).`,
        "Ответ 10 м.",
      ],
      answer: "10 м",
      check: ["10", "10м", "10 м"],
      solution: [
        { t: "formula", latex: String.raw`H=10.` },
      ],
    },
    {
      id: "phkp-4",
      statement: String.raw`Тело брошено под углом \(45^\circ\) со скоростью \(20\ \mathrm{m/s}\). Найдите дальность (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(L=\frac{v_0^2\sin2\alpha}{g}\).`,
        "Ответ 40 м.",
      ],
      answer: "40 м",
      check: ["40", "40м", "40 м"],
      solution: [
        { t: "formula", latex: String.raw`L=40.` },
      ],
    },
    {
      id: "phkp-5",
      statement: String.raw`Тело брошено под углом \(45^\circ\) со скоростью \(20\ \mathrm{m/s}\). Найдите время полёта (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(T=\frac{2v_0\sin\alpha}{g}\).`,
        String.raw`\(T=2\sqrt2\) с.`,
      ],
      answer: String.raw`\(2\sqrt2\) с`,
      check: ["2sqrt(2)", "2√2", "2,8", "2.8"],
      solution: [
        { t: "formula", latex: String.raw`T=2\sqrt2.` },
      ],
    },
    {
      id: "phkp-6",
      statement: String.raw`Тело брошено под углом \(30^\circ\) со скоростью \(10\ \mathrm{m/s}\). Найдите время полёта (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(T=\frac{2v_0\sin\alpha}{g}\).`,
        "Ответ 1 с.",
      ],
      answer: "1 с",
      check: ["1", "1с", "1 с"],
      solution: [
        { t: "formula", latex: String.raw`T=1.` },
      ],
    },
    {
      id: "phkp-7",
      statement: String.raw`Тело брошено под углом \(45^\circ\) со скоростью \(10\ \mathrm{m/s}\). Найдите дальность (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(L=\frac{v_0^2\sin2\alpha}{g}\).`,
        "Ответ 10 м.",
      ],
      answer: "10 м",
      check: ["10", "10м", "10 м"],
      solution: [
        { t: "formula", latex: String.raw`L=10.` },
      ],
    },
    {
      id: "phkp-8",
      statement: String.raw`Тело брошено под углом \(60^\circ\) со скоростью \(20\ \mathrm{m/s}\). Найдите максимальную высоту (\(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(H=\frac{v_0^2\sin^2\alpha}{2g}\).`,
        String.raw`\(400\cdot0{,}75/20=15\).`,
      ],
      answer: "15 м",
      check: ["15", "15м", "15 м"],
      solution: [
        { t: "formula", latex: String.raw`H=15.` },
      ],
    },
  ],

  commonMistakes: [
    "Забывают, что горизонтальная скорость при броске под углом постоянна.",
    "Считают, что в верхней точке скорость равна нулю (нулю равна только вертикальная проекция).",
    "Путают время подъёма и полное время полёта.",
    "Неверно берут угол: по горизонтали v0 cos α, по вертикали v0 sin α.",
    "Забывают, что свободное падение — равноускоренное движение с ускорением g.",
    "Не учитывают, что формулы дальности и времени полёта верны для броска с земли на ту же высоту.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Свободное падение: скорость", String.raw`\(v=gt\)`],
      ["Свободное падение: путь", String.raw`\(h=gt^2/2\)`],
      ["Скорость у земли", String.raw`\(v=\sqrt{2gh}\)`],
      ["Время падения", String.raw`\(t=\sqrt{2h/g}\)`],
      ["Горизонтальная скорость", String.raw`\(v_0\cos\alpha\)`],
      ["Вертикальная скорость", String.raw`\(v_0\sin\alpha\)`],
      ["Время полёта", String.raw`\(2v_0\sin\alpha/g\)`],
      ["Максимальная высота", String.raw`\(v_0^2\sin^2\alpha/(2g)\)`],
      ["Дальность", String.raw`\(v_0^2\sin2\alpha/g\)`],
    ],
  },

  cards: [
    {
      id: "phkp-card-1",
      front: "Ускорение свободного падения?",
      back: "g ≈ 10 м/с², направлено вниз.",
    },
    {
      id: "phkp-card-2",
      front: "Скорость при свободном падении?",
      back: "v = gt.",
    },
    {
      id: "phkp-card-3",
      front: "Максимальная дальность броска с земли достигается при угле?",
      back: "45°.",
    },
  ],

  related: ["phys-kin-accelerated", "phys-dyn-forces", "phys-meth-units"],
};
