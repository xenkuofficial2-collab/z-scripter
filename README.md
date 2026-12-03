# ZScripter

Android port of ZScripter, based on the supplied iOS application bundle.

## Project status

The Android foundation is in progress. The current preview includes:
- Native Android launcher.
- User-selected games folder using Android's Storage Access Framework.
- Persisted folder permission.
- Background folder scan and a basic file/folder listing.
- A runtime-neutral engine contract and evidence-based registry scaffold for independent game-engine backends.

This is not yet a functional game player. No game runtime is currently integrated, and the exact inventory of the original app's 20+ supported engines is still being audited. Do not treat file-extension recognition as proof of engine support.

The goal is a faithful Android port of the original app's workflows and engine support, not a Ren'Py-only launcher.

See [docs/ANDROID_PORT_PLAN.md](docs/ANDROID_PORT_PLAN.md) for the bundle audit, architecture, parity requirements, and blockers. See [docs/ANDROID_PORT_STATUS.md](docs/ANDROID_PORT_STATUS.md) for implementation and verification status.

## Build requirements

- Android Studio with Android SDK Platform 35
- JDK 17
- Gradle 8.9 or compatible wrapper

Open this repository in Android Studio and run the `app` configuration. A Gradle wrapper and verified CI build are still outstanding.
