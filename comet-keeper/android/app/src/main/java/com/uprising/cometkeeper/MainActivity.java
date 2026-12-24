package com.uprising.cometkeeper;

import android.content.SharedPreferences;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;
import java.util.Locale;

/*
 * v1.8.6: 게임 화면을 그리는 웹뷰 프로세스가 죽어도(메모리 부족·충돌) 앱 전체가 꺼지지 않게 함.
 * 기본 동작은 앱 종료(튕김)였음 → 이제 기록을 남기고 화면을 다시 만들어 게임을 다시 불러옴.
 * 다음 화면이 뜨면 기록을 게임 쪽 ERROR LOG로 넘겨 줌.
 */
public class MainActivity extends BridgeActivity {
    private static final String PREF = "ck_native";

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            bridge.addWebViewListener(new WebViewListener() {
                @Override
                public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                    try {
                        boolean crashed = Build.VERSION.SDK_INT >= 26 && detail != null && detail.didCrash();
                        int prio = Build.VERSION.SDK_INT >= 26 && detail != null ? detail.rendererPriorityAtExit() : -1;
                        Runtime rt = Runtime.getRuntime();
                        String msg = (crashed ? "RENDERER CRASHED" : "RENDERER KILLED (low memory)")
                                + " prio=" + prio
                                + " javaMB=" + ((rt.totalMemory() - rt.freeMemory()) / 1048576) + "/" + (rt.maxMemory() / 1048576)
                                + " t=" + System.currentTimeMillis();
                        getSharedPreferences(PREF, MODE_PRIVATE).edit().putString("gone", msg).apply();
                    } catch (Throwable ignored) {}
                    try {
                        runOnUiThread(() -> {
                            try { recreate(); } catch (Throwable t) { finish(); }
                        });
                    } catch (Throwable ignored) {}
                    return true; // 앱을 끄지 않고 우리가 처리함
                }

                @Override
                public void onPageLoaded(WebView webView) {
                    sendInsets();
                    try {
                        SharedPreferences p = getSharedPreferences(PREF, MODE_PRIVATE);
                        String msg = p.getString("gone", null);
                        if (msg != null) {
                            p.edit().remove("gone").apply();
                            String js = "setTimeout(function(){try{window.__ckNative&&window.__ckNative(" + org.json.JSONObject.quote(msg) + ");}catch(e){}},800);";
                            webView.evaluateJavascript(js, null);
                        }
                    } catch (Throwable ignored) {}
                }
            });
            bridge.getWebView().addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> v.post(this::sendInsets));
        } catch (Throwable ignored) {}
    }

    @Override
    public void onResume() {
        super.onResume();
        try { getWindow().getDecorView().post(this::sendInsets); } catch (Throwable ignored) {}
    }

    /*
     * v1.10.3: 안드로이드 15부터 화면이 상태바(시계·배터리) 밑까지 펼쳐져 오른쪽 위 닫기 단추가 가려짐.
     * 웹뷰가 상태바·내비게이션 바와 실제로 겹치는 높이만 게임에 넘겨 여백을 주게 함(겹치지 않으면 0).
     */
    private void sendInsets() {
        try {
            WebView web = bridge == null ? null : bridge.getWebView();
            View decor = getWindow().getDecorView();
            WindowInsetsCompat wi = ViewCompat.getRootWindowInsets(decor);
            if (web == null || wi == null || web.getHeight() == 0) return;
            Insets in = wi.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            int[] pos = new int[2];
            web.getLocationInWindow(pos);
            float d = getResources().getDisplayMetrics().density;
            float top = Math.max(0, in.top - pos[1]) / d;
            float bottom = Math.max(0, in.bottom - (decor.getHeight() - pos[1] - web.getHeight())) / d;
            web.evaluateJavascript(String.format(Locale.US, "window.__ckInsets&&window.__ckInsets(%.1f,%.1f);", top, bottom), null);
        } catch (Throwable ignored) {}
    }
}
