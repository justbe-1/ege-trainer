/* ============================================================
   Тренажёр: пул задач, выбор случайной задачи, проверка ответа.
   ============================================================ */

import { TOPIC_CONTENT } from "../data/content/index.js";
import { getTopic } from "../data/registry.js";

/* Нормализация ответа: строчные буквы, без пробелов. */
export function normalizeAnswer(value) {
  return String(value ?? "").toLowerCase().replace(/\s+/g, "");
}

/* Превращает LaTeX-ответ в читаемый текст для сообщений. */
export function plainText(value) {
  return String(value ?? "")
    .replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2")
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2")
    .replace(/\\cdot/g, "·")
    .replace(/\\[()[\]]/g, "")
    .replace(/\$/g, "")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* Собирает все задачи из заполненных тем. */
export function getProblemPool() {
  const pool = [];
  for (const content of Object.values(TOPIC_CONTENT)) {
    const meta = getTopic(content.id);
    if (!meta) continue;
    for (const problem of content.problems || []) {
      pool.push({
        ...problem,
        topicId: content.id,
        topicName: meta.topic.name,
        sectionName: meta.section.name,
        subjectName: meta.subject.name,
      });
    }
  }
  return pool;
}

/* Список тем, у которых есть задачи. */
export function topicsWithProblems() {
  const list = [];
  for (const content of Object.values(TOPIC_CONTENT)) {
    if (content.problems && content.problems.length) {
      const meta = getTopic(content.id);
      list.push({
        id: content.id,
        name: meta ? meta.topic.name : content.id,
        count: content.problems.length,
      });
    }
  }
  return list;
}

/* Случайная задача из выбранных тем. */
export function pickProblem(pool, topicIds) {
  let filtered = pool;
  if (topicIds && topicIds.length) {
    filtered = pool.filter((p) => topicIds.includes(p.topicId));
  }
  if (!filtered.length) return null;
  return filtered[Math.floor(Math.random() * filtered.length)];
}

/* Проверка ответа по вариантам problem.check. */
export function checkAnswer(problem, userInput) {
  const normalized = normalizeAnswer(userInput);
  const accepted = (problem.check || []).map(normalizeAnswer);
  if (!accepted.length) {
    return { correct: false, hasCheck: false };
  }
  return { correct: accepted.includes(normalized), hasCheck: true };
}
