# Cf-mobile — Capture Log (cf-log.md)

- Date: 2026-12-01 (scan executed 2026-12-01 04:46–04:56 UTC)
- Method: triangulate capture for apps-remix — decompose, fan out 3 parallel legs against primary sources only, verify every claim, synthesize with UNVERIFIED items and Unknowns labelled.
  - Leg 1: live account scan via the Cloudflare v4 API (fleet helper `cloudflare_api.py`, vaulted account token drawn per call). Read-only. Full record: `cf-log-parts/01-account-scan.md`.
  - Leg 2: zone-level dashboard feature map from developers.cloudflare.com docs only, every record citing the doc page read. Full record: `cf-log-parts/02-zone-features.md`.
  - Leg 3: account-level + products feature map, same method. Full record: `cf-log-parts/03-account-features.md`.
- Account scope: 1 account — "Axetechnology@icloud.com's Account" (id `9f3d8e81b7b15ddbe6a25ba8169c57ba`, type standard, created 2026-07-15). 38 zones, all active, all on the Free Website plan. Detailed per-zone scan capped at the first 10 zones (28 zones listed-only).
- Safety: no token values, DNS record contents/names, or IP addresses were recorded in any capture file (leg 1 verified by grep).

## 1. Live account scan — full call log (leg 1, verbatim)

