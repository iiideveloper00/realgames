# 每次打包前把 Android 專案調成遊戲需要的樣子：橫向、全螢幕、圖示。可以重複執行。
import os, re
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = R + '/android/app/src/main/'
p = A + 'AndroidManifest.xml'; s = open(p, encoding='utf8').read()
if 'sensorLandscape' not in s: s = s.replace('android:launchMode="singleTask"', 'android:launchMode="singleTask"\n            android:screenOrientation="sensorLandscape"'); open(p, 'w', encoding='utf8').write(s)
p = A + 'java/tw/ayan/deepsea/MainActivity.java'
open(p, 'w', encoding='utf8').write('''package tw.ayan.deepsea;

import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) { WindowManager.LayoutParams a = getWindow().getAttributes(); a.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES; getWindow().setAttributes(a); }
        // 遊戲只畫 60 格：高刷新率螢幕也請系統用 60 Hz，少發熱
        WindowManager.LayoutParams w = getWindow().getAttributes(); w.preferredRefreshRate = 60f; getWindow().setAttributes(w);
        // 支援的手機改用「持久效能」：不衝最高頻，久玩也不會越來越慢
        if (Build.VERSION.SDK_INT >= 24) { PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE); if (pm != null && pm.isSustainedPerformanceModeSupported()) getWindow().setSustainedPerformanceMode(true); }
        getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false);
        immersive();
    }
    @Override
    public void onWindowFocusChanged(boolean on) { super.onWindowFocusChanged(on); if (on) immersive(); }
    private void immersive() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
''')
ic = R + '/art_src/icon.png'
if os.path.exists(ic):
    im = Image.open(ic).convert('RGB').resize((1024, 1024), Image.LANCZOS)
    for d, n in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
        q = A + f'res/mipmap-{d}/'; a = im.resize((n, n), Image.LANCZOS); a.save(q + 'ic_launcher.png')
        m = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255); r = a.convert('RGBA'); r.putalpha(m.resize((n, n), Image.LANCZOS)); r.save(q + 'ic_launcher_round.png')
        k = round(n * 108 / 48); im.resize((k, k), Image.LANCZOS).save(q + 'ic_launcher_foreground.png')
    # 開機畫面用同一個深色底，避免閃白
    for root, _, fs in os.walk(A + 'res'):
        for f in fs:
            if f == 'splash.png': z = Image.open(os.path.join(root, f)).size; b = Image.new('RGB', z, (3, 21, 29)); h = min(z) // 3; b.paste(im.resize((h, h), Image.LANCZOS), ((z[0] - h) // 2, (z[1] - h) // 2)); b.save(os.path.join(root, f))
p = R + '/android/gradle.properties'; s = open(p, encoding='utf8').read()
if 'sdkDownload' not in s: open(p, 'a', encoding='utf8').write('\nandroid.builder.sdkDownload=false\n')
print('android patched')
