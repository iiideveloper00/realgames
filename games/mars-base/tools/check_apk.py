"""打開 APK，逐檔比對裡面的網頁內容和 dist/ 是不是同一份。"""
import hashlib, os, sys, zipfile
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); A = os.path.join(R, 'release', 'mars-base-debug.apk'); D = os.path.join(R, 'dist'); P = 'assets/public/'
h = lambda b: hashlib.sha256(b).hexdigest(); z = zipfile.ZipFile(A); bad = z.testzip()
own = {os.path.relpath(os.path.join(d, f), D).replace(os.sep, '/'): os.path.join(d, f) for d, _, fs in os.walk(D) for f in fs}
apk = {n[len(P):]: n for n in z.namelist() if n.startswith(P) and not n.endswith('/')}
diff = [k for k, p in own.items() if k not in apk or h(open(p, 'rb').read()) != h(z.read(apk[k]))]; extra = [k for k in apk if k not in own]
print(f'{A} {os.path.getsize(A) / 1e6:.1f} MB，dist {len(own)} 個檔 {sum(os.path.getsize(p) for p in own.values()) / 1e6:.1f} MB，不一樣的 {len(diff)} 個 {diff[:5]}，多出來的 {len(extra)} 個 {extra[:4]}，壓縮檔 {"壞的 " + bad if bad else "完整"}')
sys.exit(1 if diff or bad else 0)
