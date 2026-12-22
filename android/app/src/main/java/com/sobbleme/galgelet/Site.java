package com.sobbleme.galgelet;

import android.content.Context;
import android.net.ConnectivityManager;
import android.webkit.WebResourceResponse;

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
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.AtomicReference;

/**
 * The site files the WebView shows, and how they are updated (app 2.1+).
 *
 *  files/site/       the installed update: only files that differ from the copy inside the APK (assets/site)
 *  files/site_next/  a finished update waiting to be switched in (at the next launch, or when the page asks)
 *  files/site_tmp/   an update being downloaded (kept on failure, so the next try resumes)
 *  files/voice/      recorded narration (voice/*.mp3). Not part of an update: each file is fetched the first time a
 *                    clip plays (or in the background on Wi-Fi) and checked against its fingerprint.
 *
 * Every file has a fingerprint in version.json ("sums": the site, "vsums": the voice): the first 12 hex digits of
 * its SHA-1. Downloads are verified against it, so a cut connection or a stale cache never installs a broken file.
 */
final class Site {
    static final String REMOTE = "https://sobbleme.github.io/galgelet/";

    interface Events {
        void js(String code);
    }

    final Context ctx;
    final Events ev;
    final File dir, next, tmp, voiceDir, voiceIndex;
    volatile boolean useDownloaded = false;
    volatile String remote = REMOTE;
    volatile String activeV = "", bundledV = "";
    volatile JSONObject apkSums = new JSONObject(), sums = new JSONObject(), vsums = new JSONObject();
    final JSONObject haveVoice;
    final Map<String, Object> locks = new HashMap<>();
    volatile boolean updating = false, prefetching = false, prefetchAny = false;

    Site(Context ctx, Events ev) {
        this.ctx = ctx;
        this.ev = ev;
        File f = ctx.getFilesDir();
        dir = new File(f, "site");
        next = new File(f, "site_next");
        tmp = new File(f, "site_tmp");
        voiceDir = new File(f, "voice");
        voiceIndex = new File(f, "voice.json");
        JSONObject hv;
        try { hv = new JSONObject(readFile(voiceIndex)); } catch (Exception e) { hv = new JSONObject(); }
        haveVoice = hv;
        try (InputStream in = ctx.getAssets().open("site/version.json")) {
            JSONObject j = new JSONObject(readAll(in));
            bundledV = j.optString("v", "");
            JSONObject s = j.optJSONObject("sums");
            if (s != null) apkSums = s;
        } catch (Exception ignored) { }
        applyStaged();
        chooseSource();
    }

    /* ---------- which copy is live ---------- */

    void chooseSource() {
        String down = null;
        File vf = new File(ctx.getFilesDir(), "site.version");
        if (vf.isFile()) try { down = readFile(vf).trim(); } catch (IOException ignored) { }
        boolean use = down != null && dir.isDirectory() && compare(down, bundledV) > 0;
        JSONObject man = null;
        if (use) {
            try {
                man = new JSONObject(readFile(new File(dir, "version.json")));
                String base = man.optString("base", "");
                // an update made on top of an older APK: the APK has changed since, start again from the APK's copy
                if (!base.isEmpty() && !base.equals(bundledV)) use = false;
            } catch (Exception e) { man = null; }
        }
        if (!use || man == null) {
            try (InputStream in = ctx.getAssets().open("site/version.json")) { man = new JSONObject(readAll(in)); } catch (Exception e) { man = new JSONObject(); }
            use = false;
        }
        useDownloaded = use;
        activeV = man.optString("v", bundledV);
        JSONObject s = man.optJSONObject("sums");
        sums = s != null ? s : new JSONObject();
        JSONObject v = man.optJSONObject("vsums");
        vsums = v != null ? v : new JSONObject();
    }

