/* ============================================================
   Виды (страницы): главная, каталог, тема, тренажёр, карточки,
   экзамен, статистика, поиск, настройки.
   Каждый рендер возвращает заголовок для верхней панели.
   ============================================================ */

import {
  SUBJECTS,
  getSubject,
  getSection,
  getTopic,
  getAllTopics,
} from "../data/registry.js";
import { getCoverageTopic } from "../data/coverage.js";

import {
  loadProgress,
  saveProgress,
  loadSettings,
  getTopicProgress,
  subjectStats,
  getContinueTarget,
  getTopicOfTheDay,
  setTopicStatus,
  recordAttempt,
  recordExamResult,
  exportProgress,
  importProgress,
  localDateString,
} from "./state.js";

import {
  STATUSES,
  FONT_SIZES,
  APP_NAME,
  APP_VERSION,
  SUBJECT_ICONS,
} from "./config.js";

import {
  el,
  icon,
  breadcrumbs,
  pageHead,
  progressBar,
  progressRing,
  statusBadge,
  emptyState,
  toast,
  confetti,
} from "./ui.js";

import { getCurrentTheme, toggleTheme, setFontSize } from "./theme.js";

import { getTopicContent } from "../data/content/index.js";
import {
  renderBlocks,
  renderProblemCard,
  renderSimpler,
  renderExampleCard,
  renderMistakes,
  renderCheatSheet,
} from "./content.js";
import { typesetMath } from "./math.js";
import { mountPlots } from "./plot.js";
import {
  getProblemPool,
  topicsWithProblems,
  pickProblem,
  checkAnswer,
  plainText,
} from "./trainer.js";
import { getDueCards, getCardStats, reviewCard } from "./cards.js";
import {
  overallStats,
  getStreakInfo,
  weakTopics,
  sectionAccuracy,
  activityLastDays,
} from "./stats.js";
import { buildSearchIndex, search } from "./search.js";
import { projectStats } from "./reference.js";

/* --- Глобальное состояние видов --------------------------------- */

let examTimerId = null;
let tocObserver = null;

function clearExamTimer() {
  if (examTimerId !== null) {
    clearInterval(examTimerId);
    examTimerId = null;
  }
}

export function resetTopicObservers() {
  if (tocObserver) {
    tocObserver.disconnect();
    tocObserver = null;
  }
}

/* --- Общие хелперы ---------------------------------------------- */

function viewRoot() {
  const view = document.getElementById("view");
  view.replaceChildren();
  return view;
}

function setSubjectAccent(view, subject) {
  view.classList.remove("accent-math", "accent-physics");
  if (subject && subject.accent) view.classList.add(subject.accent);
}

function actionBtn(iconName, label, extraClass = "btn-ghost") {
  const btn = el("button", { class: `btn ${extraClass} btn-sm` });
  const set = (nextIcon, nextLabel) => {
    btn.replaceChildren(icon(nextIcon, 16), el("span", { text: nextLabel }));
  };
  set(iconName, label);
  btn.setLabel = set;
  return btn;
}

function contentTopics() {
  return getAllTopics().filter(({ topic }) => Boolean(getTopicContent(topic.id)));
}

function recentActivity(progress, limit = 5) {
  const rows = [];
  for (const [topicId, p] of Object.entries(progress.topics || {})) {
    if (!p || !p.lastStudied) continue;
    const meta = getTopic(topicId);
    if (!meta) continue;
    rows.push({ ...meta, progress: p, at: p.lastStudied });
  }
  rows.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  return rows.slice(0, limit);
}

function statTile(value, label, iconName) {
  return el(
    "div",
    { class: "stat-tile" },
    iconName ? el("span", { class: "stat-icon" }, icon(iconName, 18)) : null,
    el("div", { class: "stat-value", text: value }),
    el("div", { class: "stat-label", text: label })
  );
}

function renderActivityGraph(progress, days = 30) {
  const data = activityLastDays(progress, days);
  const max = Math.max(1, ...data.map((d) => d.count));
  const wrap = el("div", {
    class: "activity-graph",
    role: "img",
    "aria-label": `График активности за ${days} дней`,
  });
  for (const d of data) {
    const pct = Math.round((d.count / max) * 100);
    wrap.append(
      el("div", {
        class: `activity-bar ${d.count ? "active" : ""}`,
        title: `${d.date}: ${d.count}`,
        style: `height: ${d.count ? Math.max(6, pct) : 3}%;`,
      })
    );
  }
  return wrap;
}

/* --- Выбор тем (тренажёр и экзамен) ----------------------------- */

function buildTopicPicker(topics, selected) {
  const picker = el("div", { class: "card card-pad topic-picker" });
  const countEl = el("span", { class: "picker-count" });
  const allBtn = el("button", { class: "btn btn-ghost btn-sm", text: "Все" });
  const resetBtn = el("button", { class: "btn btn-ghost btn-sm", text: "Сбросить" });
  const chips = el("div", { class: "picker-chips" });
  const details = el("details", { class: "picker-details" });
  const chipMap = new Map();

  const update = () => {
    countEl.textContent = `выбрано ${selected.size} из ${topics.length}`;
  };
  const setChip = (id, on) => {
    const chip = chipMap.get(id);
    if (chip) chip.classList.toggle("on", on);
  };

  for (const topic of topics) {
    const label = topic.count ? `${topic.name} (${topic.count})` : topic.name;
    const chip = el("button", {
      class: `chip chip-toggle${selected.has(topic.id) ? " on" : ""}`,
      text: label,
    });
    chip.addEventListener("click", () => {
      if (selected.has(topic.id)) {
        selected.delete(topic.id);
        setChip(topic.id, false);
      } else {
        selected.add(topic.id);
        setChip(topic.id, true);
      }
      update();
    });
    chipMap.set(topic.id, chip);
    chips.append(chip);
  }

  allBtn.addEventListener("click", () => {
    for (const topic of topics) {
      selected.add(topic.id);
      setChip(topic.id, true);
    }
    update();
  });
  resetBtn.addEventListener("click", () => {
    selected.clear();
    for (const topic of topics) setChip(topic.id, false);
    update();
  });

  details.append(
    el(
      "summary",
      { class: "picker-summary" },
      icon("layers", 18),
      el("span", { text: "Темы" }),
      countEl
    ),
    chips
  );

  picker.append(el("div", { class: "picker-actions" }, allBtn, resetBtn), details);
  update();
  return picker;
}

/* --- Главная ----------------------------------------------------- */

