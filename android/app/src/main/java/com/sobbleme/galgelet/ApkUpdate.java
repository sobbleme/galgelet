package com.sobbleme.galgelet;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Installs a newer build of the app from inside the app: downloads the APK (resuming a cut download), checks that it is
 * this app and newer, then hands it to Android's package installer, which shows its own "update this app?" screen.
 * Android also checks that the new APK is signed with the same key as the installed one, so a broken or foreign file
 * can never replace the app. The page hears window.__apkProgress(bytes, total), window.__apkNeedsPermission() and
 * window.__apkResult(status, message).
 */
final class ApkUpdate {
    static volatile boolean busy = false;

    private ApkUpdate() { }

    /** Android 8+: the user must allow this app to install apps, once. */
    static boolean allowed(Context c) {
        return Build.VERSION.SDK_INT < 26 || c.getPackageManager().canRequestPackageInstalls();
    }

    static boolean urlOk(String url) {
        if (url == null) return false;
        if (url.startsWith("https://github.com/sobbleme/galgelet/releases/")) return true;
        return BuildConfig.DEBUG && (url.startsWith("http://127.0.0.1:") || url.startsWith("http://localhost:"));
    }

    static void js(String code) {
        MainActivity m = MainActivity.current;
        if (m != null) m.js(code);
    }

    static void start(Activity a, String url) {
        if (!urlOk(url)) { js("window.__apkResult && window.__apkResult(-2,'url')"); return; }
        if (!allowed(a)) {
            js("window.__apkNeedsPermission && window.__apkNeedsPermission()");
            a.runOnUiThread(() -> {
                try {
                    a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + a.getPackageName())));
                } catch (Exception e) {
                    try { a.startActivity(new Intent(Settings.ACTION_SECURITY_SETTINGS)); } catch (Exception ignored) { }
                }
            });
            return;
        }
        if (busy) return;
        busy = true;
        final Context app = a.getApplicationContext();
        new Thread(() -> {
            try {
                File f = new File(app.getCacheDir(), "update.apk"), part = new File(app.getCacheDir(), "update.apk.part");
                f.delete();
                IOException last = null;
                for (int attempt = 0; attempt < 5; attempt++) {
                    try { download(url, part); last = null; break; } catch (IOException e) {
                        last = e;
                        try { Thread.sleep(1500L * (attempt + 1)); } catch (InterruptedException ie) { break; }
                    }
                }
                if (last != null) throw last;
                if (!part.renameTo(f)) throw new IOException("rename");
                PackageInfo pi = app.getPackageManager().getPackageArchiveInfo(f.getPath(), 0);
                if (pi == null) { f.delete(); throw new IOException("broken"); }
                if (!app.getPackageName().equals(pi.packageName)) { f.delete(); throw new IOException("other app"); }
                long vc = Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode;
                if (vc <= BuildConfig.VERSION_CODE) { f.delete(); js("window.__apkResult && window.__apkResult(-3,'same')"); busy = false; return; }
                install(app, f);
            } catch (Exception e) {
                busy = false;
                js("window.__apkResult && window.__apkResult(-1,'" + String.valueOf(e.getMessage()).replaceAll("[^0-9A-Za-z ._:\\-]", "") + "')");
            }
        }, "apk-update").start();
    }

    /** Downloads into part, continuing where an earlier try stopped when the server allows it. */
    static void download(String url, File part) throws IOException {
        long have = part.isFile() ? part.length() : 0;
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setInstanceFollowRedirects(true);
        c.setUseCaches(false);
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setRequestProperty("Accept-Encoding", "identity");
        if (have > 0) c.setRequestProperty("Range", "bytes=" + have + "-");
        try {
            int code = c.getResponseCode();
            boolean append = code == 206 && have > 0;
            if (code == 416 && have > 0) return; // already complete
            if (code != 200 && code != 206) throw new IOException("HTTP " + code);
            if (!append) have = 0;
            long len = c.getContentLengthLong(), total = len > 0 ? have + len : -1;
            try (InputStream in = c.getInputStream(); OutputStream os = new FileOutputStream(part, append)) {
                byte[] b = new byte[65536];
                int k;
                long got = have, told = 0;
                while ((k = in.read(b)) > 0) {
                    os.write(b, 0, k);
                    got += k;
                    if (got - told > 256 * 1024) { told = got; js("window.__apkProgress && window.__apkProgress(" + got + "," + total + ")"); }
                }
                js("window.__apkProgress && window.__apkProgress(" + got + "," + total + ")");
                if (total > 0 && got < total) throw new IOException("cut");
            }
        } finally { c.disconnect(); }
    }

    static void install(Context app, File f) throws IOException {
        PackageInstaller pkg = app.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams p = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        p.setAppPackageName(app.getPackageName());
        p.setSize(f.length());
        int id = pkg.createSession(p);
        try (PackageInstaller.Session s = pkg.openSession(id)) {
            try (InputStream in = new FileInputStream(f); OutputStream out = s.openWrite("galgelet.apk", 0, f.length())) {
                byte[] b = new byte[65536];
                int k;
                while ((k = in.read(b)) > 0) out.write(b, 0, k);
                s.fsync(out);
            }
            Intent i = new Intent(app, InstallReceiver.class).setAction(InstallReceiver.ACTION);
            int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            PendingIntent pi = PendingIntent.getBroadcast(app, 3, i, flags);
            s.commit(pi.getIntentSender());
        }
        js("window.__apkResult && window.__apkResult(-4,'confirm')");
    }
}
