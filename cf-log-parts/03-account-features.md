# Cf-mobile — Leg 3: Account-Level + Products Feature Map

- Date (UTC): 2026-12-01T04:47:00Z
- Method: Primary sources only — Cloudflare documentation at developers.cloudflare.com, found via browser.search and read via browser.open / search-result excerpts from those same doc pages. Every row cites the doc URL actually read. Anything not confirmed in those docs is in UNVERIFIED, not in the tables.
- Scope: Account-level areas only (zone-level DNS/WAF/Cache etc. are other legs).

## 1. Account home / overview

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Copy account ID via Search | Open Account home, open Search (Cmd/Ctrl+K), run `Copy account ID` | Account ID copied for API use | Account ID | core-loop | https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/ |
| Copy account/zone ID from domain Overview API section | Open domain Overview, use copy button in API section | Zone ID and Account ID copied | Zone ID, Account ID | supporting | https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/ |
| Find account ID in Workers & Pages | Go to Workers & Pages, locate Account Details, copy Account ID | Account ID shown with copy button | Account ID | supporting | https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/ |
| Sign in to dashboard | Choose email/password, SSO, or social login (Apple/Google/GitHub) | Dashboard session created | User credentials, account access | core-loop | https://developers.cloudflare.com/fundamentals/user-profiles/login/ |

## 2. Workers & Pages

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Create/deploy Worker from dashboard | Workers & Pages > Create application, pick template / import Git repo / clone public repo, Deploy | Build+deployment starts; Worker preview at workers.dev subdomain | Worker code, Git repo, deployment | core-loop | https://developers.cloudflare.com/workers/get-started/dashboard/ |
| Create Pages project via Git | Workers & Pages > Create application > Pages tab > Import existing Git repo, set build config, Save and Deploy | Pages builds and auto-rebuilds on every pushed commit; served at *.pages.dev | Pages project, build settings, Git repo | core-loop | https://developers.cloudflare.com/pages/framework-guides/deploy-an-angular-site/ |
| Pages Direct Upload | Upload prebuilt assets via Wrangler (`pages deploy`) or drag-and-drop in dashboard, Deploy site | Assets deployed globally; served at <PROJECT>.pages.dev | Static assets, Pages deployment | core-loop | https://developers.cloudflare.com/pages/get-started/direct-upload/ |
| Create KV namespace | Workers KV > Create instance (or CLI) | Eventually-consistent KV namespace created, cache-backed globally | KV namespace | supporting | https://developers.cloudflare.com/kv/get-started/ |
| Write/read KV pairs from a Worker | Bind Worker to KV namespace, put/get keys in code, deploy | Values stored/read with low-latency global reads, per-key TTL supported | KV keys/values, Worker binding | core-loop | https://developers.cloudflare.com/workers/platform/storage-options/ |
| Use R2 object storage | Create/use R2 bucket via Workers/S3-compatible API | S3-compatible blob storage with no egress fees, strong per-object consistency | R2 buckets/objects | core-loop | https://developers.cloudflare.com/workers/platform/storage-options/ |
| Use D1 database | Provision D1 database, define tables, query via Worker or API | Serverless SQL database created; read-heavy workloads with read replication | D1 database, tables, SQL queries | core-loop | https://developers.cloudflare.com/workers/platform/storage-options/ |
| Use Queues | Set up a queue, send/receive messages from Workers | Guaranteed at-least-once delivery, batching, no egress charge | Queue messages, producer/consumer Workers | supporting | https://developers.cloudflare.com/workers/platform/storage-options/ |
| Use Durable Objects | Define DO class, route requests by unique ID | Single current instance per ID with private strongly-consistent transactional (SQLite/KV) storage | Durable Object state/storage | supporting | https://developers.cloudflare.com/workers/platform/storage-options/ |
| Connect Hyperdrive | Connect Hyperdrive to existing Postgres/MySQL | Query acceleration, caching and connection pooling from Workers | External DB connection config | supporting | https://developers.cloudflare.com/workers/platform/storage-options/ |
| Use Vectorize | Create vector database, store embeddings, query | Globally distributed vector DB for semantic search / RAG with Workers AI | Vector index, embeddings, metadata | supporting | https://developers.cloudflare.com/workers/platform/storage-options/ |
| Run Workers AI model | Call model via API/binding with model ID and inputs | Model inference response (text, classification, embeddings, ASR, image etc. by model) | Model ID, inference inputs/outputs, usage | core-loop | https://developers.cloudflare.com/api/resources/ai/methods/run/ |
| View Workers Logs | Enable `observability` in Wrangler, then Worker > Observability in dashboard | Invocation, custom, error and exception logs stored, filtered and queried; 7-day max retention stated | Worker logs, sampling rate | core-loop | https://developers.cloudflare.com/workers/observability/logs/workers-logs/ |
| Configure Tail Worker | Create Worker with `tail()` handler, add `tail_consumers` to producer | Tail Worker invoked after producer, receives status/console.log/exceptions, can forward/filter | Producer events, log destination | supporting | https://developers.cloudflare.com/workers/observability/logs/tail-workers/ |

