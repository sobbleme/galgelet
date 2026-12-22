package com.sobbleme.galgelet;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * גלגלת: the whole app is one full-screen WebView.
 * - The clips ship inside the APK (assets/site), so the app works offline from the first launch.
 * - The ⟳ button downloads newer clips into files/site; those win over the bundled copy when newer.
 * - Narration: the recorded narrator (audio/*.mp3 in the site) or Android's own Hebrew text-to-speech,
 *   exposed to the page as window.GalgeletNative.
 * - 2.0: updates download only the files whose fingerprint changed (update2), a daily reminder
 *   (Reminders + ReminderReceiver) and a home-screen widget with the clip of the day (ClipWidget).
 * - 2.1: updates download in the background, resume, verify every file and switch in when it suits the page (Site);
 *   recordings are fetched when first played (and kept); a new APK installs from inside the app (ApkUpdate).
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String HOME = "https://" + HOST + "/index.html";

    WebView web;
    TextToSpeech tts;
    volatile boolean ttsReady = false;
    Site site;
    volatile String pendingClip = "";
    // debug builds only (the emulator test): a local test server instead of the website, set by intent extras
    static volatile String testRemote = "", testApk = "";
    static volatile boolean noAuto = false;
    final Handler ui = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xFFA8231B);
        getWindow().setNavigationBarColor(0xFF000000);
        current = this;
        site = new Site(this, this::js);
        if (BuildConfig.DEBUG) {
            WebView.setWebContentsDebuggingEnabled(true);
            Intent it = getIntent();
            String r = it == null ? null : it.getStringExtra("remote");
            if (r != null && r.matches("http://(127\\.0\\.0\\.1|localhost):\\d+/")) { testRemote = r; site.remote = r; }
            String a = it == null ? null : it.getStringExtra("apk");
            if (a != null && ApkUpdate.urlOk(a)) testApk = a;
            noAuto = it != null && it.getBooleanExtra("noauto", false);
        }
        pendingClip = clipOf(getIntent());

        web = new WebView(this);
        web.setBackgroundColor(0xFFA8231B);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "GalgeletNative");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                return site.serve(u.getPath());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                openExternal(u.toString());
                return true;
            }

            // the page's engine was stopped (Android freeing memory, or it crashed): open the screen again
            // instead of letting the whole app close
            @Override
            public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail d) {
                android.util.Log.w("galgelet", "page engine gone (crashed: " + (d != null && d.didCrash()) + "), reopening");
                try { ((android.view.ViewGroup) v.getParent()).removeView(v); } catch (Exception ignored) { }
                try { v.destroy(); } catch (Exception ignored) { }
                if (v == web) { web = null; ui.post(MainActivity.this::recreate); }
                return true;
            }
        });

        initTts(null);

        if (state != null) web.restoreState(state);
        if (web.getUrl() == null) web.loadUrl(HOME);
    }

    /* ---------- voice: an engine that really speaks Hebrew ---------- */

    static final String GOOGLE_TTS = "com.google.android.tts";
    volatile String engineName = "";

    /**
     * Starts text-to-speech. Many Samsung phones default to Samsung's own engine, which has no Hebrew:
     * then the app switches to Google's engine (installed on almost every Android phone) by itself.
     */
    void initTts(String engine) {
        TextToSpeech.OnInitListener onInit = status -> {
            if (status != TextToSpeech.SUCCESS) {
                if (engine == null) ui.post(() -> initTts(GOOGLE_TTS));
                return;
            }
            if (engine == null && !speaksHebrew() && hasEngine(GOOGLE_TTS) && !GOOGLE_TTS.equals(tts.getDefaultEngine())) {
                TextToSpeech old = tts;
                ui.post(() -> { try { old.shutdown(); } catch (Exception ignored) { } initTts(GOOGLE_TTS); });
                return;
            }
            engineName = engine != null ? engine : String.valueOf(tts.getDefaultEngine());
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { ttsEvent(id, "start"); }
                @Override public void onDone(String id) { ttsEvent(id, "end"); }
                @Override public void onError(String id) { ttsEvent(id, "error"); }
                @Override public void onError(String id, int code) { ttsEvent(id, "error"); }
                @Override public void onStop(String id, boolean interrupted) { }
            });
            ttsReady = true;
            js("window.__ttsReady && window.__ttsReady()");
        };
        tts = engine == null ? new TextToSpeech(this, onInit) : new TextToSpeech(this, onInit, engine);
    }

    boolean hasEngine(String pkg) {
        try {
            for (TextToSpeech.EngineInfo e : tts.getEngines()) if (pkg.equals(e.name)) return true;
        } catch (Exception ignored) { }
        return false;
    }

    /** True when the current engine can speak Hebrew right now (voice data present). */
    boolean speaksHebrew() {
        try {
            if (tts.isLanguageAvailable(new Locale("he", "IL")) >= TextToSpeech.LANG_AVAILABLE) return true;
            return tts.isLanguageAvailable(new Locale("iw", "IL")) >= TextToSpeech.LANG_AVAILABLE;
        } catch (Exception e) {
            return false;
        }
    }

    /** Points the engine at Hebrew; false if it cannot speak it. */
    boolean useHebrew(Voice v) {
        if (v != null && tts.setVoice(v) == TextToSpeech.SUCCESS) return true;
        if (tts.setLanguage(new Locale("he", "IL")) >= TextToSpeech.LANG_AVAILABLE) return true;
        return tts.setLanguage(new Locale("iw", "IL")) >= TextToSpeech.LANG_AVAILABLE;
    }

    /* ---------- the site files and their updates live in Site; the app itself updates through ApkUpdate ---------- */

    static volatile MainActivity current;
    static String clipOf(Intent i) {
        String c = i == null ? null : i.getStringExtra("clip");
        return c != null && c.matches("[A-Za-z0-9_-]{1,60}") ? c : "";
    }

    /* ---------- helpers ---------- */

    void js(String code) {
        ui.post(() -> { if (web != null) web.evaluateJavascript(code, null); });
    }

    void ttsEvent(String id, String kind) {
        if (id == null || !id.matches("[A-Za-z0-9_]+")) return;
        js("window.__ttsEvent && window.__ttsEvent('" + id + "','" + kind + "')");
    }

    void openExternal(String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) { }
    }

    Voice findVoice(String name) {
        if (name == null || name.isEmpty()) return null;
        try {
            Set<Voice> vs = tts.getVoices();
            if (vs != null) for (Voice v : vs) if (name.equals(v.getName())) return v;
        } catch (Exception ignored) { }
        return null;
    }

    static boolean hebrew(Locale l) {
        if (l == null) return false;
        String lang = l.getLanguage();
        if ("he".equals(lang) || "iw".equals(lang)) return true;
        try { return "heb".equals(l.getISO3Language()); } catch (Exception e) { return false; }
    }

    /* ---------- what the page can call: window.GalgeletNative ---------- */

    class Bridge {
        @JavascriptInterface
        public String info() {
            return "{\"versionCode\":" + BuildConfig.VERSION_CODE + ",\"versionName\":\"" + BuildConfig.VERSION_NAME
                    + "\",\"engine\":\"" + engineName.replaceAll("[^A-Za-z0-9._]", "") + "\",\"hebrew\":" + (ttsReady && speaksHebrew())
                    + ",\"debug\":" + BuildConfig.DEBUG + ",\"site\":\"" + site.activeV.replaceAll("[^0-9A-Za-z.\\-]", "")
                    + "\",\"staged\":\"" + site.staged().replaceAll("[^0-9A-Za-z.\\-]", "") + "\",\"metered\":" + site.metered()
                    + (BuildConfig.DEBUG ? ",\"testRemote\":\"" + testRemote + "\",\"testApk\":\"" + testApk + "\",\"noAuto\":" + noAuto : "") + "}";
        }

        @JavascriptInterface
        public String voices() {
            JSONArray a = new JSONArray();
            if (!ttsReady) return a.toString();
            try {
                Set<Voice> vs = tts.getVoices();
                List<Voice> he = new ArrayList<>();
                if (vs != null) for (Voice v : vs) {
                    if (!hebrew(v.getLocale())) continue;
                    Set<String> f = v.getFeatures();
                    if (f != null && f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    he.add(v);
                }
                Collections.sort(he, (p, q) -> p.getName().compareTo(q.getName()));
                for (Voice v : he) {
                    JSONObject o = new JSONObject();
                    o.put("name", v.getName());
                    o.put("lang", "he-IL");
                    o.put("local", !v.isNetworkConnectionRequired());
                    a.put(o);
                }
                // some engines speak Hebrew without listing named voices: offer their default Hebrew voice
                if (a.length() == 0 && speaksHebrew()) {
                    JSONObject o = new JSONObject();
                    o.put("name", "hebrew-default");
                    o.put("lang", "he-IL");
                    o.put("local", true);
                    a.put(o);
                }
            } catch (Exception ignored) { }
            return a.toString();
        }

        @JavascriptInterface
        public void speak(String text, String voice, float rate, String id) {
            if (!ttsReady || !useHebrew(findVoice(voice))) { ttsEvent(id, "error"); return; }
            tts.setSpeechRate(rate > 0.3f && rate < 3f ? rate : 1f);
            if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) != TextToSpeech.SUCCESS) ttsEvent(id, "error");
        }

        @JavascriptInterface
        public void stopSpeaking() {
            if (ttsReady) tts.stop();
        }

        @JavascriptInterface
        public void installVoice() {
            ui.post(() -> {
                try {
                    Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                    startActivity(i);
                } catch (Exception e) {
                    try { startActivity(new Intent("com.android.settings.TTS_SETTINGS")); } catch (Exception ignored) { }
                }
            });
        }

        @JavascriptInterface
        public void keepAwake(boolean on) {
            ui.post(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        @JavascriptInterface
        public void setBarColor(String hex) {
            ui.post(() -> { try { getWindow().setStatusBarColor(Color.parseColor(hex)); } catch (Exception ignored) { } });
        }

        /** app 1.x pages: every file by name, no fingerprints */
        @JavascriptInterface
        public void update(String base, String filesJson, String version) {
            try {
                JSONArray f = new JSONArray(filesJson), l = new JSONArray();
                for (int i = 0; i < f.length(); i++) l.put(new JSONArray().put(f.getString(i)).put(""));
                site.update(base, l.toString(), "", version, true);
            } catch (Exception e) { js("window.__nativeUpdateFailed && window.__nativeUpdateFailed('list')"); }
        }

        /** app 2.0 pages: [[file, fingerprint]], installed at once */
        @JavascriptInterface
        public void update2(String base, String listJson, String version) {
            site.update(base, listJson, "", version, true);
        }

        /**
         * 2.1: the files [[file, fingerprint]] and the recordings' fingerprints {voice/x.mp3: fp}. now = switch in and reload
         * when done; else the update waits (window.__nativeStaged) until applyUpdate() or the next launch.
         */
        @JavascriptInterface
        public void update3(String base, String listJson, String vsumsJson, String version, boolean now) {
            site.update(base, listJson, vsumsJson, version, now);
        }

        @JavascriptInterface
        public boolean applyUpdate() {
            if (!site.applyNow()) return false;
            ui.post(() -> { if (web != null) web.reload(); });
            return true;
        }

        @JavascriptInterface
        public String voiceStatus() {
            return site.voiceStatus();
        }

        /** Keeps all recordings on the phone. any = also on mobile data. */
        @JavascriptInterface
        public void prefetchVoices(boolean any) {
            site.prefetchVoices(any);
        }

        /** Downloads a newer APK of this app and asks Android to install it over this one. */
        @JavascriptInterface
        public void installApk(String url) {
            ApkUpdate.start(MainActivity.this, url);
        }

        @JavascriptInterface
        public boolean canInstall() {
            return ApkUpdate.allowed(MainActivity.this);
        }

        /** Daily reminder at h:m (only if today's goal is not met yet). */
        @JavascriptInterface
        public void setReminder(boolean on, int h, int m) {
            SharedPreferences.Editor e = Reminders.prefs(MainActivity.this).edit();
            e.putBoolean("remOn", on).putInt("remH", Math.max(0, Math.min(23, h))).putInt("remM", Math.max(0, Math.min(59, m))).apply();
            if (on && Build.VERSION.SDK_INT >= 33
                    && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                ui.post(() -> requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 7));
            }
            Reminders.schedule(MainActivity.this);
        }

        /** The page's streak / goal / clip of the day, for the widget and the reminder text. */
        @JavascriptInterface
        public void setWidget(String json) {
            if (json == null || json.length() > 4000) return;
            Reminders.prefs(MainActivity.this).edit().putString("widget", json).apply();
            ClipWidget.refresh(MainActivity.this);
        }

        /** A clip the app was opened for (from the widget or the reminder), once. */
        @JavascriptInterface
        public String pendingClip() {
            String c = pendingClip;
            pendingClip = "";
            return c;
        }

        @JavascriptInterface
        public void openUrl(String url) {
            if (url != null && url.startsWith("https://")) ui.post(() -> openExternal(url));
        }
    }

    /* ---------- lifecycle ---------- */

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String c = clipOf(intent);
        if (!c.isEmpty()) js("window.__openClip && window.__openClip('" + c + "')");
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (ttsReady) tts.stop();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        current = this;
        if (web != null) { web.onResume(); js("window.__nativeResume && window.__nativeResume()"); }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (current == this) current = null;
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
