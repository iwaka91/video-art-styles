"""Efek suara Lorong Waktu (sintesis): dengung gerbang, langkah, obor, desir. Pakai: python3 sfx.py keluaran.wav (butuh numpy, scipy; jalankan scene_gen.py dulu)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
import json
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
sc = json.load(open(os.path.join(HERE, "scene.json")))
FPS = sc["fps"]
DUR = 6.0
n = int(SR * DUR)
rng = np.random.default_rng(11)
L = np.zeros(n)
R = np.zeros(n)
cam = np.array([c["pos"] for c in sc["cam"]])


def camat(t):
    return np.array([np.interp(t, np.arange(len(cam)) / FPS, cam[:, i]) for i in range(3)])


def add(sig, t0, gain=1.0, pan=0.0):
    i0 = int(t0 * SR)
    if i0 >= n:
        return
    seg = sig[: n - i0]
    gl = gain * np.cos((pan + 1) * np.pi / 4)
    gr = gain * np.sin((pan + 1) * np.pi / 4)
    L[i0:i0 + len(seg)] += seg * gl
    R[i0:i0 + len(seg)] += seg * gr


def lp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc, "low", fs=SR, output="sos"), x)


def hp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc, "high", fs=SR, output="sos"), x)


def bp(x, lo, hi, o=2):
    return signal.sosfilt(signal.butter(o, [lo, hi], "band", fs=SR, output="sos"), x)


def env(m, a, d):
    t = np.arange(m) / SR
    return np.minimum(t / a, 1) * np.exp(-t / d)


# ---------- angin (dasar) ----------
t = np.arange(n) / SR
for ch, arr in enumerate((L, R)):
    w = rng.standard_normal(n)
    wl = lp(w, 700) * 0.5 + bp(w, 900, 2400) * 0.15
    mod = 0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * t + ch * 1.7) * np.sin(2 * np.pi * 0.11 * t + 0.4)
    swell = 0.35 + 0.65 * np.clip(t / 5.4, 0, 1) ** 1.5
    arr += wl * mod * swell * 0.20

# ---------- gemuruh rendah ----------
rum = lp(rng.standard_normal(n), 90, 4) * (np.clip(t / 5.3, 0, 1) ** 2) * 1.8
sub = np.sin(2 * np.pi * 42 * t) * (np.clip((t - 3.5) / 2.0, 0, 1) ** 2) * 0.10
L += rum * 0.55 + sub
R += rum * 0.55 + sub

# ---------- langkah kaki ----------
def step_sound(vol):
    m = int(0.26 * SR)
    tt = np.arange(m) / SR
    thud = np.sin(2 * np.pi * (78 - 40 * tt / 0.26) * tt) * np.exp(-tt / 0.055)
    crunch = hp(rng.standard_normal(m), 1200) * np.exp(-tt / 0.03) * 0.35
    soft = lp(rng.standard_normal(m), 600) * np.exp(-tt / 0.07) * 0.6
    return (thud * 0.9 + soft + crunch) * vol


for fg in sc["figs"]:
    if fg.get("extra"):
        continue
    # entakan tumit: sin(phi)=1 pada tiap kaki -> phi = pi/2 + k*pi
    for k in range(0, 40):
        phi = np.pi / 2 + k * np.pi
        tt = (phi - fg["ph"]) / (2 * np.pi * fg["f"])
        if tt < 0 or tt > DUR:
            continue
        zf = fg["z0"] + fg["v"] * tt
        c = camat(tt)
        dx, dz = fg["x"] - c[0], zf - c[2]
        d = float(np.hypot(dx, dz))
        if d > 28:
            continue
        vol = 0.9 / (1 + 0.35 * d) ** 1.4
        if fg["hero"]:
            vol *= 1.15
        pan = float(np.clip(dx / max(0.8, abs(dz) * 0.5 + 0.8), -1, 1)) * 0.8
        add(step_sound(vol * (0.9 + 0.2 * rng.random())), tt, 1.0, pan)

# ---------- hembusan saat tokoh lewat ----------
for fg in sc["figs"]:
    tp = fg.get("pass_t")
    if not tp:
        continue
    m = int(0.55 * SR)
    tt = np.arange(m) / SR
    nz = rng.standard_normal(m)
    # sapuan frekuensi naik-turun (efek lewat)
    y = np.zeros(m)
    seg = 12
    for i in range(seg):
        a, b = i * m // seg, (i + 1) * m // seg
        fc = 500 + 2200 * np.exp(-((i / seg - 0.42) ** 2) / 0.05)
        y[a:b] = bp(nz[a:b], fc * 0.6, fc * 1.4, 1)
    y = y * np.sin(np.pi * np.clip(tt / 0.55, 0, 1)) ** 2
    pan = 0.75 * np.sign(fg["x"])
    add(y * 0.55, tp - 0.25, 1.0, pan)

# ---------- kilau gerbang waktu ----------
def chime(f0, dur=1.6):
    m = int(dur * SR)
    tt = np.arange(m) / SR
    y = np.zeros(m)
    for ratio, g, dec in ((1, 1.0, 0.9), (2.76, 0.5, 0.5), (5.4, 0.28, 0.3), (8.93, 0.14, 0.18)):
        y += g * np.sin(2 * np.pi * f0 * ratio * tt + rng.random() * 6) * np.exp(-tt / dec)
    y *= np.minimum(tt / 0.004, 1)
    return y


gi = 0
for g in sc["gates"]:
    tp = g.get("pass_t")
    if tp is None or tp > 5.6:
        continue
    f0 = 520 * (1.122 ** gi)
    add(chime(f0) * 0.07, tp, 1.0, (-0.3 if gi % 2 else 0.3))
    # desir lembut saat melewati cincin
    m = int(0.35 * SR)
    sw = hp(rng.standard_normal(m), 2500) * np.sin(np.pi * np.arange(m) / m) ** 2 * 0.10
    add(sw, tp - 0.15, 1.0, 0)
    gi += 1

# ---------- api obor ----------
tc = np.arange(n) / SR
fire_gain = np.clip((tc - 2.2) / 3.2, 0, 1) ** 1.3
crack = np.zeros(n)
for _ in range(120):
    t0 = rng.uniform(2.4, 5.9)
    i0 = int(t0 * SR)
    m = int(rng.uniform(0.004, 0.02) * SR)
    c = hp(rng.standard_normal(m), 1800) * np.exp(-np.arange(m) / (m / 4)) * rng.uniform(0.2, 1.0)
    crack[i0:i0 + m] += c[: n - i0][:m]
hiss = bp(rng.standard_normal(n), 800, 4500) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * tc + rng.random())) * 0.03
fire = (crack * 0.22 + hiss) * fire_gain
L += fire * 0.9
R += fire * 1.0

# ---------- dentuman halus + riser akhir ----------
m = int(1.6 * SR)
tt = np.arange(m) / SR
riser = hp(rng.standard_normal(m), 900) * (tt / 1.6) ** 3 * 0.10
add(riser, 3.95, 1.0, 0)
bm = int(1.4 * SR)
tb = np.arange(bm) / SR
boom = (np.sin(2 * np.pi * (58 - 18 * tb) * tb) * np.exp(-tb / 0.55) * 0.55
        + lp(rng.standard_normal(bm), 160) * np.exp(-tb / 0.25) * 0.3)
add(boom, 5.45, 1.0, 0)

# ---------- reverb ----------
ir_n = int(1.3 * SR)
ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / (0.32 * SR))
ir = lp(ir, 5500)
ir /= np.sqrt(np.sum(ir ** 2))
wet_l = signal.fftconvolve(L, ir)[:n]
wet_r = signal.fftconvolve(R, np.roll(ir, 37))[:n]
L = L * 0.82 + wet_l * 0.22
R = R * 0.82 + wet_r * 0.22

# ---------- akhir ----------
fade = np.minimum(t / 0.05, 1) * np.clip((DUR - t) / 0.3, 0, 1)
L *= fade
R *= fade
pk = max(np.abs(L).max(), np.abs(R).max())
out = np.stack([L, R], 1) / pk * 0.85
wavfile.write(sys.argv[1] if len(sys.argv) > 1 else "sfx.wav", SR, (out * 32767).astype(np.int16))
print("ok", pk)
