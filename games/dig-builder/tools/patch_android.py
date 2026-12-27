"""橫向、全螢幕沉浸、不熄屏、原創圖示"""
import re, glob, os, json
from PIL import Image
A='android/app/src/main/'; p=A+'AndroidManifest.xml'; s=open(p,encoding='utf8').read()
if 'screenOrientation' not in s: s=s.replace('<activity','<activity\n            android:screenOrientation="sensorLandscape"',1)
if 'permission.VIBRATE' not in s: s=s.replace('</manifest>','    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>',1)
open(p,'w',encoding='utf8').write(s)
m=glob.glob(A+'java/**/MainActivity.java',recursive=True)[0]
open(m,'w',encoding='utf8').write('''package tw.ayan.digbuilder;

import android.os.Bundle;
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
        // 長時間玩：請系統給穩定、不會愈燙愈慢的時脈（有支援的手機才開），螢幕鎖 60 格省電
        if (android.os.Build.VERSION.SDK_INT >= 24) { android.os.PowerManager pm = (android.os.PowerManager) getSystemService(POWER_SERVICE); if (pm != null && pm.isSustainedPerformanceModeSupported()) getWindow().setSustainedPerformanceMode(true); }
        WindowManager.LayoutParams lp = getWindow().getAttributes(); lp.preferredRefreshRate = 60f; getWindow().setAttributes(lp);
        hide();
    }
    @Override
    public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hide(); }
    private void hide() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
''')
# 借用的 SDK 是唯讀的：用已裝好的 36，並禁止 gradle 自動下載
v='android/variables.gradle'; t=open(v,encoding='utf8').read(); t=re.sub(r'(compileSdkVersion|targetSdkVersion) = \d+',r'\1 = 36',t); open(v,'w',encoding='utf8').write(t)
g='android/gradle.properties'; t=open(g,encoding='utf8').read()
if 'sdkDownload' not in t: open(g,'a',encoding='utf8').write('\nandroid.builder.sdkDownload=false\n')
b='android/app/build.gradle'; t=open(b,encoding='utf8').read(); V=json.load(open('package.json',encoding='utf8'))['version']; t=re.sub(r'versionCode \d+','versionCode %d'%(int(V.split('.')[0])*100+int(V.split('.')[1])*10+int(V.split('.')[2])),t); t=re.sub(r'versionName "[^"]*"','versionName "%s"'%V,t); open(b,'w',encoding='utf8').write(t)
im=Image.open('public/icon.png').convert('RGBA')
for d,n in dict(mdpi=48,hdpi=72,xhdpi=96,xxhdpi=144,xxxhdpi=192).items():
    q=f'{A}res/mipmap-{d}/'
    for f in ('ic_launcher.png','ic_launcher_round.png'): im.resize((n,n),Image.LANCZOS).save(q+f)
    im.resize((n*108//48,)*2,Image.LANCZOS).save(q+'ic_launcher_foreground.png')
print('android patched')
