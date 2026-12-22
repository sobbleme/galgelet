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

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * גלגלת: the whole app is one full-screen WebView.
 * - The clips ship inside the APK (assets/site), so the app works offline from the first launch.
 * - The ⟳ button downloads newer clips into files/site; those win over the bundled copy when newer.
 * - Narration: the recorded narrator (audio/*.mp3 in the site) or Android's own Hebrew text-to-speech,
 *   exposed to the page as window.GalgeletNative.
 * - 2.0: updates download only the files whose fingerprint changed (update2), a daily reminder
 *   (Reminders + ReminderReceiver) and a home-screen widget with the clip of the day (ClipWidget).
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String HOME = "https://" + HOST + "/index.html";

    WebView web;
    TextToSpeech tts;
    volatile boolean ttsReady = false;
    volatile boolean useDownloaded = false;
    volatile boolean updating = false;
    File siteDir;
    volatile String pendingClip = "";
    final Handler ui = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xFFA8231B);
        getWindow().setNavigationBarColor(0xFF000000);
        siteDir = new File(getFilesDir(), "site");
        chooseSource();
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
                return serve(u.getPath());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                openExternal(u.toString());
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

    /* ---------- serving the site from the APK or from the downloaded update ---------- */

    WebResourceResponse serve(String path) {
        if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
        String rel = path.substring(1);
        if (rel.contains("..")) return missing();
        try {
            InputStream in = null;
            if (useDownloaded) {
                File f = new File(siteDir, rel);
                if (f.isFile()) in = new FileInputStream(f);
            }
            if (in == null) in = getAssets().open("site/" + rel);
            WebResourceResponse res = new WebResourceResponse(mime(rel), "utf-8", in);
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", "no-cache");
            res.setResponseHeaders(h);
            return res;
        } catch (IOException e) {
            return missing();
        }
    }

    static WebResourceResponse missing() {
        WebResourceResponse r = new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
        r.setStatusCodeAndReasonPhrase(404, "Not Found");
        return r;
    }

    static String mime(String p) {
        String n = p.toLowerCase(Locale.ROOT);
        if (n.endsWith(".html")) return "text/html";
        if (n.endsWith(".js")) return "text/javascript";
        if (n.endsWith(".json")) return "application/json";
        if (n.endsWith(".webmanifest")) return "application/manifest+json";
        if (n.endsWith(".png")) return "image/png";
        if (n.endsWith(".svg")) return "image/svg+xml";
        if (n.endsWith(".css")) return "text/css";
        if (n.endsWith(".mp3")) return "audio/mpeg";
        if (n.endsWith(".ogg") || n.endsWith(".opus")) return "audio/ogg";
        if (n.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    /** Use the downloaded clips only when they are newer than the ones inside this APK. */
    void chooseSource() {
        String bundled = null;
        try (InputStream in = getAssets().open("site/version.json")) { bundled = versionOf(readAll(in)); } catch (IOException ignored) { }
        String down = null;
        File vf = new File(getFilesDir(), "site.version");
        if (vf.isFile()) try (InputStream in = new FileInputStream(vf)) { down = readAll(in).trim(); } catch (IOException ignored) { }
        useDownloaded = down != null && siteDir.isDirectory() && compare(down, bundled) > 0;
        // a 2.0 update keeps only the files that differ from this APK's copy: if the APK changed since, start fresh
        if (useDownloaded) {
            try (InputStream in = new FileInputStream(new File(siteDir, "version.json"))) {
                String base = new JSONObject(readAll(in)).optString("base", "");
                if (!base.isEmpty() && !base.equals(bundled)) useDownloaded = false;
            } catch (Exception ignored) { }
        }
    }

    static String versionOf(String json) {
        Matcher m = Pattern.compile("\"v\"\\s*:\\s*\"([^\"]+)\"").matcher(json);
        return m.find() ? m.group(1) : null;
    }

    /** Compares versions like 2026.12.21-3 number by number. */
    static int compare(String a, String b) {
        if (b == null) return a == null ? 0 : 1;
        if (a == null) return -1;
        String[] x = a.split("\\D+"), y = b.split("\\D+");
        for (int i = 0; i < Math.max(x.length, y.length); i++) {
            long p = i < x.length && !x[i].isEmpty() ? Long.parseLong(x[i]) : 0;
            long q = i < y.length && !y[i].isEmpty() ? Long.parseLong(y[i]) : 0;
            if (p != q) return p > q ? 1 : -1;
        }
        return 0;
    }

    static String readAll(InputStream in) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[16384];
        int n;
        while ((n = in.read(b)) > 0) o.write(b, 0, n);
        return o.toString("UTF-8");
    }

    static void deleteAll(File f) {
        if (f == null || !f.exists()) return;
        File[] kids = f.listFiles();
        if (kids != null) for (File k : kids) deleteAll(k);
        f.delete();
    }

    /** Downloads every file of a new version into files/site_tmp, then swaps it in and reloads. */
    void download(String base, String filesJson, String version) {
        if (updating) return;
        updating = true;
        new Thread(() -> {
            File tmp = new File(getFilesDir(), "site_tmp");
            try {
                if (!base.startsWith("https://")) throw new IOException("bad base");
                deleteAll(tmp);
                JSONArray files = new JSONArray(filesJson);
                int n = files.length();
                if (n == 0) throw new IOException("empty");
                String q = "?v=" + URLEncoder.encode(version, "UTF-8");
                for (int i = 0; i < n; i++) {
                    String rel = files.getString(i);
                    if (rel.contains("..") || rel.startsWith("/")) throw new IOException("bad path");
                    File out = new File(tmp, rel);
                    File dir = out.getParentFile();
                    if (dir != null) dir.mkdirs();
                    HttpURLConnection c = (HttpURLConnection) new URL(base + rel + q).openConnection();
                    c.setUseCaches(false);
                    c.setConnectTimeout(20000);
                    c.setReadTimeout(30000);
                    if (c.getResponseCode() != 200) throw new IOException(rel + " " + c.getResponseCode());
                    try (InputStream in = c.getInputStream(); OutputStream os = new FileOutputStream(out)) {
                        byte[] b = new byte[16384];
                        int k;
                        while ((k = in.read(b)) > 0) os.write(b, 0, k);
                    } finally { c.disconnect(); }
                    js("window.__nativeProgress && window.__nativeProgress(" + (i + 1) + "," + n + ")");
                }
                // version.json travels with the files so the next launch can compare versions
                try (OutputStream os = new FileOutputStream(new File(tmp, "version.json"))) {
                    os.write(("{\"v\":\"" + version.replace("\"", "") + "\"}").getBytes(StandardCharsets.UTF_8));
                }
                File old = new File(getFilesDir(), "site_old");
                deleteAll(old);
                if (siteDir.exists() && !siteDir.renameTo(old)) throw new IOException("swap");
                if (!tmp.renameTo(siteDir)) { old.renameTo(siteDir); throw new IOException("swap"); }
                try (OutputStream os = new FileOutputStream(new File(getFilesDir(), "site.version"))) {
                    os.write(version.getBytes(StandardCharsets.UTF_8));
                }
                deleteAll(old);
                useDownloaded = true;
                ui.post(() -> web.reload());
            } catch (Exception e) {
                deleteAll(tmp);
                js("window.__nativeUpdateFailed && window.__nativeUpdateFailed()");
            } finally {
                updating = false;
            }
        }).start();
    }

    static void copyFile(File from, File to) throws IOException {
        File dir = to.getParentFile();
        if (dir != null) dir.mkdirs();
        try (InputStream in = new FileInputStream(from); OutputStream os = new FileOutputStream(to)) {
            byte[] b = new byte[65536];
            int k;
            while ((k = in.read(b)) > 0) os.write(b, 0, k);
        }
    }

    static void fetchTo(String url, File out) throws IOException {
        File dir = out.getParentFile();
        if (dir != null) dir.mkdirs();
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setUseCaches(false);
        c.setConnectTimeout(20000);
        c.setReadTimeout(30000);
        try {
            if (c.getResponseCode() != 200) throw new IOException(url + " " + c.getResponseCode());
            try (InputStream in = c.getInputStream(); OutputStream os = new FileOutputStream(out)) {
                byte[] b = new byte[65536];
                int k;
                while ((k = in.read(b)) > 0) os.write(b, 0, k);
            }
        } finally { c.disconnect(); }
    }

    /**
     * 2.0 update: list = [[file, fingerprint], ...]. A file identical to the APK's copy is not stored at all
     * (serve() falls back to the APK), one identical to the current download is copied, only the rest is downloaded.
     */
    void download2(String base, String listJson, String version) {
        if (updating) return;
        updating = true;
        new Thread(() -> {
            File tmp = new File(getFilesDir(), "site_tmp");
            try {
                if (!base.startsWith("https://")) throw new IOException("bad base");
                deleteAll(tmp);
                tmp.mkdirs();
                JSONArray list = new JSONArray(listJson);
                if (list.length() == 0) throw new IOException("empty");
                String bundled = "";
                JSONObject inApk = new JSONObject(), inSite = new JSONObject();
                try (InputStream in = getAssets().open("site/version.json")) {
                    JSONObject j = new JSONObject(readAll(in));
                    bundled = j.optString("v", "");
                    JSONObject s = j.optJSONObject("sums");
                    if (s != null) inApk = s;
                } catch (Exception ignored) { }
                if (useDownloaded) try (InputStream in = new FileInputStream(new File(siteDir, "version.json"))) {
                    JSONObject s = new JSONObject(readAll(in)).optJSONObject("sums");
                    if (s != null) inSite = s;
                } catch (Exception ignored) { }
                JSONObject sums = new JSONObject();
                List<String> get = new ArrayList<>();
                for (int i = 0; i < list.length(); i++) {
                    JSONArray it = list.getJSONArray(i);
                    String rel = it.getString(0), h = it.getString(1);
                    if (rel.contains("..") || rel.startsWith("/") || rel.equals("version.json")) throw new IOException("bad path");
                    sums.put(rel, h);
                    if (h.equals(inApk.optString(rel, null))) continue;
                    File have = new File(siteDir, rel);
                    if (useDownloaded && have.isFile() && h.equals(inSite.optString(rel, null))) { copyFile(have, new File(tmp, rel)); continue; }
                    get.add(rel);
                }
                String q = "?v=" + URLEncoder.encode(version, "UTF-8");
                int n = get.size();
                for (int i = 0; i < n; i++) {
                    fetchTo(base + get.get(i) + q, new File(tmp, get.get(i)));
                    js("window.__nativeProgress && window.__nativeProgress(" + (i + 1) + "," + n + ")");
                }
                if (n == 0) js("window.__nativeProgress && window.__nativeProgress(1,1)");
                JSONObject vj = new JSONObject();
                vj.put("v", version);
                vj.put("base", bundled);
                vj.put("sums", sums);
                try (OutputStream os = new FileOutputStream(new File(tmp, "version.json"))) {
                    os.write(vj.toString().getBytes(StandardCharsets.UTF_8));
                }
                File old = new File(getFilesDir(), "site_old");
                deleteAll(old);
                if (siteDir.exists() && !siteDir.renameTo(old)) throw new IOException("swap");
                if (!tmp.renameTo(siteDir)) { old.renameTo(siteDir); throw new IOException("swap"); }
                try (OutputStream os = new FileOutputStream(new File(getFilesDir(), "site.version"))) {
                    os.write(version.getBytes(StandardCharsets.UTF_8));
                }
                deleteAll(old);
                useDownloaded = true;
                ui.post(() -> web.reload());
            } catch (Exception e) {
                deleteAll(tmp);
                js("window.__nativeUpdateFailed && window.__nativeUpdateFailed()");
            } finally {
                updating = false;
            }
        }).start();
    }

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
                    + "\",\"engine\":\"" + engineName.replaceAll("[^A-Za-z0-9._]", "") + "\",\"hebrew\":" + (ttsReady && speaksHebrew()) + "}";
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

        @JavascriptInterface
        public void update(String base, String filesJson, String version) {
            download(base, filesJson, version);
        }

        @JavascriptInterface
        public void update2(String base, String listJson, String version) {
            download2(base, listJson, version);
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
        if (web != null) web.onResume();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
