# iOS Bundle Audit — ZScripter 2026.1.1

This audit is based on the extracted bundle at `ios-source/Payload/ZScripter.app/` on the Android port branch, plus the bundled `Encyclopedia.json`.

## Bundle inventory

- The Git tree contains 8,424 paths under the app bundle: 7,125 file blobs plus directory entries.
- `Assets.car`: 10,123,512 bytes.
- `Encyclopedia.json`: 108,175 bytes; it contains import instructions, engine-specific help, save formats and feature documentation.
- `WebRuntime.bundle.js`: 1,424,472 bytes.
- `ZRGSSRuntime/manifest.json`: 161,582 bytes.
- `RenPySharedPayloads/manifest-index.json`: 19,189 bytes.
- The main `ZScripter` executable is stored as a 134-byte Git LFS pointer to a 111,768,832-byte object. Some framework binaries are normal blobs; at least the CP27 Ren'Py engine-module binary is also represented by an LFS pointer. A pointer is not the executable payload.

## Framework inventory

There are 44 framework bundles in the app. The list below distinguishes app-specific engine/runtime frameworks from shared libraries and Ren'Py ABI components.

### App-specific ZScripter frameworks

- `ZRGSS` — RGSS / RPG Maker XP, VX and VX Ace runtime family
- `ZSAdvHD` — WillPlus AdvHD
- `ZSAi6Win` — AI6WIN
- `ZSCMVS` — CMVS
- `ZSCatSystem2Emote` — CatSystem2 Emote component
- `ZSDiesel` — Nitroplus Diesel
- `ZSEntisGLS` — EntisGLS / Cotopha
- `ZSEthornell` — BGI / Ethornell
- `ZSIkura` — Ikura / ViLE
- `ZSImpacto` — Impacto scripting, Lua profiles and OpenGL shader assets
- `ZSKiriSDL2` — KiriKiri
- `ZSKnife` — Knife / TYPE-MOON Switch
- `ZSLiveMaker` — LiveMaker / LiveNovel
- `ZSMajiro` — Majiro
- `ZSMusica` — Musica
- `ZSN2System` — N2System
- `ZSOpenHSP` — HSP
- `ZSPGMMV` — Pixel Game Maker MV
- `ZSQlie` — QLIE
- `ZSRFVP` — FVP
- `ZSRenPySDL3` — Ren'Py SDL3 frontend
- `ZSShiinaRio` — ShiinaRio
- `ZSSoftPAL` — SoftPAL
- `ZSSystem3` — AliceSoft System 1–3
- `ZSSystem4` — AliceSoft System 4
- `ZSSystemNNN` — SystemNNN
- `ZSVNDS` — VNDS
- `ZSXSystem35` — AliceSoft System 3.5–3.9
- `ZSYURIS` — YU-RIS
- `ZSZLeaf` — Leaf
- `ZSZPyMO` — PyMO
- `ZSZRPG2000` — RPG Maker 2000 / 2003
- `ZSiglusRS` — SiglusEngine

These names prove that the iOS package contains distinct engine-specific framework components. They do not by themselves prove that their iOS binaries can run on Android.

### Shared/runtime dependencies

- `MetalANGLE`
- `SDL3`
- `ass`
- `mpg123`
- `sndfile`
- `RenPyEngineModulesCP27`
- `RenPyEngineModulesCP39`
- `RenPyEngineModulesCP312`
- `RenPySubstrateCP27`
- `RenPySubstrateCP39`
- `RenPySubstrateCP312`

The CP27/CP39/CP312 suffixes identify distinct Python ABI families. Android needs Android-targeted builds and matching extension modules; the iOS framework binaries cannot be placed into an APK.

## Documented engine families

The bundled encyclopedia documents these 45 engine families or import profiles:

