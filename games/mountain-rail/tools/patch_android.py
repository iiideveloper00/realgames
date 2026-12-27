"""橫向鎖定、SDK 版本、原創圖示。版本號在 android/app/build.gradle，這裡不碰"""
import re, glob, os
from PIL import Image
A='android/app/src/main/'; p=A+'AndroidManifest.xml'; s=open(p,encoding='utf8').read()
if 'screenOrientation' not in s: s=s.replace('<activity','<activity\n            android:screenOrientation="sensorLandscape"',1)
open(p,'w',encoding='utf8').write(s)
m=glob.glob(A+'java/**/MainActivity.java',recursive=True)[0]
# 原生程式以版本控制裡的為準，這裡只確認它還在，不重寫
if 'setSustainedPerformanceMode' not in open(m,encoding='utf8').read(): raise SystemExit('MainActivity.java 不是專案裡的那一份')
# 借用的 SDK 是唯讀的：用已裝好的 36，並禁止 gradle 自動下載
v='android/variables.gradle'; t=open(v,encoding='utf8').read(); t=re.sub(r'(compileSdkVersion|targetSdkVersion) = \d+',r'\1 = 36',t); open(v,'w',encoding='utf8').write(t)
g='android/gradle.properties'; t=open(g,encoding='utf8').read()
if 'sdkDownload' not in t: open(g,'a',encoding='utf8').write('\nandroid.builder.sdkDownload=false\n')
im=Image.open('public/icon.png').convert('RGBA')
for d,n in dict(mdpi=48,hdpi=72,xhdpi=96,xxhdpi=144,xxxhdpi=192).items():
    q=f'{A}res/mipmap-{d}/'
    for f in ('ic_launcher.png','ic_launcher_round.png'): im.resize((n,n),Image.LANCZOS).save(q+f)
    im.resize((n*108//48,)*2,Image.LANCZOS).save(q+'ic_launcher_foreground.png')
print('android patched')
