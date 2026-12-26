"""cap add android 之後的修改：橫向、全螢幕、不熄屏、自己的圖示。"""
import glob
from PIL import Image
A = 'android/app/src/main/'; p = A + 'AndroidManifest.xml'; s = open(p, encoding='utf8').read()
if 'screenOrientation' not in s: s = s.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"', 1)
if 'VIBRATE' not in s: s = s.replace('</manifest>', '    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>')
open(p, 'w', encoding='utf8', newline='\n').write(s)
m = glob.glob(A + 'java/**/MainActivity.java', recursive=True)[0]
open(m, 'w', encoding='utf8', newline='\n').write('''package tw.ayan.falconsky;

import android.os.Bundle;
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
im = Image.open('art/raw/icon.png').convert('RGBA')
for d, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    q = f'{A}res/mipmap-{d}/'
    for f in ('ic_launcher.png', 'ic_launcher_round.png'): im.resize((n, n), Image.LANCZOS).save(q + f)
    im.resize((n * 108 // 48,) * 2, Image.LANCZOS).save(q + 'ic_launcher_foreground.png')
import json, re
V = json.load(open('package.json', encoding='utf8'))['version']; C = sum(int(x) * k for x, k in zip(V.split('.'), (10000, 100, 1)))
g = 'android/app/build.gradle'; s = open(g, encoding='utf8').read(); s = re.sub(r'versionCode \d+', f'versionCode {C}', s); s = re.sub(r'versionName "[^"]*"', f'versionName "{V}"', s); open(g, 'w', encoding='utf8', newline='\n').write(s)
g = 'android/gradle.properties'; s = open(g, encoding='utf8').read()
if 'sdkDownload' not in s: open(g, 'a', encoding='utf8', newline='\n').write('\nandroid.builder.sdkDownload=false\n')   # SDK 是唯讀借用的，不讓 gradle 自己下載東西進去
print('android patched', V, C)
