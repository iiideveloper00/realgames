"""Codex 雲端產圖（不佔本機顯卡）。 python tools/codex_img.py  -> art/*.png"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.path.insert(0, r"E:\1000_claude\digital_director\gateway")
import agents
ART = Path(__file__).resolve().parent.parent / "art"
TEX = ("Square seamless tileable photographic PBR albedo texture for a realistic video game. Straight orthographic view, "
       "flat even overcast lighting, no cast shadows, no vignette, no perspective, uniform detail edge to edge, no text, no objects. Subject: ")
KEY = " Isolated on a perfectly uniform flat pure magenta (#FF00FF) background, no shadow, no ground, no text."
SKY = (" Photorealistic, isolated on a perfectly uniform flat pure blue (#0000FF) background, whole cloud inside the frame with margin on all "
       "sides, soft wispy edges, neutral white and light grey colours only, sunlight from the upper left. No text, no landscape, no birds.")
JOBS = {
 "rock": TEX + "weathered pale grey limestone sea-cliff face with horizontal strata, cracks, ledges, small patches of ochre lichen; area about 8 by 8 metres.",
 "grass": TEX + "windswept coastal clifftop turf seen straight down: short muted green and straw-coloured grass, tiny patches of heather and bare soil; area about 6 by 6 metres.",
 "canopy": TEX + "aerial drone view straight down over a dense mixed temperate forest canopy, dark spruce crowns and lighter broadleaf crowns, natural irregular sizes; area about 90 by 90 metres.",
 "scree": TEX + "mountain scree and gravel with grey angular stones, sparse moss and dry alpine grass between; area about 6 by 6 metres.",
 "shingle": TEX + "wet beach shingle and coarse sand, small rounded grey and brown pebbles, a few shell fragments; area about 4 by 4 metres.",
 "cloud1": "A single large fair-weather cumulus cloud with flat slightly darker base and billowing cauliflower top, seen from the side." + SKY,
 "cloud2": "A single wide low cumulus cloud bank, elongated horizontally, ragged edges, flat grey base, seen from the side." + SKY,
 "cloud3": "A single towering cumulus congestus cloud, tall, dramatic volume and shading, seen from the side." + SKY,
 "cloud4": "A single small torn fluffy cumulus fractus cloud, light and wispy, seen from the side." + SKY,
 "spruce": "Photorealistic single flat Norway spruce branch spray, seen straight from above, main stem running vertically from bottom centre to the top, side twigs densely covered with dark green needles spreading left and right, filling the frame." + KEY,
 "leaves": "Photorealistic dense cluster of beech tree twigs with many small green leaves, roughly round bushy clump filling the frame, flat even light." + KEY,
 "icon": "Square mobile game app icon artwork, photorealistic: a peregrine falcon in a steep hunting stoop, wings tucked, head and yellow eye sharp, slate-blue back, barred white breast, streaking diagonally down in front of sunlit sea cliffs and golden evening light, strong motion blur in the background, cinematic. No text, no border, no logo.",
}
def run(k):
    out = ART / f"{k}.png"
    if out.exists(): return "skip " + k
    for _ in range(2):
        err = agents.imagegen(JOBS[k], out)
        if err is None: return "ok " + k
    return f"FAIL {k}: {err}"
names = sys.argv[1:] or list(JOBS)
with ThreadPoolExecutor(2) as ex:
    for m in ex.map(run, names): print(m, flush=True)
