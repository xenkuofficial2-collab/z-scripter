package com.zscripter.android.engine

import com.zscripter.android.library.GameLibraryEntry

/**
 * A named runtime supported by the original ZScripter product.
 *
 * Entries are added only after the iOS bundle or observed app behavior provides
 * evidence for the engine. A file extension alone is not sufficient evidence.
 */
data class EngineDescriptor(
    val id: String,
    val displayName: String,
    val versionDescription: String,
    val supportStatus: EngineSupportStatus,
    val capabilities: Set<EngineCapability>,
    val evidence: List<String>
) {
    init {
        require(id.isNotBlank()) { "Engine id must not be blank." }
        require(displayName.isNotBlank()) { "Engine display name must not be blank." }
        require(evidence.isNotEmpty()) { "An engine registration must cite its evidence." }
    }
}

enum class EngineSupportStatus {
    INVENTORIED,
    INVESTIGATING,
    BLOCKED,
    IMPLEMENTED,
    VERIFIED
}

enum class EngineCapability {
    TOUCH_INPUT,
    KEYBOARD_INPUT,
    GAMEPAD_INPUT,
    AUDIO,
    VIDEO,
    SAVE_LOAD,
    PAUSE_RESUME,
    PORTRAIT,
    LANDSCAPE,
    CLOUD_SAVE,
    MODDING
}

/**
 * Probes inspect project contents/metadata. Implementations must not identify
 * an engine from a filename extension alone.
 */
fun interface EngineProbe {
    suspend fun inspect(entry: GameLibraryEntry): EngineProbeResult
}

sealed interface EngineProbeResult {
    data object NoMatch : EngineProbeResult
    data class Match(val evidence: String) : EngineProbeResult
    data class NeedsInspection(val reason: String) : EngineProbeResult
}

data class EngineRegistration(
    val descriptor: EngineDescriptor,
    val probe: EngineProbe,
    val createBackend: () -> GameEngine
)

sealed interface EngineDetectionOutcome {
    data class Match(
        val registration: EngineRegistration,
        val evidence: String
    ) : EngineDetectionOutcome

    data class Ambiguous(
        val candidates: List<EngineRegistration>
    ) : EngineDetectionOutcome

    data class NeedsInspection(
        val reasons: List<String>
    ) : EngineDetectionOutcome

    data object NoMatch : EngineDetectionOutcome
}

/**
 * Registry for independent runtime backends. The registry starts empty on
 * purpose: do not advertise engines until their identities and Android routes
 * have been verified from the supplied ZScripter bundle.
 */
class EngineRegistry(registrations: List<EngineRegistration>) {
    private val byId: Map<String, EngineRegistration>

    init {
        val grouped = registrations.groupBy { it.descriptor.id }
        require(grouped.values.none { it.size > 1 }) {
            "Engine registrations must have unique ids."
        }
        byId = registrations.associateBy { it.descriptor.id }
    }

    fun descriptors(): List<EngineDescriptor> =
        byId.values.map { it.descriptor }.sortedBy { it.displayName.lowercase() }

    fun registration(engineId: String): EngineRegistration? = byId[engineId]

    fun createBackend(engineId: String): GameEngine? =
        byId[engineId]?.createBackend?.invoke()

    suspend fun detect(entry: GameLibraryEntry): EngineDetectionOutcome {
        val matches = mutableListOf<Pair<EngineRegistration, String>>()
        val inspectionReasons = mutableListOf<String>()

        for (registration in byId.values) {
            when (val result = registration.probe.inspect(entry)) {
                EngineProbeResult.NoMatch -> Unit
                is EngineProbeResult.Match ->
                    matches += registration to result.evidence
                is EngineProbeResult.NeedsInspection ->
                    inspectionReasons += "${registration.descriptor.displayName}: ${result.reason}"
            }
        }

        return when {
            matches.size == 1 -> EngineDetectionOutcome.Match(
                registration = matches.single().first,
                evidence = matches.single().second
            )
            matches.size > 1 -> EngineDetectionOutcome.Ambiguous(
                candidates = matches.map { it.first }
            )
            inspectionReasons.isNotEmpty() ->
                EngineDetectionOutcome.NeedsInspection(inspectionReasons)
            else -> EngineDetectionOutcome.NoMatch
        }
    }
}
