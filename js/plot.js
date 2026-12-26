/* ============================================================
   Модуль графиков: обёртка над function-plot («plot.js»).
   График задаётся блоком { t: "graph", title?, options }.
   ============================================================ */

import { el } from "./ui.js";

export function isPlotReady() {
  return typeof window.functionPlot === "function";
}

export function renderPlot(target, options = {}) {
  if (!isPlotReady()) {
    target.replaceChildren(
      el("div", {
        class: "graph-fallback",
        text: "Не загрузилась библиотека function-plot (vendor/function-plot/dist/function-plot.js).",
      })
    );
    return;
  }

  const width = Math.max(280, Math.floor(target.getBoundingClientRect().width || 640));
  const height = options.height || 300;
  const plotOptions = { ...options };
  delete plotOptions.height;

  try {
    window.functionPlot({ target, width, height, grid: true, ...plotOptions });
  } catch (err) {
    target.replaceChildren(
      el("div", { class: "graph-fallback", text: `Не удалось построить график: ${err.message}` })
    );
  }
}

/* Находит все незаполненные контейнеры графиков в root и строит их. */
export function mountPlots(root) {
  if (!root) return;
  root.querySelectorAll(".graph-holder[data-plot]").forEach((holder) => {
    const options = JSON.parse(holder.dataset.plot || "{}");
    holder.removeAttribute("data-plot");
    renderPlot(holder, options);
  });
}
