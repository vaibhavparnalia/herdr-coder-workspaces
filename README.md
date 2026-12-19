# Coder workspaces for the Herdr app

A mod for the [Herdr](https://herdr.dev) desktop app that lists your [Coder](https://coder.com) workspaces and lets you work on them from the keyboard, without opening the Coder dashboard. Press **Cmd+Shift+C** anywhere in the app: a small window opens with every workspace and its state, and **Esc** closes it. Press **Cmd+Alt+E** in a pane on a workspace, and its Code Server opens in your browser, in that pane's folder.

![Coder workspaces in the Herdr app](preview.png)

This is an independent, community-made mod. It isn't made by, affiliated with, or endorsed by Coder.

## What it does

For each workspace the window shows its state (running, starting, stopping, stopped, failed…), its template, whether it is outdated, when it will stop by itself, and the forwarded ports. It refreshes by itself: every 30 seconds, and every 3 seconds while something is changing. It draws them the way Coder's own dashboard does: each state as a colored dot and word, a two-letter template avatar, and icon buttons with their keys, in your Herdr theme's colors, light or dark.

| Key | Action | Offered when |
|---|---|---|
| `S` | **Start** | stopped, failed or canceled |
| `X` | **Stop** (asks first) | running |
| `V` | **VS Code**, connected to the workspace | running |
| `C` | **Code Server** in the browser, with no folder | running, with exactly one Code Server app |
| `E` | **+1h**: the automatic stop moves one hour later, never earlier, and never past the template's limit | running with an automatic stop, and room to move it |
| `P` | **Port…**: forward a port to this computer (asks which: `3000`, or `8080:3000` for local:workspace) | running |
| `U` | **Update** to the template's new version (asks first on a running workspace, because it restarts) | outdated |
| `O` | **Open** the workspace's page in the browser | whenever the row has buttons |
| `L` | **Build log** of a failed build, in the browser | failed |
| `R` | Refresh | always |
| `↑` `↓` | Move the selection | always |
| `Enter` / `Esc` | Confirm / cancel the question that is open; `Esc` with none open closes the window | |

Every button shows its key, and a click does exactly what the key does. A workspace with an action under way shows what is happening (`Starting…`, `Stopping…`, `Updating…`) and no buttons until it settles or fails. When Coder can't be reached, isn't signed in, or isn't installed, the window says so in plain words and what to do next, and keeps the last list on screen, dimmed, when it has one.

Port forwards run as a tab in a space on this computer (one named "Coder" if you have it, otherwise your first), started in the background without moving your view. The row shows a port badge for each, with its port (`3000`); selecting it brings the tab into view, and closing the tab ends the forward.

## Code Server in the pane's folder

**Cmd+Alt+E** works anywhere in the app, with the panel open or closed. With the focus in a pane on one of your Coder workspaces, it opens that workspace's Code Server in your browser, already in the pane's folder: any folder, a git worktree or one with spaces in its name included. When it works it says nothing, and the browser comes forward. A second press while the first is still working does nothing, so one press opens one tab.

**The folder is the focused pane's own, or nothing opens.** It is the focused terminal's folder. When the focus is on a pane with no folder of its own, it is the folder that the tab's agents share, or else the one all the tab's terminals share. The key never opens the space's folder, your home folder, or a guess between two.

**Which workspace** comes from the machine the pane is on, as the app knows it (`hc machine ls`): a machine reached at `coder.<name>` or `<name>.coder`, the two names `coder config-ssh` writes, is your workspace `<name>`. Any other machine is not guessed at.

**Code Server** is the workspace's app whose slug or name is "code server", with capitals and punctuation ignored (`code-server`, `Code Server`). The key and the `C` button need exactly one.

When the key can't do it, a notice says why:

| When | The notice says |
|---|---|
| The focus is on this computer | This pane is on this computer. Press the key in a pane on a Coder workspace. |
| Nothing has the focus | No pane is in view. Press the key in a pane on a Coder workspace. |
| The folder can't be told | This pane has no folder of its own, and this tab's terminals are in different folders. Press the key in the terminal whose folder you want. |
| The machine isn't named as a Coder workspace | Can't tell which Coder workspace "`<machine>`" is. Open Code Server from the panel (Cmd+Shift+C). |
| No workspace of yours has that name | "`<name>`" isn't one of your Coder workspaces. See them in the panel (Cmd+Shift+C). |
| The workspace isn't running | `<owner/name>` isn't running (stopped). Start it from the panel (Cmd+Shift+C). |
| It has no Code Server app | `<owner/name>` has no Code Server app. See its apps on the dashboard: press O on its row in the panel (Cmd+Shift+C). |
| It has several | `<owner/name>` has more than one Code Server app (`<agent>: <app>`, …). Open the one you want from the dashboard: press O on its row in the panel (Cmd+Shift+C). |
| Coder can't give the app's address | Code Server opened without the folder. This Coder can't give Code Server's address, so it opened without the folder: `<folder>` |
| Coder or the app didn't answer in time (a press has 30 seconds in all, and each step its share) | Coder didn't answer in time, so Code Server didn't open. Press the key again. |
| Coder isn't installed, is signed out or can't be reached | The panel's words, ending "then press the key again." Signed out, it says "Run coder login in a terminal", without your deployment's address, which the key doesn't ask for. |

Two more come from the key's own small folder, when the Coder mod beside it is missing or older than 1.2.0: "The Coder mod isn't installed beside this one. Install mods/coder again." and "The Coder mod beside this one is older than 1.2.0. Update mods/coder, then press the key again."

The key never starts a stopped workspace, runs nothing on the workspace and types nothing into your pane.

## What you need

- The Herdr app 0.1.12 or later, on macOS. Linux is best effort.
- The `coder` command-line tool, version 2.37 or later, signed in with `coder login <your deployment>`.
- VS Code with Coder's extension, for `V`.
- For Code Server: a workspace whose template has a Code Server app, and a browser signed in to your Coder.

## Install

Three ways. Whichever you use, the mod runs programs on your computer (it lists what in "What it runs"), so read that first.

1. **Through your Herdr agent**, with the line on the mod's page at herdr.dev. Tell it:

   ```
   Read ~/.config/herdr-app/AGENTS.md, then add this mod: herdr.dev/mods/vaibhavparnalia/herdr-coder-workspaces
   ```

   The agent tells you that the mod runs programs, then copies both folders, `mods/coder` into `~/.config/herdr-app/mods/coder` and `mods/coder-code-server` into `~/.config/herdr-app/mods/coder-code-server`, merges `keys.json` into your keys, and runs `herdr-app check` on each.

2. **Through a mod manager** that lists mods with the `herdr-mod` topic: find the mod in its marketplace, review it (it flags that the mod runs programs), and install. The manager can then show when an update is out. Check afterwards that `~/.config/herdr-app/mods/` has both `coder` and `coder-code-server`: a manager that brings only `coder` gives you the panel, and Cmd+Alt+E does nothing until you copy the second folder by hand.

3. **By hand**: copy `mods/coder` from this repository to `~/.config/herdr-app/mods/coder` and `mods/coder-code-server` to `~/.config/herdr-app/mods/coder-code-server`, and merge `keys.json` into `~/.config/herdr-app/keys.json`, keeping what is already there:

   ```json
   {
     "global": {
       "cmd-shift-c": "mod.open:coder",
       "cmd-alt-e": "mod.open:coder-code-server"
     },
     "mod:coder": { "escape": "coder.close" }
   }
   ```

   If `cmd-shift-c` or `cmd-alt-e` is already yours, pick another chord for it. Then check both folders:

   ```sh
   herdr-app check ~/.config/herdr-app/mods/coder
   herdr-app check ~/.config/herdr-app/mods/coder-code-server
   ```

## The folders must keep their names

The keys (`mod.open:coder`, `mod:coder`, `mod.open:coder-code-server`), the `coder.close` command and the icon paths all use the names `coder` and `coder-code-server`, and the second folder looks for the first by its name. So the folders have to be `~/.config/herdr-app/mods/coder` and `~/.config/herdr-app/mods/coder-code-server`.

Why two: a key can only open a mod by its name, so Cmd+Alt+E needs a mod of its own to open. `coder-code-server` is that mod. It hands the press to the Coder mod and closes.

If you already have another mod named `coder` or `coder-code-server`, move it aside first: an agent that finds the name taken installs the new copy under another name, which doesn't work, and a mod manager refuses to install.

## Updating

Watch this repository's releases on GitHub (Watch → Custom → Releases). Each release's notes say what changed, whether the key bindings changed, and whether the mod runs anything new.

Then ask your agent to update it: replace `~/.config/herdr-app/mods/coder` and `~/.config/herdr-app/mods/coder-code-server` with the release's two folders, rather than adding second copies; merge `keys.json` again only if the notes say it changed; and run `herdr-app check` on each folder. Each folder's `mod.json` says which version you have, and the two always match.

Coming from 1.1.0 or earlier, `coder-code-server` is new: copy it in, and merge `keys.json` for its key. If only one of the two is updated, the panel still works. Cmd+Alt+E then either does nothing (the second folder isn't there) or says that the Coder mod is older than 1.2.0 (the first wasn't replaced).

A mod manager updates the copies it installed, in place.

## What it runs

Everything the mod does goes through the `coder` tool on **this computer**, under your own sign-in, plus a few Herdr calls. Nothing else.

| To | It runs |
|---|---|
| List workspaces | `coder list --output json` |
| Know where you are signed in | `coder whoami --output json` |
| Start | `coder start --no-wait <owner/name>` |
| Stop | `coder stop -y <owner/name>` (after asking you) |
| Update | `coder update --use-parameter-defaults <owner/name>` |
| +1h | `coder schedule extend <owner/name> <N>m` |
| VS Code | `coder open vscode <owner/name>` |
| Code Server, from a row | `coder open app <owner/name> <app>` |
| Code Server, from the key | `hc machine ls --json` (which machine the pane is on), `coder list --output json`, then `coder open app --test.open-error <owner/name> <app>`, which prints the app's address and opens nothing. The mod adds `?folder=<the pane's folder>` and opens that as a page. |
| Forward a port | `hc run --bg … -- /usr/bin/env coder port-forward <owner/name> --tcp <L>:<R> --disable-autostart` (herdr-core, as a terminal on this computer; `/usr/bin/env` so that an `hc` template named `coder` can't run in its place), then `hc get`, `hc read` and `hc rm` for a forward that fails |
| Open a page | `open <url>` (macOS) or `xdg-open <url>` (Linux), only for a web link |
| Herdr | `tab.rename`, `space.rename` and `pane.focus` for forward tabs; a notification when an action ends |

Workspaces are always named `<owner>/<name>`. A workspace whose owner or name breaks Coder's own naming rule (letters and digits, in groups joined by single hyphens) can't come from a genuine Coder server, and is left out, so no name can reach `coder` as an option. A start never answers a question for you: if Coder needs an answer, the start fails and the row says why.

`--test.open-error` is a flag Coder's help doesn't list (checked on Coder 2.40.1). If a Coder release drops it, the key opens Code Server with `coder open app <owner/name> <app>`, without the folder, and says so.

The `coder-code-server` folder runs no program. It reads one file, `~/.config/herdr-app/mods/coder/mod.json`, to see that the Coder mod is there and is 1.2.0 or later.

Not checked: a Code Server app that isn't on an address of its own (a path under your deployment's address), and a mod manager's install of the two folders.

## What it never does

- It never reads, stores or sends your credentials, and never calls Coder's web API: it only runs the `coder` tool, which has your sign-in.
- It never runs anything on another machine: no command is given a machine to run on, and a forward is always a terminal on this computer. The Code Server key reads the focused pane's machine and folder from the app, and nothing from the workspace.
- It only ever opens web links (`http` or `https`) in your browser. VS Code is opened by `coder` itself, when you press `V`.
- It never starts a stopped workspace by itself: Start is a button you press, port forwards are started with `--disable-autostart`, and the Code Server key and button are only for a running workspace.
- It never stops, restarts or updates a running workspace without asking first.
- It never acts on a key combined with Cmd, Ctrl, Alt or Shift: `cmd-s` does not press Start.
- It does no work while closed, and while open it refreshes one read at a time, never piling them up.

## Remove

```sh
rm -r ~/.config/herdr-app/mods/coder ~/.config/herdr-app/mods/coder-code-server
```

and delete the three lines above from `~/.config/herdr-app/keys.json`.

## Security

If you find a security problem, please report it privately with GitHub's "Report a vulnerability" at https://github.com/vaibhavparnalia/herdr-coder-workspaces/security/advisories/new, not in an issue. A fix ships as a new release.

## Licence

MIT, with the copyright held by the author. See [LICENSE](LICENSE).