1. NScripter / ONScripter / PONScripter (including ONScripter-RU and OnscripterYuri profiles)
2. Artemis
3. CatSystem2
4. CMVS
5. YU-RIS
6. SystemNNN
7. SoftPAL
8. Musica
9. ShiinaRio
10. EntisGLS (Cotopha)
11. MAGES.
12. HSP
13. Pixel Game Maker MV
14. N2System
15. BGI (Ethornell)
16. FVP
17. Knife (TYPE-MOON Switch)
18. Nitroplus Diesel
19. VNDS
20. PyMO
21. Leaf
22. AliceSoft System 1–3
23. AliceSoft System 3.5 / 3.6 / 3.8 / 3.9
24. WillPlus AdvHD
25. Majiro
26. QLIE
27. LiveMaker / LiveNovel
28. AI6WIN / Silky Engine
29. Ikura / ViLE
30. AliceSoft System 4
31. RealLive
32. SiglusEngine
33. AVG32
34. AI5
35. UK2
36. Ren'Py
37. RPG Maker 2000 / 2003
38. RPG Maker XP / VX / VX Ace
39. RPG Maker MV / MZ
40. TyranoScript / TyranoBuilder
41. WebGAL
42. Monogatari
43. HTML5
44. Adobe Flash
45. KiriKiri

The ONScripter forks are profiles within the NScripter family, not extra standalone engines. Archive formats and executable importers are not counted as game engines.

## Runtime resources that materially affect the port

### Ren'Py

- Three Python ABI lines are packaged: CP27, CP39 and CP312.
- The shared-payload manifest contains version bases from Ren'Py 6.15 through 8.6, plus per-version overlay manifests.
- The bundle includes Ren'Py engine modules, substrates, shared payloads, a payload catalog, runtime resources and six adapter files.
- The Android implementation needs matching Android builds, Python ABI packaging, native extensions, lifecycle integration and the ZScripter adapter behavior. Merely embedding a generic Ren'Py launcher is not parity.

### RGSS / RPG Maker XP, VX and VX Ace

- `ZRGSSRuntime/manifest.json` identifies MRI Ruby 1.8.7, 1.9.2 and 3.1.3 runtime families.
- The source lock pins an mkxp-z revision and a MetalANGLE backend variant.
- The runtime includes authored Ruby compatibility files for graphics, input, fonts, lifecycle, translation and Win32 compatibility.
- Android requires an Android graphics/input/audio backend and compatible Ruby/native extensions.

### Web runtimes

The bundle has engine content and overlay roots for:
- FlashWeb
- HTML5Web
- MonogatariWeb
- RPGMakerWeb
- TyranoWeb
- WebGALWeb

The shared web runtime bundle and platform bootstrap are also present. Android can use Android WebView/Chromium facilities, but must reproduce each runtime's local file, save, input, audio, network and patch behavior.

### Other app-level features confirmed by the bundle and its encyclopedia

- Game library with rows, posters, carousel and tiles; sorting, filters, folders, play status, ratings and statistics.
- Import from Files, ZIP/archive, executable, web importer, network drives and direct URL.
- Upgrade/override while retaining game settings and saves.
- Game details, per-game launch configuration and engine-aware settings.
- Save import/export, save editor, automatic/manual snapshots and rollback safety snapshots.
- Touch control profiles, keyboard/mouse mapping and hardware controller bindings.
- Live and prepared translation, metadata providers, local updates/patches and plugin editing.
- Storage manager, screenshots, share cards, shortcuts and local-network services.
- Broad localization; the app bundle contains language resource directories for many locales.

## Android port implications

1. Treat the 45-family encyclopedia inventory and 33 app-specific framework names as the baseline compatibility scope.
2. Implement evidence-based import detection for each documented family; do not claim a game is playable merely because its markers match.
3. Port engine backends independently, with Android ABI/native dependency builds, input, audio, graphics, saves, lifecycle and error reporting.
4. Rebuild the native app shell around the actual library, import, details, settings, storage, saves and runtime screens.
5. Preserve the bundled metadata, engine help, font provenance, licenses and runtime manifests where redistribution permits.
6. Keep the Android compatibility matrix honest: `detected`, `imported`, `launchable`, and `verified` are separate states.

## Current limitations

- The main iOS executable and some framework payloads are Git LFS objects; the checked-in pointer files are not usable binaries.
- The 44 framework names and bundled docs provide strong architecture and feature evidence, but not the private Swift application source.
- iOS Mach-O frameworks, UIKit, Metal and iOS-specific dynamic libraries are not Android runtime artifacts. They must be ported or rebuilt for Android.
- The current Android branch still has no working game runtime. Engine detection is an early metadata-only step, not a playable port.
