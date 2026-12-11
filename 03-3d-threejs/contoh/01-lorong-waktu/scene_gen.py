#!/usr/bin/env python3
"""Sumber tunggal untuk kamera, tokoh, gerbang waktu. Dipakai oleh JS (scene.js) dan audio (sfx.py).

Pakai: python3 scene_gen.py   (menulis scene.js dan scene.json di folder ini; butuh numpy)
"""
import json
import os
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))

FPS = 30
DUR = 6.0
N = int(FPS * DUR)
t = np.arange(N) / FPS


def sstep(a, b, x):
    x = np.clip((x - a) / (b - a), 0, 1)
    return x * x * (3 - 2 * x)


# ---- kecepatan kamera (m/s)
V = 5.6
v = V * sstep(0, 0.9, t) * (1 - 0.91 * sstep(3.5, 6.0, t))
zc = 5.0 - np.concatenate([[0], np.cumsum((v[1:] + v[:-1]) / 2 / FPS)])


def zcam(tt):
    return float(np.interp(tt, t, zc))


cam_x = 0.10 * np.sin(2 * np.pi * 0.17 * t + 0.6) + 0.012 * np.sin(2 * np.pi * 1.7 * t)
cam_y = 0.92 + 0.14 * sstep(0, 6, t) + 0.012 * np.sin(2 * np.pi * 1.3 * t + 1.0)
tg_x = 0.35 * np.sin(2 * np.pi * 0.11 * t + 1.0) * (1 - sstep(3.5, 6, t))
tg_y = 1.0 + 1.9 * sstep(3.0, 6.0, t) + 0.04 * np.sin(2 * np.pi * 0.4 * t)
roll = np.deg2rad(0.9) * np.sin(2 * np.pi * 0.21 * t + 0.4) * (1 - sstep(4, 6, t))
fov = 66 - 14 * sstep(2.2, 6.0, t)

cam = []
for i in range(N):
    cam.append(dict(
        pos=[float(cam_x[i]), float(cam_y[i]), float(zc[i])],
        tgt=[float(tg_x[i]), float(tg_y[i]), float(zc[i] - 12)],
        roll=float(roll[i]), fov=float(fov[i])))

# ---- tokoh: (spesies, x, waktu lewat, kecepatan jalan, frekuensi siklus)
passes = [
    ("A", +0.85, 1.00, 0.95, 1.00),   # Australopithecus
    ("H", -0.85, 1.85, 1.05, 0.95),   # Homo habilis
    ("E", +0.95, 2.70, 1.25, 0.90),   # Homo erectus
    ("N", -0.95, 3.55, 1.20, 0.88),   # Neanderthal
]
figs = []
rng = np.random.default_rng(7)
for sp, x, tp, vv, ff in passes:
    z0 = zcam(tp) - vv * tp
    figs.append(dict(sp=sp, x=x, z0=z0, v=vv, f=ff, ph=float(rng.uniform(0, 6.28)), hero=False, pass_t=tp))
# sapiens pembawa obor: berhenti 4.8 m di depan kamera pada t=6
z_h6 = zcam(6.0) - 4.8
hv = 1.25
figs.append(dict(sp="S", x=0.0, z0=z_h6 - hv * 6.0, v=hv, f=0.85, ph=1.1, hero=True, pass_t=None))
# bayangan barisan nenek moyang jauh di kabut
ex = ["E", "A", "N", "H", "S", "E"]
for k, sp in enumerate(ex):
    zz = z_h6 - 10.0 - 8.0 * k - 1.15 * 6.0
    figs.append(dict(sp=sp, x=[0.9, -1.0, 0.7, -0.8, 1.0, -0.6][k], z0=zz,
                     v=1.15, f=0.9, ph=float(rng.uniform(0, 6.28)), hero=False, pass_t=None, extra=True))
# gerbang waktu
gates = [dict(z=2.0 - 6.5 * k) for k in range(10)]
for g in gates:
    # waktu kamera melewati gerbang (z kamera == z gerbang)
    idx = np.where(zc <= g["z"])[0]
    g["pass_t"] = float(t[idx[0]]) if len(idx) else None

scene = dict(fps=FPS, n=N, cam=cam, figs=figs, gates=gates,
             sun=[0.0, 0.123, -1.0])
with open(os.path.join(HERE, "scene.js"), "w") as fh:
    fh.write("const SCENE=" + json.dumps(scene) + ";")
with open(os.path.join(HERE, "scene.json"), "w") as fh:
    json.dump(scene, fh)
print("zc akhir", zc[-1], "hero z6", z_h6, "gerbang lewat:", [(round(g['z'], 1), g['pass_t']) for g in gates if g['pass_t']])
