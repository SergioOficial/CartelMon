package com.sergio.cartelmon

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.view.View
import android.view.WindowManager
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

class MainActivity : Activity() {
    @Suppress("DEPRECATION")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.decorView.systemUiVisibility = (View.SYSTEM_UI_FLAG_FULLSCREEN
            or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
            or View.SYSTEM_UI_FLAG_LAYOUT_STABLE)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        val web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.allowFileAccess = true
        web.webViewClient = WebViewClient()
        web.webChromeClient = WebChromeClient()
        web.addJavascriptInterface(UpdateBridge(web), "CartelMonAndroid")
        setContentView(web)
        web.loadUrl("file:///android_asset/index.html")
    }

    inner class UpdateBridge(private val web: WebView) {
        @JavascriptInterface
        fun checkForUpdates() {
            Thread {
                var response = ""
                try {
                    val connection = URL("https://raw.githubusercontent.com/SergioOficial/Monstruos_Guardianes/main/cartelmon-version.json?t=" + System.currentTimeMillis())
                        .openConnection() as HttpURLConnection
                    connection.requestMethod = "GET"
                    connection.connectTimeout = 6000
                    connection.readTimeout = 6000
                    connection.setRequestProperty("Cache-Control", "no-cache")
                    connection.connect()
                    if (connection.responseCode == HttpURLConnection.HTTP_OK) {
                        response = connection.inputStream.bufferedReader().use { it.readText() }
                    }
                    connection.disconnect()
                } catch (_: Exception) {
                    response = ""
                }

                val result = JSONObject.quote(response)
                runOnUiThread {
                    web.evaluateJavascript("window.cartelMonUpdateResult && window.cartelMonUpdateResult($result);", null)
                }
            }.start()
        }

        @JavascriptInterface
        fun openUpdatePage(url: String) {
            if (!url.startsWith("https://github.com/")) return
            runOnUiThread {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
            }
        }
    }
}
