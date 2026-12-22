# Coder workspaces

A small window that opens with Cmd+Shift+C anywhere in the Herdr app and lists your Coder workspaces, drawn the way Coder's own dashboard draws them: one row each, with its state as a colored dot and word, its template, when it will stop by itself and the ports forwarded to it. From the keyboard you start, stop, extend, update, forward a port to, or open VS Code or Code Server on the highlighted workspace, and Esc closes the window. A second key, Cmd+Alt+E, pressed in a pane on a workspace, opens its Code Server in the browser in that pane's folder. A small Coder button at the bottom of the app's window, and "Coder workspaces" in the command palette, open the same window for someone who doesn't know the key. This is an independent, community-made mod. It isn't made by, affiliated with, or endorsed by Coder.

![Coder workspaces](preview.png)

This file is the brief: another agent with an empty folder can build the mod from it. The files beside it (`mods/coder/`, `mods/coder-code-server/`, `mods/coder-button/` and `keys.json`) are one build of the brief. If they don't work on your Herdr, build the mod again from what follows.

## What you see

**The window.** 480 px wide (a running row's seven buttons need 435 px on one line, and the line is the window less 32 px), drawn by the app as a movable window with the mod's content in it, and 10 px rounded corners. It is as tall as its content, up to the end of the list (see below), and it reopens where it was left, including after a restart if it was open at quit. It takes the keyboard when it opens; while it has it, its 1 px outline is `accent`, otherwise `border`. It is built from the components of Coder's own dashboard: its status dot, badges, outline buttons, keycaps and avatars.

**Colors** come from `theme()` only, so the window follows light and dark and the person's theme. A *tint* is a theme color made partly transparent: `#rrggbb` gains an alpha byte, and a `#rrggbbaa` color has its own alpha scaled. Words are `foreground` or `muted`, never `dim`, which is too faint on some themes. Coder's five status kinds are these theme colors, each at 4.5:1 or more on `popover` in Herdr's dark and light themes:

| Kind | Color | Used for |
|---|---|---|
| success | `ansi2` (green) | running |
| pending | `ansi6` (sky) | starting, queued; the `Outdated` badge |
| inactive | `muted` (grey) | stopping, canceling, stopped, canceled, any state the mod doesn't know; notes |
| warning | `working` (orange) | deleting; an unhealthy running workspace; a stop under 10 minutes |
| failed | `blocked` (red) | failed; failures; `Out of date` |

**The header**: 14 px padding at the sides and 12 px above and below, and a 1 px `border` line under it. On the left is a 30 px tile (7 px radius, 1 px `border`, `raised` fill) holding the mod's mark (`icons/coder.svg`, 16 px, `foreground`). Then, 10 px later, two lines:
- *First line*, 8 px gaps:
  - `Coder` in 14 px semibold `foreground`, taking the free width;
  - `updated HH:MM` (12 px `muted`, 24-hour clock, the time of the last good refresh);
  - an `Out of date` badge (failed) when the latest refresh failed;
  - the Refresh button, an outline button (see Buttons) holding `icons/refresh.svg` and the keycap `R`. While a refresh is under way, its icon turns once every 900 ms;
  - an `Esc` keycap.
- *Second line*, under the whole first line: the deployment's host, `·` and the signed-in user, in 12 px medium `muted`. The host truncates, and the user is at most 150 px wide. If Coder lists but can't say who is signed in, this line says `Couldn't read who is signed in` in `blocked`.

**The list**, under the header. It stops growing at 672 px, about six rows with buttons, and scrolls from there. Each workspace is a row with 14 px padding at the sides and 12 px above and below, 10 px between its lines, and a 1 px `border` line under it. The selected row has the `selected` background, and a row under the pointer the `hover` background. The row's first part has three pieces, 12 px apart and top-aligned:
- **The avatar**: a 32 px square (6 px radius, 1 px `border`, `raised` fill), with the first two characters of the template's name in capitals, in 12 px medium `muted`: `BA` for Base Template. A workspace whose template has no name uses its own name. This is Coder's avatar for a template without an icon.
- **The name and template**: the workspace's name in 14 px semibold `foreground`, truncating, followed by its badges, 6 px apart. Under it, 3 px down, the template's name in 12 px medium `muted`, then one port badge per forward.
- **The state**, in a column 170 px wide at the row's right, so the dots line up from row to row: the status dot, 8 px, then the state's word in 13 px medium in its kind's color. Under the word, indented 22 px, is the state's detail in 12 px medium `muted`, or in the warning kind when it is a warning. It truncates, and pointing at it shows the whole detail.

**The status dot**: a 14 px circle of its kind's color at 22% (the ring), with a 6 px circle of the color itself at its center. While work is in progress it pulses: its opacity swings from 35% to 100% and back every 1.2 s.

**Badges**: 18 px tall, with 6 px padding at the sides, a 6 px radius, a 1 px border of their kind's color at 40%, a fill at 12%, and 11 px medium text in the color. The badges are `Outdated` (pending), `Unhealthy` (warning) and `Out of date` (failed).

**Port badges**: `icons/port.svg` (12 px) and the local port, in `accent`, on a `raised` fill with a `border` outline, with `hover` under the pointer. A port badge is at 60% while its forward is starting.

**Buttons**: under the name, indented 44 px to line up with it, 6 px apart on one line. There is one per action, each an outline button:
- 28 px tall, with a 6 px radius, a 1 px `border`, no fill, and `hover` under the pointer;
- holding the action's icon (14 px, `foreground`), or the text `+1h`, then its key as a keycap;
- naming itself when pointed at: `Start workspace`, `Stop workspace`, `Open in VS Code`, `Open Code Server`, `Add an hour before it stops`, `Forward a port`, `Update to the template's new version`, `Open in the Coder dashboard`, `Open the build log`.

A *keycap* is 16 px tall and at least 16 wide, with 4 px padding at the sides, a 4 px radius, a `selected` fill and 11 px medium `muted` text.

**A question** replaces a row's buttons while it is open: the question in 13 px `foreground`, then the confirm button and `Cancel`, 8 px apart, each with its label and a keycap (`Enter`, `Esc`).
- Stop's confirm is *destructive*: a 1 px `blocked` border, a fill of `blocked` at 15%, and `foreground` semibold text.
- Update's is *primary*: a `solid` fill with `solid_foreground` semibold text, and its keycap on `solid_foreground` at 16%.
- Cancel is an outline button.

**The port box** replaces the buttons too:
- the line `Forward port`;
- a 30 px input (6 px radius, 1 px `input` border, `background`, 13 px text), filled with `3000` and selected;
- a primary `Forward` + `Enter`, and `Cancel` + `Esc`.

When what was typed can't be used, `Enter a port (3000) or local:workspace (8080:3000).` shows in `blocked`, and the input's border turns `blocked`.

**A message**, under a row (indented 44 px) or across the window, is an alert box. The box has a 6 px radius, 10 px padding at the sides and 8 px above and below, a 1 px border of its kind's color at 35%, and a fill at 10%. In it:
- a 14 px icon: `icons/alert.svg` in `blocked` for a failure, `icons/info.svg` in `muted` for a note;
- the text in 12 px, `blocked` for a failure and `foreground` for a note, with any link after it in `accent`;
- a 20 px control holding `icons/x.svg` that dismisses it.

**The whole window** can instead show one of these:
- **Before the first list**: centered, `icons/spinner.svg` (16 px, `muted`) turning once every 900 ms, and `Loading workspaces…` in 13 px `muted`.
- **A problem**: a 32 px tile, `blocked` at 12%, holding `icons/alert.svg` in `blocked`. Beside it:
  - the message in 14 px semibold `foreground`: `The Coder command-line tool isn't installed.`, `Not signed in to Coder.` or `Can't reach <host>.`;
  - the reason and the next step in 12 px `muted`: `Run coder login <url> in a terminal, then press R.`, or `Check your connection or VPN, then press R to retry.`;
  - a `Retry` button (outline, the refresh icon, `Retry`, the keycap `R`), with `Install ↗` beside it when the tool is missing.

  When a problem comes with an earlier list, the list stays under it, at half opacity and with no buttons.
- **No workspaces**: centered, a 32 px neutral tile with the mark, `No workspaces yet.` in 13 px `muted`, and `Open the dashboard ↗`.

**The button.** A strip 28 px tall across the bottom of the app's window, filled with `chrome`. At its left, one control: the mod's mark (`coder.svg`, 14 px, in the text color) and `Coder` in the small interface text, `muted`. Under the pointer it gets `hover` behind it and `foreground` text, a pointer cursor, and the tooltip `Coder workspaces (Cmd+Shift+C)`. A screen reader hears `Open Coder workspaces`. It shows nothing else: no count, no state, nothing that moves.

## How it behaves

**The button and the palette.** A click on the button, or choosing `Coder workspaces` in the command palette, does what Cmd+Shift+C does: the window opens, or closes when it is open. The button first looks for the Coder mod; when it isn't there, it opens nothing and posts `Can't open Coder`, `The Coder mod isn't installed beside this one. Install mods/coder again.` (error). The strip does nothing by itself: it runs no program, sets no timer and reads nothing until it is clicked.

**States.** Rows are ordered by state, then by name ignoring case: running and starting first; then queued, stopping, canceling and deleting; then stopped, canceled and failed.

| Status | Dot | Word | Detail | Buttons |
|---|---|---|---|---|
| running | success, still; warning when the workspace says it is unhealthy, with an `Unhealthy` badge | Running | `stops in 7h 42m`, `no auto-stop` or `about to stop`; in the warning kind under 10 minutes; `· at limit` when +1h can't go further | Stop `X`, VS Code `V`, Code Server `C`, +1h `E`, Port… `P`, Update `U`, Open `O` |
| starting | pending, pulsing | Starting… | the time elapsed as `m:ss`, `· queued #N` while queued | none |
| pending, stopping, canceling, deleting | pulsing: pending for queued, inactive for stopping and canceling, warning for deleting | Queued…, Stopping…, Canceling…, Deleting… | the same | none |
| stopped, canceled | inactive, still | Stopped, Canceled | `last built 13d ago` | Start `S`, Update `U`, Open `O` |
| failed | failed, still | Failed | `build #4 · <reason>` | Start `S`, Update `U`, Open `O`, Log `L` |

Update is offered only when the workspace is outdated, +1h only when it can move the stop time later (see below), and Code Server only when the workspace has exactly one Code Server app. An outdated workspace carries the `Outdated` badge. The icons are a triangle for Start, a square for Stop, `<>` for VS Code, a browser window for Code Server, `+1h` as text, two arrows for Port…, a counter-clockwise arrow for Update, a box with an arrow for Open and a page for Log.

**Keys**, while the window has the keyboard. Only exact chords count, so `cmd-s` and `shift-s` do nothing.
- `↑` and `↓` move the selection without wrapping. It starts on the workspace selected last time, if it still exists, otherwise on the first row.
- `S` `X` `V` `C` `E` `P` `U` `O` `L` run that action on the selected row, only if the row offers it. Clicking a button does exactly what its letter does, and clicking a row selects it.
- `R` refreshes. `Enter` confirms the open question, and does nothing with none open. `Esc` cancels the open question, or closes the window when there is none. While the port box is open, typing goes into it and the letters do nothing.
- `Cmd+Shift+C` (a global key) opens the window, or closes it when it is open. `Esc` in the mod's own keys section calls the `coder.close` command.

**Actions.** Each runs on exactly the selected workspace, named `<owner>/<name>`. A workspace whose owner or name breaks Coder's own rule for names (`^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$`) is left out of the list, so no name can reach `coder` as an option.
- *Start* does not wait for the build. *Stop* asks `Stop <name>? Anything running in it ends.` and *Update* on a running workspace asks `Update <name>? It restarts on the new version.`; Enter confirms. Update on a stopped workspace doesn't ask.
- *+1h* moves the automatic stop one hour later, never past the template's limit: if the limit cuts it short, the row says `Extended to the template's limit (stops in …).` It is offered only when the new stop time is later and at least 30 minutes away. It never shortens the day.
- *VS Code* opens VS Code connected to the workspace. *Code Server* opens the workspace's Code Server app in the browser: in the focused pane's folder when that pane is on the row's workspace (the key's steps 1 to 4, 6 and 7 below; the pane is on the row's workspace when step 4's name is the row's; it posts no notice), and otherwise with no folder. *Open* and *Log* open the workspace's page, or the failed build's log, in the browser; only `http` and `https` links are ever opened.
- *Port…* opens the port box. `3000` forwards local 3000 to workspace 3000, and `8080:3000` forwards local 8080 to workspace 3000. Each side is a whole number from 1 to 65535.

**While an action is under way** the row shows its word at once (`Starting…`, `Stopping…`, `Updating…`) with the elapsed time, and no buttons. Its dot looks like the build it started: pending and pulsing for Start and Update, inactive and pulsing for Stop. It settles when the workspace's own state says so. When it ends, a notification says `<name> is running`, `<name> stopped` or `<name> updated`, or `Couldn't start <name>` (and likewise for stop and update) with the reason. After 90 s with no change the row says `No change yet.` with `Check the dashboard ↗`. A failure's reason stays under the row until dismissed.

**Forwards.** A forward is a terminal on this computer, started in the background without moving the person's view, as a tab named `<name> :<local port>` in a space named `Coder`, or, if there is no such space, in the first space on this computer, or in a new space named `Coder` if there is none. It is labelled so the mod can find it again, even after a restart. Its port badge is at 60% for its first 10 seconds, then whole; clicking it brings the tab into view, and closing the tab ends the forward. A forward that stops within 10 seconds failed, and the row says `Port <local>: <reason>`, for example `bind: address already in use`, and removes the terminal.

**Refreshing.** A refresh runs `coder list`. The next one starts 30 s after the last ends, or 3 s after while anything is in progress (a build, an action, a forward starting), and 30 s after a failed one. Only one runs at a time: `R` pressed during one is acknowledged and queues one more for when it ends, and pressing it again adds nothing. Nothing refreshes while the window is closed.

**The Code Server key.** Cmd+Alt+E is a global key: it works with the window open or closed. With the focus in a pane on one of the person's Coder workspaces, it opens that workspace's Code Server in the browser, in that pane's folder. When it works it says nothing. Otherwise one notice says why. It never opens a window of its own, and takes no keyboard.

**One press**, in order. Each step that can't go on ends the press with its notice.

1. *What has the focus*: `focused()`. The machine is the part before the first `/` of the focused terminal's address, or of the pane's id when it holds no terminal; with no `/`, the focus is on this computer. The machine is never the space in view's, since a terminal can be shown from another space.
2. *A shown terminal*: when `focused().shown` names a terminal shown in the pane in place of its own, the machine is that terminal's, and the folder is its own `cwd` as `panes()` lists it, or the press ends with the no-folder notice. (Not tried in the app.) Otherwise:
3. *The folder*: the focused one's own `cwd`, when it is an absolute path. Only when a pane is focused and has none: the folder its tab's agent terminals share, else the one all its tab's terminals share (from `panes()`, counting only terminals on that machine). Never the space's folder, the home folder, or a guess between two.
4. *Which workspace*: `hc machine ls --json` gives the machine's ssh target. A target `coder.<name>` or `<name>.coder` (with or without `user@` and `:port`), the two names `coder config-ssh` writes, is the workspace `<name>`. A machine reached through another one, a temporary one, or any other name is not guessed at.
5. *The workspace and its app*: `coder list --output json`. The workspace is the person's own with that name. It must be running. Its Code Server apps are the apps, on any of its agents, whose slug or display name is `codeserver` once lowercased with everything but letters and digits removed. An app whose slug breaks the rule for names is left out, so a slug can never reach `coder` as an option. There must be exactly one.
6. *The address*: `coder open app --test.open-error <owner/name> <slug>` prints `test.open-error: <url>` and opens nothing. Only an `http` or `https` address is taken.
7. *Open*: the address with `folder=<the folder, percent-encoded>` set in its query (replacing any `folder` it already has, and dropping a `workspace` parameter and any `#…`), opened as a web link.

If step 6 finds that this Coder has no such flag, or prints something that isn't a web address, the press runs `coder open app <owner/name> <slug>` instead, which opens Code Server with no folder, and says so.

**Time.** A press has about 30 s: 5 s for the machines, 12 s for the list, 8 s for the address and 5 s to open. A step that runs out ends the press with the "didn't answer in time" notice.

**One press, one tab.** A press writes the time in the shared key `coder.codeServerKey` before it waits for anything, and clears it when it ends, however it ends. A press that finds a mark under 35 s old does nothing. A mark from the future (a clock that moved back) doesn't count.

**The notices.** `<panel>` is `the panel (Cmd+Shift+C)`. None has an action.

| When | Title | Body | Level |
|---|---|---|---|
| The focus is on this computer | Can't open Code Server here | This pane is on this computer. Press the key in a pane on a Coder workspace. | warning |
| Nothing has the focus | Can't open Code Server here | No pane is in view. Press the key in a pane on a Coder workspace. | warning |
| No folder can be told | Can't open Code Server here | This pane has no folder of its own, and this tab's terminals are in different folders. Press the key in the terminal whose folder you want. | warning |
| The machine's name isn't a workspace's | Can't open Code Server here | Can't tell which Coder workspace "`<machine>`" is. Open Code Server from `<panel>`. | warning |
| No workspace of theirs has the name | Can't open Code Server here | "`<name>`" isn't one of your Coder workspaces. See them in `<panel>`. | warning |
| Not running | Can't open Code Server here | `<owner/name>` isn't running (`<state>`). Start it from `<panel>`. | warning |
| No Code Server app | Can't open Code Server here | `<owner/name>` has no Code Server app. See its apps on the dashboard: press O on its row in `<panel>`. | warning |
| Several | Can't open Code Server here | `<owner/name>` has more than one Code Server app (`<agent>: <slug>, …`). Open the one you want from the dashboard: press O on its row in `<panel>`. | warning |
| Opened with no folder | Code Server opened without the folder | This Coder can't give Code Server's address, so it opened without the folder: `<folder>` | warning |
| Out of time | Couldn't open Code Server | Coder didn't answer in time, so Code Server didn't open. Press the key again. | error |
| Coder's own problem | Couldn't open Code Server | The window's words for a missing tool, being signed out or an unreachable deployment, each ending `then press the key again.`; otherwise Coder's own last line. | error |

## Built from

**Three folders.** A key can only open a mod by its name (`mod.open:<name>`, with nothing passed along), and the name `coder` already means "open or close the window". So the second key has a second mod to open, `coder-code-server`, which does one thing: it hands the press to the Coder mod. And a copy of `coder` that a layout shows is the window's content itself, so the strip with the button is a third mod, `coder-button`. All the rules stay in `mods/coder`, and it works without the other two.

**`mods/coder/mod.json`:** `{ "place": "none", "version": "<the release>", "title": "Coder", "overlay": { "kind": "popup", "width": 2, "height": 2, "frame": "none" }, "palette": [{ "title": "Coder workspaces", "command": "mod.open", "args": { "name": "coder" }, "words": "coder workspace dashboard code server vscode" }] }`. The `palette` entry is an app command with its arguments, so it needs no copy of the mod on show and is found on every layout. One mod, three roles, told apart by `props()`:
- *The launcher*, an overlay copy with no `role`: the 2×2 frameless popup that the shortcut `mod.open:coder` opens. It either closes the window named in the shared key `coder.window`, or opens the window with `openOverlay({ mod: "coder", props: { role: "panel" }, kind: "window", key: "coder", keep: true, width: 480 })`. It then closes itself with `closeOverlay`.
- *The panel*, `role: "panel"`, or any copy that isn't an overlay: the window.
- *One press of the Code Server key*, `role: "code-server"`: it draws nothing, runs the press above, posts its notice and closes itself, whatever happened.

An overlay copy with any other role closes itself at once.

**`mods/coder-code-server/`:** `mod.json` is `{ "place": "none", "version": "<the same release>", "title": "Coder: Code Server here", "overlay": { "kind": "popup", "width": 2, "height": 2, "frame": "none" } }`. Its `main.js` does nothing unless it was opened as an overlay. Then it reads `<appHome()>/mods/coder/mod.json` with `readTextFile`:
- when the file is missing or isn't JSON, it posts `Can't open Code Server here`, `The Coder mod isn't installed beside this one. Install mods/coder again.` (error);
- when its version is below 1.2.0, `The Coder mod beside this one is older than 1.2.0. Update mods/coder, then press the key again.` (error), since an older Coder mod would take the copy for its own launcher and open the window;
- otherwise it calls `openOverlay({ mod: "coder", props: { role: "code-server" }, kind: "window", width: 2, height: 2, frame: "none", at: { x: 0, y: 0 } })`, with no `key` and no `keep`.

It then closes itself. That rule is in its own `model.js`, which imports nothing.

**`mods/coder-button/`:** four files: `mod.json`, `main.js`, `model.js` and `coder.svg` (the same mark as `mods/coder/icons/coder.svg`). `mod.json` is `{ "place": "bottom", "size": 28, "version": "<the same release>", "title": "Coder button" }`, with no overlay. `place` makes the app dock one copy, a block 28 px tall across the window, into the layout on show. `main.js` draws the strip and, on a click, reads `<appHome()>/mods/coder/mod.json` with `readTextFile`:
- when the file is missing, can't be read or isn't a JSON object, it posts the notice above with `notify`;
- otherwise it calls `run("mod.open", { name: "coder" })`, whatever the Coder mod's version, since every version has the window.

A click never throws. The rule and the words are in `model.js`, which imports nothing. The folder never calls `exec`, `hc`, `openOverlay` or a timer.

**`keys.json`:** `{ "global": { "cmd-shift-c": "mod.open:coder", "cmd-alt-e": "mod.open:coder-code-server" }, "mod:coder": { "escape": "coder.close" } }`.

**Files**, plain JavaScript modules, no dependencies:
- `model.js` imports nothing and never reads the clock (callers pass `now`). It decides everything: reading `coder list --output json` into workspaces, their rows, which actions each state offers, the countdowns and ages, the +1h rule, how a refresh is scheduled, how an action settles, how a typed port is read, every command's arguments, every link, every sentence above, each row's status kind and whether its dot moves, and its avatar's two characters.
- `coder.js` makes every call to the outside: the `coder` tool through `exec` (30 s limit), `hc` for forwards, `open` or `xdg-open` for links, and the app's `tab.rename`, `space.rename` and `pane.focus` commands through `run`.
- `look.js` imports nothing either. It holds the look's rules: the theme color of each status kind (`TONES`), how much each tinted part takes (`TINT`), `tint(color, alpha)`, each action's icon and name (`ACTION_LOOK`), and which kind of button confirms each question (`PROMPT_LOOK`).
- `ui.js` builds the elements from what `model.js` and `look.js` decided, with `gpui-kit` and `gpui-base`, in Coder's components. It decides nothing.
- `key.js` puts one press of the Code Server key in order, from `model.js`'s rules and `coder.js`'s calls. It never throws: every way a press can end is an outcome that `model.js` puts into words.
- `main.js` is the `View` class: the three roles, the window's state, the refresh timer, the keys and the wiring.

**From `herdr`:** `exec`, `hc`, `home`, `run`, `window`, `closeOverlay`, `openOverlay`, `notify`, `props`, `shared`, `setShared`, `nextCommand` (it answers `close` and `refresh`), `spaces`, `terminals`, `theme`, and for the key `focused` and `panes`. The second folder uses `appHome`, `readTextFile`, `openOverlay`, `closeOverlay`, `notify` and `props`.

**Programs it runs**, each with its arguments as separate values and never through a shell:

| To | Command |
|---|---|
| List workspaces | `coder list --output json` |
| Know where you are signed in | `coder whoami --output json` |
| Start | `coder start --no-wait <owner/name>` |
| Stop | `coder stop -y <owner/name>` |
| Update | `coder update --use-parameter-defaults <owner/name>` |
| +1h | `coder schedule extend <owner/name> <N>m` |
| VS Code | `coder open vscode <owner/name>` |
| Code Server, from a row | `coder open app <owner/name> <slug>` |
| The key: the pane's machine | `hc machine ls --json` |
| The key: Code Server's address | `coder open app --test.open-error <owner/name> <slug>` |
| Forward | `hc run --bg --json --no-parent --no-notify --cwd <home> --label herdr.space=<id> --label herdr.tab=<id> --label coder.forward=<owner/name>@<L>:<R> -- /usr/bin/env coder port-forward <owner/name> --tcp <L>:<R> --disable-autostart`, then `hc get`, `hc read` and `hc rm` |
| Open a link | `open <url>` on macOS, `xdg-open <url>` elsewhere |

**Icons:** 14 SVGs of the mod's own in `icons/`, each 16 by 16 with `fill="none"`, `stroke="currentColor"` and a 1.5 stroke with round ends and joins, so they are drawn in the text color:

| File | Shape | Used for |
|---|---|---|
| `coder.svg` | a rounded rectangle (`x=2 y=3 width=12 height=10 rx=2`) with a `>` prompt and an underscore | the mark |
| `refresh.svg` | a three-quarter circle with an arrowhead, clockwise | Refresh, Retry |
| `rotate.svg` | the same, counter-clockwise | Update |
| `play.svg` | a triangle | Start |
| `square.svg` | a rounded square | Stop |
| `code.svg` | `<` and `>` | VS Code |
| `browser.svg` | a rounded rectangle with a line under its top edge, and `<` and `>` below the line | Code Server |
| `port.svg` | two opposite arrows | Port… and port badges |
| `external.svg` | a box with an arrow leaving its corner | Open |
| `file.svg` | a page with a folded corner and two lines | Log |
| `alert.svg` | a circle with `!` | failures |
| `info.svg` | a circle with `i` | notes |
| `x.svg` | two crossed strokes | dismissing a message |
| `spinner.svg` | a three-quarter arc around the center | loading |

## Watch out

- **`exec` is limited to 30 s and 8 MiB of output.** A command that takes longer ends as `pending`, not as a failure: the workspace's own build says how it went. Start, Stop and Update never wait for the build.
- **Port forwards run on this computer**, through herdr-core, with `--disable-autostart`, so a forward can never start a stopped workspace. They are never given `--on`, so no command runs on another machine.
- **`hc run` starts a template instead of a program** when its first word names one. That is why the forward runs `/usr/bin/env coder …` and not a bare `coder`: a person's `hc` template called `coder` must never take its place.
- **The folder names are wired in**: `coder` into the keys (`mod.open:coder`, `mod:coder`), the `coder.close` command and the icon paths (`mods/coder/icons/...`), and into the second folder, which opens the mod `coder` and reads `mods/coder/mod.json`; `coder-code-server` into its key; `coder-button` into its icon's path (`mods/coder-button/coder.svg`). A copy under another name won't work.
- **`place` docks only into a layout of their own.** Seen on Herdr 0.1.20: with a layout the app ships (`main` and the others it brings) on show, a new folder with `"place": "bottom"` is not docked, not even after a restart. As soon as a layout that is the person's own is shown (a clone is enough), the app adds a block for it, full width and 28 px tall, with an id the app makes up; several such strips stack. That is why the palette entry exists: it is the way in on a shipped layout.
- **`"place": "bottom"` is always a new full-width row** at the end of the layout, never a place inside a row that is already there. A person with a status row will want the button in it: the block can be moved among that row's children, 78 px wide, and the strip is drawn to look right there too (it fills its block with `chrome` and keeps its button at the left). Say so where you tell the person about the button.
- **A docked block outlives its folder.** `layout.hide` and `layout.show` with the block's id hide and show the strip. Deleting the folder leaves the block in the layout, and `herdr-app status` then reports an error for it: tell the person to hide or delete the block when they remove the mod.
- **A docked copy gets no props** (`props()` is null), and nothing tells it which layout it is in. The strip needs neither.
- **An overlay size of 1 or less is a share of the app's window**, so `width: 1, height: 1` is an overlay over the whole window. Invisible, it takes every click, and the app looks frozen. The smallest overlay is 2 by 2, and none of the small ones is kept (`keep`) or given a `key`, so the app never opens one again by itself.
- **A popup closes on a click beside it, and its calls are cancelled.** So the copy that does a press's work is a `window`, which also takes no keyboard: the person's pane keeps the focus while the press runs.
- **`openOverlay` for a mod that isn't installed doesn't throw.** It leaves an empty overlay, with the error only in `herdr-app status`. Look for the other mod's `mod.json` before opening it.
- **A notice's click can't open a web page**: a notice's action is one of the app's commands. So the key's notices have no action, and say in words where to go.
- **`hc` has no time limit of its own.** The key races `hc machine ls` against `exec("sleep", …)` to keep its 5 s.
- **`--test.open-error` is not in Coder's help** (it was there in Coder 2.40.1). A release may drop it; the key then opens Code Server with no folder and says so, and never guesses the address from the workspace's name.
- **Refreshing is 30 s while nothing changes and 3 s while something does**, one read at a time. Anything faster redraws the whole app window for nothing.
- **Escape arrives twice**: once at the mod's key handler and once as the `coder.close` command. A press that has cancelled a question must not also close the window; ignore the second delivery for about 200 ms.
- **Focus.** Calling `focus()` in `init` alone doesn't give the window the keyboard, because the element isn't drawn yet. Ask again about 250 ms later.
- **Never act on a key with a modifier**, and never run a command through a shell. A workspace name is data, not a command.
- **Nothing is stored or sent**: no token, no web API, and no file read or written but the Coder mod's own `mod.json`, which the second and third folders read. Use only `theme()` colors, or tints of them, and only the mod's own icons. Template icons would have to be fetched from the deployment, so every template gets the two-letter avatar instead.
- **Animate natively.** The pulse is `.loop("opacity", { from: 0.35, to: 1, period: 1200 })` and the spinners are `svg(…).spin(900)`. Never use a timer that redraws: every redraw repaints the whole app window.
- **The mod's engine has no `Intl`**, so the avatar counts code points, not graphemes.
- **Some theme colors already have an alpha** (`border`, `hover`, `selected`). A tint scales the alpha they have; it doesn't add a second one.
- **The state column has a fixed width** (170 px). Sized by its text, the dots would sit at a different place in each row.

## Done when

- `herdr-app check` passes on each of the three folders.
- On a layout of the person's own, the strip is at the bottom of the window with the mark and `Coder`; a click opens the window and a second click closes it. With no pane open and the window closed, the strip starts no program.
- `Coder workspaces` is found in the command palette on a shipped layout, with `mods/coder-button` absent, and opens the window.
- With `mods/coder-button` absent, everything else here still holds.
- Cmd+Alt+E in a pane on a running workspace opens Code Server in the browser in that pane's folder, a folder with a space in its name included, and no overlay is left open (`herdr-app status`).
- Cmd+Alt+E in a pane on this computer says `This pane is on this computer.` and opens nothing.
- `C` on a running workspace's row opens Code Server: in the focused pane's folder when that pane is on that workspace, with no folder when the focus is anywhere else.
- Cmd+Shift+C opens the window, and Esc closes it.
- The list matches `coder list` for the person's own workspaces, with the right word, dot and buttons for each state, and the dots lined up in one column.
- In the app's light theme, every word is still readable.
- `O` on a workspace opens its page in the browser.
- `R` refreshes, and the `updated` time changes.
- Stop and Update on a running workspace ask first, and Esc cancels the question.
- The port box forwards a port: a port badge appears on the row, and closing its tab ends the forward.
- With `coder` signed out, the window says `Not signed in to Coder.` and what to run.
