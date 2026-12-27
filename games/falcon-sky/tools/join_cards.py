"""把南方四張羽毛卡片接到原本十二張下面：python tools/join_cards.py（先用 shot.mjs 跑 tools/scenes/cards_south.txt）"""
from PIL import Image
a = Image.open('art/cards.png' if __import__('os').path.exists('art/cards.png') else 'public/tex/cards.webp').convert('RGB').crop((0, 0, 768, 576)); b = Image.open('art/cards_south.png').convert('RGB').crop((0, 0, 768, 192))
o = Image.new('RGB', (768, 768)); o.paste(a, (0, 0)); o.paste(b, (0, 576)); o.save('public/tex/cards.webp', quality=82, method=6); print(o.size)
