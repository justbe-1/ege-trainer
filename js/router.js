/* ============================================================
   Хэш-роутер. Маршруты:
     #/home
     #/catalog, #/catalog/:subject, #/catalog/:subject/:section
     #/topic/:topicId
     #/trainer, #/cards, #/exam, #/stats, #/search
     #/formulas, #/theorems, #/tables, #/glossary, #/about
     #/settings
   ============================================================ */

export function parseHash(hash) {
  const raw = (hash || "#/").replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);

  if (parts.length === 0) return { view: "home", params: {} };

  const [head, ...rest] = parts;

  switch (head) {
    case "home":
      return { view: "home", params: {} };
    case "catalog":
      if (rest.length === 0) return { view: "catalog", params: {} };
      if (rest.length === 1) return { view: "catalog", params: { subjectId: rest[0] } };
      return { view: "catalog", params: { subjectId: rest[0], sectionId: rest[1] } };
    case "topic":
      return { view: "topic", params: { topicId: rest[0] } };
    case "trainer":
    case "cards":
    case "exam":
    case "stats":
    case "search":
    case "formulas":
    case "theorems":
    case "tables":
    case "glossary":
    case "about":
    case "settings":
      return { view: head, params: {} };
    default:
      return { view: "home", params: {} };
  }
}
