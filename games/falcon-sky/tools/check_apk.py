"""確認 APK 裡的網頁檔和 dist/ 逐檔相同。 python tools/check_apk.py [另一份雜湊表.json]"""
import glob, hashlib, json, os, re, subprocess, sys, zipfile
A = 'release/falcon-sky-debug.apk'; h = lambda b: hashlib.sha256(b).hexdigest()
D = {os.path.relpath(os.path.join(r, f), 'dist').replace('\\', '/'): h(open(os.path.join(r, f), 'rb').read()) for r, _, F in os.walk('dist') for f in F}
P = 'assets/public/'; Z = zipfile.ZipFile(A); bad = Z.testzip()
Q = {n[len(P):]: h(Z.read(n)) for n in Z.namelist() if n.startswith(P) and not n.endswith('/')}
extra = sorted(set(Q) - set(D)); miss = sorted(set(D) - set(Q)); diff = sorted(k for k in D if k in Q and D[k] != Q[k])
print('壓縮檔損壞' if bad else '壓縮檔完好', '｜dist', len(D), '個檔，APK 裡少', miss, '不同', diff, '多', extra)
ok = not (bad or miss or diff)
need = {'data/south.bin', 'data/south.json', 'tex/map_south.webp', 'audio/south.m4a', 'audio/lights.m4a'}; lack = sorted(need - set(Q)); print('遷徙的檔案', '缺 ' + str(lack) if lack else '齊全'); ok = ok and not lack
# 能不能直接蓋在玩家手上那一版上面：套件名稱、簽章要相同，版本要比較新
SDK = 'E:/1000_claude/sprout_command/toolchain/'; bt = sorted(glob.glob(SDK + 'android-sdk/build-tools/*'))[-1]; os.environ['JAVA_HOME'] = glob.glob(SDK + 'jdk21/jdk-21*')[0]
run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8', errors='replace').stdout
sign = re.search(r'SHA-256 digest: ([0-9a-f]{64})', run(os.environ['JAVA_HOME'] + '/bin/java', '-jar', bt + '/lib/apksigner.jar', 'verify', '--print-certs', A)); info = re.search(r"package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", run(bt + '/aapt2.exe', 'dump', 'badging', A))
same = bool(sign) and sign[1] == 'e740b8b8ce3dc336f29b050447bf4ee31e79f33a11149dd11b8ba573d80d8e18'; print('簽章和玩家手上那一版', '相同' if same else '不同', '｜', info and info.groups()); ok = ok and same and bool(info) and info[1] == 'tw.ayan.falconsky' and int(info[2]) > 300
if len(sys.argv) > 1:
    B = json.load(open(sys.argv[1], encoding='utf8')); c = sorted(k for k in set(B) | set(D) if B.get(k) != D.get(k)); print('和測過的 dist 不同的檔', c); ok = ok and not c
print('大小', os.path.getsize(A), 'SHA-256', h(open(A, 'rb').read())); sys.exit(0 if ok else 1)
