package com.zscripter.android.engine.web

import android.app.Activity
import android.os.Bundle
import android.view.View
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebChromeClient
import android.webkit.JavascriptInterface
import android.widget.TextView
import android.widget.Button
import android.widget.LinearLayout
import android.widget.Toast
import android.widget.FrameLayout
import android.util.Log
import android.net.Uri
import java.io.ByteArrayInputStream
import java.io.File
import java.io.FileInputStream
import java.net.URLConnection
import org.json.JSONObject

/**
 * First Android WebView backend for local HTML game families.
 *
 * Game files are served from an app-private directory under one synthetic HTTPS
 * origin. File/content URL access is disabled, path traversal is rejected, and
 * external hosts are blocked by default. This is an initial web runtime route,
 * not full compatibility with every HTML engine or its iOS bridge features.
 */
class WebGameActivity : Activity() {
    private var webView: WebView? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val rawRoot = intent.getStringExtra(EXTRA_GAME_ROOT)
        val root = rawRoot?.let { runCatching { File(it).canonicalFile }.getOrNull() }
        val allowedRoot = File(filesDir, "games").canonicalFile

        if (root == null || !root.isDirectory ||
            !root.path.startsWith(allowedRoot.path + File.separator)) {
            showMessage("This game is not in the private imported-games library.")
            return
        }

        val startPage = findStartPage(root)
        if (startPage == null) {
            showMessage("No supported HTML game entry page was found.")
            return
        }

