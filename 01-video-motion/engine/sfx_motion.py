#!/usr/bin/env python3
"""Efek suara halus (sintesis, bebas hak cipta) untuk Video Motion 2D.

Pakai: python3 sfx_motion.py sfx.json keluaran.wav --durasi 28.5
Isi sfx.json: [[detik, "jenis"], ...]
Jenis: pop, pop_lo, whoosh, whoosh_s, chime, ding, tick, slide, rise, boing, flap, squish, gulp, drop, sprout, stamp, stamp_s
Butuh numpy.
"""
import argparse, json, wave
import numpy as np
SR = 48000
rng = np.random.default_rng(7)
ap = argparse.ArgumentParser(); ap.add_argument("events"); ap.add_argument("output"); ap.add_argument("--durasi", type=float, required=True)
opt = ap.parse_args()
ev = json.load(open(opt.events, encoding="utf-8"))
TOTAL = opt.durasi

def tt(d): return np.arange(int(d * SR)) / SR
def lp(x, a):
    y = np.zeros_like(x); s = 0.0
    for i, v in enumerate(x): s += a * (v - s); y[i] = s
    return y
def pop(f0=560, f1=300, d=.09, amp=.22):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d); ph = 2 * np.pi * np.cumsum(f) / SR
    return amp * np.sin(ph) * np.exp(-t / (d * .35)) * np.minimum(1, t / .003)
def tick(amp=.06):
    t = tt(.02); return amp * np.sin(2 * np.pi * 2200 * t) * np.exp(-t / .004)
def whoosh(d=.7, amp=.2):
    t = tt(d); x = rng.standard_normal(len(t)); out = np.zeros(len(t)); s = 0.0
    for i in range(len(t)):
        p = t[i] / d; a = .02 + .25 * np.sin(np.pi * p) ** 2; s += a * (x[i] - s); out[i] = s
    return amp * out * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2 * 1.3
def flap(n=4, amp=.12):
    out = np.zeros(int((.12 * n + .2) * SR))
    for k in range(n):
        w = whoosh(.11, amp * (1 - .15 * k)); o = int(k * .12 * SR); out[o:o + len(w)] += w
    return out
def ding(f=1320, amp=.12, d=.8):
    t = tt(d)
    return amp * (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*1.5*t) + .25*np.sin(2*np.pi*f*2.01*t)) * np.exp(-t/.18) * np.minimum(1, t/.002)
def chime(amp=.09):
    out = np.zeros(int(1.0 * SR))
    for i, f in enumerate([1047, 1319, 1568, 2093]):
        d = ding(f, amp, .7); o = int(i * .07 * SR); out[o:o + len(d)] += d
    return out
def slide(amp=.1):
    d = .55; t = tt(d); f = 260 * (900 / 260) ** (t / d); return amp * np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/d)
def rise(amp=.07):
    d = .7; t = tt(d); f = 300 * (900 / 300) ** (t / d); return amp * np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/d) ** .5
def boing(amp=.12):
    d = .45; t = tt(d); f = 220 + 160 * np.sin(2*np.pi*7*t) * np.exp(-t/.2) + 120 * t
    return amp * np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t/.18)
def squish(amp=.12):
    t = tt(.16); nz = lp(rng.standard_normal(len(t)), .08) * np.exp(-t/.05)
    return amp * (nz * 2.5 + .4 * np.sin(2*np.pi*(140 - 300*t)*t) * np.exp(-t/.06))
def gulp(amp=.14): return pop(240, 520, .12, amp)
def drop(amp=.1): return pop(900, 380, .12, amp)
def sprout(amp=.07):
    d = .3; t = tt(d); f = 500 * (1400 / 500) ** (t / d); return amp * np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/d)
def stamp(amp=.24):
    t = tt(.25); s = np.sin(2*np.pi*95*t*(1 - .3*t)) * np.exp(-t/.07)
    return amp * (s + .8 * lp(rng.standard_normal(len(t)), .15) * np.exp(-t/.03))

LIB = {'whoosh': lambda: whoosh(), 'whoosh_s': lambda: whoosh(.35, .14), 'pop': lambda: pop(), 'pop_lo': lambda: pop(260, 120, .12, .14),
       'flap': lambda: flap(), 'chime': lambda: chime(), 'ding': lambda: ding(), 'tick': lambda: tick(), 'slide': lambda: slide(),
       'rise': lambda: rise(), 'boing': lambda: boing(), 'squish': lambda: squish(), 'gulp': lambda: gulp(),
       'drop': lambda: drop(), 'sprout': lambda: sprout(), 'stamp': lambda: stamp(), 'stamp_s': lambda: stamp(.15)}
mix = np.zeros(int((TOTAL + 1) * SR))
cache = {}
for t, k in ev:
    if k not in cache or k in ('whoosh', 'whoosh_s', 'squish', 'flap'): cache[k] = LIB[k]()
    s = cache[k] * (0.85 + .3 * rng.random() if k == 'pop' else 1)
    o = int(t * SR)
    if o >= len(mix): continue
    mix[o:o + len(s)] += s[:len(mix) - o]
mix = np.clip(mix[:int(TOTAL * SR)] * .5, -1, 1)
w = wave.open(opt.output, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()
print(len(ev), "efek, durasi", TOTAL)
