(function initFocusEscape() {
  "use strict";

  /**
   * Ctrl+[ かどうかを判定する（日本語キーボード対応）。
   * @param {KeyboardEvent} event
   * @returns {boolean}
   */
  function isFocusEscapeShortcut(event) {
    if (!event || event.defaultPrevented) return false;
    if (!event.ctrlKey || event.altKey || event.metaKey) return false;
    return event.key === "[" || event.code === "BracketLeft";
  }

  /**
   * アクティブ要素を安全に blur する。
   */
  function blurActiveElementSafely() {
    const el = document.activeElement;
    if (!el || typeof el.blur !== "function") return;
    try { el.blur(); } catch (_) {}
  }

  window.addEventListener("keydown", (event) => {
    if (!isFocusEscapeShortcut(event)) return;
    event.preventDefault();
    event.stopPropagation();
    blurActiveElementSafely();
  }, true);
})();