        val gameHost = "game-${java.util.UUID.nameUUIDFromBytes(root.path.toByteArray()).toString().replace("-", "")}.$LOCAL_HOST"
        window.addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        val view = WebView(this)
        webView = view
        view.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            allowFileAccessFromFileURLs = false
            allowUniversalAccessFromFileURLs = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            javaScriptCanOpenWindowsAutomatically = false
            setSupportMultipleWindows(false)
        }
        view.webChromeClient = WebChromeClient()
        view.addJavascriptInterface(AndroidWebBridge(), "zscripter")
        view.setBackgroundColor(android.graphics.Color.BLACK)
        val container = FrameLayout(this)
        container.addView(view, FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        ))
        val controls = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(8, 6, 8, 6)
            setBackgroundColor(0xCC17131F.toInt())
        }
        val saveButton = Button(this).apply {
            text = "Save"
            isAllCaps = false
            setOnClickListener { saveSnapshot() }
        }
        val restoreButton = Button(this).apply {
            text = "Load"
            isAllCaps = false
            setOnClickListener { restoreSnapshot(showFeedback = true) }
        }
        val backButton = Button(this).apply {
            text = "Library"
            isAllCaps = false
            setOnClickListener { finish() }
        }
        controls.addView(saveButton, LinearLayout.LayoutParams(0, 44, 1f))
        controls.addView(restoreButton, LinearLayout.LayoutParams(0, 44, 1f))
        controls.addView(backButton, LinearLayout.LayoutParams(0, 44, 1f))
        container.addView(controls, FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.WRAP_CONTENT,
            android.view.Gravity.TOP
        ))
        setContentView(container)
        view.webViewClient = LocalGameWebViewClient(root, startPage, gameHost) {
            restoreSnapshot(showFeedback = false)
        }
        view.loadUrl(localUrl(startPage, gameHost))
    }

    override fun onPause() {
        dispatchRuntimeCommand("pause")
        webView?.onPause()
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        webView?.onResume()
        dispatchRuntimeCommand("resume")
    }

    @Deprecated("Uses the platform back callback for the initial WebView runtime.")
    override fun onBackPressed() {
        val view = webView
        if (view != null && view.canGoBack()) {
            view.goBack()
        } else {
            super.onBackPressed()
        }
    }

    override fun onDestroy() {
        dispatchRuntimeCommand("stop")
        webView?.apply {
            stopLoading()
            loadUrl("about:blank")
            clearHistory()
            removeAllViews()
            destroy()
        }
        webView = null
        super.onDestroy()
    }

    private fun snapshotFile(): File {
        val root = intent.getStringExtra(EXTRA_GAME_ROOT).orEmpty()
        val key = java.security.MessageDigest.getInstance("SHA-256")
            .digest(root.toByteArray(Charsets.UTF_8))
            .joinToString("") { "%02x".format(it) }
        return File(File(filesDir, "snapshots"), "$"+"{key}.json")
    }

    private fun saveSnapshot() {
        val view = webView ?: return
        view.evaluateJavascript(
            "window.ZSWebRuntime && window.ZSWebRuntime.storage ? JSON.stringify(window.ZSWebRuntime.storage.capture()) : null"
        ) { raw ->
            try {
                if (raw == null || raw == "null") {
                    Toast.makeText(this, "This game has no available web save state.", Toast.LENGTH_SHORT).show()
                    return@evaluateJavascript
                }
                val decoded = org.json.JSONTokener(raw).nextValue()
                val value = when (decoded) {
                    is String -> JSONObject(decoded)
                    is JSONObject -> decoded
                    else -> throw IllegalStateException("Invalid snapshot")
                }
                val target = snapshotFile()
                target.parentFile?.mkdirs()
                val temporary = File(target.parentFile, target.name + ".tmp")
                temporary.writeText(value.toString(), Charsets.UTF_8)
                if (target.exists() && !target.delete()) throw IllegalStateException("Could not replace snapshot")
                if (!temporary.renameTo(target)) throw IllegalStateException("Could not commit snapshot")
                Toast.makeText(this, "Web save snapshot stored.", Toast.LENGTH_SHORT).show()
            } catch (error: Exception) {
                Toast.makeText(this, "Save failed: " + (error.localizedMessage ?: "snapshot error"), Toast.LENGTH_LONG).show()
            }
        }
    }

    private fun restoreSnapshot(showFeedback: Boolean) {
        val view = webView ?: return
        val file = snapshotFile()
        if (!file.isFile) {
            if (showFeedback) Toast.makeText(this, "No snapshot exists for this game yet.", Toast.LENGTH_SHORT).show()
            return
        }
        val snapshot = runCatching { JSONObject(file.readText(Charsets.UTF_8)) }.getOrNull()
        if (snapshot == null) {
            if (showFeedback) Toast.makeText(this, "The saved snapshot is invalid.", Toast.LENGTH_SHORT).show()
            return
        }
        val encoded = JSONObject.quote(snapshot.toString())
        view.evaluateJavascript(
            "window.ZSWebRuntime && window.ZSWebRuntime.storage ? window.ZSWebRuntime.storage.restore(JSON.parse($encoded)) : false"
        ) { result ->
            if (showFeedback) {
                val restored = result == "true"
                Toast.makeText(
                    this,
                    if (restored) "Snapshot loaded." else "This game does not support web snapshot restore.",
                    Toast.LENGTH_SHORT
                ).show()
            }
        }
    }

    private fun dispatchRuntimeCommand(command: String) {
        val frame = JSONObject()
            .put("schema", 1)
            .put("command", command)
            .put("payload", JSONObject())
            .toString()
        val quoted = JSONObject.quote(frame)
        webView?.evaluateJavascript(
            "window.ZSWebRuntime && window.ZSWebRuntime.bridge && window.ZSWebRuntime.bridge.receive($quoted);",
            null
        )
    }

    private inner class AndroidWebBridge {
        @JavascriptInterface
        fun postMessage(message: String) {
            if (message.length > MAX_BRIDGE_MESSAGE_CHARS) {
                Log.w(TAG, "Dropped oversized web-runtime message")
                return
            }
            val frame = runCatching { JSONObject(message) }.getOrNull() ?: return
            if (frame.optInt("schema") != 1) return

            when (frame.optString("event")) {
                "scriptError" -> {
                    val payload = frame.optJSONObject("payload")
                    Log.e(TAG, "Game script error: ${payload?.optString("message").orEmpty()}")
                }
                "engineMessage" -> {
                    val payload = frame.optJSONObject("payload")
                    Log.d(TAG, "Web engine message: ${payload?.optString("name").orEmpty()}")
                }
            }
        }
    }

    private fun showMessage(message: String) {
        setContentView(TextView(this).apply {
            text = message
            textSize = 16f
            setPadding(32, 48, 32, 32)
        })
    }

    private fun findStartPage(root: File): String? {
        val candidates = listOf(
            "index.html",
            "www/index.html",
            "game.html",
            "play.html",
            "package.nw/index.html"
        )
        return candidates.firstOrNull { File(root, it).isFile }
    }

    private fun localUrl(relativePath: String, gameHost: String): String {
        val encoded = relativePath.split('/').joinToString("/") { Uri.encode(it) }
        return "https://$gameHost/$encoded"
    }

    private inner class LocalGameWebViewClient(
        private val gameRoot: File,
        private val startPage: String,
        private val gameHost: String,
        private val onGameReady: () -> Unit
    ) : WebViewClient() {
        override fun onPageFinished(view: WebView?, url: String?) {
            super.onPageFinished(view, url)
            onGameReady()
        }

        override fun shouldOverrideUrlLoading(
            view: WebView?,
            request: WebResourceRequest?
        ): Boolean {
            val uri = request?.url ?: return true
            return uri.scheme != "https" || uri.host != gameHost
        }

        override fun shouldInterceptRequest(
            view: WebView?,
            request: WebResourceRequest?
        ): WebResourceResponse {
            val uri = request?.url
            if (uri == null || uri.scheme != "https" || uri.host != gameHost) {
                return blockedResponse(403, "External network requests are disabled.")
            }

            val decodedPath = Uri.decode(uri.encodedPath.orEmpty()).trimStart('/')
            val segments = decodedPath.split('/').filter { it.isNotEmpty() }
            if (segments.any { it == "." || it == ".." || it.contains('\\') || it.contains(':') }) {
                return blockedResponse(403, "Unsafe local game path.")
            }

            val relativePath = if (segments.isEmpty()) startPage else segments.joinToString("/")
            if (relativePath == "__zscripter/zscripter-web-runtime.js") {
                return runCatching {
                    WebResourceResponse(
                        "application/javascript",
                        "UTF-8",
                        assets.open("zscripter-web-runtime.js")
                    )
                }.getOrElse {
                    blockedResponse(404, "Android web-runtime asset not found.")
                }
            }

            var file = File(gameRoot, relativePath)
            val canonicalRoot = gameRoot.canonicalFile
            file = runCatching { file.canonicalFile }.getOrElse {
                return blockedResponse(404, "File not found.")
            }
            if (!file.path.startsWith(canonicalRoot.path + File.separator)) {
                return blockedResponse(403, "Unsafe local game path.")
            }
            if (file.isDirectory) file = File(file, "index.html")
            if (!file.isFile) return blockedResponse(404, "File not found.")

            val mime = mimeType(file.name)
            val encoding = if (mime.startsWith("text/") ||
                mime == "application/javascript" || mime == "application/json") "UTF-8" else null
            return runCatching {
                if (extensionOf(file.name) in setOf("html", "htm")) {
                    val source = file.readText(Charsets.UTF_8)
                    val scriptTag = """<script src="/__zscripter/zscripter-web-runtime.js"></script>"""
                    val head = Regex("(?i)<head[^>]*>").find(source)
                    val injected = if (head != null) {
                        source.substring(0, head.range.last + 1) + scriptTag +
                            source.substring(head.range.last + 1)
                    } else {
                        scriptTag + source
                    }
                    WebResourceResponse(
                        "text/html",
                        "UTF-8",
                        ByteArrayInputStream(injected.toByteArray(Charsets.UTF_8))
                    )
                } else {
                    WebResourceResponse(mime, encoding, FileInputStream(file))
                }
            }.getOrElse {
                blockedResponse(404, "Could not read local game file.")
            }
        }
    }

    private fun extensionOf(name: String): String =
        name.substringAfterLast('.', "").lowercase()

    private fun mimeType(name: String): String {
        val extension = extensionOf(name)
        return when (extension) {
            "html", "htm" -> "text/html"
            "js", "mjs" -> "application/javascript"
            "css" -> "text/css"
            "json", "webmanifest" -> "application/json"
            "wasm" -> "application/wasm"
            "svg" -> "image/svg+xml"
            "woff" -> "font/woff"
            "woff2" -> "font/woff2"
            "ttf" -> "font/ttf"
            "otf" -> "font/otf"
            "mp4", "m4v" -> "video/mp4"
            "webm" -> "video/webm"
            "mp3" -> "audio/mpeg"
            "ogg", "oga" -> "audio/ogg"
            "wav" -> "audio/wav"
            "png" -> "image/png"
            "jpg", "jpeg" -> "image/jpeg"
            "gif" -> "image/gif"
            "webp" -> "image/webp"
            "ico" -> "image/x-icon"
            else -> URLConnection.guessContentTypeFromName(name) ?: "application/octet-stream"
        }
    }

    private fun blockedResponse(status: Int, message: String): WebResourceResponse =
        WebResourceResponse(
            "text/plain",
            "UTF-8",
            status,
            if (status == 403) "Forbidden" else "Not Found",
            mapOf("Cache-Control" to "no-store"),
            ByteArrayInputStream(message.toByteArray(Charsets.UTF_8))
        )

    companion object {
        const val EXTRA_GAME_ROOT = "com.zscripter.android.extra.GAME_ROOT"
        private const val LOCAL_HOST = "zscripter.local"
        private const val MAX_BRIDGE_MESSAGE_CHARS = 64 * 1024
        private const val TAG = "ZScripterWeb"
    }
}
