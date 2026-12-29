"""組裝入口網站：python -X utf8 build.py [--dist <夾>] [--out <夾>] [--apk-base <網址>]
每款讀 <slug>/tutorial/（tutorial.json、步驟圖、tutorial.mp4、cover.jpg）與 dist。還沒有教學素材的款，頁面先不放教學（封面與一句話用 meta.json、covers/）。
--dist：dist 的來源夾（底下是 <slug>/），預設各款自己的 dist。每頁都有回主頁的連結。"""
import html, json, shutil, sys
from pathlib import Path
R = Path(__file__).resolve().parents[1]; P = Path(__file__).parent
def opt(k, d=None): return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
OUT = Path(opt("--out", P / "out/site")); DIST = opt("--dist"); APK = opt("--apk-base", "../../apk/")
G = [("ant-empire", "螞蟻帝國"), ("deep-sea", "深海潛航"), ("falcon-sky", "獵隼天際"), ("wolf-winter", "狼群之冬"), ("rex-rising", "暴龍崛起"),
     ("mountain-rail", "高山列車"), ("fire-rescue", "火線救援"), ("heli-rescue", "怒海直升機"), ("dig-builder", "工地大師"), ("mars-base", "火星基地")]
SW = [("bee-kingdom", "蜜蜂王國"), ("termite-city", "白蟻之城"), ("meerkat-family", "狐獴家族"), ("penguin-colony", "企鵝大遊行"), ("elephant-herd", "象群大地")]   # 群居動物：dist 來源夾裡有才放上去
SWS = {x[0] for x in SW}; G += [x for x in SW if ((Path(DIST) / x[0]) if DIST else (R / x[0] / "dist")).joinpath("index.html").exists()]
IC = dict(home='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/></svg>',
          play='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/></svg>',
          down='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>',
          book='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18"/></svg>',
          full='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
          prev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5 8 12l6.5 7"/></svg>',
          next='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5 16 12l-6.5 7"/></svg>')
SITE = opt("--site", "https://realgames-bay.vercel.app")   # 分享縮圖要用完整網址
e = html.escape; miss = []; META = json.loads((P / "meta.json").read_text(encoding="utf-8"))
def head(title, css, desc="", img="g/ant-empire/cover.jpg", url=""):
    root = css.replace("assets/site.css", "")
    return (f'<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0d1114"><title>{e(title)}</title><meta name="description" content="{e(desc)}">'
            f'<meta property="og:type" content="website"><meta property="og:locale" content="zh_TW"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}/{img}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720"><meta property="og:url" content="{SITE}/{url}">'
            f'<link rel="manifest" href="{root}site.webmanifest"><link rel="icon" href="{root}icon.png"><link rel="apple-touch-icon" href="{root}icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><link rel="stylesheet" href="{css}"><script src="{root}assets/go.js" defer></script></head><body>')
