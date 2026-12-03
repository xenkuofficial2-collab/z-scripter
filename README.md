# ZScripter

Android port of ZScripter, based on the uploaded iOS application bundle.

## Project status

The initial Android Gradle application shell is being established. This is not yet a functional game player; the Ren'Py runtime, game library, import pipeline, and platform integrations remain to be ported.

See [docs/ANDROID_PORT_PLAN.md](docs/ANDROID_PORT_PLAN.md) for the initial bundle audit, architecture, blockers, and implementation sequence.

## Build requirements

- Android Studio with Android SDK Platform 35
- JDK 17
- Gradle 8.9 or compatible wrapper

Open this repository in Android Studio and run the `app` configuration. A Gradle wrapper will be added after the first local toolchain verification.
