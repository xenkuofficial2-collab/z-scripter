package com.zscripter.android.library

import android.content.Context
import android.net.Uri

/**
 * Persists the SAF tree URI selected by the user.
 *
 * The app only accesses this directory after the user grants it through the
 * system picker. The matching URI permission is persisted by ContentResolver.
 */
class GameLibraryStore(context: Context) {
    private val preferences = context.getSharedPreferences(
        PREFERENCES_NAME,
        Context.MODE_PRIVATE
    )

    fun saveGamesTree(uri: Uri) {
        preferences.edit().putString(KEY_GAMES_TREE_URI, uri.toString()).apply()
    }

    fun getGamesTree(): Uri? {
        val raw = preferences.getString(KEY_GAMES_TREE_URI, null) ?: return null
        return runCatching { Uri.parse(raw) }.getOrNull()
    }

    fun clearGamesTree() {
        preferences.edit().remove(KEY_GAMES_TREE_URI).apply()
    }

    private companion object {
        const val PREFERENCES_NAME = "zscripter_library"
        const val KEY_GAMES_TREE_URI = "games_tree_uri"
    }
}
