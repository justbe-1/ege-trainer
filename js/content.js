/* ============================================================
   Рендер контента темы: блоки теории, примеры, задачи,
   типичные ошибки, шпаргалка, раздел «Объясни проще».

   Типы блоков: p | h | formula | list | olist | table | note | graph
                definition | theorem | law | derivation | svg | image
   ============================================================ */

import { el, icon } from "./ui.js";
import { typesetMath } from "./math.js";

const NOTE_META = {
  info: { icon: "info", label: "Важно" },
  tip: { icon: "lightbulb", label: "Подсказка" },
  warn: { icon: "triangle-alert", label: "Осторожно" },
};

export function renderBlocks(container, blocks) {
  for (const block of blocks || []) {
    const node = renderBlock(block);
    if (node) container.append(node);
  }
  return container;
}

/* --- Таблицы (используются и в справочнике) --------------------- */

export function renderTable(head, rows, className = "theory-table") {
  const table = el("table", { class: className });
  if (head && head.length) {
    table.append(
      el("thead", {}, el("tr", {}, head.map((cell) => el("th", { scope: "col", text: cell }))))
    );
  }
  const tbody = el("tbody", {});
  for (const row of rows || []) {
    tbody.append(el("tr", {}, row.map((cell) => el("td", { text: cell }))));
  }
  table.append(tbody);
  return el("div", { class: "table-wrap" }, table);
}

/* --- Служебные блоки -------------------------------------------- */

function conceptHead(iconName, label, title) {
  const head = el(
    "div",
    { class: "concept-head" },
    el("span", { class: "concept-icon" }, icon(iconName, 18)),
    el("span", { class: "concept-label", text: label })
  );
  if (title) head.append(el("span", { class: "concept-title", text: title }));
  return head;
}

function renderProof(proof, label = "Доказательство") {
  const details = el("details", { class: "proof" });
  details.append(el("summary", { text: label }));
  const body = el("div", { class: "proof-body" });
  if (typeof proof === "string") {
    body.append(el("p", { class: "theory-p", text: proof }));
  } else {
    renderBlocks(body, proof);
  }
  details.append(body);
  return details;
}

function renderFigure({ title, svg, src, alt, caption }) {
  const figure = el("figure", { class: "figure" });
  if (title) figure.append(el("div", { class: "figure-title", text: title }));
  const body = el("div", { class: "figure-svg" });
  if (svg) {
    body.innerHTML = svg;
  } else if (src) {
    body.append(el("img", { src, alt: alt || title || "", loading: "lazy" }));
  }
  figure.append(body);
  if (caption) figure.append(el("figcaption", { class: "figure-caption", text: caption }));
  return figure;
}

/* --- Один блок --------------------------------------------------- */

