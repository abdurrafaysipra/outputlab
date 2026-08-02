# Building the OutputLab APK

You only need this file once. After the first build, `npm run android` does everything.

## 1 · Install the tools (one time)

- **Android Studio** — https://developer.android.com/studio
  On first launch let it install the Android SDK and the command-line tools it offers.
- **Node 20+** — you already have this if `npm run dev` works.

Nothing else. Capacitor brings its own Gradle wrapper, and Android Studio ships a bundled JDK.

## 2 · Open the project

```bash
npm install
npm run android
```

That builds the web app, copies it into the Android project, and opens Android Studio.
The first open takes several minutes — Gradle is downloading dependencies. Wait for the
status bar at the bottom to go quiet before doing anything.

## 3 · Try it before you sign anything

Plug in your phone with USB debugging on (Settings → About phone → tap *Build number*
seven times → Developer options → USB debugging), pick it in the device dropdown, press ▶.

Or use **Build → Build Bundle(s)/APK(s) → Build APK(s)** to get a debug APK at
`android/app/build/outputs/apk/debug/app-debug.apk`. That one installs on your own phone
but is not suitable for sharing.

## 4 · Create your signing key (one time, and do not lose it)

In Android Studio: **Build → Generate Signed Bundle / APK → APK → Create new…**

- Key store path: save it **outside** this project folder — for example `~/keys/outputlab.jks`
- Remember the passwords. Write them somewhere permanent.
- Validity: 25 years or more.

**This file is how Android knows an update is really from you.** Lose it and you cannot ship an
update to anyone who installed the app — they'd have to uninstall and reinstall from scratch.
Back it up somewhere that isn't just your laptop. Never commit it to GitHub.

## 5 · Build the release APK

**Build → Generate Signed Bundle / APK → APK**, choose your keystore, select **release**, finish.

The APK lands in `android/app/build/outputs/apk/release/app-release.apk`.
Rename it to `outputlab.apk` before publishing.

## 6 · Publish it on GitHub Releases

1. In your repo: **Releases → Draft a new release**
2. Tag: `v1.0.0`. Title: `OutputLab 1.0.0`
3. Drag `outputlab.apk` into the attachments box
4. Publish

Your permanent download link — it always points at the newest release:

```
https://github.com/<your-username>/<repo>/releases/latest/download/outputlab.apk
```

Anyone opening that on Android downloads the APK. They'll have to allow
"install from unknown sources" once, which Android prompts for automatically.

## Shipping an update

1. Bump `versionCode` (an integer, +1 every release) and `versionName` (e.g. `"1.0.1"`)
   in `android/app/build.gradle`
2. `npm run android`
3. Generate a signed APK again **with the same keystore**
4. New GitHub release with a new tag

`versionCode` must increase or Android refuses the update as a downgrade.

## Notes

- The app build skips the service worker on purpose. A service worker caching an app that's
  already local makes updates unpredictable — `npm run build:app` handles this via `CAP=1`.
- Data lives in the app's own WebView storage. Uninstalling clears it. There's no sync, so the
  APK and the website are two separate copies of your records.
