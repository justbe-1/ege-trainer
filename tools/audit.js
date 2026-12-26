#!/usr/bin/env node
/* ============================================================
   Аудит карты покрытия.
   Запуск: node tools/audit.js
   Сверяет data/coverage.js с реально написанным контентом
   (data/content/index.js) и печатает таблицу:
   тема, статус, теория, формулы, примеры, задачи, ошибки,
   наглядность, выводы, таблица-шпаргалка, флаг «ТОНКАЯ».
   ============================================================ */

import { COVERAGE, STANDARD } from "../data/coverage.js";
import { TOPIC_CONTENT } from "../data/content/index.js";
import { SUBJECTS as REGISTRY } from "../data/registry.js";

const BLOCK_TYPES = {
  formula: "formulas",
  graph: "visuals",
  image: "visuals",
  svg: "visuals",
  table: "tables",
  derivation: "derivations",
};

function countType(blocks, type) {
  let n = 0;
  for (const b of blocks || []) {
    if (b && b.t === type) n += 1;
  }
  return n;
}

function collectBlockLists(content) {
  const lists = [];
  if (Array.isArray(content.theory)) lists.push(content.theory);
  if (content.simpler && Array.isArray(content.simpler.blocks)) lists.push(content.simpler.blocks);
  for (const p of content.problems || []) {
    if (Array.isArray(p.solution)) lists.push(p.solution);
  }
  return lists;
}

function metrics(content) {
  if (!content) return null;
  const lists = collectBlockLists(content);
  const count = (type) => lists.reduce((n, l) => n + countType(l, type), 0);
  const problems = content.problems || [];

  const warnNotes = lists.reduce(
    (n, l) => n + l.filter((b) => b && b.t === "note" && b.kind === "warn").length,
    0
  );

  return {
    theory: Array.isArray(content.theory) ? content.theory.length : 0,
    formulas: count("formula"),
    examples: Array.isArray(content.examples) ? content.examples.length : 0,
    problems: problems.length,
    errors: warnNotes + (Array.isArray(content.commonMistakes) ? content.commonMistakes.length : 0),
    visuals: count("graph") + count("image") + count("svg"),
    tables: count("table") + (content.cheatSheet ? 1 : 0),
    derivations: count("derivation"),
    related: Array.isArray(content.related) ? content.related.length : 0,
    problemsWithTwoHints: problems.filter((p) => Array.isArray(p.hints) && p.hints.length >= 2).length,
    problemsWithSolution: problems.filter((p) => Array.isArray(p.solution) && p.solution.length > 0).length,
    problemsWithCheck: problems.filter((p) => Array.isArray(p.check) && p.check.length > 0).length,
  };
}

/* --- Проверки целостности контента ---------------------------- */

const CYR = /[а-яА-ЯёЁ]/;
const SKIP_KEYS = new Set(["fn", "fnType", "graphType", "id", "family", "svg", "src", "href"]);

function countSub(s, sub) {
  let n = 0;
  let i = 0;
  while ((i = s.indexOf(sub, i)) !== -1) {
    n += 1;
    i += sub.length;
  }
  return n;
}

function braceBalance(s) {
  let depth = 0;
  for (const ch of s) {
    if (ch === "{") depth += 1;
    if (ch === "}") {
      depth -= 1;
      if (depth < 0) return false;
    }
  }
  return depth === 0;
}

function walkStrings(node, visit, key = null) {
  if (node === null || node === undefined) return;
  if (typeof node === "string") {
    visit(node, key);
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) walkStrings(item, visit, key);
    return;
  }
  if (typeof node === "object") {
    for (const k of Object.keys(node)) {
      if (SKIP_KEYS.has(k)) continue;
      walkStrings(node[k], visit, k);
    }
  }
}

