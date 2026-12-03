package com.zscripter.android.library

import android.content.ContentResolver
import android.database.Cursor
import android.net.Uri
import android.provider.DocumentsContract
import android.provider.DocumentsContract.Document

/**
 * Bounded, read-only scanner for a user-granted SAF tree.
 *
 * Providers are not perfectly consistent: some omit optional metadata columns
 * or reject sort orders. The scanner therefore requests the minimum identity
 * columns, reads optional metadata only when available, and sorts locally.
 */
class SafDirectoryScanner(
    private val contentResolver: ContentResolver,
    private val maxEntries: Int = DEFAULT_MAX_ENTRIES
) {
    init {
        require(maxEntries in 1..HARD_MAX_ENTRIES) {
            "maxEntries must be between 1 and $HARD_MAX_ENTRIES."
        }
    }

    fun listChildren(treeUri: Uri): List<GameLibraryEntry> =
        listChildren(treeUri, DocumentsContract.getTreeDocumentId(treeUri))

    /**
     * Lists one directory inside a previously granted tree. The tree URI remains
     * the authority boundary; document IDs are never converted to filesystem paths.
     */
    fun listChildren(treeUri: Uri, parentDocumentId: String): List<GameLibraryEntry> {
        require(DocumentsContract.isTreeUri(treeUri)) {
            "A persisted SAF tree URI is required."
        }

        val childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
            treeUri,
            parentDocumentId
        )
        val projection = arrayOf(
            Document.COLUMN_DOCUMENT_ID,
            Document.COLUMN_DISPLAY_NAME,
            Document.COLUMN_MIME_TYPE,
            Document.COLUMN_SIZE,
            Document.COLUMN_LAST_MODIFIED
        )

        val cursor = queryChildren(childrenUri, projection) ?: return emptyList()
        val entries = ArrayList<GameLibraryEntry>()

        cursor.use {
            val idColumn = it.getColumnIndex(Document.COLUMN_DOCUMENT_ID)
            val nameColumn = it.getColumnIndex(Document.COLUMN_DISPLAY_NAME)
            val mimeColumn = it.getColumnIndex(Document.COLUMN_MIME_TYPE)
            val sizeColumn = it.getColumnIndex(Document.COLUMN_SIZE)
            val modifiedColumn = it.getColumnIndex(Document.COLUMN_LAST_MODIFIED)

            require(idColumn >= 0 && nameColumn >= 0) {
                "The selected storage provider did not return document identity fields."
            }

            while (it.moveToNext() && entries.size < maxEntries) {
                val documentId = it.getString(idColumn)?.takeIf(String::isNotBlank) ?: continue
                val name = it.getString(nameColumn)?.takeIf(String::isNotBlank) ?: continue
                val mimeType = mimeColumn.takeIf { index -> index >= 0 }
                    ?.let { index -> it.getString(index) }

                val childUri = DocumentsContract.buildDocumentUriUsingTree(
                    treeUri,
                    documentId
                )
                val size = if (sizeColumn >= 0 && !it.isNull(sizeColumn)) {
                    it.getLong(sizeColumn)
                } else {
                    null
                }
                val modified = if (modifiedColumn >= 0 && !it.isNull(modifiedColumn)) {
                    it.getLong(modifiedColumn)
                } else {
                    null
                }

                entries += GameLibraryEntry(
                    uri = childUri,
                    displayName = name,
                    mimeType = mimeType,
                    sizeBytes = size,
                    lastModifiedEpochMillis = modified,
                    isDirectory = mimeType == Document.MIME_TYPE_DIR
                )
            }
        }

        return entries.sortedWith(
            compareBy<GameLibraryEntry> { !it.isDirectory }
                .thenBy(String.CASE_INSENSITIVE_ORDER) { it.displayName }
        )
    }

    private fun queryChildren(uri: Uri, projection: Array<String>): Cursor? =
        contentResolver.query(uri, projection, null, null, null)

    companion object {
        const val DEFAULT_MAX_ENTRIES = 500
        const val HARD_MAX_ENTRIES = 2_000
    }
}
