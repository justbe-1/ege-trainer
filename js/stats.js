/* ============================================================
   Статистика: общая точность, слабые темы, серия дней подряд,
   активность по дням, точность по разделам.
   ============================================================ */

import { getAllTopics } from "../data/registry.js";
import { getTopicProgress, localDateString, addDays } from "./state.js";

/* Общая точность по всем темам. */
export function overallStats(progress) {
  let attempts = 0;
  let solved = 0;
  let solvedSelf = 0;
  for (const { topic } of getAllTopics()) {
    const p = getTopicProgress(progress, topic.id);
    attempts += p.attempts;
    solved += p.solved;
    solvedSelf += p.solvedSelf;
  }
  return {
    attempts,
    solved,
    solvedSelf,
    accuracy: attempts ? solved / attempts : 0,
  };
}

/* Серия дней подряд (текущая и лучшая). */
export function getStreakInfo(progress) {
  const days = progress.streaks.days || {};
  const dates = Object.keys(days).sort();

  let best = 0;
  let run = 0;
  let prev = null;
  for (const d of dates) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    if (run > best) best = run;
    prev = d;
  }

  let current = 0;
  let cursor = localDateString(new Date());
  if (!days[cursor]) cursor = addDays(cursor, -1);
  while (days[cursor]) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  return { current, best };
}

/* Слабые темы: низкая точность при достаточном числе попыток,
   либо статус «повторить». */
export function weakTopics(progress, limit = 8) {
  const rows = [];
  for (const { subject, section, topic } of getAllTopics()) {
    const p = getTopicProgress(progress, topic.id);
    if (p.attempts > 0) {
      rows.push({
        subject,
        section,
        topic,
        attempts: p.attempts,
        solved: p.solved,
        accuracy: p.solved / p.attempts,
        status: p.status,
      });
    } else if (p.status === "review") {
      rows.push({
        subject,
        section,
        topic,
        attempts: 0,
        solved: 0,
        accuracy: 0,
        status: p.status,
      });
    }
  }
  rows.sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);
  return rows.slice(0, limit);
}

/* Точность по разделам (только разделы с попытками). */
export function sectionAccuracy(progress) {
  const map = new Map();
  for (const { subject, section, topic } of getAllTopics()) {
    const p = getTopicProgress(progress, topic.id);
    if (p.attempts === 0) continue;
    let row = map.get(section.id);
    if (!row) {
      row = { subject, section, attempts: 0, solved: 0 };
      map.set(section.id, row);
    }
    row.attempts += p.attempts;
    row.solved += p.solved;
  }
  const rows = [...map.values()].map((r) => ({
    subject: r.subject,
    section: r.section,
    attempts: r.attempts,
    solved: r.solved,
    accuracy: r.attempts ? r.solved / r.attempts : 0,
  }));
  rows.sort((a, b) => b.attempts - a.attempts);
  return rows;
}

/* Активность за последние N дней (для графика). */
export function activityLastDays(progress, days = 30) {
  const dayCounts = progress.streaks.days || {};
  const result = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    const key = localDateString(d);
    result.push({ date: key, count: dayCounts[key] || 0 });
  }
  return result;
}
