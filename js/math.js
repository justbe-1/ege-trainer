/* ============================================================
   Модуль формул: рендеринг LaTeX через KaTeX (auto-render).
   Формулы в контенте пишутся в \( ... \) (в тексте) и $$ ... $$
   (выводная, блоком).
   ============================================================ */

const DELIMITERS = [
  { left: "$$", right: "$$", display: true },
  { left: "\\[", right: "\\]", display: true },
  { left: "\\(", right: "\\)", display: false },
];

export function isMathReady() {
  return (
    typeof window.katex !== "undefined" &&
    typeof window.renderMathInElement === "function"
  );
}

export function typesetMath(root) {
  if (!root || !isMathReady()) return;
  try {
    window.renderMathInElement(root, {
      delimiters: DELIMITERS,
      throwOnError: false,
      errorColor: "#d3455b",
    });
  } catch {
    /* молча: контент останется исходным текстом */
  }
}
