/* ============================================================
   Страницы справочника: формулы, теоремы и законы, таблицы
   и константы, глоссарий, «О проекте».
   ============================================================ */

import { REFERENCE_TABLES } from "../data/reference-tables.js";
import {
  collectFormulas,
  collectTheorems,
  collectGlossary,
  projectStats,
} from "./reference.js";
import { SUBJECTS } from "../data/registry.js";
import {
  el,
  icon,
  pageHead,
  emptyState,
  toast,
  copyText,
} from "./ui.js";
import { typesetMath } from "./math.js";
import { renderTable } from "./content.js";
import { APP_NAME, APP_VERSION } from "./config.js";

function viewRoot() {
  const view = document.getElementById("view");
  view.replaceChildren();
  return view;
}

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ")
    .trim();
}

/* --- Панель поиска и фильтра по предмету ------------------------ */

function buildToolbar({ placeholder, onQuery, onSubject, subjects }) {
  const input = el("input", {
    class: "search-input",
    type: "search",
    placeholder,
    "aria-label": placeholder,
  });
  input.addEventListener("input", () => onQuery(input.value));

  const searchBox = el("div", { class: "search-box" }, icon("search", 18), input);

  const segmented = el("div", { class: "segmented accent" });
  const buttons = [];
  for (const item of subjects) {
    const btn = el("button", { text: item.label, class: item.id === "all" ? "active" : "" });
    btn.addEventListener("click", () => {
      for (const b of buttons) b.classList.remove("active");
      btn.classList.add("active");
      onSubject(item.id);
    });
    buttons.push(btn);
    segmented.append(btn);
  }

  const toolbar = el("div", { class: "ref-toolbar card card-pad" });
  toolbar.append(searchBox, el("div", { class: "ref-toolbar-row" }, segmented));
  return { toolbar, countEl: null };
}

/* --- Справочник формул ------------------------------------------ */

