#!/usr/bin/env python3
"""FREE high-quality voiceover with Kokoro (open-source, Apache-2.0), plus word timings.

    pip install kokoro-onnx soundfile faster-whisper
    python3 tools/voice_kokoro.py videos/002-haaland-36 [--voice am_michael] [--speed 1.1] [--gap 0.12]
    python3 tools/voice_kokoro.py --samples "Your test line" voice1 voice2 ...   # audition voices

Runs fully offline after a one-time ~350 MB model download (cached in ~/.cache/tndr/kokoro).
Works in Claude's cloud sandbox too (unlike edge-tts). Writes voice.mp3 + timeline.json.

Word timings: each sentence is generated separately (exact sentence start/end), then
faster-whisper aligns words inside it. If whisper isn't installed, words are spread by length.

Voices worth trying: am_michael (warm US male), am_fenrir (deeper US), am_puck (energetic US),
am_echo, am_onyx, bm_george / bm_lewis / bm_daniel (British male), af_heart / af_bella (US female).
"""
import argparse, json, re, subprocess, sys, tempfile, urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import read_script

CACHE = Path.home() / ".cache" / "tndr" / "kokoro"
FILES = {
    "kokoro-v1.0.onnx": "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx",
    "voices-v1.0.bin": "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin",
}

ap = argparse.ArgumentParser()
ap.add_argument("video_dir", nargs="?", type=Path)
ap.add_argument("--voice", default="am_michael")
ap.add_argument("--speed", type=float, default=1.1, help="1.0 = normal; 1.1-1.2 suits fast-paced shorts")
ap.add_argument("--gap", type=float, default=0.12, help="pause between lines, seconds (short = fast pacing)")
ap.add_argument("--samples", nargs="+", metavar=("TEXT", "VOICE"), help="audition: text then voice names")
a = ap.parse_args()


def model():
    CACHE.mkdir(parents=True, exist_ok=True)
    for name, url in FILES.items():
        p = CACHE / name
        if not p.exists():
            print(f"downloading {name} (one time)…")
            urllib.request.urlretrieve(url, p)
    from kokoro_onnx import Kokoro
    return Kokoro(str(CACHE / "kokoro-v1.0.onnx"), str(CACHE / "voices-v1.0.bin"))


def lang(v):
    return "en-gb" if v.startswith("b") else "en-us"


# words the phonemizer gets wrong -> respellings it says right (captions still come from the script/whisper)
PRONOUNCE = {"Grenada": "Grenaida",  # espeak says gren-AH-da (the Spanish city); the island is gruh-NAY-da
             "Bogarde": "Bogaarde",  # espeak: BAH-gard; English commentators say buh-GARD
             "Ranieri": "Ranyairy"}  # espeak: RAN-ih-ree; should be ran-YAIR-ee


def say_text(text):
    # numbers read better spelled out, but we keep the script's own wording; just tidy symbols
    for w, r in PRONOUNCE.items():
        text = re.sub(rf"\b{w}\b", r, text)
    return text.replace("&", "and").replace("%", " percent")


K = model()
import numpy as np, soundfile as sf

if a.samples:
    text, voices = a.samples[0], a.samples[1:] or ["am_michael", "am_fenrir", "am_puck", "bm_george"]
    out = Path("out"); out.mkdir(exist_ok=True)
    for v in voices:
        s, sr = K.create(say_text(text), voice=v, speed=a.speed, lang=lang(v))
        sf.write(out / f"voice-sample-{v}.wav", s, sr)
        print(f"out/voice-sample-{v}.wav  {len(s)/sr:.1f}s")
    sys.exit()

if not a.video_dir:
    ap.error("video_dir required (or --samples)")

try:
    from faster_whisper import WhisperModel
    W = WhisperModel("base.en", device="cpu", compute_type="int8")
except Exception:
    W = None

SR = 24000
chunks, sentences, words, t = [np.zeros(int(0.25 * SR), np.float32)], [], [], 0.25
for i, line in enumerate(read_script(a.video_dir)):
    s, sr = K.create(say_text(line), voice=a.voice, speed=a.speed, lang=lang(a.voice))
    s = s.astype(np.float32)
    # trim leading/trailing near-silence so pacing stays tight
    nz = np.where(np.abs(s) > 0.01)[0]
    if len(nz):
        s = s[max(0, nz[0] - int(0.09 * sr)): nz[-1] + int(0.08 * sr)]  # 90 ms pre-roll: soft onsets (ð in "This") were clipped at 30 ms
    dur = len(s) / sr
    script_words = line.split()
    ws = []
    if W is not None:
        # whisper wants 16 kHz
        x = np.interp(np.linspace(0, len(s), int(len(s) * 16000 / sr), endpoint=False), np.arange(len(s)), s).astype(np.float32)
        segs, _ = W.transcribe(x, word_timestamps=True, language="en")
        ws = [w for sg in segs for w in (sg.words or [])]
    if len(ws) == len(script_words):
        for w, label in zip(ws, script_words):
            words.append({"word": label, "start": round(t + w.start, 3), "end": round(t + w.end, 3)})
    else:
        # fall back: spread script words over the sentence by character length
        total = sum(len(w) + 1 for w in script_words)
        c = 0
        for w in script_words:
            st = t + dur * c / total
            c += len(w) + 1
            words.append({"word": w, "start": round(st, 3), "end": round(t + dur * c / total, 3)})
    sentences.append({"text": line, "start": round(t, 3), "end": round(t + dur, 3)})
    chunks += [s, np.zeros(int(a.gap * sr), np.float32)]
    t += dur + a.gap
    print(f"  {i+1:>2}. {dur:5.2f}s  {line}")

audio = np.concatenate(chunks)
wav = Path(tempfile.mkdtemp()) / "voice.wav"
sf.write(wav, audio, SR)
out = a.video_dir / "voice.mp3"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-c:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
tl = {"duration": round(t + 0.6, 2), "voice": f"kokoro:{a.voice}@{a.speed}", "sentences": sentences, "words": words}
(a.video_dir / "timeline.json").write_text(json.dumps(tl, indent=1))
print(f"voice -> {out}  timeline -> {a.video_dir/'timeline.json'}  TOTAL {tl['duration']}s")
