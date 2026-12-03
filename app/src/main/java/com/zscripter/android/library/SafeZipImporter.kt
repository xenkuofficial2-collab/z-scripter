package com.zscripter.android.library

import android.content.ContentResolver
import android.net.Uri
import android.provider.OpenableColumns
import java.io.BufferedInputStream
import java.io.File
import java.io.IOException
import java.util.UUID
import java.util.zip.ZipInputStream

data class ImportedArchive(
    val directory: File,
    val displayName: String,
    val entryCount: Int,
    val expandedBytes: Long
)

/**
 * First-stage ZIP importer. It extracts only into a new app-private directory,
 * rejects unsafe paths and duplicate entries, and enforces strict expansion
 * limits. It never executes files or creates symbolic links.
 *
 * Password-protected and non-ZIP formats are intentionally not accepted here.
 */
class SafeZipImporter(
    private val contentResolver: ContentResolver,
    private val gamesDirectory: File
) {
    fun import(uri: Uri): ImportedArchive {
        if (!gamesDirectory.exists() && !gamesDirectory.mkdirs()) {
            throw IOException("Could not create the private games directory.")
        }
        if (!gamesDirectory.isDirectory) {
            throw IOException("The private games path is not a directory.")
        }

        val sourceName = queryDisplayName(uri) ?: "Imported game"
        val safeBaseName = sourceName.substringBeforeLast('.', sourceName)
            .replace(Regex("[^A-Za-z0-9._ -]"), "_")
            .trim()
            .take(60)
            .ifBlank { "Imported game" }
        val destination = File(
            gamesDirectory,
            "$safeBaseName-${UUID.randomUUID().toString().take(8)}"
        )

        if (!destination.mkdir()) {
            throw IOException("Could not create a new import directory.")
        }

        var entryCount = 0
        var expandedBytes = 0L
        val seenPaths = HashSet<String>()

        try {
            val input = contentResolver.openInputStream(uri)
                ?: throw IOException("The selected archive could not be opened.")

            ZipInputStream(BufferedInputStream(input)).use { zip ->
                val buffer = ByteArray(COPY_BUFFER_BYTES)

                while (true) {
                    val entry = zip.nextEntry ?: break
                    entryCount += 1
                    if (entryCount > MAX_ENTRIES) {
                        throw IOException("The archive contains too many entries.")
                    }

                    val relativePath = normalizeEntryPath(entry.name)
                    if (!seenPaths.add(relativePath)) {
                        throw IOException("The archive contains a duplicate path: $relativePath")
                    }

                    val output = File(destination, relativePath)
                    val canonicalRoot = destination.canonicalFile
                    val canonicalOutput = output.canonicalFile
                    if (!canonicalOutput.path.startsWith(canonicalRoot.path + File.separator)) {
                        throw IOException("The archive contains a path outside its import folder.")
                    }

                    if (entry.isDirectory) {
                        if (output.exists() && !output.isDirectory) {
                            throw IOException("The archive has a file/directory path conflict.")
                        }
                        if (!output.exists() && !output.mkdirs()) {
                            throw IOException("Could not create an archive directory.")
                        }
                        zip.closeEntry()
                        continue
                    }

                    if (entry.size > MAX_ENTRY_BYTES) {
                        throw IOException("An archive entry is larger than the import limit.")
                    }

                    val parent = output.parentFile
                        ?: throw IOException("An archive entry has no parent directory.")
                    if (!parent.exists() && !parent.mkdirs()) {
                        throw IOException("Could not create an archive entry directory.")
                    }
                    if (!parent.isDirectory || output.exists()) {
                        throw IOException("The archive contains a conflicting output path.")
                    }

                    var entryBytes = 0L
                    output.outputStream().buffered(COPY_BUFFER_BYTES).use { stream ->
                        while (true) {
                            val count = zip.read(buffer)
                            if (count < 0) break
                            if (count == 0) continue

                            entryBytes += count
                            expandedBytes += count
                            if (entryBytes > MAX_ENTRY_BYTES || expandedBytes > MAX_TOTAL_BYTES) {
                                throw IOException("The archive expands beyond the import size limit.")
                            }
                            stream.write(buffer, 0, count)
                        }
                    }
                    zip.closeEntry()
                }
            }

            if (entryCount == 0) {
                throw IOException("The selected ZIP archive is empty.")
            }

            return ImportedArchive(
                directory = destination,
                displayName = sourceName,
                entryCount = entryCount,
                expandedBytes = expandedBytes
            )
        } catch (error: Exception) {
            destination.deleteRecursively()
            throw error
        }
    }

    private fun queryDisplayName(uri: Uri): String? = runCatching {
        contentResolver.query(
            uri,
            arrayOf(OpenableColumns.DISPLAY_NAME),
            null,
            null,
            null
        )?.use { cursor ->
            val index = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
            if (index >= 0 && cursor.moveToFirst()) cursor.getString(index) else null
        }
    }.getOrNull()

    private fun normalizeEntryPath(rawName: String): String {
        if (rawName.isBlank() || rawName.length > MAX_PATH_LENGTH || rawName.contains('\u0000')) {
            throw IOException("The archive contains an invalid entry name.")
        }

        val portable = rawName.replace('\\', '/')
        if (portable.startsWith('/') || Regex("^[A-Za-z]:").containsMatchIn(portable)) {
            throw IOException("The archive contains an absolute path.")
        }

        val segments = portable.trimEnd('/').split('/')
        if (segments.isEmpty() || segments.size > MAX_PATH_DEPTH ||
            segments.any { it.isBlank() || it == "." || it == ".." || it.contains(':') }) {
            throw IOException("The archive contains an unsafe path.")
        }
        return segments.joinToString(File.separator)
    }

    companion object {
        private const val COPY_BUFFER_BYTES = 32 * 1024
        private const val MAX_ENTRIES = 10_000
        private const val MAX_PATH_LENGTH = 4_096
        private const val MAX_PATH_DEPTH = 64
        private const val MAX_ENTRY_BYTES = 512L * 1024L * 1024L
        private const val MAX_TOTAL_BYTES = 2L * 1024L * 1024L * 1024L
    }
}
