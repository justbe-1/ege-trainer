/* ============================================================
   Карточки Лейтнера: уровни 1..5, интервалы 1/3/7/14/30 дней,
   ежедневная очередь повторения.
   ============================================================ */

import { TOPIC_CONTENT } from "../data/content/index.js";
import { getTopic } from "../data/registry.js";
import { localDateString, addDays } from "./state.js";

/* Интервалы для уровней 1..5 (в днях). */
export const LEITNER_INTERVALS = [1, 3, 7, 14, 30];

/* Все карточки из заполненных тем. */
export function getAllCards() {
  const cards = [];
  for (const content of Object.values(TOPIC_CONTENT)) {
    const meta = getTopic(content.id);
    if (!meta) continue;
    for (const card of content.cards || []) {
      cards.push({
        ...card,
        topicId: content.id,
        topicName: meta.topic.name,
        subjectName: meta.subject.name,
      });
    }
  }
  return cards;
}

function cardState(progress, cardId) {
  return progress.cards[cardId] || { level: 0, nextReview: null, lastReviewed: null };
}

/* Карточки, которые нужно повторить сегодня. */
export function getDueCards(progress) {
  const today = localDateString(new Date());
  return getAllCards().filter((card) => {
    const st = cardState(progress, card.id);
    if (st.level === 0 && st.nextReview === null) return true; // новая
    return st.nextReview !== null && st.nextReview <= today;
  });
}

export function getCardStats(progress) {
  const all = getAllCards();
  const due = getDueCards(progress).length;
  const seen = all.filter((c) => (progress.cards[c.id] || {}).level > 0).length;
  return { total: all.length, due, seen };
}

/* Фиксирует результат повторения карточки и переносит её на новую дату. */
export function reviewCard(progress, cardId, known) {
  const today = localDateString(new Date());
  const current = cardState(progress, cardId);

  let level;
  let nextReview;
  if (known) {
    level = current.level === 0 ? 1 : Math.min(current.level + 1, 5);
    nextReview = addDays(today, LEITNER_INTERVALS[level - 1]);
  } else {
    level = 1;
    nextReview = addDays(today, 1);
  }

  progress.cards[cardId] = { level, nextReview, lastReviewed: today };
  return progress.cards[cardId];
}
