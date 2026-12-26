/* ============================================================
   Конфигурация приложения: статусы, навигация, настройки.
   ============================================================ */

export const APP_NAME = "ЕГЭ Тренажёр";
export const APP_VERSION = "1.0.0";

/* --- Статусы изучения темы ------------------------------------ */
export const STATUSES = [
  { id: "not-started", label: "не начато" },
  { id: "studying", label: "изучаю" },
  { id: "learned", label: "изучено" },
  { id: "review", label: "повторить" },
];

export const STATUS_LABELS = Object.fromEntries(STATUSES.map((s) => [s.id, s.label]));

/* --- Иконки предметов (имена Lucide) -------------------------- */
export const SUBJECT_ICONS = {
  math: "sigma",
  physics: "atom",
};

/* --- Навигация -------------------------------------------------
   Группы нужны для боковой панели; нижняя навигация на телефоне
   состоит из первых четырёх пунктов плюс кнопка «Ещё».
   --------------------------------------------------------------- */
export const NAV_GROUPS = [
  {
    title: "Учёба",
    items: [
      { id: "home", label: "Главная", icon: "home" },
      { id: "catalog", label: "Каталог", icon: "book-open" },
    ],
  },
  {
    title: "Практика",
    items: [
      { id: "trainer", label: "Тренажёр", icon: "target" },
      { id: "cards", label: "Карточки", icon: "layers" },
      { id: "exam", label: "Экзамен", icon: "timer" },
    ],
  },
  {
    title: "Прогресс",
    items: [
      { id: "stats", label: "Статистика", icon: "chart-column" },
      { id: "search", label: "Поиск", icon: "search" },
    ],
  },
  {
    title: "Справочник",
    items: [
      { id: "formulas", label: "Формулы", icon: "function-square" },
      { id: "theorems", label: "Теоремы и законы", icon: "book-marked" },
      { id: "tables", label: "Таблицы и константы", icon: "table-2" },
      { id: "glossary", label: "Глоссарий", icon: "spell-check" },
    ],
  },
  {
    title: null,
    items: [
      { id: "about", label: "О проекте", icon: "info" },
      { id: "settings", label: "Настройки", icon: "settings" },
    ],
  },
];

export const NAV = NAV_GROUPS.flatMap((group) => group.items);

export const NAV_BOTTOM = [
  { id: "home", label: "Главная", icon: "home" },
  { id: "catalog", label: "Каталог", icon: "book-open" },
  { id: "trainer", label: "Тренажёр", icon: "target" },
  { id: "cards", label: "Карточки", icon: "layers" },
];

export const NAV_MORE = NAV.filter((item) => !NAV_BOTTOM.some((b) => b.id === item.id));

/* --- Размер шрифта --------------------------------------------- */
export const FONT_SIZES = [
  { id: "small", label: "Мелкий" },
  { id: "normal", label: "Обычный" },
  { id: "large", label: "Крупный" },
  { id: "xlarge", label: "Очень крупный" },
];
