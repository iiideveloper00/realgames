"""第一次產生 Android 專案後：橫向鎖定、沉浸式全螢幕、瀏海區延伸、不休眠、圖示"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
A = Path(__file__).parent.parent / 'android/app/src/main'; m = A / 'AndroidManifest.xml'; s = m.read_text(encoding='utf8')
if 'sensorLandscape' not in s: s = s.replace('android:name=".MainActivity"', 'android:name=".MainActivity"\n            android:screenOrientation="sensorLandscape"', 1); m.write_text(s, encoding='utf8')
j = A / 'java/tw/ayan/rexrising/MainActivity.java'
j.write_text('''package tw.ayan.rexrising;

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
    public void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        // 長時間遊玩：請系統給穩定、不會越跑越慢的時脈（有支援才開）；螢幕更新率固定 60 就好
        PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
        if (Build.VERSION.SDK_INT >= 24 && pm != null && pm.isSustainedPerformanceModeSupported()) getWindow().setSustainedPerformanceMode(true);
        WindowManager.LayoutParams r = getWindow().getAttributes();
        r.preferredRefreshRate = 60f;
        getWindow().setAttributes(r);
        immersive();
    }

    @Override
    public void onWindowFocusChanged(boolean f) {
        super.onWindowFocusChanged(f);
        if (f) immersive();
    }

    private void immersive() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }
}
''', encoding='utf8')
im = Image.open(Path(__file__).parent.parent / 'public/icon.png').convert('RGB')
for d, n in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
    f = A / f'res/mipmap-{d}'; f.mkdir(exist_ok=True); q = im.resize((n, n), Image.LANCZOS); q.save(f / 'ic_launcher.png')
    k = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(k).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255); r = q.convert('RGBA'); r.putalpha(k.resize((n, n), Image.LANCZOS)); r.save(f / 'ic_launcher_round.png')
    # 自適應圖示只露出中央 2/3：整張圖縮到那個範圍，外圈用邊緣延伸補滿
    N = round(n * 2.25); k = round(N * 0.7); o = (N - k) // 2; t = np.asarray(im.resize((k, k), Image.LANCZOS)); Image.fromarray(np.pad(t, ((o, N - k - o), (o, N - k - o), (0, 0)), mode='reflect')).save(f / 'ic_launcher_foreground.png')
for p in (A / 'res').glob('drawable*/splash.png'):
    w, h = Image.open(p).size; Image.new('RGB', (w, h), (11, 10, 8)).save(p)
