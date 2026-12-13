#!/usr/bin/env python3
"""Write an *estimated* timeline.json from script.md — no audio needed.

Use this to animate before the voiceover exists (or in environments where TTS
can't reach the internet). Re-run voice.py later and the real timings replace these.

    python3 tools/timeline.py videos/001-why-is-the-sky-blue [--wps 2.7] [--gap 0.35]
"""
import argparse, json
from pathlib import Path
from common import read_script

ap = argparse.ArgumentParser()
ap.add_argument("video_dir", type=Path)
ap.add_argument("--wps", type=float, default=2.7, help="words per second (energetic narrator ~2.7)")
ap.add_argument("--gap", type=float, default=0.35, help="pause between sentences, seconds")
ap.add_argument("--lead", type=float, default=0.4, help="silence before first word")
a = ap.parse_args()

t, sentences, words = a.lead, [], []
for s in read_script(a.video_dir):
    start = t
    for w in s.split():
        d = max(0.18, len(w.strip(".,!?;:")) * 0.055 + 0.12) * (2.7 / a.wps)
        words.append({"word": w, "start": round(t, 3), "end": round(t + d, 3)})
        t += d
    sentences.append({"text": s, "start": round(start, 3), "end": round(t, 3)})
    t += a.gap
out = {"duration": round(t + 0.8, 2), "estimated": True, "sentences": sentences, "words": words}
(a.video_dir / "timeline.json").write_text(json.dumps(out, indent=1))
print(f"estimated timeline: {len(sentences)} sentences, {out['duration']}s -> {a.video_dir/'timeline.json'}")
