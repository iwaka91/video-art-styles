"""Membuat mouth.json (bukaan mulut 0..1 per frame) dari rekaman suara.

Pakai:
    python3 _umum/alat/mulut.py narasi.wav mouth.json --fps 30

Berkas selain WAV (mp3, m4a) diubah dulu lewat FFmpeg. Butuh numpy.
Hasilnya dipakai karakter: jaw = mouth[frame] || 0  (di bawah 0,02 dianggap diam).
"""
import argparse
import json
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np


def load(path):
    path = Path(path)
    if path.suffix.lower() != ".wav":
        tmp = Path(tempfile.mkdtemp()) / "a.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(path), "-ac", "1", "-ar", "48000", str(tmp)], check=True)
        path = tmp
    with wave.open(str(path)) as w:
        rate, ch, width = w.getframerate(), w.getnchannels(), w.getsampwidth()
        raw = w.readframes(w.getnframes())
    dtype = {1: np.int8, 2: np.int16, 4: np.int32}[width]
    x = np.frombuffer(raw, dtype=dtype).astype(np.float32)
    if ch > 1:
        x = x.reshape(-1, ch).mean(axis=1)
    return x / max(1.0, np.abs(x).max()), rate


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("output")
    ap.add_argument("--fps", type=float, default=30)
    ap.add_argument("--offset", type=float, default=0, help="geser (detik) bila suara mulai setelah frame 0")
    o = ap.parse_args()

    x, rate = load(o.audio)
    hop = rate / o.fps
    n = int(len(x) / hop) + int(o.offset * o.fps) + 1
    rms = np.zeros(n)
    for i in range(n):
        a = int((i / o.fps - o.offset) * rate)
        if a < 0 or a >= len(x):
            continue
        seg = x[a:a + int(hop * 1.5)]
        rms[i] = np.sqrt(np.mean(seg * seg)) if len(seg) else 0
    ref = np.percentile(rms[rms > 0], 95) if np.any(rms > 0) else 1
    v = np.clip(rms / ref, 0, 1) ** 0.8
    v[v < 0.08] = 0                                  # gerbang: suara napas/desis tidak membuka mulut
    v = np.convolve(v, [0.25, 0.5, 0.25], "same")   # haluskan supaya tidak bergetar
    Path(o.output).write_text(json.dumps([round(float(a), 3) for a in v]))
    print(f"{n} frame -> {o.output}")


if __name__ == "__main__":
    main()
