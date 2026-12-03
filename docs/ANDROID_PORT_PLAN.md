# ZScripter Android Port — Initial Audit and Fidelity Requirements

**Source inspected:** `ios-source/Payload/ZScripter.app`  
**App identity:** ZScripter · bundle ID `com.zky.zscripter` · version `2026.1.1` · iOS minimum 15.0  
**Audit status:** Initial static inventory. This is not yet a complete runtime, engine, feature, or dependency audit.

## Product requirement: faithful 20+ engine port

The required outcome is a faithful Android port of the supplied ZScripter app, preserving its existing user-facing workflows and support for 20+ game engines. The Android project must not be reduced to a Ren'Py-only launcher.

The engine count is a product requirement supplied by the app owner. The exact engine names, versions, and implementation routes must be extracted from the original app bundle and its runtime behavior before claiming compatibility. Document-type registrations and archive extensions are import capabilities, not proof that a corresponding game engine is implemented.

Each engine must receive an evidence-backed compatibility record with:
- Original engine name and supported version range.
- How the iOS app identifies and launches that engine.
- Required runtime, interpreter, native libraries, and ABI.
- Android implementation route and licensing/redistribution status.
- Save, load, input, audio, graphics, orientation, and lifecycle behavior.
- Known limitations and reproducible test games.
- Status: not inventoried, investigated, blocked, implemented, or verified.

A generic engine registry and adapter boundary should support multiple independent runtime backends. Shared platform services (storage, input, audio, rendering, save data, lifecycle, and permissions) should be reused where appropriate, without pretending unrelated engines share the same runtime.

## Executive decision

Build a native Android host and integrate Android-compatible runtime backends for every engine supported by the original app. Do not attempt to load the iOS executable, Mach-O frameworks, or iOS native extensions on Android. The uploaded app bundle is the behavioral and resource reference; it is not automatically a complete Android-ready source tree.

## Evidence from the uploaded bundle

| Area | Evidence | Port implication |
|---|---|---|
| App identity | `Info.plist` identifies ZScripter, bundle ID `com.zky.zscripter`, version `2026.1.1`, minimum iOS 15.0 | Preserve product identity where appropriate; choose Android package ID separately and deliberately. |
| CPU/platform | `UIRequiredDeviceCapabilities` includes arm64; supported platform is iPhoneOS | iOS executable and frameworks are platform-specific. |
| URL handling | URL scheme `zscripter://` | Add Android intent/deep-link handling after the route format is understood. |
| Game/document import | `CFBundleDocumentTypes` and imported UTIs declare game and archive formats | Recreate using Android Storage Access Framework and content resolver APIs. These declarations do not identify all game engines. |
| Background work | `UIBackgroundModes=processing`; permitted task identifier prefix `com.zky.zscripter.import.*` | Re-evaluate each task against Android lifecycle and WorkManager constraints. |
| Media | Photo-library add usage description says screenshots/share cards can be saved | Use MediaStore or user-selected document destinations. |
| Game controllers | Game controller profiles include extended, micro, and directional gamepads | Add Android gamepad input mapping and test real controllers. |
| Cloud | Info.plist contains Dropbox, Google Drive, OneDrive and Box configuration keys | Rebuild OAuth/provider flows; treat client IDs as public-client configuration, never embed client secrets. |
| Ren'Py adapters | Six Python adapter files plus a JSON SHA-256 manifest | Useful behavioral reference; validate Python and Ren'Py API compatibility before reuse. |
| Ren'Py engine | `RenPyEngineModulesCP27.framework` is an iOS framework stored via Git LFS | Must obtain/build Android runtime and native extensions; framework cannot be reused as-is. |

## Adapter inventory

The `RenPyAdapters` directory includes:

- `ZSRenPyGamePatches.py` — game-facing Ren'Py behavior patches, including save-slot classification logic.
- `ZSRenPyProgress.py` — dialogue progress reporting and a bounded variable-inspection/overlay protocol.
- `ZSRenPyPythonLifecycle.py` — extensive Python/Ren'Py import, reset, lifecycle, native callback, and cleanup integration.
- `ZSRenPyPythonLifecyclePy27.py` — Python 2.7-specific lifecycle path.
- `ZSRenPyTranslation.py` — translation session, dialogue observation, prediction, and rendering hooks.
- `ZSRenPyTranslationRendering.py` — rendering/font integration companion, including shader-based upscaling paths.
- `manifest.json` — packaged and source SHA-256 values for the adapter modules.

These files are not a substitute for the native engine. They must be audited for platform-specific callbacks, filesystem assumptions, Python ABI, and dependencies. Their presence does not establish that the original application source or build configuration is available.

## Proposed Android architecture

1. **Android app shell (Kotlin):** activity/navigation, app lifecycle, theme, settings, and user-facing error handling.
2. **Library and storage layer:** SAF-based import, app-private game directories, persisted URI permissions, metadata database, and safe archive inspection.
3. **Engine registry:** evidence-backed engine descriptors, detection rules, version constraints, capability declarations, and backend selection.
4. **Runtime backend boundary:** install/start/pause/resume/save/stop, input/audio/display hooks, logs, and structured failure reporting. Each engine backend owns its own runtime-specific behavior.
5. **Runtime modules:** Android-compatible Ren'Py/CPython and other required runtimes, with ABI-specific native artifacts isolated and version-pinned.
6. **Platform services:** media, share sheet, URL intents, gamepad input, background work, speech, network and cloud integrations behind interfaces.
7. **Verification:** per-engine smoke games, save/load regression tests, archive security tests, device matrix, and reproducible APK/AAB builds.

## Suggested implementation order

1. Establish a clean native Android Gradle project and prove a debug APK can be built.
2. Recreate the app's library, settings, import, and navigation workflows from the supplied bundle.
3. Complete the engine inventory from app resources, native binaries, embedded metadata, and observable launch behavior.
4. Identify exact runtime versions, source/build inputs, native extensions, and license obligations for each engine.
5. Build a minimal Android smoke test for each backend before connecting the full UI.
6. Port app-specific adapters and platform integrations incrementally.
7. Add the full compatibility matrix and release packaging; do not claim parity until the matrix is verified.

## Critical unknowns / blockers

- Complete list of 20+ supported engines and exact version ranges.
- Exact Ren'Py engine version and complete source/build recipe.
- Exact CPython 2.7 build configuration and native module ABI requirements.
- Android-compatible SDL/pygame_sdl2 and other native extension sources.
- Android runtime/source/build route for every non-Ren'Py engine.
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
- Do not mark an engine supported based only on its file extension or a detected project folder.

## Next audit tasks

- Enumerate all frameworks, dynamic libraries, plug-ins, resource bundles, embedded engines, and LFS objects.
- Inspect app binary metadata and adapter imports/native bridge symbols to map required runtime and platform interfaces.
- Identify each engine by evidence from launch routing, bundled runtime files, metadata, and test fixtures.
- Add an evidence-backed feature matrix for the main app screens and workflows.
- Build an engine-by-engine Android compatibility matrix and keep unsupported or blocked engines visible.
