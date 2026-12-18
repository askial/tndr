#!/usr/bin/env python3
"""Football score + sound design, synthesized from scratch (no samples, no licences, no copyright claims).

    node render.mjs videos/002-haaland-36 --cues     # writes cues.json from the scene's sfx() calls
    python3 tools/score.py videos/002-haaland-36 [--bpm 120] [--seed 3]

Writes two stems next to the scene; render.mjs mixes them:
  music.wav: stadium-anthem track (A minor, i-VI-III-VII) that follows the story sections in cues.json:
             intro groove -> build (snare roll + riser) -> DROP on the reveal (four-on-the-floor, brass stabs,
             "oh-oh" crowd chant) -> tape-stop on the twist -> tension (heartbeat + clock) -> build -> DROP -> outro.
             Ducked under the voice.
  sfx.wav:   whistle, ball strikes, crowd roar + net swish on goals, whooshes on cuts, booms on slams, ticks on
             counters, glass smash, chains, pen, plane, applause on trophy shots, crowd murmur on pitch shots.
             Not ducked.
"""
import argparse, json, wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt

ap = argparse.ArgumentParser()
ap.add_argument("video_dir", type=Path)
ap.add_argument("--bpm", type=float, default=120)
ap.add_argument("--seed", type=int, default=3)
ap.add_argument("--flavor", default="", help="steelpan: Caribbean steel-pan arpeggios + melody (island stories); heist: noir pluck bass, snaps, muted brass (scandals, crime)")
a = ap.parse_args()

SR = 44100
R = np.random.default_rng(a.seed)
dur = json.loads((a.video_dir / "timeline.json").read_text())["duration"]
cues = json.loads((a.video_dir / "cues.json").read_text())
N = int(SR * (dur + 1))
BEAT = 60 / a.bpm
STEP = BEAT / 2  # eighth note

# ---------- DSP helpers ----------
def _f(kind, f, o=2):
    return butter(o, f, btype=kind, fs=SR, output="sos")
def bp(x, lo, hi, o=2): return sosfilt(_f("band", [lo, min(hi, SR / 2 - 100)], o), x)
def lp(x, f, o=2): return sosfilt(_f("low", f, o), x)
def hp(x, f, o=2): return sosfilt(_f("high", f, o), x)
def T(sec): return np.arange(int(sec * SR)) / SR
def noise(sec): return R.standard_normal(int(sec * SR))
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def saw_ph(ph): return 2 * (ph % 1) - 1
def osc(freq, sec, kind="sin", ph0=0.0):
    f = np.broadcast_to(np.asarray(freq, float), (int(sec * SR),))
    ph = ph0 + np.cumsum(f) / SR
    return np.sin(2 * np.pi * ph) if kind == "sin" else saw_ph(ph)
def supersaw(f, sec, n=7, det=0.011):
    return sum(osc(f * (1 + det * (i - (n - 1) / 2) / ((n - 1) / 2)), sec, "saw", R.random()) for i in range(n)) / n
def adsr(L, att=0.005, rel=0.05):
    e = np.ones(L); u = np.arange(L) / SR
    e = np.minimum(e, u / max(att, 1e-4)); e = np.minimum(e, (L / SR - u) / max(rel, 1e-4))
    return np.clip(e, 0, 1)
def add(buf, x, at, g=1.0):
    i = int(round(at * SR))
    if i < 0: x, i = x[-i:], 0
    L = min(len(x), len(buf) - i)
    if L > 0: buf[i:i + L] += g * x[:L]
def norm(x, peak=1.0): return x / (np.abs(x).max() + 1e-9) * peak

# ---------- instruments ----------
def kick(g=1.0):
    u = T(0.4); f = 46 + 110 * np.exp(-u * 32)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 7.5)
    x[:200] += hp(noise(200 / SR), 2000) * 0.3
    return np.tanh(2.2 * x) * g
def clap(g=1.0):
    x = np.zeros(int(0.3 * SR))
    for k, d in enumerate([0, 0.011, 0.022]):
        add(x, bp(noise(0.012), 1000, 4200) * np.exp(-T(0.012) * 200), d)
    tail = bp(noise(0.25), 900, 5000) * np.exp(-T(0.25) * 18)
    add(x, tail, 0.03, 0.8); add(x, osc(185, 0.12) * np.exp(-T(0.12) * 30), 0, 0.5)
    return x * g
