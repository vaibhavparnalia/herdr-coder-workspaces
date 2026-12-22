// The Coder button: a thin strip docked at the bottom of the window, with one button that opens
// the Coder panel, or closes it when it is open. The same as the panel's key, for the mouse.
//
// It runs no program, reads no workspace, keeps no state and sets no clock: a click asks the
// app to open the Coder mod beside it (mods/coder), and that is all. The Coder mod works
// without this folder.
import { View, div, svg } from "gpui-kit";
import { appHome, notify, readTextFile, run, theme } from "herdr";
import { LABEL, PANEL, TOOLTIP, coderModMissing, missingNotice } from "./model.js";

export default class CoderButton extends View {
  init(_props, _cx) {}

  /** One click: the panel toggles, or a notice says the Coder mod isn't there. Never throws. */
  click(cx) {
    cx.spawn(async () => {
      try {
        // The app opens an empty window for a mod that isn't there: look before opening.
        let missing;
        try {
          missing = coderModMissing(await readTextFile(`${appHome()}/mods/coder/mod.json`));
        } catch (_error) {
          missing = true;
        }
        if (missing) notify(missingNotice());
        else run("mod.open", PANEL);
      } catch (_error) {
        // The command or the notice itself failed: nothing is left to say it with.
      }
    });
  }

  render() {
    const t = theme();
    return div()
      .size_full()
      .flex()
      .items_center()
      .px_2()
      .bg(t.chrome)
      .child(
        div()
          .id("coder-button")
          .flex()
          .items_center()
          .gap_1p5()
          .px_2()
          .h_5()
          .rounded_md()
          .cursor_pointer()
          .text_color(t.muted)
          .hover((s) => s.bg(t.hover).text_color(t.foreground))
          .tooltip(TOOLTIP)
          .accessibility_label("Open Coder workspaces")
          .on_click((_event, cx) => this.click(cx))
          .child(svg("mods/coder-button/coder.svg").size_3p5().flex_none())
          .child(div().text_xs().child(LABEL)),
      );
  }
}