function stringIssues(s, key) {
  const issues = [];
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s)) {
    issues.push("управляющий символ (потерян обратный слэш?)");
  }
  if (!braceBalance(s)) issues.push("несбалансированные {}");
  if (key === "latex") {
    if (CYR.test(s)) issues.push("кириллица в LaTeX");
    return issues;
  }
  if (countSub(s, "\\(") !== countSub(s, "\\)") || countSub(s, "\\[") !== countSub(s, "\\]")) {
    issues.push("непарные \\( \\) или \\[ \\]");
  }
  let m;
  const textRe = /\\text\{([^{}]*)\}/g;
  while ((m = textRe.exec(s))) {
    if (CYR.test(m[1])) {
      issues.push("кириллица в \\text{}");
      break;
    }
  }
  const mathRe = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
  while ((m = mathRe.exec(s))) {
    const inner = m[1] !== undefined ? m[1] : m[2];
    if (CYR.test(inner)) {
      issues.push("кириллица в формуле");
      break;
    }
  }
  return issues;
}

/* Возвращает список кодов дефицитов для тонкой темы. */
function deficiencies(m, subjectId, topic) {
  const min = { ...STANDARD[subjectId], ...(topic.min || {}) };
  const d = [];

  if (m.theory < min.theory) d.push(`T ${m.theory}/${min.theory}`);
  if (m.formulas < min.formulas) d.push(`F ${m.formulas}/${min.formulas}`);
  if (m.examples < min.examples) d.push(`E ${m.examples}/${min.examples}`);
  if (m.problems < min.problems) d.push(`P ${m.problems}/${min.problems}`);
  if (m.errors < min.errors) d.push(`M ${m.errors}/${min.errors}`);
  if (m.visuals < min.visuals) d.push(`V ${m.visuals}/${min.visuals}`);
  if (m.tables < min.tables) d.push(`S ${m.tables}/${min.tables}`);
  if (m.derivations < min.derivations) d.push(`D ${m.derivations}/${min.derivations}`);
  if (m.related < 1) d.push("R 0");
  if (m.problemsWithTwoHints < m.problems) {
    d.push(`H ${m.problemsWithTwoHints}/${m.problems}`);
  }
  if (m.problemsWithSolution < m.problems) {
    d.push(`Sol ${m.problemsWithSolution}/${m.problems}`);
  }
  if (m.problemsWithCheck < m.problems) {
    d.push(`C ${m.problemsWithCheck}/${m.problems}`);
  }

  return d;
}

function pad(value, width) {
  const s = String(value);
  return s.length >= width ? s : s + " ".repeat(width - s.length);
}

function printTable(subject, rows, nameWidth) {
  const cols = [
    { key: "name", title: "Тема", width: nameWidth },
    { key: "status", title: "Статус", width: 7 },
    { key: "theory", title: "Теор", width: 5 },
    { key: "formulas", title: "Форм", width: 5 },
    { key: "examples", title: "Прим", width: 5 },
    { key: "problems", title: "Задач", width: 6 },
    { key: "errors", title: "Ошиб", width: 5 },
    { key: "visuals", title: "Виз", width: 4 },
    { key: "derivations", title: "Выв", width: 4 },
    { key: "tables", title: "Табл", width: 5 },
  ];

  console.log("");
  console.log(`=== ${subject.name} ===`);

  for (const section of subject.sections) {
    console.log("");
    console.log(`-- ${section.name} (${section.topics.length} тем)`);
    console.log(cols.map((c) => pad(c.title, c.width)).join(" ") + "  Флаг");
    console.log(cols.map((c) => "-".repeat(c.width)).join(" ") + "  ----");

    for (const row of rows.filter((r) => r.section.id === section.id)) {
      const cells = cols.map((c) => {
        let value;
        if (c.key === "name" || c.key === "status") {
          value = row[c.key];
        } else {
          value = row.metrics ? row.metrics[c.key] : "—";
        }
        return pad(value, c.width);
      });
      console.log(cells.join(" ") + "  " + row.flag);
    }
  }
}

