// The one rule of the Code Server key's launcher, as a plain function that imports nothing, so
// `node --test` can check it.

// The first version of the Coder mod that knows the code-server role. An older one would take
// the copy this launcher opens for its own panel's shortcut, and open or close the panel.
const NEEDS = [1, 2];

/**
 * Whether the Coder mod beside this one can handle a press, from the text of its `mod.json`:
 * null when it can, `"missing"` when there is no such file or it can't be read as JSON, and
 * `"old"` when its version is below 1.2.0 or it names none.
 */
export function coderModProblem(text) {
  if (typeof text !== "string") return "missing";
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (_error) {
    return "missing";
  }
  const version = parsed !== null && typeof parsed === "object" ? parsed.version : undefined;
  const match = (typeof version === "string" ? version : "").match(/^(\d+)\.(\d+)\.\d+/);
  if (!match) return "old";
  const major = Number(match[1]);
  const minor = Number(match[2]);
  return major > NEEDS[0] || (major === NEEDS[0] && minor >= NEEDS[1]) ? null : "old";
}

/** What the launcher says when it can't hand the press to the Coder mod. */
export function launcherNotice(problem) {
  const body =
    problem === "old"
      ? "The Coder mod beside this one is older than 1.2.0. Update mods/coder, then press the key again."
      : "The Coder mod isn't installed beside this one. Install mods/coder again.";
  return { title: "Can't open Code Server here", body, level: "error" };
}
