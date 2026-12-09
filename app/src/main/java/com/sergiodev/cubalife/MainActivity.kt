package com.sergiodev.cubalife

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

class MainActivity : Activity() {
    private lateinit var gameView: WebView
    private val gamePrefs by lazy { getSharedPreferences("cubalife_game_data", MODE_PRIVATE) }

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
            settings.allowUniversalAccessFromFileURLs = true
            settings.allowContentAccess = false
            addJavascriptInterface(AppBridge(), "Android")
            webViewClient = WebViewClient()
            webChromeClient = WebChromeClient()
        }
        setContentView(gameView)
        gameView.loadUrl("file:///android_asset/index.html")
    }

    override fun onPause() {
        if (::gameView.isInitialized) {
            gameView.evaluateJavascript("window.cubaLifePauseAudio && window.cubaLifePauseAudio()", null)
            gameView.onPause()
        }
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        if (::gameView.isInitialized) gameView.onResume()
    }

    override fun onDestroy() {
        if (::gameView.isInitialized) {
            gameView.evaluateJavascript("window.cubaLifePauseAudio && window.cubaLifePauseAudio()", null)
            gameView.stopLoading()
            gameView.loadUrl("about:blank")
            gameView.destroy()
        }
        super.onDestroy()
    }

    inner class AppBridge {
        @JavascriptInterface
        fun loadGameData(): String = gamePrefs.getString("lives_json", "") ?: ""

        @JavascriptInterface
        fun saveGameData(json: String): Boolean {
            if (json.length > 2_000_000) return false
            return gamePrefs.edit().putString("lives_json", json).commit()
        }

        @JavascriptInterface
        fun openUrl(url: String) {
            runOnUiThread {
                if (url.startsWith("https://github.com/SergioOficial/CubaLife-Simulator/") ||
                    url.startsWith("https://opengameart.org/")) {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                }
            }
        }
    }
}
