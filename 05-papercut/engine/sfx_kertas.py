"""Efek suara kertas (foley) sintetis: semburan derau tersaring.

Pakai: python3 sfx_kertas.py keluaran.wav --cues sfx.json --duration 26
Isi sfx.json: [["turn"|"fold"|"sweep", detik_mulai, durasi, volume, benih], ...]
"""

import argparse
from array import array
import json
import math
from pathlib import Path
import random
import wave

RATE = 48000
MAX_PEAK = 0.18

# Positions are relative to each gesture. The short releases make the sheet
# rustle in clusters and settle into silence between gestures.
GESTURES = {
    "turn": [(0.12, .078, .45), (.27, .124, .74), (.53, .055, .60), (.63, .098, .95), (.86, .054, .36)],
    "fold": [(0.17, .047, .55), (.32, .076, .86), (.44, .021, .61), (.62, .055, .54)],
    "sweep": [(0.10, .072, .52), (.30, .105, .78), (.51, .073, 1.0), (.68, .066, .66), (.87, .041, .33)],
}


def soften(cutoff):
    return -math.expm1(-math.tau * cutoff / RATE)


def cue(mix, kind, start, duration, gain, seed):
    rng = random.Random(seed)
    start_sample = round(start * RATE)
    end_sample = min(len(mix), round((start + duration) * RATE))
    for position, release, intensity in GESTURES[kind]:
        first = start_sample + round((position + rng.uniform(-.026, .026)) * duration * RATE)
        length = min(round(release * rng.uniform(.78, 1.22) * RATE), end_sample - first)
        attack = rng.uniform(.08, .31)
        high_cut = soften(rng.uniform(2000, 3600))
        bass_cut = soften(rng.uniform(420, 850))
        smoothing = soften(rng.uniform(1700, 2900))
        high = bass = grain = 0.0
        for index in range(length):
            t = index / max(1, length - 1)
            rise = min(1, t / attack)
            envelope = rise * rise * (1 - t) ** 2
            noise = rng.uniform(-1, 1)
            high += (noise - high) * high_cut
            bass += (high - bass) * bass_cut
            grain += (high - bass - grain) * smoothing
            mix[first + index] += gain * intensity * envelope * grain


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("output")
    parser.add_argument("--cues", type=Path, required=True)
    parser.add_argument("--duration", type=float, default=8)
    options = parser.parse_args()
    mix = [0.0] * round(RATE * options.duration)
    for event in json.loads(options.cues.read_text(encoding="utf-8")):
        cue(mix, *event)
    peak = max(map(abs, mix), default=0)
    if peak:
        # Keep the quiet fibers audible without bringing the sharp folds forward.
        drive = 3.4
        scale = MAX_PEAK * 32767 / math.atan(drive)
        samples = array("h", (round(math.atan(drive * value / peak) * scale) for value in mix))
    else:
        samples = array("h", [0]) * len(mix)
    with wave.open(options.output, "wb") as out:
        out.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        out.writeframes(samples.tobytes())


if __name__ == "__main__":
    main()
