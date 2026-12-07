package com.sergio.cartelmon

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.view.View
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

class MainActivity : Activity() {
    private lateinit var gameView: WebView

    @Suppress("DEPRECATION")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.decorView.systemUiVisibility = (
            View.SYSTEM_UI_FLAG_FULLSCREEN or
            View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY or
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        )
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        gameView = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = true
            settings.allowContentAccess = false
            webViewClient = WebViewClient()
            webChromeClient = WebChromeClient()
            addJavascriptInterface(UpdateBridge(), "CartelMonAndroid")
        }
        setContentView(gameView)
        gameView.loadUrl("file:///android_asset/index.html")
    }

    inner class UpdateBridge {
        @JavascriptInterface
        fun checkForUpdates() {
            thread(name = "cartelmon-update-check") {
                val response = try {
                    val connection = (URL(
                        "https://raw.githubusercontent.com/SergioOficial/Monstruos_Guardianes/main/cartelmon-version.json"
                    ).openConnection() as HttpURLConnection).apply {
                        requestMethod = "GET"
                        connectTimeout = 6000
                        readTimeout = 6000
                        setRequestProperty("Cache-Control", "no-cache")
                    }
                    try {
                        if (connection.responseCode == HttpURLConnection.HTTP_OK) {
                            connection.inputStream.bufferedReader().use { it.readText() }
                        } else ""
                    } finally {
                        connection.disconnect()
                    }
                } catch (_: Exception) {
                    ""
                }
                val safeResponse = JSONObject.quote(response)
                runOnUiThread {
                    if (::gameView.isInitialized) {
                        gameView.evaluateJavascript(
                            "window.cartelMonUpdateResult && window.cartelMonUpdateResult($safeResponse);",
                            null
                        )
                    }
                }
            }
        }

        @JavascriptInterface
        fun openUpdatePage(url: String) {
            val uri = try { Uri.parse(url) } catch (_: Exception) { return }
            if (uri.scheme != "https" || uri.host != "github.com") return
            runOnUiThread {
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, uri))
                } catch (_: Exception) {
                    // Si no hay navegador disponible, el juego permanece abierto.
                }
            }
        }
    }
}
