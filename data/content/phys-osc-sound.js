/* ============================================================
   Тема «Звук».
   Раздел: Механические колебания и волны (физика).
   ============================================================ */

export default {
  id: "phys-osc-sound",

  theory: [
    { t: "h", text: "Звуковые волны" },
    {
      t: "definition",
      term: "Звук",
      text: "Продольная механическая волна, распространяющаяся в упругой среде.",
    },
    {
      t: "law",
      title: "Звуковые волны",
      statement: "Звук — продольная механическая волна; в вакууме звук не распространяется.",
      formula: String.raw`v_{\mathrm{sound}}\approx340\ \mathrm{m/s}`,
      conditions: "Воздух при нормальных условиях.",
      meaning: "Скорость звука зависит от среды и температуры.",
    },
    {
      t: "formula",
      latex: String.raw`v=\frac st`,
      caption: "Скорость звука",
      variables: String.raw`\(s\) — путь, \(t\) — время.`,
      conditions: "Равномерное движение волны.",
      example: String.raw`\(s=680\), \(t=2\): \(v=340\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`s=vt`,
      caption: "Путь звука",
      variables: String.raw`\(v\) — скорость, \(t\) — время.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(340\cdot2=680\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`t=\frac sv`,
      caption: "Время",
      variables: String.raw`\(s\) — путь.`,
      conditions: "Равномерное движение.",
      example: String.raw`\(680/340=2\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`\lambda=\frac v\nu`,
      caption: "Длина звуковой волны",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Звуковая волна.",
      example: String.raw`\(340/680=0{,}5\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`v=\lambda\nu`,
      caption: "Скорость через длину волны",
      variables: String.raw`\(\lambda\) — длина волны.`,
      conditions: "Звуковая волна.",
      example: String.raw`\(0{,}5\cdot680=340\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac1\nu`,
      caption: "Период",
      variables: String.raw`\(\nu\) — частота.`,
      conditions: "Звуковая волна.",
      example: String.raw`\(\nu=680\): \(T\approx0{,}0015\) с.`,
    },
    {
      t: "formula",
      latex: String.raw`s=\frac{vt}{2}`,
      caption: "Эхо",
      variables: String.raw`\(s\) — расстояние до препятствия.`,
      conditions: "Звук проходит путь туда и обратно.",
      example: String.raw`\(t=3\), \(v=340\): \(s=510\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`d=\frac{vt}{2}`,
      caption: "Расстояние до препятствия",
      variables: String.raw`\(d\) — расстояние.`,
      conditions: "Эхо.",
      example: String.raw`\(340\cdot3/2=510\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`v_{\mathrm{sound}}\approx340\ \mathrm{m/s}`,
      caption: "Скорость звука в воздухе",
      variables: String.raw`\(v_{\mathrm{sound}}\) — скорость звука.`,
      conditions: "Нормальные условия.",
      example: String.raw`\(340\) м/с.`,
    },
    {
      t: "formula",
      latex: String.raw`\nu=\frac1T`,
      caption: "Частота",
      variables: String.raw`\(T\) — период.`,
      conditions: "Звуковая волна.",
      example: String.raw`\(T=0{,}002\): \(\nu=500\) Гц.`,
    },
    {
      t: "law",
      title: "Скорость звука",
      statement: "Скорость звука зависит от упругих свойств среды и её температуры.",
      formula: String.raw`v_{\mathrm{sound}}\approx340\ \mathrm{m/s}`,
      conditions: "Воздух.",
      meaning: "В воде и твёрдых телах звук распространяется быстрее.",
    },
    {
      t: "derivation",
      title: "Расстояние до препятствия при эхе",
      open: true,
      blocks: [
        { t: "p", text: "Звук проходит расстояние до препятствия и обратно." },
        { t: "formula", latex: String.raw`2d=vt.` },
        { t: "formula", latex: String.raw`d=\frac{vt}{2}.` },
      ],
    },
    {
      t: "theorem",
      title: "Эхо",
      statement: "Расстояние до препятствия равно половине произведения скорости звука на время прихода эха.",
      conditions: "Звук отражается от препятствия.",
      proof: [
        { t: "p", text: "Путь звука туда и обратно равен 2d." },
        { t: "p", text: String.raw`По формуле пути \(2d=vt\).` },
      ],
    },
    {
      t: "svg",
      title: "Звуковая волна",
      caption: "Звук — продольная волна, распространяющаяся от источника.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Звуковая волна">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <circle cx="110" cy="140" r="20"/>
    <path d="M 150 110 Q 190 140 150 170"/>
    <path d="M 190 90 Q 250 140 190 190"/>
    <path d="M 230 70 Q 310 140 230 210"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="80" y="185">источник</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Звук характеризуется частотой (высота), амплитудой (громкость) и составом спектра (тембр). Скорость звука в воздухе примерно 340 м/с.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Звук летит со скоростью 340 м/с — почти километр за 3 секунды.",
    blocks: [
      {
        t: "p",
        text: "За 2 с звук проходит 340 · 2 = 680 м.",
      },
      {
        t: "p",
        text: "Если эхо пришло через 3 с, препятствие на расстоянии 510 м.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Скорость звука в воздухе \(340\) м/с. Какое расстояние звук пройдёт за \(2\) с?`,
      steps: [
        {
          text: String.raw`\(s=vt\).`,
          why: "Формула пути.",
        },
        {
          text: String.raw`\(s=340\cdot2=680\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "680 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Эхо пришло через \(3\) с, скорость звука \(340\) м/с. Найдите расстояние до препятствия.`,
      steps: [
        {
          text: String.raw`\(d=vt/2\).`,
          why: "Звук проходит путь туда и обратно.",
        },
        {
          text: String.raw`\(d=340\cdot3/2=510\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "510 м",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Частота звука \(680\) Гц, скорость \(340\) м/с. Найдите длину волны.`,
      steps: [
        {
          text: String.raw`\(\lambda=v/\nu\).`,
          why: "Формула длины волны.",
        },
        {
          text: String.raw`\(\lambda=340/680=0{,}5\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,5 м",
    },
  ],

  problems: [
    {
      id: "phos-1",
      statement: String.raw`Скорость звука в воздухе \(340\) м/с. Какое расстояние звук пройдёт за \(2\) с?`,
      hints: [
        String.raw`\(s=vt\).`,
        "Ответ 680 м.",
      ],
      answer: "680 м",
      check: ["680", "680м", "680 м"],
      solution: [
        { t: "formula", latex: String.raw`s=680.` },
      ],
    },
    {
      id: "phos-2",
      statement: String.raw`Скорость звука \(340\) м/с. Какое расстояние звук пройдёт за \(3\) с?`,
      hints: [
        String.raw`\(s=340\cdot3\).`,
        "Ответ 1020 м.",
      ],
      answer: "1020 м",
      check: ["1020", "1020м", "1020 м"],
      solution: [
        { t: "formula", latex: String.raw`s=1020.` },
      ],
    },
    {
      id: "phos-3",
      statement: String.raw`Звук прошёл \(340\) м за \(1\) с. Найдите его скорость.`,
      hints: [
        String.raw`\(v=s/t\).`,
        "Ответ 340 м/с.",
      ],
      answer: "340 м/с",
      check: ["340", "340м/с", "340 м/с"],
      solution: [
        { t: "formula", latex: String.raw`v=340.` },
      ],
    },
    {
      id: "phos-4",
      statement: String.raw`Скорость звука \(340\) м/с. За какое время звук пройдёт \(680\) м?`,
      hints: [
        String.raw`\(t=s/v\).`,
        "Ответ 2 с.",
      ],
      answer: "2 с",
      check: ["2", "2с", "2 с"],
      solution: [
        { t: "formula", latex: String.raw`t=2.` },
      ],
    },
    {
      id: "phos-5",
      statement: String.raw`Скорость звука \(340\) м/с. Какое расстояние звук пройдёт за \(5\) с?`,
      hints: [
        String.raw`\(s=340\cdot5\).`,
        "Ответ 1700 м.",
      ],
      answer: "1700 м",
      check: ["1700", "1700м", "1700 м"],
      solution: [
        { t: "formula", latex: String.raw`s=1700.` },
      ],
    },
    {
      id: "phos-6",
      statement: String.raw`Эхо пришло через \(3\) с, скорость звука \(340\) м/с. Найдите расстояние до препятствия.`,
      hints: [
        String.raw`\(d=vt/2\).`,
        String.raw`\(340\cdot3/2=510\).`,
      ],
      answer: "510 м",
      check: ["510", "510м", "510 м"],
      solution: [
        { t: "formula", latex: String.raw`d=510.` },
      ],
    },
    {
      id: "phos-7",
      statement: String.raw`Частота звука \(680\) Гц, скорость \(340\) м/с. Найдите длину волны.`,
      hints: [
        String.raw`\(\lambda=v/\nu\).`,
        "Ответ 0,5 м.",
      ],
      answer: "0,5 м",
      check: ["0.5", "0,5", "0.5м", "0,5 м"],
      solution: [
        { t: "formula", latex: String.raw`\lambda=0{,}5.` },
      ],
    },
    {
      id: "phos-8",
      statement: String.raw`Длина звуковой волны \(0{,}5\) м, скорость \(340\) м/с. Найдите частоту.`,
      hints: [
        String.raw`\(\nu=v/\lambda\).`,
        "Ответ 680 Гц.",
      ],
      answer: "680 Гц",
      check: ["680", "680Гц", "680 Гц"],
      solution: [
        { t: "formula", latex: String.raw`\nu=680.` },
      ],
    },
  ],

  commonMistakes: [
    "Считают, что звук распространяется в вакууме.",
    "Путают скорость звука и скорость света.",
    "Забывают, что при эхе звук проходит путь туда и обратно.",
    "Путают высоту и громкость звука.",
    "Считают, что скорость звука не зависит от среды.",
    "Ошибаются в переводе единиц длины волны.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Скорость", String.raw`\(v=s/t\)`],
      ["Путь", String.raw`\(s=vt\)`],
      ["Время", String.raw`\(t=s/v\)`],
      ["Длина волны", String.raw`\(\lambda=v/\nu\)`],
      ["Скорость звука", String.raw`\(v\approx340\ \mathrm{m/s}\)`],
      ["Период", String.raw`\(T=1/\nu\)`],
      ["Эхо", String.raw`\(s=vt/2\)`],
      ["Частота", String.raw`\(\nu=v/\lambda\)`],
    ],
  },

  cards: [
    {
      id: "phos-card-1",
      front: "Скорость звука в воздухе?",
      back: "≈ 340 м/с.",
    },
    {
      id: "phos-card-2",
      front: "Расстояние через скорость и время?",
      back: "s = vt.",
    },
    {
      id: "phos-card-3",
      front: "Расстояние до препятствия при эхе?",
      back: "d = vt/2.",
    },
  ],

  related: ["phys-osc-waves", "phys-kin-uniform", "phys-meth-units"],
};