export function renderHome() {
  const view = viewRoot();
  const progress = loadProgress();
  const allTopics = contentTopics();
  const stats = projectStats();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Доброе утро" : hour < 18 ? "Добрый день" : "Добрый вечер";

  const hero = el(
    "section",
    { class: "hero" },
    el(
      "div",
      { class: "hero-copy" },
      el(
        "div",
        { class: "hero-eyebrow" },
        icon("graduation-cap", 16),
        el("span", { text: "ЕГЭ · профильная математика и физика" })
      ),
      el("h1", { class: "hero-title", text: `${greeting}. Готовимся спокойно.` }),
      el("p", {
        class: "hero-text",
        text: "Теория, формулы, задачи и повторение — в одном месте. Всё работает без интернета.",
      }),
      el(
        "div",
        { class: "hero-actions" },
        el(
          "a",
          { class: "btn btn-primary", href: "#/catalog" },
          icon("book-open", 18),
          el("span", { text: "Открыть каталог" })
        ),
        el(
          "a",
          { class: "btn btn-ghost", href: "#/trainer" },
          icon("target", 18),
          el("span", { text: "Решать задачи" })
        )
      )
    ),
    el(
      "div",
      { class: "hero-art", "aria-hidden": "true" },
      el("div", { class: "hero-orb hero-orb-math" }, icon("sigma", 36)),
      el("div", { class: "hero-orb hero-orb-physics" }, icon("atom", 36)),
      el(
        "div",
        { class: "hero-chip hero-chip-1" },
        icon("function-square", 14),
        el("span", { text: "формулы" })
      ),
      el("div", { class: "hero-chip hero-chip-2" }, icon("list-checks", 14), el("span", { text: "задачи" })),
      el("div", { class: "hero-chip hero-chip-3" }, icon("layers", 14), el("span", { text: "карточки" }))
    )
  );
  view.append(hero);

  if (allTopics.length) {
    const continueId = getContinueTarget(progress, allTopics);
    const continueTarget = allTopics.find((t) => t.topic.id === continueId) || allTopics[0];
    const { subject, section, topic } = continueTarget;
    const tp = getTopicProgress(progress, topic.id);

    view.append(
      el(
        "a",
        { class: `continue-card ${subject.accent}`, href: `#/topic/${topic.id}` },
        el(
          "div",
          { class: "continue-top" },
          el(
            "span",
            { class: "continue-eyebrow" },
            icon("play", 14),
            el("span", { text: "Продолжить с места остановки" })
          ),
          el("span", { class: "continue-arrow" }, icon("arrow-right", 20))
        ),
        el("div", { class: "continue-title", text: topic.name }),
        el("div", { class: "continue-meta", text: `${subject.name} · ${section.name}` }),
        el(
          "div",
          { class: "continue-foot" },
          statusBadge(tp.status),
          el("span", { class: "continue-hint", text: "открыть тему" })
        )
      )
    );
  }

  const grid = el("div", { class: "home-grid" });

  const subjectsPanel = el("section", { class: "card card-pad subjects-panel" });
  subjectsPanel.append(
    el(
      "div",
      { class: "section-head" },
      el("h2", { class: "section-head-title", text: "Предметы" }),
      el("a", { class: "section-head-link", href: "#/catalog", text: "Каталог" })
    )
  );
  for (const subject of SUBJECTS) {
    const st = subjectStats(progress, subject);
    subjectsPanel.append(
      el(
        "a",
        { class: `subject-row ${subject.accent}`, href: `#/catalog/${subject.id}` },
        progressRing(st.ratio, { size: 62, stroke: 6, label: `${Math.round(st.ratio * 100)}%` }),
        el(
          "span",
          { class: "subject-row-text" },
          el(
            "span",
            { class: "subject-row-name" },
            icon(SUBJECT_ICONS[subject.id], 18),
            el("span", { text: subject.name })
          ),
          el("span", { class: "subject-row-meta", text: `${st.learned} из ${st.total} тем изучено` })
        ),
        icon("chevron-right", 18)
      )
    );
  }
  grid.append(subjectsPanel);

  if (allTopics.length) {
    const dayId = getTopicOfTheDay(progress, allTopics);
    const day = allTopics.find((t) => t.topic.id === dayId) || allTopics[0];
    grid.append(
      el(
        "a",
        { class: `card card-pad day-card ${day.subject.accent}`, href: `#/topic/${day.topic.id}` },
        el("div", { class: "day-eyebrow" }, icon("calendar-days", 16), el("span", { text: "Тема дня" })),
        el("div", { class: "day-title", text: day.topic.name }),
        el("div", { class: "day-meta", text: `${day.subject.name} · ${day.section.name}` }),
        el("div", { class: "day-foot" }, el("span", { text: "Открыть тему" }), icon("arrow-right", 16))
      )
    );
  }
  view.append(grid);

  const counterGrid = el("div", { class: "counter-grid" });
  for (const [ic, value, label] of [
    ["book-marked", stats.topics, "тем в карте"],
    ["function-square", stats.formulas, "формул"],
    ["list-checks", stats.problems, "задач"],
    ["layers", stats.cards, "карточек"],
  ]) {
    counterGrid.append(
      el(
        "div",
        { class: "counter card" },
        el("span", { class: "counter-icon" }, icon(ic, 20)),
        el("span", { class: "counter-value", text: String(value) }),
        el("span", { class: "counter-label", text: label })
      )
    );
  }
  view.append(counterGrid);

  /* Последняя активность */
  const activityRows = recentActivity(progress, 5);
  const lastSection = el("section", { class: "home-section" });
  lastSection.append(
    el(
      "div",
      { class: "section-head" },
      el("h2", { class: "section-head-title", text: "Последняя активность" }),
      el("a", { class: "section-head-link", href: "#/stats", text: "Вся статистика" })
    )
  );

  const activityGrid = el("div", { class: "home-activity-grid" });
  activityGrid.append(
    el(
      "div",
      { class: "card card-pad" },
      el("div", { class: "mini-chart-title", text: "Активность за 14 дней" }),
      renderActivityGraph(progress, 14)
    )
  );

  const recentCard = el("div", { class: "card card-pad" });
  recentCard.append(el("div", { class: "mini-chart-title", text: "Последние темы" }));
  if (activityRows.length) {
    const list = el("div", { class: "recent-list" });
    for (const row of activityRows) {
      list.append(
        el(
          "a",
          { class: "recent-item", href: `#/topic/${row.topic.id}` },
          el(
            "span",
            { class: "recent-main" },
            el("span", { class: "recent-title", text: row.topic.name }),
            el("span", { class: "recent-meta", text: `${row.subject.name} · ${row.section.name}` })
          ),
          statusBadge(row.progress.status)
        )
      );
    }
    recentCard.append(list);
  } else {
    recentCard.append(
      el(
        "div",
        { class: "recent-empty" },
        icon("sparkles", 22),
        el("p", { class: "muted", text: "Пока нет открытых тем. Начните с темы дня — она уже подобрана." })
      )
    );
  }
  activityGrid.append(recentCard);
  lastSection.append(activityGrid);
  view.append(lastSection);

  /* Быстрые ссылки на справочник */
  view.append(
    el(
      "div",
      { class: "section-head" },
      el("h2", { class: "section-head-title", text: "Справочник" }),
      el("a", { class: "section-head-link", href: "#/formulas", text: "Все формулы" })
    )
  );
  const quick = el("div", { class: "quick-links" });
  for (const [ic, title, text, href] of [
    ["function-square", "Формулы", "Все формулы по темам", "#/formulas"],
    ["book-marked", "Теоремы и законы", "Формулировки и условия", "#/theorems"],
    ["table-2", "Таблицы и константы", "Справочные значения", "#/tables"],
    ["spell-check", "Глоссарий", "Термины и определения", "#/glossary"],
  ]) {
    quick.append(
      el(
        "a",
        { class: "quick-link card card-link", href },
        el("span", { class: "quick-link-icon" }, icon(ic, 20)),
        el(
          "span",
          { class: "quick-link-text" },
          el("span", { class: "quick-link-title", text: title }),
          el("span", { class: "quick-link-sub", text })
        ),
        icon("chevron-right", 16)
      )
    );
  }
  view.append(quick);

  return "Главная";
}

