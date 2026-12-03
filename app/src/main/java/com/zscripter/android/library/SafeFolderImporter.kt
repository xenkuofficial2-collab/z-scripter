package com.zscripter.android.library

import android.content.ContentResolver
import android.net.Uri
import android.provider.DocumentsContract
import java.io.File
import java.io.IOException

data class ImportedFolder(
    val directory: File,
    val entryCount: Int,
    val expandedBytes: Long
)

/**
 * Copies one user-selected SAF folder into app-private storage.
 *
 * Traversal is bounded, document IDs are cycle-checked, paths are constrained
 * to the new destination, and all bytes are streamed. No files are executed and
 * no symbolic links are created.
 */
class SafeFolderImporter(
    private val contentResolver: ContentResolver,
    private val scanner: SafDirectoryScanner,
    private val gamesDirectory: File
) {
    fun import(treeUri: Uri, requestedName: String = "Imported Game"): ImportedFolder {
        require(DocumentsContract.isTreeUri(treeUri)) {
            "A user-selected folder tree is required."
        }
        if (!gamesDirectory.exists() && !gamesDirectory.mkdirs()) {
            throw IOException("Could not create the private games directory.")
        }
        if (!gamesDirectory.isDirectory) {
            throw IOException("The private games path is not a directory.")
        }

        val safeName = requestedName
            .replace(Regex("[^A-Za-z0-9._ -]"), "_")
            .trim()
            .take(60)
            .ifBlank { "Imported Game" }
        val destination = File(
            gamesDirectory,
            "$safeName-${java.util.UUID.randomUUID().toString().take(8)}"
        )
        if (!destination.mkdir()) {
            throw IOException("Could not create a new game import directory.")
        }

        val state = CopyState()
        try {
            val rootDocumentId = DocumentsContract.getTreeDocumentId(treeUri)
            state.visitedDocumentIds.add(rootDocumentId)
            copyDirectory(treeUri, rootDocumentId, destination, destination, 0, state)
            if (state.entries == 0) {
                throw IOException("The selected game folder is empty.")
            }
            return ImportedFolder(destination, state.entries, state.bytes)
        } catch (error: Exception) {
            destination.deleteRecursively()
            throw error
        }
    }

    private fun copyDirectory(
        treeUri: Uri,
        documentId: String,
        destinationRoot: File,
        destinationDirectory: File,
        depth: Int,
        state: CopyState
    ) {
        if (depth > MAX_DEPTH) {
            throw IOException("The selected folder is nested too deeply.")
        }

        val children = scanner.listChildren(treeUri, documentId)
        if (children.size >= SafDirectoryScanner.HARD_MAX_ENTRIES) {
            throw IOException("A folder contains too many items to import safely.")
        }
        val namesInDirectory = HashSet<String>()

        for (child in children) {
            if (Thread.currentThread().isInterrupted) {
                throw IOException("Folder import was cancelled.")
            }
            state.entries += 1
            if (state.entries > MAX_ENTRIES) {
                throw IOException("The selected folder contains too many items.")
            }

            val name = normalizeName(child.displayName)
            if (!namesInDirectory.add(name)) {
                throw IOException("The selected folder contains duplicate item names.")
            }
            val output = File(destinationDirectory, name)
            val rootPath = destinationRoot.canonicalFile.path
            val outputPath = output.canonicalFile.path
            if (!outputPath.startsWith(rootPath + File.separator)) {
                throw IOException("A folder item resolved outside the import directory.")
            }

            if (child.isDirectory) {
                if (output.exists() && !output.isDirectory) {
                    throw IOException("The folder contains a file/directory name conflict.")
                }
                if (!output.exists() && !output.mkdir()) {
                    throw IOException("Could not create a game subfolder.")
                }
                val childId = DocumentsContract.getDocumentId(child.uri)
                if (!state.visitedDocumentIds.add(childId)) {
                    throw IOException("The storage provider returned a folder cycle.")
                }
                copyDirectory(
                    treeUri,
                    childId,
                    destinationRoot,
                    output,
                    depth + 1,
                    state
                )
            } else {
                if (child.sizeBytes != null && child.sizeBytes > MAX_ENTRY_BYTES) {
                    throw IOException("A game file is larger than the import limit.")
                }
                if (output.exists()) {
                    throw IOException("The selected folder contains duplicate file names.")
                }
                val input = contentResolver.openInputStream(child.uri)
                    ?: throw IOException("Could not open game file: ${child.displayName}")
                var fileBytes = 0L
                input.use { source ->
                    output.outputStream().buffered(COPY_BUFFER_BYTES).use { target ->
                        val buffer = ByteArray(COPY_BUFFER_BYTES)
                        while (true) {
                            if (Thread.currentThread().isInterrupted) {
                                throw IOException("Folder import was cancelled.")
                            }
                            val count = source.read(buffer)
                            if (count < 0) break
                            if (count == 0) continue
                            fileBytes += count
                            state.bytes += count
                            if (fileBytes > MAX_ENTRY_BYTES || state.bytes > MAX_TOTAL_BYTES) {
                                throw IOException("The selected folder exceeds the import size limit.")
                            }
                            target.write(buffer, 0, count)
                        }
                    }
                }
            }
        }
    }

    private fun normalizeName(raw: String): String {
        if (raw.isBlank() || raw.length > MAX_NAME_LENGTH || raw.contains('\u0000') ||
            raw == "." || raw == ".." || raw.contains('/') || raw.contains('\\') ||
            raw.contains(':')) {
            throw IOException("The selected folder contains an unsafe file name.")
        }
        return raw
    }

    private class CopyState {
        var entries: Int = 0
        var bytes: Long = 0
        val visitedDocumentIds = HashSet<String>()
    }

    companion object {
        private const val COPY_BUFFER_BYTES = 32 * 1024
        private const val MAX_ENTRIES = 10_000
        private const val MAX_NAME_LENGTH = 255
        private const val MAX_DEPTH = 32
        private const val MAX_ENTRY_BYTES = 512L * 1024L * 1024L
        private const val MAX_TOTAL_BYTES = 2L * 1024L * 1024L * 1024L
    }
}
