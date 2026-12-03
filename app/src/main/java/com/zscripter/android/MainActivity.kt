package com.zscripter.android

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.DocumentsContract
import android.provider.OpenableColumns
import android.view.Gravity
import android.view.View
import android.text.Editable
import android.text.TextWatcher
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.ViewGroup
import java.io.File
import android.widget.Button
import android.widget.EditText
import android.widget.HorizontalScrollView
import android.widget.PopupMenu
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import com.zscripter.android.engine.DocumentedEngineCatalog
import com.zscripter.android.engine.EngineDetector
import com.zscripter.android.engine.web.WebGameActivity
import com.zscripter.android.library.GameLibraryStore
import com.zscripter.android.library.SafDirectoryScanner
import com.zscripter.android.library.SafeFolderImporter
import com.zscripter.android.library.SafeZipImporter
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

class MainActivity : Activity() {
    private lateinit var libraryStore: GameLibraryStore
    private lateinit var folderStatus: TextView
    private lateinit var entriesView: TextView
    private lateinit var refreshButton: Button
    private lateinit var importedGamesContainer: LinearLayout
    private lateinit var filterBar: LinearLayout
    private lateinit var searchInput: EditText
    private lateinit var resumeSubtitle: TextView
    private lateinit var resumeButton: Button
    private var selectedFilter = "All"
    private var searchQuery = ""
    private var allImportedCandidates: List<ImportedCandidate> = emptyList()
    private val mainHandler = Handler(Looper.getMainLooper())
    private val ioExecutor: ExecutorService = Executors.newSingleThreadExecutor()
    private lateinit var scanner: SafDirectoryScanner

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        libraryStore = GameLibraryStore(this)
        scanner = SafDirectoryScanner(contentResolver)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(16, 20, 16, 12)
            background = GradientDrawable(
                GradientDrawable.Orientation.TOP_BOTTOM,
                intArrayOf(0xFFFFEAF1.toInt(), 0xFFF5F1F8.toInt())
            )
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        val topBar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }

        fun topAction(label: String, onClick: (Button) -> Unit): Button =
            Button(this).apply {
                text = label
                isAllCaps = false
                textSize = 17f
                setPadding(8, 0, 8, 0)
                background = GradientDrawable().apply {
                    setColor(0xDFFFFFFF.toInt())
                    cornerRadius = 22f
                }
                layoutParams = LinearLayout.LayoutParams(42, 42).apply {
                    marginEnd = 6
                }
                setOnClickListener { onClick(this) }
            }

        val helpButton = topAction("?") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://zscripter.com/support/")))
        }

        val title = TextView(this).apply {
            text = "Library"
            textSize = 28f
            setTextColor(0xFF20202A.toInt())
            setTypeface(typeface, Typeface.BOLD)
            gravity = Gravity.CENTER_VERTICAL
            layoutParams = LinearLayout.LayoutParams(0, 48, 1f)
        }

        val searchButton = topAction("⌕") {
            searchInput.visibility = if (searchInput.visibility == View.VISIBLE) View.GONE else View.VISIBLE
            if (searchInput.visibility == View.VISIBLE) searchInput.requestFocus()
        }

        val importButton = topAction("+") { anchor ->
            PopupMenu(this, anchor).apply {
                menu.add("Import game folder").setOnMenuItemClickListener {
                    chooseGameFolderImport()
                    true
                }
                menu.add("Import ZIP").setOnMenuItemClickListener {
                    chooseZipArchive()
                    true
                }
                menu.add("Connect games folder").setOnMenuItemClickListener {
                    chooseGamesFolder()
                    true
                }
                show()
            }
        }

        val moreButton = topAction("⋯") { anchor ->
            PopupMenu(this, anchor).apply {
                menu.add("Refresh library").setOnMenuItemClickListener {
                    refreshLibrary()
                    true
                }
                menu.add("Support and help").setOnMenuItemClickListener {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://zscripter.com/support/")))
                    true
                }
                menu.add("Engine inventory").setOnMenuItemClickListener {
                    entriesView.text = "45 engine families are catalogued from the iOS bundle. Android runtimes are still being ported."
                    true
                }
                show()
            }
        }

        topBar.addView(helpButton)
        topBar.addView(title)
        topBar.addView(searchButton)
        topBar.addView(importButton)
        topBar.addView(moreButton)

        searchInput = EditText(this).apply {
            hint = "Search games"
            textSize = 15f
            singleLine = true
            visibility = View.GONE
            setPadding(14, 8, 14, 8)
            background = GradientDrawable().apply {
                setColor(0xF9FFFFFF.toInt())
                cornerRadius = 18f
            }
            addTextChangedListener(object : TextWatcher {
                override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
                override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                    searchQuery = s?.toString().orEmpty()
                    renderFilteredImportedGames()
                }
                override fun afterTextChanged(s: Editable?) = Unit
            })
        }

        folderStatus = TextView(this).apply {
            textSize = 12f
            setTextColor(0xFF666270.toInt())
            setPadding(4, 8, 4, 2)
        }

        val runtimeStatus = TextView(this).apply {
            text = "${DocumentedEngineCatalog.all.size} engine families catalogued · WebView experimental"
            textSize = 11f
            setTextColor(0xFF777381.toInt())
            setPadding(4, 0, 4, 10)
        }

        val resumeCard = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(16, 12, 14, 12)
            background = GradientDrawable().apply {
                setColor(0xF9FFFFFF.toInt())
                cornerRadius = 20f
            }
        }
        val resumeText = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
        }
        val resumeTitle = TextView(this).apply {
            text = "Resume Last Game"
            textSize = 14f
            setTextColor(0xFF252431.toInt())
            setTypeface(typeface, Typeface.BOLD)
        }
        resumeSubtitle = TextView(this).apply {
            text = "Your recent game will appear here"
            textSize = 12f
            setTextColor(0xFF777381.toInt())
            setPadding(0, 4, 0, 0)
        }
        resumeText.addView(resumeTitle)
        resumeText.addView(resumeSubtitle)
        resumeButton = Button(this).apply {
            text = "Resume"
            isAllCaps = false
            isEnabled = false
            setTextColor(0xFFFFFFFF.toInt())
            background = GradientDrawable().apply {
                setColor(0xFF1685F8.toInt())
                cornerRadius = 14f
            }
            setOnClickListener { resumeLastGame() }
        }
        resumeCard.addView(resumeText)
        resumeCard.addView(resumeButton)

        filterBar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(0, 14, 0, 8)
        }

        entriesView = TextView(this).apply {
            textSize = 12f
            setTextColor(0xFF6B6875.toInt())
            setPadding(4, 8, 4, 8)
        }

        importedGamesContainer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(0, 4, 0, 8)
        }

        val libraryContent = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(resumeCard)
            addView(filterBar)
            addView(entriesView)
            addView(importedGamesContainer)
        }

        val entriesScroll = ScrollView(this).apply {
            addView(libraryContent)
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1f
            )
        }

        refreshButton = Button(this).apply {
            text = "Refresh library"
            visibility = View.GONE
            setOnClickListener { refreshLibrary() }
        }

        root.addView(topBar)
        root.addView(searchInput)
        root.addView(folderStatus)
        root.addView(runtimeStatus)
        root.addView(entriesScroll)
        root.addView(refreshButton)
        setContentView(root)
        refreshFolderStatus()
        updateResumeCard()
        renderFilterBar()
        incomingZipUri(intent)?.let(::importZipArchive)
    }

    override fun onResume() {
        super.onResume()
        if (::libraryStore.isInitialized) refreshLibrary()
    }

    override fun onDestroy() {
        ioExecutor.shutdownNow()
        super.onDestroy()
    }

    private fun incomingZipUri(incoming: Intent): Uri? {
        val uri = when (incoming.action) {
            Intent.ACTION_VIEW -> incoming.data
            Intent.ACTION_SEND -> incoming.getParcelableExtra<Uri>(Intent.EXTRA_STREAM)
            else -> null
        } ?: return null

        val mimeType = incoming.type?.lowercase()
        val isZipMime = mimeType == "application/zip" ||
            mimeType == "application/x-zip-compressed"
        val displayName = runCatching {
            contentResolver.query(
                uri,
                arrayOf(OpenableColumns.DISPLAY_NAME),
                null,
                null,
                null
            )?.use { cursor ->
                val column = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                if (column >= 0 && cursor.moveToFirst()) cursor.getString(column) else null
            }
        }.getOrNull()
        return uri.takeIf { isZipMime || displayName?.endsWith(".zip", ignoreCase = true) == true }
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
        if (resultCode != RESULT_OK) return

        if (requestCode == REQUEST_ZIP_IMPORT) {
            val archiveUri = data?.data ?: return
            importZipArchive(archiveUri)
            return
        }
        if (requestCode == REQUEST_FOLDER_IMPORT) {
            val folderUri = data?.data ?: return
            val readFlag = data.flags and Intent.FLAG_GRANT_READ_URI_PERMISSION
            if (readFlag == 0) {
                entriesView.text = "The selected folder did not grant read access."
                return
            }
            try {
                contentResolver.takePersistableUriPermission(folderUri, readFlag)
                importGameFolder(folderUri)
            } catch (error: SecurityException) {
                entriesView.text = "Folder access could not be saved for import."
            }
            return
        }
        if (requestCode != REQUEST_GAMES_FOLDER) return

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

    private fun chooseGameFolderImport() {
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).apply {
            addFlags(
                Intent.FLAG_GRANT_READ_URI_PERMISSION or
                    Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION
            )
        }
        startActivityForResult(intent, REQUEST_FOLDER_IMPORT)
    }

    private fun importGameFolder(treeUri: Uri) {
        entriesView.text = "Importing selected game folder safely…"
        refreshButton.isEnabled = false
        ioExecutor.execute {
            val importer = SafeFolderImporter(
                contentResolver,
                SafDirectoryScanner(contentResolver, SafDirectoryScanner.HARD_MAX_ENTRIES),
                File(filesDir, "games")
            )
            val sourceName = runCatching {
                DocumentsContract.getTreeDocumentId(treeUri)
                    .substringAfterLast('/')
                    .substringAfterLast(':')
                    .ifBlank { "Imported Game" }
            }.getOrDefault("Imported Game")
            val result = runCatching { importer.import(treeUri, sourceName) }
            runCatching {
                contentResolver.releasePersistableUriPermission(
                    treeUri,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION
                )
            }
            mainHandler.post {
                if (isFinishing || isDestroyed) return@post
                refreshButton.isEnabled = true
                result.onSuccess { imported ->
                    val paths = imported.directory.walkTopDown()
                        .maxDepth(4)
                        .take(MAX_DOCUMENTS_PER_GAME)
                        .map { file -> file.relativeTo(imported.directory).invariantSeparatorsPath }
                        .filter { it.isNotBlank() }
                        .toList()
                    val matches = EngineDetector.detect(paths)
                    entriesView.text = buildString {
                        append("FOLDER IMPORT COMPLETE\n")
                        append(imported.directory.name)
                        append("\n")
                        append("${imported.entryCount} files and folders · ${formatBytes(imported.expandedBytes)} copied")
                        append("\n\nENGINE DETECTION\n")
                        append(if (matches.isEmpty()) "Engine not identified from the available markers."
                            else matches.joinToString("\n") { "• ${it.displayName}" })
                        append("\n\nAndroid runtime status: web engines are experimental; native engines are pending.")
                    }
                    refreshFolderStatus()
                    refreshLibrary()
                }.onFailure { error ->
                    entriesView.text = "Folder import failed: ${error.localizedMessage ?: "could not copy this folder"}"
                    refreshFolderStatus()
                }
            }
        }
    }

    private fun chooseZipArchive() {
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
            addCategory(Intent.CATEGORY_OPENABLE)
            type = "application/zip"
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        startActivityForResult(intent, REQUEST_ZIP_IMPORT)
    }

    private fun importZipArchive(uri: Uri) {
        entriesView.text = "Importing ZIP archive safely…"
        refreshButton.isEnabled = false
        ioExecutor.execute {
            val result = runCatching {
                SafeZipImporter(contentResolver, File(filesDir, "games")).import(uri)
            }
            mainHandler.post {
                if (isFinishing || isDestroyed) return@post
                refreshButton.isEnabled = true
                result.onSuccess { imported ->
                    val relativePaths = imported.directory.walkTopDown()
                        .maxDepth(4)
                        .take(1_500)
                        .map { file -> file.relativeTo(imported.directory).invariantSeparatorsPath }
                        .filter { it.isNotBlank() }
                        .toList()
                    val matches = EngineDetector.detect(relativePaths)
                    val engineSummary = if (matches.isEmpty()) {
                        "Engine not identified from the available file markers."
                    } else {
                        matches.joinToString("\n") { "• ${it.displayName}" }
                    }
                    entriesView.text = buildString {
                        append("IMPORT COMPLETE\n")
                        append(imported.displayName)
                        append("\n")
                        append("${imported.entryCount} archive entries · ${formatBytes(imported.expandedBytes)} extracted")
                        append("\n\nENGINE DETECTION\n")
                        append(engineSummary)
                        append("\n\nRuntime status: Android game runtime not integrated yet.")
                    }
                }.onFailure { error ->
                    entriesView.text = "ZIP import failed: ${error.localizedMessage ?: "invalid or unsupported archive"}"
                }
            }
        }
    }

    private fun refreshFolderStatus() {
        val saved = libraryStore.getGamesTree()
        val importedCount = File(filesDir, "games").listFiles()?.count { it.isDirectory } ?: 0
        folderStatus.text = when {
            saved != null && importedCount > 0 -> "Games folder connected · $importedCount imported games stored"
            saved != null -> "Games folder connected"
            importedCount > 0 -> "$importedCount imported games stored privately"
            else -> "No games folder selected yet."
        }
    }

    private fun refreshLibrary() {
        val treeUri = libraryStore.getGamesTree()
        val importedRoot = File(filesDir, "games")
        val hasImportedGames = importedRoot.listFiles()?.any { it.isDirectory } == true

        if (treeUri == null && !hasImportedGames) {
            entriesView.text = "Choose a games folder or import a ZIP game to begin."
            refreshButton.isEnabled = false
            return
        }

        refreshButton.isEnabled = false
        entriesView.text = "Scanning library…"
        ioExecutor.execute {
            val result = runCatching {
                val rootEntries = if (treeUri != null) scanner.listChildren(treeUri) else emptyList()
                val externalCandidates = if (treeUri != null) {
                    rootEntries.asSequence()
                        .filter { it.isDirectory }
                        .take(MAX_GAME_CANDIDATES)
                        .mapNotNull { folder ->
                            val documentId = DocumentsContract.getDocumentId(folder.uri)
                            val paths = scanner.scanRelativePaths(
                                treeUri,
                                documentId,
                                maxDepth = 3,
                                maxDocuments = MAX_DOCUMENTS_PER_GAME
                            )
                            val matches = EngineDetector.detect(paths)
                            if (matches.isEmpty()) null else "Folder: ${folder.displayName}" to matches
                        }
                        .toList()
                } else {
                    emptyList()
                }

                // If the user selected a single game folder instead of a library
                // parent, inspect that folder only when no child game was found.
                val resolvedExternal = if (treeUri == null || externalCandidates.isNotEmpty() ||
                    rootEntries.none { it.isDirectory }) {
                    externalCandidates
                } else {
                    val rootPaths = scanner.scanRelativePaths(
                        treeUri,
                        maxDepth = 3,
                        maxDocuments = MAX_DOCUMENTS_PER_GAME
                    )
                    val rootMatches = EngineDetector.detect(rootPaths)
                    if (rootMatches.isEmpty()) emptyList()
                    else listOf("Selected folder" to rootMatches)
                }

                val importedCandidates = importedRoot.listFiles()
                    ?.asSequence()
                    ?.filter { it.isDirectory }
                    ?.take(MAX_GAME_CANDIDATES)
                    ?.map { directory ->
                        val paths = directory.walkTopDown()
                            .maxDepth(4)
                            .take(MAX_DOCUMENTS_PER_GAME)
                            .map { file ->
                                file.relativeTo(directory).invariantSeparatorsPath
                            }
                            .filter { it.isNotBlank() }
                            .toList()
                        ImportedCandidate(directory, EngineDetector.detect(paths))
                    }
                    ?.toList()
                    ?: emptyList()
                Triple(rootEntries, resolvedExternal, importedCandidates)
            }

            mainHandler.post {
                if (isFinishing || isDestroyed) return@post
                refreshButton.isEnabled = true
                result.onSuccess { (entries, externalCandidates, importedCandidates) ->
                    renderImportedGames(importedCandidates)
                    val candidates = externalCandidates + importedCandidates.map {
                        "Imported: ${it.directory.name}" to it.matches
                    }
                    val gameSummary = if (candidates.isEmpty()) {
                        "No known engine signature found yet. This does not mean the game is unsupported."
                    } else {
                        candidates.joinToString("\n\n") { (gameName, matches) ->
                            val engineLines = if (matches.isEmpty()) {
                                "  Engine not identified"
                            } else {
                                matches.joinToString("\n") { match ->
                                    val review = if (match.confidence == EngineDetection.Confidence.REVIEW) {
                                        " · needs review"
                                    } else ""
                                    "  • ${match.displayName}$review"
                                }
                            }
                            "$gameName\n$engineLines\n  Runtime: not integrated yet"
                        }
                    }
                    val fileSummary = if (treeUri == null) {
                        "No external games folder selected."
                    } else {
                        entries.take(120).joinToString("\n") { entry ->
                            val kind = if (entry.isDirectory) "Folder" else "File"
                            val size = entry.sizeBytes?.let { " · ${formatBytes(it)}" }.orEmpty()
                            "$kind · ${entry.displayName}$size"
                        }
                    }
                    entriesView.text = buildString {
                        append("GAME LIBRARY · ${candidates.size} detected/imported folders\n")
                        append(gameSummary)
                        append("\n\nFOLDER CONTENTS\n")
                        append(if (fileSummary.isBlank()) "No visible items." else fileSummary)
                        if (entries.size > 120) append("\n…and ${entries.size - 120} more items")
                        if (entries.size == SafDirectoryScanner.DEFAULT_MAX_ENTRIES) {
                            append("\n\nListing reached the ${entries.size}-item scan limit.")
                        }
                    }
                    refreshFolderStatus()
                }.onFailure { error ->
                    if (error is SecurityException) {
                        libraryStore.clearGamesTree()
                        folderStatus.text = "Folder permission expired. Choose the folder again."
                    }
                    entriesView.text = "Could not read this library: ${error.localizedMessage ?: "access failed"}"
                }
            }
        }
    }

    private fun renderImportedGames(candidates: List<ImportedCandidate>) {
        importedGamesContainer.removeAllViews()
        if (candidates.isEmpty()) return

        val heading = TextView(this).apply {
            text = "IMPORTED GAMES"
            textSize = 13f
            setTypeface(typeface, Typeface.BOLD)
            setPadding(4, 12, 4, 10)
        }
        importedGamesContainer.addView(heading)

        candidates.forEach { candidate ->
            val card = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(18, 16, 18, 14)
                background = GradientDrawable().apply {
                    setColor(0xFFF0F1F4.toInt())
                    cornerRadius = 22f
                }
            }
            val title = TextView(this).apply {
                text = candidate.directory.name
                textSize = 17f
                setTypeface(typeface, Typeface.BOLD)
            }
            val engineText = if (candidate.matches.isEmpty()) {
                "Engine not identified"
            } else {
                candidate.matches.joinToString(" · ") { it.displayName }
            }
            val details = TextView(this).apply {
                text = engineText
                textSize = 13f
                setPadding(0, 6, 0, 10)
            }
            val canLaunch = isLaunchableWebGame(candidate.directory, candidate.matches)
            val launch = Button(this).apply {
                text = if (canLaunch) "Launch game" else "Runtime not available yet"
                isEnabled = canLaunch
                if (canLaunch) {
                    setOnClickListener {
                        startActivity(
                            Intent(this@MainActivity, WebGameActivity::class.java)
                                .putExtra(
                                    WebGameActivity.EXTRA_GAME_ROOT,
                                    candidate.directory.absolutePath
                                )
                        )
                    }
                }
            }
            card.addView(title)
            card.addView(details)
            card.addView(launch)
            importedGamesContainer.addView(
                card,
                LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
                ).apply {
                    bottomMargin = 12
                }
            )
        }
    }

    private fun isLaunchableWebGame(directory: File, matches: List<com.zscripter.android.engine.EngineDetection>): Boolean {
        val hasWebEntry = listOf(
            "index.html", "www/index.html", "game.html", "play.html",
            "package.nw/index.html"
        ).any { File(directory, it).isFile }
        return hasWebEntry && matches.any { it.engineId in WEB_ENGINE_IDS }
    }

    private data class ImportedCandidate(
        val directory: File,
        val matches: List<com.zscripter.android.engine.EngineDetection>
    )

    private fun formatBytes(bytes: Long): String = when {
        bytes < 1_024 -> "$bytes B"
        bytes < 1_048_576 -> "${bytes / 1_024} KB"
        else -> String.format("%.1f MB", bytes / 1_048_576.0)
    }

    companion object {
        private const val REQUEST_GAMES_FOLDER = 4102
        private const val REQUEST_ZIP_IMPORT = 4103
        private const val REQUEST_FOLDER_IMPORT = 4104
        private const val MAX_GAME_CANDIDATES = 25
        private const val MAX_DOCUMENTS_PER_GAME = 400
        private val WEB_ENGINE_IDS = setOf(
            "rpg-maker-mv-mz", "tyranoscript", "webgal", "monogatari", "html5"
        )
    }
}