/* --- Каталог ------------------------------------------------------ */

export function renderCatalog(params) {
  const progress = loadProgress();
  const view = viewRoot();

  /* Уровень 1: предметы */
  if (!params.subjectId) {
    view.append(pageHead("Каталог", "Выберите предмет, затем раздел и тему.", "book-open"));
    const grid = el("div", { class: "catalog-subjects" });
    for (const subject of SUBJECTS) {
      const st = subjectStats(progress, subject);
      grid.append(
        el(
          "a",
          { class: `card card-pad catalog-subject ${subject.accent}`, href: `#/catalog/${subject.id}` },
          el(
            "div",
            { class: "catalog-subject-head" },
            el("span", { class: "subject-icon" }, icon(SUBJECT_ICONS[subject.id], 26)),
            el(
              "div",
              { class: "catalog-subject-name" },
              el("h2", { text: subject.name }),
              el("div", { class: "subject-tagline", text: subject.tagline })
            )
          ),
          el(
            "div",
            { class: "catalog-subject-bottom" },
            progressRing(st.ratio, { size: 76, stroke: 7, label: `${Math.round(st.ratio * 100)}%` }),
            el(
              "div",
              { class: "catalog-subject-stats" },
              el("div", { class: "catalog-stats-line", text: `${st.learned} из ${st.total} тем изучено` }),
              el("div", { class: "catalog-stats-line muted", text: `${subject.sections.length} разделов` }),
              progressBar(st.ratio)
            )
          )
        )
      );
    }
    view.append(grid);
    return "Каталог";
  }

  const subject = getSubject(params.subjectId);
  if (!subject) {
    view.append(
      emptyState(
        "folder-open",
        "Предмет не найден",
        "Возможно, ссылка устарела.",
        el("a", { class: "btn btn-primary", href: "#/catalog" }, icon("book-open", 18), el("span", { text: "В каталог" }))
      )
    );
    return "Каталог";
  }

  setSubjectAccent(view, subject);

  /* Уровень 2: разделы предмета */
  if (!params.sectionId) {
    view.append(
      breadcrumbs([
        { label: "Каталог", href: "#/catalog" },
        { label: subject.name },
      ])
    );
    view.append(pageHead(subject.name, subject.tagline, SUBJECT_ICONS[subject.id]));
    const list = el("div", { class: "catalog-sections" });
    for (const section of subject.sections) {
      const total = section.topics.length;
      const learned = section.topics.filter(
        (t) => getTopicProgress(progress, t.id).status === "learned"
      ).length;
      list.append(
        el(
          "a",
          { class: `card card-pad section-card ${subject.accent}`, href: `#/catalog/${subject.id}/${section.id}` },
          el(
            "div",
            { class: "section-card-top" },
            el("h3", { class: "section-card-name", text: section.name }),
            el("span", { class: "section-card-count", text: `${total} тем` })
          ),
          el(
            "div",
            { class: "section-card-bottom" },
            progressBar(total ? learned / total : 0),
            el("span", { class: "section-card-progress", text: `${learned} из ${total} изучено` })
          )
        )
      );
    }
    view.append(list);
    return subject.name;
  }

  /* Уровень 3: темы раздела */
  const found = getSection(params.sectionId);
  if (!found || found.subject.id !== subject.id) {
    view.append(
      emptyState(
        "folder-open",
        "Раздел не найден",
        "Возможно, ссылка устарела.",
        el("a", { class: "btn btn-primary", href: `#/catalog/${subject.id}` }, icon("arrow-left", 18), el("span", { text: "К разделам" }))
      )
    );
    return subject.name;
  }
  const { section } = found;
  view.append(
    breadcrumbs([
      { label: "Каталог", href: "#/catalog" },
      { label: subject.name, href: `#/catalog/${subject.id}` },
      { label: section.name },
    ])
  );
  view.append(pageHead(section.name, `${subject.name} · ${section.topics.length} тем`, SUBJECT_ICONS[subject.id]));

  const list = el("div", { class: "list-stack" });
  for (const topic of section.topics) {
    const status = getTopicProgress(progress, topic.id).status;
    const ready = Boolean(getTopicContent(topic.id));
    list.append(
      el(
        "a",
        { class: `list-item ${subject.accent}`, href: `#/topic/${topic.id}` },
        el(
          "span",
          { class: "list-main" },
          el("div", { class: "list-title", text: topic.name }),
          ready ? null : el("div", { class: "list-sub", text: "материал готовится" })
        ),
        statusBadge(status),
        icon("chevron-right", 18)
      )
    );
  }
  view.append(list);
  return section.name;
}

/* --- Страница темы ------------------------------------------------ */

