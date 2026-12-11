"""Efek suara papan tulis: "pop" halus saat benda muncul dan desis sapuan penghapus.

Pakai: python3 sfx_kapur.py sfx.json keluaran.wav
Isi sfx.json: {"durasi": 21.5, "pop": [detik, ...], "sapuan": [[mulai, selesai], ...]}
Butuh numpy.
"""
import json
import sys
import wave

import numpy as np

cfg = json.load(open(sys.argv[1], encoding="utf-8"))
SR = 44100
y = np.zeros(int(SR * cfg["durasi"]))
rng = np.random.default_rng(3)


def add(t, s):
    i = int(t * SR)
    j = min(len(y), i + len(s))
    if i < len(y):
        y[i:j] += s[:j - i]


for t in cfg.get("pop", []):
    n = int(.14 * SR)
    x = np.arange(n) / SR
    f = 520 + 260 * np.exp(-x * 30)
    add(t, .5 * np.sin(2 * np.pi * f * x) * np.exp(-x * 32))
for a, b in cfg.get("sapuan", []):
    n = int((b - a) * SR)
    x = np.linspace(0, 1, n)
    lp = np.convolve(rng.standard_normal(n), np.ones(60) / 60, "same")
    add(a, .35 * lp * np.sin(np.pi * x) ** 1.5 * 3)
y = np.clip(y * .6, -1, 1)
with wave.open(sys.argv[2], "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((y * 32767).astype(np.int16).tobytes())
print("ok", sys.argv[2])
