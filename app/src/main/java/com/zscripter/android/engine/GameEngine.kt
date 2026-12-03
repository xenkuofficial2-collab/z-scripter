package com.zscripter.android.engine

import android.net.Uri

/**
 * Runtime-neutral contract shared by ZScripter's independent engine backends.
 *
 * Ren'Py is one backend, not the app's only supported engine. Platform-specific
 * services and native runtime types must stay behind this boundary.
 */
interface GameEngine {
    suspend fun prepare(gameLocation: Uri): EngineResult
    suspend fun start(): EngineResult
    suspend fun pause(): EngineResult
    suspend fun resume(): EngineResult
    suspend fun save(slot: String): EngineResult
    suspend fun stop(): EngineResult
}

sealed interface EngineResult {
    data object Success : EngineResult
    data class Unsupported(val reason: String) : EngineResult
    data class Failure(val message: String, val cause: Throwable? = null) : EngineResult
}
