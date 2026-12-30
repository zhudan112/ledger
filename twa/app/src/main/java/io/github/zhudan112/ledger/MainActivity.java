package io.github.zhudan112.ledger;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.widget.Toast;

import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;

import com.google.androidbrowserhelper.trusted.LauncherActivity;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * 猪蛋记账 TWA 启动壳（v1.2.0 起）：
 *  - 捕获本进程所有未处理异常，写入 last_crash.txt；下次启动弹窗展示 + 复制，
 *    并把摘要通过 URL 参数 ?crash= 交给网页（网页「我的」页也会显示，方便截图反馈）
 *  - TWA 启动抛异常 / 9 秒未唤起浏览器 → 自动用系统浏览器打开站点，避免“闪一下回桌面”
 *  - 启动 URL 追加 ?shell=<versionName>，网页据此对比 shell-version.json 提示壳更新
 */
public class MainActivity extends LauncherActivity {

    private static final String CRASH_FILE = "last_crash.txt";
    private static final String HOME_URL = "https://zhudan112.github.io/ledger/";
    private static final long WATCHDOG_MS = 9000L;

    private String mPendingCrash = null;
    private boolean mLaunchRequested = false;

    @Override
    protected boolean shouldLaunchImmediately() {
        // 由本类读完崩溃记录 / 弹窗之后再启动
        return false;
    }

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        installCrashHandler();
        try {
            super.onCreate(savedInstanceState);
        } catch (Throwable t) {
            recordCrash("onCreate", stackOf(t));
            openInBrowser();
            return;
        }
        if (isFinishing() || isDestroyed()) return;

        String crash = readCrash(this);
        if (crash != null && crash.length() > 0) {
            mPendingCrash = summarize(crash);
            try {
                String msg = crash.length() > 1800 ? crash.substring(0, 1800) + "\n…" : crash;
                new AlertDialog.Builder(this)
                        .setTitle("上次启动出现异常")
                        .setMessage(msg)
                        .setPositiveButton("复制并继续", (d, w) -> {
                            copyToClipboard(crash);
                            clearCrash(this);
                            startTwaSafely();
                        })
                        .setNegativeButton("继续", (d, w) -> {
                            clearCrash(this);
                            startTwaSafely();
                        })
                        .setOnCancelListener(d -> {
                            clearCrash(this);
                            startTwaSafely();
                        })
                        .show();
                return;
            } catch (Throwable t) {
                clearCrash(this);
            }
        }
        startTwaSafely();
    }

    private void startTwaSafely() {
        if (mLaunchRequested) return;
        mLaunchRequested = true;
        try {
            launchTwa();
        } catch (Throwable t) {
            recordCrash("launchTwa", stackOf(t));
            openInBrowser();
            return;
        }
        try {
            new Handler(Looper.getMainLooper()).postDelayed(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (!isFinishing() && !isDestroyed()) {
                            recordCrash("watchdog",
                                    "TWA launch did not complete within " + WATCHDOG_MS + "ms");
                            openInBrowser();
                        }
                    } catch (Throwable ignored) {
                    }
                }
            }, WATCHDOG_MS);
        } catch (Throwable ignored) {
        }
    }

    @Override
    protected Uri getLaunchingUrl() {
        Uri base = super.getLaunchingUrl();
        if (base == null) return null;
        try {
            Uri.Builder b = base.buildUpon();
            b.appendQueryParameter("shell", shellVersion());
            if (mPendingCrash != null && mPendingCrash.length() > 0) {
                b.appendQueryParameter("crash", mPendingCrash);
            }
            return b.build();
        } catch (Throwable t) {
            return base;
        }
    }

    private String shellVersion() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (Throwable t) {
            return "1.2.0";
        }
    }

    private void openInBrowser() {
        boolean ok = false;
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(HOME_URL));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            ok = true;
        } catch (Throwable t) {
            recordCrash("openInBrowser", stackOf(t));
        }
        if (!ok) {
            try {
                Toast.makeText(getApplicationContext(),
                        "无法打开浏览器，请手动访问 " + HOME_URL, Toast.LENGTH_LONG).show();
            } catch (Throwable ignored) {
            }
        }
        try {
            finish();
        } catch (Throwable ignored) {
        }
    }

    private void copyToClipboard(String text) {
        try {
            android.content.ClipboardManager cm =
                    (android.content.ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (cm != null) {
                cm.setPrimaryClip(android.content.ClipData.newPlainText("zhudan_crash", text));
                Toast.makeText(this, "已复制，可直接粘贴发我", Toast.LENGTH_SHORT).show();
            }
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
