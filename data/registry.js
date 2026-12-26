/* ============================================================
   Реестр тем (Registry).
   Строится автоматически из карты покрытия data/coverage.js,
   поэтому разделы и темы в приложении всегда совпадают с картой.
   Прогресс пользователя хранится по id темы и при перестройке
   разделов не теряется.
   ============================================================ */

import { COVERAGE } from "./coverage.js";

const SUBJECT_META = {
  math: {
    short: "Математика",
    tagline: "Профильный уровень",
    accent: "accent-math",
  },
  physics: {
    short: "Физика",
    tagline: "Механика, электричество, оптика, квантовая физика",
    accent: "accent-physics",
  },
};

export const SUBJECTS = COVERAGE.map((subject) => {
  const meta = SUBJECT_META[subject.id] || {};
  return {
    id: subject.id,
    name: subject.name,
    short: meta.short || subject.name,
    tagline: meta.tagline || "",
    accent: meta.accent || "accent-math",
    sections: subject.sections.map((section) => ({
      id: section.id,
      name: section.name,
      topics: section.topics.map((topic) => ({ id: topic.id, name: topic.name })),
    })),
  };
});

/* --- Вспомогательные функции ---------------------------------- */

export function getSubject(id) {
  return SUBJECTS.find((s) => s.id === id) || null;
}

export function getSection(sectionId) {
  for (const subject of SUBJECTS) {
    const section = subject.sections.find((s) => s.id === sectionId);
    if (section) return { subject, section };
  }
  return null;
}

export function getTopic(topicId) {
  for (const subject of SUBJECTS) {
    for (const section of subject.sections) {
      const topic = section.topics.find((t) => t.id === topicId);
      if (topic) return { subject, section, topic };
    }
  }
  return null;
}

export function getAllTopics() {
  const list = [];
  for (const subject of SUBJECTS) {
    for (const section of subject.sections) {
      for (const topic of section.topics) {
        list.push({ subject, section, topic });
      }
    }
  }
  return list;
}

export function countTopics(subject) {
  return subject.sections.reduce((n, s) => n + s.topics.length, 0);
}
