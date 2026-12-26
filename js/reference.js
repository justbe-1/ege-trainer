/* ============================================================
   Сборка справочных разделов из контента тем.
   Формулы, теоремы и определения собираются автоматически из
   data/content/, поэтому справочник не нужно вести вручную.
   ============================================================ */

import { TOPIC_CONTENT } from "../data/content/index.js";
import { SUBJECTS, getAllTopics, getTopic } from "../data/registry.js";
import { CURATED_GLOSSARY } from "../data/glossary.js";
import { REFERENCE_TABLES } from "../data/reference-tables.js";

function contentBlocks(content) {
  const blocks = [];
  if (Array.isArray(content.theory)) blocks.push(...content.theory);
  if (content.simpler && Array.isArray(content.simpler.blocks)) blocks.push(...content.simpler.blocks);
  return blocks;
}

function theoryBlocks(content) {
  return Array.isArray(content.theory) ? content.theory : [];
}

/* --- Формулы --------------------------------------------------- */

export function collectFormulas() {
  const groups = [];
  let total = 0;

  for (const subject of SUBJECTS) {
    const subjectGroup = {
      subjectId: subject.id,
      subjectName: subject.name,
      accent: subject.accent,
      sections: [],
    };

    for (const section of subject.sections) {
      const sectionGroup = {
        sectionId: section.id,
        sectionName: section.name,
        topics: [],
      };

      for (const topic of section.topics) {
        const content = TOPIC_CONTENT[topic.id];
        if (!content) continue;

        const formulas = [];
        const seen = new Set();

        const pushFormula = (latex, meta = {}) => {
          const value = String(latex || "").trim();
          if (!value || seen.has(value)) return;
          seen.add(value);
          formulas.push({
            latex: value,
            caption: meta.caption || "",
            variables: meta.variables || "",
            conditions: meta.conditions || "",
            example: meta.example || "",
            topicId: topic.id,
            topicName: topic.name,
            sectionId: section.id,
            sectionName: section.name,
            subjectId: subject.id,
            subjectName: subject.name,
            accent: subject.accent,
          });
        };

        for (const block of theoryBlocks(content)) {
          if (block.t === "formula") {
            pushFormula(block.latex, {
              caption: block.caption,
              variables: block.variables,
              conditions: block.conditions,
              example: block.example,
            });
          } else if (
            (block.t === "law" || block.t === "theorem") &&
            block.formula
          ) {
            pushFormula(block.formula, {
              caption: block.title || block.caption,
              conditions: block.conditions,
            });
          }
        }

        if (formulas.length) {
          sectionGroup.topics.push({
            topicId: topic.id,
            topicName: topic.name,
            formulas,
          });
          total += formulas.length;
        }
      }

      if (sectionGroup.topics.length) subjectGroup.sections.push(sectionGroup);
    }

    if (subjectGroup.sections.length) groups.push(subjectGroup);
  }

  return { total, groups };
}

/* --- Теоремы и законы ----------------------------------------- */

const KIND_RE = /^(Теорема|Закон|Правило|Свойство|Следствие)(?=\s|:|$)/i;

function fallbackTitle(text, kind) {
  const clean = String(text || "").trim();
  const kindLower = String(kind).toLowerCase();
  const colon = clean.indexOf(":");
  if (colon > 0 && colon < 95) {
    const before = clean.slice(0, colon).trim();
    return before.toLowerCase() === kindLower ? "" : before;
  }
  const dash = clean.search(/\s[—–-]\s/);
  if (dash > 0 && dash < 95) {
    const before = clean.slice(0, dash).trim();
    if (before.toLowerCase() !== kindLower) return before;
  }
  const sentence = clean.split(/[.!?]/)[0].trim() || clean;
  return sentence.slice(0, 90);
}

