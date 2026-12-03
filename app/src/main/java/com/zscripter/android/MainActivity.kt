package com.zscripter.android

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.ViewGroup
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import com.zscripter.android.library.GameLibraryStore
import com.zscripter.android.library.SafDirectoryScanner
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

class MainActivity : Activity() {
    private lateinit var libraryStore: GameLibraryStore
    private lateinit var folderStatus: TextView
    private lateinit var entriesView: TextView
    private lateinit var refreshButton: Button
    private val mainHandler = Handler(Looper.getMainLooper())
    private val ioExecutor: ExecutorService = Executors.newSingleThreadExecutor()
    private lateinit var scanner: SafDirectoryScanner

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        libraryStore = GameLibraryStore(this)
        scanner = SafDirectoryScanner(contentResolver)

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
            setPadding(0, 8, 0, 20)
        }

        val chooseFolderButton = Button(this).apply {
            text = "Choose games folder"
            setOnClickListener { chooseGamesFolder() }
        }

        refreshButton = Button(this).apply {
            text = "Refresh library"
            setOnClickListener { refreshLibrary() }
        }

        folderStatus = TextView(this).apply {
            textSize = 14f
            gravity = Gravity.CENTER
            setPadding(0, 12, 0, 12)
        }

        val runtimeStatus = TextView(this).apply {
            text = "Game runtimes: integration in progress"
            textSize = 14f
            gravity = Gravity.CENTER
            setPadding(0, 8, 0, 16)
        }

        entriesView = TextView(this).apply {
            textSize = 15f
            setPadding(4, 8, 4, 8)
        }

        val entriesScroll = ScrollView(this).apply {
            addView(entriesView)
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1f
            )
        }

        root.addView(title)
        root.addView(subtitle)
        root.addView(chooseFolderButton)
        root.addView(refreshButton)
        root.addView(folderStatus)
        root.addView(runtimeStatus)
        root.addView(entriesScroll)
        setContentView(root)
        refreshFolderStatus()
    }

    override fun onResume() {
        super.onResume()
        if (::libraryStore.isInitialized) refreshLibrary()
    }

    override fun onDestroy() {
        ioExecutor.shutdownNow()
        super.onDestroy()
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

        if (grantedFlags and Intent.FLAG_GRANT_READ_URI_PERMISSION == 0) {
            folderStatus.text = "The selected folder did not grant read access."
            return
        }

        try {
            contentResolver.takePersistableUriPermission(treeUri, grantedFlags)
            libraryStore.saveGamesTree(treeUri)
            refreshFolderStatus()
            refreshLibrary()
        } catch (error: SecurityException) {
            folderStatus.text = "Folder access could not be saved. Please choose it again."
        }
    }

    private fun refreshFolderStatus() {
        val saved = libraryStore.getGamesTree()
        folderStatus.text = if (saved == null) {
            "No games folder selected yet."
        } else {
            "Games folder connected"
        }
    }

    private fun refreshLibrary() {
        val treeUri = libraryStore.getGamesTree()
        if (treeUri == null) {
            entriesView.text = "Choose a games folder to see its contents."
            refreshButton.isEnabled = false
            return
        }

        refreshButton.isEnabled = false
        entriesView.text = "Scanning selected folder…"
        ioExecutor.execute {
            val result = runCatching { scanner.listChildren(treeUri) }
            mainHandler.post {
                if (isFinishing || isDestroyed) return@post
                refreshButton.isEnabled = true
                result.onSuccess { entries ->
                    entriesView.text = when {
                        entries.isEmpty() -> "This folder is empty, or its provider returned no visible items."
                        else -> entries.joinToString("\n\n") { entry ->
                            val kind = if (entry.isDirectory) "Folder" else "File"
                            val size = entry.sizeBytes?.let { " · ${formatBytes(it)}" }.orEmpty()
                            "$kind · ${entry.displayName}$size"
                        } + if (entries.size == SafDirectoryScanner.DEFAULT_MAX_ENTRIES) {
                            "\n\nShowing the first ${entries.size} items. Open a smaller folder for a complete listing."
                        } else {
                            ""
                        }
                    }
                }.onFailure { error ->
                    if (error is SecurityException) {
                        libraryStore.clearGamesTree()
                        folderStatus.text = "Folder permission expired. Choose the folder again."
                    }
                    entriesView.text = "Could not read this folder: ${error.localizedMessage ?: "access failed"}"
                }
            }
        }
    }

    private fun formatBytes(bytes: Long): String = when {
        bytes < 1_024 -> "$bytes B"
        bytes < 1_048_576 -> "${bytes / 1_024} KB"
        else -> String.format("%.1f MB", bytes / 1_048_576.0)
    }

    companion object {
        private const val REQUEST_GAMES_FOLDER = 4102
    }
}