export function renderBlock(block) {
  if (!block) return null;

  switch (block.t) {
    case "p":
      return el("p", { class: "theory-p", text: block.text });

    case "h":
      return el("h3", { class: "theory-h", text: block.text });

    case "formula": {
      const wrap = el("div", { class: "formula-block" });
      if (block.caption) wrap.append(el("div", { class: "formula-caption", text: block.caption }));
      wrap.append(el("div", { class: "formula", text: `$$${block.latex || ""}$$` }));
      const meta = [];
      if (block.variables) meta.push(["Обозначения", block.variables]);
      if (block.conditions) meta.push(["Условия", block.conditions]);
      if (block.example) meta.push(["Пример", block.example]);
      if (meta.length) {
        const box = el("div", { class: "formula-meta" });
        for (const [label, value] of meta) {
          box.append(
            el("div", { class: "formula-meta-row" },
              el("span", { class: "formula-meta-label", text: label }),
              el("span", { class: "formula-meta-value", text: value })
            )
          );
        }
        wrap.append(box);
      }
      return wrap;
    }

    case "definition": {
      const wrap = el("div", { class: "concept concept-definition" });
      wrap.append(conceptHead("book-marked", "Определение", block.term || ""));
      if (block.text) wrap.append(el("p", { class: "concept-text", text: block.text }));
      return wrap;
    }

    case "theorem": {
      const wrap = el("div", { class: "concept concept-theorem" });
      wrap.append(conceptHead("book-open-check", "Теорема", block.title || ""));
      if (block.statement) wrap.append(el("p", { class: "concept-text", text: block.statement }));
      if (block.conditions) {
        wrap.append(el("div", { class: "concept-conditions", text: `Условие: ${block.conditions}` }));
      }
      if (block.formula) wrap.append(el("div", { class: "formula", text: `$$${block.formula}$$` }));
      if (block.proof) wrap.append(renderProof(block.proof, block.proofLabel || "Доказательство"));
      return wrap;
    }

    case "law": {
      const wrap = el("div", { class: "concept concept-law" });
      wrap.append(conceptHead("book-marked", "Закон", block.title || ""));
      if (block.statement) wrap.append(el("p", { class: "concept-text", text: block.statement }));
      if (block.formula) wrap.append(el("div", { class: "formula", text: `$$${block.formula}$$` }));
      if (block.conditions) {
        wrap.append(el("div", { class: "concept-conditions", text: `Условия: ${block.conditions}` }));
      }
      if (block.meaning) {
        wrap.append(el("div", { class: "concept-meaning", text: `Физический смысл: ${block.meaning}` }));
      }
      if (block.proof) wrap.append(renderProof(block.proof, block.proofLabel || "Вывод"));
      return wrap;
    }

    case "derivation": {
      const details = el("details", {
        class: "derivation",
        ...(block.open ? { open: "" } : {}),
      });
      details.append(el("summary", { text: block.title || "Вывод" }));
      const body = el("div", { class: "derivation-body" });
      renderBlocks(body, block.blocks || []);
      details.append(body);
      return details;
    }

    case "list":
      return el("ul", { class: "theory-list" }, (block.items || []).map((item) => el("li", { text: item })));

    case "olist":
      return el("ol", { class: "theory-list" }, (block.items || []).map((item) => el("li", { text: item })));

    case "table": {
      const wrap = el("div", { class: "table-block" });
      if (block.caption) wrap.append(el("div", { class: "table-caption", text: block.caption }));
      wrap.append(renderTable(block.head, block.rows));
      return wrap;
    }

    case "note": {
      const meta = NOTE_META[block.kind] || NOTE_META.info;
      return el(
        "div",
        { class: `note note-${block.kind || "info"}` },
        el("span", { class: "note-icon" }, icon(meta.icon, 18)),
        el("div", { class: "note-text", text: block.text })
      );
    }

    case "graph": {
      const box = el("div", { class: "graph-box" });
      if (block.title) box.append(el("div", { class: "graph-title", text: block.title }));
      const holder = el("div", { class: "graph-holder" });
      holder.dataset.plot = JSON.stringify(block.options || {});
      box.append(holder);
      return box;
    }

    case "svg":
      return renderFigure({
        title: block.title,
        svg: block.svg,
        caption: block.caption,
      });

    case "image":
      return renderFigure({
        title: block.title,
        src: block.src,
        alt: block.alt,
        caption: block.caption,
      });

    default:
      return null;
  }
}

/* --- Вспомогательная кнопка с иконкой --------------------------- */

function actionButton(iconName, label, className) {
  const btn = el("button", { class: `btn ${className} btn-sm` });
  const set = (nextIcon, nextLabel) => {
    btn.replaceChildren(icon(nextIcon, 16), el("span", { text: nextLabel }));
  };
  set(iconName, label);
  btn.setLabel = set;
  return btn;
}

/* --- Задача с подсказками и решением ---------------------------- */

