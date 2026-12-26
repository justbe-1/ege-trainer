/* ============================================================
   Поиск: по темам, разделам, формулам и терминам.
   ============================================================ */

import { SUBJECTS, getTopic } from "../data/registry.js";
import { TOPIC_CONTENT } from "../data/content/index.js";

export function buildSearchIndex() {
  const index = [];

  for (const subject of SUBJECTS) {
    index.push({
      type: "subject",
      text: subject.name,
      snippet: subject.name,
      href: `#/catalog/${subject.id}`,
      label: "Предмет",
    });
    for (const section of subject.sections) {
      index.push({
        type: "section",
        text: section.name,
        snippet: section.name,
        href: `#/catalog/${subject.id}/${section.id}`,
        label: `${subject.name} · Раздел`,
      });
      for (const topic of section.topics) {
        index.push({
          type: "topic",
          text: topic.name,
          snippet: topic.name,
          href: `#/topic/${topic.id}`,
          label: `${section.name} · Тема`,
        });
      }
    }
  }

  const pushBlocks = (blocks, kind, href, topicName) => {
    for (const b of blocks || []) {
      const raw = b.latex || b.text || "";
      if (!raw) continue;
      index.push({
        type: kind,
        text: raw,
        snippet: b.latex ? `\\(${b.latex}\\)` : b.text,
        href,
        label: topicName,
      });
    }
  };

  for (const content of Object.values(TOPIC_CONTENT)) {
    const meta = getTopic(content.id);
    const topicName = meta ? meta.topic.name : content.id;
    const href = `#/topic/${content.id}`;

    pushBlocks(content.theory, "formula", href, topicName);
    if (content.simpler) pushBlocks(content.simpler.blocks, "formula", href, topicName);

    for (const p of content.problems || []) {
      index.push({ type: "problem", text: p.statement, snippet: p.statement, href, label: topicName });
      for (const h of p.hints || []) {
        index.push({ type: "problem", text: h, snippet: h, href, label: topicName });
      }
      pushBlocks(p.solution, "formula", href, topicName);
    }
    for (const c of content.cards || []) {
      index.push({ type: "card", text: c.front, snippet: c.front, href, label: topicName });
      index.push({ type: "card", text: c.back, snippet: c.back, href, label: topicName });
    }
  }

  return index;
}

export function search(query, index, limit = 30) {
  const q = String(query || "").toLowerCase().trim();
  if (!q) return [];
  return index.filter((item) => item.text.toLowerCase().includes(q)).slice(0, limit);
}
