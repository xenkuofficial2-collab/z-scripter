# Android Port Status

This page records implementation evidence. An issue stays open until its acceptance criteria have been verified.

## Current branch

`port/android-foundation`

## Implemented in this branch

- Initial Android Gradle project files (AGP 8.7.3, Kotlin 2.0.21, compile SDK 35, min SDK 26, Java 17).
- Native launcher activity.
- Android Storage Access Framework folder selection using `ACTION_OPEN_DOCUMENT_TREE`.
- Persistable URI permission request and saved tree URI preference.
- Initial `GameEngine` interface to keep app UI independent of the eventual Ren'Py runtime.
- Initial source bundle audit: [ANDROID_PORT_PLAN.md](ANDROID_PORT_PLAN.md).

## Not yet verified

- No Android SDK/Gradle build has been run in CI or on a local Android toolchain.
- No APK has been produced or installed on a device.
- Folder URI permission persistence has not yet been device-tested.
- The selected folder is not yet scanned for game projects or archives.
- No Ren'Py engine is integrated.

## Next steps

1. Run a clean Gradle build and add a Gradle wrapper.
2. Test folder selection, process restart, and revoked permissions on a real Android device.
3. Implement a read-only library scanner and game metadata model.
4. Audit archive handling and add secure extraction/import.
5. Identify exact Ren'Py and CPython build inputs for Android.
