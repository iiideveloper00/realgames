"""打包完核對：APK 裡的網頁＝dist、版號比上一版大、簽章和玩家手機上的同一把。三樣都對才記下版號。
用法：python tools/android/check.py <apk>"""
import glob, json, re, subprocess, sys, zipfile; from pathlib import Path
R = Path(__file__).resolve().parents[2]; apk = Path(sys.argv[1]).resolve(); L = R / 'tools/android/last.json'; last = json.loads(L.read_text()); bad = []
z = zipfile.ZipFile(apk); D = {p.relative_to(R / 'dist').as_posix(): p for p in (R / 'dist').rglob('*') if p.is_file()}; have = {n[14:] for n in z.namelist() if n.startswith('assets/public/')}
diff = [n for n, p in D.items() if n not in have or z.read('assets/public/' + n) != p.read_bytes()]; old = sorted(n for n in have - D.keys() if not n.startswith('cordova'))
if diff or old: bad.append(f'網頁和 dist 不同：{len(diff)} 個不一樣、{len(old)} 個多出來 {(diff + old)[:3]}')
m = json.loads((apk.parent / 'output-metadata.json').read_text())['elements'][0]; code, name = m['versionCode'], m['versionName']
if code <= last['code']: bad.append(f"versionCode {code} 沒有比上一版 {last['code']} 大")
TC = 'E:/1000_claude/sprout_command/toolchain'; java = glob.glob(TC + '/jdk21/jdk-21*/bin/java.exe')[0]; jar = sorted(glob.glob(TC + '/android-sdk/build-tools/*/lib/apksigner.jar'))[-1]
o = subprocess.run([java, '-jar', jar, 'verify', '--print-certs', str(apk)], capture_output=True, text=True); k = re.search(r'SHA-256 digest: ([0-9a-f]{64})', o.stdout); cert = k and k.group(1)
if cert != last['cert']: bad.append(f'簽章不是原本那把：{cert}　{o.stderr[:200]}')
print(f'版號 {code} / {name}　簽章 {(cert or "讀不到")[:16]}…　網頁 {len(D)} 個檔案')
if bad: print('不能交：\n- ' + '\n- '.join(bad)); sys.exit(1)
L.write_text(json.dumps({**last, 'code': code, 'name': name}, indent=1) + '\n', encoding='utf8', newline='\n'); print('核對通過')
