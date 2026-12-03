package com.zscripter.android.engine

/**
 * Engine families documented by the supplied iOS app's bundled Encyclopedia.json.
 *
 * This is an inventory, not a claim that the Android port can launch these games.
 * Each family remains INVENTORIED until an Android backend and device tests exist.
 */
object DocumentedEngineCatalog {
    private const val DOC = "iOS bundle: Encyclopedia.json import and engine documentation"

    val all: List<EngineDescriptor> = listOf(
        engine("nscripter-family", "NScripter / ONScripter / PONScripter", "NScripter family import profile"),
        engine("artemis", "Artemis", "ZSImpacto-related support not assumed; separate engine family"),
        engine("catsystem2", "CatSystem2", "CatSystem2 Emote component is present in the iOS bundle"),
        engine("cmvs", "CMVS", "ZS* framework present: ZSCMVS"),
        engine("yu-ris", "YU-RIS", "ZS* framework present: ZSYURIS"),
        engine("systemnnn", "SystemNNN", "ZS* framework present: ZSSystemNNN"),
        engine("softpal", "SoftPAL", "ZS* framework present: ZSSoftPAL"),
        engine("musica", "Musica", "ZS* framework present: ZSMusica"),
        engine("shiinario", "ShiinaRio", "ZS* framework present: ZSShiinaRio"),
        engine("entisgls", "EntisGLS (Cotopha)", "ZS* framework present: ZSEntisGLS"),
        engine("mages", "MAGES.", "Documented in the bundled import and engine guides"),
        engine("hsp", "HSP", "ZS* framework present: ZSOpenHSP"),
        engine("pgmmv", "Pixel Game Maker MV", "ZS* framework present: ZSPGMMV"),
        engine("n2system", "N2System", "ZS* framework present: ZSN2System"),
        engine("bgi", "BGI (Ethornell)", "ZS* framework present: ZSEthornell"),
        engine("fvp", "FVP", "ZS* framework present: ZSRFVP"),
        engine("knife", "Knife (TYPE-MOON Switch)", "ZS* framework present: ZSKnife"),
        engine("nitroplus-diesel", "Nitroplus Diesel", "ZS* framework present: ZSDiesel"),
        engine("vnds", "VNDS", "ZS* framework present: ZSVNDS"),
        engine("pymo", "PyMO", "ZS* framework present: ZSZPyMO"),
        engine("leaf", "Leaf", "ZS* framework present: ZSZLeaf"),
        engine("alicesoft-system1-3", "AliceSoft System 1–3", "ZS* framework present: ZSSystem3"),
        engine("alicesoft-system35", "AliceSoft System 3.5 / 3.6 / 3.8 / 3.9", "ZS* framework present: ZSXSystem35"),
        engine("willplus-advhd", "WillPlus AdvHD", "ZS* framework present: ZSAdvHD"),
        engine("majiro", "Majiro", "ZS* framework present: ZSMajiro"),
        engine("qlie", "QLIE", "ZS* framework present: ZSQlie"),
        engine("livemaker", "LiveMaker / LiveNovel", "ZS* framework present: ZSLiveMaker"),
        engine("ai6win", "AI6WIN / Silky Engine", "ZS* framework present: ZSAi6Win"),
        engine("ikura-vile", "Ikura / ViLE", "ZS* framework present: ZSIkura"),
        engine("alicesoft-system4", "AliceSoft System 4", "ZS* framework present: ZSSystem4"),
        engine("reallive", "RealLive", "Documented in the bundled import and engine guides"),
        engine("siglus", "SiglusEngine", "ZS* framework present: ZSiglusRS"),
        engine("avg32", "AVG32", "Documented in the bundled import and engine guides"),
        engine("ai5", "AI5", "Documented in the bundled import and engine guides"),
        engine("uk2", "UK2", "Documented in the bundled import and engine guides"),
        engine("renpy", "Ren'Py", "ZS* framework present: ZSRenPySDL3; CP27/CP39/CP312 runtime components"),
        engine("rpg-maker-2000", "RPG Maker 2000 / 2003", "ZS* framework present: ZSZRPG2000"),
        engine("rpg-maker-xp-vx", "RPG Maker XP / VX / VX Ace", "ZS* framework present: ZRGSS"),
        engine("rpg-maker-mv-mz", "RPG Maker MV / MZ", "Web runtime content present: RPGMakerWeb"),
        engine("tyranoscript", "TyranoScript / TyranoBuilder", "Web runtime content present: TyranoWeb"),
        engine("webgal", "WebGAL", "Web runtime content present: WebGALWeb"),
        engine("monogatari", "Monogatari", "Web runtime content present: MonogatariWeb"),
        engine("html5", "HTML5", "Web runtime content present: HTML5Web"),
        engine("flash", "Adobe Flash", "Web runtime content present: FlashWeb"),
        engine("kirikiri", "KiriKiri", "ZS* framework present: ZSKiriSDL2")
    )

    private fun engine(id: String, name: String, evidence: String) = EngineDescriptor(
        id = id,
        displayName = name,
        versionDescription = "Documented in iOS bundle; Android runtime not yet ported",
        supportStatus = EngineSupportStatus.INVENTORIED,
        capabilities = emptySet(),
        evidence = listOf(DOC, evidence)
    )
}