export function renderFormulas() {
  const view = viewRoot();
  const data = collectFormulas();

  const head = pageHead(
    "Справочник формул",
    "Все формулы математики и физики по разделам и темам. Список собирается автоматически из материалов приложения.",
    "function-square"
  );
  view.append(head);

  const countEl = el("span", { class: "ref-count" });
  const { toolbar } = buildToolbar({
    placeholder: "Поиск по формулам…",
    subjects: [
      { id: "all", label: "Все" },
      { id: "math", label: "Математика" },
      { id: "physics", label: "Физика" },
    ],
    onSubject: (subjectId) => {
      state.subject = subjectId;
      applyFilters();
    },
    onQuery: (value) => {
      state.query = value;
      applyFilters();
    },
  });

  const actions = el("div", { class: "ref-actions" });
  const expandBtn = el("button", { class: "btn btn-ghost btn-sm" }, icon("maximize-2", 16), el("span", { text: "Развернуть все" }));
  const collapseBtn = el("button", { class: "btn btn-ghost btn-sm" }, icon("minimize-2", 16), el("span", { text: "Свернуть все" }));
  actions.append(expandBtn, collapseBtn);
  toolbar.append(el("div", { class: "ref-toolbar-row ref-toolbar-row--between" }, actions));

  view.append(toolbar);
  view.append(el("div", { class: "ref-summary" }, countEl));

  const state = { subject: "all", query: "" };
  const content = el("div", { class: "ref-content" });
  const empty = emptyState("search", "Ничего не найдено", "Попробуйте изменить запрос или выбрать другой предмет.");
  empty.hidden = true;
  view.append(content, empty);

  const detailsList = [];

  for (const subjectGroup of data.groups) {
    const subjectTotal = subjectGroup.sections.reduce(
      (sum, section) => sum + section.topics.reduce((n, topic) => n + topic.formulas.length, 0),
      0
    );
    const subjectEl = el("section", {
      class: `ref-subject ${subjectGroup.accent}`,
      dataset: { subject: subjectGroup.subjectId },
    });
    subjectEl.append(
      el("div", { class: "ref-subject-head" },
        el("h2", { class: "ref-subject-title", text: subjectGroup.subjectName }),
        el("span", { class: "ref-badge", text: `${subjectTotal} формул` })
      )
    );

    for (const sectionGroup of subjectGroup.sections) {
      const sectionEl = el("div", { class: "ref-section" });
      sectionEl.append(el("h3", { class: "ref-section-title", text: sectionGroup.sectionName }));

      for (const topicGroup of sectionGroup.topics) {
        const details = el("details", { class: "ref-topic" });
        details.dataset.topicSearch = normalize(
          `${sectionGroup.sectionName} ${topicGroup.topicName}`
        );
        details.dataset.topicId = topicGroup.topicId;

        const summary = el(
          "summary",
          { class: "ref-topic-summary" },
          el("span", { class: "ref-topic-name", text: topicGroup.topicName }),
          el("span", { class: "ref-topic-count", text: `${topicGroup.formulas.length} формул` })
        );
        details.append(summary);

        const list = el("div", { class: "formula-list" });
        let typeset = false;
        const ensureTypeset = () => {
          if (typeset) return;
          typeset = true;
          typesetMath(list);
        };

        for (const formula of topicGroup.formulas) {
          const card = el("article", { class: "formula-card" });
          card.dataset.search = normalize(
            [
              formula.latex,
              formula.caption,
              formula.variables,
              formula.conditions,
              formula.example,
              topicGroup.topicName,
              sectionGroup.sectionName,
            ].join(" ")
          );

          card.append(el("div", { class: "formula-card-math", text: `$$${formula.latex}$$` }));

          if (formula.caption) {
            card.append(el("div", { class: "formula-card-caption", text: formula.caption }));
          }

          for (const [label, value] of [
            ["Обозначения", formula.variables],
            ["Условия", formula.conditions],
            ["Пример", formula.example],
          ]) {
            if (!value) continue;
            card.append(
              el("div", { class: "formula-card-meta" },
                el("span", { class: "formula-meta-label", text: label }),
                el("span", { class: "formula-meta-value", text: value })
              )
            );
          }

          const openLink = el(
            "a",
            { class: "formula-card-topic", href: `#/topic/${formula.topicId}` },
            icon("book-open", 14),
            el("span", { text: topicGroup.topicName })
          );

          const copyBtn = el(
            "button",
            {
              class: "btn btn-ghost btn-sm formula-copy",
              title: "Копировать LaTeX",
              "aria-label": "Копировать LaTeX",
            },
            icon("copy", 15),
            el("span", { text: "Копировать LaTeX" })
          );
          copyBtn.addEventListener("click", async (event) => {
            event.preventDefault();
            try {
              await copyText(formula.latex);
              toast("LaTeX скопирован", "success");
            } catch {
              toast("Не удалось скопировать", "error");
            }
          });

          card.append(el("div", { class: "formula-card-foot" }, openLink, copyBtn));
          list.append(card);
        }

        details.append(list);
        details.addEventListener("toggle", () => {
          if (details.open) ensureTypeset();
        });
        details._ensureTypeset = ensureTypeset;

        detailsList.push(details);
        sectionEl.append(details);
      }

      subjectEl.append(sectionEl);
    }

    content.append(subjectEl);

    /* Чтобы страница не выглядела пустой, раскрываем первую тему предмета. */
    const firstDetails = subjectEl.querySelector("details.ref-topic");
    if (firstDetails) {
      firstDetails.open = true;
      firstDetails._ensureTypeset?.();
    }
  }

  function applyFilters() {
    const query = normalize(state.query);
    let shown = 0;
    let visibleTopics = 0;

    for (const subjectEl of content.querySelectorAll(".ref-subject")) {
      const subjectMatches =
        state.subject === "all" || subjectEl.dataset.subject === state.subject;
      subjectEl.hidden = !subjectMatches;
      if (!subjectMatches) continue;

      for (const details of subjectEl.querySelectorAll("details.ref-topic")) {
        const cards = [...details.querySelectorAll(".formula-card")];
        const topicMatches = !query || details.dataset.topicSearch.includes(query);
        let visibleInTopic = 0;

        for (const card of cards) {
          let visible;
          if (!query) visible = true;
          else if (topicMatches) visible = true;
          else visible = card.dataset.search.includes(query);
          card.hidden = !visible;
          if (visible) visibleInTopic += 1;
        }

        const show = !query ? true : topicMatches || visibleInTopic > 0;
        details.hidden = !show;
        if (show && query) {
          details.open = true;
          details._ensureTypeset?.();
        }
        if (show) visibleTopics += 1;
        shown += visibleInTopic;
      }
    }

    countEl.textContent = query
      ? `Найдено формул: ${shown} · тем: ${visibleTopics}`
      : state.subject === "all"
        ? `Всего формул: ${data.total}`
        : `Формул: ${shown}`;
    empty.hidden = shown > 0;
    content.hidden = shown === 0;
  }

  expandBtn.addEventListener("click", () => {
    for (const details of detailsList) {
      if (details.hidden) continue;
      details.open = true;
      details._ensureTypeset?.();
    }
  });
  collapseBtn.addEventListener("click", () => {
    for (const details of detailsList) details.open = false;
  });

  applyFilters();
  typesetMath(head);
  return "Справочник формул";
}

