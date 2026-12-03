package com.zscripter.android

import android.app.Activity
import android.app.AlertDialog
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
import android.graphics.BitmapFactory
import android.graphics.drawable.GradientDrawable
import android.view.ViewGroup
import java.io.File
import android.widget.Button
import android.widget.EditText
import android.widget.ImageView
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
    private lateinit var palette: UiPalette
    private val mainHandler = Handler(Looper.getMainLooper())
    private val ioExecutor: ExecutorService = Executors.newSingleThreadExecutor()
    private lateinit var scanner: SafDirectoryScanner

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        palette = loadPalette()
        libraryStore = GameLibraryStore(this)
        scanner = SafDirectoryScanner(contentResolver)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(16, 20, 16, 12)
            background = GradientDrawable(
                GradientDrawable.Orientation.TOP_BOTTOM,
                intArrayOf(palette.backgroundTop, palette.backgroundBottom)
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
                    setColor(palette.actionBackground)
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
            setTextColor(palette.primaryText)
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
                menu.add("Theme · Soft Pink").setOnMenuItemClickListener {
                    changeTheme("pink")
                    true
                }
                menu.add("Theme · Warm").setOnMenuItemClickListener {
                    changeTheme("warm")
                    true
                }
                menu.add("Theme · Dark").setOnMenuItemClickListener {
                    changeTheme("dark")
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
            setSingleLine(true)
            visibility = View.GONE
            setPadding(14, 8, 14, 8)
            background = GradientDrawable().apply {
                setColor(palette.cardBackground)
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
            setTextColor(palette.secondaryText)
            setPadding(4, 8, 4, 2)
        }

        val runtimeStatus = TextView(this).apply {
            text = "${DocumentedEngineCatalog.all.size} engine families catalogued · WebView experimental"
            textSize = 11f
            setTextColor(palette.secondaryText)
            setPadding(4, 0, 4, 10)
        }

        val resumeCard = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(16, 12, 14, 12)
            background = GradientDrawable().apply {
                setColor(palette.cardBackground)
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
            setTextColor(palette.primaryText)
            setTypeface(typeface, Typeface.BOLD)
        }
        resumeSubtitle = TextView(this).apply {
            text = "Your recent game will appear here"
            textSize = 12f
            setTextColor(palette.secondaryText)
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
                setColor(palette.accent)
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
            setTextColor(palette.secondaryText)
            setPadding(4, 8, 4, 8)
        }

        importedGamesContainer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(0, 4, 0, 8)
        }

        val filterScroll = HorizontalScrollView(this).apply {
            isHorizontalScrollBarEnabled = false
            addView(filterBar)
        }

        val libraryContent = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(resumeCard)
            addView(filterScroll)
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
        incomingZipUri(intent)?.let(::importZipArchive) ?: handleDeepLink(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleDeepLink(intent)
    }

    private fun handleDeepLink(incoming: Intent) {
        val uri = incoming.data?.takeIf { it.scheme == "zscripter" } ?: return
        val route = uri.host ?: uri.pathSegments.firstOrNull() ?: "unknown"
        entriesView.text = "ZScripter link received: $route\nThis Android link route is not mapped yet."
    }

    override fun onResume() {
        super.onResume()
        if (::libraryStore.isInitialized) {
            updateResumeCard()
            refreshLibrary()
        }
    }

    override fun onDestroy() {
        ioExecutor.shutdownNow()
        super.onDestroy()
    }

    private fun loadPalette(): UiPalette {
        val mode = getSharedPreferences(UI_PREFERENCES, MODE_PRIVATE)
            .getString(KEY_UI_THEME, "pink")
        return when (mode) {
            "warm" -> UiPalette(
                backgroundTop = 0xFFFFE8E0.toInt(),
                backgroundBottom = 0xFFFFF5EC.toInt(),
                cardBackground = 0xFFFFFFFF.toInt(),
                primaryText = 0xFF2D2728.toInt(),
                secondaryText = 0xFF7D6F70.toInt(),
                accent = 0xFFE35C73.toInt(),
                disabled = 0xFFC8BFC0.toInt(),
                posterStart = 0xFFDB8A76.toInt(),
                posterEnd = 0xFFB95E8A.toInt(),
                statusGood = 0xFF367B5A.toInt(),
                statusPending = 0xFF9A6D34.toInt(),
                actionBackground = 0xFFFFFFFF.toInt(),
                cardStroke = 0x33000000
            )
            "dark" -> UiPalette(
                backgroundTop = 0xFF211A32.toInt(),
                backgroundBottom = 0xFF342848.toInt(),
                cardBackground = 0xFF443856.toInt(),
                primaryText = 0xFFF8F3FF.toInt(),
                secondaryText = 0xFFC5B8D4.toInt(),
                accent = 0xFF9C7BFF.toInt(),
                disabled = 0xFF6F627F.toInt(),
                posterStart = 0xFF6451A4.toInt(),
                posterEnd = 0xFFA56FC0.toInt(),
                statusGood = 0xFF7AD5A4.toInt(),
                statusPending = 0xFFF0C17B.toInt(),
                actionBackground = 0xFF493C5B.toInt(),
                cardStroke = 0x44FFFFFF
            )
            else -> UiPalette(
                backgroundTop = 0xFFFFEAF1.toInt(),
                backgroundBottom = 0xFFF5F1F8.toInt(),
                cardBackground = 0xF9FFFFFF.toInt(),
                primaryText = 0xFF252431.toInt(),
                secondaryText = 0xFF777381.toInt(),
                accent = 0xFF1685F8.toInt(),
                disabled = 0xFFB9BBC3.toInt(),
                posterStart = 0xFF6979C8.toInt(),
                posterEnd = 0xFFB58CC8.toInt(),
                statusGood = 0xFF247A52.toInt(),
                statusPending = 0xFF8A6B32.toInt(),
                actionBackground = 0xDFFFFFFF.toInt(),
                cardStroke = 0x22FFFFFF
            )
        }
    }

    private fun changeTheme(theme: String) {
        getSharedPreferences(UI_PREFERENCES, MODE_PRIVATE)
            .edit()
            .putString(KEY_UI_THEME, theme)
            .apply()
        recreate()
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
                        append("\n\nRuntime status: WebView experimental; native engines pending.")
                    }
                    refreshFolderStatus()
                    refreshLibrary()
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
            renderImportedGames(emptyList())
            updateResumeCard()
            entriesView.text = "Tap + to import a game folder or ZIP, or connect an existing games folder."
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
                val resolvedExternal = if (treeUri == null || externalCandidates.isNotEmpty()) {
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
                    updateResumeCard()
                    entriesView.text = if (treeUri == null) {
                        if (importedCandidates.isEmpty()) "No games imported yet."
                        else "${importedCandidates.size} imported games · private library"
                    } else {
                        val detectedText = if (externalCandidates.isEmpty()) {
                            "No known engine markers found in the connected folder."
                        } else {
                            externalCandidates.joinToString("\n") { (name, matches) ->
                                val engineNames = matches.joinToString(" · ") { it.displayName }
                                "• $name — $engineNames"
                            }
                        }
                        "Connected folder · ${entries.size} visible items\n$detectedText"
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
        allImportedCandidates = candidates
        renderFilterBar()
        renderFilteredImportedGames()
    }

    private fun renderFilterBar() {
        filterBar.removeAllViews()
        val webCount = allImportedCandidates.count { isLaunchableWebGame(it.directory, it.matches) }
        val filters = mutableListOf(
            Triple("All", "All", allImportedCandidates.size)
        )
        allImportedCandidates
            .flatMap { it.matches }
            .distinctBy { it.engineId }
            .take(5)
            .forEach { engine ->
                filters.add(
                    Triple(
                        engine.engineId,
                        engine.displayName,
                        allImportedCandidates.count { candidate ->
                            candidate.matches.any { it.engineId == engine.engineId }
                        }
                    )
                )
            }
        filters.add(Triple("Pending", "Pending", allImportedCandidates.size - webCount))
        filters.forEach { (filter, label, count) ->
            val chip = Button(this).apply {
                text = "$label $count"
                isAllCaps = false
                textSize = 12f
                setPadding(14, 0, 14, 0)
                setTextColor(if (selectedFilter == filter) 0xFFFFFFFF.toInt() else palette.primaryText)
                background = GradientDrawable().apply {
                    setColor(if (selectedFilter == filter) palette.accent else palette.actionBackground)
                    cornerRadius = 20f
                }
                setOnClickListener {
                    selectedFilter = filter
                    renderFilterBar()
                    renderFilteredImportedGames()
                }
            }
            filterBar.addView(
                chip,
                LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT,
                    38
                ).apply {
                    marginEnd = 8
                }
            )
        }
    }

    private fun renderFilteredImportedGames() {
        if (!::importedGamesContainer.isInitialized) return
        importedGamesContainer.removeAllViews()

        val filtered = allImportedCandidates.filter { candidate ->
            val isWeb = isLaunchableWebGame(candidate.directory, candidate.matches)
            val matchesFilter = when (selectedFilter) {
                "All" -> true
                "Pending" -> !isWeb
                else -> candidate.matches.any { it.engineId == selectedFilter }
            }
            val searchText = candidate.directory.name + " " +
                candidate.matches.joinToString(" ") { it.displayName }
            matchesFilter && searchText.contains(searchQuery, ignoreCase = true)
        }

        if (filtered.isEmpty()) {
            val empty = TextView(this).apply {
                text = if (allImportedCandidates.isEmpty()) {
                    "Your games will appear here. Tap + to import a folder or ZIP."
                } else {
                    "No games match this filter."
                }
                textSize = 14f
                setTextColor(palette.secondaryText)
                setPadding(8, 18, 8, 22)
            }
            importedGamesContainer.addView(empty)
            return
        }

        filtered.forEach { candidate ->
            val canLaunch = isLaunchableWebGame(candidate.directory, candidate.matches)
            val card = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(12, 12, 12, 12)
                background = GradientDrawable().apply {
                    setColor(palette.cardBackground)
                    cornerRadius = 18f
                    setStroke(1, palette.cardStroke)
                }
            }

            val coverFile = findCoverImage(candidate.directory)
            val poster: View = if (coverFile != null) {
                val bitmap = decodeCover(coverFile)
                if (bitmap != null) {
                    ImageView(this).apply {
                        setImageBitmap(bitmap)
                        scaleType = ImageView.ScaleType.CENTER_CROP
                        background = GradientDrawable().apply { cornerRadius = 12f }
                        clipToOutline = true
                        layoutParams = LinearLayout.LayoutParams(58, 76).apply {
                            marginEnd = 12
                        }
                    }
                } else {
                    TextView(this).apply {
                        text = "VN"
                        textSize = 18f
                        setTypeface(typeface, Typeface.BOLD)
                        gravity = Gravity.CENTER
                        setTextColor(0xFFFFFFFF.toInt())
                        background = GradientDrawable(
                            GradientDrawable.Orientation.TL_BR,
                            intArrayOf(palette.posterStart, palette.posterEnd)
                        ).apply { cornerRadius = 12f }
                        layoutParams = LinearLayout.LayoutParams(58, 76).apply { marginEnd = 12 }
                    }
                }
            } else {
                TextView(this).apply {
                    text = "VN"
                    textSize = 18f
                    setTypeface(typeface, Typeface.BOLD)
                    gravity = Gravity.CENTER
                    setTextColor(0xFFFFFFFF.toInt())
                    background = GradientDrawable(
                        GradientDrawable.Orientation.TL_BR,
                        intArrayOf(palette.posterStart, palette.posterEnd)
                    ).apply { cornerRadius = 12f }
                    layoutParams = LinearLayout.LayoutParams(58, 76).apply { marginEnd = 12 }
                }
            }

            val details = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
            }
            val title = TextView(this).apply {
                text = candidate.directory.name
                textSize = 16f
                setTextColor(palette.primaryText)
                setTypeface(typeface, Typeface.BOLD)
                maxLines = 2
            }
            val engine = TextView(this).apply {
                text = if (candidate.matches.isEmpty()) {
                    "Engine not identified"
                } else {
                    candidate.matches.joinToString(" · ") { it.displayName }
                }
                textSize = 12f
                setTextColor(palette.secondaryText)
                setPadding(0, 4, 0, 4)
                maxLines = 2
            }
            val status = TextView(this).apply {
                text = if (canLaunch) "Web runtime · experimental" else "Imported · runtime pending"
                textSize = 11f
                setTextColor(if (canLaunch) palette.statusGood else palette.statusPending)
            }
            details.addView(title)
            details.addView(engine)
            details.addView(status)

            val playButton = Button(this).apply {
                text = if (canLaunch) "▶" else "…"
                isAllCaps = false
                isEnabled = canLaunch
                textSize = 18f
                setTextColor(0xFFFFFFFF.toInt())
                background = GradientDrawable().apply {
                    setColor(if (canLaunch) palette.accent else palette.disabled)
                    cornerRadius = 14f
                }
                setOnClickListener {
                    if (canLaunch) launchWebGame(candidate.directory)
                }
            }

            card.addView(poster)
            card.addView(details)
            card.addView(
                playButton,
                LinearLayout.LayoutParams(48, 48).apply {
                    marginStart = 8
                }
            )
            card.setOnClickListener { showGameDetails(candidate) }
            importedGamesContainer.addView(
                card,
                LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
                ).apply {
                    bottomMargin = 10
                }
            )
        }
    }

    private fun showGameDetails(candidate: ImportedCandidate) {
        val directory = runCatching { candidate.directory.canonicalFile }.getOrNull() ?: return
        val gamesRoot = File(filesDir, "games").canonicalFile
        if (!directory.isDirectory || !directory.path.startsWith(gamesRoot.path + File.separator)) return

        var fileCount = 0
        var totalBytes = 0L
        directory.walkTopDown().maxDepth(12).forEach { file ->
            if (file.isFile && fileCount < 100_000) {
                fileCount++
                totalBytes += file.length().coerceAtLeast(0L)
            }
        }
        val engineNames = candidate.matches
            .joinToString("\n") { "• " + it.displayName }
            .ifBlank { "Engine not identified" }
        val launchable = isLaunchableWebGame(directory, candidate.matches)
        val details = buildString {
            append("Engine\n")
            append(engineNames)
            append("\n\nFiles\n")
            append(fileCount.toString() + " files · " + formatBytes(totalBytes))
            append("\n\nRuntime\n")
            append(if (launchable) "Experimental Android WebView route" else "Android runtime not available yet")
            append("\n\nLocation\n")
            append(directory.name)
        }

        AlertDialog.Builder(this)
            .setTitle(directory.name)
            .setMessage(details)
            .setPositiveButton(if (launchable) "Play" else "Close") { dialog, _ ->
                if (launchable) launchWebGame(directory)
                dialog.dismiss()
            }
            .setNeutralButton("Delete game", null)
            .setNegativeButton("Cancel", null)
            .create()
            .apply {
                setOnShowListener {
                    getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener {
                        AlertDialog.Builder(this@MainActivity)
                            .setTitle("Delete " + directory.name + "?")
                            .setMessage("This removes the imported game and its local files. It cannot be undone.")
                            .setNegativeButton("Cancel", null)
                            .setPositiveButton("Delete") { _, _ ->
                                val lastGame = getSharedPreferences(PLAY_STATE_PREFERENCES, MODE_PRIVATE)
                                    .getString(KEY_LAST_GAME_ROOT, null)
                                val deleted = runCatching { directory.deleteRecursively() }.getOrDefault(false)
                                if (deleted) {
                                    if (lastGame != null && runCatching { File(lastGame).canonicalFile == directory }.getOrDefault(false)) {
                                        getSharedPreferences(PLAY_STATE_PREFERENCES, MODE_PRIVATE)
                                            .edit().remove(KEY_LAST_GAME_ROOT).apply()
                                    }
                                    refreshFolderStatus()
                                    refreshLibrary()
                                } else {
                                    AlertDialog.Builder(this@MainActivity)
                                        .setMessage("The game folder could not be deleted.")
                                        .setPositiveButton("OK", null)
                                        .show()
                                }
                                dismiss()
                            }
                            .show()
                    }
                }
                show()
            }
    }

    private fun findCoverImage(directory: File): File? {
        val candidates = listOf(
            "cover.webp", "cover.png", "cover.jpg", "cover.jpeg",
            "thumbnail.png", "thumbnail.jpg", "thumb.png",
            "icon.png", "icon.jpg", "gameicon.png",
            "www/icon/icon.png", "www/icon.png", "game/icon.png"
        )
        return candidates.asSequence()
            .map { File(directory, it) }
            .firstOrNull { it.isFile && it.length() in 1L..(24L * 1024L * 1024L) }
    }

    private fun decodeCover(file: File): android.graphics.Bitmap? {
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(file.absolutePath, bounds)
        if (bounds.outWidth <= 0 || bounds.outHeight <= 0) return null
        var sampleSize = 1
        while ((bounds.outWidth / sampleSize > 512 || bounds.outHeight / sampleSize > 640) &&
            sampleSize < 64) {
            sampleSize *= 2
        }
        return runCatching {
            BitmapFactory.decodeFile(
                file.absolutePath,
                BitmapFactory.Options().apply { inSampleSize = sampleSize }
            )
        }.getOrNull()
    }

    private fun launchWebGame(directory: File) {
        getSharedPreferences(PLAY_STATE_PREFERENCES, MODE_PRIVATE)
            .edit()
            .putString(KEY_LAST_GAME_ROOT, directory.absolutePath)
            .apply()
        updateResumeCard()
        startActivity(
            Intent(this, WebGameActivity::class.java)
                .putExtra(WebGameActivity.EXTRA_GAME_ROOT, directory.absolutePath)
        )
    }

    private fun resumeLastGame() {
        val path = getSharedPreferences(PLAY_STATE_PREFERENCES, MODE_PRIVATE)
            .getString(KEY_LAST_GAME_ROOT, null) ?: return
        val directory = runCatching { File(path).canonicalFile }.getOrNull() ?: return
        val gamesRoot = File(filesDir, "games").canonicalFile
        if (!directory.isDirectory || !directory.path.startsWith(gamesRoot.path + File.separator)) {
            updateResumeCard()
            return
        }
        launchWebGame(directory)
    }

    private fun updateResumeCard() {
        if (!::resumeSubtitle.isInitialized || !::resumeButton.isInitialized) return
        val path = getSharedPreferences(PLAY_STATE_PREFERENCES, MODE_PRIVATE)
            .getString(KEY_LAST_GAME_ROOT, null)
        val directory = path?.let { runCatching { File(it).canonicalFile }.getOrNull() }
        val gamesRoot = File(filesDir, "games").canonicalFile
        val valid = directory != null &&
            directory.isDirectory &&
            directory.path.startsWith(gamesRoot.path + File.separator) &&
            listOf("index.html", "www/index.html", "game.html", "play.html", "package.nw/index.html")
                .any { File(directory, it).isFile }

        resumeSubtitle.text = if (valid) directory!!.name else "Your recent game will appear here"
        resumeButton.isEnabled = valid
        resumeButton.alpha = if (valid) 1f else 0.55f
    }

    private fun isLaunchableWebGame(directory: File, matches: List<com.zscripter.android.engine.EngineDetection>): Boolean {
        val hasWebEntry = listOf(
            "index.html", "www/index.html", "game.html", "play.html",
            "package.nw/index.html"
        ).any { File(directory, it).isFile }
        return hasWebEntry && matches.any { it.engineId in WEB_ENGINE_IDS }
    }

    private data class UiPalette(
        val backgroundTop: Int,
        val backgroundBottom: Int,
        val cardBackground: Int,
        val primaryText: Int,
        val secondaryText: Int,
        val accent: Int,
        val disabled: Int,
        val posterStart: Int,
        val posterEnd: Int,
        val statusGood: Int,
        val statusPending: Int,
        val actionBackground: Int,
        val cardStroke: Int
    )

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
        private const val PLAY_STATE_PREFERENCES = "zscripter_play_state"
        private const val KEY_LAST_GAME_ROOT = "last_game_root"
        private const val UI_PREFERENCES = "zscripter_ui"
        private const val KEY_UI_THEME = "theme"
        private const val MAX_DOCUMENTS_PER_GAME = 400
        private val WEB_ENGINE_IDS = setOf(
            "rpg-maker-mv-mz", "tyranoscript", "webgal", "monogatari", "html5"
        )
    }
}
