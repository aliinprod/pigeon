<p align="center"><img src="brand/logo.webp" width="140" alt="Pigeon logo"></p>

<h1 align="center">Pigeon</h1>
<p align="center"><b>Your files know the way home.</b></p>

Fetch files from your work computer while you're at home. No VPN, no open ports, no cloud copy of your files.

> **Status: early, pre-release, not audited.** Built in public. Builds are **unsigned** test builds from GitHub Actions: your OS will warn about them, and you should check the `SHA256SUMS.txt` that comes with each one. Don't use it for files you can't afford to leak, and follow your employer's rules about moving work files. Security reports: see [SECURITY.md](SECURITY.md).

## How it works
1. **Agent** runs on your work Mac and shares only the folders you choose.
2. **App** on your home PC asks for a file.
3. Both connect *outward* to a relay that introduces them. They talk directly when they can; when a firewall blocks that, the relay forwards encrypted bytes it can't read.

Files stay on the Mac. Only the copy you fetch lands at home.

## Try it
Early builds are unsigned and come from GitHub Actions (download needs a free GitHub account).

### Desktop app (easiest)
Open the newest green run of the [`app-installers` workflow](../../actions/workflows/app-installers.yml) and download from **Artifacts**: **pigeon-app-windows-x64** (`Pigeon_0.1.0_x64-setup.exe`), **pigeon-app-macos-universal** (`Pigeon_0.1.0_universal.dmg`, Apple Silicon + Intel) or **pigeon-app-linux-x86_64** (`.AppImage` and `.deb`). Check the file against the `SHA256SUMS.txt` next to it. The builds are **not signed**, so expect a warning:

- **Windows:** SmartScreen "Windows protected your PC": **More info**, then **Run anyway**. Installs for your user only, no admin needed.
- **macOS:** drag Pigeon to Applications. "Pigeon can't be opened because Apple cannot check it for malicious software": right-click Pigeon, **Open**, **Open** (macOS 14 and older), or **System Settings > Privacy & Security > Open Anyway** (macOS 15+), or in Terminal `xattr -dr com.apple.quarantine /Applications/Pigeon.app`.
- **Linux:** `chmod +x Pigeon_0.1.0_amd64.AppImage` and run it, or `sudo apt install ./Pigeon_0.1.0_amd64.deb`.

