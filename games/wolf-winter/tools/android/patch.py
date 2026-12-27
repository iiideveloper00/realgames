"""把橫向鎖定、圖示、啟動畫面套進 Capacitor 產生的 Android 專案。"""
import json, re; from pathlib import Path; from PIL import Image, ImageDraw, ImageEnhance
R = Path(__file__).resolve().parents[2]; A = R / 'android/app/src/main'; m = A / 'AndroidManifest.xml'; s = m.read_text(encoding='utf8')
if 'screenOrientation' not in s: s = s.replace('android:launchMode="singleTask"', 'android:launchMode="singleTask"\n            android:screenOrientation="sensorLandscape"')
if 'permission.VIBRATE' not in s: s = s.replace('<uses-permission android:name="android.permission.INTERNET" />', '<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.VIBRATE" />')   # 震動回饋；一般權限，不會跳詢問
m.write_text(s, encoding='utf8'); g = R / 'android/app/build.gradle'; b = g.read_text(encoding='utf8'); code = json.loads((R / 'tools/android/last.json').read_text())['code'] + 1; name = json.loads((R / 'package.json').read_text(encoding='utf8'))['version'].removesuffix('.0'); g.write_text(re.sub(r'versionName "[\d.]+"', f'versionName "{name}"', re.sub(r'versionCode \d+', f'versionCode {code}', b)), encoding='utf8'); print('版號', code, name)   # 永遠比上一個交出去的大 1
ic = Image.open(R / 'tools/android/icon.png').convert('RGB')
for d, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    f = A / f'res/mipmap-{d}'; k = ic.resize((n, n), Image.LANCZOS); mask = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(mask).ellipse((0, 0, n * 4, n * 4), fill=255); rd = k.convert('RGBA'); rd.putalpha(mask.resize((n, n), Image.LANCZOS)); k.save(f / 'ic_launcher.png'); rd.save(f / 'ic_launcher_round.png'); big = int(n * 2.25); ic.resize((big, big), Image.LANCZOS).save(f / 'ic_launcher_foreground.png')
for f in A.glob('res/drawable*/splash.png'): w, h = Image.open(f).size; Image.new('RGB', (w, h), (10, 15, 24)).save(f)
print('Android 專案已套用設定')
