# ZScripter Android Port — Initial Audit

**Source inspected:** `ios-source/Payload/ZScripter.app` on `main`  
**App identity:** ZScripter · bundle ID `com.zky.zscripter` · version `2026.1.1` · iOS minimum 15.0  
**Audit status:** Initial static inventory. This is not yet a complete runtime or dependency audit.

## Executive decision

Build a native Android host and integrate an Android-compatible Ren'Py runtime. Do not attempt to load the iOS executable, Mach-O frameworks, or iOS native extensions on Android. The uploaded app bundle is valuable as a behavioral and resource reference, but it is not a complete Android-ready source tree.

## Evidence from the uploaded bundle

| Area | Evidence | Port implication |
|---|---|---|
| App identity | `Info.plist` identifies ZScripter, bundle ID `com.zky.zscripter`, version `2026.1.1`, minimum iOS 15.0 | Preserve product identity where appropriate; choose Android package ID separately and deliberately. |
| CPU/platform | `UIRequiredDeviceCapabilities` includes arm64; supported platform is iPhoneOS | iOS executable and frameworks are platform-specific. |
| URL handling | URL scheme `zscripter://` | Add Android intent/deep-link handling after the route format is understood. |
| Game/document import | `CFBundleDocumentTypes` and imported UTIs declare many game/archive formats | Recreate using Android Storage Access Framework and content resolver APIs. |
| Background work | `UIBackgroundModes=processing`; permitted task identifier prefix `com.zky.zscripter.import.*` | Re-evaluate each task against Android lifecycle and WorkManager constraints. |
| Media | Photo-library add usage description says screenshots/share cards can be saved | Use MediaStore or user-selected document destinations. |
| Game controllers | Game controller profiles include extended, micro, and directional gamepads | Add Android gamepad input mapping and test real controllers. |
| Cloud | Info.plist contains Dropbox, Google Drive, OneDrive and Box configuration keys | Rebuild OAuth/provider flows; treat client IDs as public-client configuration, never embed client secrets. |
| Ren'Py adapters | Six Python adapter files plus a JSON SHA-256 manifest | Useful behavioral reference; validate Python and Ren'Py API compatibility before reuse. |
| Ren'Py engine | `RenPyEngineModulesCP27.framework` is an iOS framework stored via Git LFS | Must obtain/build Android runtime and native extensions; framework cannot be reused as-is. |

## Adapter inventory

The `RenPyAdapters` directory includes:

- `ZSRenPyGamePatches.py` — game-facing Ren'Py behavior patches, including save-slot classification logic.
- `ZSRenPyProgress.py` — dialogue progress reporting adapter.
- `ZSRenPyPythonLifecycle.py` — extensive Python/Ren'Py import, reset, lifecycle, native callback, and cleanup integration.
- `ZSRenPyPythonLifecyclePy27.py` — Python 2.7-specific lifecycle path.
- `ZSRenPyTranslation.py` — translation session, dialogue observation, prediction, and rendering hooks.
- `ZSRenPyTranslationRendering.py` — rendering/font integration companion.
- `manifest.json` — packaged and source SHA-256 values for the adapter modules.

These files are not a substitute for the native engine. They must be audited for platform-specific callbacks, filesystem assumptions, Python ABI, and dependencies. Their presence does not establish that the original application source or build configuration is available.

## Proposed Android architecture

1. **Android app shell (Kotlin):** activity/navigation, app lifecycle, theme, settings, and user-facing error handling.
2. **Library and storage layer:** SAF-based import, app-private game directories, persisted URI permissions, metadata database, and safe archive inspection.
3. **Engine boundary:** a platform-neutral interface for install/start/pause/resume/save/stop and event reporting.
4. **Ren'Py runtime module:** Android-compatible Ren'Py + CPython/native extension build. Keep ABI-specific native artifacts isolated.
5. **Platform services:** media, share sheet, URL intents, gamepad input, background work, speech, network and cloud integrations behind interfaces.
6. **Verification:** unit tests, archive security tests, runtime smoke games, device matrix, and reproducible APK builds.

## Suggested implementation order

1. Establish a clean native Android Gradle project and prove a debug APK can be built.
2. Recreate a basic library shell and SAF import flow without launching games yet.
3. Identify the exact Ren'Py/Python versions and obtain compatible source/build recipes.
4. Build a minimal Android Ren'Py runtime smoke test.
5. Port app-specific adapters and platform integrations incrementally.
6. Add compatibility coverage and release packaging.

## Critical unknowns / blockers

- Exact Ren'Py engine version and complete source/build recipe.
- Exact CPython 2.7 build configuration and native module ABI requirements.
- Android-compatible SDL/pygame_sdl2 and other native extension sources.
- Whether the iOS app's original Swift/Objective-C application source is available separately.
- Cloud-provider OAuth redirect configuration and supported account flows.
- Which declared archive/image/package formats are actually implemented versus merely registered for document handling.
- License and redistribution terms for every runtime, native dependency, font, and bundled resource.

## Safety and correctness requirements

- Never package Mach-O/iOS frameworks in the Android APK.
- Do not assume file extension alone makes an archive safe. Enforce extraction path containment, symlink policy, entry-count limits, expanded-size limits, and cancellation.
- Do not overwrite user game data without an explicit confirmation.
- Do not ship client secrets. Use provider-supported public-client OAuth flows.
- Do not mark a port milestone complete until it has a reproducible build and test evidence.

## Next audit tasks

- Enumerate all frameworks, dynamic libraries, plug-ins, resource bundles, and LFS objects.
- Inspect adapter imports and native bridge symbols to map required Android service interfaces.
- Identify engine version/build metadata from available resources and binary metadata.
- Add an evidence-backed feature matrix for the main app screens and workflows.