131 API attempts. 76 did not return HTTP 200: 43 transient transport errors (egress-proxy chunked-encoding / KeyHub draw tracebacks, no HTTP response — every affected endpoint succeeded on a later pass), 9 × 202 pending_approval (KeyHub release waits at scan start, resolved by Jamie's approval taps; the token was then re-flagged to standard sensitivity and 202s stopped), 11 × 410, 11 × 400, 2 × 403. Every enumerated data point was ultimately retrieved except the three genuinely unsupported endpoints listed under Unknowns.

| # | Method | Path | HTTP status | Result summary |
|---|---|---|---|---|
| 1 | GET | `/user` | 202 | pending_approval — KeyHub release 1d3a287c810544c7 (pre-scan probe) |
| 2 | GET | `/user` | 403 | API reached after approval: code 9109 'Valid user-level authentication not found' (account token, not a user token) |
| 3 | GET | `/accounts` | 202 | pending_approval — KeyHub release f7b836882b23487c (pre-scan probe) |
| 4 | GET | `/zones?per_page=50` | 202 | pending_approval — KeyHub release f7b836882b23487c (pre-scan probe) |
| 5 | GET | `/user` | 202 | pending_approval — KeyHub release 9c95688579bd4de3 (aborted driver run, parser bug; superseded by main run) |
| 6 | GET | `/accounts` | 202 | pending_approval — same aborted driver run |
| 7 | GET | `/zones?per_page=50` | 202 | pending_approval — same aborted driver run |
| 8 | GET | `/user` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 9 | GET | `/accounts` | 202 | pending_approval (pending_approval release_id=55cab53210314545) |
| 10 | GET | `/accounts` | 200 | 200 — 1 account |
| 11 | GET | `/zones?per_page=50` | 202 | pending_approval (pending_approval release_id=f136f7c17b2e44db) |
| 12 | GET | `/zones?per_page=50` | 200 | 200 — 38 zones (1 page) |
| 13 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/dns_records?per_page=100` | 200 | 200 — 8 records, types {'CNAME': 2, 'MX': 5, 'TXT': 1} |
| 14 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/settings` | 200 | 200 — settings returned |
| 15 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/workers/routes` | 200 | 200 — 0 routes |
| 16 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 17 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 18 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 19 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/dns_records?per_page=100` | 200 | 200 — 25 records, types {'AAAA': 1, 'CNAME': 14, 'MX': 1, 'SRV': 5, 'TXT': 4} |
| 20 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/settings` | 200 | 200 — settings returned |
| 21 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 22 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 23 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 24 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 25 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/dns_records?per_page=100` | 200 | 200 — 2 records, types {'A': 2} |
| 26 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/settings` | 200 | 200 — settings returned |
| 27 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 28 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/ssl/certificate_packs` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 29 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/firewall/rules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 30 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 31 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/dns_records?per_page=100` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 32 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/settings` | 200 | 200 — settings returned |
| 33 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 34 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 35 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 36 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 37 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/dns_records?per_page=100` | 200 | 200 — 2 records, types {'CNAME': 2} |
| 38 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/settings` | 200 | 200 — settings returned |
| 39 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/workers/routes` | 200 | 200 — 0 routes |
| 40 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 41 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 42 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 43 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/dns_records?per_page=100` | 200 | 200 — 0 records, types {} |
| 44 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/settings` | 200 | 200 — settings returned |
| 45 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 46 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/ssl/certificate_packs` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 47 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/firewall/rules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 48 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 49 | GET | `/zones/ecc49418de1ec1198c849353b4042615/dns_records?per_page=100` | 200 | 200 — 2 records, types {'A': 2} |
| 50 | GET | `/zones/ecc49418de1ec1198c849353b4042615/settings` | 200 | 200 — settings returned |
| 51 | GET | `/zones/ecc49418de1ec1198c849353b4042615/workers/routes` | 200 | 200 — 1 routes |
| 52 | GET | `/zones/ecc49418de1ec1198c849353b4042615/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 53 | GET | `/zones/ecc49418de1ec1198c849353b4042615/firewall/rules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 54 | GET | `/zones/ecc49418de1ec1198c849353b4042615/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 55 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/dns_records?per_page=100` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 56 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/settings` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 57 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 58 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 59 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/firewall/rules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 60 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 61 | GET | `/zones/3ee8adee699295d7c54255ee3344046a/dns_records?per_page=100` | 200 | 200 — 61 records, types {'A': 2, 'CNAME': 53, 'MX': 2, 'TXT': 4} |
| 62 | GET | `/zones/3ee8adee699295d7c54255ee3344046a/settings` | 200 | 200 — settings returned |
| 63 | GET | `/zones/3ee8adee699295d7c54255ee3344046a/workers/routes` | 200 | 200 — 2 routes |
| 64 | GET | `/zones/3ee8adee699295d7c54255ee3344046a/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 65 | GET | `/zones/3ee8adee699295d7c54255ee3344046a/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 66 | GET | `/zones/3ee8adee699295d7c54255ee3344046a/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 67 | GET | `/zones/687ff4d626d17da5a38b327c66498765/dns_records?per_page=100` | 200 | 200 — 3 records, types {'CNAME': 3} |
| 68 | GET | `/zones/687ff4d626d17da5a38b327c66498765/settings` | 200 | 200 — settings returned |
| 69 | GET | `/zones/687ff4d626d17da5a38b327c66498765/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 70 | GET | `/zones/687ff4d626d17da5a38b327c66498765/ssl/certificate_packs` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 71 | GET | `/zones/687ff4d626d17da5a38b327c66498765/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 72 | GET | `/zones/687ff4d626d17da5a38b327c66498765/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 73 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/workers/scripts` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 74 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/storage/kv/namespaces` | 200 | 200 — 5 namespaces |
| 75 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/r2/buckets` | 200 | 200 — 6 buckets |
| 76 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/pages/projects` | 200 | 200 — 10 projects |
| 77 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/d1/database` | 200 | 200 — 2 databases |
| 78 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/tunnels` | 200 | 200 — 23 tunnels |
| 79 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/registrar/domains` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 80 | GET | `/user/tokens` | 403 | 403 — code 9109 'Valid user-level authentication not found' (account-owned token cannot use user-level endpoints) |
| 81 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/tokens` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 82 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/queues` | 200 | 200 — 0 queues |
| 83 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/workers/durable_objects/namespaces` | 200 | 200 — 1 namespace |
| 84 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/stream` | 200 | 200 — 0 videos (empty list) |
| 85 | GET | `/user` | 403 | 403 — code 9109 'Valid user-level authentication not found' (account-owned token cannot use user-level endpoints) |
| 86 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/workers/scripts` | 200 | 200 — 18 scripts |
| 87 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/r2/buckets` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 88 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/r2/buckets` | 200 | 200 — 6 buckets |
| 89 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/registrar/domains` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 90 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/registrar/domains` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 91 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/tokens` | 200 | 200 — 10 account tokens |
| 92 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/stream` | 200 | 200 — 0 videos (empty list) |
| 93 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 94 | GET | `/zones/d33b02e63d10fc46c6473f3ef4ad7e7c/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 95 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 96 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 97 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 98 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/workers/routes` | 200 | 200 — 0 routes |
| 99 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 100 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 101 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 102 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 103 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/dns_records?per_page=100` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 104 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/dns_records?per_page=100` | 200 | 200 — 27 records, types {'A': 4, 'CNAME': 7, 'MX': 7, 'TXT': 9} |
| 105 | GET | `/zones/c5b6eff55c5e68046d8c0a62e2875e67/workers/routes` | 200 | 200 — 1 routes |
| 106 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 107 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 108 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/workers/routes` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 109 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/workers/routes` | 200 | 200 — 0 routes |
| 110 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/ssl/certificate_packs` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 111 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/ssl/certificate_packs` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 112 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/firewall/rules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 113 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 114 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 115 | GET | `/zones/ecc49418de1ec1198c849353b4042615/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 116 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/dns_records?per_page=100` | 200 | 200 — 36 records, types {'A': 1, 'CNAME': 26, 'MX': 5, 'TXT': 4} |
| 117 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/settings` | 200 | 200 — settings returned |
| 118 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/workers/routes` | 200 | 200 — 0 routes |
| 119 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/firewall/rules` | 410 | 410 — code 10020 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' |
| 120 | GET | `/zones/77368d5aeab3c924ad2ace263e249c3e/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 121 | GET | `/zones/687ff4d626d17da5a38b327c66498765/workers/routes` | 200 | 200 — 0 routes |
| 122 | GET | `/zones/687ff4d626d17da5a38b327c66498765/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
| 123 | GET | `/zones/687ff4d626d17da5a38b327c66498765/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 124 | GET | `/zones/687ff4d626d17da5a38b327c66498765/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 125 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/registrar/domains` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 126 | GET | `/accounts/9f3d8e81b7b15ddbe6a25ba8169c57ba/registrar/domains` | 200 | 200 — 1 domains |
| 127 | GET | `/zones/774cae3ac734779a192dcd20198bdb06/workers/routes` | 200 | 200 — 1 routes |
| 128 | GET | `/zones/06208177edbf59c8ca62624aa3f3b848/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 129 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/pagerules` | — (transport error) | transport error (proxy chunked-encoding / KeyHub draw traceback) — no HTTP response; retried in a later pass |
| 130 | GET | `/zones/db158e55ba259d4dfe126dd2535ff324/pagerules` | 400 | 400 — code 1011 'Page Rules endpoint does not support account owned tokens.' |
| 131 | GET | `/zones/fa7305f7ad2b599f2daed51e1c66b423/ssl/certificate_packs` | 200 | 200 — 1 certificate packs |
## 2. Live account scan — findings (leg 1)

### Zones (38, all active, all Free Website plan, all type "full")

0perator.ca, 0perator.co, albatross.onl, authgate.cloud, axeai.app, axe.com.im, axelrod.network, axe.observer, axe.onl, axetechnologies.ca, beam.com.im, chauffeur.onl, chorus.onl, compose.casa, compose.com.im, cortana.ca, cube.ad, cube.wiki, homecloud.sh, meridian.icu, meridian.onl, mountie.ai, orchard.onl, paperpay.app, paperpay.ca, paperpay.link, porter.onl, roost.computer, roost.onl, saddle.onl, sendline.ca, sendline.dev, siren.onl, skylark.onl, ssh0.sh, talltimbers.app, tether.diy, wormhole.my

### Detailed zones (first 10; DNS = type counts only)

All 10 detailed zones share: ssl=full, security_level=medium, cache_level=aggressive, brotli=on, development_mode=off, minify css/html/js=off, 1 SSL certificate pack each. always_use_https=on only on authgate.cloud; off on the other 9.

| Zone | DNS records | Types | Workers routes |
|---|---|---|---|
| 0perator.ca | 8 | CNAME 2, MX 5, TXT 1 | 0 |
| 0perator.co | 25 | AAAA 1, CNAME 14, MX 1, SRV 5, TXT 4 | 1 |
| albatross.onl | 2 | A 2 | 0 |
| authgate.cloud | 27 | A 4, CNAME 7, MX 7, TXT 9 | 1 |
| axeai.app | 2 | CNAME 2 | 0 |
| axe.com.im | 0 | — | 0 |
| axelrod.network | 2 | A 2 | 1 |
| axe.observer | 36 | A 1, CNAME 26, MX 5, TXT 4 | 0 |
| axe.onl | 61 | A 2, CNAME 53, MX 2, TXT 4 | 2 |
| axetechnologies.ca | 3 | CNAME 3 | 0 |

Total across the 10 detailed zones: 166 DNS records, 5 Workers routes, 10 certificate packs.

### Account-level resources

| Product | Count | Evidence |
|---|---|---|
| Workers scripts | 18 | 0p-marketplace, authgate-edge, axe-bunker-preview, axe-gateway, axelrod-ingest, beam, chauffeur-onl, chauffeur-onl-driver, cortana-ca, cortana-relay, cube-ad, cube-wiki, devanswer-vanna, overwatch, porter, roost-site, ssh0, wapp-bridge-webhook |
| Pages projects | 10 | axe-onl, operator-site, overwatch, axetechnologies-ca, operator-ca-redirect, axe-web, axeai-app, axe-console, compose-consumer, axe-crown |
| Tunnels | 23 | via GET /accounts/<id>/tunnels (200); cfd_tunnel fallback not needed |
| API tokens (account) | 10, all active | names + status only (leg 1 file) |
| R2 buckets | 6 | authgate-audit, axe-lake-offsite, axelrod-harvest, operator-dist, operator-downloads, porter-assets |
| KV namespaces | 5 | BEAM_TENANTS, cube-assess, cortana-relay, KV, cortana-feed |
| D1 databases | 2 | authgate, porter |
| Registrar domains | 1 | talltimbers.app |
| Durable Objects namespaces | 1 | — |
| Queues | 0 | — |
| Stream videos | 0 | — |

## 3. Zone-level feature map (leg 2) — counts

Full fixed-shape records (feature | user action | system response | data touched | class | doc URL) live in `cf-log-parts/02-zone-features.md`. All 17 assigned dashboard sections carry at least one verified row.

- Total verified records: **60** — core-loop **8**, supporting **50**, decoration **2**. UNVERIFIED: 13 items (below), excluded from counts.
- Core-loop records: Create DNS record; Edit or delete DNS record; Update origin IP address; Proxy status toggle; SSL/TLS encryption mode; Purge Everything; Custom Purge by URL (single-file); Traffic analytics.

## 4. Account-level + products feature map (leg 3) — counts

Full records live in `cf-log-parts/03-account-features.md`. 14 sections, every requested area carries at least one verified row.

- Total verified records: **63** — core-loop **17**, supporting **40**, decoration **6**. UNVERIFIED groups listed below, excluded from counts.
- Core-loop records include: dashboard sign-in; copy account ID via Search; create/deploy Worker from dashboard; create Pages project via Git; Pages Direct Upload; KV read/write from a Worker; R2 object storage; D1 database use; Workers AI model run; Workers Logs; Account Analytics (beta); Web Analytics; GraphQL Analytics API; Billable Usage dashboard; create API token; token template / custom policy; restrict token + create secret.

**Combined feature map: 123 verified records — core-loop 25, supporting 90, decoration 8.**

## 5. UNVERIFIED items (explicit)

### Leg 2 (13)
1. Auto Minify — deprecated per Cloudflare's own docs; only an API turn-off page exists, no live dashboard toggle confirmed.
2. DNSSEC enablement — doc page exists (`/dns/dnssec/`) but the read failed mid-session (browser-service error).
3. HTTP/3 (QUIC) toggle — doc page exists (`/speed/optimization/protocol/http3/`), read failed the same way.
4. gRPC toggle — doc page exists (`/network/grpc-connections/`), read failed the same way.
5. HTTP/2 toggle, HTTP/2 to Origin, 0-RTT, IPv6 Compatibility, Pseudo IPv4, IP Geolocation — not confirmed from an opened page.
6. Zone-level Access surface inside the zone dashboard — Access is documented as managed in Cloudflare One; no zone-dashboard surface confirmed.
7. Custom Purge by hostname — dedicated page found in search, not opened; prefix/tag purge verified only as named alternatives.
8. Caching Level, Always Online, Cache Reserve — not confirmed from an opened primary page.
9. Edge Certificates management page (Universal SSL status, custom cert upload) — not in the opened SSL/TLS sources.
10. Standalone Security Analytics incl. Request rate analysis tab — Analytics Security tab + Security Events are verified separately; the standalone surface is not.
11. Classic Custom Pages for challenge / IP-block / WAF-block pages — only Custom Error Pages/Rules verified.
12. Pause Cloudflare on Site and other Overview quick actions beyond Under Attack Mode — not confirmed.
13. Polish, Mirage, Image Resizing, Speed Brain, Cloudflare Fonts — mentioned in passing only.

### Leg 3 (16 groups)
1. Roll an API token (edit + verify confirmed; no roll flow read).
2. Account home as a distinct overview surface (recent activity / quick actions / pinned items).
3. Account rename / general account settings beyond profile language/appearance/timezone.
4. Web Analytics add-a-site / beacon setup flow.
5. Stream dashboard upload steps, live-input creation, playback/embed, captions, signed URLs, analytics (only the Stream index read).
6. Images variants, transformation URL parameters, signed URLs, deletion.
7. D1 / R2 / Queues / Durable Objects / Hyperdrive / Vectorize dashboard create/manage + console flows (products confirmed via the storage-options doc only).
8. Workers rollback, versions UI, custom domains/routes UI, secrets/env UI, cron triggers.
9. Zero Trust device posture, WARP / One Client enrolment, Tunnel public-hostname routing steps.
10. Notifications destinations management (email/webhook/PagerDuty), history, test-send.
11. Members: remove member, resend/revoke invite, full domain/resource-scoped role tables.
12. Billing plan-level comparison matrix (Free/Pro/Business/Enterprise).
13. Registrar domain search/purchase pricing flow, WHOIS/contact edit, auto-renew toggle UI.
14. Zero Trust Gateway DNS policy specifics (beyond the policy/tunnel pages read).
15. Account Analytics is labelled beta in docs; its final dashboard placement is not settled in the sources read.
16. Pages/Workers deployment details beyond the get-started flows read (e.g. rollbacks, deployment management UI).

## 6. Conflicts (docs vs live account)

1. **Firewall rules endpoint is dead; the feature is not.** Leg 2 documents WAF/firewall-rule features from current docs, but the legacy v4 endpoint `GET /zones/<id>/firewall/rules` returns **410 (code 10020, deprecated — use the Rulesets API)** on all 10 detailed zones. The dashboard feature now lives on the Rulesets API; the scan's endpoint choice, not the account, is what failed.
2. **Page Rules exist but reject account tokens.** `GET /zones/<id>/pagerules` returns **400 (code 1011, "Page Rules endpoint does not support account owned tokens")** on all 10 detailed zones, while Page Rules remain a documented dashboard feature. A credential-type limitation, not absence of the feature.
3. **User-level identity is unreachable with an account token.** Leg 3 verifies dashboard sign-in and user API tokens (`/user/tokens/verify`, My Profile → API Tokens) as core flows, but with this account-owned token `GET /user` and `GET /user/tokens` return **403 (code 9109)**. The mobile app must branch: user token → /user endpoints; account token → /accounts/<id>/tokens (200, 10 tokens).
4. **Auto Minify: deprecated in docs, still present in the settings API.** Leg 2 found Auto Minify deprecated (API turn-off page only), yet leg 1's `GET /zones/<id>/settings` still returns a `minify` object (css/html/js, all off) for every detailed zone. The field persists in the API after the dashboard surface was retired.
5. **Scope note (not a contradiction): plan gating.** All 38 zones are on the Free Website plan. Legs 2–3 document the full product surface including plan-gated features; what this account can actually exercise is the Free-plan subset. Docs describe the product, the plan bounds the account.

## 7. Unknowns (what could not be verified, and what would settle it)

1. **Firewall rule counts per zone** — unsettled: the legacy endpoint is deprecated. Settle with a Rulesets API scan (`GET /zones/<id>/rulesets` + phase entrypoints).
2. **Page Rule counts per zone** — unsettled with an account-owned token. Settle with a user-level API token scan.
3. **User profile identity** (name/email of the account owner) — unsettled: /user is 403 for this credential. Settle with a user token, or read it in the dashboard.
4. **Per-zone detail for zones 11–38** (DNS composition, settings, routes, cert packs for the remaining 28 zones) — unsettled by the leg's 10-zone cap. Settle by re-running the detailed pass on the remaining zones.
5. **Traffic/analytics volumes** — not scanned (no GraphQL analytics calls in leg 1). Settle with GraphQL Analytics API queries per zone.
6. **Full zone settings surface** — leg 1 recorded 7 keys; the settings endpoint returns more. Settle by itemising one full settings response.
7. **Leg 2's 13 UNVERIFIED items** — settle by opening the specific doc pages whose reads failed (DNSSEC, HTTP/3, gRPC) and the unopened pages (purge by hostname, Edge Certificates), or by a driven dashboard walkthrough.
8. **Leg 3's 16 UNVERIFIED groups** — settle by targeted doc reads (Stream, Images, Registrar purchase flow, Members role tables) or a driven dashboard walkthrough.
9. **Whether documented plan-gated features are enabled on any zone** — not enumerated per zone. Settle with per-zone rulesets/settings reads for the specific feature.
