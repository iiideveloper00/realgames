"""Codex 雲端產圖（不佔顯卡）。python tools/codex_img.py [名稱…] -> art/*.png；自己記帳，不碰共用帳本。"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.path.insert(0, r"E:\1000_claude\digital_director\gateway")
import agents
ART = Path(__file__).resolve().parent.parent / "art"; agents.LEDGER = ART / "ledger.json"; agents.IMAGE_BUDGET = 40
PET = ("Square extreme macro photograph texture of the surface of ONE single flower petal, completely filling the frame edge to edge with petal tissue only, no background visible, "
       "backlit by soft sun so the tissue glows translucent, fine parallel veins running from bottom centre (petal base) to the top edge (petal tip), delicate cell-level sheen, even exposure, no drop shadows, no text. Petal: ")
TEX = ("Square seamless tileable photographic PBR albedo texture for a realistic video game, flat even lighting, no vignette, no perspective, uniform detail edge to edge, no text. Subject: ")
BACK = ("Very wide panoramic background plate, photorealistic macro photography from the eye level of a tiny insect in a wild flower meadow: the far background is completely out of focus, creamy bokeh, soft round light discs. "
        "Bottom third: blurred meadow of grasses with soft blobs of red, white, yellow and violet flowers. Middle: blurred dark green woodland edge on the horizon, perfectly level horizon at 40 percent height from the bottom. Top: sky. No sharp objects, no foreground stems, no animals, no text, uniform composition left to right so it can be mirrored. ")
JOBS = {
 "poppy": PET + "scarlet red corn poppy, silky crinkled crepe-paper folds, colour from deep crimson near the base to luminous orange-red at the tip, a soft blackish blotch only at the very bottom centre.",
 "daisy": PET + "oxeye daisy ray petal, luminous warm white with subtle grey-lilac long grooves, faint yellow-green tint at the very bottom.",
 "sunflower": PET + "sunflower ray petal, luminous golden yellow, deeper orange at the base, long parallel ridges.",
 "foxglove": PET + "inside surface of a foxglove bell, luminous magenta-pink fading to pale cream white in the central vertical band, with irregular dark maroon spots each with a pale ring scattered in that central band, tiny fine white hairs.",
 "disc": "Square photograph, straight top-down orthographic macro view of the centre disc of a sunflower exactly filling the frame as a circle touching all four edges: hundreds of tiny tubular florets in perfect Fibonacci spirals, greenish buds in the middle, ring of opened golden florets with brown anthers and yellow pollen grains toward the rim, corners filled with the same florets, even soft light, tack sharp, no petals, no text.",
 "wax": TEX + "natural fresh beeswax surface, warm amber honey-yellow, semi translucent, tiny pits, soft scratches, subtle tone variation from pale cream to deep gold, no hexagons.",
 "wing": "Square scientific macro photograph of ONE single honey bee forewing, laid flat, seen exactly from above, the wing root at the bottom centre and the wing tip at the top, the wing vertical and filling the frame from bottom to top, delicate dark brown veins forming the typical honey bee cell pattern, transparent membrane, on a perfectly uniform pure white background, no body, no shadow, no text.",
 "back_day": BACK + "Sky: soft pale blue with hazy white summer light, late morning sun glow at the upper centre, fresh and bright.",
 "back_dusk": BACK + "Sky: golden hour just before sunset, glowing honey-gold and soft peach light, low sun glow at the centre near the horizon, meadow rim-lit in gold.",
 "bark": TEX + "very old oak tree bark, deep vertical furrows, grey-brown ridges, patches of green moss and pale lichen.",
}
G = ("Photorealistic in-game screenshot of a next-generation nature game, wide 2.2:1 cinematic frame, no interface, no text. Third-person chase camera directly behind and slightly above a single realistic western honey bee worker (fuzzy golden-tan thorax with fine hairs catching rim light, dark brown abdomen with thin pale hair bands, translucent veined wings), the bee is about a quarter of the frame height, slightly below the centre. Macro photography look, shallow depth of field, natural colours. Scene: ")
JOBS |= {
 "ref/meadow": G + "the bee flies low over a dense wild meadow at morning, towering grass blades and backlit red poppies and white daisies like buildings around it, sun haze, floating pollen, a distant glowing flower patch.",
 "ref/foxglove": G + "the bee flies up to a giant foxglove tower with hanging magenta bells, sunlight glowing through the petal walls, spotted throats, soft dark green blurred background.",
 "ref/hive": G + "inside a wild beehive in a hollow tree, the bee crawls up a vertical wall of real beeswax honeycomb that fills the frame, warm light glowing from behind through translucent amber wax walls, deep dark cells with glossy nectar, some capped cells with wrinkled matte wax caps, some cells deep with pearly curled larvae at the bottom, multi-coloured pollen cells, many other fuzzy bees walking, dark hollow around, rich contrast between deep brown shadows and glowing gold.",
 "ref/dance": "Photorealistic macro photograph looking straight at a vertical beeswax honeycomb inside a dark hive: a ring of a dozen fuzzy honey bees facing inward watches one bee in the centre that dances, warm amber backlight through translucent wax, deep dark cells, strong contrast, shallow depth of field, wide 2.2:1 frame, no text.",
 "ref/ball": "Photorealistic macro photograph: a dense living ball of hundreds of overlapping honey bees clustered around a trapped giant hornet on the bark next to a tree hollow, the ball glows from inside with heat, dark ember red in the gaps to golden orange, individual fuzzy striped bees and wings clearly visible all over the surface, dark blurred meadow behind, wide 2.2:1 frame, no text.",
 "ref/swarm": "Photorealistic wide 2.2:1 frame: thousands of honey bees fly as one long loose river-like swarm away from the camera over a wild flower meadow toward a big old tree against a golden setting sun, near bees large and sharp with motion-blurred wings and rim light, far bees tiny specks, warm haze, no text.",
}
C = ("Square extreme macro photograph looking exactly straight down at natural honeycomb, one single regular hexagon cell perfectly centred with a flat edge on the left and right and points at top and bottom, the hexagon touches the top and bottom of the frame, orthographic, no perspective, soft even diffuse light, natural real beeswax and hive colours, tack sharp, no bees, no text. The cell: ")
JOBS |= {
 "cell/honey": C + "is sealed with a fresh handmade wax cap: pale golden cream, gently domed, finely wrinkled and pitted matte wax with subtle wet amber patches, its border melts into the wall.",
 "cell/brood": C + "is sealed with a capped brood lid: porous fibrous tan-brown slightly domed wax cap with tiny pores.",
 "cell/pollen": C + "is packed with compressed bee pollen, coarse grainy pellets in layers of mustard yellow, orange and a little rust brown, matte.",
 "cell/larva": C + "is open and deep with dark amber translucent walls; at the bottom lies one plump pearly-white glossy honey bee larva curled in a C shape with clear body segments in a little milky royal jelly, occupying about half of the cell width.",
 "cell/nectar": C + "is open and half filled with clear glossy dark-amber nectar with a curved meniscus and one soft window reflection, translucent glowing wax walls.",
 "cell/empty": C + "is open and empty: deep translucent amber wax walls glowing with light from behind, the bottom is a faceted three-rhombus pyramid base in darker honey brown.",
}
def run(k):
    out = ART / f"{k}.png"
    if out.exists(): return "skip " + k
    for _ in range(2):
        try: err = agents.imagegen(JOBS[k], out)
        except Exception as e: err = repr(e)
        if err is None: return "ok " + k
    return f"FAIL {k}: {err}"
with ThreadPoolExecutor(2) as ex:
    for m in ex.map(run, sys.argv[1:] or [k for k in JOBS]): print(m, flush=True)
