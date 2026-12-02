# Pigeon: growth, startup verdict, monetization

Author: Compass (growth and business strategy). Date: 2026-12-02. Status: research and recommendations only; every money, publishing and pricing decision belongs to the owner.

All sources were read on 2026-12-02 unless stated otherwise. Numbers marked **(est.)** are Compass estimates with the math shown. Third-party price aggregators often disagree; where they do, both figures are given and the official page should be checked before quoting a price in public.

---

## Is this a good idea, and is there real demand? (plain answer for the owner)

**Short answer:** Yes, people really do need to move files between their own computers. Millions use free tools for it every month. Far fewer people are looking for exactly what Pigeon does (going back later and taking a file from your other computer without having sent it first), and that narrower need is still **unproven**. Pigeon is a sensible thing to build and can win a few hundred to a few thousand real users. It is not yet proven that people will come back every week, and nothing yet shows people would pay. **Confidence: medium** that we can gather users. **Low** that we can earn money from them, until the test below says otherwise.

### Evidence that the need is real

| Signal | Number | Source (read 2026-12-02) |
|---|---|---|
| LocalSend (free file sending on the same Wi-Fi) | 101,932 GitHub stars; 1,000,000+ Google Play installs (4.2★, 9,865 ratings); the developer claims 8M+ downloads | [GitHub](https://github.com/localsend/localsend); [AndroidRank](https://www.androidrank.org/application/localsend_transfer_files/org.localsend.localsend_app); [App Store](https://apps.apple.com/app/id1661733229) |
| Hacker News keeps upvoting "move a file from one computer to another" tools | LocalSend 923 points / 275 comments (2026-04-28); Magic Wormhole 816 / 255 (2024-08-17), 744 / 179 (2017-06-27); Syncthing 623 / 184 (2014-05-12); "Taildrop was kind of easy" 338 / 123 (2021-06-12) | [HN 47933208](https://news.ycombinator.com/item?id=47933208), [HN 41275920](https://news.ycombinator.com/item?id=41275920), [HN 14649727](https://news.ycombinator.com/item?id=14649727), [HN 7734114](https://news.ycombinator.com/item?id=7734114), [HN 27480281](https://news.ycombinator.com/item?id=27480281) |
| Ask HN threads asking for exactly this | "Ask HN: How to easily transfer files between devices" 24 points / 41 comments (2019-11-19); "Ask HN: 'lofi' File Share for personal, team usage" 20 / 25 (2022-09-03) | [HN 21575869](https://news.ycombinator.com/item?id=21575869), [HN 32704774](https://news.ycombinator.com/item?id=32704774) |
| Q&A pages people keep reading | "Using scp to copy files from remote to home machine": 305,127 views; "How to better copy&paste big files over RDP": 117,192 views; "Download a file over an active SSH session": 154,621 views | [Ask Ubuntu](https://askubuntu.com/questions/329370/using-scp-to-copy-files-from-remote-to-home-machine), [Super User](https://superuser.com/questions/429524/how-to-better-copypaste-big-files-over-rdp), [Ask Ubuntu](https://askubuntu.com/questions/13382/download-a-file-over-an-active-ssh-session) (Stack Exchange API) |
| Forum question that is exactly Pigeon's use case | "Fastest way to access work files at home?" (ZeroTier forum; reply counts not captured) | [discuss.zerotier.com](https://discuss.zerotier.com/t/fastest-way-to-access-work-files-at-home/11055) |
| Search volume (US, Google Ads data) | "transfer files from mac to pc" 390/mo and 10 close variants at 50–390/mo each (sum ≈ 2,000/mo, est.), CPC USD 11.27 (updated 2026-10-27); "mac transfer large files" 500/mo; "remote access software" 12,100/mo | [seodata.dev: transfer files from mac to pc](https://www.seodata.dev/keyword/transfer-files-from-mac-to-pc), [seodata.dev: mac transfer large files](https://www.seodata.dev/keyword/mac-transfer-large-files) |
| Behaviour already happens | 30% (Venn, 2026) to 64% weekly (Intermedia, 2017) of employees move work files to personal email | see §1.1 |
| People pay for nearby solutions | Resilio Home Pro ~USD 59.99 one-time; AnyDesk Solo ~USD 23–29/mo; Feem ~USD 9.99/yr | see §1.2 |

### The strongest evidence against

| Counter-signal | Source |
|---|---|
| **A tool on the same technology barely registered on HN.** AltSendme (built on iroh, free, open source) got 2 points / 0 comments on its Show HN (2025-10-31) and 18 / 6 on a later post. The iroh team's own `sendme` got 13 points. A good engine is not enough. | [HN 45772034](https://news.ycombinator.com/item?id=45772034), [HN 46032371](https://news.ycombinator.com/item?id=46032371), [HN 38721864](https://news.ycombinator.com/item?id=38721864) |
| **"Just use X" is the default reply.** On the Magic Wormhole thread, the first answer pointed to Taildrop. Another said they use Tailscale everywhere and still use wormhole. Elsewhere: "Too many moving parts, just use syncthing". | [HN 41276519](https://news.ycombinator.com/item?id=41276519), [HN 41276638](https://news.ycombinator.com/item?id=41276638), [HN 43858047](https://news.ycombinator.com/item?id=43858047) |
| **Work devices are locked down.** An HN commenter could not move files from a work iPhone: "Airdrop is disabled (by policy)". Guides tell people to get "the blessing of IT support" before remote access. | [HN 41276544](https://news.ycombinator.com/item?id=41276544); [NordVPN guide](https://nordvpn.com/blog/how-to-access-work-computer-from-home/) |
| **The exact phrase people search for is small.** Searches are a few hundred a month per phrase, about moving files Mac↔PC in general (mostly the same room), not about fetching remotely. Searches for remote access go to remote-desktop products. | seodata.dev above |
| **Free tools already won the habit.** Telegram Saved Messages (2 GB free), Google Drive, Tailscale (free, unlimited devices). | §1.2 |
| **Pigeon's own numbers so far:** 0 stars, 2 downloads per installer. | GitHub API |

**What this means:** "moving files between computers" is a big, crowded, free category. Pigeon's slice ("take a file from my other computer later, safely, with no setup") is real but small, and is mostly found by technical people. Strangers bring in users when the product is easy to try and obviously different. AltSendme shows the same technology with an ordinary pitch gets ignored.

### One cheap experiment for the next 2 weeks: the "second fetch" test

- **What:** recruit 20 real people (not friends doing a favour) who own two computers. Use one X post, one r/macapps or r/selfhosted post and one Uzbek tech Telegram post, each with a 60-second demo and a GitHub Releases link. Ask them to install Pigeon on both machines and say "paired" in a single GitHub Discussion. One week later, ask in the same Discussion: "Did you use Pigeon again this week without us reminding you?"
- **Cost:** USD 0. About 6 hours of owner time (the owner posts). Atlas and Compass draft the posts and the Discussion.
- **Pass (real demand):** at least 20 people pair within 10 days, **and** at least 8 of them (40%) report a second fetch they did on their own.
- **Fail (no real pull):** fewer than 10 people pair, or fewer than 4 come back. Then narrow the pitch, or treat Pigeon as a portfolio and open-source project instead of a business.
- **Why this test:** stars and downloads measure curiosity. Coming back on your own measures need, and need is the only thing that later turns into users who pay.

---

## 0. Summary

**Verdict:** Pigeon is not a venture-scale startup today and should not try to be one. It can become (a) a respected open-source tool with sponsorship, and possibly (b) a small bootstrapped product with a paid "Pro" tier built around a fast hosted relay and a phone/browser client. Both depend on one unproven thing: whether people actually come back weekly to fetch files from their other computer.

**Where Pigeon really is different:** fetch on demand from a computer you are *not* sitting at, without having pre-sent or pre-synced anything, across two different networks, with no account, no VPN, no cloud copy, and read-only folders. Most popular free tools either need you at both machines (LocalSend, AirDrop, croc, magic-wormhole, AltSendme), sync everything everywhere (Syncthing, Resilio), or require a VPN-style network product (Tailscale).

**Where it is not different:** Tailscale (free, unlimited devices) plus file sharing or SMB already gives technical users remote file access; Telegram "Saved Messages" is what most people actually do; Chrome Remote Desktop and AnyDesk let you grab a file from a remote machine. Pigeon must win on *simplicity and trust*, not on capability.

**Biggest risks:** employer IT policy (moving work files home can break rules; this is the elephant in the room for the "work Mac to home PC" story), unsigned installers, a free public relay that is ~0.05 MB/s, and a single-dependency risk on iroh (whose makers ship their own free file tool, sendme / AltSendme).

**Today's traction (measured):** 0 GitHub stars, 2 downloads per installer of `v0.1.0-beta.1` ([GitHub API, aliinprod/pigeon releases](https://github.com/aliinprod/pigeon/releases), 2026-12-02). That is the honest starting line.

---

## 1. Market map

### 1.1 Who has the problem

| Segment | The moment of pain | How they solve it today | Fit for Pigeon |
|---|---|---|---|
| Hybrid office workers (work computer + personal computer) | "The file I need is on the office machine and I'm home." | Email to self, Telegram/WhatsApp to self, company OneDrive/Google Drive, or remote desktop. | Strong pain, **but** employer policy often forbids moving work files to personal devices. |
| Freelancers / solo developers with two machines (desktop + laptop, Mac + Windows) | Left a file on the desktop at home while at a café or client office. | Syncthing, Tailscale, cloud drives, croc. | **Best fit**: they own both machines, no IT policy problem, comfortable with beta software. |
| Designers / video people with big files on a workstation | Large files that do not fit in a free cloud plan or take too long to upload first. | WeTransfer, Dropbox, Blip, Resilio, external drives. | Good fit for large files *if* direct connection works; poor on the slow relay. |
| Students (lab / university PC + own laptop) | Assignment, dataset or build left on the lab machine. | USB stick, email, Google Drive. | Pain real but lab machines often cannot run unsigned installers. |
| Small teams / IT-run companies | Remote access to a shared machine. | NAS, VPN, SMB, SharePoint, Tailscale. | Later, and only with admin controls and an audit log. |

Market size context: Gallup reports about half of remote-capable US employees work hybrid (51–52% depending on the quarter), with 26% fully remote ([Gallup, "Hybrid work: retreat? barely"](https://www.gallup.com/workplace/694361/hybrid-work-retreat-barely.aspx); [Gallup hybrid work indicator](https://www.gallup.com/401384/indicator-hybrid-work.aspx)). Moving files between work and personal places is common: surveys range from ~30% of employees who have ever sent work files via personal email (Venn, 2026) to 64% who send a work document to personal email at least weekly (Intermedia 2017) ([Venn: shadow IT and DLP](https://www.venn.com/learn/dlp/shadow-it-data-loss-prevention-risks/); [BetaNews on Intermedia survey, 2017](https://betanews.com/2017/12/12/bad-office-habits-breach)). The behaviour exists at scale; the same data is exactly why IT departments block it.

### 1.2 Competitors and substitutes

Stars are from the GitHub API on 2026-12-02. Prices are list prices from the cited page; aggregators disagree in several cases.

| Product | Model / price | Works across networks? | Fetch remotely without someone at the other machine? | Main weakness vs Pigeon |
|---|---|---|---|---|
| Telegram "Saved Messages" | Free; 2 GB per file, 4 GB with Premium (~USD 4.99/mo) ([Telegram blog](https://telegram.org/blog/700-million-and-premium)) | Yes (cloud) | No: must have sent it beforehand | Copy lives in Telegram's cloud; you must plan ahead. Huge habit moat, especially in Uzbekistan/CIS. |
| WhatsApp "message yourself" | Free | Yes (cloud) | No | Same as Telegram; file limits; compression of media. |
| Google Drive / OneDrive / Dropbox / iCloud | Google One 100 GB ~USD 1.99/mo; Dropbox Plus ~USD 9.99/mo (2 TB); iCloud+ 50 GB ~USD 0.99/mo ([allaboutcookies cloud pricing](https://allaboutcookies.org/cloud-storage-pricing); [Dropbox pricing guide](https://allaboutcookies.org/dropbox-pricing)) | Yes | Only if the folder was already syncing | Cloud copy; storage caps; often the *employer-approved* path, which is a strength for them. |
| AirDrop | Free, Apple-only | No (same room) | No | Apple-only, local only. |
| LocalSend | Free, open source, 101,932 stars ([GitHub](https://github.com/localsend/localsend)) | No (same LAN) | No | LAN only. Shows the size of demand for "free, open, cross-platform file transfer". |
| KDE Connect / Warpinator | Free, open source (4,214 / 1,605 stars) | Mostly LAN | No | LAN, Linux-centric. |
| PairDrop / ShareDrop | Free, browser (11,957 / 10,769 stars) | Partly (PairDrop rooms) | No | Both sides active at once. |
| croc / magic-wormhole | Free CLI (41,099 / 23,134 stars) | Yes, via relay | No: sender types a command and a code each time | One-off sends, CLI, someone must be at the sending machine. |
| sendme / AltSendme (iroh team / community) | Free, open source; built on iroh ([sendme](https://github.com/n0-computer/sendme) 1,271 stars; [AltSendme Show HN](https://hn.svelte.dev/item/45772034); [Korben review](https://korben.info/en/altsendme-p2p-file-transfer.html)) | Yes, same tech as Pigeon | No: ticket per transfer, sender keeps app open | **Same stack, free, already launched.** Pigeon must differ on pairing-once + browse/fetch, not on the network. |
| Syncthing | Free, open source, 91,187 stars ([GitHub](https://github.com/syncthing/syncthing)) | Yes | Yes, but only by syncing whole folders in advance | Two-way sync, conflicts, setup complexity; mirrors *everything*, which IT and users may not want. |
| Resilio Sync | Home free; Home Pro ~USD 59.99 one-time (third-party listing, 2026); Business is subscription ([Resilio help](https://help.resilio.com/hc/en-us/articles/360013238759); [Resilio forum](https://forum.resilio.com/topic/43580-new-business-license-costs-60x-more/)) | Yes | Selective sync on Pro | Closed source; sync, not fetch. Proof that a one-time personal licence for P2P file access sells. |
| Tailscale + Taildrop / file sharing | Personal plan free, unlimited user devices, up to 6 users ([Tailscale pricing](https://tailscale.com/pricing?plan=personal); [Tailscale pricing v4 blog, 2026-04-08](https://tailscale.com/blog/pricing-v4)); Taildrop still "alpha", must be turned on by admin, push-only between own devices ([Taildrop docs](https://tailscale.com/kb/1106/taildrop)) | Yes | Taildrop: no (push). With SMB/SSH over the tailnet: yes, but technical | **Strongest substitute for technical users.** Weakness: it is a network/VPN product; installing it on a work Mac is often blocked; browsing files means SMB/SSH skills. |
| ZeroTier | Free tier, VPN-like | Yes | Same as Tailscale | Same as Tailscale, less polished for consumers. (Not separately sourced.) |
| Blip | Free for personal use; commercial plans (price not public) ([Blip](https://blip.net/); [Cult of Mac review](https://www.cultofmac.com/reviews/blip-file-transfer)) | Yes | No: push to a person/device | Polished, funded, push-only, closed. |
| Send Anywhere | Free with 6-digit key; Plus from ~USD 5.99/mo (Capterra) ([Toolradar](https://toolradar.com/tools/send-anywhere/pricing)) | Yes | No | Push-only, cloud links. |
| Feem | Pro ~USD 9.99/yr personal, 49.99/yr family (third-party listing) ([Feem Pro guide](https://old.feem.io/help/feem-pro/); [positioniseverything](https://www.positioniseverything.net/tools/feem/)) | Mostly LAN | No | LAN; dated. Useful price anchor. |
| Chrome Remote Desktop | Free; file upload/download in session panel ([AirDroid guide](https://www.airdroid.com/remote-support/chrome-remote-desktop-file-transfer/)) | Yes | **Yes** | Need a full remote-desktop session; one file at a time; remote desktop on a work machine is often forbidden. |
| AnyDesk | Solo ~USD 22.90–28.90/mo billed yearly ([Splashtop on AnyDesk pricing](https://www.splashtop.com/blog/anydesk-price-increase); [G2](https://www.g2.com/products/anydesk/pricing)) | Yes | Yes | Expensive, remote-control (scary to IT), heavy. |
| Parsec | Free personal remote desktop (gaming focus). Not separately sourced. | Yes | Yes, via remote desktop | Built for streaming, not files. |
| Digital Pigeon | Paid B2B file delivery, ~USD 15–29/mo, no free tier ([Digital Pigeon plans](https://www.digitalpigeon.com/plans/); [Capterra](https://www.capterra.com/p/164237/Digital-Pigeon/pricing/)) | Yes (cloud) | No | Name collision, see §3.3. |

### 1.3 Where Pigeon is actually different

| Claim | True? | Who else does it |
|---|---|---|
| Fetch a file *later*, from the other machine, without having sent it first | Yes, the core difference | Syncthing/Resilio (by syncing everything), remote desktop tools, Tailscale + SMB |
| Works across two different networks with no port forwarding, no account | Yes | croc, wormhole, sendme, Tailscale (with account) |
| Pair once, then no codes | Yes | Tailscale, Syncthing |
| Read-only, allow-listed folders only | Yes, and rare among simple tools | Syncthing (receive-only folders, different idea) |
| No cloud copy, end-to-end encrypted | Yes, but common | croc, wormhole, LocalSend, sendme, Syncthing |
| Mac + Windows + Linux | Yes | Most of the list |
| Phone | **No** (gap) | LocalSend, Telegram, Blip, Send Anywhere, Tailscale |
| Fast when direct is blocked | **No**: free relay ~0.05 MB/s measured (DEVLOG Day 2) | Telegram/cloud are fast everywhere; Tailscale DERP is usable |
| Signed, trusted installers | **No** (gap) | Nearly every competitor |

One-line truth: **Pigeon is "Syncthing without the sync" or "Chrome Remote Desktop's file panel without the desktop".** That is a real but narrow wedge.

---

## 2. Startup verdict

### 2.1 The four paths

| Path | What must be true | Likelihood (Compass judgement) | Verdict |
|---|---|---|---|
| **Venture-scale startup** | Millions of users with weekly use; a B2B angle that companies pay for (secure remote file access with audit, replacing VPN/SMB); a team; funding. Must beat Tailscale, Microsoft OneDrive and remote-desktop vendors on enterprise trust. | Low. Tailscale already raised large rounds and owns "secure connectivity"; enterprises prefer the cloud drives they already pay for. | **No, not now.** Revisit only if a team/business plan shows organic pull. |
| **Sustainable indie / bootstrapped business** | Thousands of active pairs; ~1–3% convert to a paid tier at USD 3–5/mo or a ~USD 20–40 one-time licence; costs stay tiny. Comparable: Resilio Home Pro one-time, Feem Pro yearly. | Possible but unproven. (est.) 300 paying users × USD 4/mo ≈ USD 1,200/mo, which is a meaningful income in Uzbekistan; needs ~15,000–30,000 installs at 1–2% conversion. | **Plausible in 12–24 months**, only after retention is proven. |
| **Open-source project with sponsorship** | Visible, loved, well-starred; GitHub Sponsors / Open Collective. Comparable: LocalSend (~100k stars) has 33 current GitHub sponsors on its maintainer's page ([GitHub Sponsors: Tienisto](https://github.com/sponsors/Tienisto)). | Easy to start, low ceiling. Sponsorship pays for a relay and certificates, rarely a salary. | **Yes, start now** as the floor, combined with the indie path. |
| **A feature someone else ships** | Tailscale makes Taildrop "pull" and simple; Apple/Microsoft/Google add remote fetch to their clouds; iroh team adds pairing to AltSendme/sendme. | Medium to high over 2–3 years. | **Real risk.** Defence: be the simplest, most trusted, open, and the one with read-only allow-lists. If it happens, Pigeon still has value as a portfolio piece and a learning project. |

### 2.2 Biggest risks

| Risk | Severity | Why | Mitigation |
|---|---|---|---|
| **Employer IT policy / DLP** | High | "Fetch work files home" is exactly what many policies forbid. Surveys show the behaviour is common *and* that security teams fight it (see §1.1 sources). Corporate Macs often block unknown apps (MDM). | Reposition the lead story to **"your own two computers"** (freelancers, personal desktop + laptop, home workstation). Keep the README warning. Later, turn the risk into the business product: an admin-approved, audited version for companies. |
| **Trust in unsigned apps** | High | macOS Sequoia removed the right-click override; users must go to System Settings > Open Anyway ([Apple developer news](https://developer.apple.com/news/?id=saqachfa)). Windows SmartScreen warns. Each warning loses a large share of non-technical users (not measured for Pigeon). | Apple Developer USD 99/yr ([Apple Developer ID](https://developer.apple.com/support/developer-id)). Windows: SignPath Foundation offers free signing for qualifying open-source projects; Azure Trusted/Artifact Signing (USD 9.99/mo) is limited to US/Canada individuals ([Microsoft code signing options](https://learn.microsoft.com/windows/apps/package-and-deploy/code-signing-options)). Apply to SignPath first (free). |
| **Free, good alternatives** | High | Telegram for the masses, Tailscale for techies, Syncthing for sync fans, sendme/AltSendme on the same stack. | Win a narrow job ("fetch from my other computer, read-only, no setup") and say so plainly. |
| **Slow relay** | Medium-high | Measured ~0.05 MB/s relay-only (DEVLOG Day 2). When direct fails, the product feels broken. | Own relay ~USD 7–8/mo or n0 Pro USD 19/mo with 100 GB egress ([iroh pricing](https://iroh.computer/pricing); [iroh shared relays blog](https://iroh.computer/blog/shared-relays)). This is also the cleanest paid feature. |
| **iroh dependency** | Medium | Single upstream; pricing and public relay policy controlled by n0. | iroh is open source (Apache-2.0, 13,166 stars) and the relay can be self-hosted; pin versions (already done). |
| **Solo bus factor / time** | Medium | One person, no money. | Small scope; the bot team; say no to features. |
| **Name collision** | Low-medium | See §3.3. | Use "Pigeon file fetch" / "flypigeon" consistently; check trademarks before any paid launch. |

---

## 3. Positioning and potential

### 3.1 One-line pitch (options)

1. **"Get any file from your other computer. No cloud, no VPN, no setup."** (recommended: clear job, three objections answered)
2. "Your files know the way home." (keep as the brand tagline, not the explanation)
3. "Like Remote Desktop's file panel, without the remote desktop."
4. "Forgot a file on your other computer? Pigeon fetches it."

Avoid leading with "from your *work* Mac": it invites the policy objection and narrows the audience to people least able to install unsigned software.

### 3.2 First segment: the ideal first 100 users

**Developers, freelancers and creators who own two computers on two networks, at least one of them a Mac**, and who already use open-source tools (they read HN, r/selfhosted, r/macapps, follow build-in-public accounts). Why: they own both machines (no IT problem), tolerate unsigned betas, judge the security story, give feedback on GitHub, and spread tools they like.

Second ring: Uzbek/CIS developers and students (owner's home network; Telegram-centric community where "send to Saved Messages" is the habit to replace).

### 3.3 Name and brand check

| Conflict | Where | Risk |
|---|---|---|
| "Pigeon - file transfer" iOS app (Guangzhou AiLa Network Technology), Wi-Fi file transfer, free with subscriptions ([App Store](https://apps.apple.com/us/app/-/id6450756754)) | Same category, App Store | **Medium** for a future phone app listing under the plain name "Pigeon". |
| Digital Pigeon (Digi Pigi, LLC), paid B2B file delivery ([digitalpigeon.com](https://www.digitalpigeon.com/plans/); [App Store](https://apps.apple.com/app/id444375455)) | Same category (file sharing) | **Medium** if they hold a trademark in file-transfer classes; not verified. |
| Flutter `pigeon` code generator ([pub.dev](https://pub.dev/packages/pigeon)) | Developer search results | Low (different product) but hurts searchability for "pigeon" + "github". |

Recommendation: keep "Pigeon" for now (cost of rename is high, the brand is consistent), but always pair it with a descriptor ("Pigeon: fetch files from your other computer") and own "flypigeon" as the unique handle. **Before** paying for an App Store listing or a .app domain, run a USPTO/WIPO search (owner, free). Compass could not check trademark databases.

### 3.4 Features that would 10x the value (ranked by value ÷ effort)

| Feature | Why it multiplies value | Effort | Note |
|---|---|---|---|
| **Fast relay** (own or n0 Pro) | Turns the "firewall case" from 0.05 MB/s to usable; removes the worst first impression. | Small, needs money | Also the first paid feature. |
| **Signed installers** + one-click download from the site (GitHub Releases, not Actions artifacts) | Removes the biggest activation drop-off. | Small–medium, part money | SignPath (free) first; Apple USD 99/yr later. |
| **Phone app (fetch to phone)** | "Get the file from my office computer on my phone" is a daily job; opens the 2nd device most people carry. | Large | iroh has mobile support (not verified for Pigeon's stack). |
| **Get from any browser** (web client via relay) | No install on the receiving side: hotel PC, friend's laptop. | Large, security-heavy (Warden) | Strong differentiator vs croc/LocalSend. |
| **Share link to one file** (time-limited, read-only) | Turns a personal tool into a sending tool; every link is a referral. | Medium | Needs relay or always-on agent; careful threat model. |
| **Wake/queue while asleep, "hot files" prefetch** | Already on ROADMAP; fixes "my Mac was asleep". | Medium | Keep. |
| **Teams: admin allow-list, audit log, revoke** | The only path to B2B money and turns the DLP risk into a selling point. | Large | Only with traction. |

---

## 4. User growth plan (no budget, solo)

### 4.1 Fix activation first (before any launch)

A launch that sends visitors to a GitHub Actions artifact (needs a GitHub login) and an unsigned app wastes the one-time attention spike. Checklist, all free:

1. Downloads from **GitHub Releases** directly (already exists as `v0.1.0-beta.1`) linked from the site; no GitHub account needed. (Plume, Anvil)
2. A **60-second screen recording** of pair + fetch on two real networks, on the site and the README top. (Frame)
3. README first screen: the pitch, a GIF, three download buttons, "why not Telegram/Tailscale/Syncthing" table. (Atlas drafts, owner approves)
4. In-app: after install, a single screen "Install Pigeon on your other computer" with the download link and a QR code, then the 4-word pairing. (Canvas)
5. In-app: after the first fetch, "It worked. Star us on GitHub / tell us what broke" (opt-in links, no telemetry). (Canvas)

### 4.2 Channels

| Channel | Effort | Expected outcome (est.) | When | Notes |
|---|---|---|---|---|
| X build-in-public (daily "Day N" posts) | 20 min/day | Slow compounding: tens of followers/week at small size. Best for credibility and for the HN/PH launch day. | Now, ongoing | Post real numbers (17 MB/s, hashes), failures, security finds. Owner posts; Atlas drafts. |
| **Show HN** | 1 day prep + be online 6 h | Wide range: front page can bring thousands of visitors and hundreds of stars; most posts get little ([arXiv study of 138 HN launches, 2025](https://arxiv.org/abs/2511.04453v1): timing matters, the "Show HN" tag itself showed no advantage). | After §4.1 is done (week 3–5) | Post Tue–Thu, ~08:00–10:00 US Eastern; title like "Show HN: Pigeon – fetch files from your other computer, no cloud or open ports". Expect "why not Tailscale/Syncthing?"; prepare honest answers. |
| Reddit: r/selfhosted, r/macapps, r/opensource, r/rust ("made with iroh") | 1–2 h per post | 0–500 visitors per post (est.); r/macapps and r/selfhosted fit best | Week 3–8, one sub per week | Read each sub's self-promotion rules; owner posts. **r/sysadmin: no** (audience is the IT team that blocks this). |
| Product Hunt | 1 day | Solo launches with no audience usually get <50 upvotes and few signups ([Indie Hackers postmortems](https://www.indiehackers.com/post/i-built-a-launch-coach-after-my-own-product-launch-got-11-upvotes-and-3-signups-0b24d149fc); [DEV postmortem](https://dev.to/ykiki/4-weeks-1-saas-3-upvotes-an-honest-product-hunt-postmortem-53h6)) | Day 60–90, after signing | Low priority; mostly a backlink. |
| GitHub: topics, awesome-lists (awesome-selfhosted needs a server; better: awesome-rust, awesome-macos, awesome-p2p, iroh's showcase) | 2–3 h once | Steady trickle of stars | Week 2–4 | PRs to lists are public actions: owner approves each. |
| iroh community (Discord/showcase, n0 blog) | 1 h | Warm technical audience; possible retweet by n0 | Week 2–4 | Ask (owner) if Pigeon can be listed as an iroh app. |
| Uzbek / CIS tech Telegram channels and chats | 1–2 h per post, RU/UZ text | Small but loyal first users; local press interest in "built in Uzbekistan" | Week 2+ | Site already has UZ/RU. Pitch vs "Saved Messages": no 2 GB limit, no cloud copy. |
| YouTube / short video demos | 2–4 h per video | Long-tail search ("send file from mac to windows") | Week 4+ | Frame renders; owner uploads. |
| SEO pages on the site | 1–2 h per page | Slow (months), compounding | Week 3+ | Pages: "Transfer files from Mac to Windows over the internet", "Access files on your home computer remotely without a VPN", "Telegram Saved Messages alternative for large files", "Syncthing vs Pigeon", "croc vs Pigeon". Honest comparisons rank and convert. |
| dev.to / Hashnode technical write-up | 3–4 h | Rust/iroh audience; backlinks | Week 4–8 | "What I learned building a P2P file tool on iroh" (security findings make good stories). |

### 4.3 Activation and retention inside the product

- **Pairing in under 60 seconds** as the north-star UX test (Proof can time it in CI/screenshot runs).
- **"Install on your other computer" handoff** (QR/link) right after first launch: a single install has zero value.
- **Default share folder** ("Pigeon Share" in Documents) so the first fetch works without choosing folders.
- **Recent files and search on the Get side**: the weekly habit is "find that file", not "browse a tree".
- **Start at login + tray** so the sharing side is available when needed (most failed fetches will be "the other computer was off/asleep").
- **Empty-state honesty**: if the path is relay, say "slow path, about X min" instead of looking stuck.

### 4.4 Metrics without invasive tracking

| Metric | Source | Privacy |
|---|---|---|
| Downloads per release and per OS | GitHub Releases `download_count` via API (as measured above) | No user data |
| Stars, forks, issues, discussions | GitHub | Public |
| Site visits | Cloudflare Pages / Web Analytics (cookieless, aggregate) or none | No cookies, no personal data; owner decides |
| Weekly active pairs | **Opt-in** anonymous ping (off by default) *or* proxy: relay connection counts from our own relay later (aggregate, no file names) | Needs Warden review before any implementation |
| Activation rate | Opt-in feedback form after first fetch; GitHub Discussions "it worked for me" thread | Opt-in |
| Qualitative | 5 user interviews per month (owner, via people who opened issues or replied on X) | Consent-based |

Proposed north-star: **weekly active pairs** (two computers that completed at least one fetch in the last 7 days). Until opt-in data exists, report "self-reported active pairs" honestly as an estimate.

---

## 5. Monetization

### 5.1 Options, ranked

| Rank | Option | Example prices from comparables | Fit | Notes |
|---|---|---|---|---|
| 1 | **GitHub Sponsors / Open Collective** (now) | LocalSend maintainer: 33 current sponsors from USD 1 ([GitHub Sponsors](https://github.com/sponsors/Tienisto)) | Free, brand-safe, signals support | Covers relay + certificates at best (est. USD 10–50/mo early). Check GitHub Sponsors availability for Uzbekistan (not verified); Open Collective via a fiscal host is the fallback. |
| 2 | **Pigeon Pro (personal), subscription or one-time** | Telegram Premium ~USD 4.99/mo; Feem Pro ~USD 9.99/yr; Resilio Home Pro ~USD 59.99 one-time; Send Anywhere Plus ~USD 5.99/mo | Best long-term fit | Pro = fast hosted relay (the real cost), phone app, share links, more paired devices or history. Core (direct P2P, unlimited) stays free and open forever. Suggested test price: **USD 3/mo or USD 24/yr, or USD 39 one-time "supporter licence"** with 1 year of relay. |
| 3 | **Team / business plan** (admin allow-list, audit log, revoke, SSO later) | Tailscale business tiers, AnyDesk Solo ~USD 23–29/mo; Digital Pigeon ~USD 15–29/mo | Highest revenue per customer; turns DLP risk into a feature ("IT-approved way to fetch from office machines") | Needs signed apps, audit log, a security audit, support. Only with traction. |
| 4 | Paid self-hosted relay licence / support | n0 Pro USD 19/mo is the alternative they would compare to | Small | The relay is open source upstream (iroh-relay); selling it is weak. Offer paid setup/support instead, later. |
| 5 | One-time licence for the whole app (Mac-utility style) | Many Mac utilities sell USD 20–50 one-time (Resilio Home Pro is the closest comparable) | Conflicts with open-source core | Only as the "supporter licence" variant of #2. |

Not recommended: ads, selling data, closing the source, paid core features (direct transfer must stay free).

### 5.2 When to charge (thresholds)

| Stage | Threshold | Action |
|---|---|---|
| Now | Any | Sponsors button (draft); no paid features |
| Proof of retention | ≥ 50 weekly active pairs for 4 consecutive weeks *and* ≥ 1,000 total installs | Open a **Pro waitlist** with a price shown; measure sign-ups |
| Willingness to pay | ≥ 100 waitlist sign-ups or ≥ 3% of active pairs on the waitlist | Owner decides: buy relay + Apple Developer, launch Pro to the waitlist |
| Teams | ≥ 5 companies asking unprompted for admin/audit | Design business plan with Warden |

Math (est.): own relay ~USD 8/mo + Apple USD 99/yr ≈ USD 16/mo fixed. At USD 3/mo Pro, **6 paying users break even** on infrastructure; 300 paying users ≈ USD 900/mo before fees and tax.

### 5.3 Cheapest first experiment (drafts only)

1. **`.github/FUNDING.yml`** with GitHub Sponsors (and/or Open Collective) — draft file in a PR; owner sets up the sponsor account (free) and merges.
2. **"Pigeon Pro" interest section** on the site: one paragraph ("Fast relay, phone app, share links. Planned price USD 3/month. Want it?") linking to a GitHub Discussion or a mailto, **not** a third-party form with trackers. Draft by Plume; owner approves before publishing.
3. Measure for 30 days: clicks are invisible without analytics, so count Discussion upvotes/replies and emails.

---

## 6. 30 / 60 / 90-day plan

Tags: **[free]**, **[money]** (needs spending), **[owner]** (needs owner decision/approval). Bots per CLAUDE.md.

### Days 1–30: make it installable and understandable

| # | Step | Tag | Bot | Done means |
|---|---|---|---|---|
| 1 | README "Try it" points to GitHub Releases (no login) instead of Actions artifacts; confirm the site's download page does too (PR #28 added a beta download page) | free, owner (merge) | Plume, Anvil | Link check passes; 3 OS assets downloadable logged-out |
| 2 | Rewrite README top + site hero with the new pitch and "vs Telegram / Tailscale / Syncthing / croc" table | free, owner | Atlas drafts, Plume | PR with screenshots at 390 / 1440 px |
| 3 | 60-second real demo video (two networks, pair, fetch, hash match) | free | Frame | MP4 + contact sheet; every number sourced |
| 4 | Apply to SignPath Foundation for free Windows signing | free, owner (application is a sign-up) | Warden prepares, owner applies | Application submitted / answer received |
| 5 | In-app "install on your other computer" handoff + "it worked" opt-in links | free | Canvas, Proof | Screenshots; pairing under 60 s in a timed run |
| 6 | `FUNDING.yml` draft + sponsor section draft | free, owner | Atlas | PR open |
| 7 | Daily X posts continue; post the demo video | free, owner posts | Atlas drafts | 30 posts drafted |
| **Goals** | **100 installs** (sum of release download counts), **50 stars**, **10 people who report a successful fetch** | | | Measured via GitHub API and Discussions |

### Days 31–60: first launch

| # | Step | Tag | Bot | Done means |
|---|---|---|---|---|
| 8 | Show HN (Tue–Thu morning US Eastern), owner online for 6 hours | free, owner | Atlas drafts post + FAQ answers | Post live; replies answered |
| 9 | One Reddit post per week: r/macapps, r/selfhosted, r/opensource, r/rust | free, owner posts | Atlas drafts | 4 posts, per-sub rules checked |
| 10 | RU/UZ launch post for Uzbek/CIS Telegram tech channels | free, owner | Atlas drafts, Plume checks site UZ/RU | Post drafted in 3 languages |
| 11 | 3 SEO comparison pages on the site | free | Plume, Compass content | Pages live after owner merge; links checked |
| 12 | Decide on fast relay (own VPS ~USD 8/mo vs n0 Pro USD 19/mo) based on how many users hit the relay path | money, owner | Anvil, Warden | Decision recorded in DEVLOG |
| 13 | 5 user interviews with people who installed | free, owner | Compass prepares questions | Notes in docs/strategy/interviews/ (no personal data) |
| **Goals** | **500 installs, 300 stars, 20 weekly active pairs (self-reported or opt-in), relay decision made** | | | |

### Days 61–90: earn the right to charge

| # | Step | Tag | Bot | Done means |
|---|---|---|---|---|
| 14 | Apple Developer Program + notarized macOS build (if installs ≥ 500) | money (USD 99/yr), owner | Anvil, Warden | Notarized DMG opens without warning |
| 15 | Opt-in anonymous "weekly active" ping, off by default, designed with Warden | free, owner | Anvil, Warden, Proof | Threat-model update; test that it is off by default |
| 16 | Pro waitlist section with a shown price | free, owner (publishing) | Plume, Compass | Live; responses counted |
| 17 | Product Hunt launch (after signing) | free, owner | Atlas, Frame | Launch page drafted |
| 18 | Phone app spike: can iroh + Tauri mobile fetch a file? | free | Anvil | Prototype fetch on one phone, hash match |
| 19 | Strategy review: compare numbers to §5.2 thresholds; go / no-go on Pro | free | Compass | Updated GROWTH.md |
| **Goals** | **1,000 installs, 500 stars, 50 weekly active pairs, 100 Pro-waitlist responses** | | | If below half of these, stay open-source-first and narrow the pitch. |

---

## 7. What Compass could not verify

- Current official prices for Resilio, Send Anywhere, Feem, Blip, Digital Pigeon and AnyDesk (official pages not fully readable; figures come from aggregators that disagree).
- Whether Taildrop is limited by plan, and ZeroTier / Parsec current terms (not separately sourced).
- Trademark status of "Pigeon" in software/file-transfer classes (no access to USPTO/WIPO search); availability of `flypigeon.app`.
- Whether GitHub Sponsors payouts are available to a maintainer in Uzbekistan.
- SignPath Foundation eligibility rules for Pigeon.
- How many users actually hit the slow relay path (Pigeon has no usage data; only two real-world tests in DEVLOG).
- Real conversion of Show HN / Product Hunt for a tool like this; published numbers are anecdotes or a small study on AI tools.
- iroh mobile support suitable for a Pigeon phone app.
- LocalSend's sponsorship income (only sponsor counts are public).
- Reddit threads: Reddit blocks both the search tool and its public API from this environment, so the demand section uses no Reddit evidence. The owner can search r/macapps, r/selfhosted and r/sysadmin by hand for "access work files from home".
- Search volumes for "send files to myself", "access files remotely" and "remote file access" (no data page found). Volumes are US Google Ads figures from one third-party site, not Google Keyword Planner.
- Google Play install figures for LocalSend disagree between trackers (1M+ vs ~6.5M). The 1M+ figure is used.