/* --- Теоремы и законы ------------------------------------------- */

export function renderTheorems() {
  const view = viewRoot();
  const data = collectTheorems();

  view.append(
    pageHead(
      "Теоремы и законы",
      "Формулировки с условиями и ссылками на темы. Каталог собирается из блоков theory типов theorem и law.",
      "book-marked"
    )
  );

  if (!data.total) {
    view.append(
      emptyState(
        "book-marked",
        "Пока пусто",
        "Теоремы и законы появятся, когда в темах будут блоки theorem и law."
      )
    );
    return "Теоремы и законы";
  }

  const countEl = el("span", { class: "ref-count" });
  const state = { subject: "all", query: "" };
  const { toolbar } = buildToolbar({
    placeholder: "Поиск по теоремам…",
    subjects: [
      { id: "all", label: "Все" },
      { id: "math", label: "Математика" },
      { id: "physics", label: "Физика" },
    ],
    onSubject: (subjectId) => {
      state.subject = subjectId;
      applyFilters();
    },
    onQuery: (value) => {
      state.query = value;
      applyFilters();
    },
  });
  view.append(toolbar);
  view.append(el("div", { class: "ref-summary" }, countEl));

  const content = el("div", { class: "theorem-list" });
  const empty = emptyState("search", "Ничего не найдено", "Попробуйте изменить запрос.");
  empty.hidden = true;
  view.append(content, empty);

  const cards = [];

  for (const subjectGroup of data.groups) {
    const groupEl = el("div", {
      class: "theorem-group",
      dataset: { subject: subjectGroup.subjectId },
    });
    const subjectHead = el(
      "div",
      { class: `theorem-subject-head ${subjectGroup.accent}` },
      el("h2", { class: "ref-subject-title", text: subjectGroup.subjectName }),
      el("span", { class: "ref-badge", text: `${subjectGroup.items.length}` })
    );
    groupEl.append(subjectHead);
    content.append(groupEl);

    for (const item of subjectGroup.items) {
      const card = el("article", {
        class: `card card-pad theorem-card ${subjectGroup.accent}`,
        dataset: {
          subject: item.subjectId,
          search: normalize(
            [
              item.kind,
              item.title,
              item.statement,
              item.conditions,
              item.sectionName,
              item.topicName,
            ].join(" ")
          ),
        },
      });

      card.append(
        el("div", { class: "theorem-head" },
          el("span", { class: "theorem-kind" }, icon("book-marked", 15), el("span", { text: item.kind })),
          el("span", { class: "theorem-section", text: item.sectionName })
        )
      );
      if (item.title && item.title !== item.kind) {
        card.append(el("h3", { class: "theorem-title", text: item.title }));
      }
      card.append(el("div", { class: "theorem-statement", text: item.statement }));
      if (item.formula) {
        card.append(el("div", { class: "formula", text: `$$${item.formula}$$` }));
      }
      if (item.conditions) {
        card.append(el("div", { class: "theorem-conditions", text: `Условие: ${item.conditions}` }));
      }
      card.append(
        el("div", { class: "theorem-foot" },
          el("a", { class: "formula-card-topic", href: `#/topic/${item.topicId}` },
            icon("book-open", 14),
            el("span", { text: item.topicName })
          ),
          item.hasProof ? el("span", { class: "theorem-proof-tag" }, icon("check", 13), " есть доказательство") : null
        )
      );

      cards.push(card);
      groupEl.append(card);
    }
  }

  function applyFilters() {
    const query = normalize(state.query);
    let shown = 0;
    for (const groupEl of content.querySelectorAll(".theorem-group")) {
      const subjectOk =
        state.subject === "all" || groupEl.dataset.subject === state.subject;
      groupEl.hidden = !subjectOk;
      if (!subjectOk) continue;

      for (const card of groupEl.querySelectorAll(".theorem-card")) {
        const visible = !query || card.dataset.search.includes(query);
        card.hidden = !visible;
        if (visible) shown += 1;
      }
    }
    countEl.textContent =
      query || state.subject !== "all" ? `Показано: ${shown}` : `Всего: ${data.total}`;
    empty.hidden = shown > 0;
  }

  view.append(el("div", { class: "ref-footnote", text: "Раздел пополняется автоматически по мере наполнения тем." }));

  applyFilters();
  typesetMath(content);
  return "Теоремы и законы";
}

