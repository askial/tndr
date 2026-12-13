#!/usr/bin/env python3
"""Generate the voiceover + real word timings for a video.

    pip install edge-tts
    python3 tools/voice.py videos/001-why-is-the-sky-blue [--voice en-US-AndrewNeural] [--rate +8%]

Writes voice.mp3 and timeline.json (sentence + word timestamps) into the video folder.
edge-tts is free (Microsoft Edge read-aloud voices). It needs normal internet access, so run
it on your own computer. List voices with:  edge-tts --list-voices | grep en-

Good explainer voices: en-US-AndrewNeural (warm male), en-US-AvaNeural (bright female),
en-GB-RyanNeural (British male), en-US-BrianNeural (casual male).

To use ElevenLabs instead, generate voice.mp3 there, then run:
    python3 tools/align.py <video_dir>   (not built yet — ask Claude when you need it)
"""
import argparse, asyncio, json
from pathlib import Path
from common import read_script

ap = argparse.ArgumentParser()
ap.add_argument("video_dir", type=Path)
ap.add_argument("--voice", default="en-US-AndrewNeural")
ap.add_argument("--rate", default="+8%", help="speaking rate, e.g. +0%%, +10%%")
ap.add_argument("--pitch", default="+0Hz")
ap.add_argument("--gap", type=float, default=0.3, help="silence between sentences, seconds")
a = ap.parse_args()


async def say(text: str):
    import edge_tts
    kw = dict(rate=a.rate, pitch=a.pitch)
    try:
        c = edge_tts.Communicate(text, a.voice, boundary="WordBoundary", **kw)  # edge-tts >= 7
    except TypeError:
        c = edge_tts.Communicate(text, a.voice, **kw)
    audio, words = bytearray(), []
    async for chunk in c.stream():
        if chunk["type"] == "audio":
            audio += chunk["data"]
        elif chunk["type"] == "WordBoundary":
            s = chunk["offset"] / 1e7
            words.append({"word": chunk["text"], "start": s, "end": s + chunk["duration"] / 1e7})
    return bytes(audio), words


async def main():
    import subprocess, tempfile
    tmp = Path(tempfile.mkdtemp())
    sentences, words, parts, t = [], [], [], 0.4
    silence = lambda d, p: subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i",
        "anullsrc=r=24000:cl=mono", "-t", str(d), "-c:a", "libmp3lame", "-b:a", "48k", str(p)], check=True)
    lead = tmp / "lead.mp3"; silence(0.4, lead); parts.append(lead)
    gap = tmp / "gap.mp3"; silence(a.gap, gap)
    for i, s in enumerate(read_script(a.video_dir)):
        audio, ws = await say(s)
        p = tmp / f"s{i:03d}.mp3"; p.write_bytes(audio)
        dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                             "-of", "csv=p=0", str(p)]).strip())
        # map spoken words back onto the script's words so punctuation survives in captions
        script_words = s.split()
        for j, w in enumerate(ws):
            label = script_words[j] if len(ws) == len(script_words) else w["word"]
            words.append({"word": label, "start": round(t + w["start"], 3), "end": round(t + w["end"], 3)})
        sentences.append({"text": s, "start": round(t, 3), "end": round(t + dur, 3)})
        parts += [p, gap]
        t += dur + a.gap
        print(f"  {i+1:>2}. {dur:5.2f}s  {s}")
    lst = tmp / "list.txt"
    lst.write_text("".join(f"file '{p}'\n" for p in parts))
    out = a.video_dir / "voice.mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst),
                    "-c:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
    tl = {"duration": round(t + 0.8, 2), "voice": a.voice, "sentences": sentences, "words": words}
    (a.video_dir / "timeline.json").write_text(json.dumps(tl, indent=1))
    print(f"voice -> {out}   timeline -> {a.video_dir/'timeline.json'}   ({tl['duration']}s)")

asyncio.run(main())
