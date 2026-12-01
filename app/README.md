# Pigeon app (Tauri 2), part 1

One app per computer, both roles: **Share** (folders this computer lets paired
devices get, read-only) and **Get** (computers this one can get files from).
Design: [`design/`](design/README.md) (v2, approved).

```
app/
  ui/          plain HTML + CSS + JS, no build step, no npm, no network
  src-tauri/   Rust: lib.rs = backend (no Tauri), main.rs = window, tray, IPC
    icons/     app + tray icons, made from brand/logo.webp by make-icons.py
  screenshots/ Windows 11, light + dark, real data (see below)
```

## Install (unsigned test builds)

The [`app-installers` workflow](../../../actions/workflows/app-installers.yml)
builds the installers on every push to `main` that touches `app/` or
`crates/` (and on demand). Open the newest green run, scroll to
**Artifacts** (a free GitHub account is needed to download) and pick:

| Artifact | File inside | For |
|---|---|---|
| `pigeon-app-windows-x64` | `Pigeon_0.1.0_x64-setup.exe` | Windows 10 / 11, 64-bit |
| `pigeon-app-macos-universal` | `Pigeon_0.1.0_universal.dmg` | macOS 11+, Apple Silicon and Intel |
| `pigeon-app-linux-x86_64` | `Pigeon_0.1.0_amd64.AppImage`, `Pigeon_0.1.0_amd64.deb` | 64-bit Linux (glibc 2.35+, e.g. Ubuntu 22.04+) |

Each artifact has a `SHA256SUMS.txt`. Check it before you run anything:
`sha256sum -c SHA256SUMS.txt` (Linux), `shasum -a 256 -c SHA256SUMS.txt`
(macOS), `Get-FileHash .\Pigeon_0.1.0_x64-setup.exe` (Windows, compare by eye).
Artifacts expire after 30 days; these are test builds, not releases.

**These builds are not signed** (no paid Apple or Microsoft certificate yet),
so your OS warns you. That is expected; it does not mean the file was changed
(the SHA-256 check is what tells you that).

- **Windows.** Run the `-setup.exe`. SmartScreen says *"Windows protected
  your PC"*: click **More info**, then **Run anyway**. It installs for your
  user only (no admin prompt) into `%LOCALAPPDATA%\Pigeon` and adds a Start
  menu entry. Uninstall from **Settings > Apps**. WebView2 is part of
  Windows 10/11; if it is missing, the installer fetches it from Microsoft.
- **macOS.** Open the `.dmg` and drag **Pigeon** to **Applications**. The
  first launch says *"Pigeon can't be opened because Apple cannot check it
  for malicious software"* (macOS 15 words it *"Apple could not verify
  Pigeon is free of malware"*). Either right-click (Control-click) Pigeon in
  Applications, choose **Open**, then **Open** again (macOS 14 and older); or
  open **System Settings > Privacy & Security**, scroll down and click **Open
  Anyway** (macOS 15+); or, in Terminal:
  ```sh
  xattr -dr com.apple.quarantine /Applications/Pigeon.app
  ```
  The app is ad-hoc signed (so Apple Silicon runs it) but not notarized.
  Uninstall: drag Pigeon from Applications to the Bin.
- **Linux.** AppImage: `chmod +x Pigeon_0.1.0_amd64.AppImage` (downloads
  lose the executable bit), then run it. Debian / Ubuntu:
  `sudo apt install ./Pigeon_0.1.0_amd64.deb` (pulls in WebKitGTK), then start
  Pigeon from the app menu; remove with `sudo apt remove pigeon`. Linux has no
  tray icon yet: closing the window quits Pigeon.

**Where your key lives.** The first start makes this computer's device key:
macOS login Keychain (service `Pigeon`, account `device-key`), Windows
Credential Manager (generic credential `Pigeon/device-key`), Linux an owner-only file under `~/.config/pigeon/secrets`
(no OS keystore there yet; keep the disk encrypted). Settings and pairings are
in `~/Library/Application Support/Pigeon`, `%APPDATA%\Pigeon` or
`~/.config/pigeon`. Uninstalling the app leaves both, so a reinstall keeps
your pairings; to start over, delete that folder and the key entry.

**The app and the command line share one identity.** `pigeon-agent` / `pigeon`
and the app use the same config folder and the same key, so the app sees the
pairings and shared folders you made on the command line and vice versa. Do
not run `pigeon-agent share` while the app is open: only one program can share
for a computer at a time (both take `share.lock`; the second one says so and
stops). Quit the app (tray / menu bar: **Quit Pigeon**) before you use
`pigeon-agent share`, and stop `pigeon-agent share` before you open the app.

## One endpoint for both roles (R14)

`Backend::start` opens this computer's one identity (`Home::identity`, key in
the OS keystore) and binds **one** iroh endpoint with it. That endpoint runs
the share (an `Agent` with the app's named folders, pairing ALPN only while an
invite is active) and is the one `ls` / `get` / `pair` dial out from. The relay
never sees this computer's ID twice, so getting a file no longer displaces the
share (TH-28 / R14 exit criterion). The app takes `share.lock`, so it refuses
to start next to `pigeon-agent share` (or a second app) for the same config dir.

Proof: `tests/two_backends.rs` runs two complete backends in one process, pairs
them both ways, and gets files in both directions on one endpoint each, with
the other direction's share still answering.

## Run it

```sh
cd app/src-tauri
cargo run                 # debug build, uses your normal config dir
cargo test                # backend unit tests + two-backend e2e (headless)
```

