/* ============================================================
   Состояние приложения: прогресс и настройки.
   Всё хранится в localStorage. Схема описана в docs/data-schema.md
   ============================================================ */

const PROGRESS_KEY = "eg.progress.v1";
const SETTINGS_KEY = "eg.settings.v1";

/* --- Прогресс --------------------------------------------------- */

export function defaultTopicProgress() {
  return {
    status: "not-started", // not-started | studying | learned | review
    strength: 0, // 0..5 — насколько уверенно усвоено
    lastStudied: null, // ISO-строка даты или null
    firstStudied: null, // ISO-строка или null
    attempts: 0, // всего попыток решения задач
    solved: 0, // решено верно (любым способом)
    solvedSelf: 0, // решено самостоятельно
    solvedHint: 0, // решено с подсказкой
    failed: 0, // не смог решить
    review: {
      // Лейтнер (Этап 3)
      level: 0, // 0 = ещё не в очереди
      nextReview: null, // ISO-дата ближайшего повторения
    },
  };
}

export function defaultProgress() {
  return {
    version: 1,
    topics: {}, // topicId -> topicProgress
    cards: {}, // cardId -> { level, nextReview, lastReviewed } (Лейтнер)
    lastTopic: null, // topicId последней открытой темы
    topicOfTheDay: { date: null, topicId: null },
    streaks: {
      current: 0,
      best: 0,
      lastActiveDate: null, // 'YYYY-MM-DD'
      days: {}, // 'YYYY-MM-DD' -> количество решённых задач
    },
    examResults: [], // результаты режима «Экзамен» (Этап 4)
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    // Слияние с дефолтами, чтобы старые записи не ломали новые поля.
    return { ...defaultProgress(), ...parsed };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function getTopicProgress(progress, topicId) {
  return progress.topics[topicId] || defaultTopicProgress();
}

export function updateTopic(progress, topicId, patch) {
  const current = getTopicProgress(progress, topicId);
  progress.topics[topicId] = { ...current, ...patch };
  return progress.topics[topicId];
}

export function setTopicStatus(progress, topicId, status) {
  const now = new Date().toISOString();
  const current = getTopicProgress(progress, topicId);
  const patch = { status, lastStudied: now };
  if (current.firstStudied === null) patch.firstStudied = now;
  return updateTopic(progress, topicId, patch);
}

/* --- Настройки -------------------------------------------------- */

export function defaultSettings() {
  return {
    theme: "light", // light | dark
    fontSize: "normal", // small | normal | large | xlarge
  };
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings();
    return { ...defaultSettings(), ...JSON.parse(raw) };
  } catch {
    return defaultSettings();
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

/* --- Статистика по предмету ------------------------------------- */

export function subjectStats(progress, subject) {
  let total = 0;
  let learned = 0;
  for (const section of subject.sections) {
    for (const topic of section.topics) {
      total += 1;
      const p = getTopicProgress(progress, topic.id);
      if (p.status === "learned") learned += 1;
    }
  }
  return { total, learned, ratio: total ? learned / total : 0 };
}

/* --- «Продолжить с места остановки» ----------------------------- */

export function getContinueTarget(progress, allTopics) {
  const { lastTopic } = progress;
  if (lastTopic && allTopics.some((t) => t.topic.id === lastTopic)) {
    return lastTopic;
  }
  return allTopics.length ? allTopics[0].topic.id : null;
}

/* --- «Тема дня» --------------------------------------------------
   Приоритет: слабым (низкий strength) и давно не повторявшимся.
   Детерминированно для текущего дня: одна и та же тема в течение дня.
   ----------------------------------------------------------------- */
export function getTopicOfTheDay(progress, allTopics) {
  const today = localDateString(new Date());
  if (progress.topicOfTheDay.date === today && progress.topicOfTheDay.topicId) {
    return progress.topicOfTheDay.topicId;
  }

  const withMeta = allTopics.map(({ subject, section, topic }) => ({
    topicId: topic.id,
    status: getTopicProgress(progress, topic.id).status,
    strength: getTopicProgress(progress, topic.id).strength,
    lastStudied: getTopicProgress(progress, topic.id).lastStudied,
  }));

  // Приоритет статуса: повторить > изучаю > не начато > изучено
  const statusPriority = { review: 0, studying: 1, "not-started": 2, learned: 3 };
  const candidates = withMeta
    .filter((t) => t.status !== "learned")
    .sort((a, b) => {
      const sp = statusPriority[a.status] - statusPriority[b.status];
      if (sp !== 0) return sp;
      const sa = a.strength - b.strength;
      if (sa !== 0) return sa;
      const la = a.lastStudied ? Date.parse(a.lastStudied) : 0;
      const lb = b.lastStudied ? Date.parse(b.lastStudied) : 0;
      return la - lb;
    });

  const pool = candidates.length ? candidates : withMeta;
  const dayIndex = dayOfYear(new Date()) % pool.length;
  const topicId = pool[dayIndex].topicId;

  progress.topicOfTheDay = { date: today, topicId };
  saveProgress(progress);
  return topicId;
}

/* --- Утилиты дат ------------------------------------------------ */

export function localDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return localDateString(d);
}

export function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

/* --- Тренажёр: запись попытки ------------------------------------ */

export function recordAttempt(progress, topicId, outcome) {
  // outcome: "self" | "hint" | "failed"
  const t = getTopicProgress(progress, topicId);
  const patch = { attempts: t.attempts + 1 };
  if (outcome === "self") {
    patch.solved = t.solved + 1;
    patch.solvedSelf = t.solvedSelf + 1;
  } else if (outcome === "hint") {
    patch.solved = t.solved + 1;
    patch.solvedHint = t.solvedHint + 1;
  } else {
    patch.failed = t.failed + 1;
  }
  updateTopic(progress, topicId, patch);

  // ежедневная активность (для статистики на Этапе 4)
  const today = localDateString(new Date());
  progress.streaks.days[today] = (progress.streaks.days[today] || 0) + 1;

  return patch;
}

/* --- Режим «Экзамен»: запись результата --------------------------- */

export function recordExamResult(progress, result) {
  progress.examResults = progress.examResults || [];
  progress.examResults.push(result);
  if (progress.examResults.length > 50) {
    progress.examResults = progress.examResults.slice(-50);
  }
}

/* --- Экспорт / импорт --------------------------------------------- */

export function exportProgress() {
  return JSON.stringify(
    {
      app: "eg-trainer",
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: loadProgress(),
    },
    null,
    2
  );
}

export function importProgress(jsonString) {
  let parsed;
  try {
    parsed = JSON.parse(jsonString);
  } catch {
    throw new Error("Файл не является корректным JSON.");
  }
  const progress = parsed && typeof parsed === "object" && parsed.progress ? parsed.progress : parsed;
  if (!progress || typeof progress !== "object" || !progress.topics) {
    throw new Error("Похоже, это не файл прогресса ЕГЭ Тренажёра.");
  }
  saveProgress({ ...defaultProgress(), ...progress });
  return loadProgress();
}
