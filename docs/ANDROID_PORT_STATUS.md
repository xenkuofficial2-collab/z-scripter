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
- Bounded, read-only SAF child-directory scanner with optional metadata handling, provider-tolerant column access, and deterministic folder-first sorting.
- Library screen now scans the selected folder off the UI thread and displays child files/folders, with refresh and expired-permission handling.
- Runtime-neutral `GameEngine` contract shared by independent engine backends.
- Evidence-based multi-engine registry scaffold: descriptors, capabilities, per-engine probes, ambiguity handling, and backend factories.
- The registry is deliberately empty until engine identities and Android implementation routes are verified from the original app files; it does not falsely advertise placeholder engines.
- Initial source bundle audit and architecture plan, including the 20+ engine parity requirement.
- GitHub Actions workflow intended to build and upload a debug APK, with a manual workflow-dispatch trigger.

## CI status

The latest recorded workflow run (`47190640113`) failed during Android SDK package installation, before Gradle setup or compilation. The action passed the multiline package list as one SDK Manager argument, so SDK Manager could not find that combined package name. The workflow now installs packages with separate `sdkmanager --install` arguments. No new run has been returned for the updated branch commits, so the correction and Kotlin build are still unverified. Use the workflow's manual **Run workflow** action on `port/android-foundation` to execute the current version.

## Not yet verified

- No completed Android SDK build result yet.
- No APK has been installed on a physical device or emulator.
- Folder permission persistence, revoked grants, and provider edge cases need device testing.
- SAF listing is capped at 500 entries per scan; nested game discovery and archive import are not implemented yet.
- The scanner has not yet been exercised against real game folders.
- The library scanner is read-only; it does not unpack archives.
- No game engine runtime is integrated.
- The exact 20+ engine inventory, per-engine compatibility, and app feature parity are not yet verified.

## Next steps

1. Run the updated workflow and fix any Gradle/Kotlin/Android compile failures.
2. Complete a forensic inventory of the original app bundle, including embedded runtimes, native libraries, resources, launch routing, and app features.
3. Record the exact 20+ engine names and versions from evidence in an engine compatibility matrix.
4. Test folder selection, process restart, and revoked permissions on a real Android device.
5. Extend library discovery with bounded recursive project inspection and safe archive import, preserving original app behavior.
6. Implement secure archive inspection/import with path containment, symlink policy, and extraction limits.
7. Build and test each Android runtime backend independently before declaring its engine supported.
