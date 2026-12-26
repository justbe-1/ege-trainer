/* ============================================================
   Точка входа приложения.
   ============================================================ */

import { renderSidebar, renderBottomNav, renderTopbar, setActiveNav } from "./ui.js";
import { parseHash } from "./router.js";
import { initSettings } from "./theme.js";
import { resetTopicObservers } from "./views.js";
import {
  renderHome,
  renderCatalog,
  renderTopic,
  renderSettings,
  renderTrainer,
  renderCards,
  renderExam,
  renderStats,
  renderSearch,
} from "./views.js";
import {
  renderFormulas,
  renderTheorems,
  renderTables,
  renderGlossary,
  renderAbout,
} from "./reference-views.js";

const WIDE_VIEWS = new Set(["topic", "formulas", "theorems", "tables", "glossary"]);

let currentView = "home";
let scrollRaf = null;

function navIdFor(view) {
  if (view === "home") return "home";
  if (view === "catalog" || view === "topic") return "catalog";
  return view;
}

function updateReadingBar(viewName) {
  const bar = document.getElementById("reading-progress");
  if (!bar) return;
  if (viewName !== "topic") {
    bar.classList.remove("is-visible");
    const fill = bar.querySelector("span");
    if (fill) fill.style.transform = "scaleX(0)";
    return;
  }
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
  bar.classList.add("is-visible");
  const fill = bar.querySelector("span");
  if (fill) fill.style.transform = `scaleX(${ratio})`;
}

function renderRoute() {
  const { view, params } = parseHash(location.hash);
  const viewEl = document.getElementById("view");
  let title;

  resetTopicObservers();

  // Сбрасываем акцент предмета: страницы сами выставят нужный.
  viewEl.classList.remove("accent-math", "accent-physics");

  // Закрываем открытое меню «Ещё» при любом переходе.
  document.querySelector(".sheet-backdrop")?.remove();
  document.body.classList.remove("sheet-open");

  switch (view) {
    case "home":
      title = renderHome();
      break;
    case "catalog":
      title = renderCatalog(params);
      break;
    case "topic":
      title = renderTopic(params);
      break;
    case "settings":
      title = renderSettings();
      break;
    case "trainer":
      title = renderTrainer();
      break;
    case "cards":
      title = renderCards();
      break;
    case "exam":
      title = renderExam();
      break;
    case "stats":
      title = renderStats();
      break;
    case "search":
      title = renderSearch();
      break;
    case "formulas":
      title = renderFormulas();
      break;
    case "theorems":
      title = renderTheorems();
      break;
    case "tables":
      title = renderTables();
      break;
    case "glossary":
      title = renderGlossary();
      break;
    case "about":
      title = renderAbout();
      break;
    default:
      location.replace("#/home");
      return;
  }

  currentView = view;
  document.title = title ? `${title} — ЕГЭ Тренажёр` : "ЕГЭ Тренажёр — математика и физика";
  viewEl.classList.toggle("content-wide", WIDE_VIEWS.has(view));
  viewEl.classList.remove("route-anim");
  void viewEl.offsetWidth;
  viewEl.classList.add("route-anim");
  renderTopbar(title);
  setActiveNav(navIdFor(view));
  window.scrollTo({ top: 0 });
  updateReadingBar(view);
  viewEl.focus({ preventScroll: true });
}

function boot() {
  initSettings();
  renderSidebar();
  renderBottomNav();
  window.addEventListener("hashchange", renderRoute);

  window.addEventListener(
    "scroll",
    () => {
      if (scrollRaf !== null) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        updateReadingBar(currentView);
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", () => updateReadingBar(currentView));

  /* Перед печатью раскрываем все свёрнутые блоки, после — возвращаем. */
  const reopened = [];
  window.addEventListener("beforeprint", () => {
    reopened.length = 0;
    document.querySelectorAll("details:not([open])").forEach((d) => {
      d.open = true;
      reopened.push(d);
    });
  });
  window.addEventListener("afterprint", () => {
    for (const d of reopened) d.open = false;
    reopened.length = 0;
  });

  renderRoute();
}

boot();
