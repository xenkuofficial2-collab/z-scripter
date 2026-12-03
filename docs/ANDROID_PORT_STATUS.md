# Android Port Status

This page records implementation evidence. An issue stays open until its acceptance criteria have been verified.

## Product target

Faithful Android port of ZScripter with the original app's workflows and 45 documented engine families. The exact inventory is now extracted from the bundled Encyclopedia.json and cross-checked against the framework tree. Runtime parity and feature parity are still incomplete. Archive/document registrations must not be mistaken for engine implementations.

## Current branch

`port/android-foundation`

## Implemented in this branch

- Initial Android Gradle project files (AGP 8.7.3, Kotlin 2.0.21, compile SDK 35, min SDK 26, Java 17).
- Native launcher activity.
- SAF games-folder selection using `ACTION_OPEN_DOCUMENT_TREE`.
- Persistable URI permission request and saved tree URI preference.
- Bounded, read-only SAF child-directory scanner with optional metadata handling, provider-tolerant column access, and deterministic folder-first sorting.
- Bounded recursive SAF path inspection for engine signature detection.
- ZIP import into app-private storage with path traversal rejection, duplicate-path rejection, no symlink creation, a 10,000-entry cap, a 512 MiB per-entry cap, and a 2 GiB expanded-size cap.
- User-selected game-folder import into app-private storage with bounded recursive traversal, document-cycle checks, safe path validation, duplicate-name rejection and the same per-file/total-size limits.
- Imported ZIP games remain in private storage and are rediscovered in the library after app restarts.
- Initial local WebView runtime for imported HTML game families: HTML5, TyranoScript, WebGAL, Monogatari and RPG Maker MV/MZ, when their markers and an entry page are present.
- Web games are served from a per-game synthetic HTTPS origin; direct file/content URL access is disabled, path traversal is rejected, and external hosts are blocked by default.
- Library screen scans the selected folder off the UI thread and displays child files/folders, with refresh and expired-permission handling.
- Bounded recursive SAF inspection collects relative paths without extracting or executing files.
- Metadata-only engine detection uses documented root markers for the families currently covered by EngineDetector; detection does not imply launch support.
- DocumentedEngineCatalog contains all 45 engine families listed in the bundled iOS Encyclopedia.json, with INVENTORIED status and evidence references.
- The launcher reports the 45-family inventory and distinguishes experimental WebView launch from native runtimes that are still pending.
- The library home now follows the iOS Showcase layout direction: Library header, search, engine-derived filter pills, Resume Last Game card, poster-style game rows, Play actions, and Soft Pink / Warm / Dark themes.
- Imported game cards can use local cover/thumbnail art when a recognized image is present in the game folder.
- The Android WebView injects an original runtime bridge shim with lifecycle events and localStorage snapshot/restore commands; native message transport is currently diagnostic-only.
- Android application ID is aligned with the iOS bundle ID, and the `zscripter://` scheme is registered. Unknown routes are acknowledged but not guessed.
- Replacing or clearing the selected library folder now releases the old persisted SAF grant instead of leaving stale access behind.
- Runtime-neutral `GameEngine` contract shared by independent engine backends.
- Evidence-based multi-engine registry scaffold: descriptors, capabilities, per-engine probes, ambiguity handling, and backend factories.
- The runtime registry remains deliberately empty until Android backend implementations exist; the separate documentation catalog does not falsely advertise playable engines.
- Full extracted-bundle inventory in docs/IOS_BUNDLE_AUDIT.md: 44 framework bundles, 33 app-specific ZS* / ZRGSS framework components, web runtime content, Ren'Py payload catalog, and RGSS runtime manifests.
- GitHub Actions workflow intended to build and upload a debug APK, with a manual workflow-dispatch trigger.

## Additional iOS behavior now confirmed from Info.plist

These are confirmed app-level integration points, not proof that their Android equivalents are implemented:

