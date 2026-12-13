#!/usr/bin/env python3
"""Synthesize a soft, royalty-free music bed (no samples, no licences) for a video.

    python3 tools/music.py videos/001-why-is-the-sky-blue [--bpm 100] [--key C]

Writes music.wav sized to timeline.json's duration. render.mjs ducks it under the voice.
It's deliberately simple: plucky arpeggio + warm pad + light kick. Swap in a real track
(music.wav) any time.
"""
import argparse, json, wave
from pathlib import Path
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("video_dir", type=Path)
ap.add_argument("--bpm", type=float, default=100)
ap.add_argument("--key", default="C")
a = ap.parse_args()

SR = 44100
dur = json.loads((a.video_dir / "timeline.json").read_text())["duration"]
n = int(SR * dur)
t = np.arange(n) / SR
root = 261.63 * 2 ** ({"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}[a.key[0].upper()] / 12)
hz = lambda semi: root * 2 ** (semi / 12)
# I – V – vi – IV, the most reliable "upbeat explainer" progression
chords = [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]]
beat = 60 / a.bpm
bar = beat * 4
mix = np.zeros(n)

for k in range(int(dur / bar) + 1):
    ch = chords[k % 4]
    s0, s1 = int(k * bar * SR), min(n, int((k + 1) * bar * SR))
    if s0 >= n: break
    tt = t[s0:s1] - k * bar
    env = np.minimum(1, tt / 0.3) * np.minimum(1, (bar - tt) / 0.3)
    for semi in ch:  # pad
        mix[s0:s1] += 0.05 * env * (np.sin(2 * np.pi * hz(semi - 12) * tt) + 0.3 * np.sin(2 * np.pi * hz(semi) * 1.003 * tt))
    for i in range(8):  # eighth-note pluck arpeggio
        st = k * bar + i * beat / 2
        a0 = int(st * SR)
        if a0 >= n: break
        L = min(int(0.4 * SR), n - a0)
        u = np.arange(L) / SR
        f = hz(ch[[0, 1, 2, 1][i % 4]] + (12 if i >= 4 else 0))
        mix[a0:a0 + L] += 0.07 * np.exp(-u * 9) * (np.sin(2 * np.pi * f * u) + 0.2 * np.sin(4 * np.pi * f * u))
    for i in range(4):  # soft kick on every beat
        a0 = int((k * bar + i * beat) * SR)
        if a0 >= n: break
        L = min(int(0.18 * SR), n - a0)
        u = np.arange(L) / SR
        mix[a0:a0 + L] += 0.18 * np.exp(-u * 28) * np.sin(2 * np.pi * (50 + 90 * np.exp(-u * 40)) * u)

fade = int(1.5 * SR)
mix[:fade] *= np.linspace(0, 1, fade)
mix[-fade:] *= np.linspace(1, 0, fade)
mix = mix / (np.abs(mix).max() + 1e-9) * 0.8
pcm = (np.repeat(mix[:, None], 2, axis=1) * 32767).astype(np.int16)
out = a.video_dir / "music.wav"
with wave.open(str(out), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print(f"music -> {out} ({dur:.1f}s, {a.bpm:g} bpm, key {a.key})")