def snare(g=1.0):
    return (bp(noise(0.18), 1500, 7000) * np.exp(-T(0.18) * 28) + 0.6 * osc(200, 0.18) * np.exp(-T(0.18) * 35)) * g
def hat(g=1.0, open_=False):
    s = 0.28 if open_ else 0.05
    return hp(noise(s), 7500, 4) * np.exp(-T(s) * (14 if open_ else 90)) * g
def crash(g=1.0):
    return hp(noise(2.2), 4500, 2) * np.exp(-T(2.2) * 2.2) * g
def bass(m, sec, g=1.0):
    f = midi(m); x = osc(f, sec) + 0.35 * osc(2 * f, sec) + 0.12 * osc(f, sec, "saw")
    return np.tanh(1.6 * x) * adsr(len(x), 0.004, 0.03) * g
def stab(notes, sec=0.24, g=1.0):
    x = sum(supersaw(midi(m), sec) for m in notes + [notes[0] - 12])
    x = lp(x, 2600) * np.exp(-T(sec) * 7) * adsr(int(sec * SR), 0.003, 0.03)
    return x * g
def pad(notes, sec, cut=1100, g=1.0):
    x = sum(supersaw(midi(m), sec, 5, 0.008) for m in notes)
    return lp(x, cut) * adsr(len(x), 0.25, 0.3) * g
def chant(m, sec, voices=10, g=1.0, vowel=(430, 820)):
    """Crowd singing "ohh": detuned saw voices through two vowel formants."""
    L = int(sec * SR); u = np.arange(L) / SR; out = np.zeros(L)
    for v in range(voices):
        f = midi(m + (12 if v % 4 == 3 else 0)) * 2 ** (R.normal(0, 18) / 1200)
        f = f * (1 + 0.012 * np.sin(2 * np.pi * (5 + R.random()) * u + R.random() * 6))
        x = osc(f, sec, "saw", R.random())
        j = int(R.random() * 0.03 * SR)
        out[j:] += x[:L - j]
    y = bp(out, vowel[0] * 0.7, vowel[0] * 1.3) + 0.7 * bp(out, vowel[1] * 0.75, vowel[1] * 1.25) + 0.15 * lp(out, 2500)
    return y / voices * adsr(L, 0.05, 0.09) * g

def steelpan(m, sec=0.5, g=1.0):
    """steel pan: bright fundamental + octave + twelfth that die fast, with a soft mallet tick."""
    u = T(sec); f = midi(m)
    x = (np.sin(2 * np.pi * f * u) * np.exp(-u * 5) + 0.55 * np.sin(2 * np.pi * 2.005 * f * u) * np.exp(-u * 9)
         + 0.22 * np.sin(2 * np.pi * 3.01 * f * u) * np.exp(-u * 14) + 0.08 * np.sin(2 * np.pi * 4.2 * f * u) * np.exp(-u * 30))
    x[:int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))
    return x * g
_PL = {}
def pluck(m, sec=0.5, g=1.0):  # Karplus-Strong string (heist flavor), cached per note
    k = (m, round(sec, 3))
    if k not in _PL: _PL[k] = _pluck(m, sec)
    return _PL[k] * g
def _pluck(m, sec):
    f = midi(m); n = int(sec * SR); L = max(2, int(SR / f)); buf = list(R.uniform(-1, 1, L)); out = np.zeros(n)
    for i in range(n):
        v = buf[i % L]; out[i] = v; buf[i % L] = 0.5 * (v + buf[(i + 1) % L]) * 0.996
    return lp(out, 2600)
def snap(g=1.0): return bp(noise(0.06), 1800, 5200) * np.exp(-T(0.06) * 90) * g
def brass(m, sec=0.3, g=1.0):  # muted trumpet: saw through a nasal band
    x = supersaw(midi(m), sec, n=3, det=0.004)
    return bp(x, 700, 2600) * adsr(len(x), 0.02, 0.08) * g
HEIST_BASS = (0, 3, 7, 10, 12, 10, 7, 3)
def shaker(g=1.0): return hp(noise(0.05), 5000) * np.exp(-T(0.05) * 70) * g
PAN_RHY = (0, 3, 4, 6)  # calypso/soca syncopation on the eighth grid