if OUT.exists(): shutil.rmtree(OUT)
(OUT / "assets").mkdir(parents=True); shutil.copy(P / "src/site.css", OUT / "assets/site.css"); shutil.copy(P / "src/go.js", OUT / "assets/go.js")
games = []
HOLD = {"deep-sea": {"順流滑行"}, "fire-rescue": {"把車拖出來"}, "mountain-rail": {"噴雪堆雪人"}}
# --hold2 a,b＝這幾款線上版還沒有第二個新關卡：教那一關的步驟先拿掉
HOLD2 = {"ant-empire": "花瓣拼橋", "deep-sea": "潮汐密碼", "falcon-sky": "追風計時", "wolf-winter": "星夜合唱", "rex-rising": "回聲", "mountain-rail": "雪線調度", "fire-rescue": "接通水線", "heli-rescue": "燈號定位", "dig-builder": "貨櫃歸位", "mars-base": "星盤校準"}
for i, (s, name) in enumerate(G):
    T = Path(opt("--tut")) / s if opt("--tut") and (Path(opt("--tut")) / s).exists() else R / s / "tutorial"; d = OUT / "g" / s; d.mkdir(parents=True)
    try:
        t = json.loads((T / "tutorial.json").read_text(encoding="utf-8"))
        need = ["cover.jpg", "tutorial.mp4"] + [x["img"] for x in t["steps"]]
        lost = [n for n in need if not (T / n).exists()]
        if s in opt("--hold2", "").split(","): t["steps"] = [x for x in t["steps"] if x["t"] != HOLD2[s]]
        if lost or not 4 <= len(t["steps"]) <= 10: raise FileNotFoundError(f"缺 {lost} 或步驟數不對")
        for n in need: shutil.copy(T / n, d / n)
        if "--hold-new" in sys.argv and s not in SWS and s not in opt("--new", "").split(","):   # --new a,b＝這幾款線上已換成新版，不用擋。 線上版還沒換成新篇章時：不打「新篇章」，教新篇章操作的那一步也先拿掉（玩家照著找不到按鈕）
            t.pop("whatsnew", None); t["steps"] = [x for x in t["steps"] if x["t"] not in HOLD.get(s, ())]
    except Exception as ex:
        miss.append(f"{s}: {ex}")
        if s in SWS: raise SystemExit(f"{s} 教學素材不完整：{ex}")
        t = dict(META[s], name=name, minutes="5–10", steps=[], tips=[], notut=1); shutil.copy(P / "covers" / f"{s}.jpg", d / "cover.jpg")
    src = Path(DIST) / s if DIST else R / s / "dist"; apk = R / s / "release" / f"{s}-debug.apk"
    if not (src / "index.html").exists(): miss.append(f"{s}: 沒有 dist"); 
    else: shutil.copytree(src, OUT / "play" / s)
    mb = f"{apk.stat().st_size / 1048576:.0f} MB" if apk.exists() else ""
    if APK == "../../apk/" and apk.exists(): (OUT / "apk").mkdir(exist_ok=True); shutil.copy(apk, OUT / "apk" / f"{s}.apk")
    games.append(dict(t, slug=s, name=name, no=f"{i + 1:02d}", mb=mb))
for i, g in enumerate(games):
    s = g["slug"]; d = OUT / "g" / s; pv, nx = games[i - 1], games[(i + 1) % len(games)]; nt = g.get("notut")
    steps = "".join(f'<li><img src="{e(x["img"])}" alt="" loading="lazy"><div><b>{e(x["t"])}</b><span>{e(x["d"])}</span></div></li>' for x in g["steps"])
    tips = "".join(f"<li>{e(x)}</li>" for x in g.get("tips", []))
    new = f'<section class="wrap"><h2>最新內容</h2><ul class="tips"><li>{e(g["whatsnew"])}</li></ul></section>' if g.get("whatsnew") else ""
    (d / "index.html").write_text(head(f'{g["name"]}｜擬真世界', "../../assets/site.css", g["tagline"], f"g/{s}/cover.jpg", f"g/{s}/index.html") + f'''
<header class="bar"><div class="wrap"><a class="home" href="../../index.html">{IC["home"]}主頁</a><span class="name">{e(g["name"])}</span><a class="btn go sm" href="play.html">{IC["play"]}玩</a></div></header>
<div class="hero"><img src="cover.jpg" alt=""><div class="wrap"><h1>{e(g["name"])}</h1><p>{e(g["tagline"])}</p><div class="tags">{"".join(f"<span>{e(x)}</span>" for x in g.get("tags", []))}<span>一局 {e(g.get("minutes", "5–10"))} 分鐘</span></div>
<div class="cta"><a class="btn go" href="play.html">{IC["play"]}線上玩</a>{"" if not g["mb"] else f"""<a class="btn" href="{APK}{s}.apk" download>{IC["down"]}下載 Android 版 <small>{g["mb"]}</small></a>"""}{"" if nt else f"""<a class="btn" href="#how">{IC["book"]}怎麼玩</a>"""}</div></div></div>
{"" if nt else f"""<section class="wrap" id="how"><h2>教學影片</h2><div class="video"><video src="tutorial.mp4" poster="{e(g["steps"][0]["img"])}" controls playsinline preload="none"></video></div></section>
<section class="wrap"><h2>怎麼玩</h2><ol class="steps">{steps}</ol></section>"""}
{f'<section class="wrap"><h2>小訣竅</h2><ul class="tips">{tips}</ul></section>' if tips else ""}{new}
<section class="wrap" id="get"><h2>開始玩</h2><div class="get">
<div><h3>線上玩</h3><p>不用安裝，手機橫拿，用瀏覽器直接玩。進度存在這台裝置。</p><a class="btn go" href="play.html">{IC["play"]}馬上玩</a></div>
{"" if not g["mb"] else f"""<div><h3>Android 版</h3><p>測試版安裝檔 {g["mb"]}，Android 7 以上，可離線玩。</p><a class="btn" href="{APK}{s}.apk" download>{IC["down"]}下載安裝檔</a><ol><li>下載後點開檔案</li><li>手機詢問時，允許這次安裝</li><li>裝好後從桌面開啟</li></ol></div>"""}</div></section>
<div class="wrap nav"><a class="btn sm" href="../{pv["slug"]}/index.html">{IC["prev"]}{e(pv["name"])}</a><a class="btn sm go" href="../../index.html">{IC["home"]}回主頁</a><a class="btn sm" href="../{nx["slug"]}/index.html">{e(nx["name"])}{IC["next"]}</a></div>
<footer><div class="wrap">擬真十部曲 · 全部原創 · 沒有廣告、付費與抽卡</div></footer></body></html>''', encoding="utf-8")
    (d / "play.html").write_text((P / "src/play.html").read_text(encoding="utf-8").replace("{name}", e(g["name"])).replace("{slug}", s).replace("{tagline}", e(g["tagline"])).replace("{site}", SITE).replace("{ic_home}", IC["home"]).replace("{ic_book}", IC["book"]).replace("{ic_full}", IC["full"]).replace("{ic_play}", IC["play"]).replace("{steps}", json.dumps([{"img": x["img"], "t": e(x["t"]), "d": e(x["d"])} for x in g.get("steps", [])], ensure_ascii=False).replace("</", "<\\/")), encoding="utf-8")
