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
                (paths.contains("data.dpm") && (paths.contains("hsp3dish.ini") || paths.any { it.endsWith(".exe") })) ||
                (paths.any { it.endsWith(".hsp") } && paths.contains("hsp3dish.ini"))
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
            paths.contains("ysbin/ysc.ybn") || paths.contains("ysc.ybn") ||
                paths.any { it.endsWith(".ysbin") || it.endsWith(".ypf") }
        },
        Signature("artemis", "Artemis") { paths ->
            ((paths.contains("root.pfs") || paths.contains("base.pfs")) &&
                paths.any { it.endsWith(".pfs") || Regex(".*\\.pfs\\.\\d+").matches(it) }) ||
                (paths.contains("system.ini") && paths.any { it.startsWith("boot") && it.endsWith(".iet") })
        },
        Signature("tyranoscript", "TyranoScript / TyranoBuilder") { paths ->
            paths.contains("index.html") &&
                (paths.contains("tyrano/tyrano.js") || paths.contains("tyrano/libs.js")) &&
                (paths.contains("data/scenario/first.ks") || paths.contains("data/system/config.tjs"))
        },
        Signature("kirikiri", "KiriKiri") { paths ->
            paths.contains("startup.tjs") || paths.contains("system/initialize.tjs")
        },
        Signature("rpg-maker-mv-mz", "RPG Maker MV / MZ") { paths ->
            paths.any {
                it in setOf("js/rpg_core.js", "www/js/rpg_core.js", "js/rmmz_core.js", "www/js/rmmz_core.js")
            } && paths.any { it in setOf("data/system.json", "www/data/system.json") }
        },
        Signature("rpg-maker-xp-vx", "RPG Maker XP / VX / VX Ace") { paths ->
            (paths.contains("game.ini") && paths.any { it.startsWith("data/") && (
                it.endsWith(".rxdata") || it.endsWith(".rvdata") || it.endsWith(".rvdata2")
            ) }) || paths.contains("mkxp.json") ||
                paths.any { it.endsWith(".rgssad") || it.endsWith(".rgss2a") || it.endsWith(".rgss3a") }
        },
        Signature("renpy", "Ren'Py", EngineDetection.Confidence.REVIEW) { paths ->
            (paths.any { it == "game" || it.startsWith("game/") } &&
                paths.any { it.endsWith(".rpy") || it.endsWith(".rpyc") || it.endsWith(".rpa") }) ||
                (paths.any { it == "data" || it.startsWith("data/") } && paths.contains("renpy/__init__.py"))
        },
        Signature("systemnnn", "SystemNNN") { paths ->
            paths.contains("spt/sys.spt") || paths.any { it.startsWith("spt/") && it.endsWith(".spt") } ||
                paths.contains("iospack.nya") ||
                (paths.any { it.startsWith("dwq/") } && paths.any { it.startsWith("init/") })
        },
        Signature("pgmmv", "Pixel Game Maker MV") { paths ->
            paths.contains("resources/data/project.json") || paths.contains("data/project.json")
        },
        Signature("knife", "Knife (TYPE-MOON Switch)") { paths ->
            paths.contains("allscr.mrg") && paths.contains("script_text.mrg") &&
                paths.any { it.endsWith(".bfsar") || it.endsWith(".nam") }
        },
        Signature("zpymo", "PyMO") { paths ->
            paths.contains("gameconfig.txt") && paths.any { it.startsWith("script/") && it.endsWith(".txt") }
        },
        Signature("webgal", "WebGAL") { paths ->
            paths.contains("index.html") && paths.contains("game/config.txt") &&
                paths.contains("game/scene/start.txt")
        },
        Signature("monogatari", "Monogatari") { paths ->
            paths.contains("index.html") &&
                (paths.contains("engine/core/monogatari.js") || paths.contains("js/monogatari.js")) &&
                paths.contains("js/script.js")
        },
        Signature("html5", "HTML5 Game", EngineDetection.Confidence.REVIEW) { paths ->
            (paths.contains("index.html") || paths.contains("game.html") || paths.contains("play.html")) &&
                ((paths.contains("package.json") || paths.contains("package.nw") ||
                    paths.contains("resources/app.asar")) ||
                    (paths.any { it.endsWith(".js") } &&
                        (paths.any { it.endsWith(".css") } || paths.any { it.startsWith("assets/") })))
        },
        Signature("rpg-maker-2000", "RPG Maker 2000 / 2003") { paths ->
            (paths.contains("rpg_rt.ldb") && paths.contains("rpg_rt.lmt")) ||
                (paths.contains("easy_rt.edb") && paths.contains("easy_rt.emt"))
        },
        Signature("ikura-vile", "Ikura / ViLE") { paths ->
            (paths.any { it.endsWith(".suf") } &&
                (paths.contains("isf") || paths.contains("drssnr"))) ||
                (paths.contains("rio.arc") && paths.contains("chip.arc")) ||
                (paths.contains("sg.dl1") && paths.contains("wv.dl1")) ||
                (paths.contains("data/data.pck") && paths.contains("data/images.pck"))
        },
        Signature("alicesoft-system4", "AliceSoft System 4") { paths ->
            (paths.contains("system40.ini") || paths.contains("alicestart.ini")) &&
                paths.any { it.endsWith(".ain") }
        },
        Signature("flash", "Adobe Flash") { paths ->
            paths.any { it.endsWith(".swf") }
        },
        Signature("onscripter-family", "NScripter / ONScripter / PONScripter", EngineDetection.Confidence.REVIEW) { paths ->
            paths.any { it in setOf(
                "0.txt", "00.txt", "0.u", "00.u", "0.utf", "0.utf.txt",
                "00.utf", "00.utf.txt", "nscr_sec.dat", "nscript.___", "nscript.dat",
                "pscript.dat", "script.file", "onscript.nt2", "onscript.nt3"
            ) }
        },
        Signature("reallive", "RealLive") { paths ->
            paths.any { it == "gameexe.ini" || it.endsWith("/gameexe.ini") } &&
                (paths.any { it.substringAfterLast('/') == "seen.txt" ||
                    Regex("seen\\d+\\.txt").matches(it.substringAfterLast('/')) } ||
                    paths.any { it == "kineticdata" || it.startsWith("kineticdata/") ||
                        it == "reallivedata" || it.startsWith("reallivedata/") })
        },
        Signature("catsystem2", "CatSystem2") { paths ->
            (paths.contains("scene.int") || paths.any { it.startsWith("scene/") && it.endsWith(".cst") }) &&
                (paths.contains("config.int") || paths.contains("startup.xml") || paths.contains("config/startup.xml"))
        },
        Signature("cmvs", "CMVS") { paths ->
            (paths.contains("data/pack/start.ps3") || paths.contains("data/pack/start.ps2")) &&
                paths.contains("data/pack/script.cpz")
        },
        Signature("musica", "Musica") { paths ->
            (paths.contains("scr.mip") && paths.contains("res.mip")) ||
                (paths.contains("scr.pak") && paths.contains("bg.pak")) ||
                (paths.contains("scr.paz") && paths.any { it.endsWith(".paz") }) ||
                (paths.contains("scr.dat") && paths.contains("riddlegarden.exe"))
        },
        Signature("shiinario", "ShiinaRio", EngineDetection.Confidence.REVIEW) { paths ->
            (paths.contains("rio.ini") || paths.any { it.endsWith(".ini") }) &&
                paths.any { it.endsWith(".war") }
        },
        Signature("entisgls", "EntisGLS (Cotopha)") { paths ->
            paths.any { it.endsWith(".noa") } ||
                paths.contains("cotopha.xml") || paths.contains("entis-launcher.xml")
        },
        Signature("mages", "MAGES.") { paths ->
            paths.any { it.startsWith("usrdir/") && it.endsWith(".mpk") } ||
                paths.any { it.contains("/usrdir/") && it.endsWith(".mpk") }
        },
        Signature("nitroplus-diesel", "Nitroplus Diesel") { paths ->
            paths.contains("script.npk") && paths.contains("system.npk") &&
                (paths.contains("mware.dll") || paths.any { it.endsWith(".exe") })
        },
        Signature("vnds", "VNDS") { paths ->
            paths.contains("info.txt") &&
                (paths.contains("script/main.scr") || paths.contains("script.zip"))
        },
        Signature("leaf", "Leaf") { paths ->
            paths.contains("max_data.pak") || paths.contains("max2data.pak") ||
                (paths.contains("lvns3dat.pak") && paths.contains("lvns3scn.pak"))
        },
        Signature("alicesoft-system1-3", "AliceSoft System 1–3") { paths ->
            paths.any { it in setOf("adisk.dat", "gdisk.dat", "agame.dat", "adisk.pat", "system3.ini") }
        },
        Signature("alicesoft-system3x", "AliceSoft System 3.5–3.9") { paths ->
            paths.contains("adisk.ald") || paths.any { it.endsWith("sa.ald") } ||
                paths.any { it.endsWith(".gr") }
        },
        Signature("willplus-advhd", "WillPlus AdvHD") { paths ->
            paths.contains("rio.arc") && paths.any { it.endsWith(".ws2") }
        },
        Signature("majiro", "Majiro") { paths ->
            paths.contains("majiro.env") &&
                paths.any { it.endsWith(".mjo") || it.endsWith(".arc") }
        },
        Signature("qlie", "QLIE") { paths ->
            (paths.any { it.startsWith("gamedata/") && it.endsWith(".pack") } &&
                (paths.contains("game.dat") || paths.contains("config.txt") || paths.contains("dll/key.fkey"))) ||
                (paths.any { it.endsWith(".pac") } && paths.contains("dll/key.fkey")) ||
                (paths.contains("dll/key.fkey") && paths.contains("startup.s"))
        },
        Signature("livemaker", "LiveMaker / LiveNovel") { paths ->
            paths.any { it.endsWith(".lpb") || it.endsWith(".lsb") } ||
                (paths.any { it.endsWith(".dat") } && paths.any { it.endsWith(".ext") })
        },
        Signature("ai6win", "AI6WIN / Silky Engine") { paths ->
            paths.contains("ai6win.ini") || paths.contains("silkys.ini") ||
                paths.contains("mes.arc") || paths.contains("liblary.lib")
        },
        Signature("uk2", "UK2") { paths ->
            paths.contains("uk2.cfg") && paths.any { it.endsWith(".mes") }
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
                    "onscripter-family" -> path in setOf(
                        "0.txt", "00.txt", "0.u", "00.u", "0.utf", "0.utf.txt",
                        "00.utf", "00.utf.txt", "nscr_sec.dat", "nscript.___", "nscript.dat",
                        "pscript.dat", "script.file", "onscript.nt2", "onscript.nt3"
                    )
                    "reallive" -> path == "gameexe.ini" || path == "seen.txt" || path.startsWith("seen") ||
                        path.startsWith("kineticdata") || path.startsWith("reallivedata")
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
