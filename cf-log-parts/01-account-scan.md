# Cf-mobile Capture — Leg 1: Live Cloudflare Account Scan

- Generated: 2026-12-01 04:55 UTC
- Method: read-only GET enumeration via `python3 ~/workspace/custom-connectors/custom.cloudflare-account/bin/cloudflare_api.py` (Cortana's broad account token, drawn per call from KeyHub namespace `cloudflare` / `CLOUDFLARE_ACCOUNT_TOKEN`). No token values, DNS record contents, record names, or IP addresses are recorded anywhere in this file — DNS is recorded as type counts only, tokens as names + status only.
- Totals: 131 API attempts logged; 76 attempts did not return HTTP 200 (breakdown in Failures / gaps — most were transient transport errors or 202 approval waits that succeeded on a later pass).
- Detailed per-zone scan cap: first 10 zones (API return order) were detailed; the remaining 28 zones are listed-only. Detailed: 0perator.ca, 0perator.co, albatross.onl, authgate.cloud, axeai.app, axe.com.im, axelrod.network, axe.observer, axe.onl, axetechnologies.ca.

## Call log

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

## User

- `GET /user` → **403, code 9109 'Valid user-level authentication not found'** on every attempt that reached the API. Expected: the credential is an account-owned token, not a user token, so no user profile is available. No user data was returned.

## Accounts

- Count: 1
- Name: Axetechnology@icloud.com's Account
- ID: `9f3d8e81b7b15ddbe6a25ba8169c57ba`
- Type: standard
- Created: 2026-07-15T18:36:52.014798Z
- Settings: enforce_twofactor=False, oauth_app_access_enabled=True, api_access_enabled=None

## Zones

Total zones: **38** (single page, per_page=50). All 38 are status `active`, plan `Free Website` (legacy_id `free`), type `full`.

| # | Zone | Status | Plan | Type | Detailed scan |
|---|---|---|---|---|---|
| 1 | 0perator.ca | active | Free Website (free) | full | yes |
| 2 | 0perator.co | active | Free Website (free) | full | yes |
| 3 | albatross.onl | active | Free Website (free) | full | yes |
| 4 | authgate.cloud | active | Free Website (free) | full | yes |
| 5 | axeai.app | active | Free Website (free) | full | yes |
| 6 | axe.com.im | active | Free Website (free) | full | yes |
| 7 | axelrod.network | active | Free Website (free) | full | yes |
| 8 | axe.observer | active | Free Website (free) | full | yes |
| 9 | axe.onl | active | Free Website (free) | full | yes |
| 10 | axetechnologies.ca | active | Free Website (free) | full | yes |
| 11 | beam.com.im | active | Free Website (free) | full | listed-only |
| 12 | chauffeur.onl | active | Free Website (free) | full | listed-only |
| 13 | chorus.onl | active | Free Website (free) | full | listed-only |
| 14 | compose.casa | active | Free Website (free) | full | listed-only |
| 15 | compose.com.im | active | Free Website (free) | full | listed-only |
| 16 | cortana.ca | active | Free Website (free) | full | listed-only |
| 17 | cube.ad | active | Free Website (free) | full | listed-only |
| 18 | cube.wiki | active | Free Website (free) | full | listed-only |
| 19 | homecloud.sh | active | Free Website (free) | full | listed-only |
| 20 | meridian.icu | active | Free Website (free) | full | listed-only |
| 21 | meridian.onl | active | Free Website (free) | full | listed-only |
| 22 | mountie.ai | active | Free Website (free) | full | listed-only |
| 23 | orchard.onl | active | Free Website (free) | full | listed-only |
| 24 | paperpay.app | active | Free Website (free) | full | listed-only |
| 25 | paperpay.ca | active | Free Website (free) | full | listed-only |
| 26 | paperpay.link | active | Free Website (free) | full | listed-only |
| 27 | porter.onl | active | Free Website (free) | full | listed-only |
| 28 | roost.computer | active | Free Website (free) | full | listed-only |
| 29 | roost.onl | active | Free Website (free) | full | listed-only |
| 30 | saddle.onl | active | Free Website (free) | full | listed-only |
| 31 | sendline.ca | active | Free Website (free) | full | listed-only |
| 32 | sendline.dev | active | Free Website (free) | full | listed-only |
| 33 | siren.onl | active | Free Website (free) | full | listed-only |
| 34 | skylark.onl | active | Free Website (free) | full | listed-only |
| 35 | ssh0.sh | active | Free Website (free) | full | listed-only |
| 36 | talltimbers.app | active | Free Website (free) | full | listed-only |
| 37 | tether.diy | active | Free Website (free) | full | listed-only |
| 38 | wormhole.my | active | Free Website (free) | full | listed-only |

## Per-zone detail (first 10 zones)

### 0perator.ca
- DNS records: total 8 — by type: CNAME: 2, MX: 5, TXT: 1 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 0
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### 0perator.co
- DNS records: total 25 — by type: AAAA: 1, CNAME: 14, MX: 1, SRV: 5, TXT: 4 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 1
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### albatross.onl
- DNS records: total 2 — by type: A: 2 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 0
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### authgate.cloud
- DNS records: total 27 — by type: A: 4, CNAME: 7, MX: 7, TXT: 9 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=on, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 1
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### axeai.app
- DNS records: total 2 — by type: CNAME: 2 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 0
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### axe.com.im
- DNS records: total 0 — by type: none (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 0
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### axelrod.network
- DNS records: total 2 — by type: A: 2 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 1
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### axe.observer
- DNS records: total 36 — by type: A: 1, CNAME: 26, MX: 5, TXT: 4 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 0
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### axe.onl
- DNS records: total 61 — by type: A: 2, CNAME: 53, MX: 2, TXT: 4 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 2
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

### axetechnologies.ca
- DNS records: total 3 — by type: CNAME: 3 (types and counts only; no record names or contents recorded)
- Settings: ssl=full, security_level=medium, cache_level=aggressive, always_use_https=off, brotli=on, development_mode=off, minify(css=off, html=off, js=off)
- Workers routes: 0
- SSL certificate packs: 1
- Firewall rules (`/firewall/rules`): not countable — endpoint returns 410 deprecated (code 10020) on every zone; use the Rulesets API instead
- Page Rules (`/pagerules`): not countable — endpoint returns 400 (code 1011, 'Page Rules endpoint does not support account owned tokens') on every zone

## Account-level resources

### Workers scripts — count: 18 (HTTP 200)
- 0p-marketplace
- authgate-edge
- axe-bunker-preview
- axe-gateway
- axelrod-ingest
- beam
- chauffeur-onl
- chauffeur-onl-driver
- cortana-ca
- cortana-relay
- cube-ad
- cube-wiki
- devanswer-vanna
- overwatch
- porter
- roost-site
- ssh0
- wapp-bridge-webhook

### KV namespaces (titles) — count: 5 (HTTP 200)
- BEAM_TENANTS
- cube-assess
- cortana-relay
- KV
- cortana-feed

### R2 buckets — count: 6 (HTTP 200)
- authgate-audit
- axe-lake-offsite
- axelrod-harvest
- operator-dist
- operator-downloads
- porter-assets

### Pages projects — count: 10 (HTTP 200)
- axe-onl
- operator-site
- overwatch
- axetechnologies-ca
- operator-ca-redirect
- axe-web
- axeai-app
- axe-console
- compose-consumer
- axe-crown

### D1 databases — count: 2 (HTTP 200)
- authgate
- porter

### Tunnels (via `GET /accounts/<id>/tunnels`, HTTP 200 — the `cfd_tunnel` fallback was not needed) — count: 23 (HTTP 200)
- aip-porter-dev
- aip-porter-jl2
- authgate-jl1
- axe-mac
- axe-switchboard
- axeskills-operator
- barracks-0perator
- brain-acropolis
- compose-forge
- cortana
- cube-api
- flywheel-jl2
- homecloud-casper
- homer-workstation
- jl1-camel-cloud
- jl2-edge
- mountie
- operator-mcp
- paperpay
- phone
- pkg-axe-onl
- sendline
- skylark

### Registrar domains — count: 1 (HTTP 200)
- talltimbers.app

### API tokens
- `GET /user/tokens` → **403, code 9109** (user-level endpoint, unreachable with an account-owned token).
- `GET /accounts/<id>/tokens` → 200, count: 10 (names + status only, no values or ids recorded):
  - authgate-cf — active
  - axe-cf — active
  - axe-lake-offsite-jl1 — active
  - casper-cf — active
  - Cortana - broad account token — active
  - forge-overwatch — active
  - Operator feed publisher - cortana-feed KV (account-scoped) — active
  - relay-cf — active
  - relay_cf_api_token — active
  - relay-email-sending — active

### Other account products (cheap tries)
- Queues (`/accounts/<id>/queues`): HTTP 200, count 0
- Durable Objects namespaces (`/accounts/<id>/workers/durable_objects/namespaces`): HTTP 200, count 1
- Stream (`/accounts/<id>/stream`): HTTP 200, count 0 (empty result list)

## Failures / gaps

- Total attempts: 131. Attempts not returning HTTP 200: 76. Every data point in the enumeration was ultimately retrieved except the three genuinely unsupported endpoints below; failures were retried in later passes and the successful result is what the sections above report.
- **202 pending_approval (KeyHub high-sensitivity release):** the first 7 attempts (pre-scan probes + one aborted driver run) returned 202 with release ids 1d3a287c810544c7, f7b836882b23487c, 9c95688579bd4de3, and the main run's first `/accounts` and `/zones` attempts returned 202 (releases 55cab53210314545, f136f7c17b2e44db) before succeeding on the single allowed retry after Jamie's approval tap. Mid-scan the token entry was re-flagged to standard sensitivity (per Jamie's directive), after which draws stopped returning 202.
- **Transient transport errors (43 attempts, status '—'):** the helper intermittently died with Python tracebacks — `http.client` chunked-encoding read errors through the egress proxy, and KeyHub draw tracebacks (`keyhub_api.py` line 280). No HTTP response was received on those attempts. Each affected endpoint was retried in the retry/final passes and every one eventually returned a real HTTP status; none of these failures reflect Cloudflare account state.
- **`GET /user` — 403 code 9109** on all 3 attempts that reached the API: account-owned tokens cannot use user-level endpoints. User profile is a permanent gap with this credential.
- **`GET /user/tokens` — 403 code 9109:** same cause. Covered instead via `GET /accounts/<id>/tokens` (200, 10 tokens, names + status above).
- **`GET /zones/<id>/firewall/rules` — 410 code 10020 on all 10 detailed zones:** 'firewallrules.api.deprecated. This API has been deprecated. Please use the Rulesets API instead.' Firewall rule counts are not obtainable from this endpoint; a Rulesets API scan was outside this leg's enumerated call list.
- **`GET /zones/<id>/pagerules` — 400 code 1011 on all 10 detailed zones:** 'Page Rules endpoint does not support account owned tokens.' Page Rule counts are not obtainable with this credential type.
- **Zones 11–38 listed-only:** by the task's cap, the detailed per-zone scan (DNS/settings/routes/certs) covers the first 10 zones only; the other 28 zones were enumerated in the zones list but not detailed.
- **Aborted first driver run:** 3 attempts returned 202 and a parser bug in my own driver (the 202 notice is printed to stderr) caused that run to stop early; it was superseded by the main run and its attempts are included in the call log above for completeness.