## 3. Zero Trust

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Create Access application (self-hosted/private) | Zero Trust > Access controls > Applications > Create new application > Self-hosted and private, add public hostname | App created deny-by-default; only Allow-policy matches get access | Access app, hostname, IdPs, session duration, MFA | supporting | https://developers.cloudflare.com/learning-paths/clientless-access/access-application/create-access-app/ |
| Add Access policy to application | Add/create policy during app creation, choose IdPs / instant auth / One Client auth | Policy controls who can connect; optional independent MFA and session expiry applied | Access policy, identity rules | supporting | https://developers.cloudflare.com/learning-paths/clientless-access/access-application/create-access-app/ |
| Create Gateway DNS/network policy | Zero Trust > Traffic policies > Firewall policies, Add a policy with traffic + identity selectors | Policy evaluated top-down; matching traffic Allowed/Blocked before reaching private network | Gateway rules, domain/IP lists, identity | supporting | https://developers.cloudflare.com/learning-paths/replace-vpn/build-policies/create-policy/ |
| Create Gateway HTTP policy with granular controls | Zero Trust > Traffic policies > Firewall policies > HTTP > Add a policy, pick Application + control (e.g. block Upload to ChatGPT) | HTTP policy created (also via Gateway rules API); requires cert + TLS decryption + Gateway proxy | Gateway HTTP rule, application controls | supporting | https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/granular-controls/ |
| Create Tunnel (remotely-managed, recommended) | Create remotely-managed tunnel via dashboard/API/Terraform, install cloudflared with dashboard-provided commands | Tunnel config stored on Cloudflare, manageable from any machine | Tunnel, cloudflared connector | supporting | https://developers.cloudflare.com/workers-vpc/configuration/tunnel/ |
| Create Tunnel (locally-managed) | Run `cloudflared tunnel create <NAME>` on origin | Tunnel created; config stored in local cloudflared directory; outputs tunnel ID + credentials file | Tunnel, local config/credentials | supporting | https://developers.cloudflare.com/workers-vpc/configuration/tunnel/ |

## 4. Registrar

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Register a new domain | Follow Registrar Get started > Register a new domain | New domain registered with Cloudflare Registrar | Domain registration, WHOIS contacts | supporting | https://developers.cloudflare.com/registrar/get-started/ |
| Transfer domain to Cloudflare | Follow Registrar Get started > Transfer your domain to Cloudflare | Transfer initiated; async, typically 1–10 days per Registrar API note; status pollable | Domain registration, auth/EPP code, zone | supporting | https://developers.cloudflare.com/registrar/get-started/ |
| Enable DNSSEC (Registrar get-started) | Follow Registrar Get started > Enable DNSSEC | DNSSEC enabled for the domain | DNSSEC records | supporting | https://developers.cloudflare.com/registrar/get-started/ |
| Renew domains | Manage automatic/manual renewals (listed in Registrar llms index) | Registration renewed; target account responsible for renewals after inter-account transfer | Domain renewal, billing | supporting | https://developers.cloudflare.com/registrar/llms.txt |
| Transfer domain out / between accounts | Use inter-account transfer / transfer-out flows listed in Registrar llms index | Registration moves; WHOIS transferred as-is, other config not transferred, 30-day transfer lock after inter-account move | Domain registration, WHOIS | decoration | https://developers.cloudflare.com/registrar/llms.txt |

