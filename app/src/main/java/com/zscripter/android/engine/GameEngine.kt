package com.zscripter.android.engine

import android.net.Uri

/**
 * Contract between the Android app and a concrete game engine.
 *
 * The first implementation will target a Ren'Py runtime built for Android.
 * No iOS framework types or paths should cross this boundary.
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
