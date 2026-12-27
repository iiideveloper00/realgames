"""打包檢查。python tools/apkcheck.py --pre：打包前看版本號與 dist；python tools/apkcheck.py [apk]：逐檔比對 APK 裡的網頁和 dist/、版本要比發出去的大、簽章憑證和套件名要一樣"""
import glob, hashlib, json, os, re, subprocess, sys, zipfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); L = json.load(open('tools/released.json', encoding='utf8')); bad = 0
def ok(name, v, x=''):
    global bad; bad += not v; print(('OK   ' if v else 'FAIL ') + name + (' ' + str(x) if x != '' else ''))
run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8', errors='replace').stdout
g = open('android/app/build.gradle', encoding='utf8').read(); code, name = int(re.search(r'versionCode (\d+)', g)[1]), re.search(r'versionName "([^"]+)"', g)[1]
def dist():
    b = open('dist/build.txt', encoding='utf8').read().strip() if os.path.exists('dist/build.txt') else '沒有 build.txt'; s = run('node', 'tools/srchash.mjs').strip()
    ok('dist 是這份原始碼建的', b == s, b if b == s else f'dist={b} 原始碼={s}'); js = ''.join(open(f, encoding='utf8').read() for f in glob.glob('dist/**/*.js', recursive=True)); src = re.findall(r'<script[^>]*\bsrc="([^"]+)"', open('dist/index.html', encoding='utf8').read())
    ok('dist 沒有測試腳本', not re.search(r'pilot\.mjs|pilot_v|tut_drive|valleyPilot|t_\w+\.mjs', js) and all(re.match(r'\./assets/[\w-]+\.js$', q) for q in src), src)
    ok('正式版有量測入口及隔離鍵，沒有 __own 旁路', all(k in js for k in ('__game','__save','__store','__ss','__daily','heli-rescue-test','uncap')) and '__own' not in js)
    ok('存檔來源沒有變', not re.search(r'androidScheme|hostname|server\s*:', open('capacitor.config.ts', encoding='utf8').read()) and 'tw.ayan.helirescue' in g)
if '--pre' in sys.argv:
    ok('版本號比發出去的大', code > L['versionCode'] and name != L['versionName'], f"{L['versionCode']}/{L['versionName']} → {code}/{name}"); dist(); sys.exit(1 if bad else 0)
A = sys.argv[1] if len(sys.argv) > 1 else 'release/heli-rescue-debug.apk'; P = 'assets/public/'; h = lambda b: hashlib.sha256(b).hexdigest()
z = zipfile.ZipFile(A); broken = z.testzip(); inn = {n[len(P):]: h(z.read(n)) for n in z.namelist() if n.startswith(P) and not n.endswith('/')}
out = {os.path.relpath(os.path.join(d, f), 'dist').replace('\\', '/'): h(open(os.path.join(d, f), 'rb').read()) for d, _, F in os.walk('dist') for f in F}
miss = [k for k in out if k not in inn]; diff = [k for k in out if k in inn and inn[k] != out[k]]; more = [k for k in inn if k not in out and not k.startswith('cordova')]
print(f'{A} {os.path.getsize(A):,} bytes sha256 {h(open(A, "rb").read())[:16]}；dist {len(out)} 個檔，APK 內相同 {len(out) - len(miss) - len(diff)}')
ok('APK 內容和 dist 完全相同', not (broken or miss or diff or more), '' if not (broken or miss or diff or more) else f'壞檔 {broken} 缺 {miss[:5]} 不同 {diff[:5]} 多 {more[:5]}'); dist()
S = os.environ.get('ANDROID_HOME') or os.path.join(R, '../../sprout_command/toolchain/android-sdk'); S = re.sub(r'^/(\w)/', r'\1:/', S); B = sorted(glob.glob(S + '/build-tools/*'))
b = run(B[-1] + '/aapt.exe', 'dump', 'badging', A) if B else ''; m = re.search(r"package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", b); print('\n'.join(l[:200] for l in b.splitlines() if l.startswith(('package', 'sdkVersion', 'targetSdk', 'application-label:', 'launchable'))))
ok('套件名一樣', bool(m) and m[1] == 'tw.ayan.helirescue'); ok('版本比發出去的大', bool(m) and int(m[2]) > L['versionCode'] and m[3] != L['versionName'], f"{L['versionCode']}/{L['versionName']} → {m[2]}/{m[3]}" if m else ''); ok('APK 版本和 build.gradle 相同', bool(m) and (int(m[2]), m[3]) == (code, name))
J = os.environ.get('JAVA_HOME') or (glob.glob(os.path.join(R, '../../sprout_command/toolchain/jdk21/jdk-21*')) or [''])[0]; J = re.sub(r'^/(\w)/', r'\1:/', J); c = run(J + '/bin/java.exe', '-jar', B[-1] + '/lib/apksigner.jar', 'verify', '--print-certs', A) if B and J else ''; d = re.search(r'certificate SHA-256 digest: (\w+)', c); ok('簽章憑證和發出去的一樣（可以直接蓋過去、存檔留著）', bool(d) and d[1] == L['cert'], d[1][:16] if d else c[:200])
sys.exit(1 if bad else 0)