## 5. Stream

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Upload video (basic / via link / resumable tus / direct creator upload) | Use upload methods listed in Stream docs index | Video stored, encoded for adaptive-bitrate delivery | Video files, Stream library | supporting | https://developers.cloudflare.com/stream/llms.txt |
| Start live stream | Create live input, broadcast via RTMPS or SRT | Live video ingested, encoded and delivered globally; recording via Stream Live | Live input, stream keys | supporting | https://developers.cloudflare.com/stream/llms.txt |

## 6. Images

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Upload image via dashboard | Images & Stream > Hosted images, drag-and-drop / browse in Quick Upload | Image appears in hosted files list (paid Images plan) | Image file, Images storage | supporting | https://developers.cloudflare.com/images/storage/upload-images/methods/ |
| Upload image via API / Worker / S3 import | POST to Images API, use Worker, or import from S3 | Image stored in Images; manageable/deletable via API | Image file/metadata, S3 objects | supporting | https://developers.cloudflare.com/images/storage/upload-images/methods/ |
| Transform remote images | Use Images transformations on remote images (vs hosted upload) | Remote image transformed/delivered via Images | Source image, variants | supporting | https://developers.cloudflare.com/images/storage/upload-images/methods/ |

## 7. Zaraz

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Add third-party tool | Tag Setup > Third-party tools > Add new tool, pick from catalog, configure, set Actions (Pageviews/Events/E-commerce), Save | Tool loaded into website through Zaraz | Tool config, actions | supporting | https://developers.cloudflare.com/zaraz/get-started/ |
| Create trigger | Tag Setup > Tools Configuration > Triggers > Create trigger, add rules (variable, match operation, match string), Save | Trigger listed, shows which tools use it; fires only when all rules true; editable/deletable | Trigger rules | supporting | https://developers.cloudflare.com/zaraz/custom-actions/create-trigger/ |
| Track custom events via Web API | Call `zaraz.track()` / `zaraz.set()` / `zaraz.ecommerce()` in page | Events sent to Zaraz and forwarded to configured third-party tools | Event name/properties | supporting | https://developers.cloudflare.com/zaraz/get-started/ |

## 8. Analytics

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| View Account Analytics (beta) | Observability > Analytics > Account analytics | Aggregated traffic overview for all account domains: requests/bandwidth by country, security, cache, errors | Account traffic metrics | core-loop | https://developers.cloudflare.com/analytics/types-of-analytics/ |
| View Web Analytics | Use Web Analytics in dashboard | Free privacy-first site analytics, page performance as experienced by visitors, no visitor personal data collected | RUM / pageview data | core-loop | https://developers.cloudflare.com/analytics/types-of-analytics/ |
| View Network Analytics | Open Network Analytics dashboard (Enterprise + Spectrum/Magic Transit/BYOIP only) | Network/transport traffic patterns and DDoS visibility | Network traffic data | supporting | https://developers.cloudflare.com/analytics/types-of-analytics/ |
| View Carbon Impact Report | Open Carbon Impact Report | Report on carbon savings vs Internet averages for usage volume | Usage volume | decoration | https://developers.cloudflare.com/analytics/types-of-analytics/ |
| Query GraphQL Analytics API | POST GraphQL query to https://api.cloudflare.com/client/v4/graphql with dataset, metrics, filters/groupings | Aggregated analytics returned; powers dashboard visualisations; not for billing measurement | Analytics datasets, metrics, dimensions | core-loop | https://developers.cloudflare.com/analytics/graphql-api/ |

