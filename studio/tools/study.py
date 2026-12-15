#!/usr/bin/env python3
"""Study a reference video: cuts, pacing, hook frames, transcript -> a note in the brain's Video Bank.

    pip install faster-whisper            # optional, for transcripts (runs locally, free)
    python3 tools/study.py path/to/video.mp4 [more.mp4 ...] [--account @semigenius] [--url https://...] [--views 1.2M]

For each video it writes into brain/Bank/<slug>/:
    shots.jpg   one frame from every shot (what happens, in order)
    seconds.jpg one frame per second (catches whip-pans and dissolves that cut detection misses)
    hook.jpg    6 frames from the first 3 seconds (how it grabs you)
    stats.json  duration, shots, cuts per 10 s, words per second, % silence
    transcript  word-timed transcript (if faster-whisper is installed)
and a note brain/Bank/<slug>.md with the numbers filled in and an empty Breakdown for Claude.

Raw videos stay out of git (bank/inbox/ is ignored). Only the study output is kept.
"""
import argparse, json, re, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BANK = ROOT / "brain" / "Bank"

ap = argparse.ArgumentParser()
ap.add_argument("videos", nargs="+", type=Path)
ap.add_argument("--account", default="")
ap.add_argument("--url", default="")
ap.add_argument("--views", default="")
ap.add_argument("--threshold", type=float, default=0.3, help="scene-cut sensitivity (lower = more cuts)")
ap.add_argument("--no-transcript", action="store_true")
a = ap.parse_args()


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(p):
    j = json.loads(run(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(p)]).stdout)
    v = next(s for s in j["streams"] if s["codec_type"] == "video")
    num, den = map(int, v.get("avg_frame_rate", "30/1").split("/"))
    return {"duration": float(j["format"]["duration"]), "width": v["width"], "height": v["height"],
            "fps": round(num / den, 2) if den else 0, "has_audio": any(s["codec_type"] == "audio" for s in j["streams"])}


def cuts(p, thr):
    err = run(["ffmpeg", "-hide_banner", "-i", str(p), "-vf", f"select='gt(scene,{thr})',showinfo", "-an", "-f", "null", "-"]).stderr
    return [float(m) for m in re.findall(r"pts_time:([\d.]+)", err)]


def frame(p, t, out, w=360):
    run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t:.3f}", "-i", str(p), "-frames:v", "1", "-vf", f"scale={w}:-2", str(out)])


def tile(frames, out, cols):
    tmp = Path(tempfile.mkdtemp())
    for i, f in enumerate(frames):
        f.rename(tmp / f"f{i:03d}.jpg")
    rows = (len(frames) + cols - 1) // cols
    run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(tmp / "f%03d.jpg"), "-vf",
         f"tile={cols}x{rows}:padding=6:color=white", "-frames:v", "1", str(out)])


def silence_ratio(p, dur):
    err = run(["ffmpeg", "-hide_banner", "-i", str(p), "-af", "silencedetect=n=-35dB:d=0.3", "-vn", "-f", "null", "-"]).stderr
    total = sum(float(x) for x in re.findall(r"silence_duration: ([\d.]+)", err))
    return round(total / dur, 3) if dur else 0


def transcribe(p):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        return None
    import numpy as np
    # decode with ffmpeg ourselves (faster-whisper's own decoder breaks on some PyAV versions)
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
                         capture_output=True).stdout
    audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
    m = WhisperModel("base.en", device="cpu", compute_type="int8")
    segs, _ = m.transcribe(audio, word_timestamps=True, vad_filter=True)
    return [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
             "words": [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for w in (s.words or [])]}
            for s in segs]


