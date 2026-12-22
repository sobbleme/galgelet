package com.sobbleme.galgelet;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

/** Android's answers about an app update started by ApkUpdate: show its confirm screen, then report the result. */
public class InstallReceiver extends BroadcastReceiver {
    static final String ACTION = "com.sobbleme.galgelet.INSTALL_RESULT";

    @Override
    public void onReceive(Context c, Intent i) {
        if (i == null || !ACTION.equals(i.getAction())) return;
        int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent confirm = i.getParcelableExtra(Intent.EXTRA_INTENT);
            if (confirm != null) {
                confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                try { c.startActivity(confirm); } catch (Exception e) { ApkUpdate.busy = false; ApkUpdate.js("window.__apkResult && window.__apkResult(-1,'confirm')"); }
            }
            return;
        }
        ApkUpdate.busy = false;
        String msg = String.valueOf(i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE)).replaceAll("[^0-9A-Za-z ._:\\-]", "");
        if (msg.length() > 120) msg = msg.substring(0, 120);
        ApkUpdate.js("window.__apkResult && window.__apkResult(" + st + ",'" + msg + "')");
    }
}
