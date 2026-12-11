"""Membuat gambar pratinjau (deretan beberapa frame) untuk README gaya.

Pakai: python3 _umum/alat/pratinjau.py frames pratinjau.jpg 100,230,440,560,700
"""
import sys
from pathlib import Path
from PIL import Image

folder, out, nums = Path(sys.argv[1]), sys.argv[2], [int(n) for n in sys.argv[3].split(",")]
ims = [Image.open(folder / f"f_{n:05d}.jpg") for n in nums]
w = 240 if ims[0].height > ims[0].width else 400
ims = [im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) for im in ims]
sheet = Image.new("RGB", (w * len(ims) + 8 * (len(ims) - 1), ims[0].height), (24, 24, 28))
for i, im in enumerate(ims):
    sheet.paste(im, (i * (w + 8), 0))
sheet.save(out, quality=82)
print(out, sheet.size)
