package com.uprising.catchcat;

import android.content.SharedPreferences;
import android.os.Build;
import android.os.Bundle;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import android.webkit.WebViewRenderProcess;
import android.webkit.WebViewRenderProcessClient;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

/*
 * v11.13
 * 1) 웹뷰 프로세스가 죽으면(메모리 부족·충돌) 앱을 끄지 않고 화면을 다시 만들어 게임을 다시 불러옴.
 * 2) 웹뷰가 터치에 10초 넘게 답하지 않으면(완전히 굳음) 그 프로세스를 끝내 1)로 되살림 (안드로이드 10 이상).
 * 까닭은 다음 화면이 뜰 때 게임의 오류 기록으로 넘겨 줌.
 */
public class MainActivity extends BridgeActivity {
    private static final String PREF = "cc_native";
    private int stuck = 0;

    private void note(String msg) {
        try {
            getSharedPreferences(PREF, MODE_PRIVATE).edit().putString("gone", msg).commit();
        } catch (Throwable ignored) {}
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            bridge.addWebViewListener(new WebViewListener() {
                @Override
                public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                    boolean crashed = Build.VERSION.SDK_INT >= 26 && detail != null && detail.didCrash();
                    Runtime rt = Runtime.getRuntime();
                    note((stuck >= 2 ? "RENDERER HUNG (restarted)" : crashed ? "RENDERER CRASHED" : "RENDERER KILLED (low memory)")
                            + " javaMB=" + ((rt.totalMemory() - rt.freeMemory()) / 1048576) + "/" + (rt.maxMemory() / 1048576));
                    runOnUiThread(() -> {
                        try { recreate(); } catch (Throwable t) { finish(); }
                    });
                    return true;
                }

                @Override
                public void onPageLoaded(WebView webView) {
                    try {
                        SharedPreferences p = getSharedPreferences(PREF, MODE_PRIVATE);
                        String msg = p.getString("gone", null);
                        if (msg == null) return;
                        p.edit().remove("gone").apply();
                        webView.evaluateJavascript("setTimeout(function(){try{window.__wcNative&&window.__wcNative("
                                + org.json.JSONObject.quote(msg) + ");}catch(e){}},1500);", null);
                    } catch (Throwable ignored) {}
                }
            });
            if (Build.VERSION.SDK_INT >= 29) {
                bridge.getWebView().setWebViewRenderProcessClient(new WebViewRenderProcessClient() {
                    @Override
                    public void onRenderProcessUnresponsive(WebView view, WebViewRenderProcess renderer) {
                        stuck++; // 5초마다 불림
                        if (stuck >= 2 && renderer != null) renderer.terminate();
                    }

                    @Override
                    public void onRenderProcessResponsive(WebView view, WebViewRenderProcess renderer) {
                        stuck = 0;
                    }
                });
            }
        } catch (Throwable ignored) {}
    }
}
