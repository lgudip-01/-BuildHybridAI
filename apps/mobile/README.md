# Mobile (Android and iOS)

Capacitor shell around the shared web build (`apps/web`), plus the native `ClauseGuardAI` plugin
(`plugins/clause-guard-ai`) that implements `AiBridge` on each platform. The web app picks
`NativeBridge` when `Capacitor.isNativePlatform()` is true (`apps/web/src/main.tsx`).

## First run

```bash
npm install                       # from the repo root
npm run add:android -w @clause-guard/mobile
npm run add:ios -w @clause-guard/mobile     # needs Xcode
npm run sync -w @clause-guard/mobile        # builds apps/web, copies it into both apps
npm run open:ios -w @clause-guard/mobile
```

## Android release signing

Release builds use App Check's Play Integrity provider, which needs a signed APK and the signing
key's SHA-256 registered in Firebase. Debug builds are unaffected. Without the setup below,
`assembleRelease` still produces an unsigned APK.

1. Create a keystore **outside the repository**, and back it up. Losing it means registering a new SHA-256.

   ```bash
   mkdir -p ~/.android-keys && keytool -genkeypair -v -keystore ~/.android-keys/clause-guard-release.jks -alias clause-guard-release -keyalg RSA -keysize 4096 -validity 10000
   ```

2. Copy `android/keystore.properties.example` to `android/keystore.properties` (git-ignored) and fill it in.
   Instead of putting the passwords in the file, you can set `CLAUSE_GUARD_STORE_PASSWORD` and
   `CLAUSE_GUARD_KEY_PASSWORD`; each value has a matching `CLAUSE_GUARD_*` variable.
3. Build and check the signature:

   ```bash
   cd android && ./gradlew assembleRelease && ./gradlew :app:signingReport
   ```

   The signed APK is `android/app/build/outputs/apk/release/app-release.apk`. `signingReport`
   prints the release SHA-256. The fingerprint is public, so it's safe to share with the Firebase owner.
4. The Firebase project owner registers that SHA-256 for the Android app, enables the Play Integrity
   API in Google Cloud Console, and sets App Check's Play Integrity options for apps distributed
   outside Google Play. See #72.

`node checkReleaseSigning.mjs` checks that no key or keystore.properties is tracked and that the
Gradle file contains no secrets.

`node checkReleaseSigningBehavior.mjs` executes the real signing-configuration block with synthetic
inputs using an installed Groovy runtime (`CLAUSE_GUARD_GROOVY_CLASSPATH`; optionally
`CLAUSE_GUARD_JAVA`). It checks all 16 input-presence combinations plus properties, overrides and
missing-file errors. Any supplied signing field requires all four fields; only no inputs produces an
unsigned release. This check never downloads tools or reads a real keystore/config and does not
replace a signed APK build and certificate verification.

## Firebase config files

Put `google-services.json` in `android/app/` and `GoogleService-Info.plist` in `ios/App/App/`
(both are git-ignored). The #35 branch implements analysis/on-device helpers. Native chat is now a guarded candidate with independent release blocking; see [native chat handoff](plugins/clause-guard-ai/NATIVE_CHAT_HANDOFF.md) for tested scope and still-open full platform builds/device checks.
