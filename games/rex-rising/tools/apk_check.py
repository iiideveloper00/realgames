"""出新版前後的核對。python tools/apk_check.py dist｜python tools/apk_check.py apk <apk 路徑>
玩家手機上要能直接蓋過去、存檔還在：版本號要更大、簽章同一把、包的是眼前這份 dist。"""
import os, re, subprocess, sys, zipfile
from pathlib import Path
R = Path(__file__).parent.parent; os.chdir(R); sys.stdout.reconfigure(encoding='utf8')
# 已經發給玩家的最後一版（Release v2026.12.26）。發出新版以後改這兩個值
OUT_CODE = 3; CERT = 'e740b8b8ce3dc336f29b050447bf4ee31e79f33a11149dd11b8ba573d80d8e18'
SRC = ['src', 'public', 'index.html', 'vite.config.ts', 'package.json']; bad = []
def ok(n, c, x=''): print('通過' if c else '沒過', n, x); c or bad.append(n)
def git(*a): return subprocess.run(['git', '-c', f'safe.directory={R.as_posix()}', *a], capture_output=True, text=True, encoding='utf8').stdout.strip()
def web():
    r = Path('dist/revision.txt'); have = r.read_text('utf8').strip() if r.exists() else '沒有記錄'; want = git('log', '-1', '--format=%H', '--', *SRC); dirty = git('status', '--porcelain', '--', *SRC)
    ok('dist 就是目前存檔的原始碼', have == want and not dirty, f'dist {have[:12]}、原始碼 {want[:12]}{"，還有沒存檔的修改" if dirty else ""}')
    code = int(re.search(r'versionCode (\d+)', Path('android/app/build.gradle').read_text('utf8'))[1]); ok('版本號比玩家手上的大', code > OUT_CODE, f'{code}（玩家手上 {OUT_CODE}）')
def apk(p):
    tc = Path('E:/1000_claude/sprout_command/toolchain'); bt = sorted((tc / 'android-sdk/build-tools').iterdir())[-1]; java = next((tc / 'jdk21').glob('jdk-21*')) / 'bin/java.exe'
    z = zipfile.ZipFile(p); pre = 'assets/public/'; inside = {n[len(pre):]: z.getinfo(n).file_size for n in z.namelist() if n.startswith(pre) and not n.endswith('/')}; here = {f.relative_to('dist').as_posix(): f.stat().st_size for f in Path('dist').rglob('*') if f.is_file()}
    ok('網頁和 dist 相同', 'index.html' in inside and z.read(pre + 'index.html') == Path('dist/index.html').read_bytes() and all(inside.get(k) == v for k, v in here.items()), f'少 {[k for k in here if k not in inside][:5]}'); left = [k for k in inside if k not in here and not k.startswith('cordova')]; ok('沒有夾帶舊檔', not left, str(left[:5]))
    b = subprocess.run([bt / 'aapt.exe', 'dump', 'badging', p], capture_output=True).stdout.decode('utf8', 'replace'); m = re.search(r"name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", b); ok('套件名稱與版本', m and m[1] == 'tw.ayan.rexrising' and int(m[2]) > OUT_CODE, ' '.join(m.groups()) if m else '')
    s = subprocess.run([java, '-Djava.io.tmpdir=' + str(R / '.tmp'), '-jar', bt / 'lib/apksigner.jar', 'verify', '--print-certs', p], capture_output=True, text=True, encoding='utf8', errors='replace').stdout; ok('簽章和玩家手上的同一把', CERT in s, (re.search(r'SHA-256 digest: (\w{12})', s) or ['', '讀不到'])[1])
    mb = Path(p).stat().st_size / 1048576; ok('安裝檔小於 30 MB', mb < 30, f'{mb:.1f} MB')
apk(sys.argv[2]) if sys.argv[1] == 'apk' else web()
sys.exit(1 if bad else 0)
