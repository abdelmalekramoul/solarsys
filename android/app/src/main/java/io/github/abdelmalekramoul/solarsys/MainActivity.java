package io.github.abdelmalekramoul.solarsys;

import android.app.AlertDialog;
import android.app.NativeActivity;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.DisplayCutout;
import android.view.View;
import android.view.WindowManager;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.ByteBuffer;

/** The window. The game itself is C++ (folder cpp); this class only does what Android offers to Java alone. */
public class MainActivity extends NativeActivity {
    static {
        System.loadLibrary("solarsys");
    }

    private static MainActivity me;

    static native void hole(int left, int top, int right, int bottom);

    @Override
    protected void onCreate(Bundle state) {
        me = this;
        WindowManager.LayoutParams p = getWindow().getAttributes();
        if (Build.VERSION.SDK_INT >= 28) p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        getWindow().setAttributes(p);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        super.onCreate(state);
        fullScreen();
        getWindow().getDecorView().setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 28) {
                DisplayCutout c = insets.getDisplayCutout();
                if (c != null) hole(c.getSafeInsetLeft(), c.getSafeInsetTop(), c.getSafeInsetRight(), c.getSafeInsetBottom());
                else hole(0, 0, 0, 0);
            }
            return insets;
        });
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) fullScreen();
    }

    @Override
    protected void onDestroy() {
        if (me == this) me = null;
        super.onDestroy();
    }

    @SuppressWarnings("deprecation") // works on every version from 8 on
    private void fullScreen() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    // ---- called from C++, on any thread --------------------------------------------------------

    /** Reads a webp, png or jpeg picture, halved until it is no wider than `most` (0: any width). */
    static Bitmap decode(ByteBuffer data, int most) {
        byte[] b = new byte[data.remaining()];
        data.get(b);
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inJustDecodeBounds = true;
        BitmapFactory.decodeByteArray(b, 0, b.length, o);
        o.inJustDecodeBounds = false;
        o.inSampleSize = 1;
        while (most > 0 && o.outWidth / o.inSampleSize > most) o.inSampleSize *= 2;
        o.inPreferredConfig = Bitmap.Config.ARGB_8888;
        o.inPremultiplied = false;
        o.inScaled = false;
        return BitmapFactory.decodeByteArray(b, 0, b.length, o);
    }

    static byte[] http(String address, int[] code) {
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL(address).openConnection();
            c.setConnectTimeout(8000);
            c.setReadTimeout(15000);
            code[0] = c.getResponseCode();
            if (code[0] != 200) return null;
            try (InputStream in = c.getInputStream()) {
                ByteArrayOutputStream out = new ByteArrayOutputStream(65536);
                byte[] b = new byte[16384];
                for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
                return out.toByteArray();
            }
        } catch (Exception e) {
            code[0] = 0;
            return null;
        } finally {
            if (c != null) c.disconnect();
        }
    }

    static void buzz(int ms) {
        MainActivity a = me;
        if (a == null) return;
        Vibrator v = (Vibrator) a.getSystemService(Context.VIBRATOR_SERVICE);
        if (v != null && v.hasVibrator()) v.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
    }

    /** Says why the game cannot run, and closes it. */
    static void fail(String why) {
        MainActivity a = me;
        if (a == null) return;
        a.runOnUiThread(() -> new AlertDialog.Builder(a).setTitle(R.string.app_name).setMessage(why).setPositiveButton(android.R.string.ok, (d, w) -> a.finish()).setCancelable(false).show());
    }
}