## 9. Billing and plans

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| View / download invoices | Manage Account > Billing > Invoices and documents, download icon (role-gated) | Invoice PDF downloaded; history visible to Super Admin/Admin/Billing roles | Invoices, billing history | supporting | https://developers.cloudflare.com/billing/understand/billing-permissions/ |
| View Billable Usage dashboard | Manage Account > Billing > Billable Usage | Daily usage-based costs per product with chart + sortable table | Usage charges | core-loop | https://developers.cloudflare.com/billing/understand/faq/ |
| Pay outstanding balance / manage payment methods | Billing > pay / add-update payment method (Super Admin or Billing role only) | Balance paid / payment method updated; accepted methods include Visa, Mastercard, Amex, Discover, PayPal, Apple Pay, Google Pay, Stripe Link, UnionPay | Payment method, billing address/email | supporting | https://developers.cloudflare.com/billing/understand/billing-permissions/ |
| Change / cancel subscription, change domain plan | Manage Account > Billing > Subscriptions > Cancel; or upgrade/downgrade domain plan | Cancellation effective end of billing period; plan change prorated; no refunds for unused time | Subscriptions, domain plan level | supporting | https://developers.cloudflare.com/billing/understand/faq/ |
| Set budget alerts | Configure budget alert in Billing / Billable Usage | Email notification when usage-based spend crosses dollar threshold | Budget threshold, email | supporting | https://developers.cloudflare.com/billing/manage/ |

## 10. API tokens

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Create user or account API token | My Profile > API Tokens (user) or Manage Account > API Tokens (account), Create Token, name it | Token creation flow started; account tokens are service tokens not tied to a user | Token name, token type | core-loop | https://developers.cloudflare.com/fundamentals/api/get-started/create-token/ |
| Use token template / custom policy | Pick template (e.g. Edit zone DNS) or build policy: type (Account/User/Zone) + resource rules + permissions (Edit = CRUDL, Read = read/list) | Predefined or custom permissions applied to scoped resources only | Token policies, permission groups, resources | core-loop | https://developers.cloudflare.com/fundamentals/api/get-started/create-token/ |
| Restrict token + create secret | Optionally set expiration and Client IP filtering, Continue to summary, Create Token, copy secret | Secret generated and shown; new tokens use `cfut_` scannable format; verify via /user/tokens/verify returns active status | Token secret, TTL, IP filter | core-loop | https://developers.cloudflare.com/fundamentals/api/get-started/create-token/ |
| Edit token after creation | Edit an existing token | Token permissions/settings updated after creation | Token policies | supporting | https://developers.cloudflare.com/fundamentals/api/get-started/create-token/ |
| Use template URL | Open pre-configured template URL for user or account token | Dashboard token form pre-filled with permissions/settings from query parameters | Token permissions, account/zone scope, name | supporting | https://developers.cloudflare.com/fundamentals/api/how-to/account-owned-token-template/ |
| Create tokens via API | Use a dashboard-created token with token-creation permission to call API | Additional user/account tokens generated programmatically with defined policies/restrictions | Token policies, permission group IDs | supporting | https://developers.cloudflare.com/fundamentals/api/how-to/create-via-api/ |

## 11. Audit log

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| View audit logs in dashboard | Manage Account > Audit Logs | Account-based log of user- and system-initiated create/update/delete/view actions (~95% product coverage); view actions excluded by default filter; Actions-over-time analytics + summary cards | Audit entries, actor, IP, method, interface, resource | supporting | https://developers.cloudflare.com/fundamentals/account/account-security/audit-logs/ |
| Retrieve audit logs via API / Logpush | GET /accounts/{account_id}/logs/audit with since/before, or create Logpush job for Audit Logs v2 dataset | Entries returned / pushed to destination; retained 18 months, dashboard queries limited to 90 days | Audit entries, Logpush job | supporting | https://developers.cloudflare.com/fundamentals/account/account-security/audit-logs/ |
| View Resource History diff | Open audit entry > History tab, pick earlier entry | Chronological history for same resource with side-by-side field diff | Resource change history | supporting | https://developers.cloudflare.com/fundamentals/account/account-security/audit-logs/ |

## 12. Notifications

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Create platform notification | Alerts > Platform Notifications > Create a Notification, choose type, configure + name + destinations, Create | Pre-configured alert enabled (e.g. DDoS, certificate expiry, origin health, billing thresholds); Cloudflare evaluates triggers | Notification type, destinations | supporting | https://developers.cloudflare.com/notifications/notification-available/ |
| Set profile communication preferences | Profile > Notifications, choose categories (verified email required) | Choices saved automatically; controls marketing/domain-insight notifications for the profile | Profile notification categories | decoration | https://developers.Cloudflare.com/fundamentals/user-profiles/customize-account/ |

