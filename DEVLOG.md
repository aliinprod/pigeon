# Devlog

Format per day: **Did / Broke / Next**, plus numbers and a screenshot when there is one.

## Day 0 — 2026-11-22
- **Did:** Named the project Pigeon, picked the logo, wrote the plan, set up the repo, the bot team (Atlas, Anvil, Canvas, Proof) and the rules.
- **Broke:** Nothing yet.
- **Next:** Day 1: Rust workspace, iroh connection, fetch one file from the CLI, CI on macOS + Windows.

## Day 1 — 2026-11-22
- **Did:** Rust workspace on iroh 1.5.0. `pigeon-agent share <dir>` prints a ticket, `pigeon get <ticket> <file>` fetches it with resume and SHA-256 check. 100 MiB in ~1.4 s locally, hash match. CI on macOS + Windows.
- **Broke:** The verifier bot found that a stranger could make the agent hold 16 MiB per connection before logging in. Fixed with a 256-byte hello limit and a 10 s handshake timeout, plus a test that failed before the fix.
- **Next:** Day 2: run agent and CLI on two different networks through the relay; start pairing.

## Day 2 — 2026-11-23
- **Did:** Cross-network CI test (agent on a cloud Mac, client on a cloud Windows box), downloadable binaries for macOS + Windows, `--relay-only` flag, route shown after every transfer, no silent overwrite.
- **Broke:** iroh's free public relay is slow: 2 MiB took 75 s (~30 KB/s). Direct connections: ~180 MB/s. The verifier also caught two injection-style bugs (workflow inputs in bash arithmetic, unsafe output file names on Windows) and fixed them with tests.
- **Result (CI, cloud Mac → cloud Windows, two networks):** 10 MiB direct in 0.87 s (12 MB/s), relay-only 1 MiB in 22.6 s (0.046 MB/s). Both SHA-256 match.
- **Next:** First real test: agent on the office Mac, fetch from home.

## Day 3 — 2026-11-23
- **Did:** Coming-soon site live at https://flypigeon.pages.dev (EN/UZ/RU, FAQ). New bots: Plume (web design) and Warden (security). Security foundation: threat model, 28 requirements, pairing design, cargo-deny + gitleaks in CI, all actions pinned to SHAs, 9 property tests.
- **Broke:** Warden found the Day-1 ticket is effectively a password with no expiry (fix: week-2 pairing) and fixed 5 small issues; Proof caught Warden's own filter mangling Persian names and emoji.
- **Next:** Agent on the real office Mac, fetch from home; then pairing. Decide on our own relay after seeing whether the office allows a direct path.

## Day 5 — 2026-11-24
- **Did:** First real test of pairing, both directions, office Mac ↔ home Windows PC on two networks (Mac binaries from run 45233355571; Windows built locally from f273292). No ticket anywhere: invite link + 4-word code, then `ls`/`get` with no secret on the command line.
- **Office Mac → home PC:** paired first try; 50 MiB in 3.06 s (17.2 MB/s, direct), SHA-256 OK. No-overwrite worked (`big-test (1).bin`).
- **Home PC → office Mac:** paired first try; 50 MiB in 68.6 s (0.77 MB/s, direct), SHA-256 OK. Still direct, so the limit is most likely the home connection's upload speed, not Pigeon (not measured separately yet).
- **Keychain:** no macOS prompt on first start or during pairing.
- **Found:** each machine uses two different keys for its two roles (Mac: agent `pudlfeb6`, client `h2233blt`; PC: agent `fijzhrns`, client `pqnvbqnt`). The owner approved "one name and one key per computer" for the app, so this needs a change (Anvil, reviewed by Warden).
- **Also shipped:** agent office at flypigeon.pages.dev/office/ behind a login (401 checked live), site app screenshots, promo video v1, Linux CI + binaries, app design v2 (one app, Share + Get).
- **Next:** one key per computer; measure home upload speed to confirm the 0.77 MB/s cause; desktop app (Tauri) starts.

## Day 6 — 2026-11-24 (evening)
- **Did:** Home upload measured (Cloudflare speed test): 1.06 MB/s up, 25.5 MB/s down, so the 0.77 MB/s home → Mac transfer used ~72% of the link; Pigeon is not the bottleneck. One key per computer (PR #14), with migration that keeps existing pairings working through the old client key until re-paired. Office auto-update from GitHub (PR #12).
- **Broke:** GitHub Actions stopped: the private repo used up its free minutes (macOS minutes count 10x). Warden audited the whole history (no live secrets; the old 4-digit office password hash was cracked in 6 ms and is now burned), then the owner made the repo public (PR #15) and the main ruleset, secret scanning, push protection, Dependabot and fork-PR approval were turned on. New 16-character office login, hashes only in Cloudflare.
- **Also:** Windows Credential Manager sometimes reports a stored key as missing under heavy parallel writes (~2,900 of 3,000 reads in a stress test); Pigeon now re-reads and fails closed instead of making a new identity.
- **Next:** desktop app.

## Day 7 — 2026-11-25
- **Did:** Relay design (PR #18): self-hosted iroh-relay on a small VPS (~USD 7–8/month) or n0 Pro (USD 19/month). **Decision: no paid services for now; stay on the free public relay.** AI team playbook (PR #17). Home PC migrated to one key (`fijzhrns`) with the old client key kept for the Office Mac; the Mac migration is still to be tested.
- **Desktop app part 1 (PR #19):** Tauri 2, one process and one iroh endpoint for both roles (closes R14 for the app). Share, pair, devices, browse, get with progress, tray. Two instances on one PC: 184 MB at ~41 MB/s, every SHA-256 matched.
- **Broke:** Proof rejected PR #19 after merge (resume race on one `.part`; second launch showed "couldn't start"). Warden found a medium issue: a file named with U+202E shows `.exe` as `.pdf`, and Open would run it.
- **Next:** fix both.

## Day 8 — 2026-11-26 to 2026-12-01
- **Did:** Core file safety (PR #21): invisible Unicode stripped from names, Mark of the Web / macOS quarantine on every download, never overwrite (no-replace rename, exclusive `.part`), SHA-256 required. App fixes (PR #22, #23): single instance, resume race fixed, risky files (exe, bat, lnk, …) are never opened (Show in folder only), "SHA-256 verified" is always true. App supply-chain policy and IPC surface test (PR #20).
- **Seen:** Windows Defender blocks any file whose name contains U+202E outright.
- **Next:** unsigned installers (Windows, macOS, Linux), then the first real app test between the office Mac and the home PC.
