# Cf-mobile

Cloudflare in your pocket: a full mobile app for managing a Cloudflare
account from your phone. Zones, DNS, cache, key settings and traffic,
in a tap-first interface built for the small screen.

## The gap it fills

Cloudflare's dashboard is a desktop web app. On a phone it is cramped
and slow, and there is no native app for the everyday jobs a site owner
actually does on the go: check traffic, fix a DNS record, purge the
cache, flip Development Mode while deploying. Cf-mobile covers exactly
that core loop against the public Cloudflare API v4.

Cf-mobile is an independent, original implementation. It is not
affiliated with or endorsed by Cloudflare, Inc., and contains no
Cloudflare code or assets. It talks to the same public API any
third-party client can use.

## Features (v1)

- **Token sign-in.** Paste a Cloudflare API token once. The app verifies
  it, detects whether it is a user token or an account-owned token, and
  branches accordingly. Sign out removes the token from the device.
- **Zones home.** Every zone on the account with plan, status and paused
  badges, plus search and pull-to-refresh.
- **Zone overview.** Seven-day traffic summary (requests, bandwidth,
  threats blocked, unique visitors) with a per-day requests chart, from
  the GraphQL Analytics API.
- **Quick settings.** Development Mode, Always Use HTTPS, Brotli, SSL
  mode, security level and cache level, all wired to the zone settings
  API with honest saving and error states.
- **DNS management.** Full create, edit and delete for A, AAAA, CNAME,
  TXT, MX, NS, SRV and CAA records, including the proxy (orange cloud)
  toggle, TTL and MX/SRV priority.
- **Cache purge.** Purge everything with a confirmation, or purge a
  specific list of URLs.
- **Workers.** Scripts list per account, with an account picker when the
  token can see more than one account.
- **Account.** Who the token belongs to (user profile, or the account
  list for account-scoped tokens), token re-verification, sign out.

Deliberately out of v1 scope: Page Rules and classic firewall rules
(both endpoints are deprecated or unavailable to account tokens; the
Rulesets API is the future route), Workers code editing, billing,
registrar purchases, Zero Trust administration.

## Security

- The API token is stored only on-device, in the iOS Keychain or
  Android Keystore via `expo-secure-store`. It is never written to
  plain storage, never logged, and never sent anywhere except
  `api.cloudflare.com` as a Bearer header.
- Recommended token permissions: Zone Read, DNS Edit, Cache Purge and
  Analytics Read (plus Account Read for the Workers and Account tabs).
  Both user tokens (My Profile, API Tokens) and account-owned tokens
  (Manage Account, API Tokens) are supported.

## Development setup

```sh
npm install
npx expo start
```

Then open the project in Expo Go or a development build and sign in
with an API token. Type-check with:

```sh
npm run typecheck
```

## Shipping to TestFlight

See [TESTFLIGHT.md](TESTFLIGHT.md) for the full EAS Build and App
Store Connect walkthrough.

## Layout

- `app/` — screens (expo-router): sign-in, tabs (Zones, Workers,
  Account), zone overview, DNS list and editor.
- `src/api/cloudflare.ts` — typed Cloudflare API v4 client.
- `src/store/auth.tsx` — token storage and the user/account token
  branch.
- `src/components/ui.tsx` — shared loading, error, empty, button,
  badge and chart components.

## License

MIT. See [LICENSE](LICENSE).
