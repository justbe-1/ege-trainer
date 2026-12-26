/* ============================================================
   Тема «Атмосферное давление».
   Раздел: Статика и гидростатика (физика).
   ============================================================ */

export default {
  id: "phys-stat-atmosphere",

  theory: [
    { t: "h", text: "Атмосферное давление" },
    {
      t: "definition",
      term: "Атмосферное давление",
      text: "Давление слоя атмосферы на земную поверхность и находящиеся на ней тела.",
    },
    {
      t: "law",
      title: "Атмосферное давление",
      statement: "Атмосфера давит на поверхность Земли с силой, обусловленной весом воздуха.",
      formula: String.raw`p_{\mathrm{atm}}=760\ \mathrm{mm\,Hg}`,
      conditions: "Нормальные условия у поверхности Земли.",
      meaning: "Нормальное атмосферное давление равно 760 мм ртутного столба.",
    },
    {
      t: "formula",
      latex: String.raw`p_{\mathrm{atm}}=760\ \mathrm{mm\,Hg}`,
      caption: "Нормальное давление",
      variables: String.raw`\(p_{\mathrm{atm}}\) — атмосферное давление.`,
      conditions: "Нормальные условия.",
      example: String.raw`760 мм рт. ст.`,
    },
    {
      t: "formula",
      latex: String.raw`p=\rho gh`,
      caption: "Давление столба жидкости",
      variables: String.raw`\(\rho\) — плотность, \(h\) — высота столба.`,
      conditions: "Неподвижная жидкость.",
      example: String.raw`Ртутный столб высотой 0,76 м.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{atm}=101325\ \mathrm{Pa}`,
      caption: "Атмосфера в паскалях",
      variables: String.raw`\(1\ \mathrm{atm}\) — нормальное атмосферное давление.`,
      conditions: "Нормальные условия.",
      example: String.raw`\(1\ \mathrm{atm}\approx101325\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`1\ \mathrm{mm\,Hg}=133\ \mathrm{Pa}`,
      caption: "Миллиметр ртутного столба",
      variables: String.raw`\(1\ \mathrm{mm\,Hg}\) — внесистемная единица.`,
      conditions: "Нормальные условия.",
      example: String.raw`\(750\ \mathrm{mm\,Hg}\approx99750\) Па.`,
    },
    {
      t: "law",
      title: "Опыт Торричелли",
      statement: "В запаянной трубке, опущенной в ртуть, столб ртути поднимается на высоту 760 мм; это и есть атмосферное давление.",
      formula: String.raw`p_{\mathrm{atm}}=\rho_{\mathrm{Hg}}gh`,
      conditions: "Трубка заполнена ртутью, воздух отсутствует.",
      meaning: "Атмосферное давление уравновешивается давлением ртутного столба.",
    },
    {
      t: "formula",
      latex: String.raw`p_{\mathrm{atm}}=\rho_{\mathrm{Hg}}gh`,
      caption: "Опыт Торричелли",
      variables: String.raw`\(\rho_{\mathrm{Hg}}\) — плотность ртути, \(h\) — высота столба.`,
      conditions: String.raw`\(h=0{,}76\) м.`,
      example: String.raw`\(13600\cdot10\cdot0{,}76=103360\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`h=\frac{p}{\rho g}`,
      caption: "Высота столба",
      variables: String.raw`\(p\) — давление, \(\rho\) — плотность.`,
      conditions: "Жидкость в покое.",
      example: String.raw`\(p=100000\), \(\rho=13600\): \(h\approx0{,}735\) м.`,
    },
    {
      t: "formula",
      latex: String.raw`F=pS`,
      caption: "Сила давления атмосферы",
      variables: String.raw`\(S\) — площадь поверхности.`,
      conditions: "Равномерное давление.",
      example: String.raw`\(p=100000\), \(S=0{,}01\): \(F=1000\) Н.`,
    },
    {
      t: "formula",
      latex: String.raw`p_{\mathrm{total}}=p_{\mathrm{atm}}+\rho gh`,
      caption: "Полное давление",
      variables: String.raw`\(p_{\mathrm{atm}}\) — атмосферное давление.`,
      conditions: "Открытая поверхность жидкости.",
      example: String.raw`К атмосферному добавляется давление столба.`,
    },
    {
      t: "formula",
      latex: String.raw`p_{\mathrm{atm}}\approx100000\ \mathrm{Pa}`,
      caption: "Приближённое значение",
      variables: String.raw`\(p_{\mathrm{atm}}\) — атмосферное давление.`,
      conditions: "Приближённые расчёты.",
      example: String.raw`\(100000\) Па.`,
    },
    {
      t: "formula",
      latex: String.raw`p_{\mathrm{atm}}=1{,}013\cdot10^5\ \mathrm{Pa}`,
      caption: "Нормальное давление",
      variables: String.raw`\(p_{\mathrm{atm}}\) — атмосферное давление.`,
      conditions: "Нормальные условия.",
      example: String.raw`\(1\ \mathrm{atm}\).`,
    },
    {
      t: "derivation",
      title: "Давление из опыта Торричелли",
      open: true,
      blocks: [
        { t: "p", text: "В трубке Торричелли ртуть поднимается на высоту h = 0,76 м." },
        { t: "p", text: "Давление столба ртути равно p = ρgh." },
        { t: "formula", latex: String.raw`p_{\mathrm{atm}}=\rho_{\mathrm{Hg}}gh.` },
        { t: "p", text: "Это давление уравновешивает атмосферное." },
      ],
    },
    {
      t: "theorem",
      title: "Опыт Торричелли",
      statement: "Высота ртутного столба в трубке Торричелли при нормальных условиях равна 760 мм.",
      conditions: "Трубка запаяна, воздух отсутствует.",
      proof: [
        { t: "p", text: "Атмосферное давление уравновешивает давление ртутного столба." },
        { t: "p", text: "Высота столба при нормальных условиях равна 0,76 м." },
      ],
    },
    {
      t: "svg",
      title: "Опыт Торричелли",
      caption: "Ртутный столб высотой 760 мм уравновешивает атмосферное давление.",
      svg: String.raw`<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Опыт Торричелли">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <rect x="220" y="40" width="80" height="220"/>
    <rect x="160" y="220" width="200" height="60"/>
    <line x1="230" y1="110" x2="290" y2="110"/>
  </g>
  <g fill="currentColor" font-family="Inter Variable, Inter, sans-serif" font-size="16">
    <text x="310" y="100">13600 кг/м³</text>
    <text x="250" y="90">760 мм</text>
  </g>
</svg>`,
    },
    {
      t: "p",
      text: "Атмосферное давление измеряют барометром. В опыте Торричелли оно уравновешивается столбом ртути высотой около 760 мм; это давление равно примерно 101325 Па.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Воздух давит на нас со всех сторон. Это давление примерно равно весу столба ртути высотой 760 мм.",
    blocks: [
      {
        t: "p",
        text: "760 мм ртутного столба — это примерно 101325 Па.",
      },
      {
        t: "p",
        text: "Чем выше над уровнем моря, тем меньше атмосферное давление.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите давление столба ртути высотой \(0{,}76\) м (\(\rho=13600\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\)).`,
      steps: [
        {
          text: String.raw`\(p=\rho gh\).`,
          why: "Давление столба жидкости.",
        },
        {
          text: String.raw`\(p=13600\cdot10\cdot0{,}76=103360\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "103360 Па",
    },
    {
      title: "Средний пример",
      statement: String.raw`Выразите \(750\ \mathrm{mm\,Hg}\) в паскалях.`,
      steps: [
        {
          text: String.raw`\(1\ \mathrm{mm\,Hg}=133\) Па.`,
          why: "Перевод единиц.",
        },
        {
          text: String.raw`\(750\cdot133=99750\) Па.`,
          why: "Вычисление.",
        },
      ],
      answer: "99750 Па",
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Чему равно нормальное атмосферное давление в паскалях?`,
      steps: [
        {
          text: String.raw`\(1\ \mathrm{atm}=101325\) Па.`,
          why: "Определение.",
        },
        {
          text: "Ответ: 101325 Па.",
          why: "Нормальное давление.",
        },
      ],
      answer: "101325 Па",
    },
  ],

  problems: [
    {
      id: "phsa-1",
      statement: String.raw`Найдите давление столба ртути высотой \(0{,}76\) м (\(\rho=13600\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\)).`,
      hints: [
        String.raw`\(p=\rho gh\).`,
        "Ответ 103360 Па.",
      ],
      answer: "103360 Па",
      check: ["103360", "103360Па", "103360 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=13600\cdot10\cdot0{,}76=103360.` },
      ],
    },
    {
      id: "phsa-2",
      statement: String.raw`Выразите \(750\ \mathrm{mm\,Hg}\) в паскалях.`,
      hints: [
        String.raw`\(1\ \mathrm{mm\,Hg}=133\) Па.`,
        String.raw`\(750\cdot133\).`,
      ],
      answer: "99750 Па",
      check: ["99750", "99750Па", "99750 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=750\cdot133=99750.` },
      ],
    },
    {
      id: "phsa-3",
      statement: String.raw`Выразите \(760\ \mathrm{mm\,Hg}\) в паскалях.`,
      hints: [
        String.raw`\(760\cdot133\).`,
        "Ответ 101080 Па.",
      ],
      answer: "101080 Па",
      check: ["101080", "101080Па", "101080 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=760\cdot133=101080.` },
      ],
    },
    {
      id: "phsa-4",
      statement: "Чему равна 1 атмосфера в паскалях?",
      hints: [
        "101325 Па.",
        "Нормальное давление.",
      ],
      answer: "101325 Па",
      check: ["101325", "101325Па", "101325 Па"],
      solution: [
        { t: "formula", latex: String.raw`1\ \mathrm{atm}=101325\ \mathrm{Pa}.` },
      ],
    },
    {
      id: "phsa-5",
      statement: String.raw`Давление \(100000\) Па, плотность ртути \(13600\ \mathrm{kg/m^3}\), \(g=10\ \mathrm{m/s^2}\). Найдите высоту столба.`,
      hints: [
        String.raw`\(h=p/(\rho g)\).`,
        String.raw`\(100000/(13600\cdot10)\approx0{,}735\) м.`,
      ],
      answer: "≈0,735 м",
      check: ["0.735", "0,735", "0.735м", "0,735 м"],
      solution: [
        { t: "formula", latex: String.raw`h\approx0{,}735.` },
      ],
    },
    {
      id: "phsa-6",
      statement: "Чему равен 1 мм ртутного столба в паскалях?",
      hints: [
        "133 Па.",
        "Внесистемная единица.",
      ],
      answer: "133 Па",
      check: ["133", "133Па", "133 Па"],
      solution: [
        { t: "formula", latex: String.raw`1\ \mathrm{mm\,Hg}=133\ \mathrm{Pa}.` },
      ],
    },
    {
      id: "phsa-7",
      statement: String.raw`Выразите \(740\ \mathrm{mm\,Hg}\) в паскалях.`,
      hints: [
        String.raw`\(740\cdot133\).`,
        "Ответ 98420 Па.",
      ],
      answer: "98420 Па",
      check: ["98420", "98420Па", "98420 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=740\cdot133=98420.` },
      ],
    },
    {
      id: "phsa-8",
      statement: String.raw`Выразите \(760\ \mathrm{mm\,Hg}\) в паскалях.`,
      hints: [
        String.raw`\(760\cdot133\).`,
        "Ответ 101080 Па.",
      ],
      answer: "101080 Па",
      check: ["101080", "101080Па", "101080 Па"],
      solution: [
        { t: "formula", latex: String.raw`p=101080.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают атмосферное давление и давление столба жидкости.",
    "Забывают переводить мм ртутного столба в паскали.",
    "Считают, что атмосферное давление одинаково на разных высотах.",
    "Не учитывают, что в опыте Торричелли трубка запаяна.",
    "Ошибаются в единицах измерения давления.",
    "Считают, что атмосфера давит только сверху.",
  ],

  cheatSheet: {
    title: "Что запоминать",
    head: ["Правило", "Формула"],
    rows: [
      ["Давление столба", String.raw`\(p=\rho gh\)`],
      ["Нормальное давление", String.raw`\(760\ \mathrm{mm\,Hg}\)`],
      ["Атмосфера", String.raw`\(1\ \mathrm{atm}=101325\ \mathrm{Pa}\)`],
      ["Миллиметр ртутного столба", String.raw`\(1\ \mathrm{mm\,Hg}=133\ \mathrm{Pa}\)`],
      ["Опыт Торричелли", String.raw`\(p_{\mathrm{atm}}=\rho_{\mathrm{Hg}}gh\)`],
      ["Высота столба", String.raw`\(h=p/(\rho g)\)`],
      ["Сила давления", String.raw`\(F=pS\)`],
      ["Полное давление", String.raw`\(p_{\mathrm{atm}}+\rho gh\)`],
    ],
  },

  cards: [
    {
      id: "phsa-card-1",
      front: "Нормальное атмосферное давление?",
      back: "760 мм рт. ст. ≈ 101325 Па.",
    },
    {
      id: "phsa-card-2",
      front: "Опыт Торричелли?",
      back: "Столб ртути высотой 760 мм уравновешивает атмосферное давление.",
    },
    {
      id: "phsa-card-3",
      front: "1 мм ртутного столба?",
      back: "≈ 133 Па.",
    },
  ],

  related: ["phys-stat-hydrostatics", "phys-stat-pascal", "phys-stat-floating"],
};
