"""TRELLIS 的 GLB → 遊戲用網格：python tools/glbbin.py [名稱…]
assets_src/glb/<名>.glb → public/mesh/<名>.bin（格式同 simplify.mjs）＋ art/tex/p_<名>.webp（512，之後用 make_ktx2.mjs 壓）＋ .shots/body/<名>.jpg（正、側、背三面，給人看）"""
import json, struct, sys, io
from pathlib import Path
import numpy as np
from PIL import Image
R = Path(__file__).resolve().parent.parent
# h＝站立／坐姿實際高度（公尺）；len＝躺著的人身長；rx＝拍攝俯角修正（度）；ry＝轉正（度）
D = dict(ama=dict(h=.92), agong=dict(h=.92), kid=dict(h=.72), guard=dict(h=.92), cat=dict(h=.27), dog=dict(h=.72), aunt=dict(h=1.56), uncle=dict(h=1.66), teen=dict(h=1.62), ff=dict(h=1.86), medic=dict(h=1.80),
         boss=dict(h=.90), hiker=dict(h=.90), girl=dict(h=.74), driver=dict(h=.92), shiba=dict(h=.46), ffh=dict(h=1.55), ffd=dict(h=1.70), pump=dict(h=.72))
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4)
def glb(p):
    b = p.read_bytes(); n = struct.unpack_from("<I", b, 12)[0]; J = json.loads(b[20:20 + n]); B = b[28 + n:]
    def acc(i):
        a = J["accessors"][i]; v = J["bufferViews"][a["bufferView"]]; o = v.get("byteOffset", 0) + a.get("byteOffset", 0); c = NC[a["type"]]; t = CT[a["componentType"]]; st = v.get("byteStride", 0); sz = np.dtype(t).itemsize * c
        if st and st != sz: return np.stack([np.frombuffer(B, t, c, o + k * st) for k in range(a["count"])])
        return np.frombuffer(B, t, a["count"] * c, o).reshape(-1, c)
    V, N, U, F, o = [], [], [], [], 0
    for m in J["meshes"]:
        for q in m["primitives"]:
            A = q["attributes"]; v = acc(A["POSITION"]).astype(np.float64); V.append(v); N.append(acc(A["NORMAL"]).astype(np.float64)); U.append(acc(A["TEXCOORD_0"]).astype(np.float64)); F.append(acc(q["indices"]).reshape(-1, 3).astype(np.int64) + o); o += len(v)
    M = J["materials"][0]["pbrMetallicRoughness"]["baseColorTexture"]["index"]; I = J["images"][J["textures"][M].get("source", J["textures"][M].get("extensions", {}).get("EXT_texture_webp", {}).get("source"))]; v = J["bufferViews"][I["bufferView"]]; im = Image.open(io.BytesIO(B[v.get("byteOffset", 0):v.get("byteOffset", 0) + v["byteLength"]])).convert("RGB")
    for nd in J["nodes"]:
        if "matrix" in nd or "rotation" in nd or "scale" in nd: print("  注意：節點有變換", {k: nd[k] for k in ("matrix", "rotation", "scale", "translation") if k in nd})
    return np.concatenate(V), np.concatenate(N), np.concatenate(U), np.concatenate(F), im
def rot(ax, d): a = np.radians(d); c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]]) if ax == "x" else np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def view(V, U, F, im, ry, S=360):
    """簡單的軟體繪圖：每個三角形撒點，取最近的"""
    P = V @ rot("y", ry).T; T = np.asarray(im); n = 26; a, b = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, n)); k = a + b <= 1; a, b = a[k], b[k]; w = np.stack([1 - a - b, a, b], 1); X = np.einsum("kj,fjd->fkd", w, P[F]).reshape(-1, 3); Q = np.einsum("kj,fjd->fkd", w, U[F]).reshape(-1, 2)
    e1, e2 = P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]; nn = np.cross(e1, e2); nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-12; L = np.repeat(np.clip(nn @ np.array([.35, .5, .8]), 0, 1) * .75 + .3, w.shape[0])
    s = S * .92 / max(np.ptp(V[:, 1]), np.ptp(V[:, 0]), np.ptp(V[:, 2])); x = ((X[:, 0]) * s + S / 2).astype(int); y = (S * .96 - (X[:, 1] - V[:, 1].min()) * s).astype(int); c = T[(np.clip(Q[:, 1], 0, .9999) * T.shape[0]).astype(int), (np.clip(Q[:, 0], 0, .9999) * T.shape[1]).astype(int)] * L[:, None]
    ok = (x >= 0) & (x < S) & (y >= 0) & (y < S); o = np.argsort(X[ok, 2]); O = np.full((S, S, 3), 235, np.uint8); O[y[ok][o], x[ok][o]] = np.clip(c[ok][o], 0, 255); return O
for n in sys.argv[1:] or [p.stem for p in sorted((R / "assets_src/glb").glob("*.glb"))]:
    d = D.get(n, dict(h=1)); V, N, U, F, im = glb(R / f"assets_src/glb/{n}.glb"); M = rot("y", d.get("ry", 0)) @ rot("x", d.get("rx", 0)); V, N = V @ M.T, N @ M.T; lo, hi = V.min(0), V.max(0); k = d["h"] / (hi[1] - lo[1]); V = (V - [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]) * k; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
    lo, hi = V.min(0), V.max(0); s = max(hi - lo) / 65534; c = (lo + hi) / 2; m = len(V); assert m < 65536, (n, m)
    P4 = np.zeros((m, 4), np.int16); P4[:, :3] = np.round((V - c) / s); N4 = np.zeros((m, 4), np.int8); N4[:, :3] = np.round(N * 127); C4 = np.full((m, 4), 255, np.uint8); UV = np.clip(U, 0, 1); UV[:, 1] = 1 - UV[:, 1]; U2 = np.round(UV * 65535).astype(np.uint16); I = F.astype(np.uint16).ravel()
    H = json.dumps(dict(n=m, i=len(I), s=float(s), c=[float(q) for q in c], uv=True)).ljust(196).encode(); (R / f"public/mesh/{n}.bin").write_bytes(struct.pack("<I", len(H)) + H + P4.tobytes() + N4.tobytes() + C4.tobytes() + U2.tobytes() + I.tobytes())
    im.resize((512, 512), Image.LANCZOS).save(R / f"art/tex/p_{n}.webp", quality=92); (R / ".shots/body").mkdir(parents=True, exist_ok=True); Image.fromarray(np.concatenate([view(V, U, F, im, a) for a in (0, 90, 180, 270)], 1)).save(R / f".shots/body/{n}.jpg", quality=88); print(n, "點", m, "面", len(I) // 3, "寬高深", np.round(hi - lo, 2), f"{(R / f'public/mesh/{n}.bin').stat().st_size // 1024} KB", flush=True)
