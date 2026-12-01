# Cf-mobile Capture — Leg 2: Zone-Level Dashboard Feature Map

- **Captured:** 2026-12-01 (UTC), research session ~04:47–04:50 UTC
- **Method:** Primary sources only. Every feature row below cites a page on developers.cloudflare.com that was actually opened and read in this session (`browser.open`). Features seen only in search-result snippets, or whose doc page could not be opened, are NOT in the tables — they are listed under UNVERIFIED.
- **Record shape:** feature / user action / system response / data touched / class / evidence (doc URL)
- **Classes:** core-loop = repeated constantly by a site owner; supporting = real but occasional; decoration = rarely touched / cosmetic.

## Overview

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Zone ID lookup | Open the zone Overview page | Zone ID is displayed on the Overview page for use in API calls and Wrangler route configuration | Zone metadata | supporting | https://developers.cloudflare.com/workers/configuration/routing/routes/ |
| Under Attack Mode | Toggle Under Attack Mode in the Overview page Quick Actions sidebar (off by default) | Visitors are shown an interstitial page while Cloudflare verifies the request; can also be applied selectively via a Configuration Rule adjusting Security Level | Zone security level setting | supporting | https://developers.cloudflare.com/fundamentals/reference/under-attack-mode/ |

## DNS

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Create DNS record | DNS page → Add record; set Type, Name, Content, Proxy status, TTL → Save | Record is created for the zone; proxied records route traffic through Cloudflare | Zone DNS records | core-loop | https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/ |
| Edit or delete DNS record | Open a record → Edit to change fields, or Edit → Delete → confirm | Record fields are updated, or the record is removed from the zone | Zone DNS records | core-loop | https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/ |
| Update origin IP address | Edit the A or AAAA record and change its Content to the new origin IP | Traffic for that hostname is proxied to the new origin | A / AAAA record content | core-loop | https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/ |
| Proxy status toggle | Toggle a record between Proxied and DNS only | Proxied records pass traffic through Cloudflare (caching, security, analytics apply); DNS-only records resolve directly to the origin | Record proxy status | core-loop | https://developers.cloudflare.com/dns/manage-dns-records/ |
| CNAME flattening | Default at zone apex on all plans; on paid plans enable flatten-all-CNAMEs in DNS Settings, or set Flatten per record on Edit | CNAME targets are resolved at the edge and answered as A/AAAA, including at the zone apex | Zone DNS settings, CNAME records | supporting | https://developers.cloudflare.com/dns/cname-flattening/set-up-cname-flattening/ |

## Email (Email Routing)

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Onboard domain for Email Routing | Email Routing → Onboard Domain → pick domain → Done | Cloudflare adds MX records, an SPF TXT record and a DKIM TXT record to the zone so mail routes to Cloudflare | Zone DNS records (MX, TXT) | supporting | https://developers.cloudflare.com/email-service/get-started/route-emails/ |
| Create routing rule (forward to email) | Routing Rules tab → Create routing rule → set email pattern, Action = Send to an email, Destination → Save | Mail to the pattern address is forwarded to the verified destination address | Routing rules | supporting | https://developers.cloudflare.com/email-service/get-started/route-emails/ |
| Routing rule actions and management | Create, edit, disable or delete rules; choose action Send to an email, Send to a Worker, or Drop; configure the catch-all rule | Matching mail is forwarded, handed to the selected Worker for processing, or dropped; catch-all handles unmatched addresses | Routing rules, Workers | supporting | https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/ |
| Destination addresses | Add an address on the Destination Addresses page and click Verify in the verification email; resend verification or delete addresses from the same page | Address becomes a verified, account-level destination reusable across domains; forwarding rules to unverified addresses are rejected | Account destination addresses | supporting | https://developers.cloudflare.com/email-service/configuration/destination-addresses/ |
| Subaddressing (plus addressing) | Enable subaddressing in Email Routing Settings | Addresses with a +tag (for example user+tag@domain) are delivered per the base address rule | Email Routing settings | decoration | https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/ |

