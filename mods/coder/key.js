// One press of the Code Server key, step by step: read what has the focus, find its workspace
// and its Code Server app, ask Coder for the address, and open it with the pane's folder.
//
// Every rule is in model.js and every call in coder.js; this file only puts them in order. Each
// step that can't go on ends the press with an outcome, which model.js's `keyNotice` puts into
// words. Everything runs on this computer: nothing is run on the workspace or typed into a pane.
import { focused, panes } from "herdr";
import { KEY_BUDGET_MS, codeServerOf, pressTarget, withFolder, workspaceNameOf } from "./model.js";
import { appLink, listWorkspaces, machineTarget, openCodeServer, openUrl } from "./coder.js";

const TOO_LONG = { kind: "tooLong" };
// A call that ran out of its time ends the press as "too long"; any other failure is a problem.
const failed = (problem, message) => (problem === "timeout" ? TOO_LONG : { kind: "problem", problem, message });

async function press() {
  const target = pressTarget({ focused: focused(), panes: panes() });
  if (target.kind !== "ok") return { kind: target.kind };

  const machine = await machineTarget(target.machine);
  if (!machine.ok) return failed(machine.problem, machine.message);
  const name = workspaceNameOf(machine.target);
  if (name === null) return { kind: "unknownMachine", machine: target.machine };

  const listed = await listWorkspaces(new Date(), { timeout: KEY_BUDGET_MS.list });
  if (!listed.ok) return failed(listed.problem, listed.message);
  const app = codeServerOf(listed.workspaces, name);
  if (app.kind !== "ok") return app;

  const address = await appLink(app.ref, app.slug);
  if (address.problem) return failed(address.problem, address.message);
  if (address.noLink) {
    // This Coder tool can't say where Code Server is: let it open the app itself, with no folder.
    const bare = await openCodeServer(app.ref, app.slug, { timeout: KEY_BUDGET_MS.open });
    if (bare.ok) return { kind: "openedBare", folder: target.folder };
    return bare.tooLong ? TOO_LONG : failed("other", bare.error);
  }

  const opened = await openUrl(withFolder(address.link, target.folder), { timeout: KEY_BUDGET_MS.open });
  if (opened.ok) return { kind: "opened" };
  return opened.tooLong ? TOO_LONG : failed("other", opened.message);
}

/**
 * Handles one press and says how it ended (data-model: "Press outcome"). Never throws: an error
 * inside any step comes back as a problem, so the caller can always say something and close.
 */
export async function pressKey() {
  try {
    return await press();
  } catch (error) {
    return failed("other", String(error?.message ?? error));
  }
}
