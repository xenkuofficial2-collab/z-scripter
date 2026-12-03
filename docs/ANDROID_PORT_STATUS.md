# Android Port Status

This page records implementation evidence. An issue stays open until its acceptance criteria have been verified.

## Product target

Faithful Android port of ZScripter with the original app's workflows and 20+ game-engine support. The engine inventory and feature-parity audit are not complete. Archive/document registrations must not be mistaken for engine implementations.

## Current branch

`port/android-foundation`

## Implemented in this branch

- Initial Android Gradle project files (AGP 8.7.3, Kotlin 2.0.21, compile SDK 35, min SDK 26, Java 17).
- Native launcher activity.
- SAF games-folder selection using `ACTION_OPEN_DOCUMENT_TREE`.
- Persistable URI permission request and saved tree URI preference.
- Read-only SAF child-directory scanner and a library-entry model.
- Platform-neutral `GameEngine` interface to keep the UI independent of the future runtime backends.
- Initial source bundle audit and architecture plan.
- GitHub Actions workflow intended to build and upload a debug APK.

## CI status

The latest recorded workflow run (`47190640113`) failed during Android SDK package installation, before Gradle setup or compilation. The action passed the multiline package list as one SDK Manager argument, so SDK Manager could not find that combined package name. The workflow has been changed to invoke `sdkmanager --install` with three separate package arguments. That correction still needs a fresh workflow run; no successful APK build has been confirmed.

## Not yet verified

- No completed Android SDK build result yet.
- No APK has been installed on a physical device or emulator.
- Folder permission persistence and provider edge cases need device testing.
- The scanner has not yet been exercised against real game folders.
- The library scanner is read-only; it does not unpack archives.
- No game engine runtime is integrated.
- The 20+ engine inventory, per-engine compatibility, and app feature parity are not yet verified.

## Next steps

1. Re-run CI and fix any Gradle/Kotlin/Android compile failures.
2. Complete a forensic inventory of the original app bundle, including embedded runtimes, native libraries, resources, launch routing, and app features.
3. Record the exact 20+ engine names and versions from evidence in an engine compatibility matrix.
4. Test folder selection, process restart, and revoked permissions on a real Android device.
5. Add game-project detection and a library list UI that reflects the original app's behavior.
6. Implement secure archive inspection/import with path containment, symlink policy, and extraction limits.
7. Build and test each Android runtime backend independently before declaring its engine supported.
