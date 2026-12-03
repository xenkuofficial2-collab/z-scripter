package com.zscripter.android.engine

/**
 * Conservative, file-signature based game-engine detection.
 *
 * Paths are relative to one selected game folder. This deliberately avoids
 * extension-only guesses: a match needs a small combination of engine markers.
 * A detected engine is not considered playable until an Android backend exists.
 */
data class EngineDetection(
    val engineId: String,
    val displayName: String,
    val evidence: List<String>,
    val confidence: Confidence
) {
    enum class Confidence { HIGH, REVIEW }
}

object EngineDetector {
    private data class Signature(
        val id: String,
        val name: String,
        val confidence: EngineDetection.Confidence = EngineDetection.Confidence.HIGH,
        val matches: (Set<String>) -> Boolean
    )

    private val signatures = listOf(
        Signature("bgi", "BGI (Ethornell)") { paths ->
            paths.contains("sysprg.arc") || paths.contains("sysprg.en.arc") ||
                paths.contains("sysprg.e2.arc")
        },
        Signature("siglus", "SiglusEngine") { paths ->
            paths.any { it == "scene.pck" || it.startsWith("scene") && it.endsWith(".pck") } &&
                paths.any { it == "gameexe.dat" || it == "gameexe.ini" || it.startsWith("gameexe") && it.endsWith(".dat") } &&
                paths.any { it == "bgm" || it.startsWith("bgm/") }
        },
        Signature("avg32", "AVG32") { paths ->
            paths.contains("gameexe.ini") &&
                paths.any { it == "seen.txt" || Regex("seen\\d+\\.txt").matches(it.substringAfterLast('/')) }
        },
        Signature("hsp", "HSP3") { paths ->
            paths.contains("start.ax") || paths.any { it.endsWith(".ax") } ||
                paths.contains("data.dpm")
        },
        Signature("n2system", "N2System") { paths ->
            paths.any { it.substringAfterLast('/').matches(Regex("nss.*\\.npa")) } ||
                paths.any { it.startsWith("nss/") && (it.endsWith(".nss") || it.endsWith(".nsb")) }
        },
        Signature("softpal", "SoftPAL") { paths ->
            paths.contains("script.src") && paths.contains("text.dat") && paths.contains("pal.dll")
        },
        Signature("fvp", "FVP") { paths ->
            (paths.any { it.endsWith(".hcb") } || paths.any { it.endsWith(".bch") }) &&
                (paths.contains("graph.bin") || paths.any { it.startsWith("graph/") })
        },
        Signature("ai5", "AI5") { paths ->
            paths.any { it in setOf("ai5win.ini", "ai5eng.ini", "ai5win_chs.ini", "syuusaku.ini", "aiwin.ini") }
        },
        Signature("yu-ris", "YU-RIS") { paths ->
            paths.contains("ysc.ybn") || paths.any { it.endsWith(".ysbin") }
        },
        Signature("artemis", "Artemis") { paths ->
            (paths.contains("root.pfs") || paths.contains("base.pfs")) &&
                paths.any { it.endsWith(".pfs") || Regex(".*\\.pfs\\.\\d+").matches(it) }
        },
        Signature("tyranoscript", "TyranoScript / TyranoBuilder") { paths ->
            paths.contains("index.html") && paths.any {
                it == "tyrano" || it.startsWith("tyrano/") || it == "data" || it.startsWith("data/")
            }
        },
        Signature("kirikiri", "KiriKiri") { paths ->
            paths.contains("startup.tjs") || paths.contains("system/initialize.tjs")
        },
        Signature("rpg-maker-mv-mz", "RPG Maker MV / MZ") { paths ->
            paths.any { it == "js/rpg_core.js" || it == "www/js/rpg_core.js" } &&
                paths.any { it == "data/system.json" || it == "www/data/system.json" }
        },
        Signature("rpg-maker-xp-vx", "RPG Maker XP / VX / VX Ace") { paths ->
            paths.contains("game.ini") &&
                paths.any { it.startsWith("data/") && (
                    it.endsWith(".rxdata") || it.endsWith(".rvdata") || it.endsWith(".rvdata2")
                ) }
        },
        Signature("renpy", "Ren'Py", EngineDetection.Confidence.REVIEW) { paths ->
            paths.any { it == "game" || it.startsWith("game/") } &&
                paths.any { it.endsWith(".rpy") || it.endsWith(".rpyc") || it.startsWith("renpy/") }
        },
        Signature("flash", "Adobe Flash") { paths ->
            paths.any { it.endsWith(".swf") }
        },
        Signature("onscripter-family", "NScripter / ONScripter / PONScripter", EngineDetection.Confidence.REVIEW) { paths ->
            paths.any { it == "nscript.dat" || it == "0.txt" || it == "nscr.exe" }
        },
        Signature("reallive", "RealLive", EngineDetection.Confidence.REVIEW) { paths ->
            paths.any { it == "startup.tjs" } // Ambiguous without the engine's archive/script probe.
        }
    )

    fun detect(relativePaths: Collection<String>): List<EngineDetection> {
        val normalized = relativePaths.mapNotNull(::normalize).toSet()
        return signatures.mapNotNull { signature ->
            if (!signature.matches(normalized)) return@mapNotNull null
            val evidence = normalized.filter { path ->
                when (signature.id) {
                    "bgi" -> path.startsWith("sysprg")
                    "siglus" -> path.startsWith("scene") || path.startsWith("gameexe") || path.startsWith("bgm")
                    "avg32" -> path == "gameexe.ini" || path.substringAfterLast('/').startsWith("seen")
                    "hsp" -> path == "start.ax" || path.endsWith(".ax") || path == "data.dpm"
                    "n2system" -> path.contains("nss")
                    "softpal" -> path in setOf("script.src", "text.dat", "pal.dll")
                    "fvp" -> path.endsWith(".hcb") || path.endsWith(".bch") || path.startsWith("graph")
                    "ai5" -> path.endsWith(".ini")
                    "yu-ris" -> path == "ysc.ybn" || path.endsWith(".ysbin")
                    "artemis" -> path.endsWith(".pfs")
                    "tyranoscript" -> path == "index.html" || path.startsWith("tyrano") || path.startsWith("data/")
                    "kirikiri" -> path == "startup.tjs" || path == "system/initialize.tjs"
                    "rpg-maker-mv-mz" -> path.endsWith("js/rpg_core.js") || path.endsWith("data/system.json")
                    "rpg-maker-xp-vx" -> path == "game.ini" || path.startsWith("data/")
                    "renpy" -> path.endsWith(".rpy") || path.endsWith(".rpyc") || path.startsWith("renpy/")
                    "flash" -> path.endsWith(".swf")
                    "onscripter-family" -> path in setOf("nscript.dat", "0.txt", "nscr.exe")
                    else -> false
                }
            }.take(8)
            EngineDetection(signature.id, signature.name, evidence, signature.confidence)
        }
    }

    private fun normalize(raw: String): String? {
        val path = raw.replace('\\', '/').trim().trimStart('/').lowercase()
        if (path.isBlank() || path.split('/').any { it == ".." }) return null
        return path
    }
}