## 13. Members and roles

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Invite / edit member and assign role | Manage Account > Members > Invite, or select existing member to edit role (e.g. assign Billing role) | Member invited/updated with assigned policies/roles | Member email, roles/policies | supporting | https://developers.cloudflare.com/billing/understand/billing-permissions/ |
| Assign account-scoped role | Assign role when adding member; multiple roles per policy allowed | Role applies across entire account and all its domains (e.g. Administrator = full access + edit subscriptions, cannot manage members/billing profile; Super Administrator = all incl. billing, members, account tokens) | Member roles, account scope | supporting | https://developers.cloudflare.com/fundamentals/manage-members/roles/?u=http%3A%2F%2Fdevelopers.cloudflare.com%2Ffundamentals%2Fsubscriptions-and-billing%2Fcreate-billing-profile%2F |

## 14. Account settings (profile settings)

| feature | user action | system response | data touched | class | evidence |
|---|---|---|---|---|---|
| Change dashboard language | Profile > Settings > Language, select language | Dashboard language changed | Profile language | decoration | https://developers.Cloudflare.com/fundamentals/user-profiles/customize-account/ |
| Change dashboard appearance | Profile > Settings > Dashboard appearance: Dark / Light / Use system setting | Dashboard theme applied | Profile appearance | decoration | https://developers.Cloudflare.com/fundamentals/user-profiles/customize-account/ |
| Set dashboard timezone | Profile > Set Timezone: Standard (UTC) or Local | Dashboard times shown in chosen timezone | Profile timezone | decoration | https://developers.Cloudflare.com/fundamentals/user-profiles/customize-account/ |

## UNVERIFIED

Features/areas requested but NOT confirmed in a developers.cloudflare.com doc actually read in this leg — do not build on these without a further doc read:

- Roll an API token (generate a new secret for an existing token) — create-token doc read confirms edit-after-creation and verify, but no roll flow was read on a current developers.cloudflare.com page.
- Account home as a distinct overview surface (recent activity, quick actions, pinned/recent items) — only account-ID copying, sign-in, and Workers & Pages Account Details were confirmed; no Account home overview doc was read.
- Account rename / account-level general settings page (beyond profile language/appearance/timezone) — no doc read.
- Web Analytics: add-a-site flow, automatic vs JS-snippet beacon setup, site management — types-of-analytics doc confirms the product only; setup flow not read on developers.cloudflare.com (third-party results excluded).
- Stream: dashboard upload steps, live-input creation steps, playback/embed, captions, signed URLs, analytics — only the Stream llms.txt index listing was read, not the underlying pages.
- Images: variants creation, transformations URL parameters, signed URLs, deletion — only upload methods page was read.
- D1 / R2 / Queues / Durable Objects / Hyperdrive / Vectorize: dashboard create/manage steps, console/query UI, bucket/object operations — storage-options doc confirms products, use-cases and APIs, not dashboard management flows.
- Workers: rollback, versions/deployments UI, custom domains/routes, secrets/env vars UI, cron triggers — not read in this leg.
- Zero Trust: Gateway DNS policy specifics, device posture, WARP/One Client enrolment, Tunnel public-hostname routing steps — not read beyond the policy/tunnel pages cited.
- Notifications: destinations management (email/webhook/PagerDuty), notification history, test-send — platform-notification creation was read; destinations/history not read on a current doc page.
- Members: remove member, resend/revoke invite, domain-scoped and resource-scoped role tables in full — roles search excerpt was truncated; only account-scoped examples and the Invite flow (via Billing permissions page) are verified above.
- Billing: plan-level comparison (Free/Pro/Business/Enterprise feature matrix) — billing docs read cover invoices, usage, subscriptions and roles, not a plan matrix.
- Registrar: domain search/purchase pricing flow, WHOIS/contact edit, auto-renew toggle UI — get-started index only was read.

## Counts by class

- core-loop: 17
- supporting: 40
- decoration: 6
- Total feature records: 63
