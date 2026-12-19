// The Code Server key's launcher: the mod a key opens with `mod.open:coder-code-server`.
//
// A key can only open a mod by its name, so this small mod exists to be opened. It hands the
// press to the Coder mod beside it (mods/coder), which does the work in a copy of its own, and
// goes away. It runs no program and decides nothing about workspaces.
import { View, div } from "gpui-kit";
import { appHome, closeOverlay, notify, openOverlay, props, readTextFile } from "herdr";
import { coderModProblem, launcherNotice } from "./model.js";

// 2 by 2, never smaller: a size of 1 or less is a share of the app's window. A window, not a
// popup, so that it takes no keyboard and a click beside it doesn't end the press. It has no
// key and is not kept, so nothing remembers it or opens it again.
const PRESS = { mod: "coder", props: { role: "code-server" }, kind: "window", width: 2, height: 2, frame: "none", at: { x: 0, y: 0 } };

export default class CodeServerKey extends View {
  init(_props, cx) {
    const overlay = (props() ?? {}).overlay;
    // Only a press of the key opens this as an overlay. The app's check, or a layout that docks it, does nothing.
    if (typeof overlay !== "string") return;
    cx.spawn(async () => {
      try {
        // The app opens an empty overlay for a mod that isn't there, and an older Coder mod
        // would open its panel: look before opening.
        let problem;
        try {
          problem = coderModProblem(await readTextFile(`${appHome()}/mods/coder/mod.json`));
          if (problem === null) openOverlay(PRESS);
        } catch (_error) {
          problem = "missing";
        }
        if (problem !== null) notify(launcherNotice(problem));
      } catch (_error) {
        // The notice itself failed: nothing is left to say it with.
      } finally {
        closeOverlay(overlay);
      }
    });
  }

  render() {
    return div();
  }
}