## SSL/TLS

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Encryption mode | SSL/TLS Overview → set mode: Off, Flexible, Full, Full (strict), or Origin Pull (Full (strict) recommended) | Controls how Cloudflare connects to the origin and whether visitors can use HTTP or HTTPS | Zone SSL/TLS mode | core-loop | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |
| Origin CA certificate | Origin Server page → Create certificate | Cloudflare issues an Origin CA certificate to install on the origin so Full (strict) validation passes | Origin certificates | supporting | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |
| Always Use HTTPS | Toggle Always Use HTTPS on | HTTP requests to the zone are redirected to HTTPS | Zone HTTPS settings | supporting | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |
| Automatic HTTPS Rewrites | Toggle Automatic HTTPS Rewrites on | HTTP URLs in page content are rewritten to HTTPS to avoid mixed-content issues | Zone HTTPS settings | supporting | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |
| Minimum TLS version | Set minimum TLS version (docs walkthrough sets 1.2) | Clients below the minimum TLS version cannot connect over HTTPS | Zone TLS settings | supporting | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |
| TLS 1.3 | Toggle TLS 1.3 on | TLS 1.3 handshakes are enabled at the edge | Zone TLS settings | supporting | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |
| HSTS | Enable HSTS and set Max Age, includeSubDomains, Preload, No-Sniff header options | Browsers are told to only connect over HTTPS for the configured period | Zone HSTS settings | supporting | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |
| Automatic SSL/TLS | Enable Automatic SSL/TLS | Cloudflare scans the origin and applies the highest supported encryption mode automatically | Zone SSL/TLS mode | supporting | https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/ |

## Security

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| WAF custom rules | Security rules page → Create rule → Custom rules; set name, match expression (Field / Operator / Value), action (Block, Managed Challenge, Log on Enterprise), optional custom block response → Deploy or Save as Draft | Matching requests are acted on at the edge; rules run in the http_request_firewall_custom phase | Zone firewall rulesets | supporting | https://developers.cloudflare.com/waf/custom-rules/create-dashboard/ |
| Managed rules (WAF Managed Rulesets) | Security Settings page → filter Web application exploits → turn on Cloudflare Managed Ruleset or OWASP Core Ruleset, edit scope and overrides → Save | An Execute rule deploying the managed ruleset is created for the zone; rules can be tuned at ruleset, tag or individual-rule level | Zone managed ruleset deployments | supporting | https://developers.cloudflare.com/waf/managed-rules/deploy-zone-dashboard/ |
| Rate limiting rules | Security rules page → Create rule → Rate limiting rules; set match field, counting characteristics, When rate exceeds (requests / period), action, Duration → Deploy or Save as Draft | Requests over the rate are blocked, challenged, logged or throttled (Enterprise add-on) for the mitigation duration; optional custom block response (default code 429) | Zone rate limiting rules | supporting | https://developers.cloudflare.com/waf/rate-limiting-rules/create-zone-dashboard/ |
| DDoS protection (HTTP DDoS managed ruleset) | Always on; optionally customise action and sensitivity level of the HTTP DDoS Attack Protection managed ruleset | L7 DDoS attacks are mitigated automatically; Security Events shows the top DDoS rules that matched | Zone DDoS ruleset overrides | supporting | https://developers.cloudflare.com/ddos-protection/managed-rulesets/http/ |
| Bot Fight Mode | Toggle Bot Fight Mode on (Free plan) | Known bot traffic is challenged or blocked; simple on/off only — cannot be skipped or customised by rules | Zone bot settings | supporting | https://developers.cloudflare.com/waf/feature-interoperability/ |
| Super Bot Fight Mode | Security Settings → filter Bot traffic → Super Bot fight mode → turn on and set an action per category (Definitely automated, Likely automated, Verified bots); exceptions via custom rule Skip action | Bot traffic is allowed, challenged or blocked per category in the http_request_sbfm phase; Bot Report available under Security → Analytics → Bot analysis | Zone bot settings | supporting | https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/ |
| Bot Management (Enterprise add-on) | Use the bot score (1–99) exposed as cf.bot_management.score in custom rule expressions | Requests are scored for bot likelihood and can be blocked or challenged by score in custom rules | Bot scores on requests, custom rules | supporting | https://developers.cloudflare.com/waf/feature-interoperability/ |
| Page Shield successor: client-side security | Security Settings → filter Client-side abuse → turn on Continuous script monitoring; review scripts on Web assets → Client-side resources; create content security rules (Log, then Allow) and alerts | Scripts loading on pages are inventoried and monitored; content security rules log or allow detected scripts and connections | Client-side script inventory, content security rules | supporting | https://developers.cloudflare.com/client-side-security/get-started/ |
| Security Events | Open Security → Analytics → Events tab | Shows which security feature acted on a request (service field), including bot and DDoS actions, for triage | Zone security event logs | supporting | https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/ |

## Access

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Access application for a zone hostname (self-hosted, public) | In the Cloudflare One dashboard: Access controls → Applications → Create new application → Self-hosted and private → add a public hostname on a domain in an active zone; add an Allow policy, IdP and session duration | Access is deny-by-default: the hostname is protected behind identity-provider login until an Allow policy matches; custom block pages and instant authentication can be configured | Access applications and policies (account-level objects bound to a zone hostname) | supporting | https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/ |