export function renderTopic(params) {
  resetTopicObservers();
  const progress = loadProgress();
  const view = viewRoot();
  const found = getTopic(params.topicId);

  if (!found) {
    view.append(
      emptyState(
        "file-question",
        "Тема не найдена",
        "Возможно, ссылка устарела.",
        el(
          "a",
          { class: "btn btn-primary", href: "#/catalog" },
          icon("book-open", 18),
          el("span", { text: "Открыть каталог" })
        )
      )
    );
    return "Тема";
  }

  const { subject, section, topic } = found;
  setSubjectAccent(view, subject);
  if (progress.lastTopic !== topic.id) {
    progress.lastTopic = topic.id;
    saveProgress(progress);
  }

  view.append(
    breadcrumbs([
      { label: "Каталог", href: "#/catalog" },
      { label: subject.name, href: `#/catalog/${subject.id}` },
      { label: section.name, href: `#/catalog/${subject.id}/${section.id}` },
      { label: topic.name },
    ])
  );

  /* Шапка темы */
  const header = el("header", { class: `topic-hero card ${subject.accent}` });
  header.append(
    el(
      "div",
      { class: "topic-hero-top" },
      el(
        "span",
        { class: "subject-chip" },
        icon(SUBJECT_ICONS[subject.id], 16),
        el("span", { text: subject.name })
      ),
      el("span", { class: "topic-section-name", text: section.name })
    )
  );
  header.append(el("h1", { class: "page-title topic-title", text: topic.name }));
  header.append(el("p", { class: "page-sub", text: `${subject.name} · ${section.name}` }));

  const statusRow = el("div", { class: "topic-status-row" });
  statusRow.append(el("span", { class: "topic-status-label", text: "Статус темы" }));
  const segmented = el("div", { class: "segmented accent" });
  const statusButtons = [];
  let currentStatus = getTopicProgress(progress, topic.id).status;
  for (const s of STATUSES) {
    const btn = el("button", { class: s.id === currentStatus ? "active" : "", text: s.label });
    btn.dataset.status = s.id;
    btn.addEventListener("click", () => {
      if (currentStatus === s.id) return;
      const p = loadProgress();
      setTopicStatus(p, topic.id, s.id);
      saveProgress(p);
      currentStatus = s.id;
      for (const b of statusButtons) b.classList.toggle("active", b.dataset.status === s.id);
      toast(`Статус: ${s.label}`, s.id === "learned" ? "success" : "info");
      if (s.id === "learned") confetti();
    });
    statusButtons.push(btn);
    segmented.append(btn);
  }
  statusRow.append(segmented);
  header.append(statusRow);
  view.append(header);

  const content = getTopicContent(topic.id);

  /* Материал ещё готовится — показываем план из карты покрытия */
  if (!content) {
    const coverage = getCoverageTopic(topic.id);
    const placeholder = el("div", { class: "topic-placeholder card card-pad" });
    placeholder.append(
      el("div", { class: "placeholder-icon" }, icon("notebook-pen", 30)),
      el("h2", { text: "Материал готовится" }),
      el("p", {
        class: "muted",
        text: "Эта тема уже включена в карту покрытия. Скоро здесь появится теория, формулы, примеры и задачи.",
      })
    );
    if (coverage && coverage.topic.elements && coverage.topic.elements.length) {
      placeholder.append(el("div", { class: "placeholder-plan-title", text: "Что будет в теме" }));
      placeholder.append(
        el(
          "ul",
          { class: "placeholder-list" },
          coverage.topic.elements.map((item) => el("li", { text: item }))
        )
      );
    }
    placeholder.append(
      el(
        "div",
        { class: "placeholder-actions" },
        el(
          "a",
          { class: "btn btn-primary", href: `#/catalog/${subject.id}/${section.id}` },
          icon("arrow-left", 16),
          el("span", { text: "К разделу" })
        ),
        el(
          "a",
          { class: "btn btn-ghost", href: "#/catalog" },
          icon("book-open", 16),
          el("span", { text: "В каталог" })
        )
      )
    );
    view.append(placeholder);
    return topic.name;
  }

  /* --- Основной контент --- */
  const main = el("div", { class: "topic-main" });
  const toc = [];

  function sectionBlock(id, iconName, title, count) {
    const sec = el("section", { class: "topic-section", id });
    const head = el(
      "div",
      { class: "topic-section-head" },
      el("span", { class: "topic-section-icon" }, icon(iconName, 18)),
      el("h2", { class: "topic-section-title", text: title })
    );
    if (count !== undefined && count !== null) {
      head.append(el("span", { class: "topic-section-count", text: String(count) }));
    }
    sec.append(head);
    return sec;
  }

  /* Теория */
  if (Array.isArray(content.theory) && content.theory.length) {
    const theorySec = sectionBlock("theory", "book-open", "Теория");
    const theoryBody = el("div", { class: "theory-section" });
    renderBlocks(theoryBody, content.theory);
    theorySec.append(theoryBody);
    main.append(theorySec);
    toc.push({ id: "theory", label: "Теория", level: 1 });

    const headings = [...theoryBody.querySelectorAll("h3.theory-h")];
    headings.forEach((heading, i) => {
      const id = `topic-heading-${i}`;
      heading.id = id;
      toc.push({
        id,
        label: plainText(heading.textContent || `Раздел ${i + 1}`),
        level: 2,
      });
    });
  }

  /* «Объясни проще» */
  if (content.simpler) {
    const simplerWrap = el("div", { class: "simpler-card card" });
    const body = renderSimpler(content.simpler);
    body.hidden = true;
    const btn = el(
      "button",
      { class: "simpler-toggle", "aria-expanded": "false" },
      icon("sparkles", 18),
      el("span", { class: "simpler-toggle-label", text: "Объясни проще" }),
      icon("chevron-right", 18)
    );
    btn.addEventListener("click", () => {
      const open = body.hidden;
      body.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("is-open", open);
      if (open) typesetMath(body);
    });
    simplerWrap.append(btn, body);
    main.append(simplerWrap);
  }

  /* Разобранные примеры */
  if (Array.isArray(content.examples) && content.examples.length) {
    const exSec = sectionBlock("examples", "notebook-pen", "Разобранные примеры", content.examples.length);
    content.examples.forEach((example, i) => exSec.append(renderExampleCard(example, i)));
    main.append(exSec);
    toc.push({ id: "examples", label: "Примеры", level: 1 });
  }

  /* Задачи */
  if (Array.isArray(content.problems) && content.problems.length) {
    const pSec = sectionBlock("problems", "list-checks", "Задачи", content.problems.length);
    content.problems.forEach((problem, i) => pSec.append(renderProblemCard(problem, i)));
    main.append(pSec);
    toc.push({ id: "problems", label: "Задачи", level: 1 });
  }

  /* Типичные ошибки */
  if (Array.isArray(content.commonMistakes) && content.commonMistakes.length) {
    const mSec = sectionBlock("mistakes", "triangle-alert", "Типичные ошибки");
    mSec.append(renderMistakes(content.commonMistakes));
    main.append(mSec);
    toc.push({ id: "mistakes", label: "Типичные ошибки", level: 1 });
  }

  /* Шпаргалка */
  if (content.cheatSheet) {
    const cSec = sectionBlock("cheatsheet", "clipboard-list", "Что запомнить");
    cSec.append(renderCheatSheet(content.cheatSheet));
    main.append(cSec);
    toc.push({ id: "cheatsheet", label: "Что запомнить", level: 1 });
  }

  /* Связанные темы */
  if (Array.isArray(content.related) && content.related.length) {
    const relatedSec = sectionBlock("related", "network", "Связанные темы");
    const chips = el("div", { class: "related-list" });
    for (const id of content.related) {
      const rel = getTopic(id);
      if (!rel) continue;
      chips.append(
        el(
          "a",
          { class: `chip ${rel.subject.accent}`, href: `#/topic/${id}` },
          el("span", { text: rel.topic.name })
        )
      );
    }
    relatedSec.append(chips);
    main.append(relatedSec);
    toc.push({ id: "related", label: "Связанные темы", level: 1 });
  }

  const setActiveToc = (targetId) => {
    view.querySelectorAll(".toc-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === targetId);
    });
  };

  function makeTocList() {
    const list = el("nav", { class: "toc-list", "aria-label": "Содержание темы" });
    for (const entry of toc) {
      const btn = el("button", { class: `toc-link level-${entry.level}`, type: "button", text: entry.label });
      btn.dataset.target = entry.id;
      btn.addEventListener("click", () => {
        const target = document.getElementById(entry.id);
        if (!target) return;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveToc(entry.id);
      });
      list.append(btn);
    }
    return list;
  }

  if (toc.length) {
    const mobileToc = el("details", { class: "toc-mobile card" });
    mobileToc.append(
      el(
        "summary",
        { class: "toc-mobile-summary" },
        icon("list-tree", 18),
        el("span", { text: "Содержание" })
      )
    );
    mobileToc.append(makeTocList());
    main.prepend(mobileToc);

    const desktopToc = el(
      "aside",
      { class: "toc-desktop", "aria-label": "Содержание темы" },
      el(
        "div",
        { class: "toc-title" },
        icon("list-tree", 16),
        el("span", { text: "Содержание" })
      ),
      makeTocList()
    );

    view.append(el("div", { class: "topic-layout" }, main, desktopToc));
  } else {
    view.append(main);
  }

  typesetMath(main);
  mountPlots(main);

  /* Scroll-spy для оглавления */
  if (toc.length && typeof IntersectionObserver !== "undefined") {
    tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveToc(visible[0].target.id);
      },
      { rootMargin: "-16% 0px -72% 0px", threshold: 0 }
    );
    for (const entry of toc) {
      const target = document.getElementById(entry.id);
      if (target) tocObserver.observe(target);
    }
    setActiveToc(toc[0].id);
  }

  return topic.name;
}