- `zscripter://` URL scheme.
- Quick actions named **Game Library** and **Import Games**.
- File opening/import registration for ZIP, CAB, APK, AAB, APKS, XAPK, APKM, IPA, VNDS `.novel`, ISO-family images, CHD, PC-98 disk images, DMG, RAR, 7z, LHA/LZH, FreeArc, TAR, XZ/TXZ, Zstandard, LZ4, gzip, bzip2, SWF, HTML, Windows executables, and Delta controller skins.
- Controller support declarations for extended, micro, and directional gamepads, plus game-mode support.
- iPad orientation support in portrait and landscape; iPhone is declared full-screen and supports portrait and landscape.
- Photo-library save flow for screenshots/share cards.
- Local-network use for Computer Import, network drives, local LLM translation, and games using local services.
- Cloud-provider configuration keys for Dropbox, Google Drive, OneDrive, and Box.

Document-type registrations are import/opening claims only. They do not identify the 20+ game engines, prove that each format is fully supported, or tell us how a game is launched. The Android port still needs the corresponding workflows and runtime routes.

## CI status

An earlier baseline build failed on two Kotlin issues: an EditText property setter and an over-escaped backslash literal in the SAF scanner. Both were corrected. Workflow runs `47195929334` and `47195936436` then completed successfully on commit `8b8590a` (the earlier baseline). The current branch has since gained the iOS-style library UI, theme selector, deep-link registration, and other changes; its latest build is still running, so the current head is not yet build-verified. The workflow now uses the runner's preinstalled Android SDK directly rather than the obsolete `tools` package.

## Not yet verified

- The latest UI/theme/deep-link head passed Android CI on commit `4f06c9a`. The current follow-up containing snapshot controls and game details is being built separately; do not treat it as verified until its CI run completes.
- No APK has been installed on a physical device or emulator.
- Folder permission persistence, revoked grants, and provider edge cases need device testing.
- SAF listing is capped at 500 entries per directory; recursive signature inspection is bounded to 400 documents per candidate game and a limited depth.
- ZIP is the only archive format currently imported on Android; RAR, 7z, LHA/LZH, TAR, CAB, disk images, installers and multipart archives are not implemented.
- Imported ZIP files use a bounded UTF-8 ZIP stream path; password-protected archives and legacy filename encodings are not supported yet.
- The scanner has not yet been exercised against real game folders.
- The SAF library scanner is read-only; separate bounded importers copy selected folders or ZIP entries into app-private storage.
- The `zscripter://` scheme is registered, but the original app's route semantics are not yet mapped. Android equivalents for cloud providers, local-network features, screenshots/share cards, and game-controller behavior are not implemented yet.
- The first WebView route exists for five web-based families. The baseline WebView route builds in CI; the newly added snapshot controls are awaiting the current-head build result and all WebView behavior still needs device testing. It does not yet reproduce all original engine bridges, patches, IndexedDB/filesystem save behavior, or input overlays.
- The remaining native engine backends are not integrated; 45 families are catalogued, not 45 playable runtimes.
- The current marker detector is incomplete and requires real-game validation; false positives/negatives remain possible.
- Per-engine Android versions, native dependencies, import/launch/save/input/audio/lifecycle behavior, and device compatibility are not yet verified.
- The library home is a first visual pass based on the bundled Showcase image, not a pixel-exact reproduction. Game details, settings, storage manager, save manager, translation, cloud integrations, and in-game overlays remain unimplemented.

## Next steps

1. Confirm the current-head workflow result and fix any remaining Gradle/Kotlin/Android compile failures.
2. Use docs/IOS_BUNDLE_AUDIT.md as the source-of-truth inventory and finish mapping each of the 45 families to its exact iOS framework or shared runtime.
3. Port the remaining iOS library interactions, details/settings/storage/save screens, and engine-aware launch configuration.
4. Build an engine compatibility matrix with Android ABI/runtime route, source provenance, licensing, and per-engine tests.
5. Expand the WebView backend with engine-specific bootstrap/patch layers, game-scoped saves, audio/video lifecycle, touch overlays, controller input and error reporting.
6. Implement Android equivalents for URL routing, import/open-in-place, shortcuts, screenshots/share cards, local-network behavior, and cloud integrations.
7. Test folder selection, process restart, and revoked permissions on a real Android device.
8. Expand archive import beyond ZIP with verified Android-compatible libraries and per-format tests, preserving the original app's password, multipart and filename behavior.
9. Build and test each Android runtime backend independently before declaring its engine supported.