def cards(L): return "".join(f'''<article class="card"><img src="g/{g["slug"]}/cover.jpg" alt="" width="1280" height="720" decoding="async" {'fetchpriority="high"' if g["no"] == "01" else 'loading="lazy"'}><span class="no">{g["no"]}</span>{'<span class="new">新遊戲</span>' if g["slug"] in SWS else '<span class="new">新篇章</span>' if g.get("whatsnew") else ""}
<a class="main" href="g/{g["slug"]}/index.html"><h2>{e(g["name"])}</h2><p>{e(g["tagline"])}</p></a><a class="btn go sm play" aria-label="玩{e(g["name"])}" href="g/{g["slug"]}/play.html">{IC["play"]}玩</a></article>''' for g in L)
ten = [g for g in games if g["slug"] not in SWS]; herd = [g for g in games if g["slug"] in SWS]
(OUT / "index.html").write_text(head("擬真十部曲｜十個真實世界", "assets/site.css", "十款原創擬真手機遊戲：線上玩、下載與教學") + f'''
<div class="top"><div class="glow"></div><div class="wrap"><h1>擬真十部曲</h1><p>十個真實世界，手機上就能走進去。點一款看介紹，或直接開始玩。</p></div></div>
{f"""<section class="wrap"><h2 class="sec">群居動物</h2></section><div class="wrap grid">{cards(herd)}</div><section class="wrap"><h2 class="sec">十個真實世界</h2></section>""" if herd else ""}<main class="wrap grid">{cards(ten)}</main><footer><div class="wrap">全部原創 · 沒有廣告、付費與抽卡 · 進度存在自己的裝置</div></footer></body></html>''', encoding="utf-8")
shutil.copy(OUT / "play/deep-sea/icon.png", OUT / "icon.png") if (OUT / "play/deep-sea/icon.png").exists() else None
(OUT / "site.webmanifest").write_text(json.dumps(dict(name="擬真十部曲", short_name="擬真十部曲", lang="zh-Hant", start_url="./index.html", scope="./", display="fullscreen", orientation="any", background_color="#0d1114", theme_color="#0d1114", icons=[dict(src="icon.png", sizes="192x192", type="image/png")]), ensure_ascii=False), encoding="utf-8")
(OUT / "vercel.json").write_text(json.dumps(dict(headers=[dict(source="/play/:slug/assets/:file(.*-[A-Za-z0-9_-]{8}\\.(?:js|css|wasm))", headers=[dict(key="Cache-Control", value="public, max-age=31536000, immutable")])]), indent=1), encoding="utf-8")
print(f"輸出 {OUT}：{len(games)} 款，{sum(f.stat().st_size for f in OUT.rglob('*') if f.is_file()) / 1048576:.0f} MB")
if miss: print("還沒有教學素材（頁面先不放教學）：", *[m.split(":")[0] for m in miss]); sys.exit(2 if any("沒有 dist" in m for m in miss) else 0)
