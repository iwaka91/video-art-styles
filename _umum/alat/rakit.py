"""Merakit frame JPEG menjadi MP4, dengan narasi, efek suara, dan subtitle (opsional).

Pakai (dari folder akar repo):
    python3 _umum/alat/rakit.py frames hasil.mp4 --timeline <folder-contoh>/timeline.json
        [--narasi narasi.wav] [--sfx efek.wav] [--srt subtitle.srt]

- Tanpa --narasi dan --sfx, video tetap diberi trek audio senyap (aman diunggah ke sosmed).
- Subtitle dibakar di zona aman (vertikal: sekitar y 1570-1700). Butuh FFmpeg dengan libass.
- Suara dinormalkan ke -17,5 LUFS; efek suara dicampur pelan (volume 0,38).
"""
import argparse
import json
import re
import subprocess
import tempfile
from pathlib import Path


def ass_time(t):
    h, m, rest = t.strip().split(":")
    s, ms = rest.replace(".", ",").split(",")
    cs = round(int(ms) / 10)
    total = ((int(h) * 60 + int(m)) * 60 + int(s)) * 100 + cs
    sec, cs = divmod(total, 100)
    return f"{sec // 3600}:{sec // 60 % 60:02d}:{sec % 60:02d}.{cs:02d}"


def srt_to_ass(srt, ass, w, h):
    vertical = h > w
    size = 50 if vertical else 46
    margin_v = 230 if vertical else 70        # jarak dari bawah: di atas zona tombol aplikasi
    margin_lr = 110 if vertical else 160
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {w}
PlayResY: {h}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,DejaVu Sans,{size},&H00FFFFFF,&H00FFFFFF,&H00201A16,&H80000000,-1,0,0,0,100,100,0,0,1,4,2,2,{margin_lr},{margin_lr},{margin_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    rows = []
    for block in re.split(r"\n\s*\n", Path(srt).read_text(encoding="utf-8").strip()):
        lines = block.splitlines()
        if len(lines) < 3:
            continue
        a, b = lines[1].split("-->")
        # *kata* ditulis kuning sebagai sorotan kata penting
        text = r"\N".join(lines[2:])
        text = re.sub(r"\*(.+?)\*", r"{\\c&H3FD7FF&}\1{\\c&HFFFFFF&}", text)
        rows.append(f"Dialogue: 0,{ass_time(a)},{ass_time(b)},Sub,,0,0,0,,{text}")
    Path(ass).write_text(head + "\n".join(rows) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("frames", type=Path)
    ap.add_argument("output", type=Path)
    ap.add_argument("--timeline", type=Path, required=True)
    ap.add_argument("--narasi", type=Path)
    ap.add_argument("--sfx", type=Path)
    ap.add_argument("--srt", type=Path)
    o = ap.parse_args()

    cfg = json.loads(o.timeline.read_text(encoding="utf-8"))
    fps, w, h = cfg["fps"], cfg.get("width", 1080), cfg.get("height", 1920)
    count = cfg.get("totalFrames") or round(cfg["duration"] * fps)
    dur = count / fps
    missing = [n for n in range(count) if not (o.frames / f"f_{n:05d}.jpg").is_file()]
    if missing:
        raise SystemExit(f"{len(missing)} frame belum ada, mis. frame {missing[0]}.")

    tmp = Path(tempfile.mkdtemp())
    cmd = ["ffmpeg", "-hide_banner", "-v", "warning", "-y", "-thread_queue_size", "64", "-framerate", str(fps),
           "-i", str(o.frames / "f_%05d.jpg")]
    vf = f"scale={w}:{h}:flags=lanczos,format=yuv420p"
    if o.srt:
        ass = tmp / "sub.ass"
        srt_to_ass(o.srt, ass, w, h)
        vf += f",ass={ass.as_posix()}"

    audio, k = [], 1
    for src in (o.narasi, o.sfx):
        if src:
            cmd += ["-i", str(src)]
            audio.append(k)
            k += 1
    if not audio:
        cmd += ["-f", "lavfi", "-t", f"{dur}", "-i", "anullsrc=r=48000:cl=stereo"]
        fc = f"[0:v]{vf}[v];[1:a]anull[a]"
    else:
        parts, labels = [], []
        if o.narasi:
            parts.append(f"[{audio[0]}:a]highpass=f=75,loudnorm=I=-17.5:TP=-2:LRA=8,aresample=48000[n]")
            labels.append("[n]")
        if o.sfx:
            parts.append(f"[{audio[-1]}:a]aresample=48000,volume=0.38[s]")
            labels.append("[s]")
        mix = "".join(labels) + (f"amix=inputs={len(labels)}:duration=longest:normalize=0[a]" if len(labels) > 1 else "anull[a]")
        fc = f"[0:v]{vf}[v];" + ";".join(parts) + ";" + mix
    cmd += ["-filter_complex", fc, "-map", "[v]", "-map", "[a]", "-t", f"{dur}",
            "-c:v", "libx264", "-preset", "fast", "-crf", "19",
            "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart", str(o.output)]
    subprocess.run(cmd, check=True)
    print(f"Selesai: {o.output} ({dur:.1f} detik, {w}x{h})")


if __name__ == "__main__":
    main()
