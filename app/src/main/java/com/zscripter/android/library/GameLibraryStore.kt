package com.zscripter.android.library

import android.content.ContentResolver
import android.content.Context
import android.content.Intent
import android.net.Uri

/**
 * Persists the SAF tree URI selected by the user and keeps its persisted grant
 * in sync with the stored selection.
 *
 * The app only accesses this directory after the user grants it through the
 * system picker. No filesystem path is inferred from a document URI.
 */
class GameLibraryStore(context: Context) {
    private val resolver: ContentResolver = context.contentResolver
    private val preferences = context.getSharedPreferences(
        PREFERENCES_NAME,
        Context.MODE_PRIVATE
    )

    fun saveGamesTree(uri: Uri) {
        val previous = getGamesTree()
        if (previous != null && previous != uri) {
            releasePersistedGrant(previous)
        }
        preferences.edit().putString(KEY_GAMES_TREE_URI, uri.toString()).apply()
    }

    fun getGamesTree(): Uri? {
        val raw = preferences.getString(KEY_GAMES_TREE_URI, null) ?: return null
        return runCatching { Uri.parse(raw) }.getOrNull()
    }

    fun clearGamesTree() {
        val previous = getGamesTree()
        preferences.edit().remove(KEY_GAMES_TREE_URI).apply()
        if (previous != null) releasePersistedGrant(previous)
    }

    private fun releasePersistedGrant(uri: Uri) {
        val permission = resolver.persistedUriPermissions.firstOrNull { it.uri == uri }
            ?: return
        var flags = 0
        if (permission.isReadPermission) {
            flags = flags or Intent.FLAG_GRANT_READ_URI_PERMISSION
        }
        if (permission.isWritePermission) {
            flags = flags or Intent.FLAG_GRANT_WRITE_URI_PERMISSION
        }
        if (flags != 0) {
            runCatching { resolver.releasePersistableUriPermission(uri, flags) }
        }
    }

    private companion object {
        const val PREFERENCES_NAME = "zscripter_library"
        const val KEY_GAMES_TREE_URI = "games_tree_uri"
    }
}
