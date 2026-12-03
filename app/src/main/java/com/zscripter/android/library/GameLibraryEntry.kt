package com.zscripter.android.library

import android.net.Uri

data class GameLibraryEntry(
    val uri: Uri,
    val displayName: String,
    val mimeType: String?,
    val sizeBytes: Long?,
    val lastModifiedEpochMillis: Long?,
    val isDirectory: Boolean
)
