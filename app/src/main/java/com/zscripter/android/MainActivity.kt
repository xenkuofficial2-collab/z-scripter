package com.zscripter.android

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.view.Gravity
import android.view.ViewGroup
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import com.zscripter.android.library.GameLibraryStore

class MainActivity : Activity() {
    private lateinit var libraryStore: GameLibraryStore
    private lateinit var folderStatus: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        libraryStore = GameLibraryStore(this)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(28, 48, 28, 28)
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        val title = TextView(this).apply {
            text = "ZScripter"
            textSize = 32f
            gravity = Gravity.CENTER
        }

        val subtitle = TextView(this).apply {
            text = "Android port preview"
            textSize = 16f
            gravity = Gravity.CENTER
            setPadding(0, 8, 0, 28)
        }

        val importButton = Button(this).apply {
            text = "Choose games folder"
            setOnClickListener { chooseGamesFolder() }
        }

        folderStatus = TextView(this).apply {
            textSize = 14f
            gravity = Gravity.CENTER
            setPadding(0, 20, 0, 0)
        }

        val runtimeStatus = TextView(this).apply {
            text = "Ren'Py runtime: not connected yet"
            textSize = 14f
            gravity = Gravity.CENTER
            setPadding(0, 24, 0, 0)
        }

        root.addView(title)
        root.addView(subtitle)
        root.addView(importButton)
        root.addView(folderStatus)
        root.addView(runtimeStatus)
        setContentView(root)
        refreshFolderStatus()
    }

    private fun chooseGamesFolder() {
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).apply {
            addFlags(
                Intent.FLAG_GRANT_READ_URI_PERMISSION or
                    Intent.FLAG_GRANT_WRITE_URI_PERMISSION or
                    Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION
            )
        }
        startActivityForResult(intent, REQUEST_GAMES_FOLDER)
    }

    @Deprecated("Uses the platform activity result API for a dependency-free first milestone.")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode != REQUEST_GAMES_FOLDER || resultCode != RESULT_OK) return

        val treeUri: Uri = data?.data ?: return
        val grantedFlags = data.flags and
            (Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)

        try {
            contentResolver.takePersistableUriPermission(treeUri, grantedFlags)
            libraryStore.saveGamesTree(treeUri)
            refreshFolderStatus()
        } catch (error: SecurityException) {
            folderStatus.text = "Folder access could not be saved. Please choose it again."
        }
    }

    private fun refreshFolderStatus() {
        val saved = libraryStore.getGamesTree()
        folderStatus.text = if (saved == null) {
            "No games folder selected yet."
        } else {
            "Games folder connected:\n$saved"
        }
    }

    companion object {
        private const val REQUEST_GAMES_FOLDER = 4102
    }
}
