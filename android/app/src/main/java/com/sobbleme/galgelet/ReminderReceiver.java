package com.sobbleme.galgelet;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Fires once a day at the chosen time; also puts the alarm back after a reboot or an app update. */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String a = i == null ? null : i.getAction();
        if (Reminders.ACTION.equals(a)) Reminders.remindNow(c);
        Reminders.schedule(c);
        ClipWidget.refresh(c);
    }
}
