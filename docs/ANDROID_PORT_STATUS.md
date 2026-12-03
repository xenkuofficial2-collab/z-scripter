# Android Port Status

This page records implementation evidence. An issue stays open until its acceptance criteria have been verified.

## Current branch

`port/android-foundation`

## Implemented in this branch

- Initial Android Gradle project files (AGP 8.7.3, Kotlin 2.0.21, compile SDK 35, min SDK 26, Java 17).
- Native launcher activity.
- SAF games-folder selection using `ACTION_OPEN_DOCUMENT_TREE`.
- Persistable URI permission request and saved tree URI preference.
- Read-only SAF child-directory scanner and a library-entry model.
- Platform-neutral `GameEngine` interface to keep the UI independent of the future Ren'Py runtime.
- Initial source bundle audit and architecture plan.
- GitHub Actions workflow to build and upload a debug APK.

## CI status

The first GitHub Actions run was created and is currently in progress. The build has not yet been confirmed successful.

## Not yet verified

- No completed Android SDK build result yet.
- No APK has been installed on a physical device or emulator.
- Folder permission persistence and provider edge cases need device testing.
- The scanner has not yet been exercised against real game folders.
- The library scanner is read-only; it does not unpack archives.
- No Ren'Py engine is integrated.

## Next steps

1. Confirm the CI build; fix any Gradle/Kotlin/Android compile failures.
2. Test folder selection, process restart, and revoked permissions on a real Android device.
3. Add game-project detection and a library list UI.
4. Implement secure archive inspection/import with path containment, symlink policy, and extraction limits.
5. Identify exact Ren'Py and CPython build inputs for Android.
