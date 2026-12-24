package io.github.abdelmalekramoul.spaceship;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.net.Uri;
import android.net.http.HttpResponseCache;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Map;

/** Shows the game on the whole screen. The game itself is the web page inside the app. */
public class MainActivity extends Activity {
    private static final String TAG = "Spaceship";
    /** An address that Google reserves for pages inside an app. Nothing is loaded from the internet for it. */
    private static final String HOST = "appassets.androidplatform.net";
    /** Ground photos and heights of the Earth. The page may not read these by itself, so the app fetches them. */
    private static final String PHOTOS = "server.arcgisonline.com", HEIGHTS = "s3.amazonaws.com";
    private static final int OLDEST_WEBVIEW = 94;
    private static final long CACHE_BYTES = 200L * 1024 * 1024;

    /** Kept on the phone while the game is on the screen. Still there at the next start: the game did not end well. */
    private static final String BUSY = "busy";

    private WebView web;
    private static boolean stopped;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        try {
            if (HttpResponseCache.getInstalled() == null) HttpResponseCache.install(new File(getCacheDir(), "tiles"), CACHE_BYTES);
        } catch (IOException e) {
            Log.w(TAG, "No cache for ground photos", e);
        }
        if (tooOld()) askForUpdate(); else open();
    }

    private void open() {
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(v -> true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                Log.println(m.messageLevel() == ConsoleMessage.MessageLevel.ERROR ? Log.ERROR : Log.INFO, TAG, m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
                return true;
            }
        });
        setContentView(web);
        // the mark tells the game to use less memory than last time
        boolean tired = stopped || start().getBoolean(BUSY, false);
        stopped = false;
        web.loadUrl("https://" + HOST + "/index.html" + (tired ? "#tired" : ""));
        fullScreen();
    }

    // ---- files -----------------------------------------------------------------------------------

    private class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            String host = url.getHost();
            if (HOST.equals(host)) return fromApp(url.getPath());
            if ("GET".equals(request.getMethod()) && (PHOTOS.equals(host) || HEIGHTS.equals(host))) return fromInternet(url.toString());
            return null;
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return !HOST.equals(request.getUrl().getHost());
        }

        /** Android stops the page when memory runs out. Start it again instead of closing the app. */
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            Log.w(TAG, "The page was stopped, crashed: " + detail.didCrash());
            if (view == web) {
                web = null;
                stopped = true;
                view.destroy();
                recreate();
            }
            return true;
        }
    }

    private WebResourceResponse fromApp(String path) {
        String file = path == null || path.length() < 2 ? "index.html" : path.substring(1);
        try {
            return answer(200, "OK", type(file), getAssets().open(file));
        } catch (IOException e) {
            return answer(404, "Not Found", "text/plain", new ByteArrayInputStream(new byte[0]));
        }
    }

    private WebResourceResponse fromInternet(String url) {
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
            c.setConnectTimeout(10000);
            c.setReadTimeout(20000);
            int code = c.getResponseCode();
            if (code != 200) {
                c.disconnect();
                return answer(code < 400 ? 502 : code, "Not available", "text/plain", new ByteArrayInputStream(new byte[0]));
            }
            String type = c.getContentType();
            return answer(200, "OK", type == null ? "application/octet-stream" : type.split(";")[0].trim(), c.getInputStream());
        } catch (IOException e) {
            return answer(504, "No connection", "text/plain", new ByteArrayInputStream(new byte[0]));
        }
    }

    private static WebResourceResponse answer(int code, String reason, String type, InputStream data) {
        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", "*");
        String letters = type.startsWith("text/") || type.equals("application/json") ? "utf-8" : null;
        return new WebResourceResponse(type, letters, code, reason, headers, data);
    }

    private static String type(String file) {
        switch (file.substring(file.lastIndexOf('.') + 1)) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "json": return "application/json";
            case "webp": return "image/webp";
            case "png": return "image/png";
            case "woff2": return "font/woff2";
            default: return "application/octet-stream";
        }
    }

    // ---- the phone -------------------------------------------------------------------------------

    /** The back gesture closes a window or opens the menu. On the first screen it leaves the game. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("!!(window.goBack && window.goBack())", used -> { if (!"true".equals(used)) moveTaskToBack(true); });
    }

    @Override
    public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) fullScreen();
    }

    @SuppressWarnings("deprecation")
    private void fullScreen() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    private SharedPreferences start() {
        return getSharedPreferences("start", MODE_PRIVATE);
    }

    @Override
    protected void onPause() {
        start().edit().putBoolean(BUSY, false).apply();
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        start().edit().putBoolean(BUSY, web != null).commit(); // written at once, before anything can go wrong
        if (web != null) web.onResume();
    }

    @Override
    protected void onStop() {
        HttpResponseCache cache = HttpResponseCache.getInstalled();
        if (cache != null) cache.flush();
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        web = null;
        super.onDestroy();
    }

    // ---- old phones ------------------------------------------------------------------------------

    private PackageInfo engine() {
        return WebView.getCurrentWebViewPackage();
    }

    private boolean tooOld() {
        PackageInfo p = engine();
        if (p == null || p.versionName == null) return p == null;
        try {
            return Integer.parseInt(p.versionName.split("\\.")[0]) < OLDEST_WEBVIEW;
        } catch (NumberFormatException e) {
            return false; // an unusual version name says nothing: try it
        }
    }

    private void askForUpdate() {
        PackageInfo p = engine();
        String id = p == null ? "com.google.android.webview" : p.packageName;
        new AlertDialog.Builder(this).setTitle(R.string.old_title).setMessage(R.string.old_text).setCancelable(false)
                .setPositiveButton(R.string.old_open, (d, w) -> {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + id)));
                    } catch (ActivityNotFoundException e) {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + id)));
                    }
                    finish();
                })
                .setNegativeButton(R.string.old_close, (d, w) -> finish())
                .show();
    }
}
