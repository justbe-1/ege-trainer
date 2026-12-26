/* ============================================================
   Тема «Тригонометрические функции и их графики».
   Раздел: Функции и графики (математика).
   ============================================================ */

export default {
  id: "math-func-trig-graphs",

  theory: [
    { t: "h", text: "Графики синуса и косинуса" },
    {
      t: "p",
      text: "Синус и косинус — периодические функции с основным периодом 2π; их значения лежат в отрезке [−1; 1].",
    },
    {
      t: "formula",
      latex: String.raw`y=\sin x`,
      caption: "Синус",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: String.raw`\(D=\mathbb{R}\), \(E=[-1;1]\), нечётная, период \(2\pi\).`,
      example: String.raw`\(\sin0=0\), \(\sin\frac\pi2=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=\cos x`,
      caption: "Косинус",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: String.raw`\(D=\mathbb{R}\), \(E=[-1;1]\), чётная, период \(2\pi\).`,
      example: String.raw`\(\cos0=1\), \(\cos\frac\pi2=0\).`,
    },
    {
      t: "formula",
      latex: String.raw`-1\le\sin x\le1,\qquad -1\le\cos x\le1`,
      caption: "Множество значений",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Синус и косинус ограничены.",
      example: String.raw`\(|\sin x|\le1\), \(|\cos x|\le1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\sin(x+2\pi)=\sin x,\qquad \cos(x+2\pi)=\cos x`,
      caption: "Периодичность синуса и косинуса",
      variables: String.raw`\(x\in\mathbb{R}\).`,
      conditions: "Основной период 2π.",
      example: String.raw`\(\sin\frac\pi6=\sin\frac{13\pi}{6}\).`,
    },
    { t: "h", text: "График тангенса" },
    {
      t: "formula",
      latex: String.raw`y=\tan x=\frac{\sin x}{\cos x}`,
      caption: "Тангенс",
      variables: String.raw`\(x\ne\frac\pi2+\pi k\).`,
      conditions: String.raw`\(D=\{x:x\ne\frac\pi2+\pi k\}\), \(E=\mathbb{R}\), нечётная, период \(\pi\).`,
      example: String.raw`\(\tan0=0\), \(\tan\frac\pi4=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=\cot x=\frac{\cos x}{\sin x}`,
      caption: "Котангенс",
      variables: String.raw`\(x\ne\pi k\).`,
      conditions: String.raw`\(D=\{x:x\ne\pi k\}\), \(E=\mathbb{R}\), нечётная, период \(\pi\).`,
      example: String.raw`\(\cot\frac\pi4=1\).`,
    },
    {
      t: "formula",
      latex: String.raw`\tan(x+\pi)=\tan x,\qquad \cot(x+\pi)=\cot x`,
      caption: "Периодичность тангенса и котангенса",
      variables: String.raw`\(x\) — допустимые значения.`,
      conditions: "Основной период π.",
      example: String.raw`\(\tan\frac\pi4=\tan\frac{5\pi}{4}\).`,
    },
    {
      t: "formula",
      latex: String.raw`x\ne\frac\pi2+\pi k\quad (k\in\mathbb{Z})`,
      caption: "Точки разрыва тангенса",
      variables: String.raw`\(x\) — аргумент.`,
      conditions: String.raw`\(\cos x=0\); вертикальные асимптоты.`,
      example: String.raw`\(\tan\frac\pi2\) не определён.`,
    },
    { t: "h", text: "Амплитуда и период" },
    {
      t: "definition",
      term: "Амплитуда",
      text: String.raw`Для функции \(y=A\sin(kx+\varphi)\) или \(y=A\cos(kx+\varphi)\) амплитудой называют \(|A|\).`,
    },
    {
      t: "formula",
      latex: String.raw`\operatorname{amp}(A\sin(kx+\varphi))=|A|`,
      caption: "Амплитуда",
      variables: String.raw`\(A\ne0\), \(k\ne0\).`,
      conditions: "Амплитуда — максимальное отклонение от среднего значения.",
      example: String.raw`У \(y=3\sin2x\) амплитуда 3.`,
    },
    {
      t: "formula",
      latex: String.raw`T=\frac{2\pi}{|k|}`,
      caption: "Период",
      variables: String.raw`\(k\ne0\).`,
      conditions: "Для синуса и косинуса с коэффициентом k при аргументе.",
      example: String.raw`У \(y=\sin3x\) период \(\frac{2\pi}{3}\).`,
    },
    {
      t: "formula",
      latex: String.raw`y=A\sin(kx+\varphi)+B`,
      caption: "Общий вид гармонической функции",
      variables: String.raw`\(A\ne0\), \(k\ne0\).`,
      conditions: "Амплитуда |A|, период 2π/|k|, вертикальный сдвиг B.",
      example: String.raw`\(y=2\sin(2x)+1\): амплитуда 2, период π, сдвиг вверх на 1.`,
    },
    {
      t: "theorem",
      title: "Свойства синуса",
      statement: String.raw`Функция \(y=\sin x\) имеет область определения \(\mathbb{R}\), область значений \([-1;1]\), нечётна, периодична с периодом \(2\pi\), нули в точках \(x=\pi k\).`,
      conditions: String.raw`\(k\in\mathbb{Z}\).`,
      proof: [
        { t: "p", text: "На единичной окружности ордината точки меняется от −1 до 1, поэтому множество значений — [−1;1]." },
        { t: "p", text: "При повороте на 2π точка возвращается, значит период 2π; смена знака x меняет знак ординаты — функция нечётная." },
      ],
    },
    {
      t: "theorem",
      title: "Свойства косинуса",
      statement: String.raw`Функция \(y=\cos x\) имеет область определения \(\mathbb{R}\), область значений \([-1;1]\), чётна, периодична с периодом \(2\pi\), нули в точках \(x=\frac\pi2+\pi k\).`,
      conditions: String.raw`\(k\in\mathbb{Z}\).`,
      proof: [
        { t: "p", text: "Абсцисса точки единичной окружности меняется от −1 до 1." },
        { t: "p", text: "cos(−x)=cos x, поэтому функция чётная; период 2π." },
      ],
    },
    {
      t: "theorem",
      title: "Свойства тангенса",
      statement: String.raw`Функция \(y=\tan x\) определена при \(x\ne\frac\pi2+\pi k\), нечётна, периодична с периодом \(\pi\), принимает все действительные значения.`,
      conditions: String.raw`\(k\in\mathbb{Z}\).`,
      proof: [
        { t: "p", text: "tan x = sin x / cos x, поэтому функция не определена при cos x = 0." },
        { t: "p", text: "tan(x+π)=tan x, tan(−x)=−tan x; на каждом промежутке между асимптотами функция принимает все значения." },
      ],
    },
    {
      t: "graph",
      title: String.raw`График \(y=\sin x\)`,
      options: {
        data: [{ fn: "sin(x)" }],
        xDomain: [-6.28, 6.28],
        yDomain: [-1.5, 1.5],
      },
    },
    {
      t: "graph",
      title: String.raw`График \(y=\cos x\)`,
      options: {
        data: [{ fn: "cos(x)" }],
        xDomain: [-6.28, 6.28],
        yDomain: [-1.5, 1.5],
      },
    },
    {
      t: "graph",
      title: String.raw`График \(y=\tan x\)`,
      options: {
        data: [{ fn: "tan(x)" }],
        xDomain: [-6.28, 6.28],
        yDomain: [-5, 5],
      },
    },
    {
      t: "p",
      text: "Тригонометрические функции применяются для описания колебаний, волн, периодических процессов и в геометрии. Амплитуда задаёт размах, период — длину одного цикла, а сдвиг по фазе — смещение графика.",
    },
  ],

  simpler: {
    title: "Объясним проще",
    intro: "Синус и косинус — волны, которые повторяются каждые 2π и колеблются от −1 до 1.",
    blocks: [
      {
        t: "p",
        text: "График sin x проходит через (0;0), поднимается до 1 при x = π/2, опускается до −1 при x = 3π/2 и возвращается к 0 при x = 2π.",
      },
      {
        t: "p",
        text: "График cos x — та же волна, но начинается с 1 при x = 0. Тангенс имеет разрывы там, где cos x = 0.",
      },
    ],
  },

  examples: [
    {
      title: "Базовый пример",
      statement: String.raw`Найдите амплитуду и период функции \(y=3\sin2x\).`,
      steps: [
        {
          text: String.raw`Амплитуда равна \(|3|=3\).`,
          why: "Множитель перед синусом.",
        },
        {
          text: String.raw`Период равен \(\frac{2\pi}{2}=\pi\).`,
          why: "Формула периода.",
        },
      ],
      answer: String.raw`амплитуда 3, период \(\pi\)`,
    },
    {
      title: "Средний пример",
      statement: String.raw`Найдите амплитуду и период функции \(y=2\cos\frac{x}{2}\).`,
      steps: [
        {
          text: String.raw`Амплитуда равна \(|2|=2\).`,
          why: "Множитель перед косинусом.",
        },
        {
          text: String.raw`Период равен \(\frac{2\pi}{1/2}=4\pi\).`,
          why: "Коэффициент при x равен 1/2.",
        },
      ],
      answer: String.raw`амплитуда 2, период \(4\pi\)`,
    },
    {
      title: "Уровень ЕГЭ",
      statement: String.raw`Найдите множество значений функции \(y=2\sin x-1\).`,
      steps: [
        {
          text: String.raw`\(-1\le\sin x\le1\).`,
          why: "Свойство синуса.",
        },
        {
          text: String.raw`Умножаем на 2: \(-2\le2\sin x\le2\).`,
          why: "Умножение на положительное число.",
        },
        {
          text: String.raw`Вычитаем 1: \(-3\le2\sin x-1\le1\).`,
          why: "Сдвиг вниз на 1.",
        },
      ],
      answer: String.raw`\([-3;1]\)`,
    },
  ],

  problems: [
    {
      id: "ftg-1",
      statement: String.raw`Найдите амплитуду функции \(y=4\sin x\).`,
      hints: [
        "Амплитуда — это |A|.",
        String.raw`\(|4|=4\).`,
      ],
      answer: "4",
      check: ["4"],
      solution: [
        { t: "formula", latex: String.raw`|A|=4.` },
      ],
    },
    {
      id: "ftg-2",
      statement: String.raw`Найдите наименьший положительный период функции \(y=\sin3x\).`,
      hints: [
        String.raw`\(T=\frac{2\pi}{|k|}\).`,
        String.raw`\(\frac{2\pi}{3}\).`,
      ],
      answer: String.raw`\(\frac{2\pi}{3}\)`,
      check: ["2pi/3", "2π/3"],
      solution: [
        { t: "formula", latex: String.raw`T=\frac{2\pi}{3}.` },
      ],
    },
    {
      id: "ftg-3",
      statement: String.raw`Найдите наименьший положительный период функции \(y=\cos\frac{x}{2}\).`,
      hints: [
        String.raw`\(T=\frac{2\pi}{|k|}\).`,
        String.raw`\(\frac{2\pi}{1/2}=4\pi\).`,
      ],
      answer: String.raw`\(4\pi\)`,
      check: ["4pi", "4π"],
      solution: [
        { t: "formula", latex: String.raw`T=\frac{2\pi}{1/2}=4\pi.` },
      ],
    },
    {
      id: "ftg-4",
      statement: String.raw`Найдите множество значений функции \(y=3\cos x\).`,
      hints: [
        String.raw`\(-1\le\cos x\le1\).`,
        "Умножьте на 3.",
      ],
      answer: String.raw`\([-3;3]\)`,
      check: ["[-3;3]", "y>=-3 and y<=3"],
      solution: [
        { t: "formula", latex: String.raw`-1\le\cos x\le1\Rightarrow -3\le3\cos x\le3.` },
      ],
    },
    {
      id: "ftg-5",
      statement: String.raw`Найдите множество значений функции \(y=2\sin x+1\).`,
      hints: [
        String.raw`\(-1\le\sin x\le1\).`,
        String.raw`\(-2+1\le y\le2+1\).`,
      ],
      answer: String.raw`\([-1;3]\)`,
      check: ["[-1;3]", "y>=-1 and y<=3"],
      solution: [
        { t: "formula", latex: String.raw`-1\le2\sin x+1\le3.` },
      ],
    },
    {
      id: "ftg-6",
      statement: String.raw`Найдите все нули функции \(y=\sin x\) на отрезке \([0;2\pi]\).`,
      hints: [
        "Синус равен нулю при x = πk.",
        "На отрезке это 0, π, 2π.",
      ],
      answer: String.raw`\(0;\ \pi;\ 2\pi\)`,
      check: ["0, pi, 2pi", "0; π; 2π", "0,π,2π", "0 π 2π"],
      solution: [
        { t: "formula", latex: String.raw`\sin x=0\Rightarrow x=\pi k;\quad x=0,\ \pi,\ 2\pi.` },
      ],
    },
    {
      id: "ftg-7",
      statement: String.raw`Найдите наименьший положительный период функции \(y=\tan3x\).`,
      hints: [
        "Период тангенса равен π.",
        String.raw`\(T=\frac{\pi}{3}\).`,
      ],
      answer: String.raw`\(\frac{\pi}{3}\)`,
      check: ["pi/3", "π/3"],
      solution: [
        { t: "formula", latex: String.raw`T=\frac{\pi}{3}.` },
      ],
    },
    {
      id: "ftg-8",
      statement: String.raw`Найдите множество значений функции \(y=3\sin x-2\).`,
      hints: [
        String.raw`\(-1\le\sin x\le1\).`,
        String.raw`\(-3-2\le y\le3-2\).`,
      ],
      answer: String.raw`\([-5;1]\)`,
      check: ["[-5;1]", "y>=-5 and y<=1"],
      solution: [
        { t: "formula", latex: String.raw`-1\le\sin x\le1\Rightarrow -5\le3\sin x-2\le1.` },
      ],
    },
  ],

  commonMistakes: [
    "Путают амплитуду и коэффициент сдвига: амплитуда — это |A|.",
    String.raw`Неверно считают период sin(kx): забывают модуль k в \(2\pi/|k|\).`,
    String.raw`Считают, что tan x определён при всех x; на самом деле \(x\ne\frac\pi2+\pi k\).`,
    "Путают графики sin x и cos x: они сдвинуты друг относительно друга на π/2.",
    "Не учитывают, что sin x и cos x ограничены отрезком [−1; 1].",
    "Период тангенса берут равным 2π, а он равен π.",
  ],

  cheatSheet: {
    title: "Что запомнить",
    head: ["Функция", "Свойства"],
    rows: [
      ["sin x", String.raw`\(D=\mathbb{R}\), \(E=[-1;1]\), период \(2\pi\), нечётная`],
      ["cos x", String.raw`\(D=\mathbb{R}\), \(E=[-1;1]\), период \(2\pi\), чётная`],
      ["tan x", String.raw`\(D:x\ne\frac\pi2+\pi k\), \(E=\mathbb{R}\), период \(\pi\)`],
      ["cot x", String.raw`\(D:x\ne\pi k\), \(E=\mathbb{R}\), период \(\pi\)`],
      ["Амплитуда", String.raw`\(|A|\) для \(y=A\sin(kx+\varphi)\)`],
      ["Период", String.raw`\(T=\frac{2\pi}{|k|}\) для sin и cos`],
      ["Нули sin x", String.raw`\(x=\pi k\)`],
      ["Нули cos x", String.raw`\(x=\frac\pi2+\pi k\)`],
    ],
  },

  cards: [
    {
      id: "ftg-card-1",
      front: "Чему равен период sin x и cos x?",
      back: "2π.",
    },
    {
      id: "ftg-card-2",
      front: "Какие значения принимает sin x?",
      back: "От −1 до 1.",
    },
    {
      id: "ftg-card-3",
      front: "Чему равен период tan x?",
      back: "π.",
    },
  ],

  related: ["math-trig-basics", "math-func-transforms", "math-eq-trigonometric"],
};
