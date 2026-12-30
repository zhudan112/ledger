package io.github.zhudan112.ledger;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * 猪蛋记账 安卓壳 v1.3.0：自建 WebView 壳（不再依赖 Chrome TWA）。
 *  - 状态栏 / 导航栏透明：网页背景铺到屏幕最顶、最底，图标深浅由网页换肤时通过
 *    window.ZDShell.setTheme(dark, bg) 通知
 *  - 安全区由本类量出后经 window.ZD_SET_INSETS(topCss, bottomCss) 注入网页
 *  - 崩溃落盘 last_crash.txt，下次启动弹窗（可复制）+ ?crash= 带给网页
 *  - 桥接：ZDShell.copy / getClipboard / saveFile(下载到「下载」目录) / setTheme
 */
public class MainActivity extends AppCompatActivity {

    private static final String HOME_URL = "https://zhudan112.github.io/ledger/";
    private static final String HOST = "zhudan112.github.io";
    private static final String SAFE_PATH_PREFIX = "/ledger";
    private static final String CRASH_FILE = "last_crash.txt";
    private static final int REQ_FILE = 1001;

    private WebView mWeb;
    private ValueCallback<Uri[]> mFileCallback;
    private String mPendingCrash = null;
    private float mLastTop = -1f;
    private float mLastBot = -1f;

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        installCrashHandler();
        try {
            super.onCreate(savedInstanceState);
            setupEdgeToEdge();
            setupWebView();
        } catch (Throwable t) {
            recordCrash("onCreate", stackOf(t));
            try {
                android.widget.TextView tv = new android.widget.TextView(this);
                tv.setPadding(48, 72, 48, 48);
                tv.setText("启动失败：\n\n" + stackOf(t));
                setContentView(tv);
            } catch (Throwable ignored) {
            }
            return;
        }