Note: no distinct zone-dashboard Access surface was confirmed in the docs. Access applications are created and managed in the Cloudflare One (Zero Trust) dashboard and bound to zone hostnames; the zone-level Access entry, if any, is UNVERIFIED (see below).

## Speed

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Observatory synthetic speed test | Synthetic Monitoring page → run a test for a URL on the zone (Browser or Network test, region, once / daily / weekly) | Lighthouse-style scores for desktop and mobile, plus a Recommendations tab, trend and history reports | Zone speed tests | supporting | https://developers.cloudflare.com/speed/observatory/run-speed-test/ |
| Observatory overview dashboard | Open the Observatory dashboard | Seven-day zone performance view: Suggestions panel, Core Web Vitals at p75 (LCP, INP, CLS), Network Performance (TTFB, TTLB breakdown), HTTP Traffic served-by and 4xx/5xx split, Synthetic Monitoring results | Zone performance data | supporting | https://developers.cloudflare.com/speed/observatory/dashboard/ |
| Real User Measurement (RUM) | Enable RUM for the zone | A lightweight JavaScript beacon (no cookies or localStorage) collects real visitor performance data feeding Observatory | Zone RUM data | supporting | https://developers.cloudflare.com/speed/observatory/run-speed-test/ |
| Speed Settings recommendations | Open Speed → Settings | Cloudflare lists recommended products and settings for the zone based on observed performance | Zone speed settings | supporting | https://developers.cloudflare.com/speed/ |
| Early Hints | Speed → Settings → Content Optimization tab → toggle Early Hints on | Cloudflare caches and serves 103 Early Hints responses with Link preload / preconnect headers so browsers fetch critical assets earlier | Zone content optimisation settings | supporting | https://developers.cloudflare.com/cache/advanced-configuration/early-hints/ |
| Rocket Loader | Enable Rocket Loader for the zone | All JavaScript (inline and external, order preserved) is deferred until after rendering, improving TTFP, TTFCP, TTFMP and Document Load | Zone content optimisation settings | supporting | https://developers.cloudflare.com/speed/optimization/content/rocket-loader/ |

## Caching

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Purge Everything | Caching → Configuration → Purge Cache → Purge Everything → confirm the warning | All cached resources for the zone are cleared in all data centers; the next request returns CF-Cache-Status: MISS | Zone edge cache | core-loop | https://developers.cloudflare.com/cache/how-to/purge-cache/purge-everything/ |
| Custom Purge by URL (single-file) | Caching → Configuration → Purge Cache → Custom Purge → Purge by URL → enter URL(s) → Purge | The specified resources are instantly removed from cache in all data centers; next request returns CF-Cache-Status: MISS and refetches from origin | Zone edge cache (per-URL) | core-loop | https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-single-file/ |
| Custom Purge by prefix or tag (alternatives) | Use purge by prefix to clear all resources under a URL path, or purge by tag for tagged resources (named as the alternatives when single-file purge cannot clear an object) | All cached resources under the prefix, or carrying the tag, are evicted | Zone edge cache | supporting | https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-single-file/ |
| Tiered Cache | Tiered Cache page → toggle on and choose a topology (Smart, Generic Global, Regional, Custom) | Lower-tier caches fill from a smaller set of upper-tier caches near the origin, raising cache hit ratio and cutting origin load; Smart Tiered Cache picks a single closest upper tier dynamically | Zone cache topology settings | supporting | https://developers.cloudflare.com/cache/how-to/tiered-cache/ |
| Cache Rules | Cache Rules page → Create rule (or start from a template); set match (All incoming requests or custom filter expression), cache eligibility (Bypass cache or Eligible for cache), rule order (Place at) → Deploy or Save as Draft | Matching requests follow the rule's caching behaviour in rule order | Zone cache rules | supporting | https://developers.cloudflare.com/cache/how-to/cache-rules/create-dashboard/ |
| Browser Cache TTL | Caching → Configuration → set Browser Cache TTL in the dropdown, or choose Respect Existing Headers | Browsers cache responses for the set TTL, or honour the origin's Cache-Control / Expires headers | Zone browser TTL setting | supporting | https://developers.cloudflare.com/cache/how-to/edge-browser-cache-ttl/set-browser-ttl/ |
| Development Mode | Caching → Configuration → toggle Development Mode on | Edge caching (and Polish) is suspended for three hours unless turned off earlier, so origin changes are visible immediately; cached files are not purged | Zone development mode setting | supporting | https://developers.cloudflare.com/cache/reference/development-mode/ |