/* --- Тренажёр ------------------------------------------------------ */

export function renderTrainer() {
  const view = viewRoot();
  const pool = getProblemPool();
  const topics = topicsWithProblems();

  view.append(
    pageHead(
      "Тренажёр",
      "Случайные задачи по выбранным темам. Введите ответ, проверьте себя и отметьте результат.",
      "target"
    )
  );

  if (!pool.length) {
    view.append(emptyState("target", "Задач пока нет", "Задачи появятся по мере наполнения тем."));
    return "Тренажёр";
  }

  const selected = new Set(topics.map((t) => t.id));
  view.append(buildTopicPicker(topics, selected));

  const taskBox = el("div", { class: "trainer-task" });
  view.append(taskBox);

  const newBtn = el(
    "button",
    { class: "btn btn-primary btn-block trainer-new" },
    icon("refresh-cw", 18),
    el("span", { text: "Новая задача" })
  );
  view.append(newBtn);

  let current = null;
  let hintIndex = 0;

  function renderTask() {
    current = selected.size ? pickProblem(pool, [...selected]) : null;
    hintIndex = 0;
    taskBox.replaceChildren();

    if (!current) {
      taskBox.append(
        emptyState("layers", "Нет задач по выбранным темам", "Выберите хотя бы одну тему в списке выше.")
      );
      return;
    }

    const card = el("div", { class: "card card-pad trainer-card" });
    card.append(
      el("div", { class: "problem-head" }, el("span", { class: "problem-num", text: current.topicName })),
      el("div", { class: "problem-statement", text: current.statement })
    );

    if (current.check && current.check.length) {
      const input = el("input", {
        class: "answer-input",
        type: "text",
        placeholder: "Ваш ответ",
        autocomplete: "off",
      });
      const checkBtn = el(
        "button",
        { class: "btn btn-primary btn-sm" },
        icon("check", 16),
        el("span", { text: "Проверить" })
      );
      const resultBox = el("div", { class: "check-result" });

      const doCheck = () => {
        const value = input.value.trim();
        if (!value) {
          resultBox.className = "check-result neutral";
          resultBox.textContent = "Введите ответ.";
          return;
        }
        const res = checkAnswer(current, value);
        card.classList.remove("answer-correct", "answer-wrong");
        if (res.correct) {
          resultBox.className = "check-result correct";
          resultBox.replaceChildren(icon("circle-check", 16), el("span", { text: "Верно!" }));
          card.classList.add("answer-correct");
        } else {
          resultBox.className = "check-result wrong";
          resultBox.textContent = `Неверно. Правильный ответ: ${plainText(current.answer)}`;
          card.classList.add("answer-wrong");
        }
      };
      checkBtn.addEventListener("click", doCheck);
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") doCheck();
      });
      card.append(el("div", { class: "answer-row" }, input, checkBtn), resultBox);
    }

    const actions = el("div", { class: "problem-actions" });
    const hintBox = el("div", { class: "hint-box" });

    const hints = current.hints || [];
    if (hints.length) {
      const hintBtn = actionBtn("lightbulb", "Подсказка", "btn-ghost");
      hintBtn.addEventListener("click", () => {
        if (hintIndex < hints.length) {
          const item = el(
            "div",
            { class: "hint-item" },
            el("span", { class: "hint-num", text: `Подсказка ${hintIndex + 1}. ` }),
            el("span", { text: hints[hintIndex] })
          );
          hintBox.append(item);
          typesetMath(item);
          hintIndex += 1;
        }
        if (hintIndex >= hints.length) {
          hintBtn.setLabel("check", "Больше подсказок нет");
          hintBtn.disabled = true;
        }
      });
      actions.append(hintBtn);
    }

    const solBtn = actionBtn("eye", "Показать решение", "btn-soft");
    const solBox = el("div", { class: "solution-box" });
    if (current.answer) {
      solBox.append(
        el(
          "div",
          { class: "answer-box" },
          el("span", { class: "answer-label", text: "Ответ: " }),
          el("span", { text: current.answer })
        )
      );
    }
    renderBlocks(solBox, current.solution);
    let solVisible = false;
    solBtn.addEventListener("click", () => {
      solVisible = !solVisible;
      solBox.classList.toggle("is-open", solVisible);
      solBtn.setLabel(solVisible ? "eye-off" : "eye", solVisible ? "Скрыть решение" : "Показать решение");
      if (solVisible) typesetMath(solBox);
    });
    actions.append(solBtn);

    const markNote = el("div", { class: "muted mark-note" });
    const markRow = el("div", { class: "problem-actions self-assess" });
    for (const outcome of [
      { key: "self", label: "Решил сам", cls: "btn-soft", ic: "check" },
      { key: "hint", label: "С подсказкой", cls: "btn-ghost", ic: "lightbulb" },
      { key: "failed", label: "Не смог", cls: "btn-ghost", ic: "x" },
    ]) {
      const btn = actionBtn(outcome.ic, outcome.label, outcome.cls);
      btn.addEventListener("click", () => {
        const p = loadProgress();
        recordAttempt(p, current.topicId, outcome.key);
        saveProgress(p);
        markNote.textContent = "Результат сохранён. Нажмите «Новая задача».";
        toast("Результат сохранён", "success");
      });
      markRow.append(btn);
    }

    card.append(actions, hintBox, solBox);
    card.append(el("div", { class: "section-label", text: "Как решили?" }), markRow, markNote);
    taskBox.append(card);
    typesetMath(taskBox);
  }

  newBtn.addEventListener("click", renderTask);
  renderTask();

  return "Тренажёр";
}

