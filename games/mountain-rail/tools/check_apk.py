"""python tools/check_apk.py <apk> [版本號] [憑證 SHA-256]：網頁檔和 dist 逐檔相同、套件名稱與版本號對、簽章是原來那把。不對就失敗"""
import sys, zipfile, hashlib, os, glob, re, subprocess
apk = sys.argv[1]; want = sys.argv[2] if len(sys.argv) > 2 else ''; cert = sys.argv[3].lower() if len(sys.argv) > 3 else ''; bad = []
P = 'assets/public/'; z = zipfile.ZipFile(apk); h = lambda b: hashlib.md5(b).hexdigest()
a = {n[len(P):]: h(z.read(n)) for n in z.namelist() if n.startswith(P)}; d = {os.path.relpath(f, 'dist').replace('\\', '/'): h(open(f, 'rb').read()) for f in glob.glob('dist/**/*', recursive=True) if os.path.isfile(f)}
diff = [k for k in d if a.get(k) != d[k]]; extra = sorted(set(a) - set(d) - {'cordova.js', 'cordova_plugins.js'})
if not d or diff: bad.append(f'和 dist 不同或缺少 {len(diff)} 檔 {diff[:4]}')
if extra: bad.append(f'多出 {extra[:4]}')
B = sorted(glob.glob(os.environ.get('ANDROID_HOME', 'E:/1000_claude/sprout_command/toolchain/android-sdk') + '/build-tools/*/'))[-1]; run = lambda *c: subprocess.run(c, capture_output=True, text=True, encoding='utf8', errors='replace').stdout
b = run(B + 'aapt2.exe', 'dump', 'badging', apk); m = re.search(r"package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", b); print(m.groups() if m else '讀不到版本')
if not m or m[1] != 'tw.ayan.mountainrail': bad.append('套件名稱不對')
if want and (not m or m[2] != want): bad.append('版本號不對')
s = run('cmd', '/c', os.path.normpath(B + 'apksigner.bat'), 'verify', '--print-certs', os.path.abspath(apk)); c = re.search(r'SHA-256 digest: ([0-9a-f]+)', s); print('憑證', c[1] if c else '讀不到')
if cert and (not c or c[1] != cert): bad.append('簽章不是原來那把金鑰，玩家會裝不上去')
print(f'{os.path.getsize(apk)/1e6:.1f} MB，{len(d)} 檔'); print('不通過：' + '；'.join(bad) if bad else '通過'); sys.exit(1 if bad else 0)