for vid in a.videos:
    slug = re.sub(r"[^a-z0-9]+", "-", vid.stem.lower()).strip("-")[:60]
    out = BANK / slug
    out.mkdir(parents=True, exist_ok=True)
    info = probe(vid)
    dur = info["duration"]
    cs = cuts(vid, a.threshold)
    bounds = [0.0] + cs + [dur]
    shots = [(bounds[i], bounds[i + 1]) for i in range(len(bounds) - 1) if bounds[i + 1] - bounds[i] > 0.05]
    tmp = Path(tempfile.mkdtemp())

    # one frame per shot (cap at 30 by sampling evenly)
    pick = shots if len(shots) <= 30 else [shots[round(i * (len(shots) - 1) / 29)] for i in range(30)]
    fr = []
    for i, (s, e) in enumerate(pick):
        f = tmp / f"s{i:03d}.jpg"; frame(vid, (s + e) / 2, f); fr.append(f)
    tile(fr, out / "shots.jpg", cols=6 if info["height"] > info["width"] else 4)
    # hook: first 3 seconds
    hk = []
    for i in range(6):
        f = tmp / f"h{i}.jpg"; frame(vid, min(dur - 0.05, 0.1 + i * 0.55), f, w=300); hk.append(f)
    tile(hk, out / "hook.jpg", cols=6)
    # every second: cut detection misses whip-pans, match cuts and dissolves, so always keep a timeline
    run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(vid), "-vf",
         f"fps=1,scale=216:-2,tile=8x{max(1, -(-int(dur) // 8))}:padding=4:color=white", "-frames:v", "1", str(out / "seconds.jpg")])

    tr = None if a.no_transcript or not info["has_audio"] else transcribe(vid)
    words = sum(len(s["words"]) for s in tr) if tr else 0
    lens = [e - s for s, e in shots]
    stats = {
        "file": vid.name, "account": a.account, "url": a.url, "views": a.views, **info,
        "shots": len(shots), "avg_shot_s": round(sum(lens) / len(lens), 2) if lens else dur,
        "cuts_per_10s": round(len(cs) / dur * 10, 2) if dur else 0,
        "longest_shot_s": round(max(lens), 2) if lens else dur,
        "silence_ratio": silence_ratio(vid, dur) if info["has_audio"] else None,
        "words": words, "words_per_s": round(words / dur, 2) if dur and words else None,
        "first_line": tr[0]["text"] if tr else None,
    }
    (out / "stats.json").write_text(json.dumps(stats, indent=1))
    if tr:
        (out / "transcript.json").write_text(json.dumps(tr, indent=1))
        (out / "transcript.md").write_text("\n".join(f"`{s['start']:>6.2f}` {s['text']}" for s in tr) + "\n")

    note = BANK / f"{slug}.md"
    if not note.exists():
        note.write_text(f"""---
tags: [bank]
account: "{a.account}"
url: "{a.url}"
views: "{a.views}"
duration: {dur:.1f}
shots: {stats['shots']}
cuts_per_10s: {stats['cuts_per_10s']}
words_per_s: {stats['words_per_s']}
silence_ratio: {stats['silence_ratio']}
studied: false
---
# {vid.stem}

**Account:** {a.account or '?'} · **Views:** {a.views or '?'} · **Link:** {a.url or '?'}
**Format:** {info['width']}×{info['height']} @ {info['fps']} fps · {dur:.1f}s

## Numbers (auto)
- Shots: **{stats['shots']}** · avg {stats['avg_shot_s']}s · longest {stats['longest_shot_s']}s · **{stats['cuts_per_10s']} cuts / 10 s**
- Narration: {stats['words'] or '?'} words · **{stats['words_per_s'] or '?'} words/s** · silence {round((stats['silence_ratio'] or 0) * 100)}%
- Opening line: *{stats['first_line'] or '(no transcript)'}*

## Hook (first 3 s)
![[{slug}/hook.jpg]]

## Every shot
![[{slug}/shots.jpg]]

## Every second
![[{slug}/seconds.jpg]]

## Transcript
{'![[' + slug + '/transcript.md]]' if tr else '*(none: install faster-whisper)*'}

## Breakdown (Claude fills in)
- Premise / hook type:
- Story structure (beats):
- Character design (shape language, colours, face):
- Camera & environment:
- Captions style:
- Voice & music:
- Why it went viral (best guess):
- What we'd remake with our own character/script:
""")
    print(f"{vid.name}: {dur:.1f}s, {stats['shots']} shots, {stats['cuts_per_10s']} cuts/10s, "
          f"{stats['words_per_s']} words/s -> {note.relative_to(ROOT)}")