## Workers Routes

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Create a Workers Route | Workers & Pages → select the Worker → Settings → Domains & Routes → Add → Route; select the zone, enter a URL pattern → Add route (requires an active zone and a proxied DNS record) | Requests matching the pattern execute the Worker in front of the origin; patterns are wildcard-only and the most specific match wins | Zone Workers routes | supporting | https://developers.cloudflare.com/workers/configuration/routing/routes/ |

## Rules

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Transform Rules | Create a Transform Rule for the zone (requires proxied DNS records) | URI path, query string and HTTP request / response headers are adjusted for matching requests | Zone transform rules | supporting | https://developers.cloudflare.com/rules/ |
| Redirect Rules (Single and Bulk) | Create Single or Bulk redirect rules mapping a source URL to a target URL with a status code | Matching requests are redirected to the target URL with the configured status code | Zone redirect rules | supporting | https://developers.cloudflare.com/rules/ |
| Origin Rules | Create an Origin Rule overriding the Host header, destination hostname or destination port | Matching requests are sent to the overridden origin host / port with the overridden Host header | Zone origin rules | supporting | https://developers.cloudflare.com/rules/ |
| Configuration Rules | Create a Configuration Rule to adjust settings for matching requests — documented example: setting Security Level / I'm Under Attack for a specific part of a site instead of the whole zone | The configured settings apply only to requests matching the rule instead of zone-wide | Zone configuration rules | supporting | https://developers.cloudflare.com/fundamentals/reference/under-attack-mode/ |

## Network

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| WebSockets | Network page → toggle WebSockets on (or PATCH the websockets zone setting via API) | Proxied WebSocket connections are sustained between client and origin; available on all plans | Zone network settings | supporting | https://developers.cloudflare.com/network/websockets/ |

## Traffic

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Argo Smart Routing | Argo Smart Routing page → toggle on and add billing information (usage-based; a billing profile is required) | Traffic is routed around congestion on Cloudflare's network to speed delivery to the origin | Zone Argo setting, billing profile | supporting | https://developers.cloudflare.com/argo-smart-routing/get-started/ |
| Load Balancing | Traffic → Load Balancing → Create load balancer (Public or Private): set hostname, proxy mode, session affinity and adaptive routing; add pools (with weights and a fallback pool), monitors and traffic steering → Save as Draft or Save and Deploy | Requests to the hostname are distributed across origin pools per the steering policy, with health monitoring and failover to the fallback pool | Zone load balancers, pools, monitors | supporting | https://developers.cloudflare.com/load-balancing/load-balancers/create-load-balancer/ |
| Waiting Room | Traffic → Waiting Room → Create; set host and path, queue limits, optional Turnstile, custom HTML/CSS or JSON response, queuing status code → Save (enabled by default) | Excess visitors are held in a virtual queue and admitted at the configured rate instead of overloading the origin | Zone waiting rooms | supporting | https://developers.cloudflare.com/waiting-room/how-to/create-waiting-room/ |

## Web3

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Web3 gateways (IPFS / Ethereum) | Web3 page → Create Gateway: hostname (subdomain of the zone), description, gateway type (IPFS DNSLink, IPFS Universal Path or Ethereum) → Deploy; gateways can be edited, refreshed, blocklist-updated or deleted | Cloudflare auto-creates the DNS records, proxies traffic to the gateway and issues an SSL/TLS certificate; deleting a gateway removes its DNS records and is irreversible | Zone Web3 gateways, DNS records | supporting | https://developers.cloudflare.com/web3/how-to/manage-gateways/ |

## Custom Pages

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Custom Error Pages and Custom Error Rules | Configure Error Pages at zone level (paid plans; zone takes precedence over account level), or create Custom Error Rules matching HTTP errors 400+ with inline or URL-fetched content | Visitors see the custom error content instead of the default Cloudflare error page; Custom Error Rules take priority over Error Pages; assets are fetched and stored by Cloudflare (about 1.5 MB limit) | Zone error page assets and rules | decoration | https://developers.cloudflare.com/rules/custom-errors/ |

## Analytics

