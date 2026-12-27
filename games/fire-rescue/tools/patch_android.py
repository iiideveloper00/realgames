"""橫向、全螢幕沉浸、不熄屏、原創圖示；SDK 是借用的，只用已裝好的 36 並禁止 gradle 自動下載。"""
import re, glob, json
from PIL import Image
A = 'android/app/src/main/'; p = A + 'AndroidManifest.xml'; s = open(p, encoding='utf8').read()
if 'screenOrientation' not in s: s = s.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"', 1)
open(p, 'w', encoding='utf8').write(s)
m = glob.glob(A + 'java/**/MainActivity.java', recursive=True)[0]
open(m, 'w', encoding='utf8').write('''package tw.ayan.firerescue;

import android.os.Bundle;
import android.os.PowerManager;
import android.view.Display;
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
        if (android.os.Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        steady();
        hideBars();
    }
    /** 長時間玩也穩：支援的手機開「持續效能」，螢幕選最接近 60 Hz 的模式（遊戲本來就只畫 60 格，高刷新只是多耗電） */
    private void steady() {
        try { PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE); if (pm != null && pm.isSustainedPerformanceModeSupported()) getWindow().setSustainedPerformanceMode(true); } catch (Throwable t) { }
        try {
            Display d = getWindowManager().getDefaultDisplay(); Display.Mode now = d.getMode(), best = null;
            for (Display.Mode m : d.getSupportedModes()) if (m.getPhysicalWidth() == now.getPhysicalWidth() && m.getPhysicalHeight() == now.getPhysicalHeight() && m.getRefreshRate() > 58f && (best == null || m.getRefreshRate() < best.getRefreshRate())) best = m;
            if (best != null) { WindowManager.LayoutParams p = getWindow().getAttributes(); p.preferredDisplayModeId = best.getModeId(); getWindow().setAttributes(p); }
        } catch (Throwable t) { }
    }
    @Override
    public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }
    private void hideBars() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
''')
# 版本號只認 package.json：每次交新版，androidVersionCode 加一、version 也改
P = json.load(open('package.json', encoding='utf8')); code, name = int(P['androidVersionCode']), '.'.join(P['version'].split('.')[:2])
b = 'android/app/build.gradle'; t = open(b, encoding='utf8').read(); t = re.sub(r'versionCode \d+', f'versionCode {code}', t); t = re.sub(r'versionName "[^"]*"', f'versionName "{name}"', t); open(b, 'w', encoding='utf8').write(t); print('version', code, name)
v = 'android/variables.gradle'; t = open(v, encoding='utf8').read(); t = re.sub(r'(compileSdkVersion|targetSdkVersion) = \d+', r'\1 = 36', t); open(v, 'w', encoding='utf8').write(t)
g = 'android/gradle.properties'; t = open(g, encoding='utf8').read()
if 'sdkDownload' not in t: open(g, 'a', encoding='utf8').write('\nandroid.builder.sdkDownload=false\n')
im = Image.open('tools/icon.png').convert('RGBA')
for d, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    q = f'{A}res/mipmap-{d}/'
    for f in ('ic_launcher.png', 'ic_launcher_round.png'): im.resize((n, n), Image.LANCZOS).save(q + f)
    im.resize((n * 108 // 48,) * 2, Image.LANCZOS).save(q + 'ic_launcher_foreground.png')
print('android patched')
