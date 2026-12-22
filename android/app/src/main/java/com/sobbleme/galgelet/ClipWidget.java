package com.sobbleme.galgelet;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import org.json.JSONObject;

/** Home-screen widget: the streak, today's goal and the clip of the day. A tap opens that clip. */
public class ClipWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        RemoteViews v = views(c);
        for (int id : ids) m.updateAppWidget(id, v);
    }

    static RemoteViews views(Context c) {
        JSONObject w = Reminders.widgetData(c);
        boolean today = Reminders.day(0).equals(w.optString("date", ""));
        boolean fresh = today || Reminders.day(-1).equals(w.optString("date", ""));
        int streak = fresh ? w.optInt("streak", 0) : 0;
        int n = today ? w.optInt("today", 0) : 0, goal = Math.max(1, w.optInt("goal", 3));
        String title = today ? w.optString("title", "") : "";
        String sub = today ? w.optString("sub", "") : "";
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
        v.setTextViewText(R.id.w_streak, "🔥 " + streak);
        v.setTextViewText(R.id.w_goal, "היום " + Math.min(n, goal) + "/" + goal + (n >= goal ? " ✓" : ""));
        v.setTextViewText(R.id.w_title, title.isEmpty() ? "הסרטון של היום מחכה" : title);
        v.setTextViewText(R.id.w_sub, sub.isEmpty() ? "פותחים את גלגלת" : "הסרטון של היום · " + sub);
        Intent open = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        String clip = today ? w.optString("clip", "") : "";
        if (!clip.isEmpty()) open.putExtra("clip", clip);
        v.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(c, 3, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        return v;
    }

    static void refresh(Context c) {
        try {
            AppWidgetManager m = AppWidgetManager.getInstance(c);
            int[] ids = m.getAppWidgetIds(new ComponentName(c, ClipWidget.class));
            if (ids != null && ids.length > 0) {
                RemoteViews v = views(c);
                for (int id : ids) m.updateAppWidget(id, v);
            }
        } catch (Exception ignored) { }
    }
}