| Feature | User action | System response | Data touched | Class | Evidence |
|---|---|---|---|---|---|
| Traffic analytics | Open the zone Analytics page → Traffic tab; filter by time, country and other dimensions | Requests, bandwidth / data transfer, unique visitors, page views, visits, API requests and requests by country for the zone | Zone traffic metrics | core-loop | https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/ |
| Security analytics (Analytics Security tab) | Open Analytics → Security tab | Threats, threats by country, rate limiting activity, total threats stopped and traffic served over SSL | Zone security metrics | supporting | https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/ |
| Performance analytics | Open Analytics → Performance tab | Origin Performance (Argo), bandwidth saved, client HTTP version and content type breakdown | Zone performance metrics | supporting | https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/ |
| Cache and Origin analytics | Open Analytics → Cache and Origin tabs | Cache behaviour and origin traffic panels for the zone, alongside Traffic, Security, DNS and Visitors tabs and a Workers panel | Zone cache / origin metrics | supporting | https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/ |
| DNS analytics | Open DNS analytics for the zone; filter by query name / type, response code, data center, source IP, protocol and IP version | Query overview, query statistics (total queries, average queries per second, average processing time), queries by data center map and queries by source | Zone DNS query metrics | supporting | https://developers.cloudflare.com/dns/additional-options/analytics/ |
| Bot Report | Security → Analytics → Bot analysis | Bot traffic distribution for the past 24 hours, used to judge whether Bot Management is warranted | Zone bot traffic metrics | supporting | https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/ |

## UNVERIFIED

Features below could NOT be confirmed from a developers.cloudflare.com page actually opened in this session. They are excluded from the tables and counts above.

- **Auto Minify (Speed → Optimization toggle for HTML / CSS / JS)** — No current dashboard doc page could be opened. Cloudflare's own docs describe Auto Minify as deprecated, with an API-only page for turning it OFF on legacy zones (developers.cloudflare.com/speed/optimization/content/troubleshooting/disable-auto-minify/ — seen in search results; the page open failed in this session). Not a live dashboard feature to map.
- **DNSSEC enablement (DNS → Settings → Enable DNSSEC)** — An official doc page exists (developers.cloudflare.com/dns/dnssec/, returned by search with the full dashboard flow), but opening it failed in this session (browser service error), so it is not counted as verified here.
- **HTTP/3 (with QUIC) toggle** — Official doc page exists (developers.cloudflare.com/speed/optimization/protocol/http3/, Speed → Settings → Protocol Optimization per search excerpt); the page open failed in this session. Not counted as verified.
- **gRPC toggle (Network page)** — Official doc page exists (developers.cloudflare.com/network/grpc-connections/, Network → gRPC toggle per search excerpt); the page open failed in this session. Not counted as verified.
- **HTTP/2 toggle, HTTP/2 to Origin, 0-RTT Connection Resumption, IPv6 Compatibility, Pseudo IPv4, IP Geolocation (Network page)** — No primary doc page for these zone settings was opened; only third-party summaries and API setting models were seen.
- **Zone-level Access surface inside the zone dashboard** — Docs place Access application management in the Cloudflare One dashboard. A separate per-zone Access page in the zone dashboard was not confirmed in primary docs.
- **Custom Purge by hostname** — The dedicated doc page (purge by hostname) was found in search results but not opened; purge by prefix and by tag are verified only as named alternatives on the opened single-file purge page.
- **Caching Level, Always Online, Cache Reserve (Caching → Configuration)** — Not confirmed from an opened primary doc page in this session.
- **Edge Certificates management page (SSL/TLS → Edge Certificates: Universal SSL status, certificate packs, custom certificates upload)** — The opened SSL/TLS source documents encryption mode, Origin CA and TLS settings, but not an Edge Certificates management surface.
- **Standalone Security Analytics (incl. Request rate analysis tab) as its own surface** — Seen only in search results (developers.cloudflare.com/waf/rate-limiting-rules/find-rate-limit/); the Analytics Security tab and Security Events are verified via other opened pages.
- **Classic Custom Pages for challenge / IP-block / WAF-block pages** — Only Custom Error Pages and Custom Error Rules were confirmed; the legacy Custom Pages templates for challenge and block responses were not confirmed from an opened page.
- **Pause Cloudflare on Site and other Overview quick actions beyond Under Attack Mode** — Not confirmed from an opened primary doc page.
- **Polish, Mirage, Image Resizing, Speed Brain, Cloudflare Fonts (Speed / image optimisation)** — Mentioned only in passing on opened pages (Polish is referenced by the Observatory dashboard suggestions and Development Mode pages); no dedicated primary page was opened, so their dashboard behaviour is unverified here.

## Counts

- **Total verified feature records: 60**
- core-loop: 8
- supporting: 50
- decoration: 2
- UNVERIFIED items listed: 13 (excluded from all counts)
