# 每次打包前把 Android 專案調成遊戲需要的樣子：橫向、全螢幕、圖示。可以重複執行。
import os, re
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = R + '/android/app/src/main/'
p = A + 'AndroidManifest.xml'; s = open(p, encoding='utf8').read()
if 'sensorLandscape' not in s: s = s.replace('android:launchMode="singleTask"', 'android:launchMode="singleTask"\n            android:screenOrientation="sensorLandscape"'); open(p, 'w', encoding='utf8').write(s)
p = A + 'java/tw/ayan/marsbase/MainActivity.java'
open(p, 'w', encoding='utf8').write('''package tw.ayan.marsbase;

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
        // 畫面固定每秒 60 次：遊戲本來就只畫 60 格，螢幕跟著降下來間隔才平均，也比較不燙
        WindowManager.LayoutParams r = getWindow().getAttributes(); r.preferredRefreshRate = 60f; getWindow().setAttributes(r);
        // 長時間玩：請系統用撐得久、不會忽快忽慢的時脈（有支援的手機才開）
        if (Build.VERSION.SDK_INT >= 24) { PowerManager p = (PowerManager) getSystemService(POWER_SERVICE); if (p != null && p.isSustainedPerformanceModeSupported()) getWindow().setSustainedPerformanceMode(true); }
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
# 禁止 Gradle 自己往共用 SDK 下載東西
p = R + '/android/gradle.properties'; s = open(p, encoding='utf8').read()
if 'sdkDownload' not in s: open(p, 'a', encoding='utf8').write('\nandroid.builder.sdkDownload=false\n')
# 版本號：一定要比上一版大，手機才認得是更新。上一版的號碼記在 tools/version.json，打包成功才往上加（build_apk.sh）
import json; CODE = json.load(open(R + '/tools/version.json'))['code'] + 1; NAME = f'1.{CODE - 1}'
p = R + '/android/app/build.gradle'; s = open(p, encoding='utf8').read(); s = re.sub(r'versionCode \d+', f'versionCode {CODE}', s); s = re.sub(r'versionName "[^"]*"', f'versionName "{NAME}"', s); open(p, 'w', encoding='utf8').write(s)
ic = R + '/art/icon.png'
if os.path.exists(ic):
    im = Image.open(ic).convert('RGB').resize((1024, 1024), Image.LANCZOS)
    for d, n in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
        q = A + f'res/mipmap-{d}/'; a = im.resize((n, n), Image.LANCZOS); a.save(q + 'ic_launcher.png')
        m = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255); r = a.convert('RGBA'); r.putalpha(m.resize((n, n), Image.LANCZOS)); r.save(q + 'ic_launcher_round.png')
        k = round(n * 108 / 48); im.resize((k, k), Image.LANCZOS).save(q + 'ic_launcher_foreground.webp', quality=92, method=6); os.path.exists(q + 'ic_launcher_foreground.png') and os.remove(q + 'ic_launcher_foreground.png')
    # 開機畫面用同一個深色底，避免閃白
    for root, _, fs in os.walk(A + 'res'):
        for f in fs:
            if f in ('splash.png', 'splash.webp'): z = Image.open(os.path.join(root, f)).size; b = Image.new('RGB', z, (11, 5, 3)); h = min(z) // 3; b.paste(im.resize((h, h), Image.LANCZOS), ((z[0] - h) // 2, (z[1] - h) // 2)); b.save(os.path.join(root, 'splash.webp'), quality=88, method=6); f == 'splash.png' and os.remove(os.path.join(root, f))   # webp 省 1 MB
print('android patched')
