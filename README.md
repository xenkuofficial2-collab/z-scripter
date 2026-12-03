# ZScripter

Android port of ZScripter, based on the supplied iOS application bundle.

## Project status

The Android foundation is in progress. The current preview includes:
- Native Android launcher with an iOS-inspired Library home.
- User-selected games folder using Android's Storage Access Framework.
- Persisted folder permission.
- Background folder scan and a basic file/folder listing.
- Bounded recursive metadata inspection of selected game folders.
- Safe ZIP and selected-folder import into private storage with extraction/copy limits and path traversal protection.
- Experimental local WebView launch path for HTML5, TyranoScript, WebGAL, Monogatari and RPG Maker MV/MZ projects.
- Early signature-based detection for documented engine families.
- A 45-family engine inventory extracted from the original iOS bundle.
- Search, engine-derived filter pills, Resume Last Game, poster-style cards and three themes based on the iOS Showcase.
- A runtime-neutral engine contract and registry scaffold for independent game-engine backends.

This is not yet a functional game player. An experimental WebView backend now launches selected local HTML game families, but it is not yet device-verified or feature-complete. The original iOS bundle documents 45 engine families; native backends for the other families remain unported. Do not treat file-extension recognition as proof of engine support.

The goal is a faithful Android port of the original app's workflows and engine support, not a Ren'Py-only launcher.

The current Library screen is a first visual pass, not a pixel-exact copy; game details, settings, storage, save management, translation and cloud screens remain to be ported.

See [docs/IOS_BUNDLE_AUDIT.md](docs/IOS_BUNDLE_AUDIT.md) for the extracted IPA inventory and engine framework map. See [docs/ANDROID_PORT_PLAN.md](docs/ANDROID_PORT_PLAN.md) for architecture and parity requirements, and [docs/ANDROID_PORT_STATUS.md](docs/ANDROID_PORT_STATUS.md) for implementation and verification status.

## Build requirements

- Android Studio with Android SDK Platform 35
- JDK 17
- Gradle 8.9 or compatible wrapper

Open this repository in Android Studio and run the `app` configuration. A Gradle wrapper and verified CI build are still outstanding.