export function collectTheorems() {
  const groups = [];
  const seen = new Set();
  let total = 0;

  for (const subject of SUBJECTS) {
    const subjectGroup = {
      subjectId: subject.id,
      subjectName: subject.name,
      accent: subject.accent,
      items: [],
    };

    for (const section of subject.sections) {
      for (const topic of section.topics) {
        const content = TOPIC_CONTENT[topic.id];
        if (!content) continue;

        for (const block of theoryBlocks(content)) {
          let kind = "";
          let title = "";
          let statement = "";
          let conditions = "";
          let formula = "";
          let hasProof = false;

          if (block.t === "theorem" || block.t === "law") {
            kind = block.t === "theorem" ? "Теорема" : "Закон";
            statement = String(block.statement || block.text || "").trim();
            title = String(block.title || "").trim() || fallbackTitle(statement, kind);
            conditions = String(block.conditions || "").trim();
            formula = String(block.formula || "").trim();
            hasProof = Boolean(block.proof);
          } else if (block.t === "p" || block.t === "note") {
            const text = String(block.text || "").trim();
            const match = text.match(KIND_RE);
            if (!match) continue;
            kind = match[1];
            statement = text;
            title = fallbackTitle(text, kind);
            conditions = String(block.conditions || "").trim();
            formula = String(block.formula || "").trim();
          } else {
            continue;
          }

          if (!statement) continue;

          const key = `${topic.id}|${kind}|${statement}`;
          if (seen.has(key)) continue;
          seen.add(key);

          subjectGroup.items.push({
            kind,
            title,
            statement,
            conditions,
            formula,
            hasProof,
            topicId: topic.id,
            topicName: topic.name,
            sectionId: section.id,
            sectionName: section.name,
            subjectId: subject.id,
            subjectName: subject.name,
            accent: subject.accent,
          });
          total += 1;
        }
      }
    }

    if (subjectGroup.items.length) groups.push(subjectGroup);
  }

  return { total, groups };
}

/* --- Глоссарий ------------------------------------------------- */

export function collectGlossary() {
  const map = new Map();

  for (const { subject, section, topic } of getAllTopics()) {
    const content = TOPIC_CONTENT[topic.id];
    if (!content) continue;
    for (const block of contentBlocks(content)) {
      if (block.t !== "definition") continue;
      const term = String(block.term || block.title || "").trim();
      const definition = String(block.text || block.definition || "").trim();
      if (!term || !definition) continue;
      map.set(term.toLowerCase(), {
        term,
        definition,
        topicId: topic.id,
        topicName: topic.name,
        sectionName: section.name,
        subjectId: subject.id,
        subjectName: subject.name,
        accent: subject.accent,
        auto: true,
      });
    }
  }

  for (const item of CURATED_GLOSSARY) {
    const key = String(item.term || "").toLowerCase();
    if (!key || map.has(key)) continue;
    const meta = getTopic(item.topicId);
    map.set(key, {
      term: item.term,
      definition: item.definition,
      topicId: item.topicId,
      topicName: meta ? meta.topic.name : item.topicId,
      sectionName: meta ? meta.section.name : "",
      subjectId: meta ? meta.subject.id : "",
      subjectName: meta ? meta.subject.name : "",
      accent: meta ? meta.subject.accent : "accent-math",
      auto: false,
    });
  }

  const items = [...map.values()].sort((a, b) => a.term.localeCompare(b.term, "ru"));
  return { total: items.length, items };
}

/* --- Сводные счётчики для «О проекте» и главной --------------- */

export function projectStats() {
  const all = getAllTopics();
  const formulas = collectFormulas();
  const theorems = collectTheorems();
  const glossary = collectGlossary();

  let topicsWithContent = 0;
  let problems = 0;
  let cards = 0;
  let examples = 0;

  for (const { topic } of all) {
    const content = TOPIC_CONTENT[topic.id];
    if (!content) continue;
    topicsWithContent += 1;
    problems += (content.problems || []).length;
    cards += (content.cards || []).length;
    examples += (content.examples || []).length;
  }

  return {
    subjects: SUBJECTS.length,
    sections: SUBJECTS.reduce((n, s) => n + s.sections.length, 0),
    topics: all.length,
    topicsWithContent,
    formulas: formulas.total,
    problems,
    cards,
    examples,
    theorems: theorems.total,
    glossary: glossary.total,
    tables: REFERENCE_TABLES.reduce((n, group) => n + group.tables.length, 0),
  };
}
