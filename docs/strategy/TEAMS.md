# Pigeon Teams: should we build it, for whom, at what price

Author: Compass (growth and business strategy). Date: 2026-12-03. Status: research and recommendations only. Building Teams, prices, payment accounts and every outreach message are **owner decisions**. Nothing here has been sent, posted or signed up for.

Companion to [GROWTH.md](GROWTH.md) (2026-12-02, on branch `strategy-growth` / its PR; not yet on `main`). All sources were read on **2026-12-03** unless a different date is shown. **(est.)** marks a Compass estimate with the math shown. Where third-party price pages disagree, both numbers are given; check the official page before quoting any price in public.

---

## The answer in one screen

**Proposal under review:** a team of 4–5 people sends files to each other directly (no upload, no size limit, nothing stored in a cloud), paid at about USD 5 per person per month.

**Verdict: promising wedge, not proven. Do not build Teams yet. Spend the next 30 days testing demand with interviews and a free pilot on the app that already exists, then decide with the go/no-go gates in §6.**

Why promising:
- The closest direct-transfer product, **Blip**, charges USD 25/month (yearly) or USD 30/month (monthly) **per person** for commercial use ([blip.net/pricing](https://www.blip.net/pricing), via search snippet; the page blocks automated reading). WeTransfer Teams is about USD 25 per user per month with a 2-user minimum ([Toolradar, prices confirmed 2026-11-30](https://toolradar.com/tools/wetransfer/pricing)). Frame.io Pro is USD 15 per member per month ([frame.io/pricing](https://frame.io/pricing)). Teams already pay **3–6x** the proposed price for this job, so USD 5 is not the barrier; trust and fit are.
- Pigeon already has the hard parts: pairing, end-to-end encryption, resume, SHA-256 checks, read-only shares, a desktop app, 17 MB/s measured office-to-home (DEVLOG Day 5).

Why not proven:
- **Both computers must be on.** Every cloud tool lets the sender upload and go home. Pigeon cannot, unless the team keeps one machine always on (§2.3). For many teams this alone is a no.
- **The free relay is unusable for big files**: 0.046 MB/s measured (DEVLOG Day 2). A paid team plan needs Pigeon's **own relay** before the first invoice; the iroh hosted relay charges USD 0.09/GB over 100 GB, which would cost more than the team pays (§3.4).
- **Direct transfer does not beat the sender's upload speed.** A 100 GB folder over a 10 Mbit/s home upload still takes about 22 hours (est.: 100 × 8,000 Mbit ÷ 10 Mbit/s ÷ 3,600). Pigeon wins on *no storage limit, no second hop, no cloud copy, LAN speed in the same office*, not on beating physics.
- Bigger teams already use LucidLink, Frame.io, Dropbox or a NAS. The realistic buyer is a **small, cost-sensitive team with big raw files and no IT department**.

**Recommended test price:** **USD 29/month or USD 290/year flat per team, up to 5 people** (≈ USD 5.80 per person); extra seats USD 6. 30-day free team trial, no card. (§3)

**Payment provider:** **Paddle** is the only established merchant of record we found that does **not** exclude Uzbekistan and pays out by wire or Payoneer (5% + 50¢ per checkout). **Lemon Squeezy is closed to new sellers** and shuts down on 2027-03-31. Stripe Managed Payments does not list Uzbekistan. PayPal cannot receive money in Uzbekistan. **Payme/Click** only for Uzbek customers paying in UZS. Approval by Paddle is not guaranteed (§4).

---

## 1. Who has the biggest-file pain, and what they use and pay today

### 1.1 Segments, ranked for Pigeon Teams

| Rank | Segment | Typical file sizes | How files move inside the team today | Fit for Pigeon Teams |
|---|---|---|---|---|
| 1 | **Small video / post-production teams** (2–8 people: editor, colorist, motion designer, often hybrid or remote) and **wedding/event videography studios** | ProRes 422 HQ at 1080p29.97 ≈ 220 Mbit/s ([Apple ProRes white paper](https://www.apple.com/euro/final-cut-pro/f/generic/docs/Apple_ProRes_White_Paper.pdf)) ≈ **99 GB per hour of footage** (est.: 220 ÷ 8 = 27.5 MB/s × 3,600 s). 4K is several times more (not verified; Apple says rate depends on frame size). | Shuttle drives, WeTransfer/Filemail/MASV, Frame.io for review, Dropbox, LucidLink in better-funded shops | **Best.** Biggest files, storage caps hurt, many work from home, many studios are small and price-sensitive. Weak spot: they also need to deliver to *clients* (external), which Teams v1 does not do. |
| 2 | **Photography studios with remote retouchers** | A wedding shoot of 2,000–4,000 RAW files at 25–60 MB ≈ **50–240 GB** (est.: 2,000 × 25 MB to 4,000 × 60 MB) | Google Drive / Dropbox links, WeTransfer, Telegram for previews, hard drives | Good. Clear sender→retoucher→sender loop between known people. Smaller budgets than video. |
| 3 | **3D / archviz / design studios** (render artists, designers, small architecture bureaus) | Project files, texture libraries and render outputs from hundreds of MB to tens of GB (est., not sourced) | Shared NAS + VPN, Dropbox/Google Drive, WeTransfer to freelancers | Good when render freelancers are remote; often there is an office NAS already. |
| 4 | **Creative / marketing agencies** | Mixed: video + design | Google Workspace / Dropbox already paid for; WeTransfer to clients | Medium. Their pain is mostly **client delivery**, and they already pay for a cloud drive. |
| 5 | **Game studios** | Builds and assets can be very large (not sourced) | Version control (Perforce, Git LFS), build servers, Steam branches | **Weak.** Their real tool is version control; Pigeon would only fit "send this build to a tester". |

**Second ring with a home advantage:** the same segments in **Uzbekistan and the CIS** (Tashkent video production and wedding studios, photo studios, IT-Park design teams). The owner can talk to them in Uzbek and Russian, Telegram is the daily habit (2 GB per file, 4 GB with Premium, cloud copy: see GROWTH §1.2), and USD 25/person tools are expensive there. This is the fastest place to find 5 pilot teams (§5).

### 1.2 What they use and pay today

Prices are list prices per month in USD unless stated. "Stored" = where the file lives during transfer.

| Product | Price | Size limit | Where files are stored | Source |
|---|---|---|---|---|
| **WeTransfer** Starter / Ultimate / **Teams** | Starter USD 10; Ultimate USD 25 (another aggregator: USD 23 monthly or 19 yearly); **Teams USD 25 per user, min 2 users, up to 50** | Free: 10 transfers or 3 GB per 30 days; Starter: 300 GB per 30 days; Ultimate/Teams: unlimited transfers; per-transfer cap reported as "no limit" or 1 TB depending on source | WeTransfer cloud; Teams storage up to 5 TB, extendable to 30 TB | [WeTransfer plan limits (updated 2026-10-23)](https://wetransfer.com/help-center/subscriptions/plan-limits); [Toolradar (confirmed 2026-11-30)](https://toolradar.com/tools/wetransfer/pricing); [goodsign.io](https://goodsign.io/blog/wetransfer-pricing.md); [Fast.io](https://fast.io/resources/wetransfer-file-size-limit/). Official pricing page did not load for us. |
| **Dropbox** Business (incl. **Transfer**) | Standard USD 12 yearly / 15 monthly per user (from 1 user); Advanced USD 19.20 / 24 per user (min 3) | Transfer: 100 GB on Standard/Advanced, 250 GB on Enterprise or with the Replay add-on | Dropbox cloud; Standard 3 TB per team, Advanced 15 TB per team | [Dropbox business pricing](https://www.dropbox.com/business/pricing) (note: page shows a limited-time offer ending Dec 8); [Dropbox Transfer help](https://help.dropbox.com/share/dropbox-transfer); [Replay add-on help](https://help.dropbox.com/installs/dropbox-replay-add-on) |
| **Dropbox Replay** (video review add-on) | Price not found | Raises Transfer to 250 GB | Dropbox cloud | [Replay add-on help](https://help.dropbox.com/installs/dropbox-replay-add-on) |
| **MASV** | Pay-as-you-go USD 0.25/GB after 15 GB free per month; yearly plans USD 58/month (250 GB) to 410/month (2 TB) | No limit stated | MASV cloud; free for 5 days, then USD 0.07/GB/month | [masv.io/pricing](https://masv.io/pricing) |
| **Frame.io** | Pro USD 15 per member (up to 5 members); Team USD 25 per member (up to 15); annual billing −13% | Storage-bound: Pro 2 TB + 2 TB per extra member; Team 3 TB + 2 TB per extra member | Frame.io (Adobe) cloud | [frame.io/pricing](https://frame.io/pricing) |
| **Filemail** | Pro USD 12/month (G2, Capterra CA); Business USD 12 (G2) or USD 18 (Capterra UK) per user | Pro: 250 GB; Business: "any size" | Filemail cloud; Business 1 TB per user | [Filemail Business](https://www.filemail.com/plans/business); [Filemail Pro](https://www.filemail.com/plans/pro); [G2](https://www.g2.com/products/filemail/pricing); [Capterra UK](https://www.capterra.co.uk/software/1016636/filemail) |
| **Blip** (closest to Pigeon: direct device-to-device plus a high-speed relay) | Free personal; commercial USD 25/month yearly or USD 30/month monthly, **per person** (each user subscribes separately) | "No file size limit"; internet sending through Blip's relay is limited by plan; LAN unlimited | Not stored in a cloud for delivery (reviewers describe it as peer-to-peer); account system on Blip servers | [blip.net/pricing](https://www.blip.net/pricing) and [blip.net/plans](https://blip.net/plans) (seen via search snippets; both returned HTTP 403 to our reader); [European Purpose review](https://europeanpurpose.com/news/blip-app-review-the-privacy-conscious-cross-platform-file-sharing-tool-your-team) |
| **Resilio** Active Everywhere (formerly Connect, business P2P sync) | Not public; aggregators list "from USD 7,500/year"; reviewers call it expensive for small teams | No limit (sync) | Peer-to-peer between the company's machines | [G2](https://www.g2.com/products/resilio-active-everywhere/pricing); [Software Advice](https://www.softwareadvice.com/server-backup/resilio-connect-profile/); [Resilio request pricing](https://resilio.com/request-pricing) |
| **Hightail** (OpenText) | Not found; still listed as active | 25 GB per file (Capterra) | OpenText cloud | [hightail.com/about-us](https://www.hightail.com/about-us); [Capterra](https://www.capterra.com/p/147183/Hightail/) |
| **Google Workspace** | Business Starter USD 7 / Standard 14 / Plus 22 per user (yearly); 8.40 / 16.80 / 26.40 flexible | Pooled storage 30 GB / 2 TB / 5 TB per user | Google cloud | [Google Workspace pricing](https://workspace.google.com/pricing); [Google support: Business edition pricing](https://support.google.com/a/answer/15400543) |
| **LucidLink** (cloud filesystem popular in post-production) | G2: Starter USD 7 per member (100 GB each), Business USD 32 per member (400 GB each); UK reseller: GBP 62 per TB/month | Storage-bound | Cloud object storage, streamed | [G2](https://www.g2.com/products/lucidlink/pricing); [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-fvx4xsqdjwbkg); [G-Cloud pricing doc, 2026-01-30](https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-15/documents/93417/461052283002657-pricing-document-2026-01-30-1117.pdf) |
| **Signiant Media Shuttle** | Quote only; third-party estimate ~USD 20 per seat | No limit | Company storage / cloud | [Signiant pricing](https://signiant.com/products/media-shuttle/pricing-packaging); [Shade review](https://shade.inc/blog/signiant-review-video-production) |
| **Tailscale** (network, not a file product; teams use it + SMB) | Personal free up to 6 users; Standard USD 8 per user; Premium USD 18 per user | n/a | Peer-to-peer network | [tailscale.com/pricing](https://tailscale.com/pricing); [Tailscale pricing v4, 2026-04-08](https://tailscale.com/blog/pricing-v4) |

### 1.3 What this table says, honestly

1. **Price anchors are high.** Per-person prices for "send big files" run USD 12–30. Pigeon at ~USD 6 is cheap, which helps in Uzbekistan/CIS and with tiny studios, but can signal "toy" to Western buyers. Price is not the lever; **trust, speed and "it is always there when I need it"** are.
2. **Every cloud tool solves the "receiver is offline" problem for free** because the cloud holds the file. That is the single biggest functional gap (§2.3).
3. **Blip already sells the same promise** (direct, no size limit, private) per person at USD 25–30, with a funded team, mobile apps and polish. For Pigeon to win against Blip it must be: open source, cheaper per team, **pull + push** (fetch from a teammate's shared folder without them doing anything, which Blip does not offer as far as we could see), read-only allow-listed folders, and a self-hostable relay. If buyers do not care about any of those, Blip wins.
4. **The "no storage" promise is real money for the buyer**: a video team that relays 1 TB/month through MASV pays about USD 250 (est.: 1,000 GB × USD 0.25) and on Frame.io/Dropbox fights storage caps. That is the strongest pitch line: *"No per-GB fees, no storage plan, no expiry."*

---

## 2. What Teams must include: day one vs later

### 2.1 Day one (the smallest paid product that is honest)

| Feature | Why it is needed on day one | Exists today? |
|---|---|---|
| **Team invite** | One admin creates the team; each member joins with an invite link + 4-word code; everyone is then paired with everyone (no N×N manual pairing). | No. Today pairing is one device to one device (invite + code). Design needs **Warden review** (team roster signed by the admin key; removing a member must cut them off on every device). |
| **Send to a person** (push) | "Send this folder to Aziz" is how teams think. Today Pigeon is pull-only (Get from someone's Share). Push can be built as "offer → receiver's app fetches automatically into a Pigeon Inbox folder". | No |
| **Get from a teammate's shared folder** (pull) | Pigeon's real difference vs Blip/WeTransfer: take the file without asking the teammate to do anything. | Yes (single-user pairing) |
| **Remove member / revoke device** | Required by any business. | Yes for single devices (`revoke`) |
| **Own fast relay** | Free public relay measured at 0.046 MB/s; a paid plan cannot depend on it. | Design exists (PR #18); not deployed (owner decided no paid services yet, DEVLOG Day 7) |
| **Resume + hash check** | Big files over home links will be interrupted. | Yes |
| **Local activity log on each device** | "Who sent what, when, did it finish": answers the first support question. Kept on the device, not on a server. | Partial (transfer history in app not verified) |
| **Clear "teammate is offline" status** | The honest answer to §2.3. | No |
| **Signed installers** | A paying business will not click "Run anyway". At least Windows signing (SignPath, free for OSS, eligibility unverified) and Apple Developer (USD 99/yr). | No |

### 2.2 Later (only after paying teams ask)

| Feature | Trigger to build |
|---|---|
| Admin allow-list policies (which folders members may share, read-only enforced) | 2+ paying teams ask |
| Central activity log for the admin (metadata only, end-to-end encrypted to the admin, opt-in) | First team with a compliance question; Warden design first |
| Team "mailbox" device (an always-on Mac mini / PC / NAS the team owns that accepts deliveries when the receiver is offline) | If interviews confirm the offline problem (likely) |
| Send to an **external** client (time-limited link) | Agencies and studios will ask; this is a different product (needs relay or mailbox in the path) |
| Phone app, browser client | Per GROWTH §3.4 |
| SSO, SCIM, invoices with VAT details, seat management UI | Teams of 10+ |

### 2.3 The "both computers must be on" limitation (the honest part)

Direct transfer means the sender's machine and the receiver's machine are online **at the same time** for the whole transfer. Cloud tools decouple them: upload now, download whenever.

| Situation | Cloud tools (WeTransfer, Dropbox, Frame.io) | Pigeon Teams |
|---|---|---|
| Editor exports at 19:00 and goes home; colorist downloads at 09:00 | Works | **Fails** unless the editor's machine stays on (and awake) all night |
| Both at desks, same office | Works, but upload + download over the internet | **Much faster**: LAN speed, nothing leaves the building |
| Both online, different cities | Works; receiver usually waits for the upload to finish (tool-dependent) | Works; one hop; speed = min(sender upload, receiver download); starts at once |
| 500 GB project | Storage plan and per-GB fees | No storage, no fees; time bound by upload speed |
| Laptop closes mid-transfer | Upload pauses; resumes later | Pauses; resumes when both are online again (resume exists) |

Mitigations, in order of preference:
1. **Say it on the pricing page.** "Pigeon sends directly. Both computers need to be on. Best for teams that work at the same time." Hiding it would cost trust and refunds.
2. **Queued send**: the sender's app remembers the job and finishes it automatically when both are online (ROADMAP already has a request queue while the Mac sleeps, week 4).
3. **Keep-awake while sending** (prevent sleep during an active transfer).
4. **Team mailbox device** owned by the team (office Mac mini or NAS). Files never touch Pigeon's servers, so the promise holds. Later feature.
5. **Do not** add relay-side storage for v1: it breaks "nothing stored in a cloud", turns Pigeon into a storage business with storage costs and a bigger security surface.

**What would have to be true for Teams to win:** most transfers in the target team happen while both people are working (same office or same hours), or the team already has an always-on machine. Interview question 5 tests exactly this.

---

## 3. Pricing

### 3.1 Options

| Option | Example | For | Against |
|---|---|---|---|
| A. Per seat, monthly | USD 5 per person per month (owner's proposal) | Simple, scales with team | Payment fees eat small charges (Paddle 5% + 50¢ on USD 5 = **15%**, est.: 0.25 + 0.50 = 0.75); seat-counting UI needed on day one |
| B. Per seat, yearly | USD 48 per person per year (USD 4/month) | Cash up front, lower churn | Hard to sell before trust exists |
| **C. Flat per team** | **USD 29/month or USD 290/year for up to 5 people** | One decision for the studio owner; fee share 6.7% (est.: 1.45 + 0.50 = 1.95 of 29); matches the "team of 4–5" idea; easy to explain in UZ/RU/EN | Leaves money on the table for 2-person teams; needs a seat cap |
| D. Free team trial | 30 days, full features, no card | Lets teams test on real projects; card-less trials fit a no-tracking brand | Some teams use the trial for one project and leave |
| E. Usage-based (per GB relayed) | Like MASV | Matches relay cost | Contradicts the pitch "no per-GB fees" |

### 3.2 Recommendation (test, not final)

- **Test price: USD 29 per team per month, or USD 290 per year (2 months free), up to 5 people; each extra person USD 6/month.** Effective ~USD 5.80 per person, close to the owner's USD 5 idea but billed once per team.
- **30-day free team trial, no card.** Then the admin pays.
- **Founding-team offer for the first 5 pilot teams:** 50% off for the first year in exchange for a monthly 20-minute feedback call. (Draft; owner decides.)
- **Regional price** for Uzbekistan/CIS paid in UZS via Payme/Click (see §4): test around UZS-equivalent of USD 15–20 per team (est., to be checked in interviews; purchasing power differs a lot).
- Core product stays free for personal use (two own computers), per GROWTH §5.1. Teams is the paid tier.

**How to test the price without software:** in each interview (§5.1, question 9–10) show the price and ask what they pay today for the same job. A price is "right" when at least 3 of 5 pilot teams say yes *with money* (pre-pay or signed founding offer), not with words.

### 3.3 Revenue math (est.)

| Teams paying | Monthly revenue | Paddle fees (5% + 50¢ per payment) | Relay + signing costs | Net before tax |
|---|---|---|---|---|
| 5 | USD 145 | ~USD 9.75 | ~USD 15 (VPS ~USD 6 + Apple USD 99/yr ≈ 8.25) | ~USD 120 |
| 20 | USD 580 | ~USD 39 | ~USD 20 | ~USD 520 |
| 50 | USD 1,450 | ~USD 97.50 | ~USD 30 (2 relays) | ~USD 1,320 |

Assumes monthly billing at USD 29 and that relay traffic fits in included VPS traffic (§3.4). Yearly billing lowers per-payment fees.

### 3.4 The relay cost trap

- iroh hosted relay (n0 Pro): USD 19/month with 100 GB egress, then **USD 0.09/GB** ([iroh.computer/pricing](https://iroh.computer/pricing)). One video team relaying 500 GB/month would cost about USD 36 in overage alone (est.: 400 GB × 0.09), **more than the team pays**.
- Self-hosted iroh-relay on a small EU VPS: Hetzner EU cloud plans include **20 TB traffic per month**, overage about EUR 1 per TB ([Hetzner cloud pricing](https://hetzner.com/cloud/pricing); [Better Stack review 2026](https://betterstack.com/community/guides/web-servers/hetzner-cloud-review/); plan prices changed in 2026 and are not verified). 20 TB covers ~40 teams at 500 GB relayed each (est.).
- **Conclusion:** Teams requires **Pigeon's own relay** (design in PR #18) before charging. Most transfers should still go direct; the relay is the fallback.

---

## 4. Getting paid as a seller in Uzbekistan

| Provider | Seller in Uzbekistan supported? | Payout | Fees | Verdict | Source |
|---|---|---|---|---|---|
| **Lemon Squeezy** | Uzbekistan **is** on its bank-payout list, **but** it stopped accepting new sellers on 2026-11-16 and stops processing on **2027-03-31** | Bank / PayPal | 5% + 50¢ (historical) | **Not an option** | [LS supported countries (banner on page)](https://docs.lemonsqueezy.com/help/getting-started/supported-countries); [Michael Tsai, 2026-11-19](https://mjtsai.com/blog/2026/11/19/lemon-squeezy-shutting-down/); [checkoutpage.com](https://checkoutpage.com/blog/lemon-squeezy-shutting-down) |
| **Stripe Managed Payments** (Stripe's replacement for LS) | **No.** Business must be in one of 37 listed locations (US, CA, EU/EEA, GB, CH, AU, HK, JP, SG); UZ is not listed | n/a | 3.5% + Stripe processing | Not an option | [Stripe MP eligibility](https://docs.stripe.com/payments/managed-payments/eligibility) |
| **Paddle** | **Likely yes.** Paddle "works with software businesses anywhere in the world" except a listed set of 28 sanctioned/unsupported places; **Uzbekistan is not on that list**. Account approval is still a review. | Wire transfer or Payoneer (USD); PayPal also mentioned; a USD 15 SWIFT fee may apply for some countries; minimum payout around USD 100 | **5% + 50¢** per checkout transaction, Paddle is merchant of record (handles VAT/sales tax) | **Recommended first try** | [Paddle supported countries](https://www.paddle.com/help/legal/sanctions/which-countries-are-supported-by-paddle); [Paddle pricing](https://www.paddle.com/pricing); [Paddle: when and how do I get paid](https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid) |
| **Dodo Payments** | Uzbekistan is on its accepted-countries list (ID-based verification) | Bank payout; for non-US/India merchants a payout fee of USD 5 + 2.5% is reported (sources conflict) | 4% + 40¢, plus surcharges (+1.5% international cards, +0.5% subscriptions per a third-party calculator) | **Backup.** Younger company; higher all-in cost | [Dodo accepted countries](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories); [Dodo pricing](https://dodopayments.com/pricing); [Dodo fee structure](https://docs.dodopayments.com/miscellaneous/pricing-and-fee-structure) |
| **Freemius** | Uzbekistan is on its payout-country list; method per country not stated (PayPal / Payoneer / wire / Wise) | Varies | Not checked | Backup; built mainly for WordPress/SaaS sellers | [Freemius supported countries](https://freemius.com/help/documentation/selling-with-freemius/supported-countries/) |
| **Gumroad** | **Unverified.** Bank deposits "for most countries", otherwise PayPal only; if PayPal does not work you cannot use Gumroad | Bank or PayPal | 10% + 50¢ plus card processing (aggregators) | **Avoid**: PayPal does not work for receiving in Uzbekistan, and the bank list could not be checked | [Gumroad help: getting paid](https://gumroad.com/help/article/13-getting-paid); [checkoutpage.com: Gumroad fees](https://checkoutpage.com/blog/gumroad-fees) |
| **PayPal** (directly) | **No** for receiving; Uzbekistan is described as the only Central Asian country where PayPal does not operate; integration talks reported, no launch date | n/a | n/a | Not an option | [intellinews](https://www.intellinews.com/why-does-uzbekistan-remain-sole-country-in-central-asia-where-paypal-is-not-operational-390961); [Times of Central Asia](https://timesca.com/paypal-set-for-integration-in-uzbekistan-pending-central-bank-talks/) |
| **Payme / Click** | Yes, domestic. Click lets **self-employed** sellers (with a self-employment certificate from Soliq) accept payments after registration; website integrations (Shop API / Merchant API) need a business check and a negotiated commission. Payme accepts self-employed, sole proprietors and companies (third-party guide). | UZS to a local account | Negotiated; not published | **Use for Uzbek customers only** (UZS, Uzcard/Humo). Does not help with foreign customers. | [Click Business: self-employed](https://business.click.uz/en/employed); [Click Business](https://business.click.uz/en); [sayt.uz: Uzcard/Humo integration](https://sayt.uz/en/blog/uzcard-humo-tolov-integratsiya); [TGShop Payme doc](https://docs.tgshop.io/osnovnye-nastroiki/sposoby-oplaty/payme) |

**Recommendation:** apply to **Paddle** (owner, when the go gate in §6 passes; Paddle reviews the website, pricing page, terms and refund policy). Keep **Dodo Payments** as the backup. Add **Click** (self-employed route) for local teams paying in UZS. Ask a local accountant about tax status (self-employed, sole proprietor, or IT Park residency; IT Park lists 7.5% personal income tax for residents per [IT Park / outsource.gov.uz](https://outsource.gov.uz/en/media/tax-incentives-for-startups-and-foreign-investors-in-uzbekistans-it-sector)). Compass is not a tax adviser; this needs a professional.

---

## 5. Finding the first 5 teams

### 5.1 Customer interview script (10 questions, 20 minutes)

Rules: ask about **the past**, not opinions about the future; do not pitch until question 9; take notes without names (team type, size, city only); get verbal consent to take notes. Notes go to `docs/strategy/interviews/` with no personal data.

1. Tell me about the last time someone on your team had to get a large file or folder from a teammate. What was it, how big, and what did you use?
2. How often does that happen in a normal week? Roughly how many GB move inside the team per week?
3. What tools do you pay for today for storage or sending files? How much per month in total?
4. What was the most annoying part the last time? (Wait. Then: what did it cost you: hours, a missed deadline, extra money?)
5. When files move, are both people usually at their computers at the same time? Is any computer in your team always on (office PC, Mac mini, NAS)?
6. Do you send big files to **clients** too, or mostly inside the team? Which is more painful?
7. Is there any rule (from a client or your company) about where files may be stored, for example "not in a US cloud" or "not on Telegram"?
8. Who decides and pays for tools in your team? How did you choose the current one?
9. (Show the 60-second demo.) What would stop you from using this next week?
10. If it cost USD 29 per month for the team (or the UZS equivalent), would you start a 30-day trial with real work? What would you stop paying for if it worked?

Signals to record per interview: GB/week, current spend, "both online" yes/no, always-on machine yes/no, internal vs client pain, decision maker, willingness to pilot (yes/no), willingness to pre-pay (yes/no).

### 5.2 Twenty kinds of places to find teams (types and communities, no private individuals)

| # | Where | Why |
|---|---|---|
| 1 | Wedding and event videography studios in Tashkent, Samarkand, Bukhara | Biggest raw files, small teams, price-sensitive, owner can speak UZ/RU |
| 2 | Uzbek video production and advertising studios (commercials, music videos) | Editors + colorists + motion designers, often split between office and home |
| 3 | Photo studios with remote retouchers (weddings, product, e-commerce photography) | Clear send-retouch-return loop |
| 4 | Small architecture and interior-design bureaus with remote visualizers (archviz) | Heavy 3D/render files, freelancers outside the office |
| 5 | IT Park Uzbekistan resident studios doing design, video or game art | Organised community, used to paid tools |
| 6 | Uzbek and CIS Telegram channels/chats for video editors and motion designers | Where the habit to replace (Telegram) lives |
| 7 | Uzbek and CIS Telegram chats for photographers and retouchers | Same |
| 8 | YouTube production teams (channel owner + remote editors) | Weekly raw-footage handoff |
| 9 | Podcast and video-podcast production teams | Multi-track audio + video, remote editors |
| 10 | Small post-production houses abroad (2–10 people) found through public company directories | Western price anchors (USD 25/person) |
| 11 | Online forums for editors and colorists (e.g. Lift Gamma Gain, Creative COW) | Professionals discuss workflows; read rules before posting |
| 12 | Reddit communities r/editors, r/VideoEditing, r/colorists, r/vfx | Large professional audiences; strict self-promotion rules |
| 13 | Blender, 3D and archviz communities (Blender Artists forum, r/blender, r/archviz) | Render artists working in small remote teams |
| 14 | Indie game studios (r/gamedev, indie dev Discords), only for "send a build to testers" | Secondary segment |
| 15 | Drone and aerial filming teams | Very large raw files, field + editing split |
| 16 | Small marketing and SMM agencies with in-house video | Mixed files, many in Uzbekistan |
| 17 | University film and media departments, student film crews | Free users today, buyers later; great feedback |
| 18 | Coworking spaces and creative hubs in Tashkent | Many small teams under one roof; one talk reaches many |
| 19 | Freelance marketplaces' creative categories (as a place to learn workflows, not to spam) | See how distributed teams hand off files |
| 20 | Open-source and self-hosting communities (r/selfhosted, iroh community) | Technical early adopters who run teams and trust open code |

Approach order: rows 1–7 and 18 first (owner's language and network, fastest to meet in person), then 10–13.

### 5.3 Outreach drafts (DRAFTS ONLY: the owner decides whether, where and to whom to send; check each community's rules first)

**English, direct message to a studio's public business contact**

> Hi! I'm building Pigeon, an open-source app that sends big files between a team's computers directly: no upload to a cloud, no size limit, nothing stored on our servers. I'm not selling anything yet. I'm trying to understand how small video, photo and 3D teams move heavy files today and what annoys them about it. Would you have 20 minutes for a call this week or next? Happy to share what I learn from other studios. Thanks!

**Uzbek (lotin yozuvida)**

> Assalomu alaykum! Men Pigeon degan ochiq kodli dastur ustida ishlayapman. U jamoadagi kompyuterlar o'rtasida katta fayllarni bulutga yuklamasdan, to'g'ridan-to'g'ri yuboradi: hajm cheklovi yo'q, fayllar hech qayerda saqlanmaydi. Hozircha hech narsa sotmayapman. Video, foto yoki 3D bilan ishlaydigan kichik jamoalar bugun og'ir fayllarni qanday almashishini va nimasi noqulay ekanini tushunmoqchiman. Shu yoki keyingi haftada 20 daqiqalik suhbatga vaqtingiz bo'larmidi? Boshqa studiyalardan bilganlarimni siz bilan ham bo'lishaman. Rahmat!

**Russian**

> Здравствуйте! Я делаю Pigeon — открытое приложение, которое передаёт большие файлы между компьютерами команды напрямую: без загрузки в облако, без ограничения размера, ничего не хранится на наших серверах. Пока ничего не продаю. Хочу понять, как небольшие команды, работающие с видео, фото и 3D, сегодня передают тяжёлые файлы и что в этом раздражает. Найдётся 20 минут на созвон на этой или следующей неделе? Поделюсь тем, что узнаю от других студий. Спасибо!

**Community post (EN; owner adapts to UZ/RU; only where the rules allow)**

> Question for small video/photo/3D teams: how do you move 50–500 GB between teammates today? I'm building an open-source tool that sends files computer-to-computer with no cloud and no size limit, and I'd like to learn from real workflows before building team features. Not selling anything. If you have 20 minutes, reply or DM; I'll share a summary of what I learn.

**Pilot invite (after a good interview)**

> Thanks for the call. Would your team try Pigeon on one real project for two weeks? It's free during the pilot. I'll help you install it, and we'll check in once a week for 15 minutes. If it doesn't save you time, tell me and we'll stop. Honest limitation up front: both computers need to be on while a file is sending.

---

## 6. Go / no-go criteria before building Teams

### Gate A (day 30): build the Teams MVP or not

Build only if **all** are true:

| # | Criterion | Measured how |
|---|---|---|
| A1 | **15+ interviews** with teams of 3–15 people in the target segments | Interview notes |
| A2 | **10+ of them** move **≥ 50 GB per week** inside the team | Q2 |
| A3 | **8+ of them** say transfers mostly happen while both people are working, **or** they have an always-on machine | Q5 |
| A4 | **5 teams** agree to a free 2-week pilot on today's app (pairwise pairing, no Teams features) | Pilot sign-up |
| A5 | **3+ pilot teams** complete ≥ 3 real transfers each in week 2 **without being reminded** | Their weekly report (no telemetry) |
| A6 | **3+ teams** say yes to the test price with money (pre-pay or signed founding offer) | Founding offer |
| A7 | In pilots, **≥ 70%** of transfers went direct (not relay) | Route shown after each transfer, reported by pilot teams |

**No-go signals** (any one): the main pain is client delivery, not internal; teams refuse "both computers on" and have no always-on machine; teams are happy on LucidLink/Frame.io/Dropbox and only complain about price; fewer than 3 teams use it in week 2 unprompted. Then: keep Teams on the roadmap as "later", keep the personal product free, and revisit in 3 months.

### Gate B (day 90): start charging or not

Charge only if: the own relay is live and tested (5 GB relay-only transfer, hash match), installers are signed at least on Windows, Paddle (or backup) account approved, and **3 of 5 pilot teams convert** to paid at the test price.

---

## 7. 30 / 60 / 90-day plan for Teams

Tags: **[free]**, **[money]**, **[owner]** (owner decides, approves or performs). No contact with anyone happens without the owner.

### Days 1–30: learn, no Teams code

| # | Step | Tag | Who | Done means |
|---|---|---|---|---|
| 1 | Owner chooses which drafts in §5.3 to use and where | free, owner | Owner | List of chosen places |
| 2 | 15 interviews (EN/UZ/RU) using §5.1 | free, owner | Owner runs; Compass summarises | 15 anonymised notes in `docs/strategy/interviews/` |
| 3 | 60-second demo of today's app (two computers, send a big folder, hash match) | free | Frame | MP4 + contact sheet |
| 4 | Pilot kit: one-page install guide in EN/UZ/RU, weekly 3-question check-in form (plain text, no tracker) | free | Atlas, Plume | Doc in PR |
| 5 | 5 pilot teams on today's app | free, owner | Owner; Atlas supports | 5 teams paired |
| 6 | Warden: threat model sketch for team roster, push/inbox and member removal | free | Warden | Design doc in PR |
| **Goals** | **15 interviews, 5 pilot teams, Gate A decision recorded in DEVLOG** | | | |

### Days 31–60: build the smallest Teams (only if Gate A passed)

| # | Step | Tag | Who | Done means |
|---|---|---|---|---|
| 7 | Own relay on a small EU VPS (PR #18 design) | money (~USD 5–8/mo), owner | Anvil, Warden | 5 GB relay-only transfer, hash match, measured MB/s |
| 8 | Team invite + roster + remove member | free | Anvil, Canvas, Warden, Proof | Tests green on macOS/Windows; removed member refused |
| 9 | Send to person → Inbox, queued send, keep-awake while sending, "teammate offline" status | free | Anvil, Canvas, Proof | E2E test: queued send completes after receiver comes online |
| 10 | Windows signing (SignPath application) and Apple Developer decision | free / money (USD 99/yr), owner | Warden, owner | Signed build or written decision |
| 11 | Pricing page draft (shows the "both computers on" limitation), terms and refund policy drafts | free, owner | Plume, Compass | PR with screenshots |
| 12 | Owner applies to Paddle; prepares Click self-employed route for UZ | free, owner | Owner | Application submitted / answer |
| **Goals** | **Teams MVP in all 5 pilot teams; ≥ 70% direct transfers; ≥ 100 GB moved per team over 2 weeks (self-reported)** | | | |

### Days 61–90: ask for money

| # | Step | Tag | Who | Done means |
|---|---|---|---|---|
| 13 | Founding-team offer to the 5 pilot teams | owner | Owner | Offer sent by owner |
| 14 | Paddle checkout (or backup) live on the pricing page | owner | Plume, owner | Test purchase refunded |
| 15 | Next 10 teams from §5.2 rows 10–13 (international) | free, owner | Owner | 10 trials started |
| 16 | Compass review against Gate B; update this doc | free | Compass | Updated TEAMS.md |
| **Goals** | **3 paying teams (≈ USD 87 MRR at test price, or ≈ USD 44 with founding discount), 10 trials, churn 0 in first month** | | | Below 2 paying teams: stop Teams, stay personal + open source. |

---

## 8. What Compass could not verify

- **Paddle approval for an individual or small company in Uzbekistan.** Uzbekistan is not on Paddle's unsupported list, but onboarding is a review; we found no case study of an Uzbek seller. Payout method availability (wire to an Uzbek bank vs Payoneer) is not confirmed for UZ.
- **Gumroad's bank-payout country list** (page did not render). Gumroad is marked "avoid" mainly because PayPal cannot receive in Uzbekistan.
- **Dodo Payments' real payout fee** for Uzbek merchants (sources conflict) and **Freemius'** payout method for Uzbekistan.
- **Payme and Click merchant commissions** (negotiated, not published) and whether Click's self-employed route allows website/app subscriptions or only one-off payments.
- **Tax treatment** of foreign software sales for a self-employed person or IT Park resident in Uzbekistan (needs an accountant).
- **WeTransfer official prices** (official pricing page did not load; prices from aggregators confirmed 2026-11-30) and the exact per-transfer cap on Ultimate/Teams (no limit vs 1 TB).
- **Blip**: official pages returned HTTP 403; prices come from search snippets of blip.net; whether Blip queues deliveries when the receiver is offline; its relay limits per plan.
- **Filemail Business price** (USD 12 vs 18 per user), **Dropbox Replay add-on price**, **Signiant**, **Resilio** and **LucidLink** list prices (not public or conflicting).
- **Hightail** status beyond "still listed as active".
- **4K ProRes data rates and game/3D/architecture file sizes**: only the 1080p ProRes figure is from Apple; the rest are estimates.
- **Hetzner** 2026 VPS prices and whether one small VPS can relay multiple teams at useful speed (bandwidth per instance not checked).
- **Whether teams really accept "both computers on"**: no data until interviews; this is the riskiest assumption.
- **Reddit evidence**: Reddit is blocked for automated reading here (same as GROWTH.md), so no forum quotes from r/editors etc.
- Whether the current desktop app keeps a transfer history usable as an activity log.
