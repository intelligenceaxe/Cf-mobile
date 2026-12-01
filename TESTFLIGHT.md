# Shipping Cf-mobile to TestFlight

End-to-end steps to get a production iOS build into TestFlight with
EAS Build and EAS Submit. Android notes are at the end.

## 0. What you need

- An Apple Developer Program membership (paid, US$99/year) on the
  Apple ID that will own the app.
- Node.js and the repo checked out.
- An Expo account (free) for EAS Build.

## 1. Install the tooling

```sh
npm install
npm install -g eas-cli
eas login
```

## 2. Create the App Store Connect app record

1. Sign in to App Store Connect with the Apple ID above.
2. My Apps, then the plus button, then New App.
3. Platform iOS, name **Cf-mobile**, primary language English,
   bundle ID **ca.axe.cf-mobile** (create it in the form if it is not
   listed yet), any SKU (for example `cf-mobile-001`).
4. Note the numeric **Apple ID** of the app record (App Information
   page). That number is the `ascAppId` used in step 4.

## 3. Link the project to EAS

```sh
eas init
```

This writes the EAS project ID into `app.json` under
`expo.extra.eas.projectId`. Commit that change.

## 4. Fill in the submit config

In `eas.json`, replace the placeholder `ascAppId` under
`submit.production.ios` with the numeric Apple ID from step 2:

```json
"submit": {
  "production": {
    "ios": {
      "ascAppId": "1234567890"
    }
  }
}
```

## 5. Build for production

```sh
eas build --platform ios --profile production
```

The first run will ask to log in to your Apple account and will offer
to generate and manage the distribution certificate and provisioning
profile for `ca.axe.cfmobile`. Let EAS manage the credentials unless
you already have your own. The production profile has
`autoIncrement: true`, so every build bumps the build number
automatically.

## 6. Submit to TestFlight

```sh
eas submit --platform ios --profile production
```

This uploads the build to App Store Connect. Processing takes a few
minutes; the build then appears under the app's TestFlight tab.

## 7. Internal testing

1. In App Store Connect, open the app, then TestFlight.
2. Add internal testers (they must be users on your App Store Connect
   team, up to 100). Internal builds are available to them without
   App Review.
3. Testers install the TestFlight app on their iPhone, accept the
   invite, and install Cf-mobile.
4. External testing (up to 10,000 testers) requires a one-time beta
   App Review; submit the build for review from the same TestFlight
   tab when you are ready.

## 8. Sign in on the test build

Cf-mobile signs in with a Cloudflare API token, not a Cloudflare
password. Create one in the dashboard (My Profile, API Tokens, or
Manage Account, API Tokens for an account-owned token), copy it once
at creation, and paste it into the app. Recommended permissions:
Zone Read, DNS Edit, Cache Purge, Analytics Read, Account Read.

## Android (optional)

```sh
eas build --platform android --profile production
```

produces an AAB for Google Play Console upload. The Android package
name is `ca.axe.cfmobile`.

## Troubleshooting

- **Build number already used:** production auto-increments, so just
  rebuild. If a manual number collides, bump `ios.buildNumber` in
  `app.json`.
- **Credentials prompts failing:** run `eas credentials` to inspect or
  regenerate the certificate and profile for `ca.axe.cfmobile`.
- **Submit cannot find the app:** the `ascAppId` in `eas.json` must be
  the numeric Apple ID of the App Store Connect record, and the Apple
  ID you submit with must have access to that app.