# A minor: Am - F - C - G (one chord per bar)
CHORDS = [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])]
# original chant (eighth-note grid, None = hold), two bars per phrase
MEL = [[69, None, 69, None, 72, 76, None, 74, 72, None, None, None, 71, None, 69, None],
       [67, None, 67, None, 72, 76, None, 74, 72, None, None, None, 74, None, 76, None]]

def grid(start, end):
    """yield (time, step-in-bar, bar index, progress 0..1) on the eighth-note grid of a section."""
    n = int((end - start) / STEP + 1e-6)
    for j in range(n):
        yield start + j * STEP, j % 8, j // 8, j / max(1, n - 1)

def render_section(buf, start, end, kind):
    bar_len = STEP * 8
    if kind in ("intro", "build", "drop", "outro"):
        for b in range(int(np.ceil((end - start) / bar_len))):  # pads, one chord per bar
            t0 = start + b * bar_len
            root, ch = CHORDS[b % 4]
            sec = min(bar_len, end - t0) + 0.3
            cut = {"intro": 900, "build": 700 + 2800 * (t0 - start) / max(1, end - start), "drop": 2400, "outro": 2000}[kind]
            add(buf, pad(ch, sec, cut), t0, 0.16)
    for t, s, b, p in grid(start, end):
        root = CHORDS[b % 4][0]; ch = CHORDS[b % 4][1]
        if kind == "intro":  # half-time groove: room for the voice, still moving
            if s in (0, 5): add(buf, kick(0.4), t)
            if s == 4: add(buf, clap(0.5), t)
            add(buf, hat(0.22 if s % 2 else 0.12), t)
            if s in (0, 3, 6): add(buf, bass(root, STEP * 1.6, 0.2), t)
            if a.flavor == "steelpan" and s in PAN_RHY: add(buf, steelpan(ch[(s + b) % 3] + 12, 0.45), t, 0.2)
            if a.flavor == "heist":
                add(buf, pluck(root - 12 + HEIST_BASS[s], STEP * 1.5), t, 0.5)
                if s in (2, 6): add(buf, snap(0.6), t)
        elif kind == "build":  # four-on-the-floor + snare roll that speeds up
            if s % 2 == 0: add(buf, kick(0.35 + 0.25 * p), t)
            add(buf, bass(root, STEP * 0.9, 0.2), t)
            div = 1 if p < 0.5 else 2 if p < 0.8 else 4
            for k in range(div): add(buf, snare(0.18 + 0.5 * p), t + k * STEP / div)
        elif kind in ("drop", "outro"):
            if s % 2 == 0: add(buf, kick(0.55), t)
            if s in (2, 6): add(buf, clap(0.75), t)
            add(buf, hat(0.28, open_=True) if s % 2 else hat(0.2), t)
            add(buf, hat(0.12), t + STEP / 2)
            pump = 0.12 if s % 2 == 0 else 0.25  # bass ducks on the kick
            add(buf, bass(root, STEP * 0.95, pump), t)
            if kind == "drop" and s in (0, 3, 6): add(buf, stab(ch), t, 0.33)
            m = MEL[(b // 2) % 2][(b % 2) * 8 + s]
            if a.flavor == "steelpan":  # island version: pans play the tune, shaker drives
                add(buf, shaker(0.25 if s % 2 else 0.12), t); add(buf, shaker(0.1), t + STEP / 2)
                if s in PAN_RHY: add(buf, steelpan(ch[(b + s) % 3] + 12, 0.45), t, 0.22)
                if m is not None: add(buf, steelpan(m, 0.6), t, 0.4)
                continue
            if a.flavor == "heist":  # crime version: walking pluck bass, snaps, muted brass hits the tune
                add(buf, pluck(root - 12 + HEIST_BASS[s], STEP * 1.2), t, 0.55)
                if s in (2, 6): add(buf, snap(0.5), t)
                if m is not None: add(buf, brass(m, 0.26), t, 0.3)
                continue
            if m is not None:  # hold until the next note
                k = 1
                row = MEL[(b // 2) % 2]; idx = (b % 2) * 8 + s
                while idx + k < 16 and row[idx + k] is None: k += 1
                add(buf, chant(m, STEP * k + 0.05, 12 if kind == "outro" else 9), t, 0.55 if kind == "outro" else 0.45)
        elif kind == "tension":  # heartbeat + clock + low drone
            if s % 4 == 0: add(buf, kick(0.55), t); add(buf, kick(0.35), t + 0.22)
            add(buf, hp(noise(0.02), 3000) * np.exp(-T(0.02) * 150), t, 0.35)
    if kind == "build":  # riser: noise sweeping up + rising saw, then a breath of silence before the drop
        L = end - start; rs = max(start, end - 4.0); rl = end - rs
        nz = noise(rl); out = np.zeros_like(nz); ch = int(0.05 * SR)
        for i in range(0, len(nz), ch):
            fc = 400 * (6000 / 400) ** (i / len(nz))
            out[i:i + ch] = bp(nz[i:i + ch], fc * 0.7, fc * 1.4)
        add(buf, out * np.linspace(0, 1, len(out)) ** 2, rs, 0.5)
        sw = osc(midi(57) * 2 ** (2 * T(rl) / rl), rl, "saw")
        add(buf, lp(sw, 3000) * np.linspace(0, 1, len(sw)) ** 2, rs, 0.12)
        g0 = int((end - 0.16) * SR); buf[g0:int(end * SR)] *= np.linspace(1, 0, int(end * SR) - g0) ** 3
    if kind == "drop":
        add(buf, crash(0.5), start); add(buf, kick(0.7), start)
    if kind == "tension":
        drone = lp(osc(midi(33), end - start, "saw") + osc(midi(33) * 1.005, end - start, "saw"), 260)
        add(buf, drone * adsr(len(drone), 0.4, 0.3), start, 0.3)
        add(buf, pad([69, 72, 76, 71], end - start, 1800), start, 0.06)
    if kind == "outro":
        add(buf, crash(0.35), start)

def tape_stop(buf, at, sec=0.7):
    """slow the music to a halt starting at `at` (the twist)."""
    i0 = int(at * SR); L = int(sec * SR); tau = np.arange(L) / SR
    pos = (tau - tau ** 2 / (2 * sec)) * SR
    src = buf[i0:i0 + int(sec * SR / 2) + 2].copy()
    seg = np.interp(pos, np.arange(len(src)), src) * np.linspace(1, 0.2, L)
    buf[i0:] = 0
    buf[i0:i0 + L] = lp(seg, 3000)

# ---------- music ----------
music = np.zeros(N)
secs = [c for c in cues if c["type"] == "section"] + [{"at": dur, "part": "end"}]
for c, nxt in zip(secs, secs[1:]):
    end = nxt["at"]
    if c["part"] == "stop": continue
    # a section that is cut by a tape stop renders a little past it so there is audio to slow down
    render_section(music, c["at"], end + (0.6 if nxt["part"] == "stop" else 0), c["part"])
    if nxt["part"] == "stop": tape_stop(music, end)
fade = int(1.5 * SR); e = int(dur * SR)
music[e - fade:e] *= np.linspace(1, 0, fade); music[e:] = 0
music[:int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
music = hp(music, 55)  # less sub rumble under the voice

# ---------- sound effects ----------
def whistle(sec=0.7):
    u = T(sec); x = osc(2900 + 60 * np.sin(2 * np.pi * 38 * u), sec) * (0.75 + 0.25 * np.sin(2 * np.pi * 38 * u))
    x += 0.25 * bp(noise(sec), 2500, 3500)
    return x * adsr(len(x), 0.02, 0.08)
def thump(f=95, d=22, g=1.0):
    u = T(0.25)
    return (osc(f * (1 + np.exp(-u * 40)), 0.25) * np.exp(-u * d) + 0.4 * bp(noise(0.25), 800, 3000) * np.exp(-u * 80)) * g
def whoosh(sec=0.28, lo=250, hi=3500):
    nz = noise(sec); out = np.zeros_like(nz); ch = int(0.02 * SR)
    for i in range(0, len(nz), ch):
        fc = lo * (hi / lo) ** (i / len(nz)); out[i:i + ch] = bp(nz[i:i + ch], fc * 0.6, fc * 1.6)
    return out * np.sin(np.pi * np.linspace(0, 1, len(out))) ** 2
def boom(g=1.0):
    u = T(1.2)
    x = osc(42 + 80 * np.exp(-u * 12), 1.2) * np.exp(-u * 3.2) + 0.5 * lp(noise(1.2), 400) * np.exp(-u * 8)
    return np.tanh(1.8 * x) * g
def crowd(sec, roar=True):
    """voices: detuned saws through an 'aah' formant + breathy noise. roar = goal swell, else murmur."""
    L = int(sec * SR); u = np.arange(L) / SR; out = np.zeros(L)
    for v in range(36 if roar else 14):
        f0 = R.uniform(130, 380)
        f = f0 * (1 + (0.08 * (1 - np.exp(-u * 3)) if roar else 0)) * (1 + 0.015 * np.sin(2 * np.pi * R.uniform(4, 7) * u + R.random() * 6))
        out += osc(f, sec, "saw", R.random()) * (0.5 + 0.5 * np.clip(lp(R.standard_normal(L), 3), -1, 1) * 8)
    y = bp(out, 550, 1300) + 0.6 * bp(out, 1700, 2900) + 0.9 * bp(noise(sec), 300, 3000) * np.abs(out).mean()
    y = y / (36 if roar else 14)
    env = adsr(L, 0.12 if roar else 0.4, 0.4) * (np.exp(-u * 0.5) if roar else 1)
    return y * env
def applause(sec, rate=160):
    x = np.zeros(int(sec * SR)); c = bp(noise(0.012), 900, 4500) * np.exp(-T(0.012) * 260)
    for at in np.sort(R.uniform(0, sec - 0.02, int(rate * sec))): add(x, c, at, R.uniform(0.3, 1))
    return x * adsr(len(x), 0.15, 0.4)
def tick():
    return (hp(noise(0.025), 2500) + 0.5 * osc(2100, 0.025)) * np.exp(-T(0.025) * 160)
def blip(f=620):
    u = T(0.07); return osc(f * (1 + 0.5 * u / 0.07), 0.07) * np.exp(-u * 45)
def glass():
    x = np.zeros(int(1.0 * SR))
    for _ in range(26):
        f = R.uniform(2500, 9000); s = R.uniform(0.15, 0.7)
        add(x, osc(f, s) * np.exp(-T(s) * R.uniform(6, 16)), R.uniform(0, 0.12), R.uniform(0.2, 0.6))
    add(x, hp(noise(0.3), 2000) * np.exp(-T(0.3) * 14), 0, 1.2)
    return x * 0.5 + 0.6 * np.pad(thump(80, 14), (0, len(x) - int(0.25 * SR)))
def clank():
    x = sum(osc(f, 0.35) * np.exp(-T(0.35) * d) for f, d in [(930, 10), (1410, 13), (2370, 18), (3720, 24)])
    return x / 4 + 0.3 * hp(noise(0.35), 3000) * np.exp(-T(0.35) * 60)
def crackle(sec=0.35):
    x = np.zeros(int(sec * SR))
    for at in np.sort(R.uniform(0, sec * 0.8, 40)): add(x, hp(noise(0.004), 1500) * np.exp(-T(0.004) * 500), at, R.uniform(0.3, 1))
    return x
def scribble(sec):
    u = T(sec); return bp(noise(sec), 2000, 6000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * u))) * adsr(len(u), 0.03, 0.05)
def jet(sec):
    w = whoosh(sec, 300, 1400); return w + 0.3 * lp(noise(sec), 500) * np.sin(np.pi * np.linspace(0, 1, int(sec * SR)))
def horn(sec=0.55):
    x = sum(np.sign(osc(f, sec)) for f in (220, 277.2)) * 0.5
    return lp(x, 2200) * adsr(int(sec * SR), 0.02, 0.08)
def rev_cymbal(sec=1.0):
    return hp(noise(sec), 4000) * np.linspace(0, 1, int(sec * SR)) ** 3
def scratch():
    u = T(0.35); f = 300 + 900 * np.abs(np.sin(2 * np.pi * 3 * u))
    return bp(osc(f, 0.35, "saw") + 0.5 * noise(0.35), 300, 3000) * adsr(len(u), 0.01, 0.05)

def shimmer(sec=0.9):
    # glassy sparkle for glow FX / bloom transitions (ORBIT style)
    u = T(sec); out = np.zeros(len(u))
    for i, f in enumerate([2093, 2637, 3136, 3951, 4699]):
        st = int(i * 0.06 * SR); v = np.sin(2 * np.pi * f * u[: len(u) - st]) * np.exp(-u[: len(u) - st] * 5)
        out[st:] += v / 5
    return out

fx = np.zeros(N)
last_boom = -9
slams = [c["at"] for c in cues if c["type"] == "slam"]
near_slam = lambda t: any(abs(t - s) < 0.08 for s in slams)
# whistles go in gaps of the voice, never over words (user feedback 2026-12-14: the hook must be clear)
tl = json.loads((a.video_dir / "timeline.json").read_text())
s0_end, s1_start = tl["sentences"][0]["end"], tl["sentences"][1]["start"]
w0 = s0_end - 0.07  # the pause after the hook question
add(fx, whistle(max(0.15, min(0.26, s1_start + 0.12 - w0))), w0, 0.22)
last = tl["words"][-1]["end"]
if dur - last > 0.35: add(fx, whistle(min(0.7, dur - last - 0.1)), last + 0.05, 0.22)
for c in cues:
    t, k = c["at"], c["type"]
    if k == "cut" and not near_slam(t): add(fx, whoosh(), t - 0.12, 0.22)
    elif k == "slam": add(fx, boom(), t, 0.15 if t - last_boom < 1.2 else 0.28); last_boom = t; add(fx, hp(noise(0.08), 1500) * np.exp(-T(0.08) * 50), t, 0.25)
    elif k == "strike": add(fx, thump(110, 26), t, 0.8)
    elif k == "header": add(fx, thump(150, 30), t, 0.6)
    elif k == "goal":
        add(fx, hp(noise(0.25), 2500) * np.exp(-T(0.25) * 14), t, 0.35)  # net swish
        add(fx, crowd(2.4), t + 0.05, 0.9)
    elif k == "crowd": add(fx, crowd(c["end"] - t + 0.3, roar=False), t, 0.35)
    elif k == "applause": add(fx, applause(c["end"] - t + 0.3), t, 0.5); add(fx, crowd(1.8), t, 0.5)
    elif k == "ticks":
        for i in range(c["n"]): add(fx, tick(), t + i * c["gap"], 0.35)
    elif k == "pop": add(fx, blip(R.uniform(560, 760)), t, 0.3)
    elif k == "smash": add(fx, glass(), t, 0.7)
    elif k == "hit": add(fx, thump(70, 12), t, 0.9); add(fx, whoosh(0.4, 1500, 300), t, 0.3)
    elif k == "fall": add(fx, whoosh(0.5, 2500, 300), t, 0.3); add(fx, thump(60, 10), t + 0.45, 0.5)
    elif k == "chain":
        for i in range(3): add(fx, clank(), t + i * 0.09, 0.4)
    elif k == "crack": add(fx, crackle(), t, 0.7)
    elif k == "pen": add(fx, scribble(c["dur"]), t, 0.25)
    elif k == "plane": add(fx, jet(c["dur"]), t, 0.35)
    elif k == "typing":
        for j in range(int(c["dur"] * 17)): add(fx, tick(), t + j / 17 + R.uniform(0, 0.02), R.uniform(0.18, 0.3))  # typewriter
    elif k == "paper": add(fx, whoosh(0.3, 600, 2500), t, 0.3)
    elif k == "cash": add(fx, glass() * 0.4, t, 0.4); add(fx, blip(1320), t + 0.04, 0.5); add(fx, blip(1760), t + 0.12, 0.45)
    elif k == "whistle": add(fx, whistle(0.35), t, 0.3)
    elif k == "whoosh": add(fx, whoosh(0.55, 300, 4200), t - 0.22, 0.24); add(fx, shimmer(0.7), t, 0.12)
    elif k == "shimmer": add(fx, shimmer(), t, 0.16)
    elif k == "buzzer": add(fx, horn(), t, 0.25)
    elif k == "clank": add(fx, clank(), t, 0.7); add(fx, thump(90, 18), t, 0.5)  # ball off the woodwork
    elif k == "reveal": add(fx, rev_cymbal(), t - 1.0, 0.35)  # the name slam on the same frame brings the boom
    elif k == "section" and c["part"] == "stop": add(fx, scratch(), c["at"], 0.35); add(fx, boom(), c["at"] + 0.05, 0.5)
fx[int(dur * SR):] = 0

def write(name, x, peak):
    x = norm(x, peak)
    pcm = (np.repeat(x[:int(dur * SR), None], 2, axis=1) * 32767).astype(np.int16)
    with wave.open(str(a.video_dir / name), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(f"{name} -> {a.video_dir / name}")
write("music.wav", np.tanh(1.2 * norm(music)), 0.9)
write("sfx.wav", np.tanh(3.0 * norm(fx)), 0.9)  # drive evens out the one-off peaks (reveal boom)