Install it on both computers, choose **Share** on the one with the files and **Get** on the other, and pair them with the invite link and 4-word code the app shows. The device key lives in the macOS Keychain, Windows Credential Manager, or (Linux) an owner-only file under `~/.config/pigeon`. **The app and the command-line tools below share one identity** (same key, same pairings), and only one of them can share at a time: quit the app before running `pigeon-agent share`, and stop that before opening the app. Details: [app/README.md](app/README.md#install-unsigned-test-builds).

### Command line
1. **Download** the latest run of the [`binaries` workflow](../../actions/workflows/binaries.yml):
   `pigeon-macos-universal` for a Mac (Apple Silicon + Intel), `pigeon-windows-x64` for a Windows PC, `pigeon-linux-x86_64` for Linux (static build, any distro). Each comes with a `SHA256SUMS.txt`.
2. **On the Mac**, unpack and share a folder:
   ```sh
   tar xzf pigeon-macos-universal.tar.gz && cd pigeon-macos-universal
   # Unsigned binaries: clear the quarantine flag once (or right-click -> Open in Finder).
   xattr -d com.apple.quarantine pigeon-agent pigeon
   ./pigeon-agent share ~/Documents/ForHome
   ```
   Keep it running. The first start creates the Mac's key in your login Keychain (macOS may ask you to allow access; choose "Always Allow"). **One key and one name per computer:** `pigeon-agent` (sharing) and `pigeon` (fetching) use the same one, so each computer has a single fingerprint. See it with `./pigeon-agent whoami` or `./pigeon whoami` (same output), and rename the computer with `whoami --name "Office Mac"`. The first time the *other* program reads the key, macOS may ask again; choose "Always Allow".
3. **Pair the home PC (once).** In a second Mac terminal:
   ```sh
   ./pigeon-agent pair --name "Home PC"
   ```
   It prints an **invite link** (`pigeon-invite-...`, not secret: you may email it to yourself) and a **4-word code** like `otter-plaza-crumb-tulip`. The code is the secret: write it down or take a photo of the screen, never send it. The invite works once, for 12 hours, and dies after 3 wrong codes.
4. **On Windows**, pair with the link and type the code when asked:
   ```powershell
   .\pigeon.exe pair pigeon-invite-... --name "Office Mac"
   ```
   Both sides show each other's fingerprint (`.\pigeon.exe whoami` on the PC prints the one the Mac lists in `./pigeon-agent devices`). From now on no ticket or code is needed: the Mac recognises this PC by its key (kept in Windows Credential Manager).
5. **List and fetch:**
   ```powershell
   .\pigeon.exe ls
   .\pigeon.exe get report.pdf
   ```
   `get` resumes an interrupted download, checks the SHA-256, and never overwrites: if `report.pdf` exists it saves `report (1).pdf` and prints the final path.
   Add `--relay-only` to `ls` or `get` to force the encrypted relay path (slower; for testing). Add `-v` to see the full error details if something fails.

**Lost the PC, or done with it?** On the Mac: `./pigeon-agent devices` lists paired devices and `./pigeon-agent revoke "Home PC"` cuts one off at once (a running agent drops its connections within a second). `./pigeon-agent reset --yes` makes a new key for the Mac (for sharing *and* fetching), retires every old key including one left from an older build, and forgets every pairing. It prints a `pigeon-agent revoke <fingerprint>` command for each old key (run them on the other computers) and lists every agent to pair with again. Restart a running `share` afterwards.

The Day-1 "ticket" is gone: anyone who ever saw one can no longer use it.

### Updating from an older build (two keys per computer)
Builds before this change gave each program its own key, so each computer showed two fingerprints. The first run of the new build (either program) merges them, once, and prints what it did:
- The **sharing key stays** and becomes the computer's one key: every device paired with this computer's `share` keeps working, nothing to do.
- Agents this computer fetches from were paired with the old fetching key, so `pigeon` **keeps using that old key for exactly those agents**. `pigeon agents` marks them (`paired with this computer's old key ...`). Nothing breaks.
- To finish (when convenient), pair each marked agent again: `pigeon-agent pair` on that computer, `pigeon pair <LINK>` here. `pigeon` then switches to the one key, deletes the old key once no agent needs it, and prints the `pigeon-agent revoke <old fingerprint>` command to remove the old entry on the agent.

Nothing is deleted before the new key is stored and checked, and running the migration again changes nothing.

**Known limit (command line only):** while `pigeon ls`/`get` runs on a computer that also runs `pigeon-agent share`, the relay sends that computer's traffic to the newer program, so the other computer cannot reach this one's share *through the relay* for as long as that command runs (direct connections are not affected). `pigeon` prints a one-line note when this applies. The desktop app will run both roles in one program.

### Any direction, any OS
The steps above are the main case (office Mac shares, home PC fetches), but every build has both programs: **any machine can run `pigeon-agent share` and any machine can run `pigeon get`**. For example, to share a folder from a **Windows** PC and fetch from a **Mac**:

```powershell
# Windows (the sharing side): keep share running, pair from a second window
.\pigeon-agent.exe share C:\Users\me\Documents\ForMac
.\pigeon-agent.exe pair --name "MacBook"
```
```sh
# Mac (the fetching side)
./pigeon pair pigeon-invite-... --name "Home PC"   # type the 4-word code
./pigeon ls
./pigeon get notes.txt
```

### Linux
```sh
tar xzf pigeon-linux-x86_64.tar.gz && cd pigeon-linux-x86_64
./pigeon-agent share ~/ForHome        # share from Linux, or:
./pigeon pair pigeon-invite-...       # fetch on Linux from a paired agent
```
Linux has no OS keystore support yet: the device key is stored as an owner-only file (`0600`, in a `0700` folder) under `~/.config/pigeon` (or `$XDG_CONFIG_HOME/pigeon`). Anyone who can read your home directory as you, or as root, can copy that key, so keep the machine's disk encrypted.

## Roadmap
See [ROADMAP.md](ROADMAP.md). Daily progress: [DEVLOG.md](DEVLOG.md).
