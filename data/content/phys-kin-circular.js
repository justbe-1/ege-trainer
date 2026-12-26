/* ============================================================
   Тема «Движение по окружности».
   Раздел: Кинематика (физика).
   ============================================================ */

export default {
  id: "phys-kin-circular",

  theory: [
    { t: "h", text: "Равномерное движение по окружности" },
    {
      t: "definition",
      term: "Равномерное движение по окружности",
      text: "Движение по окружности с постоянной по модулю скоростью; направление скорости постоянно меняется.",
    },
    {
      t: "definition",
      term: "Период",
      text: String.raw`Время одного полного оборота: \(T\).`,
    },
    {
      t: "definition",
      term: "Частота",
      text: String.raw`Число оборотов за единицу времени: \(\nu=1/T\).`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac1T`,
      caption: "Частота",
      variables: String.raw`\(T\) — период.`,
      conditions: "Периодическое движение.",
      example: String.raw`\(T=2\) с: \(\nu=0{,}5\) Гц.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: String.raw`\(\nu>0\).`,
      example: String.raw`\(\nu=2\) Гц: \(T=0{,}5\) с.`,
    },
    { t: "h", text: "Угловая и линейная скорость" },
    {
      t: "formula",
      latex: String.raw`\omega=\frac{2\pi}{T}`,
      caption: "Угловая скорость",
      variables: String.raw`\(\omega\) — угловая скорость.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(T=2\) с: \(\omega=\pi\) рад/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=2\pi\nu`,
      caption: "Угловая скорость через частоту",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(\nu=0{,}5\) Гц: \(\omega=\pi\) рад/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\omega R`,
      caption: "Линейная скорость",
      variables: String.raw`\(R\) — радиус окружности.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(\omega=\pi\), \(R=2\): \(v=2\pi\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\frac{2\pi R}{T}`,
      caption: "Линейная скорость через период",
      variables: String.raw`\(R\) — радиус, \(T\) — период.`,
      conditions: String.raw`Один оборот — путь \(2\pi R\).`,
      example: String.raw`\(R=1\), \(T=2\): \(v=\pi\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`s=R\varphi`,
      caption: "Длина дуги",
      variables: String.raw`\(\varphi\) — угол в радианах.`,
      conditions: "Угол измеряется в радианах.",
      example: String.raw`\(R=2\), \(\varphi=\pi\): \(s=2\pi\).`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\omega t`,
      caption: "Угол поворота",
      variables: String.raw`\(\omega\) — угловая скорость.`,
      conditions: "Равномерное вращение.",
      example: String.raw`\(\omega=\pi\), \(t=2\): \(\varphi=2\pi\).`,
    },
    { t: "h", text: "Центростремительное ускорение" },
    {
      t: "law",
      title: "Равномерное движение по окружности",
      statement: "При равномерном движении по окружности скорость постоянна по модулю, но направлена по касательной и непрерывно меняет направление.",
      formula: String.raw`v=\mathrm{const}`,
      conditions: "Радиус R и модуль скорости постоянны.",
      meaning: "Ускорение направлено к центру окружности и называется центростремительным.",
    },
    {
      t: "law",
      title: "Связь линейной и угловой скорости",
      statement: "Линейная скорость равна произведению угловой скорости на радиус.",
      formula: String.raw`v=\omega R`,
      conditions: "Угол в радианах.",
      meaning: "На большем радиусе та же угловая скорость даёт большую линейную скорость.",
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{v^2}{R}`,
      caption: "Центростремительное ускорение",
      variables: String.raw`\(v\) — линейная скорость, \(R\) — радиус.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(v=4\), \(R=2\): \(a=8\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`a=\omega^2R`,
      caption: "Ускорение через угловую скорость",
      variables: String.raw`\(\omega\) — угловая скорость.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(\omega=2\), \(R=1\): \(a=4\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`a=\frac{4\pi^2R}{T^2}`,
      caption: "Ускорение через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Равномерное движение по окружности.",
      example: String.raw`\(R=1\), \(T=2\): \(a=\pi^2\) м/с².`,
    },
    { t: "h", text: "Вывод формулы ускорения" },
    {
      t: "derivation",
      title: "Вывод a = v²/R",
      open: true,
      blocks: [
        { t: "p", text: "За малый промежуток времени Δt тело проходит малую дугу Δs и поворачивает радиус на угол Δφ." },
        { t: "p", text: "Вектор скорости поворачивается на тот же угол Δφ, поэтому его изменение Δv равно v Δφ." },
        { t: "formula", latex: String.raw`a=\frac{\Delta v}{\Delta t}=v\frac{\Delta\varphi}{\Delta t}=v\omega.` },
        { t: "formula", latex: String.raw`a=v\omega=\frac{v^2}{R}.` },
      ],
    },
    {
      t: "theorem",
      title: "Центростремительное ускорение",
      statement: String.raw`При равномерном движении по окружности ускорение направлено к центру и равно \(a=v^2/R=\omega^2R\).`,
      conditions: "Модуль скорости постоянен.",
      proof: [
        { t: "p", text: "За малый угол Δφ скорость меняется по направлению на Δφ." },
        { t: "p", text: "Векторный треугольник скоростей подобен треугольнику радиусов." },
        { t: "p", text: String.raw`Отсюда \(a=v\omega=v^2/R\).` },
      ],
    },
    {
      t: "svg",
      title: "Скорость и ускорение на окружности",
      caption: "Скорость направлена по касательной, центростремительное ускорение — к центру.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Движение по окружности">
  <circle cx="280" cy="160" r="100" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="280" y1="160" x2="380" y2="160" stroke="currentColor" stroke-width="2"/>
  <line x1="380" y1="160" x2="380" y2="80" stroke="currentColor" stroke-width="2"/>
  <line x1="380" y1="160" x2="300" y2="160" stroke="currentColor" stroke-width="2" stroke-dasharray="6 6"/>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="310" y="180">R</text>
    <text x="390" y="90">v</text>
    <text x="295" y="150">a</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При движении по окружности скорость направлена по касательной, а ускорение — к центру. Период, частота, угловая и линейная скорости связаны формулами, которые широко используются в задачах ЕГЭ.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "На окружности скорость направлена по касательной, а ускорение — к центру. Чем больше скорость и меньше радиус, тем больше ускорение.",
    blocks: [
      {
        t: "p",
        text: "Период — время одного оборота, частота — число оборотов в секунду.",
      },
      {
        t: "p",
        text: "Линейная скорость v = ωR, центростремительное ускорение a = v²/R.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Тело движется по окружности радиуса \(2\) м со скоростью \(4\ \mathrm{m/s}\). Найдите центростремительное ускорение.`,
      steps: [
        {
          text: String.raw`\(a=v^2/R\).`,
          why: "Формула ускорения.",
        },
        {
          text: String.raw`\(a=16/2=8\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: "8 м/с²",
    },
    {
      title: "Средний пример",
      statement: String.raw`Радиус окружности \(1\) м, период \(2\) с. Найдите линейную скорость.`,
      steps: [
        {
          text: String.raw`\(v=2\pi R/T\).`,
          why: "Формула через период.",
        },
        {
          text: String.raw`\(v=2\pi\cdot1/2=\pi\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\pi\) м/с`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Радиус окружности \(0{,}5\) м, период \(2\) с. Найдите центростремительное ускорение.`,
      steps: [
        {
          text: String.raw`\(a=4\pi^2R/T^2\).`,
          why: "Формула через период.",
        },
        {
          text: String.raw`\(a=4\pi^2\cdot0{,}5/4=\pi^2/2\) м/с².`,
          why: "Вычисление.",
        },
      ],
      answer: String.raw`\(\pi^2/2\) м/с²`,
    },
  ],

  problems: [
    {
      id: "phkc-1",
      statement: String.raw`Тело движется по окружности радиуса \(2\) м со скоростью \(4\ \mathrm{m/s}\). Найдите центростремительное ускорение.`,
      hints: [
        String.raw`\(a=v^2/R\).`,
        "Ответ 8 м/с².",
      ],
      answer: "8 м/с²",
      check: ["8", "8м/с²", "8 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=4^2/2=8.` },
      ],
    },
    {
      id: "phkc-2",
      statement: String.raw`Тело движется по окружности радиуса \(5\) м со скоростью \(10\ \mathrm{m/s}\). Найдите центростремительное ускорение.`,
      hints: [
        String.raw`\(a=100/5\).`,
        "Ответ 20 м/с².",
      ],
      answer: "20 м/с²",
      check: ["20", "20м/с²", "20 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10^2/5=20.` },
      ],
    },
    {
      id: "phkc-3",
      statement: String.raw`Тело движется по окружности радиуса \(4\) м со скоростью \(2\ \mathrm{m/s}\). Найдите центростремительное ускорение.`,
      hints: [
        String.raw`\(a=4/4\).`,
        "Ответ 1 м/с².",
      ],
      answer: "1 м/с²",
      check: ["1", "1м/с²", "1 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=2^2/4=1.` },
      ],
    },
    {
      id: "phkc-4",
      statement: String.raw`Тело движется по окружности радиуса \(10\) м со скоростью \(10\ \mathrm{m/s}\). Найдите центростремительное ускорение.`,
      hints: [
        String.raw`\(a=100/10\).`,
        "Ответ 10 м/с².",
      ],
      answer: "10 м/с²",
      check: ["10", "10м/с²", "10 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=10^2/10=10.` },
      ],
    },
    {
      id: "phkc-5",
      statement: String.raw`Тело движется по окружности радиуса \(1\) м со скоростью \(3\ \mathrm{m/s}\). Найдите центростремительное ускорение.`,
      hints: [
        String.raw`\(a=9/1\).`,
        "Ответ 9 м/с².",
      ],
      answer: "9 м/с²",
      check: ["9", "9м/с²", "9 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a=3^2/1=9.` },
      ],
    },
    {
      id: "phkc-6",
      statement: String.raw`Радиус окружности \(1\) м, период \(2\) с. Найдите линейную скорость.`,
      hints: [
        String.raw`\(v=2\pi R/T\).`,
        String.raw`\(v=\pi\).`,
      ],
      answer: String.raw`\(\pi\) м/с`,
      check: ["pi", "π", "3.14", "3,14"],
      solution: [
        { t: "formula", latex: String.raw`v=2\pi\cdot1/2=\pi.` },
      ],
    },
    {
      id: "phkc-7",
      statement: String.raw`Радиус окружности \(2\) м, период \(4\) с. Найдите угловую скорость.`,
      hints: [
        String.raw`\(\omega=2\pi/T\).`,
        String.raw`\(\omega=\pi/2\).`,
      ],
      answer: String.raw`\(\pi/2\) рад/с`,
      check: ["pi/2", "π/2", "1.57", "1,57"],
      solution: [
        { t: "formula", latex: String.raw`\omega=2\pi/4=\pi/2.` },
      ],
    },
    {
      id: "phkc-8",
      statement: String.raw`Радиус окружности \(0{,}5\) м, период \(2\) с. Найдите центростремительное ускорение.`,
      hints: [
        String.raw`\(a=4\pi^2R/T^2\).`,
        String.raw`\(a=\pi^2/2\).`,
      ],
      answer: String.raw`\(\pi^2/2\) м/с²`,
      check: ["pi^2/2", "π²/2", "4.93", "4,93"],
      solution: [
        { t: "formula", latex: String.raw`a=\pi^2/2.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что при движении по окружности скорость постоянна как вектор.",
    "Направляют центростремительное ускорение по касательной.",
    "Путают период и частоту.",
    "Забывают перевести углы в радианы.",
    "Неверно применяют формулу a = v²/R: путают радиус и диаметр.",
    "Считают, что ускорение направлено от центра.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Величина", "Формула"],
    rows: [
      ["Частота", String.raw`\(\nu=1/T\)`],
      ["Период", String.raw`\(T=1/\nu\)`],
      ["Угловая скорость", String.raw`\(\omega=2\pi/T\)`],
      ["Угловая скорость", String.raw`\(\omega=2\pi\nu\)`],
      ["Линейная скорость", String.raw`\(v=\omega R\)`],
      ["Линейная скорость", String.raw`\(v=2\pi R/T\)`],
      ["Ускорение", String.raw`\(a=v^2/R\)`],
      ["Ускорение", String.raw`\(a=\omega^2R\)`],
      ["Ускорение", String.raw`\(a=4\pi^2R/T^2\)`],
      ["Дуга", String.raw`\(s=R\varphi\)`],
    ],
  },

  cards: [
    {
      id: "phkc-card-1",
      front: "Центростремительное ускорение?",
      back: "a = v²/R.",
    },
    {
      id: "phkc-card-2",
      front: "Куда направлено центростремительное ускорение?",
      back: "К центру окружности.",
    },
    {
      id: "phkc-card-3",
      front: "Связь периода и частоты?",
      back: "T = 1/ν.",
    },
  ],

  related: ["phys-kin-uniform", "phys-dyn-centripetal", "phys-meth-units"],
};
