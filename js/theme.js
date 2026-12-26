/* ============================================================
   Оформление: темы (светлая/тёмная) и размер шрифта.
   ============================================================ */

import { loadSettings, saveSettings } from "./state.js";

export function applySettings(settings) {
  document.documentElement.setAttribute("data-theme", settings.theme);
  document.documentElement.setAttribute("data-fontsize", settings.fontSize);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", settings.theme === "dark" ? "#080d16" : "#f4f6fb");
  }
}

export function initSettings() {
  applySettings(loadSettings());
}

export function toggleTheme() {
  const settings = loadSettings();
  settings.theme = settings.theme === "dark" ? "light" : "dark";
  saveSettings(settings);
  applySettings(settings);
  return settings.theme;
}

export function setFontSize(id) {
  const settings = loadSettings();
  settings.fontSize = id;
  saveSettings(settings);
  applySettings(settings);
  return settings;
}

export function getCurrentTheme() {
  return loadSettings().theme;
}
