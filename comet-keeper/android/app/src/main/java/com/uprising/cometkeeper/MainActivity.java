package com.uprising.cometkeeper;

import android.content.SharedPreferences;
import android.os.Build;
import android.os.Bundle;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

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
        } catch (Throwable ignored) {}
    }
}