function asList(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export function renderProblemCard(problem, index) {
  const card = el("div", { class: "card card-pad problem-card" });

  card.append(
    el("div", { class: "problem-head" },
      el("span", { class: "problem-num", text: `Задача ${index + 1}` })
    )
  );

  card.append(el("div", { class: "problem-statement", text: problem.statement }));

  const given = asList(problem.given);
  const find = asList(problem.find);
  if (given.length || find.length) {
    const box = el("div", { class: "given-grid" });
    if (given.length) {
      box.append(
        el("div", { class: "given-block" },
          el("div", { class: "given-title", text: "Дано" }),
          el("ul", { class: "given-list" }, given.map((item) => el("li", { text: item })))
        )
      );
    }
    if (find.length) {
      box.append(
        el("div", { class: "given-block" },
          el("div", { class: "given-title", text: "Найти" }),
          el("ul", { class: "given-list" }, find.map((item) => el("li", { text: item })))
        )
      );
    }
    card.append(box);
  }

  const actions = el("div", { class: "problem-actions" });
  const hintBox = el("div", { class: "hint-box" });
  const solutionBox = el("div", { class: "solution-box" });

  /* Подсказки — показываем по одной */
  const hints = problem.hints || [];
  if (hints.length) {
    const hintBtn = actionButton("lightbulb", "Показать подсказку", "btn-ghost");
    let hintIndex = 0;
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

  /* Решение + ответ */
  const solutionBtn = actionButton("eye", "Показать решение", "btn-soft");
  let solutionVisible = false;
  solutionBtn.addEventListener("click", () => {
    solutionVisible = !solutionVisible;
    solutionBox.classList.toggle("is-open", solutionVisible);
    solutionBtn.setLabel(solutionVisible ? "eye-off" : "eye", solutionVisible ? "Скрыть решение" : "Показать решение");
    if (solutionVisible) typesetMath(solutionBox);
  });

  if (problem.answer) {
    solutionBox.append(
      el("div", { class: "answer-box" },
        el("span", { class: "answer-label", text: "Ответ: " }),
        el("span", { text: problem.answer })
      )
    );
  }
  renderBlocks(solutionBox, problem.solution);

  if (problem.dimensionCheck) {
    solutionBox.append(
      el("div", { class: "solution-note" },
        el("span", { class: "solution-note-label" }, icon("ruler", 15), "Проверка размерности"),
        el("div", { class: "solution-note-text", text: problem.dimensionCheck })
      )
    );
  }
  if (problem.realism) {
    solutionBox.append(
      el("div", { class: "solution-note" },
        el("span", { class: "solution-note-label" }, icon("gauge", 15), "Оценка реалистичности"),
        el("div", { class: "solution-note-text", text: problem.realism })
      )
    );
  }

  actions.append(solutionBtn);
  card.append(actions, hintBox, solutionBox);
  return card;
}

/* --- Разобранный пример ----------------------------------------- */

export function renderExampleCard(example, index = 0) {
  const card = el("div", { class: "card card-pad example-card" });

  card.append(
    el("div", { class: "example-head" },
      el("span", { class: "example-icon" }, icon("notebook-pen", 18)),
      el("span", { class: "example-title", text: example.title || `Пример ${index + 1}` })
    )
  );

  if (example.statement) {
    card.append(el("p", { class: "problem-statement", text: example.statement }));
  }

  if (Array.isArray(example.steps) && example.steps.length) {
    const list = el("ol", { class: "example-steps" });
    for (const step of example.steps) {
      const li = el("li", {});
      if (typeof step === "string") {
        li.append(el("div", { class: "step-text", text: step }));
      } else {
        li.append(el("div", { class: "step-text", text: step.text || "" }));
        if (step.why) li.append(el("div", { class: "step-why", text: `Почему: ${step.why}` }));
      }
      list.append(li);
    }
    card.append(list);
  }

  if (Array.isArray(example.blocks)) {
    const body = el("div", { class: "example-blocks" });
    renderBlocks(body, example.blocks);
    card.append(body);
  }

  if (example.answer) {
    card.append(
      el("div", { class: "answer-box" },
        el("span", { class: "answer-label", text: "Ответ: " }),
        el("span", { text: example.answer })
      )
    );
  }

  return card;
}

/* --- Типичные ошибки -------------------------------------------- */

export function renderMistakes(items) {
  if (!items || !items.length) return null;
  const card = el("div", { class: "card card-pad mistakes-card" });
  card.append(
    el("div", { class: "mistakes-head" },
      el("span", { class: "mistakes-icon" }, icon("triangle-alert", 18)),
      el("span", { class: "mistakes-title", text: "Типичные ошибки" })
    )
  );
  const list = el("ul", { class: "mistakes-list" });
  for (const item of items) list.append(el("li", { text: item }));
  card.append(list);
  return card;
}

/* --- Шпаргалка «Что запомнить» ---------------------------------- */

export function renderCheatSheet(sheet) {
  if (!sheet) return null;
  const card = el("div", { class: "card card-pad cheatsheet-card" });
  card.append(
    el("div", { class: "cheatsheet-head" },
      el("span", { class: "cheatsheet-icon" }, icon("clipboard-list", 18)),
      el("span", { class: "cheatsheet-title", text: sheet.title || "Что запомнить" })
    )
  );
  card.append(renderTable(sheet.head, sheet.rows, "theory-table cheatsheet-table"));
  return card;
}

/* --- Раздел «Объясни проще» ------------------------------------- */

export function renderSimpler(simpler) {
  const section = el("section", { class: "simpler-section" });
  section.append(el("h3", { class: "theory-h", text: simpler.title || "Объясним проще" }));
  if (simpler.intro) section.append(el("p", { class: "theory-p", text: simpler.intro }));
  renderBlocks(section, simpler.blocks);
  return section;
}
