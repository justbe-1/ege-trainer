/* ============================================================
   UI-хелперы: создание DOM, иконки Lucide, навигация, бейджи,
   прогресс, кольца, тосты, конфетти, копирование.
   ============================================================ */

import {
  NAV_GROUPS,
  NAV_BOTTOM,
  NAV_MORE,
  STATUS_LABELS,
  APP_VERSION,
} from "./config.js";
import { toggleTheme, getCurrentTheme } from "./theme.js";

/* --- Иконки (Lucide, локально из vendor/) --------------------- */
function lucideKey(name) {
  return String(name)
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function icon(name, size = 20) {
  const lib = typeof window !== "undefined" ? window.lucide : null;
  if (lib && typeof lib.createElement === "function" && lib.icons) {
    const node = lib.icons[lucideKey(name)];
    if (node) {
      return lib.createElement(node, {
        width: size,
        height: size,
        "stroke-width": 1.8,
        "aria-hidden": "true",
        focusable: "false",
        class: "lucide-icon",
      });
    }
  }

  /* Запасной вариант, если библиотека ещё не загрузилась. */
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<circle cx="12" cy="12" r="8"/>';
  return svg;
}

/* --- Создание DOM ---------------------------------------------- */
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key === "html") node.innerHTML = value;
    else if (key === "dataset") Object.assign(node.dataset, value);
    else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else node.setAttribute(key, value);
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* --- Навигация -------------------------------------------------- */
function navItem(item, { compact = false } = {}) {
  return el(
    "a",
    {
      class: "nav-item",
      href: `#/${item.id}`,
      dataset: { nav: item.id },
    },
    el("span", { class: "icon" }, icon(item.icon, compact ? 22 : 20)),
    el("span", { class: "nav-label", text: item.label })
  );
}

export function renderSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar) return;
  sidebar.replaceChildren();

  const navList = el("div", { class: "nav" });
  for (const group of NAV_GROUPS) {
    if (group.title) navList.append(el("div", { class: "nav-group-label", text: group.title }));
    for (const item of group.items) navList.append(navItem(item));
  }

  sidebar.append(
    el(
      "a",
      { class: "brand", href: "#/home", "aria-label": "ЕГЭ Тренажёр — на главную" },
      el("span", { class: "brand-mark", text: "ЕГЭ" }),
      el("span", { class: "brand-text" },
        el("div", { class: "brand-name", text: "ЕГЭ Тренажёр" }),
        el("div", { class: "brand-sub", text: "математика · физика" })
      )
    ),
    navList,
    el(
      "div",
      { class: "sidebar-footer" },
      el("span", { class: "offline-pill" }, icon("wifi-off", 13), " работает офлайн"),
      el("span", { class: "sidebar-version", text: `версия ${APP_VERSION}` })
    )
  );
}

export function renderBottomNav() {
  const bottomnav = document.getElementById("bottomnav");
  if (!bottomnav) return;
  bottomnav.replaceChildren();
  for (const item of NAV_BOTTOM) bottomnav.append(navItem(item, { compact: true }));

  const more = el(
    "button",
    { class: "nav-item", dataset: { nav: "more" }, "aria-label": "Ещё разделы" },
    el("span", { class: "icon" }, icon("ellipsis", 22)),
    el("span", { class: "nav-label", text: "Ещё" })
  );
  more.addEventListener("click", openMoreSheet);
  bottomnav.append(more);
}

export function setActiveNav(navId) {
  document.querySelectorAll("[data-nav]").forEach((node) => {
    const active = node.dataset.nav === navId;
    node.classList.toggle("active", active);
    if (active) node.setAttribute("aria-current", "page");
    else node.removeAttribute("aria-current");
  });
}

/* --- Верхняя панель --------------------------------------------- */
export function renderTopbar(title) {
  const topbar = document.getElementById("topbar");
  if (!topbar) return;
  topbar.replaceChildren();

  topbar.append(
    el(
      "a",
      { class: "topbar-brand", href: "#/home", "aria-label": "ЕГЭ Тренажёр — на главную" },
      el("span", { class: "brand-mark brand-mark-sm", text: "ЕГЭ" })
    )
  );
  topbar.append(el("div", { class: "topbar-title", text: title || "" }));

  topbar.append(
    el(
      "a",
      { class: "icon-btn", href: "#/search", title: "Поиск", "aria-label": "Поиск" },
      icon("search", 21)
    )
  );

  const themeBtn = el(
    "button",
    { class: "icon-btn", title: "Переключить тему", "aria-label": "Переключить тему" },
    icon(getCurrentTheme() === "dark" ? "sun" : "moon", 21)
  );
  themeBtn.addEventListener("click", () => {
    const theme = toggleTheme();
    themeBtn.replaceChildren(icon(theme === "dark" ? "sun" : "moon", 21));
    const sw = document.querySelector('.switch[role="switch"]');
    if (sw) {
      sw.classList.toggle("on", theme === "dark");
      sw.setAttribute("aria-checked", String(theme === "dark"));
    }
  });
  topbar.append(themeBtn);
}

