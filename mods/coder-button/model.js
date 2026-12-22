// The button's one rule and its words. This file imports nothing, so Node can test all of it.

/** What the button says. */
export const LABEL = "Coder";

/** What hovering over it says: what it opens, and the key that does the same. */
export const TOOLTIP = "Coder workspaces (Cmd+Shift+C)";

/** The argument of the app's `mod.open` command that opens the Coder panel, or closes it when open. */
export const PANEL = Object.freeze({ name: "coder" });

/**
 * Whether the Coder mod is missing, from the text of its mod.json (or whatever reading it gave).
 * Any JSON object counts as there, whatever its version: every version of the mod has the panel.
 */
export function coderModMissing(text) {
  if (typeof text !== "string") return true;
  try {
    const data = JSON.parse(text);
    return data === null || typeof data !== "object" || Array.isArray(data);
  } catch (_error) {
    return true;
  }
}

/** The notice for a click when the Coder mod isn't there: what is wrong, and what to do. */
export const missingNotice = () => ({
  title: "Can't open Coder",
  body: "The Coder mod isn't installed beside this one. Install mods/coder again.",
  level: "error",
});