    /** Switches a finished update in. Returns true when it did. */
    synchronized boolean applyStaged() {
        File ready = new File(next, ".ready");
        if (!ready.isFile()) return false;
        try {
            String v = readFile(ready).trim();
            File old = new File(ctx.getFilesDir(), "site_old");
            deleteAll(old);
            if (dir.exists() && !dir.renameTo(old)) return false;
            if (!next.renameTo(dir)) { old.renameTo(dir); return false; }
            new File(dir, ".ready").delete();
            writeFile(new File(ctx.getFilesDir(), "site.version"), v);
            deleteAll(old);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    /* ---------- serving ---------- */

    WebResourceResponse serve(String path) {
        if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
        String rel = path.substring(1);
        if (rel.contains("..")) return missing();
        try {
            if (rel.startsWith("voice/")) return voice(rel);
            InputStream in = null;
            if (useDownloaded) {
                File f = new File(dir, rel);
                if (f.isFile()) in = new FileInputStream(f);
            }
            if (in == null) in = ctx.getAssets().open("site/" + rel);
            return ok(rel, in);
        } catch (IOException e) {
            return missing();
        }
    }

    static WebResourceResponse ok(String rel, InputStream in) {
        WebResourceResponse res = new WebResourceResponse(mime(rel), "utf-8", in);
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-cache");
        h.put("Access-Control-Allow-Origin", "*");
        res.setResponseHeaders(h);
        return res;
    }

    Object lockFor(String rel) {
        synchronized (locks) {
            Object o = locks.get(rel);
            if (o == null) { o = new Object(); locks.put(rel, o); }
            return o;
        }
    }

    /** A recording: from the phone if it is there and current, else fetched now (and kept). */
    WebResourceResponse voice(String rel) throws IOException {
        String want = vsums.optString(rel, "");
        if (want.isEmpty()) return missing();
        File f = new File(voiceDir, rel.substring(6));
        if (!(f.isFile() && want.equals(haveVoice.optString(rel, "")))) {
            if (!fetchVoice(rel, want)) return missing();
        }
        return ok(rel, new FileInputStream(f));
    }

    boolean fetchVoice(String rel, String want) {
        synchronized (lockFor(rel)) {
            File f = new File(voiceDir, rel.substring(6));
            if (f.isFile() && want.equals(haveVoice.optString(rel, ""))) return true;
            for (int attempt = 0; attempt < 3; attempt++) {
                try {
                    File part = new File(voiceDir, rel.substring(6) + ".part");
                    fetchTo(remote + rel + "?v=" + URLEncoder.encode(want, "UTF-8"), part, null);
                    if (!want.equals(sum(part))) { part.delete(); return false; } // the site has moved on: not this version's file
                    f.delete();
                    if (!part.renameTo(f)) return false;
                    synchronized (haveVoice) {
                        haveVoice.put(rel, want);
                        writeFile(voiceIndex, haveVoice.toString());
                    }
                    return true;
                } catch (Exception e) {
                    try { Thread.sleep(600L * (attempt + 1)); } catch (InterruptedException ie) { return false; }
                }
            }
            return false;
        }
    }

    /** {"have": n, "total": n, "bytes": n, "busy": bool} */
    String voiceStatus() {
        int have = 0, total = 0;
        long bytes = 0;
        Iterator<String> it = vsums.keys();
        while (it.hasNext()) {
            String rel = it.next();
            total++;
            File f = new File(voiceDir, rel.substring(6));
            if (f.isFile() && vsums.optString(rel).equals(haveVoice.optString(rel, ""))) { have++; bytes += f.length(); }
        }
        return "{\"have\":" + have + ",\"total\":" + total + ",\"bytes\":" + bytes + ",\"busy\":" + prefetching + "}";
    }

    boolean metered() {
        try {
            ConnectivityManager cm = (ConnectivityManager) ctx.getSystemService(Context.CONNECTIVITY_SERVICE);
            return cm == null || cm.isActiveNetworkMetered();
        } catch (Exception e) {
            return true;
        }
    }

    /** Keeps every recording on the phone for offline use. On mobile data only when asked (any = true). */
    void prefetchVoices(boolean any) {
        if (any) prefetchAny = true;
        if (prefetching) return;
        prefetching = true;
        new Thread(() -> {
            try {
                cleanVoices();
                List<String> todo = new ArrayList<>();
                Iterator<String> it = vsums.keys();
                while (it.hasNext()) todo.add(it.next());
                int done = 0;
                for (String rel : todo) {
                    if (!prefetchAny && metered()) break;
                    if (updating) { Thread.sleep(2000); }
                    String want = vsums.optString(rel, "");
                    if (want.isEmpty()) continue;
                    fetchVoice(rel, want);
                    if (++done % 5 == 0) ev.js("window.__voiceProgress && window.__voiceProgress(" + voiceStatus() + ")");
                }
            } catch (Exception ignored) {
            } finally {
                prefetching = false;
                ev.js("window.__voiceProgress && window.__voiceProgress(" + voiceStatus() + ")");
            }
        }, "voice-prefetch").start();
    }

    /** Drops recordings that no clip uses any more (re-recorded or removed). */
    void cleanVoices() {
        synchronized (haveVoice) {
            List<String> drop = new ArrayList<>();
            Iterator<String> it = haveVoice.keys();
            while (it.hasNext()) {
                String rel = it.next();
                if (!haveVoice.optString(rel).equals(vsums.optString(rel, "-"))) drop.add(rel);
            }
            for (String rel : drop) {
                File f = new File(voiceDir, rel.substring(6));
                // a re-recorded file is replaced when it is next fetched; a removed one is deleted now
                if (!vsums.has(rel)) f.delete();
                haveVoice.remove(rel);
            }
            if (!drop.isEmpty()) try { writeFile(voiceIndex, haveVoice.toString()); } catch (IOException ignored) { }
        }
    }

    /* ---------- updating ---------- */

    /**
     * Downloads a new version's files (list = [[file, fingerprint], ...], the voice is not in it) in the background:
     * 4 at a time, each retried, each verified. Files that match the APK's copy or the installed update are not
     * downloaded. When done, the update waits in site_next: applyNow switches it in and reloads, else the page
     * hears window.__nativeStaged(version) and asks when to switch.
     */
    void update(String base, String listJson, String vsumsJson, String version, boolean applyNow) {
        if (updating) { ev.js("window.__nativeBusy && window.__nativeBusy()"); return; }
        updating = true;
        new Thread(() -> {
            String err = "";
            try {
                if (!base.startsWith("https://") && !(BuildConfig.DEBUG && (base.startsWith("http://127.0.0.1:") || base.startsWith("http://localhost:")))) throw new IOException("bad base");
                remote = base;
                JSONArray list = new JSONArray(listJson);
                JSONObject nv = vsumsJson == null || vsumsJson.isEmpty() ? new JSONObject() : new JSONObject(vsumsJson);
                // resume a cut download of the same version; anything else starts clean
                File tv = new File(tmp, ".v");
                String was = tv.isFile() ? readFile(tv).trim() : "";
                if (!version.equals(was)) { deleteAll(tmp); }
                tmp.mkdirs();
                writeFile(tv, version);
                JSONObject newSums = new JSONObject();
                List<String[]> get = new ArrayList<>();
                for (int i = 0; i < list.length(); i++) {
                    JSONArray it = list.getJSONArray(i);
                    String rel = it.getString(0), h = it.getString(1);
                    if (rel.contains("..") || rel.startsWith("/") || rel.equals("version.json") || rel.startsWith("voice/")) continue;
                    newSums.put(rel, h);
                    if (h.equals(apkSums.optString(rel, null))) continue; // the APK has it
                    File out = new File(tmp, rel);
                    if (isSum(h) && out.isFile() && h.equals(sum(out))) continue; // downloaded before the connection dropped
                    File have = new File(dir, rel);
                    if (useDownloaded && have.isFile() && h.equals(sums.optString(rel, null))) { copyFile(have, out); continue; }
                    get.add(new String[]{rel, h});
                }
                final int n = get.size();
                final AtomicInteger done = new AtomicInteger();
                final AtomicLong bytes = new AtomicLong();
                final AtomicReference<String> fail = new AtomicReference<>(null);
                ev.js("window.__nativeProgress && window.__nativeProgress(0," + Math.max(n, 1) + ",0)");
                ExecutorService pool = Executors.newFixedThreadPool(4);
                String q = "?v=" + URLEncoder.encode(version, "UTF-8");
                for (String[] g : get) {
                    pool.execute(() -> {
                        if (fail.get() != null) return;
                        File out = new File(tmp, g[0]);
                        for (int attempt = 0; ; attempt++) {
                            try {
                                File part = new File(tmp, g[0] + ".part");
                                fetchTo(base + g[0] + q, part, bytes);
                                if (isSum(g[1]) && !g[1].equals(sum(part))) throw new IOException("fingerprint " + g[0]);
                                out.delete();
                                if (!part.renameTo(out)) throw new IOException("rename " + g[0]);
                                break;
                            } catch (Exception e) {
                                if (attempt >= 3) { fail.compareAndSet(null, g[0] + ": " + e.getMessage()); return; }
                                try { Thread.sleep(1000L * (attempt + 1)); } catch (InterruptedException ie) { return; }
                            }
                        }
                        int k = done.incrementAndGet();
                        ev.js("window.__nativeProgress && window.__nativeProgress(" + k + "," + n + "," + bytes.get() + ")");
                    });
                }
                pool.shutdown();
                pool.awaitTermination(30, TimeUnit.MINUTES);
                if (fail.get() != null) throw new IOException(fail.get());
                if (n == 0) ev.js("window.__nativeProgress && window.__nativeProgress(1,1,0)");
                JSONObject vj = new JSONObject();
                vj.put("v", version);
                vj.put("base", bundledV);
                vj.put("sums", newSums);
                vj.put("vsums", nv);
                writeFile(new File(tmp, "version.json"), vj.toString());
                new File(tmp, ".v").delete();
                synchronized (this) {
                    deleteAll(next);
                    if (!tmp.renameTo(next)) throw new IOException("stage");
                    writeFile(new File(next, ".ready"), version);
                }
                if (applyNow) {
                    if (applyStaged()) {
                        chooseSource();
                        ev.js("location.reload()");
                    } else throw new IOException("swap");
                } else {
                    ev.js("window.__nativeStaged && window.__nativeStaged('" + version.replaceAll("[^0-9A-Za-z.\\-]", "") + "')");
                }
            } catch (Exception e) {
                err = String.valueOf(e.getMessage());
            } finally {
                updating = false;
            }
            if (!err.isEmpty()) {
                String m = err.replaceAll("[^0-9A-Za-z ._:/\\-]", "");
                ev.js("window.__nativeUpdateFailed && window.__nativeUpdateFailed('" + m + "')");
            }
        }, "site-update").start();
    }

    /** The page asks to switch a waiting update in now. */
    boolean applyNow() {
        if (updating) return false;
        if (!applyStaged()) return false;
        chooseSource();
        return true;
    }

    String staged() {
        File ready = new File(next, ".ready");
        try { return ready.isFile() ? readFile(ready).trim() : ""; } catch (IOException e) { return ""; }
    }

    /* ---------- helpers ---------- */

    static boolean isSum(String h) {
        return h != null && h.matches("[0-9a-f]{12}");
    }

    static String sum(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-1");
        try (InputStream in = new FileInputStream(f)) {
            byte[] b = new byte[65536];
            int k;
            while ((k = in.read(b)) > 0) md.update(b, 0, k);
        }
        StringBuilder sb = new StringBuilder();
        for (byte x : md.digest()) sb.append(String.format(Locale.ROOT, "%02x", x));
        return sb.substring(0, 12);
    }

    static void fetchTo(String url, File out, AtomicLong count) throws IOException {
        File d = out.getParentFile();
        if (d != null) d.mkdirs();
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setUseCaches(false);
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setRequestProperty("Accept-Encoding", "identity");
        try {
            int code = c.getResponseCode();
            if (code != 200) throw new IOException("HTTP " + code);
            try (InputStream in = c.getInputStream(); OutputStream os = new FileOutputStream(out)) {
                byte[] b = new byte[65536];
                int k;
                while ((k = in.read(b)) > 0) { os.write(b, 0, k); if (count != null) count.addAndGet(k); }
            }
        } finally { c.disconnect(); }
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

    /** Compares versions like 2026.12.21-3 number by number. */
    static int compare(String a, String b) {
        if (b == null || b.isEmpty()) return a == null ? 0 : 1;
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

    static String readFile(File f) throws IOException {
        try (InputStream in = new FileInputStream(f)) { return readAll(in); }
    }

    static void writeFile(File f, String s) throws IOException {
        File d = f.getParentFile();
        if (d != null) d.mkdirs();
        File t = new File(f.getPath() + ".w");
        try (OutputStream os = new FileOutputStream(t)) { os.write(s.getBytes(StandardCharsets.UTF_8)); }
        f.delete();
        if (!t.renameTo(f)) throw new IOException("write " + f.getName());
    }

    static void copyFile(File from, File to) throws IOException {
        File d = to.getParentFile();
        if (d != null) d.mkdirs();
        try (InputStream in = new FileInputStream(from); OutputStream os = new FileOutputStream(to)) {
            byte[] b = new byte[65536];
            int k;
            while ((k = in.read(b)) > 0) os.write(b, 0, k);
        }
    }

    static void deleteAll(File f) {
        if (f == null || !f.exists()) return;
        File[] kids = f.listFiles();
        if (kids != null) for (File k : kids) deleteAll(k);
        f.delete();
    }
}