/* --- Нижнее меню «Ещё» ------------------------------------------ */
function openMoreSheet() {
  if (document.querySelector(".sheet-backdrop")) return;

  const close = () => {
    backdrop.remove();
    document.body.classList.remove("sheet-open");
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (event) => {
    if (event.key === "Escape") close();
  };

  const backdrop = el("div", { class: "sheet-backdrop" });
  const sheet = el("div", {
    class: "sheet",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Дополнительные разделы",
  });

  sheet.append(el("div", { class: "sheet-handle" }));
  sheet.append(
    el("div", { class: "sheet-head" },
      el("div", { class: "sheet-title", text: "Ещё" }),
      el("button", { class: "icon-btn", "aria-label": "Закрыть", onclick: close }, icon("x", 20))
    )
  );

  const list = el("div", { class: "sheet-list" });
  for (const item of NAV_MORE) {
    const link = el(
      "a",
      { class: "sheet-item", href: `#/${item.id}`, onclick: () => close() },
      el("span", { class: "sheet-item-icon" }, icon(item.icon, 20)),
      el("span", { class: "sheet-item-label", text: item.label }),
      icon("chevron-right", 18)
    );
    list.append(link);
  }
  sheet.append(list);

  backdrop.append(sheet);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) close();
  });
  document.body.append(backdrop);
  document.body.classList.add("sheet-open");
  document.addEventListener("keydown", onKey);
  sheet.querySelector(".icon-btn")?.focus();
}

/* --- Компоненты -------------------------------------------------- */

export function progressBar(ratio, accentClass, title) {
  const clamp = Math.max(0, Math.min(1, ratio || 0));
  const track = el("div", {
    class: `progress-track${accentClass ? ` ${accentClass}` : ""}`,
    title: title || undefined,
  });
  track.append(el("div", { class: "progress-fill", style: `width: ${Math.round(clamp * 100)}%` }));
  return track;
}

export function progressRing(ratio, { size = 68, stroke = 6, label } = {}) {
  const clamp = Math.max(0, Math.min(1, ratio || 0));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamp);
  const wrap = el("div", { class: "ring", style: `width:${size}px;height:${size}px;` });
  wrap.innerHTML =
    `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">` +
    `<circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke-width="${stroke}"/>` +
    `<circle class="ring-value" cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke-width="${stroke}" ` +
    `stroke-linecap="round" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" ` +
    `transform="rotate(-90 ${size / 2} ${size / 2})"/>` +
    `</svg>`;
  if (label !== undefined) {
    wrap.append(el("span", { class: "ring-label", text: label }));
  }
  return wrap;
}

export function statusBadge(status) {
  return el("span", { class: `badge ${status}`, text: STATUS_LABELS[status] || status });
}

export function breadcrumbs(items) {
  const nav = el("nav", { class: "breadcrumbs", "aria-label": "Навигационная цепочка" });
  items.forEach((item, index) => {
    if (index > 0) nav.append(el("span", { class: "crumb-sep" }, icon("chevron-right", 14)));
    if (item.href) nav.append(el("a", { href: item.href, text: item.label }));
    else nav.append(el("span", { class: "crumb-current", text: item.label }));
  });
  return nav;
}

export function pageHead(title, sub, iconName, actions) {
  const head = el("div", { class: "page-head" });
  const row = el("div", { class: "page-head-row" });

  const titleWrap = el("div", { class: "page-head-text" });
  if (iconName) {
    titleWrap.append(el("span", { class: "page-head-icon" }, icon(iconName, 26)));
  }
  const textBlock = el("div", {});
  textBlock.append(el("h1", { class: "page-title", text: title }));
  if (sub) textBlock.append(el("p", { class: "page-sub", text: sub }));
  titleWrap.append(textBlock);
  row.append(titleWrap);

  if (actions) row.append(actions);
  head.append(row);
  return head;
}

export function emptyState(iconName, title, text, action) {
  const box = el("div", { class: "empty-state" });
  const iconBox = el("div", { class: "empty-icon" });
  if (typeof iconName === "string" && /^[a-z0-9-]+$/i.test(iconName)) {
    iconBox.append(icon(iconName, 34));
  } else if (iconName) {
    iconBox.textContent = iconName;
  }
  box.append(iconBox);
  box.append(el("h3", { text: title }));
  if (text) box.append(el("p", { class: "muted", text }));
  if (action) box.append(el("div", { class: "empty-action" }, action));
  return box;
}

/* --- Тосты ------------------------------------------------------ */
export function toast(message, kind = "info") {
  const host = document.getElementById("toasts");
  if (!host) return;
  const iconName = kind === "success" ? "circle-check" : kind === "error" ? "circle-alert" : "info";
  const node = el(
    "div",
    { class: `toast toast-${kind}` },
    icon(iconName, 18),
    el("span", { text: message })
  );
  host.append(node);
  setTimeout(() => {
    node.classList.add("toast-out");
    setTimeout(() => node.remove(), 220);
  }, 2400);
}

/* --- Копирование ------------------------------------------------ */
export async function copyText(text) {
  if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const area = el("textarea", {
    style: "position:fixed;left:-9999px;top:0;opacity:0;",
  });
  area.value = text;
  document.body.append(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  if (!ok) throw new Error("Не удалось скопировать");
  return true;
}

/* --- Конфетти --------------------------------------------------- */
export function confetti(count = 90) {
  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const colors = ["#2563eb", "#0d9488", "#f59e0b", "#ec4899", "#8b5cf6", "#22c55e"];
  const layer = el("div", { class: "confetti-layer", "aria-hidden": "true" });
  for (let i = 0; i < count; i += 1) {
    const piece = el("span", { class: "confetti-piece" });
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 240}px`);
    piece.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
    piece.style.setProperty("--delay", `${Math.random() * 0.25}s`);
    piece.style.setProperty("--dur", `${0.9 + Math.random() * 0.7}s`);
    layer.append(piece);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 2300);
}

/* --- Переход по маршруту ---------------------------------------- */
export function navigate(path) {
  location.hash = path;
}
