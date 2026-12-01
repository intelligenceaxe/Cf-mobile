# Cf-mobile — Capture Spec (apps-remix)

- Date: 2026-12-01
- Method: triangulate capture — 3 parallel legs (live API scan of Jamie's Cloudflare account; zone-level dashboard feature map from developers.cloudflare.com; account-level + products feature map, same source rule), every claim verified against its source, UNVERIFIED items and Unknowns labelled. Full evidence: `cf-log.md` and `cf-log-parts/01–03`.
- Reference product: the Cloudflare dashboard (dash.cloudflare.com) + Cloudflare v4 API. Inspired by, never copied: this spec records behaviour and data only — no code, copy, assets, or branding from the reference.

## The core loop

**One sentence:** A site owner signs in once with an API token, then repeatedly opens a zone to check its traffic, fix a DNS record, or purge the cache — and each payoff is a few taps from the zone list that is the app's home screen.

Tap count (mobile build, cold open → completed core action):

| Action | Path | Taps |
|---|---|---|
| Check traffic | home (zone list) → tap zone → Analytics visible on zone home | 1–2 |
| Edit a DNS record | tap zone (1) → DNS (2) → tap record (3) → edit → Save (4) | 4 |
| Purge everything | tap zone (1) → Caching (2) → Purge Everything → confirm (3–4) | 3–4 |
| Flip a key setting | tap zone (1) → Settings (2) → toggle (3) | 3 |

The reference loop on desktop is the same actions behind a full login, account/zone pickers, and left-nav hunting; the mobile loop's win is that the zone list is home and sign-in is once, not per session.

## Feature map summary

Full fixed-shape records (feature | user action | system response | data touched | class | evidence) live in `cf-log.md` §3–4 and `cf-log-parts/02-zone-features.md` / `03-account-features.md`.

| Source | Total | Core-loop | Supporting | Decoration |
|---|---|---|---|---|
| Zone-level dashboard (leg 2) | 60 | 8 | 50 | 2 |
| Account-level + products (leg 3) | 63 | 17 | 40 | 6 |
| **Combined** | **123** | **25** | **90** | **8** |

UNVERIFIED and excluded from all counts: 13 items (leg 2) + 16 groups (leg 3) — listed in full under "v1 scope" below and in `cf-log.md` §5.

Live-account ground truth (leg 1): 1 account, 38 zones (all active, all Free Website plan), 166 DNS records across the 10 detailed zones, 18 Workers scripts, 10 Pages projects, 23 Tunnels, 10 account API tokens, 6 R2 buckets, 5 KV namespaces, 2 D1 databases, 1 registrar domain, 1 Durable Objects namespace, 0 Queues, 0 Stream videos.

## Data model

Only entities and fields the API or dashboard actually surfaced during capture (legs 1–2 evidence). Fields never surfaced are not claimed.

| Entity | Fields surfaced | Evidence |
|---|---|---|
| Account | id, name, type (`standard`), created_on, settings: enforce_twofactor, oauth_app_access_enabled, api_access_enabled | Leg 1, GET /accounts |
| Zone | id, name, status (`active`), type (`full`), plan: name (`Free Website`), legacy_id (`free`) | Leg 1, GET /zones |
| DNS record | type, name, content, proxy status (proxied / DNS-only), TTL | Leg 2, DNS create/edit records (doc-cited); leg 1 confirms types in use: A, AAAA, CNAME, MX, SRV, TXT |
| Zone settings | ssl (mode), security_level, cache_level, always_use_https, brotli, development_mode, minify {css, html, js} | Leg 1, GET /zones/<id>/settings (all 10 detailed zones) |
| Workers route | belongs to a zone; count per zone observed (0–2). Pattern/script fields not itemised in capture | Leg 1, GET /zones/<id>/workers/routes |
| Certificate pack | count per zone observed (1 on all 10 detailed zones). Fields not itemised in capture | Leg 1, GET /zones/<id>/ssl/certificate_packs |
| Worker script | name | Leg 1, GET /accounts/<id>/workers/scripts (18) |
| KV namespace | title | Leg 1 (5) |
| R2 bucket | name | Leg 1 (6) |
| Pages project | name | Leg 1 (10) |
| D1 database | name | Leg 1 (2) |
| Tunnel | name | Leg 1, GET /accounts/<id>/tunnels (23) |
| Registrar domain | domain name | Leg 1 (1: talltimbers.app) |
| API token | name, status (`active`); policies: type (Account/User/Zone), resource rules, permissions; secret shown once at creation (`cfut_` format), optional expiration + client IP filtering | Leg 1 (10 account tokens, names + status); leg 3 token-creation records |
| Zone analytics | requests, bandwidth / data transfer, unique visitors, page views, visits, API requests, requests by country | Leg 2, Traffic analytics record |
| Queue / Durable Objects namespace / Stream video | existence + count only (0 / 1 / 0 on this account) | Leg 1 |

Not modelled (no evidence surfaced): firewall rules and page rules as data — both endpoints failed against this account's credential (see cf-log.md §6); their shapes must come from the Rulesets API and a user-token read before any build claims them.

## Onboarding path

### Reference (web dashboard)
1. Sign up / sign in at the dashboard — email + password, SSO, or social login (Apple / Google / GitHub). *(Leg 3, sign-in record.)*
2. Add a website (zone) and complete activation — every zone on this account sits at status `active`, the end state of that path. *(Leg 1.)*
3. First payoff: the zone proxies traffic and its Analytics → Traffic tab shows requests, bandwidth, and visitors. *(Leg 2, Traffic analytics record.)*
Gates: an account is required before anything; zone activation sits between adding a site and the first payoff.

### Cf-mobile (this build)
1. Install → Sign-in screen: paste an API token (user token or account token — the app branches, see cf-log.md §6.3).
2. The app verifies the token and loads the account's zones. First payoff = the zone list, populated.
Gates, named honestly: the token itself is minted in the web dashboard (My Profile → API Tokens, or Manage Account → API Tokens) using a template (e.g. "Edit zone DNS") or a custom policy; the secret is shown **once** at creation, so the paste must happen then or the token must be re-created. There is no in-app token creation in v1 — the app deep-links to the dashboard token page instead of cloning the login flow.

## v1 scope recommendation

### v1 — the core loop, nothing else
1. **Token sign-in** — paste token, verify, branch user-token vs account-token endpoints; sign-out; token stored on-device only.
2. **Zones** — list all zones (name, status, plan), search, tap to open. Zone home shows status + the 7 captured settings.
3. **DNS CRUD** — list records by zone; create / edit / delete; proxy-status toggle; origin-IP update (edit A/AAAA content). The 5 core-loop DNS records from leg 2.
4. **Cache purge** — Purge Everything (with confirm) and Custom Purge by URL.
5. **Key settings toggles** — SSL encryption mode, Always Use HTTPS, security level, cache level, Brotli, Development Mode. Exactly the settings leg 1 verified on every detailed zone.
6. **Analytics overview** — zone traffic summary (requests, bandwidth, unique visitors, requests by country) via the GraphQL Analytics API (leg 3, core-loop).

### After v1 — supporting, in this order
Workers scripts list + per-zone routes view; certificate packs view; account API tokens list (names + status, mirroring leg 1's safe read); read-only account resource lists (Pages projects, KV namespaces, R2 buckets, D1 databases, Tunnels, registrar domains); WAF posture read via the **Rulesets API** (not the deprecated firewall endpoint); account analytics.

### Excluded from v1 — decoration and heavy surfaces
Web3; Custom Pages editing; Zaraz; Stream and Images management; Zero Trust administration (Access/Gateway/WARP); Registrar purchase flows; billing and member management; Workers code editing/deployment from the phone.

### UNVERIFIED — explicitly not in v1 scope until verified
From leg 2: Auto Minify dashboard toggle (deprecated); DNSSEC enablement flow; HTTP/3 and gRPC toggles; HTTP/2 / HTTP/2-to-Origin / 0-RTT / IPv6 / Pseudo IPv4 / IP Geolocation toggles; a zone-dashboard Access surface; Custom Purge by hostname; Caching Level / Always Online / Cache Reserve surfaces; Edge Certificates management page; standalone Security Analytics surface; classic Custom Pages (challenge/block templates); Pause Cloudflare on Site; Polish / Mirage / Image Resizing / Speed Brain / Cloudflare Fonts.
From leg 3: token roll flow; account home as a distinct overview surface; account rename/general settings; Web Analytics site-setup flow; Stream dashboard flows (upload, live inputs, playback, captions, signed URLs, analytics); Images variants/transformations/signed URLs/deletion; D1/R2/Queues/Durable Objects/Hyperdrive/Vectorize dashboard management flows; Workers rollback/versions/custom-domains/secrets/cron UI; Zero Trust device posture, WARP enrolment, Tunnel public-hostname routing steps; Notifications destinations/history/test-send; member removal and invite management, full role tables; billing plan-comparison matrix; Registrar search/purchase/WHOIS/auto-renew UI.

What would verify them: opening the specific doc pages whose reads failed (DNSSEC, HTTP/3, gRPC), targeted doc reads for the leg-3 groups, or one driven dashboard walkthrough — see `cf-log.md` §7 (Unknowns).
