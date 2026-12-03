package com.zscripter.android.library

import android.content.ContentResolver
import android.net.Uri
import android.provider.DocumentsContract
import android.provider.DocumentsContract.Document
import android.database.Cursor

/**
 * Read-only scanner for a user-granted SAF tree.
 *
 * It deliberately lists one directory at a time. Recursive discovery and
 * archive inspection will be layered on top with explicit depth and size caps.
 */
class SafDirectoryScanner(
    private val contentResolver: ContentResolver
) {
    fun listChildren(treeUri: Uri): List<GameLibraryEntry> {
        val rootDocumentId = DocumentsContract.getDocumentId(treeUri)
        val childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
            treeUri,
            rootDocumentId
        )

        val projection = arrayOf(
            Document.COLUMN_DOCUMENT_ID,
            Document.COLUMN_DISPLAY_NAME,
            Document.COLUMN_MIME_TYPE,
            Document.COLUMN_SIZE,
            Document.COLUMN_LAST_MODIFIED
        )

        val entries = mutableListOf<GameLibraryEntry>()
        val cursor: Cursor = contentResolver.query(
            childrenUri,
            projection,
            null,
            null,
            "${Document.COLUMN_DISPLAY_NAME} COLLATE NOCASE ASC"
        ) ?: return emptyList()

        cursor.use {
            val idColumn = it.getColumnIndexOrThrow(Document.COLUMN_DOCUMENT_ID)
            val nameColumn = it.getColumnIndexOrThrow(Document.COLUMN_DISPLAY_NAME)
            val mimeColumn = it.getColumnIndexOrThrow(Document.COLUMN_MIME_TYPE)
            val sizeColumn = it.getColumnIndexOrThrow(Document.COLUMN_SIZE)
            val modifiedColumn = it.getColumnIndexOrThrow(Document.COLUMN_LAST_MODIFIED)

            while (it.moveToNext()) {
                val documentId = it.getString(idColumn) ?: continue
                val name = it.getString(nameColumn) ?: continue
                val mimeType = it.getString(mimeColumn)
                val childUri = DocumentsContract.buildDocumentUriUsingTree(
                    treeUri,
                    documentId
                )
                val size = if (it.isNull(sizeColumn)) null else it.getLong(sizeColumn)
                val modified = if (it.isNull(modifiedColumn)) null else it.getLong(modifiedColumn)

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

        return entries
    }
}