/* --- Карточки (Лейтнер) -------------------------------------------- */

export function renderCards() {
  const view = viewRoot();
  const progress = loadProgress();
  const stats = getCardStats(progress);
  const due = getDueCards(progress);

  view.append(
    pageHead("Карточки", "Система Лейтнера: повторение через 1, 3, 7, 14 и 30 дней.", "layers")
  );

  const ratio = stats.total ? stats.seen / stats.total : 0;
  const summary = el("div", { class: "card card-pad cards-summary" });
  summary.append(
    el(
      "div",
      { class: "cards-summary-text" },
      el("div", { class: "cards-summary-label", text: "К повторению сегодня" }),
      el("div", { class: "cards-summary-value", text: String(due.length) }),
      el("div", {
        class: "cards-summary-sub",
        text: `Изучено ${stats.seen} из ${stats.total} карточек`,
      })
    ),
    progressRing(ratio, { size: 78, stroke: 7, label: `${Math.round(ratio * 100)}%` })
  );
  view.append(summary);

  if (!stats.total) {
    view.append(emptyState("layers", "Карточек пока нет", "Карточки появятся по мере наполнения тем."));
    return "Карточки";
  }

  if (!due.length) {
    view.append(
      emptyState("party-popper", "Очередь пуста", "Все карточки повторены. Загляните завтра!")
    );
    return "Карточки";
  }

  const queue = [...due];
  let index = 0;
  const counter = el("div", { class: "cards-counter" });
  const cardBox = el("div", {});
  view.append(counter, cardBox);

  function renderCard() {
    if (index >= queue.length) {
      cardBox.replaceChildren(
        el(
          "div",
          { class: "card card-pad cards-done" },
          el("div", { class: "cards-done-icon" }, icon("party-popper", 34)),
          el("h3", { text: "Повторение завершено" }),
          el("p", { class: "muted", text: "Все карточки из очереди просмотрены." })
        )
      );
      counter.textContent = "";
      confetti();
      return;
    }

    const card = queue[index];
    counter.textContent = `Карточка ${index + 1} из ${queue.length}`;

    const cardEl = el(
      "div",
      { class: "card card-pad flashcard" },
      el("div", { class: "flashcard-topic", text: card.topicName }),
      el("div", { class: "flashcard-front", text: card.front })
    );
    cardBox.replaceChildren(cardEl);

    const showBtn = actionBtn("eye", "Показать ответ", "btn-primary");
    const backEl = el("div", { class: "flashcard-back", text: card.back });
    backEl.hidden = true;
    const actions = el("div", { class: "problem-actions" });
    const knowBtn = actionBtn("check", "Знаю", "btn-primary");
    const dontBtn = actionBtn("x", "Не знаю", "btn-ghost");
    actions.append(knowBtn, dontBtn);
    actions.hidden = true;

    showBtn.addEventListener("click", () => {
      backEl.hidden = false;
      actions.hidden = false;
      showBtn.hidden = true;
      typesetMath(backEl);
    });

    const advance = (known) => {
      const p = loadProgress();
      reviewCard(p, card.id, known);
      saveProgress(p);
      index += 1;
      renderCard();
    };
    knowBtn.addEventListener("click", () => advance(true));
    dontBtn.addEventListener("click", () => advance(false));

    cardEl.append(showBtn, backEl, actions);
    typesetMath(cardEl);
  }

  renderCard();
  return "Карточки";
}

/* --- Настройки ----------------------------------------------------- */

export function renderSettings() {
  const view = viewRoot();

  view.append(pageHead("Настройки", "Оформление и данные приложения.", "settings"));

  const theme = getCurrentTheme();
  const settingsCard = el("div", { class: "card card-pad settings-card" });
  settingsCard.append(el("div", { class: "section-label", style: "margin-top:0;", text: "Оформление" }));

  const switchBtn = el("button", {
    class: `switch ${theme === "dark" ? "on" : ""}`,
    role: "switch",
    "aria-checked": String(theme === "dark"),
    "aria-label": "Тёмная тема",
  });
  switchBtn.addEventListener("click", (event) => {
    const now = toggleTheme() === "dark";
    const btn = event.currentTarget;
    btn.classList.toggle("on", now);
    btn.setAttribute("aria-checked", String(now));
    const topThemeBtn = document.querySelector('#topbar .icon-btn[title="Переключить тему"]');
    if (topThemeBtn) {
      topThemeBtn.replaceChildren(icon(now ? "sun" : "moon", 21));
    }
  });

  settingsCard.append(
    el(
      "div",
      { class: "switch-row" },
      el(
        "div",
        { class: "switch-text" },
        el("div", { class: "switch-title", text: "Тёмная тема" }),
        el("div", { class: "switch-sub", text: "Меньше нагрузки на глаза в темноте" })
      ),
      switchBtn
    )
  );

  const currentFontSize = loadSettings().fontSize;
  const fontSeg = el("div", { class: "segmented" });
  const fontButtons = [];
  for (const f of FONT_SIZES) {
    const btn = el("button", { class: f.id === currentFontSize ? "active" : "", text: f.label });
    btn.addEventListener("click", () => {
      setFontSize(f.id);
      for (const b of fontButtons) b.classList.remove("active");
      btn.classList.add("active");
      toast(`Размер шрифта: ${f.label}`);
    });
    fontButtons.push(btn);
    fontSeg.append(btn);
  }
  settingsCard.append(
    el(
      "div",
      { class: "switch-row switch-row-column" },
      el(
        "div",
        { class: "switch-text" },
        el("div", { class: "switch-title", text: "Размер шрифта" }),
        el("div", { class: "switch-sub", text: "Удобно читать с экрана" })
      ),
      fontSeg
    )
  );
  view.append(settingsCard);

  const dataCard = el("div", { class: "card card-pad settings-card" });
  dataCard.append(
    el("div", { class: "section-label", style: "margin-top:0;", text: "Данные" }),
    el("p", {
      class: "muted",
      text: "Прогресс хранится локально в этом браузере. Сохраните его в файл или восстановите из файла.",
    })
  );

  const exportBtn = el(
    "button",
    { class: "btn btn-ghost btn-block" },
    icon("download", 18),
    el("span", { text: "Экспортировать прогресс" })
  );
  exportBtn.addEventListener("click", () => {
    const json = exportProgress();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = el("a", { href: url, download: `ege-progress-${localDateString(new Date())}.json` });
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast("Файл прогресса скачан", "success");
  });

  const fileInput = el("input", {
    type: "file",
    accept: ".json,application/json",
    style: "display: none;",
  });
  const importBtn = el(
    "button",
    { class: "btn btn-ghost btn-block" },
    icon("upload", 18),
    el("span", { text: "Импортировать прогресс" })
  );
  importBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importProgress(String(reader.result));
        toast("Прогресс импортирован", "success");
        renderSettings();
      } catch (err) {
        toast(`Ошибка: ${err.message}`, "error");
      }
    };
    reader.onerror = () => toast("Не удалось прочитать файл", "error");
    reader.readAsText(file);
  });

  dataCard.append(exportBtn, el("div", { class: "divider" }), importBtn, fileInput);
  view.append(dataCard);

  view.append(
    el(
      "div",
      { class: "settings-footer" },
      el("a", { class: "section-head-link", href: "#/about", text: "О проекте" }),
      el("span", { class: "muted", text: `${APP_NAME} · версия ${APP_VERSION}` })
    )
  );

  return "Настройки";
}