        String crash = readCrash(this);
        if (crash != null && crash.length() > 0) {
            mPendingCrash = summarize(crash);
            try {
                String msg = crash.length() > 1800 ? crash.substring(0, 1800) + "\n…" : crash;
                new AlertDialog.Builder(this)
                        .setTitle("上次运行出现异常")
                        .setMessage(msg)
                        .setPositiveButton("复制并继续", (d, w) -> {
                            copyToClipboard(crash);
                            clearCrash(this);
                            loadStartUrl();
                        })
                        .setNegativeButton("继续", (d, w) -> {
                            clearCrash(this);
                            loadStartUrl();
                        })
                        .setOnCancelListener(d -> {
                            clearCrash(this);
                            loadStartUrl();
                        })
                        .show();
                return;
            } catch (Throwable t) {
                clearCrash(this);
            }
        }
        loadStartUrl();
    }

    private void setupEdgeToEdge() {
        Window w = getWindow();
        WindowCompat.setDecorFitsSystemWindows(w, false);
        w.setStatusBarColor(Color.TRANSPARENT);
        w.setNavigationBarColor(Color.TRANSPARENT);
        w.setBackgroundDrawable(new ColorDrawable(0xFFEEF2FF));
        WindowInsetsControllerCompat ic = WindowCompat.getInsetsController(w, w.getDecorView());
        ic.setAppearanceLightStatusBars(true);
        ic.setAppearanceLightNavigationBars(true);
        if (Build.VERSION.SDK_INT >= 29) {
            w.setStatusBarContrastEnforced(false);
            w.setNavigationBarContrastEnforced(false);
        }
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = w.getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            w.setAttributes(lp);
        }
    }

    private void setupWebView() {
        mWeb = new WebView(this);
        mWeb.setBackgroundColor(0xFFEEF2FF);
        setContentView(mWeb);
        WebSettings s = mWeb.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setAllowFileAccess(false);
        // 文件选择（导入 JSON/CSV）返回的是 content:// URI，需要允许 content 访问
        s.setAllowContentAccess(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setTextZoom(100);
        try {
            if (Build.VERSION.SDK_INT >= 33) s.setAlgorithmicDarkeningAllowed(false);
        } catch (Throwable ignored) {
        }
        try {
            s.setUserAgentString(s.getUserAgentString() + " ZhudanShell/" + shellVersion());
        } catch (Throwable ignored) {
        }
        mWeb.setOverScrollMode(View.OVER_SCROLL_NEVER);
        mWeb.setVerticalScrollBarEnabled(false);
        mWeb.setHorizontalScrollBarEnabled(false);
        mWeb.addJavascriptInterface(new Bridge(), "ZDShell");
        mWeb.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handleNav(request != null ? request.getUrl() : null);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleNav(Uri.parse(url));
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                // 页面加载完成后补推一次安全区（防首次 evaluate 丢失）
                mLastTop = -1f;
                mLastBot = -1f;
                try {
                    ViewCompat.requestApplyInsets(view);
                } catch (Throwable ignored) {
                }
            }
        });
        mWeb.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback,
                    FileChooserParams params) {
                if (mFileCallback != null) {
                    try {
                        mFileCallback.onReceiveValue(null);
                    } catch (Throwable ignored) {
                    }
                }
                mFileCallback = filePathCallback;
                try {
                    Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType("*/*");
                    startActivityForResult(Intent.createChooser(i, "选择文件"), REQ_FILE);
                    return true;
                } catch (Throwable t) {
                    mFileCallback = null;
                    return false;
                }
            }
        });
        ViewCompat.setOnApplyWindowInsetsListener(mWeb, (v, insets) -> {
            int top = insets.getInsets(WindowInsetsCompat.Type.statusBars()
                    | WindowInsetsCompat.Type.displayCutout()).top;
            int bottom = insets.getInsets(WindowInsetsCompat.Type.navigationBars()
                    | WindowInsetsCompat.Type.displayCutout()).bottom;
            int ime = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom;
            float d = getResources().getDisplayMetrics().density;
            if (d <= 0f) d = 1f;
            pushInsets(top / d, bottom / d);
            int pad = Math.max(0, ime);
            if (v.getPaddingBottom() != pad) v.setPadding(0, 0, 0, pad);
            return WindowInsetsCompat.CONSUMED;
        });
    }

    private void pushInsets(float topCss, float botCss) {
        if (mWeb == null) return;
        if (Math.abs(topCss - mLastTop) < 0.5f && Math.abs(botCss - mLastBot) < 0.5f) return;
        mLastTop = topCss;
        mLastBot = botCss;
        try {
            String js = "window.ZD_SET_INSETS&&window.ZD_SET_INSETS("
                    + trimNum(topCss) + "," + trimNum(botCss) + ");";
            mWeb.evaluateJavascript(js, null);
        } catch (Throwable ignored) {
        }
    }

    private static String trimNum(float f) {
        return (f == Math.round(f)) ? String.valueOf(Math.round(f)) : String.valueOf(f);
    }

    private boolean handleNav(@Nullable Uri u) {
        if (u == null) return false;
        try {
            String scheme = u.getScheme() == null ? "" : u.getScheme().toLowerCase(Locale.US);
            if ("https".equals(scheme) && HOST.equalsIgnoreCase(u.getHost())
                    && u.getPath() != null && u.getPath().startsWith(SAFE_PATH_PREFIX)) {
                return false;
            }
        } catch (Throwable ignored) {
        }
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, u);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Throwable t) {
            toast("没有可打开该链接的应用");
        }
        return true;
    }

    private void loadStartUrl() {
        String start = HOME_URL;
        try {
            Uri data = getIntent() != null ? getIntent().getData() : null;
            if (data != null && "https".equalsIgnoreCase(data.getScheme())
                    && HOST.equalsIgnoreCase(data.getHost())
                    && data.getPath() != null && data.getPath().startsWith(SAFE_PATH_PREFIX)) {
                start = data.toString();
            }
        } catch (Throwable ignored) {
        }
        try {
            Uri.Builder b = Uri.parse(start).buildUpon();
            b.appendQueryParameter("shell", shellVersion());
            if (mPendingCrash != null && mPendingCrash.length() > 0) {
                b.appendQueryParameter("crash", mPendingCrash);
            }
            start = b.build().toString();
        } catch (Throwable ignored) {
        }
        try {
            if (mWeb != null) mWeb.loadUrl(start);
        } catch (Throwable t) {
            recordCrash("loadUrl", stackOf(t));
        }
    }

    private String shellVersion() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (Throwable t) {
            return "1.3.0";
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        try {
            setIntent(intent);
            Uri data = intent != null ? intent.getData() : null;
            if (data != null && "https".equalsIgnoreCase(data.getScheme())
                    && HOST.equalsIgnoreCase(data.getHost())
                    && data.getPath() != null && data.getPath().startsWith(SAFE_PATH_PREFIX)
                    && mWeb != null) {
                Uri.Builder b = data.buildUpon();
                b.appendQueryParameter("shell", shellVersion());
                mWeb.loadUrl(b.build().toString());
            }
        } catch (Throwable ignored) {
        }
    }

    @Override
    public void onBackPressed() {
        try {
            if (mWeb != null && mWeb.canGoBack()) {
                mWeb.goBack();
                return;
            }
        } catch (Throwable ignored) {
        }
        super.onBackPressed();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, @Nullable Intent data) {
        if (requestCode == REQ_FILE) {
            if (mFileCallback != null) {
                Uri[] result = null;
                try {
                    if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                        result = new Uri[]{ data.getData() };
                    }
                } catch (Throwable ignored) {
                }
                try {
                    mFileCallback.onReceiveValue(result);
                } catch (Throwable ignored) {
                }
                mFileCallback = null;
            }
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    /** 网页通过 window.ZDShell 调用 */
    private class Bridge {
        @JavascriptInterface
        public void setTheme(final int dark, final String bg) {
            runOnUiThread(() -> {
                try {
                    int color = 0xFFEEF2FF;
                    try {
                        if (bg != null && !bg.isEmpty()) color = Color.parseColor(bg.trim());
                    } catch (Throwable ignored) {
                    }
                    if (mWeb != null) mWeb.setBackgroundColor(color);
                    Window w = getWindow();
                    w.setBackgroundDrawable(new ColorDrawable(color));
                    WindowInsetsControllerCompat ic = WindowCompat.getInsetsController(w, w.getDecorView());
                    boolean light = (dark == 0);
                    ic.setAppearanceLightStatusBars(light);
                    ic.setAppearanceLightNavigationBars(light);
                } catch (Throwable ignored) {
                }
            });
        }

        @JavascriptInterface
        public void copy(final String text) {
            runOnUiThread(() -> {
                try {
                    ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                    if (cm != null) {
                        cm.setPrimaryClip(ClipData.newPlainText("zhudan", text == null ? "" : text));
                        toast("已复制");
                    }
                } catch (Throwable ignored) {
                }
            });
        }

        @JavascriptInterface
        public String getClipboard() {
            final String[] out = new String[]{ "" };
            try {
                final CountDownLatch latch = new CountDownLatch(1);
                runOnUiThread(() -> {
                    try {
                        ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                        if (cm != null && cm.hasPrimaryClip() && cm.getPrimaryClip() != null
                                && cm.getPrimaryClip().getItemCount() > 0) {
                            CharSequence cs = cm.getPrimaryClip().getItemAt(0)
                                    .coerceToText(getApplicationContext());
                            if (cs != null) out[0] = cs.toString();
                        }
                    } catch (Throwable ignored) {
                    }
                    latch.countDown();
                });
                latch.await(400, TimeUnit.MILLISECONDS);
            } catch (Throwable ignored) {
            }
            return out[0];
        }

        @JavascriptInterface
        public void saveFile(final String name, final String mime, final String base64) {
            boolean ok = false;
            try {
                ok = saveBase64(name, mime, base64);
            } catch (Throwable ignored) {
            }
            final boolean done = ok;
            final String fname = (name == null || name.isEmpty()) ? "zhudan.dat" : name;
            runOnUiThread(() -> toast(done ? ("已保存到「下载」：" + fname) : "保存失败，请改用「复制备份」"));
        }
    }

    private boolean saveBase64(String name, String mime, String base64) {
        try {
            if (base64 == null || base64.isEmpty()) return false;
            String safe = (name == null || name.trim().isEmpty())
                    ? ("zhudan-" + System.currentTimeMillis() + ".dat")
                    : name.trim().replaceAll("[\\\\/:*?\"<>|]", "_");
            String type = (mime == null || mime.trim().isEmpty()) ? "application/octet-stream" : mime.trim();
            byte[] data = Base64.decode(base64, Base64.DEFAULT);
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues cv = new ContentValues();
                cv.put(MediaStore.MediaColumns.DISPLAY_NAME, safe);
                cv.put(MediaStore.MediaColumns.MIME_TYPE, type);
                cv.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                if (uri == null) return false;
                OutputStream os = getContentResolver().openOutputStream(uri);
                if (os == null) return false;
                os.write(data);
                os.flush();
                os.close();
                return true;
            } else {
                File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                if (dir == null) dir = getFilesDir();
                File f = new File(dir, safe);
                FileOutputStream fos = new FileOutputStream(f);
                fos.write(data);
                fos.flush();
                fos.close();
                return true;
            }
        } catch (Throwable t) {
            return false;
        }
    }

    private void copyToClipboard(String text) {
        try {
            ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (cm != null) {
                cm.setPrimaryClip(ClipData.newPlainText("zhudan_crash", text));
                toast("已复制，可直接粘贴发我");
            }
        } catch (Throwable ignored) {
        }
    }

    private void toast(final String msg) {
        try {
            Toast.makeText(getApplicationContext(), msg, Toast.LENGTH_SHORT).show();
        } catch (Throwable ignored) {
        }
    }

    private void installCrashHandler() {
        final Thread.UncaughtExceptionHandler prev = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler(new Thread.UncaughtExceptionHandler() {
            @Override
            public void uncaughtException(Thread thread, Throwable ex) {
                try {
                    recordCrash("uncaught", stackOf(ex));
                } catch (Throwable ignored) {
                }
                if (prev != null) {
                    prev.uncaughtException(thread, ex);
                } else {
                    try {
                        android.os.Process.killProcess(android.os.Process.myPid());
                    } catch (Throwable ignored) {
                    }
                    System.exit(1);
                }
            }
        });
    }

    private void recordCrash(String tag, String body) {
        try {
            File f = new File(getFilesDir(), CRASH_FILE);
            FileOutputStream fos = new FileOutputStream(f, false);
            String stamp = new SimpleDateFormat("MM-dd HH:mm:ss", Locale.US).format(new Date());
            fos.write((stamp + " [" + tag + "] " + body).getBytes("UTF-8"));
            fos.close();
        } catch (Throwable ignored) {
        }
    }

    private static String stackOf(Throwable t) {
        try {
            StringWriter sw = new StringWriter();
            t.printStackTrace(new PrintWriter(sw));
            String s = sw.toString();
            return s.length() > 3500 ? s.substring(0, 3500) : s;
        } catch (Throwable e) {
            return String.valueOf(t);
        }
    }

    private static String summarize(String crash) {
        try {
            String s = crash.replaceAll("\\s+", " ").trim();
            return s.length() > 240 ? s.substring(0, 240) + "…" : s;
        } catch (Throwable t) {
            return "";
        }
    }

    private static String readCrash(Context ctx) {
        try {
            File f = new File(ctx.getFilesDir(), CRASH_FILE);
            if (!f.exists()) return null;
            long len = Math.min(f.length(), 3500L);
            byte[] buf = new byte[(int) len];
            FileInputStream in = new FileInputStream(f);
            int n = in.read(buf);
            in.close();
            if (n <= 0) return null;
            return new String(buf, 0, n, "UTF-8").trim();
        } catch (Throwable t) {
            return null;
        }
    }

    private static void clearCrash(Context ctx) {
        try {
            File f = new File(ctx.getFilesDir(), CRASH_FILE);
            if (f.exists()) f.delete();
        } catch (Throwable ignored) {
        }
    }
}