/* --- Таблицы и константы ---------------------------------------- */

export function renderTables() {
  const view = viewRoot();

  view.append(
    pageHead(
      "Таблицы и константы",
      "Постоянные, приставки СИ, единицы, плотности, теплоёмкости, тригонометрические значения, производные и интегралы.",
      "table-2"
    )
  );

  const nav = el("div", { class: "group-nav" });
  for (const group of REFERENCE_TABLES) {
    const btn = el("button", { class: "chip", text: group.title });
    btn.addEventListener("click", () => {
      const target = document.getElementById(`data-group-${group.id}`);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    nav.append(btn);
  }
  view.append(nav);
  view.append(
    el("p", {
      class: "ref-footnote",
      text: "Значения — школьные и приближённые. В конкретной задаче используйте числа, данные в её условии.",
    })
  );

  for (const group of REFERENCE_TABLES) {
    const groupEl = el("section", {
      id: `data-group-${group.id}`,
      class: `data-group ${group.subject === "physics" ? "accent-physics" : "accent-math"}`,
    });
    groupEl.append(
      el("div", { class: "data-group-head" },
        el("h2", { class: "data-group-title", text: group.title }),
        el("p", { class: "data-group-desc", text: group.description || "" })
      )
    );
    for (const table of group.tables) {
      const card = el("div", { class: "card card-pad data-table-card" });
      card.append(el("h3", { class: "data-table-title", text: table.title }));
      card.append(renderTable(table.head, table.rows, "data-table"));
      if (table.note) card.append(el("p", { class: "data-note", text: table.note }));
      groupEl.append(card);
    }
    view.append(groupEl);
  }

  return "Таблицы и константы";
}

/* --- Глоссарий --------------------------------------------------- */

export function renderGlossary() {
  const view = viewRoot();
  const data = collectGlossary();

  view.append(
    pageHead(
      "Глоссарий",
      "Короткие определения терминов со ссылками на темы. Глоссарий дополняется определениями из тем автоматически.",
      "spell-check"
    )
  );

  const input = el("input", {
    class: "search-input",
    type: "search",
    placeholder: "Поиск по терминам…",
    "aria-label": "Поиск по глоссарию",
  });
  const searchBox = el("div", { class: "search-box" }, icon("search", 18), input);
  const countEl = el("span", { class: "ref-count", text: `Терминов: ${data.total}` });
  view.append(el("div", { class: "ref-toolbar card card-pad" }, searchBox));
  view.append(el("div", { class: "ref-summary" }, countEl));

  const byLetter = new Map();
  for (const item of data.items) {
    const letter = item.term.trim().charAt(0).toUpperCase() || "—";
    if (!byLetter.has(letter)) byLetter.set(letter, []);
    byLetter.get(letter).push(item);
  }
  const letters = [...byLetter.keys()].sort((a, b) => a.localeCompare(b, "ru"));

  const content = el("div", { class: "glossary-content" });
  const empty = emptyState("search", "Ничего не найдено", "Попробуйте другой запрос.");
  empty.hidden = true;
  view.append(content, empty);

  const itemNodes = [];

  for (const letter of letters) {
    const section = el("section", { class: "glossary-letter" });
    section.append(el("h2", { class: "letter-heading", text: letter }));
    const list = el("div", { class: "glossary-list" });
    for (const item of byLetter.get(letter)) {
      const card = el("article", {
        class: "glossary-item card",
        dataset: {
          search: normalize(
            [item.term, item.definition, item.subjectName, item.topicName, item.sectionName].join(" ")
          ),
        },
      });
      card.append(el("div", { class: "glossary-term", text: item.term }));
      card.append(el("p", { class: "glossary-def", text: item.definition }));
      card.append(
        el("a", { class: "formula-card-topic", href: `#/topic/${item.topicId}` },
          icon("book-open", 14),
          el("span", { text: item.topicName })
        )
      );
      list.append(card);
      itemNodes.push(card);
    }
    section.append(list);
    content.append(section);
  }

  input.addEventListener("input", () => {
    const query = normalize(input.value);
    let shown = 0;
    for (const card of itemNodes) {
      const visible = !query || card.dataset.search.includes(query);
      card.hidden = !visible;
      if (visible) shown += 1;
    }
    for (const section of content.querySelectorAll(".glossary-letter")) {
      const hasVisible = [...section.querySelectorAll(".glossary-item")].some((n) => !n.hidden);
      section.hidden = !hasVisible;
    }
    countEl.textContent = query ? `Найдено: ${shown}` : `Терминов: ${data.total}`;
    empty.hidden = shown > 0;
  });

  typesetMath(content);
  return "Глоссарий";
}

/* --- О проекте ---------------------------------------------------- */

function aboutCard(iconName, title, children) {
  const card = el("section", { class: "card card-pad about-card" });
  card.append(
    el("div", { class: "about-card-head" },
      el("span", { class: "about-card-icon" }, icon(iconName, 20)),
      el("h2", { class: "about-card-title", text: title })
    )
  );
  for (const child of children) {
    if (child) card.append(child);
  }
  return card;
}

export function renderAbout() {
  const view = viewRoot();
  const stats = projectStats();

  view.append(
    pageHead(
      "О проекте",
      "Что это за приложение, для кого оно и как устроено.",
      "info"
    )
  );

  const hero = el("section", { class: "about-hero card card-pad" });
  hero.append(
    el("h2", { class: "about-hero-title", text: "Спокойная подготовка к ЕГЭ по математике и физике" }),
    el("p", {
      class: "about-hero-text",
      text:
        "Тренажёр собирает теорию, формулы, разобранные примеры, задачи с подсказками, карточки для повторения и экзаменационный режим в одном месте. Всё работает без интернета, прогресс хранится только в вашем браузере.",
    }),
    el("div", { class: "about-hero-chips" },
      ...SUBJECTS.map((subject) =>
        el("span", { class: `subject-chip ${subject.accent}` },
          icon(subject.id === "math" ? "sigma" : "atom", 16),
          el("span", { text: subject.name })
        )
      )
    )
  );
  view.append(hero);

  const metrics = el("div", { class: "about-metrics" });
  const metricItems = [
    ["book-open", stats.subjects, "предмета"],
    ["folder-tree", stats.sections, "разделов"],
    ["book-marked", stats.topics, "тем в карте"],
    ["function-square", stats.formulas, "формул"],
    ["list-checks", stats.problems, "задач"],
    ["layers", stats.cards, "карточек"],
    ["landmark", stats.theorems, "теорем и законов"],
    ["library", stats.glossary, "терминов"],
  ];
  for (const [iconName, value, label] of metricItems) {
    metrics.append(
      el("div", { class: "about-metric" },
        el("span", { class: "about-metric-icon" }, icon(iconName, 20)),
        el("div", { class: "about-metric-value", text: String(value) }),
        el("div", { class: "about-metric-label", text: label })
      )
    );
  }
  view.append(metrics);

  const grid = el("div", { class: "about-grid" });

  grid.append(
    aboutCard("target", "Цель", [
      el("p", {
        class: "about-text",
        text:
          "Сделать подготовку к профильному ЕГЭ по математике и физике понятной и последовательной: от базовых определений до задач уровня экзамена. Основной принцип — не пропускать темы и доводить каждую до полного набора теории, формул и практики.",
      }),
    ])
  );

  grid.append(
    aboutCard("graduation-cap", "Кому подходит", [
      el("ul", { class: "about-list" },
        el("li", { text: "Выпускникам 11 класса, которые готовятся к профильному ЕГЭ." }),
        el("li", { text: "Тем, кто повторяет материал с нуля или закрывает пробелы." }),
        el("li", { text: "Учителям и репетиторам — как готовый набор тем и задач." })
      ),
    ])
  );

  grid.append(
    aboutCard("list-checks", "Что внутри", [
      el("ul", { class: "about-list" },
        el("li", { text: "Теория с формулами, графиками и определениями." }),
        el("li", { text: "Разобранные примеры и типичные ошибки." }),
        el("li", { text: "Задачи с подсказками и полными решениями." }),
        el("li", { text: "Карточки Лейтнера и режим экзамена." }),
        el("li", { text: "Справочник формул, теоремы и законы, таблицы и глоссарий." }),
        el("li", { text: "Статистика, серия дней и поиск по материалам." })
      ),
    ])
  );

  grid.append(
    aboutCard("code-2", "Технологии", [
      el("ul", { class: "about-list" },
        el("li", { text: "Чистый JavaScript (ES-модули), без сборщика и фреймворков." }),
        el("li", { text: "KaTeX для формул, function-plot для графиков." }),
        el("li", { text: "Шрифты Inter и JetBrains Mono, иконки Lucide." }),
        el("li", { text: "Все библиотеки лежат в папке vendor/ и работают офлайн." }),
        el("li", { text: "Прогресс и настройки хранятся в localStorage." })
      ),
    ])
  );

  grid.append(
    aboutCard("book-open", "Источники", [
      el("p", {
        class: "about-text",
        text:
          "Структура тем ориентирована на кодификатор ЕГЭ по профильной математике и физике и школьную программу. Формулы и решения проверяются вручную; при подготовке сверяйтесь с учебниками и официальными материалами ФИПИ.",
      }),
      el("p", {
        class: "about-text muted",
        text:
          "Если заметите неточность или опечатку, проверьте формулировку по учебнику и сообщите о ней — карта покрытия и контент продолжают развиваться.",
      }),
    ])
  );

  grid.append(
    aboutCard("wifi-off", "Офлайн и данные", [
      el("ul", { class: "about-list" },
        el("li", { text: "Приложение работает без подключения к интернету." }),
        el("li", { text: "Прогресс не отправляется на сервер и остаётся в браузере." }),
        el("li", { text: "Прогресс можно сохранить в JSON-файл и перенести на другое устройство." })
      ),
    ])
  );

  view.append(grid);

  view.append(
    el("p", { class: "about-footer muted" },
      `${APP_NAME} · версия ${APP_VERSION} · работает офлайн`
    )
  );

  return "О проекте";
}