/* --- Экзамен -------------------------------------------------------- */

export function renderExam() {
  const view = viewRoot();
  clearExamTimer();

  const pool = getProblemPool().filter((p) => p.check && p.check.length);
  const topics = topicsWithProblems();

  function renderSetup() {
    view.replaceChildren();
    view.append(pageHead("Экзамен", "Набор задач, таймер и итоговый разбор ошибок.", "timer"));

    if (!pool.length) {
      view.append(emptyState("timer", "Задач пока нет", "Задачи появятся по мере наполнения тем."));
      return;
    }

    const selected = new Set(topics.map((t) => t.id));
    let length = Math.min(10, pool.length);

    const lengthSeg = el("div", { class: "segmented" });
    for (const n of [5, 10, 15, 20]) {
      const btn = el("button", { class: n === length ? "active" : "", text: String(n) });
      btn.addEventListener("click", () => {
        length = n;
        lengthSeg.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
      lengthSeg.append(btn);
    }

    view.append(
      el(
        "div",
        { class: "card card-pad exam-setup-card" },
        el("div", { class: "section-label", style: "margin-top:0;", text: "Сколько задач" }),
        lengthSeg
      )
    );

    view.append(buildTopicPicker(topics, selected));

    const startBtn = el(
      "button",
      { class: "btn btn-primary btn-block exam-start" },
      icon("play", 18),
      el("span", { text: "Начать экзамен" })
    );
    startBtn.addEventListener("click", () => {
      let tasks = pool.filter((p) => selected.has(p.topicId));
      if (!tasks.length) tasks = pool;
      const shuffled = [...tasks].sort(() => Math.random() - 0.5);
      renderRun(shuffled.slice(0, Math.min(length, shuffled.length)));
    });
    view.append(startBtn);
  }

  function renderRun(tasks) {
    clearExamTimer();
    view.replaceChildren();

    const answers = tasks.map(() => "");
    let index = 0;
    const startedAt = Date.now();

    const progressEl = el("div", { class: "exam-progress-label" });
    const timerEl = el("div", { class: "exam-timer", text: "00:00" });
    view.append(el("div", { class: "exam-topbar" }, progressEl, timerEl));

    examTimerId = setInterval(() => {
      const sec = Math.floor((Date.now() - startedAt) / 1000);
      const mm = String(Math.floor(sec / 60)).padStart(2, "0");
      const ss = String(sec % 60).padStart(2, "0");
      timerEl.textContent = `${mm}:${ss}`;
      if (!timerEl.isConnected) clearExamTimer();
    }, 1000);

    const taskBox = el("div", {});
    view.append(taskBox);

    function finish() {
      clearExamTimer();
      const elapsed = Math.round((Date.now() - startedAt) / 1000);
      const items = tasks.map((task, i) => {
        const user = answers[i];
        const correct = user ? checkAnswer(task, user).correct : false;
        return { task, user, correct };
      });
      const result = {
        date: new Date().toISOString(),
        total: tasks.length,
        correct: items.filter((i) => i.correct).length,
        timeSec: elapsed,
      };
      const p = loadProgress();
      recordExamResult(p, result);
      saveProgress(p);
      renderResult(items, result);
    }

    function renderTask() {
      taskBox.replaceChildren();
      if (index >= tasks.length) {
        finish();
        return;
      }
      progressEl.textContent = `Задача ${index + 1} из ${tasks.length}`;

      const task = tasks[index];
      const card = el(
        "div",
        { class: "card card-pad exam-task-card" },
        el(
          "div",
          { class: "problem-head" },
          el("span", { class: "problem-num", text: `Задача ${index + 1}` })
        ),
        el("div", { class: "problem-statement", text: task.statement })
      );

      const input = el("input", {
        class: "answer-input",
        type: "text",
        placeholder: "Ваш ответ",
        autocomplete: "off",
      });
      input.value = answers[index];

      const nextBtn = el(
        "button",
        { class: "btn btn-primary btn-sm" },
        icon("check", 16),
        el("span", { text: index === tasks.length - 1 ? "Завершить" : "Ответить" })
      );
      const skipBtn = actionBtn("skip-forward", "Пропустить", "btn-ghost");

      const go = (skip) => {
        answers[index] = skip ? "" : input.value.trim();
        index += 1;
        renderTask();
      };
      nextBtn.addEventListener("click", () => go(false));
      skipBtn.addEventListener("click", () => go(true));
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") go(false);
      });

      card.append(
        el("div", { class: "answer-row" }, input, nextBtn),
        el("div", { class: "problem-actions" }, skipBtn)
      );
      taskBox.append(card);
      typesetMath(taskBox);
    }

    renderTask();
  }

  function renderResult(items, result) {
    view.replaceChildren();
    view.append(pageHead("Экзамен завершён", "Результат и разбор ошибок.", "trophy"));

    const mm = String(Math.floor(result.timeSec / 60)).padStart(2, "0");
    const ss = String(result.timeSec % 60).padStart(2, "0");
    const accuracy = result.total ? Math.round((result.correct / result.total) * 100) : 0;
    const wrong = items.filter((i) => !i.correct);

    view.append(
      el(
        "div",
        { class: "card card-pad exam-result" },
        el(
          "div",
          { class: "exam-result-main" },
          progressRing(accuracy / 100, { size: 96, stroke: 8, label: `${accuracy}%` }),
          el(
            "div",
            { class: "stat-grid" },
            statTile(`${result.correct} / ${result.total}`, "Верно", "check"),
            statTile(`${mm}:${ss}`, "Время", "timer"),
            statTile(String(wrong.length), "Ошибок", "triangle-alert")
          )
        )
      )
    );

    if (!wrong.length) {
      view.append(emptyState("trophy", "Все задачи решены верно", "Отличный результат!"));
      confetti();
    } else {
      view.append(el("div", { class: "section-label", text: `Разбор ошибок (${wrong.length})` }));
      for (const item of wrong) {
        const card = el("div", { class: "card card-pad problem-card" });
        card.append(
          el(
            "div",
            { class: "problem-head" },
            el("span", { class: "problem-num", text: item.task.topicName })
          ),
          el("div", { class: "problem-statement", text: item.task.statement }),
          el("div", {
            class: "check-result wrong",
            text: `Ваш ответ: ${item.user ? `«${item.user}»` : "пропущено"}`,
          }),
          el("div", {
            class: "check-result correct",
            text: `Правильный ответ: ${plainText(item.task.answer)}`,
          })
        );

        const solBtn = actionBtn("eye", "Показать решение", "btn-soft");
        const solBox = el("div", { class: "solution-box" });
        renderBlocks(solBox, item.task.solution);
        let visible = false;
        solBtn.addEventListener("click", () => {
          visible = !visible;
          solBox.classList.toggle("is-open", visible);
          solBtn.setLabel(visible ? "eye-off" : "eye", visible ? "Скрыть решение" : "Показать решение");
          if (visible) typesetMath(solBox);
        });
        card.append(solBtn, solBox);
        view.append(card);
      }
    }

    const againBtn = el(
      "button",
      { class: "btn btn-primary exam-again" },
      icon("refresh-cw", 18),
      el("span", { text: "Начать заново" })
    );
    againBtn.addEventListener("click", renderSetup);
    view.append(againBtn);

    typesetMath(view);
  }

  renderSetup();
  return "Экзамен";
}