function main() {
  const findings = {
    duplicateTopicIds: [],
    coverageWithoutElements: [],
    contentNotInCoverage: [],
    statusMismatch: [],
    doneButThin: [],
    brokenRelated: [],
    latexProblems: [],
    duplicateIds: [],
    missingIds: [],
  };

  /* --- Собираем карту ------------------------------------------ */
  const coverageIds = new Set();
  const topicIndex = new Map(); // id -> {subject, section, topic}
  const allRows = [];
  const nameWidth =
    Math.max(
      40,
      ...COVERAGE.flatMap((s) =>
        s.sections.flatMap((sec) => sec.topics.map((t) => t.name.length + 2))
      )
    );

  for (const subject of COVERAGE) {
    for (const section of subject.sections) {
      for (const topic of section.topics) {
        if (coverageIds.has(topic.id)) findings.duplicateTopicIds.push(topic.id);
        coverageIds.add(topic.id);
        topicIndex.set(topic.id, { subject, section, topic });
        if (!Array.isArray(topic.elements) || topic.elements.length === 0) {
          findings.coverageWithoutElements.push(topic.id);
        }

        const content = TOPIC_CONTENT[topic.id] || null;
        const m = metrics(content);
        let flag;
        if (!content) {
          flag = "НЕТ КОНТЕНТА";
        } else {
          const d = deficiencies(m, subject.id, topic);
          flag = d.length ? "ТОНКАЯ (" + d.join(", ") + ")" : "ок";
        }
        allRows.push({
          subjectId: subject.id,
          section,
          topic,
          status: topic.status,
          metrics: m,
          name: topic.name,
          flag,
          hasContent: Boolean(content),
        });

        if (content && topic.status === "todo") {
          findings.statusMismatch.push(`${topic.id}: статус todo, но контент есть`);
        }
        if (!content && (topic.status === "draft" || topic.status === "done")) {
          findings.statusMismatch.push(`${topic.id}: статус ${topic.status}, но контента нет`);
        }
        if (content && topic.status === "done") {
          const d = deficiencies(m, subject.id, topic);
          if (d.length) findings.doneButThin.push(`${topic.id}: ${d.join(", ")}`);
        }
      }
    }
  }

  /* --- Контент вне карты --------------------------------------- */
  for (const id of Object.keys(TOPIC_CONTENT)) {
    if (!coverageIds.has(id)) findings.contentNotInCoverage.push(id);
  }

  /* --- Битые ссылки related ------------------------------------ */
  for (const [id, content] of Object.entries(TOPIC_CONTENT)) {
    for (const rel of content.related || []) {
      if (!coverageIds.has(rel)) findings.brokenRelated.push(`${id} → ${rel}`);
    }
  }

  /* --- Целостность LaTeX и уникальность id --------------------- */
  const problemIds = new Map();
  const cardIds = new Map();

  for (const [topicId, content] of Object.entries(TOPIC_CONTENT)) {
    walkStrings(content, (value, key) => {
      const issues = stringIssues(value, key);
      if (issues.length) {
        const snippet = value.replace(/\s+/g, " ").slice(0, 70);
        findings.latexProblems.push(`${topicId}: ${issues.join(", ")} — «${snippet}»`);
      }
    });

    for (const problem of content.problems || []) {
      if (!problem.id) findings.missingIds.push(`${topicId}: задача без id`);
      else {
        if (!problemIds.has(problem.id)) problemIds.set(problem.id, []);
        problemIds.get(problem.id).push(topicId);
      }
    }
    for (const card of content.cards || []) {
      if (!card.id) findings.missingIds.push(`${topicId}: карточка без id`);
      else {
        if (!cardIds.has(card.id)) cardIds.set(card.id, []);
        cardIds.get(card.id).push(topicId);
      }
    }
  }

  for (const [id, topics] of problemIds) {
    if (topics.length > 1) findings.duplicateIds.push(`задача ${id} (${topics.join(", ")})`);
  }
  for (const [id, topics] of cardIds) {
    if (topics.length > 1) findings.duplicateIds.push(`карточка ${id} (${topics.join(", ")})`);
  }

  /* --- Темы реестра вне карты ---------------------------------- */
  const registryOutside = new Map();
  for (const subject of REGISTRY) {
    for (const section of subject.sections) {
      for (const topic of section.topics) {
        if (!coverageIds.has(topic.id)) {
          registryOutside.set(subject.id, (registryOutside.get(subject.id) || 0) + 1);
        }
      }
    }
  }

  /* --- Печать таблиц ------------------------------------------- */
  for (const subject of COVERAGE) {
    const rows = allRows.filter((r) => r.subjectId === subject.id);
    printTable(subject, rows, nameWidth);
  }

  /* --- Сводка --------------------------------------------------- */
  console.log("\n================ СВОДКА ================");
  let grandTotal = 0;
  let grandDone = 0;
  let grandDraft = 0;
  let grandTodo = 0;
  let grandThin = 0;
  let grandMissing = 0;

  for (const subject of COVERAGE) {
    const rows = allRows.filter((r) => r.subjectId === subject.id);
    const total = rows.length;
    const done = rows.filter((r) => r.status === "done").length;
    const draft = rows.filter((r) => r.status === "draft").length;
    const todo = rows.filter((r) => r.status === "todo").length;
    const thin = rows.filter((r) => r.hasContent && r.flag.startsWith("ТОНКАЯ")).length;
    const missing = rows.filter((r) => !r.hasContent).length;

    grandTotal += total;
    grandDone += done;
    grandDraft += draft;
    grandTodo += todo;
    grandThin += thin;
    grandMissing += missing;

    console.log(
      `${subject.name}: всего ${total} | done ${done} | draft ${draft} | todo ${todo} | тонких ${thin} | нет контента ${missing}`
    );
  }

  console.log(
    `ИТОГО: тем ${grandTotal} | done ${grandDone} | draft ${grandDraft} | todo ${grandTodo} | тонких ${grandThin} | нет контента ${grandMissing}`
  );
  console.log(`Осталось тем (не done): ${grandTotal - grandDone}`);

  /* --- Проверки ------------------------------------------------- */
  console.log("\n================ ПРОВЕРКИ ================");
  console.log(
    `Дубликаты id в карте: ${findings.duplicateTopicIds.length ? findings.duplicateTopicIds.join(", ") : "нет"}`
  );
  console.log(
    `Темы карты без обязательных элементов: ${findings.coverageWithoutElements.length ? findings.coverageWithoutElements.join(", ") : "нет"}`
  );
  console.log(
    `Контент вне карты: ${findings.contentNotInCoverage.length ? findings.contentNotInCoverage.join(", ") : "нет"}`
  );
  console.log(
    `Расхождения статуса и контента: ${findings.statusMismatch.length ? "\n  " + findings.statusMismatch.join("\n  ") : "нет"}`
  );
  console.log(
    `Статус done, но тема тонкая: ${findings.doneButThin.length ? "\n  " + findings.doneButThin.join("\n  ") : "нет"}`
  );
  console.log(
    `Битые ссылки related: ${findings.brokenRelated.length ? "\n  " + findings.brokenRelated.join("\n  ") : "нет"}`
  );
  console.log(
    `Проблемы LaTeX в контенте: ${findings.latexProblems.length ? "\n  " + findings.latexProblems.slice(0, 30).join("\n  ") : "нет"}`
  );
  console.log(
    `Дубликаты id карточек и задач: ${findings.duplicateIds.length ? findings.duplicateIds.join(", ") : "нет"}`
  );
  console.log(
    `Пропущенные id карточек и задач: ${findings.missingIds.length ? findings.missingIds.join(", ") : "нет"}`
  );

  const outsideParts = [];
  for (const [subjectId, count] of registryOutside) {
    outsideParts.push(`${subjectId} — ${count}`);
  }
  console.log(
    `Темы реестра вне карты: ${outsideParts.length ? outsideParts.join("; ") : "нет"}`
  );

  /* --- Ошибки, влияющие на корректность ------------------------- */
  const errors = [];
  if (findings.duplicateTopicIds.length) errors.push("дубликаты id в карте");
  if (findings.brokenRelated.length) errors.push("битые ссылки related");
  if (findings.contentNotInCoverage.length) errors.push("контент вне карты");
  if (findings.latexProblems.length) errors.push("проблемы LaTeX в контенте");
  if (findings.duplicateIds.length) errors.push("дубликаты id карточек и задач");
  if (findings.missingIds.length) errors.push("пропущенные id карточек и задач");
  if (errors.length) {
    console.log(`\nОШИБКИ: ${errors.join("; ")}`);
    process.exitCode = 1;
  } else {
    console.log("\nСтруктурных ошибок нет.");
  }
}

main();
