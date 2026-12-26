/* ============================================================
   Тема «Гармонические колебания».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-harmonic",

  theory: [
    { t: "h", text: "Колебания" },
    {
      t: "definition",
      term: "Колебания",
      text: "Движения, которые повторяются через определённые промежутки времени.",
    },
    {
      t: "definition",
      term: "Амплитуда",
      text: "Максимальное отклонение от положения равновесия.",
    },
    {
      t: "definition",
      term: "Период",
      text: "Время одного полного колебания.",
    },
    {
      t: "definition",
      term: "Частота",
      text: "Число колебаний за единицу времени.",
    },
    {
      t: "law",
      title: "Гармонические колебания",
      statement: "Гармоническими называются колебания, при которых координата тела меняется по закону синуса или косинуса.",
      formula: String.raw`x=A\cos(\omega t+\varphi_0)`,
      conditions: "Малые колебания.",
      meaning: "Амплитуда, циклическая частота и начальная фаза постоянны.",
    },
    {
      t: "formula",
      latex: String.raw`x=A\cos(\omega t+\varphi_0)`,
      caption: "Закон гармонических колебаний",
      variables: String.raw`\(A\) — амплитуда, \(\omega\) — циклическая частота, \(\varphi_0\) — начальная фаза.`,
      conditions: "Гармонические колебания.",
      example: String.raw`\(A=0{,}02\), \(\omega=4\), \(\varphi_0=0\): \(x=0{,}02\cos4t\).`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период через частоту",
      variables: String.raw`\(T\) — период, \(\nu\) — частота.`,
      conditions: "Колебания.",
      example: String.raw`\(\nu=5\): \(T=0{,}2\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac1T`,
      caption: "Частота через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Колебания.",
      example: String.raw`\(T=0{,}5\): \(\nu=2\) Гц.`,
    },
    {
      t: "law",
      title: "Связь периода и частоты",
      statement: "Период и частота колебаний взаимно обратны.",
      formula: String.raw`T=\frac1\nu`,
      conditions: "Колебания.",
      meaning: "Чем больше частота, тем меньше период.",
    },
    {
      t: "formula",
      latex: String.raw`\omega=2\pi\nu`,
      caption: "Циклическая частота",
      variables: String.raw`\(\omega\) — циклическая частота.`,
      conditions: "Гармонические колебания.",
      example: String.raw`\(\nu=2\): \(\omega=4\pi\) рад/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\omega=\frac{2\pi}{T}`,
      caption: "Циклическая частота через период",
      variables: String.raw`\(T\) — период.`,
      conditions: "Гармонические колебания.",
      example: String.raw`\(T=0{,}5\): \(\omega=4\pi\) рад/с.`,
    },
    { t: "h", text: "Скорость и ускорение" },
    {
      t: "formula",
      latex: String.raw`v=-A\omega\sin(\omega t+\varphi_0)`,
      caption: "Скорость",
      variables: String.raw`\(v\) — проекция скорости.`,
      conditions: "Гармонические колебания.",
      example: String.raw`Скорость меняется по синусоиде.`,
    },
    {
      t: "formula",
      latex: String.raw`a=-A\omega^2\cos(\omega t+\varphi_0)`,
      caption: "Ускорение",
      variables: String.raw`\(a\) — проекция ускорения.`,
      conditions: "Гармонические колебания.",
      example: String.raw`Ускорение направлено к положению равновесия.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\max}=A\omega`,
      caption: "Максимальная скорость",
      variables: String.raw`\(A\) — амплитуда.`,
      conditions: "Гармонические колебания.",
      example: String.raw`\(A=0{,}02\), \(\omega=4\): \(v_{\max}=0{,}08\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`a_{\max}=A\omega^2`,
      caption: "Максимальное ускорение",
      variables: String.raw`\(A\) — амплитуда.`,
      conditions: "Гармонические колебания.",
      example: String.raw`\(A=0{,}02\), \(\omega=5\): \(a_{\max}=0{,}5\) м/с².`,
    },
    {
      t: "formula",
      latex: String.raw`\varphi=\omega t+\varphi_0`,
      caption: "Фаза колебаний",
      variables: String.raw`\(\varphi\) — фаза, \(\varphi_0\) — начальная фаза.`,
      conditions: "Гармонические колебания.",
      example: String.raw`Фаза растёт со временем.`,
    },
    {
      t: "derivation",
      title: "Максимальная скорость",
      open: true,
      blocks: [
        { t: "p", text: "Скорость — производная координаты по времени." },
        { t: "formula", latex: String.raw`v=-A\omega\sin(\omega t+\varphi_0).` },
        { t: "p", text: "Максимум модуля синуса равен 1." },
        { t: "formula", latex: String.raw`v_{\max}=A\omega.` },
      ],
    },
    {
      t: "theorem",
      title: "Гармонические колебания",
      statement: String.raw`Ускорение при гармонических колебаниях пропорционально смещению и направлено к положению равновесия: \(a=-\omega^2x\).`,
      conditions: "Гармонические колебания.",
      proof: [
        { t: "p", text: String.raw`\(x=A\cos(\omega t+\varphi_0)\).` },
        { t: "p", text: String.raw`\(a=-A\omega^2\cos(\omega t+\varphi_0)=-\omega^2x\).` },
      ],
    },
    {
      t: "svg",
      title: "График гармонических колебаний",
      caption: "Координата меняется по закону косинуса.",
      svg: String.raw`<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="График гармонических колебаний">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="60" y1="130" x2="500" y2="130"/>
    <line x1="280" y1="40" x2="280" y2="220"/>
    <path d="M 80 130 Q 140 40 200 130 T 320 130 T 440 130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="505" y="135">t</text>
    <text x="290" y="45">x</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При гармонических колебаниях координата, скорость и ускорение меняются периодически. Амплитуда и циклическая частота определяют максимальные значения скорости и ускорения.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Колебание — это повторяющееся движение. Период — время одного колебания, частота — сколько колебаний в секунду.",
    blocks: [
      {
        t: "p",
        text: "Период 0,5 с означает 2 колебания в секунду.",
      },
      {
        t: "p",
        text: "Чем больше амплитуда и частота, тем больше максимальная скорость.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Период колебаний равен \(0{,}5\) с. Найдите частоту.`,
      steps: [
        {
          text: String.raw`\(\nu=1/T\).`,
          why: "Связь периода и частоты.",
        },
        {
          text: String.raw`\(\nu=1/0{,}5=2\) Гц.`,
          why: "Вычисление.",
        },
      ],
      answer: "2 Гц",
    },
    {
      title: "Средний пример",
      statement: String.raw`Частота колебаний \(5\) Гц. Найдите период.`,
      steps: [
        {
          text: String.raw`\(T=1/\nu\).`,
          why: "Связь периода и частоты.",
        },
        {
          text: String.raw`\(T=1/5=0{,}2\) с.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,2 с",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Амплитуда колебаний \(0{,}02\) м, циклическая частота \(4\) рад/с. Найдите максимальную скорость.`,
      steps: [
        {
          text: String.raw`\(v_{\max}=A\omega\).`,
          why: "Формула максимальной скорости.",
        },
        {
          text: String.raw`\(v_{\max}=0{,}02\cdot4=0{,}08\) м/с.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,08 м/с",
    },
  ],

  problems: [
    {
      id: "phoh-1",
      statement: String.raw`Период колебаний равен \(0{,}5\) с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=1/T\).`,
        "Ответ 2 Гц.",
      ],
      answer: "2 Гц",
      check: ["2", "2Гц", "2 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=2.` },
      ],
    },
    {
      id: "phoh-2",
      statement: String.raw`Частота колебаний \(5\) Гц. Найдите период.`,
      hints: [
        String.raw`\(T=1/\nu\).`,
        "Ответ 0,2 с.",
      ],
      answer: "0,2 с",
      check: ["0.2", "0,2", "0.2с", "0,2 с"],
      solution: [
        { t: "formula", latex: String.raw`T=0{,}2.` },
      ],
    },
    {
      id: "phoh-3",
      statement: String.raw`Период колебаний \(2\) с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=1/2\).`,
        "Ответ 0,5 Гц.",
      ],
      answer: "0,5 Гц",
      check: ["0.5", "0,5", "0.5Гц", "0,5 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=0{,}5.` },
      ],
    },
    {
      id: "phoh-4",
      statement: String.raw`Частота колебаний \(10\) Гц. Найдите период.`,
      hints: [
        String.raw`\(T=1/10\).`,
        "Ответ 0,1 с.",
      ],
      answer: "0,1 с",
      check: ["0.1", "0,1", "0.1с", "0,1 с"],
      solution: [
        { t: "formula", latex: String.raw`T=0{,}1.` },
      ],
    },
    {
      id: "phoh-5",
      statement: String.raw`Период колебаний \(0{,}25\) с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=1/0{,}25\).`,
        "Ответ 4 Гц.",
      ],
      answer: "4 Гц",
      check: ["4", "4Гц", "4 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=4.` },
      ],
    },
    {
      id: "phoh-6",
      statement: String.raw`Амплитуда \(0{,}01\) м, циклическая частота \(10\) рад/с. Найдите максимальную скорость.`,
      hints: [
        String.raw`\(v_{\max}=A\omega\).`,
        "Ответ 0,1 м/с.",
      ],
      answer: "0,1 м/с",
      check: ["0.1", "0,1", "0.1м/с", "0,1 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v_{\max}=0{,}1.` },
      ],
    },
    {
      id: "phoh-7",
      statement: String.raw`Амплитуда \(0{,}02\) м, циклическая частота \(5\) рад/с. Найдите максимальное ускорение.`,
      hints: [
        String.raw`\(a_{\max}=A\omega^2\).`,
        String.raw`\(0{,}02\cdot25=0{,}5\).`,
      ],
      answer: "0,5 м/с²",
      check: ["0.5", "0,5", "0.5м/с²", "0,5 м/с²"],
      solution: [
        { t: "formula", latex: String.raw`a_{\max}=0{,}5.` },
      ],
    },
    {
      id: "phoh-8",
      statement: String.raw`Период \(0{,}4\) с, амплитуда \(0{,}05\) м. Найдите максимальную скорость.`,
      hints: [
        String.raw`\(\omega=2\pi/T\), \(v_{\max}=A\omega\).`,
        String.raw`\(v_{\max}=2\pi A/T\approx0{,}785\) м/с.`,
      ],
      answer: "≈0,785 м/с",
      check: ["0.785", "0,785", "0.785м/с", "0,785 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v_{\max}\approx0{,}785.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают частоту и период.",
    "Забывают, что частота и период взаимно обратны.",
    "Путают амплитуду и максимальную скорость.",
    "Неверно переводят циклическую частоту.",
    "Считают, что частота измеряется в секундах.",
    "Забывают, что ускорение направлено к положению равновесия.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Период", String.raw`\(T=1/\nu\)`],
      ["Частота", String.raw`\(\nu=1/T\)`],
      ["Циклическая частота", String.raw`\(\omega=2\pi\nu\)`],
      ["Через период", String.raw`\(\omega=2\pi/T\)`],
      ["Закон колебаний", String.raw`\(x=A\cos(\omega t+\varphi_0)\)`],
      ["Максимальная скорость", String.raw`\(v_{\max}=A\omega\)`],
      ["Максимальное ускорение", String.raw`\(a_{\max}=A\omega^2\)`],
      ["Фаза", String.raw`\(\varphi=\omega t+\varphi_0\)`],
    ],
  },

  cards: [
    {
      id: "phoh-card-1",
      front: "Период и частота?",
      back: "T = 1/ν.",
    },
    {
      id: "phoh-card-2",
      front: "Максимальная скорость?",
      back: "vmax = Aω.",
    },
    {
      id: "phoh-card-3",
      front: "Максимальное ускорение?",
      back: "amax = Aω².",
    },
  ],

  related: ["phys-osc-pendulums", "phys-osc-waves", "phys-emo-circuit"],
};
