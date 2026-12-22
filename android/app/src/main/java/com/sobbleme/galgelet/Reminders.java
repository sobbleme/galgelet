package com.sobbleme.galgelet;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/** The daily reminder: one inexact alarm a day; it only shows a notification if today's goal is not met yet. */
final class Reminders {
    static final String PREFS = "galgelet";
    static final String CHANNEL = "remind";
    static final String ACTION = "com.sobbleme.galgelet.REMIND";

    private Reminders() { }

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /** What the page last told us (streak, today's count, clip of the day), or an empty object. */
    static JSONObject widgetData(Context c) {
        try { return new JSONObject(prefs(c).getString("widget", "{}")); } catch (Exception e) { return new JSONObject(); }
    }

    static String day(int offset) {
        Calendar t = Calendar.getInstance();
        t.add(Calendar.DAY_OF_YEAR, offset);
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(t.getTime());
    }

    static void schedule(Context c) {
        SharedPreferences p = prefs(c);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ACTION);
        PendingIntent pi = PendingIntent.getBroadcast(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.cancel(pi);
        if (!p.getBoolean("remOn", false)) return;
        Calendar t = Calendar.getInstance();
        t.set(Calendar.HOUR_OF_DAY, p.getInt("remH", 18));
        t.set(Calendar.MINUTE, p.getInt("remM", 0));
        t.set(Calendar.SECOND, 0);
        t.set(Calendar.MILLISECOND, 0);
        if (t.getTimeInMillis() <= System.currentTimeMillis() + 30000) t.add(Calendar.DAY_OF_YEAR, 1);
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t.getTimeInMillis(), pi);
    }

    static void remindNow(Context c) {
        JSONObject w = widgetData(c);
        String date = w.optString("date", "");
        if (day(0).equals(date) && w.optBoolean("done", false)) return; // goal met today: no nagging
        String text = (day(0).equals(date) || day(-1).equals(date)) ? w.optString("remind", "") : "";
        if (text.isEmpty()) text = "🎬 כמה סרטונים קצרים היום? גלגלת מחכה לך";
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(CHANNEL, "תזכורת יומית", NotificationManager.IMPORTANCE_DEFAULT));
        }
        Intent open = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        String clip = day(0).equals(date) ? w.optString("clip", "") : "";
        if (!clip.isEmpty()) open.putExtra("clip", clip);
        PendingIntent pi = PendingIntent.getActivity(c, 2, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CHANNEL) : new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_stat)
                .setContentTitle("גלגלת")
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setColor(0xFFA8231B)
                .setContentIntent(pi)
                .setAutoCancel(true)
                .setWhen(new Date().getTime())
                .setShowWhen(true);
        try { nm.notify(1, b.build()); } catch (SecurityException ignored) { } // notifications not allowed
    }
}
