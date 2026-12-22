# PHC-TV Android: build and test

## Recommended: build on GitHub, test on your computer

The repository already has a GitHub Actions workflow that builds the web bundle, bundles it into the Android shell, runs the backend checks and uploads an APK. Use it for the first test so the build environment matches CI.

1. Open the [PHC-TV preparation branch](https://github.com/PatrickHeller/iptvnator/tree/phc-tv/preparation).
2. In GitHub, open **Actions** and select **Build PHC-TV Android APK**.
3. Select **Run workflow**.
4. Choose branch `phc-tv/preparation`.
5. Leave **Also publish the APK as a GitHub release** unchecked. This keeps the build private as an Actions artifact.
6. Start the workflow and wait until the build job is green.
7. Open the completed run and download the artifact named `phc-tv-android-...`. It contains the APK and the FFmpeg source archive uploaded by the workflow.

Do not publish a GitHub release or upload the APK to an app store.

## Option A: run on the computer with Android Studio Emulator

An Android APK is not a native Linux desktop application. On a Linux PC, use the Android Emulator included with Android Studio.

1. Install Android Studio for Linux and its Android SDK / Emulator components.
2. In **Tools → Device Manager**, create a virtual device. A recent Pixel profile with Android 15 or newer is suitable.
3. Start the virtual device.
4. Install the downloaded APK by dragging it onto the emulator, or use ADB:

```bash
adb devices
adb install -r phc-tv-android-*.apk
```

If more than one device is listed, specify the emulator serial with `adb -s SERIAL install -r FILE.apk`.

## Option B: run on a physical Android device

1. Enable Developer options and USB debugging on the Android device.
2. Connect it to the computer by USB and approve the debugging prompt.
3. Check the connection:

```bash
adb devices
```

4. Install the APK:

```bash
adb install -r phc-tv-android-*.apk
```

On the first install, Android may ask you to allow installation from the file manager or browser if you install by tapping the APK instead.

## Important: this is a separate app identity

The Android application ID is now `de.phc.tv`. Android therefore treats PHC-TV as a new app, separate from an existing IPTVnator installation. Existing IPTVnator app data is not migrated automatically. The new pairing URI scheme is `phctv://`.

## What is and is not included yet

- The native Android launcher and settings identify as PHC-TV.
- The Android application ID and pairing / OAuth callback schemes use the PHC-TV identity.
- The existing Android Java namespace remains unchanged internally to avoid an unnecessary source-package migration.
- The bundled Angular web interface and its remaining IPTVnator wording / artwork have not yet been fully rebranded.
- The approved PHC-TV logo and launcher artwork still need to be exported into Android's drawable and mipmap resources.
- No successful APK build is claimed until the GitHub Actions run completes successfully.