/* --- Статистика ------------------------------------------------------ */

export function renderStats() {
  const view = viewRoot();
  const progress = loadProgress();
  const overall = overallStats(progress);
  const streak = getStreakInfo(progress);

  view.append(pageHead("Статистика", "Прогресс, точность и активность.", "chart-column"));

  view.append(
    el(
      "div",
      { class: "stat-grid" },
      statTile(String(overall.solved), "решено верно", "check"),
      statTile(String(overall.attempts), "попыток", "list-checks"),
      statTile(`${Math.round(overall.accuracy * 100)}%`, "точность", "target"),
      statTile(String(streak.current), "дней подряд", "flame"),
      statTile(String(streak.best), "лучшая серия", "trophy")
    )
  );

  view.append(
    el(
      "div",
      { class: "card card-pad" },
      el("div", { class: "section-label", style: "margin-top:0;", text: "Активность за 30 дней" }),
      renderActivityGraph(progress, 30)
    )
  );

  const weak = weakTopics(progress);
  if (weak.length) {
    view.append(el("div", { class: "section-label", text: "Слабые темы" }));
    for (const row of weak) {
      const acc = row.attempts ? `${Math.round(row.accuracy * 100)}%` : "не начато";
      view.append(
        el(
          "a",
          { class: "list-item", href: `#/topic/${row.topic.id}` },
          el(
            "span",
            { class: "list-main" },
            el("div", { class: "list-title", text: row.topic.name }),
            el("div", {
              class: "list-sub",
              text: `${row.section.name} · верно ${row.solved}/${row.attempts} · ${acc}`,
            })
          ),
          icon("chevron-right", 18)
        )
      );
    }
  }

  const sections = sectionAccuracy(progress);
  if (sections.length) {
    view.append(el("div", { class: "section-label", text: "Точность по разделам" }));
    for (const s of sections) {
      view.append(
        el(
          "div",
          { class: `card card-pad stats-section-card ${s.subject.accent}` },
          el(
            "div",
            { class: "row spread", style: "margin-bottom:8px;" },
            el("div", { class: "stats-section-name", text: s.section.name }),
            el("div", {
              class: "muted",
              style: "font-size:.85rem;",
              text: `${s.solved}/${s.attempts} · ${Math.round(s.accuracy * 100)}%`,
            })
          ),
          progressBar(s.accuracy)
        )
      );
    }
  }

  if (!overall.attempts && !weak.length && !sections.length) {
    view.append(
      emptyState(
        "chart-column",
        "Пока нет данных",
        "Решите несколько задач в тренажёре — здесь появится статистика.",
        el(
          "a",
          { class: "btn btn-primary", href: "#/trainer" },
          icon("target", 18),
          el("span", { text: "Перейти в тренажёр" })
        )
      )
    );
  }

  return "Статистика";
}

/* --- Поиск ----------------------------------------------------------- */

export function renderSearch() {
  const view = viewRoot();
  const index = buildSearchIndex();

  view.append(pageHead("Поиск", "По темам, формулам, задачам и карточкам.", "search"));

  const input = el("input", {
    class: "search-input",
    type: "search",
    placeholder: "Например: логарифм…",
    "aria-label": "Поиск по материалам",
  });
  view.append(el("div", { class: "search-box search-box-lg" }, icon("search", 20), input));

  const suggestions = ["дискриминант", "логарифм", "производная", "закон Ома", "фотоэффект"];
  const chips = el("div", { class: "search-suggestions" });
  for (const s of suggestions) {
    const chip = el("button", { class: "chip", text: s });
    chip.addEventListener("click", () => {
      input.value = s;
      doSearch();
      input.focus();
    });
    chips.append(chip);
  }
  view.append(
    el(
      "div",
      { class: "search-suggestions-row" },
      el("span", { class: "muted", text: "Часто ищут:" }),
      chips
    )
  );

  const hint = el(
    "div",
    { class: "empty-state" },
    el("div", { class: "empty-icon" }, icon("search", 34)),
    el("h3", { text: "Начните вводить запрос" }),
    el("p", {
      class: "muted",
      text: "Можно искать по названию темы, формуле, задаче или термину.",
    })
  );
  const resultsBox = el("div", { class: "list-stack search-results" });
  view.append(hint, resultsBox);

  const TYPE_LABELS = {
    subject: "Предмет",
    section: "Раздел",
    topic: "Тема",
    formula: "Формула",
    problem: "Задача",
    card: "Карточка",
  };

  function doSearch() {
    resultsBox.replaceChildren();
    if (!input.value.trim()) {
      hint.hidden = false;
      return;
    }
    hint.hidden = true;

    const results = search(input.value, index);
    if (!results.length) {
      resultsBox.append(emptyState("search", "Ничего не найдено", "Попробуйте другой запрос."));
      return;
    }

    for (const r of results) {
      const titleText = r.type === "formula" ? r.snippet : r.text;
      resultsBox.append(
        el(
          "a",
          { class: "list-item search-result", href: r.href },
          el("span", { class: `search-type search-type-${r.type}`, text: TYPE_LABELS[r.type] || r.type }),
          el(
            "span",
            { class: "list-main" },
            el("div", { class: "list-title search-result-title", text: titleText }),
            el("div", { class: "list-sub", text: r.label })
          ),
          icon("chevron-right", 18)
        )
      );
    }
    typesetMath(resultsBox);
  }

  input.addEventListener("input", doSearch);
  input.focus();

  return "Поиск";
}
