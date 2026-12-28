"""cap add android 之後的修改：橫向、全螢幕、不熄屏、自己的圖示。"""
import glob, os
from PIL import Image
A = 'android/app/src/main/'; p = A + 'AndroidManifest.xml'; s = open(p, encoding='utf8').read()
if 'screenOrientation' not in s: s = s.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"', 1)
if 'VIBRATE' not in s: s = s.replace('</manifest>', '    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>')
open(p, 'w', encoding='utf8', newline='\n').write(s)
m = glob.glob(A + 'java/**/MainActivity.java', recursive=True)[0]
open(m, 'w', encoding='utf8', newline='\n').write('''package tw.ayan.falconsky;

import android.content.Context;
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
        if (android.os.Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        // 長時間玩：請系統用撐得久的時脈，不要先衝高再因為發熱掉下來
        if (android.os.Build.VERSION.SDK_INT >= 24) { PowerManager p = (PowerManager) getSystemService(Context.POWER_SERVICE); if (p != null && p.isSustainedPerformanceModeSupported()) getWindow().setSustainedPerformanceMode(true); }
        immersive();
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) immersive();
    }

    private void immersive() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
''')
im = Image.open('art/raw/icon.png' if os.path.exists('art/raw/icon.png') else 'public/icon.png').convert('RGBA')   # 原圖不在 Git 裡，沒有就用成品那張
for d, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    q = f'{A}res/mipmap-{d}/'
    for f in ('ic_launcher.png', 'ic_launcher_round.png'): im.resize((n, n), Image.LANCZOS).save(q + f)
    im.resize((n * 108 // 48,) * 2, Image.LANCZOS).save(q + 'ic_launcher_foreground.png')
import json, re
V = json.load(open('package.json', encoding='utf8'))['version']; C = sum(int(x) * k for x, k in zip(V.split('.'), (10000, 100, 1)))
if C <= 300: raise SystemExit('versionCode 要大於玩家手上那一版的 300：先改 package.json 的 version')
g = 'android/app/build.gradle'; s = open(g, encoding='utf8').read(); s = re.sub(r'versionCode \d+', f'versionCode {C}', s); s = re.sub(r'versionName "[^"]*"', f'versionName "{V}"', s); open(g, 'w', encoding='utf8', newline='\n').write(s)
g = 'android/gradle.properties'; s = open(g, encoding='utf8').read()
if 'sdkDownload' not in s: open(g, 'a', encoding='utf8', newline='\n').write('\nandroid.builder.sdkDownload=false\n')   # SDK 是唯讀借用的，不讓 gradle 自己下載東西進去
print('android patched', V, C)
