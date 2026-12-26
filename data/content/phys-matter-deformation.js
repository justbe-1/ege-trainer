/* ============================================================
   Тема «Деформация. Закон Гука».
   Раздел: Пары, жидкости, твёрдые тела (физика).
   ============================================================ */

export default {
  id: "phys-matter-deformation",

  theory: [
    { t: "h", text: "Виды деформаций" },
    {
      t: "definition",
      term: "Деформация",
      text: "Изменение формы или размеров тела под действием внешних сил.",
    },
    {
      t: "definition",
      term: "Упругая деформация",
      text: "Деформация, которая исчезает после прекращения действия сил.",
    },
    {
      t: "definition",
      term: "Пластическая деформация",
      text: "Деформация, которая сохраняется после прекращения действия сил.",
    },
    {
      t: "law",
      title: "Закон Гука",
      statement: "Сила упругости пропорциональна удлинению тела.",
      formula: String.raw`F=kx`,
      conditions: "Малые упругие деформации.",
      meaning: "Коэффициент жёсткости зависит от материала и размеров тела.",
    },
    {
      t: "formula",
      latex: String.raw`F=kx`,
      caption: "Закон Гука",
      variables: String.raw`\(k\) — жёсткость, \(x\) — удлинение.`,
      conditions: "Упругая деформация.",
      example: String.raw`\(k=100\), \(x=0{,}1\): \(F=10\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`x=\frac Fk`,
      caption: "Удлинение",
      variables: String.raw`\(F\) — сила, \(k\) — жёсткость.`,
      conditions: "Закон Гука.",
      example: String.raw`\(10/100=0{,}1\) м.`,
    },
    { t: "h", text: "Механическое напряжение и относительное удлинение" },
    {
      t: "formula",
      latex: String.raw`\sigma=\frac FS`,
      caption: "Механическое напряжение",
      variables: String.raw`\(F\) — сила, \(S\) — площадь сечения.`,
      conditions: "Растяжение или сжатие.",
      example: String.raw`\(F=10\), \(S=0{,}01\): \(\sigma=1000\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`\varepsilon=\frac{\Delta l}{l_0}`,
      caption: "Относительное удлинение",
      variables: String.raw`\(\Delta l\) — удлинение, \(l_0\) — начальная длина.`,
      conditions: "Растяжение.",
      example: String.raw`\(\Delta l=0{,}01\), \(l_0=1\): \(\varepsilon=0{,}01\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sigma=E\varepsilon`,
      caption: "Закон Гука в напряжениях",
      variables: String.raw`\(E\) — модуль упругости.`,
      conditions: "Упругая деформация.",
      example: String.raw`\(E=10^8\), \(\varepsilon=0{,}01\): \(\sigma=10^6\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac{ES}{l_0}`,
      caption: "Жёсткость",
      variables: String.raw`\(E\) — модуль упругости, \(S\) — площадь, \(l_0\) — длина.`,
      conditions: "Однородный стержень.",
      example: String.raw`Жёсткость зависит от материала и размеров.`,
    },
    {
      t: "formula",
      latex: String.raw`\Delta l=\frac{Fl_0}{ES}`,
      caption: "Удлинение стержня",
      variables: String.raw`\(F\) — сила, \(l_0\) — длина.`,
      conditions: "Упругая деформация.",
      example: String.raw`\(F=10\), \(l_0=1\), \(E=10^8\), \(S=0{,}01\): \(\Delta l=10^{-5}\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`E=\frac{\sigma}{\varepsilon}`,
      caption: "Модуль упругости",
      variables: String.raw`\(\sigma\) — напряжение, \(\varepsilon\) — относительное удлинение.`,
      conditions: "Упругая деформация.",
      example: String.raw`\(10^6/0{,}01=10^8\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`F=\frac{ES\Delta l}{l_0}`,
      caption: "Сила упругости стержня",
      variables: String.raw`\(\Delta l\) — удлинение.`,
      conditions: "Закон Гука.",
      example: String.raw`Сила упругости через модуль упругости.`,
    },
    {
      t: "formula",
      latex: String.raw`k=\frac Fx`,
      caption: "Жёсткость через силу",
      variables: String.raw`\(F\) — сила, \(x\) — удлинение.`,
      conditions: "Закон Гука.",
      example: String.raw`\(10/0{,}1=100\) Н/м.`,
    },
    {
      t: "law",
      title: "Упругая деформация",
      statement: "При малых деформациях напряжение прямо пропорционально относительному удлинению.",
      formula: String.raw`\sigma=E\varepsilon`,
      conditions: "Упругая деформация.",
      meaning: "Модуль упругости характеризует материал.",
    },
    {
      t: "derivation",
      title: "Удлинение стержня",
      open: true,
      blocks: [
        { t: "p", text: "Закон Гука: σ = Eε." },
        { t: "p", text: "Подставляем σ = F/S и ε = Δl/l₀." },
        { t: "formula", latex: String.raw`\frac FS=E\frac{\Delta l}{l_0}.` },
        { t: "formula", latex: String.raw`\Delta l=\frac{Fl_0}{ES}.` },
      ],
    },
    {
      t: "theorem",
      title: "Закон Гука",
      statement: String.raw`\(F=kx\) при малых упругих деформациях.`,
      conditions: "Упругая деформация.",
      proof: [
        { t: "p", text: "Сила упругости пропорциональна удлинению." },
        { t: "p", text: "Коэффициент пропорциональности — жёсткость." },
      ],
    },
    {
      t: "svg",
      title: "Растяжение стержня",
      caption: "Под действием силы стержень удлиняется на Δl.",
      svg: String.raw`<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Растяжение стержня">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="150" y="110" width="260" height="40"/>
    <line x1="150" y1="130" x2="100" y2="130"/>
    <line x1="410" y1="130" x2="460" y2="130"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="85" y="120">F</text>
    <text x="465" y="120">F</text>
    <text x="270" y="100">l₀</text>
    <text x="270" y="180">Δl</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "При малых деформациях выполняется закон Гука. Механическое напряжение пропорционально относительному удлинению, а коэффициент пропорциональности — модуль упругости материала.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Чем сильнее растягиваем пружину, тем больше её удлинение.",
    blocks: [
      {
        t: "p",
        text: "Сила 10 Н растягивает пружину жёсткостью 100 Н/м на 0,1 м.",
      },
      {
        t: "p",
        text: "Закон Гука: F = kx.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Сила \(10\) Н, жёсткость \(100\) Н/м. Найдите удлинение.`,
      steps: [
        {
          text: String.raw`\(x=F/k\).`,
          why: "Закон Гука.",
        },
        {
          text: String.raw`\(x=10/100=0{,}1\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,1 м",
    },
    {
      title: "Средний пример",
      statement: String.raw`Напряжение \(1000\) Па, площадь \(0{,}01\) м². Найдите силу.`,
      steps: [
        {
          text: String.raw`\(F=\sigma S\).`,
          why: "Формула напряжения.",
        },
        {
          text: String.raw`\(F=1000\cdot0{,}01=10\) Н.`,
          why: "Вычисление.",
        },
      ],
      answer: "10 Н",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Относительное удлинение \(0{,}01\), начальная длина \(1\) м. Найдите удлинение.`,
      steps: [
        {
          text: String.raw`\(\Delta l=\varepsilon l_0\).`,
          why: "Определение относительного удлинения.",
        },
        {
          text: String.raw`\(\Delta l=0{,}01\) м.`,
          why: "Вычисление.",
        },
      ],
      answer: "0,01 м",
    },
  ],

  problems: [
    {
      id: "phdef-1",
      statement: String.raw`Сила \(10\) Н, жёсткость \(100\) Н/м. Найдите удлинение.`,
      hints: [
        String.raw`\(x=F/k\).`,
        "Ответ 0,1 м.",
      ],
      answer: "0,1 м",
      check: ["0.1", "0,1", "0.1м", "0,1 м"],
      solution: [
        { t: "formula", latex: String.raw`x=0{,}1.` },
      ],
    },
    {
      id: "phdef-2",
      statement: String.raw`Напряжение \(1000\) Па, площадь \(0{,}01\) м². Найдите силу.`,
      hints: [
        String.raw`\(F=\sigma S\).`,
        "Ответ 10 Н.",
      ],
      answer: "10 Н",
      check: ["10", "10Н", "10 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=10.` },
      ],
    },
    {
      id: "phdef-3",
      statement: String.raw`Относительное удлинение \(0{,}01\), начальная длина \(1\) м. Найдите удлинение.`,
      hints: [
        String.raw`\(\Delta l=\varepsilon l_0\).`,
        "Ответ 0,01 м.",
      ],
      answer: "0,01 м",
      check: ["0.01", "0,01", "0.01м", "0,01 м"],
      solution: [
        { t: "formula", latex: String.raw`\Delta l=0{,}01.` },
      ],
    },
    {
      id: "phdef-4",
      statement: String.raw`Сила \(50\) Н, жёсткость \(200\) Н/м. Найдите удлинение.`,
      hints: [
        String.raw`\(x=50/200\).`,
        "Ответ 0,25 м.",
      ],
      answer: "0,25 м",
      check: ["0.25", "0,25", "0.25м", "0,25 м"],
      solution: [
        { t: "formula", latex: String.raw`x=0{,}25.` },
      ],
    },
    {
      id: "phdef-5",
      statement: String.raw`Напряжение \(2000\) Па, площадь \(0{,}02\) м². Найдите силу.`,
      hints: [
        String.raw`\(F=\sigma S\).`,
        "Ответ 40 Н.",
      ],
      answer: "40 Н",
      check: ["40", "40Н", "40 Н"],
      solution: [
        { t: "formula", latex: String.raw`F=40.` },
      ],
    },
    {
      id: "phdef-6",
      statement: String.raw`Относительное удлинение \(0{,}02\), начальная длина \(2\) м. Найдите удлинение.`,
      hints: [
        String.raw`\(\Delta l=0{,}02\cdot2\).`,
        "Ответ 0,04 м.",
      ],
      answer: "0,04 м",
      check: ["0.04", "0,04", "0.04м", "0,04 м"],
      solution: [
        { t: "formula", latex: String.raw`\Delta l=0{,}04.` },
      ],
    },
    {
      id: "phdef-7",
      statement: String.raw`Напряжение \(10^6\) Па, относительное удлинение \(0{,}01\). Найдите модуль упругости.`,
      hints: [
        String.raw`\(E=\sigma/\varepsilon\).`,
        "Ответ 10⁸ Па.",
      ],
      answer: "10⁸ Па",
      check: ["1e8", "10^8", "100000000", "10⁸"],
      solution: [
        { t: "formula", latex: String.raw`E=10^8.` },
      ],
    },
    {
      id: "phdef-8",
      statement: String.raw`Сила \(20\) Н, жёсткость \(100\) Н/м. Найдите удлинение.`,
      hints: [
        String.raw`\(x=20/100\).`,
        "Ответ 0,2 м.",
      ],
      answer: "0,2 м",
      check: ["0.2", "0,2", "0.2м", "0,2 м"],
      solution: [
        { t: "formula", latex: String.raw`x=0{,}2.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают жёсткость и модуль упругости.",
    "Не учитывают, что закон Гука верен для малых деформаций.",
    "Путают абсолютное и относительное удлинение.",
    "Ошибаются в единицах напряжения.",
    "Считают, что жёсткость не зависит от размеров тела.",
    "Путают упругую и пластическую деформацию.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Закон Гука", String.raw`\(F=kx\)`],
      ["Жёсткость", String.raw`\(k=F/x\)`],
      ["Механическое напряжение", String.raw`\(\sigma=F/S\)`],
      ["Относительное удлинение", String.raw`\(\varepsilon=\Delta l/l_0\)`],
      ["Закон Гука в напряжениях", String.raw`\(\sigma=E\varepsilon\)`],
      ["Модуль упругости", String.raw`\(E=\sigma/\varepsilon\)`],
      ["Жёсткость стержня", String.raw`\(k=ES/l_0\)`],
      ["Удлинение", String.raw`\(\Delta l=Fl_0/(ES)\)`],
    ],
  },

  cards: [
    {
      id: "phdef-card-1",
      front: "Закон Гука?",
      back: "F = kx.",
    },
    {
      id: "phdef-card-2",
      front: "Механическое напряжение?",
      back: "σ = F/S.",
    },
    {
      id: "phdef-card-3",
      front: "Закон Гука в напряжениях?",
      back: "σ = Eε.",
    },
  ],

  related: ["phys-matter-crystals", "phys-matter-surface-tension", "phys-dyn-forces"],
};