Two instances on one PC (what the screenshots used): give each its own config
dir, download dir and WebView2 profile.

```powershell
$env:PIGEON_HOME="C:\tmp\office\home"; $env:PIGEON_DOWNLOAD_DIR="C:\tmp\office\dl"
$env:WEBVIEW2_USER_DATA_FOLDER="C:\tmp\office\webview"; .\target\debug\pigeon-app.exe
```

With the normal config dir (no `$PIGEON_HOME`) Pigeon is single instance
(`tauri-plugin-single-instance`): launching it again shows the running window.
With `$PIGEON_HOME` set, each instance has its own settings and `share.lock`
keeps two instances on the same settings apart. If `pigeon-agent share` holds
`share.lock`, the app says so in words and quits when its window is closed.

`$PIGEON_DOWNLOAD_DIR` may point at an existing folder, but Pigeon makes it
owner-only (its ACL / mode is replaced), like `Downloads/Pigeon` (SEC-14).

Linux needs `libwebkit2gtk-4.1-dev libgtk-3-dev librsvg2-dev` to build.

## Why plain JS

Five screens' worth of UI does not need a framework, and every npm package is
code someone can change under us. Plain ES2020 with `// @ts-check` JSDoc types:
zero JS dependencies, nothing to audit or update, no bundler, and CI needs no
Node. The IPC goes through `window.__TAURI__.core.invoke` (`withGlobalTauri`),
not `@tauri-apps/api`.

## Security

- **Capabilities** (`src-tauri/capabilities/main.json`): the window may call the
  18 app commands listed in `build.rs` and nothing else. No `core:*`, no shell,
  no fs, no plugin commands. The folder picker and Open / Show in folder run in
  Rust (`tauri-plugin-dialog`, `tauri-plugin-opener` used from Rust only).
- **The webview never sends a local path.** Folders come from the native picker;
  Open / Show in folder take a transfer ID and only work for files this backend
  finished writing. Remote paths go to the core's guard on the other side.
- **Inputs are checked again in Rust**: IDs parsed as endpoint IDs, length caps
  on every string, names cleaned with `identity::clean_name`, shared-folder
  names checked by `agent::check_folder_name`. Text from the other computer is
  passed through `display_safe` and HTML-escaped in the UI.
- **CSP**: `default-src 'self'; script-src 'self'; style-src 'self'; connect-src
  ipc: http://ipc.localhost; object-src 'none'; base-uri 'none'; form-action
  'none'; frame-ancestors 'none'` (no inline styles or handlers anywhere);
  `freezePrototype`. No remote scripts, fonts or trackers (brand fonts are used
  if installed; bundling them is a follow-up).
- **Secrets**: the pairing code is shown only on the sharing computer (it stays
  in the backend until the invite ends). On the getting side the typed code
  goes from the four boxes to `pair_with` and the boxes are cleared; it is not
  stored, logged or sent back. Keys stay in the OS keystore.
- **Downloads** go to `Downloads/Pigeon`, created owner-only (Windows: protected
  DACL, user + SYSTEM; Unix `0700`), never overwrite (`name (1).ext`), resume
  from `.part`, and are SHA-256 checked by the core before the rename.
- **Sharing Pigeon's own config dir** (or a folder containing it) is refused.

## What is in part 1

- First run (Share / Get), My shared folders (native picker, read-only,
  Stop sharing), Pair a device (which way), Invite (link + Copy, 4-word code,
  countdown, tries left, wrong-code warning, used up / expired, cancel), paired
  screens on both sides with fingerprints, Devices (both directions per device,
  Revoke / Forget / Browse), Get: paste link, type code (autocomplete from the
  real EFF list, paste whole code, typo check costs no try), Browse (root
  chips, breadcrumbs, filter, online badge, Get), Transfers (progress, speed,
  Direct / Relay, SHA-256 verified, new-copy note, Open, Show in folder,
  Resume), Settings (rename, fingerprint, download folder, theme).
- Tray (Windows) / menu bar (macOS): status line, Open Pigeon, Quit. Closing
  the window keeps sharing. Linux: window only.

## Not yet (part 2+)

Activity log, search across all folders (Browse filters the current folder),
offline name cache, pause sharing, change download folder, keep awake, open at
login, OS notifications, QR, code signing / notarization, auto-update,
Linux tray, bundled brand fonts,
cancel of a running transfer, the relay tip.

## Screenshots

`screenshots/` (Windows 11, WebView2, two app instances on one PC, real
pairing and transfers; light + dark): welcome, s-folders(-empty), pair-choose,
s-invite(-wrong), s-paired, g-link, g-code(-wrong), g-paired, g-browse(-root),
g-transfers(-progress), devices (get side, and both ways), revoke, settings;
plus `win-window-native-dark.png` (real window frame) and
`win-tray-menu-dark.png` (real tray menu).

`screenshots/win-fix-*` (app fixes 1, light + dark): the changed messages
(already-running, already-used invite, revoked Browse banner, sharing the
folder that holds Pigeon's settings, the "SHA-256 of this copy" label). These
are `app/ui` rendered in headless Edge with a stub in place of Tauri IPC; the
message texts are the backend's (`ALREADY_SHARING`, `friendly_error`).
`screenshots/win-fix2-transfers-risky-*` (app fixes 2, same method): a file
that could run code offers Show in folder only (`RISKY_TO_OPEN`, W-17), every
finished copy says "SHA-256 verified", and a copy that landed as
`report (1).bin` shows that name.
