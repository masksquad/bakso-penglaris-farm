#!/usr/bin/env python3
"""Ojol Nenek mix: VO hard-paused (5 silence gaps) + ducked bed (night minor /
day pos / warm flashback; music DOWN at satpam nangis 34-39s, NO meme there)
+ LOUD meme SFX inside gaps. Writes public/05_ojol_nenek/{voice,mix}.wav and
verifies VO peak inside each gap == 0."""
import subprocess, os, json
import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
CODE = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(CODE, 'public', '05_ojol_nenek')
VO_MP3 = os.path.expanduser('~/workspace/shorts/ojol-nenek-1998/vo-andra.mp3')
SFX_DIR = os.path.expanduser('~/workspace/shorts/ojol-nenek-1998/sfx')
os.makedirs(OUT, exist_ok=True)

# gaps: (raw_cut, dur, label) — must match timeline.ts word shifts
GAPS = [(3.85, 0.85, 'order'), (12.25, 0.80, 'spion'), (24.05, 0.90, 'hilang'),
        (27.65, 0.85, 'kuburan'), (42.40, 0.80, 'rame')]
TOTAL = 57.56

def decode(path, sr=SR):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr),
                          '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

vo = decode(VO_MP3)
print(f'VO raw {len(vo)/SR:.3f}s peak {np.abs(vo).max():.3f}')
parts, prev = [], 0
gap_spans = []
offset = 0.0
for cut, dur, label in GAPS:
    i = int(cut * SR)
    parts.append(vo[prev:i])
    parts.append(np.zeros(int(dur * SR), dtype=np.float32))
    gap_spans.append((label, cut + offset, cut + offset + dur))
    offset += dur
    prev = i
parts.append(vo[prev:])
gapped = np.concatenate(parts)
n = int(TOTAL * SR)
voice = np.zeros(n, dtype=np.float32)
voice[:min(n, len(gapped))] = gapped[:n]
for label, a, b in gap_spans:  # zero exact span (sample-rounding breath tail)
    voice[int(a * SR):int(b * SR)] = 0
for label, a, b in gap_spans:
    seg = voice[int(a * SR):int(b * SR)]
    print(f'gap {label}: {a:.2f}-{b:.2f}s VO peak inside = {np.abs(seg).max() if len(seg) else 0:.6f}')

def write_wav(path, x):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1',
                    '-i', '-', '-c:a', 'pcm_s16le', path],
                   input=np.clip(x, -1, 1).astype(np.float32).tobytes(), check=True)

write_wav(os.path.join(OUT, 'voice.wav'), voice)

# --- bed: night Am-F-C-G, day pos brighter, flashback warm major, ending warm ---
t = np.arange(n) / SR
def chord_bed(chords, bar, gain, t0, t1):
    bed = np.zeros(n)
    i = 0
    tt0 = t0
    while tt0 < t1:
        ch = chords[i % len(chords)]
        a, b = int(tt0 * SR), min(n, int(min(tt0 + bar, t1) * SR))
        if a >= n: break
        tt = t[a:b] - tt0
        env = np.minimum(1, tt / 0.3) * np.minimum(1, (bar - tt) / 0.5)
        for fq in ch:
            bed[a:b] += gain * env * (np.sin(2 * np.pi * fq * tt) + 0.35 * np.sin(2 * np.pi * fq * 2 * tt))
        for j, fq in enumerate(ch):
            s0 = int((tt0 + j * 0.6) * SR)
            if s0 >= n: break
            m = min(n - s0, int(0.5 * SR))
            pt = np.arange(m) / SR
            bed[s0:s0 + m] += gain * 1.2 * np.exp(-pt * 6) * np.sin(2 * np.pi * fq * 2 * pt)
        tt0 += bar; i += 1
    return bed

MINOR = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63), (130.81, 164.81, 196.0), (196.0, 246.94, 293.66)]
MAJOR = [(261.63, 329.63, 392.0), (196.0, 246.94, 293.66), (220.0, 261.63, 329.63), (174.61, 220.0, 261.63)]
bed = chord_bed(MINOR, 2.4, 0.045, 0, 31.4)          # night gang
bed += chord_bed(MAJOR, 2.4, 0.04, 31.4, 39.08)      # day pos ronda
bed += chord_bed(MAJOR, 2.0, 0.05, 39.08, 41.54)    # flashback hangat
bed += chord_bed(MINOR, 2.2, 0.048, 41.54, TOTAL)   # montage + ending
# satpam nangis: music DOWN hard (34.06-39.08), no meme SFX there
a, b = int(33.9 * SR), int(39.08 * SR)
ramp = np.minimum(1, np.minimum((t[a:b] - 33.9) / 0.5, (39.08 - t[a:b]) / 0.5))
bed[a:b] *= (1 - 0.72 * np.maximum(0, ramp))
# crickets night only; STOP dead in spion gap, absent day/flashback
spans = {l: (x, y) for l, x, y in gap_spans}
for start in np.arange(0.3, TOTAL - 0.2, 0.47):
    if 31.3 < start < 41.6:  # day + flashback: no crickets
        continue
    if spans['spion'][0] - 0.05 < start < spans['spion'][1] + 0.4:  # crickets berhenti mendadak
        continue
    i0 = int(start * SR); m = int(0.09 * SR)
    pt = np.arange(m) / SR
    bed[i0:i0 + m] += 0.012 * np.sin(2 * np.pi * 4300 * pt) * np.sin(np.pi * pt / 0.09) ** 2
# duck by VO
blk = 2048
env = np.abs(voice[: (n // blk) * blk]).reshape(-1, blk).max(axis=1)
env = np.repeat(env, blk)
if len(env) < n: env = np.pad(env, (0, n - len(env)))
k = np.ones(4410) / 4410
env_s = np.convolve(env, k, mode='same')
duck = 1.0 - 0.78 * np.minimum(1, env_s * 2.2)
bed *= duck
for label, a2, b2 in gap_spans:
    bed[int(a2 * SR):int(b2 * SR)] *= 0.3

# --- SFX (LOUD, inside gaps) ---
mix = voice.astype(np.float64) + bed
def place(x, at, gain):
    i = int(at * SR); m = min(len(x), n - i)
    if m > 0: mix[i:i + m] += gain * x[:m].astype(np.float64)
def norm(x, peak=0.95):
    p = np.abs(x).max()
    return x * (peak / p) if p > 0 else x
def tone(fq, dur, decay=6, gain=0.85):
    dt = np.arange(int(dur * SR)) / SR
    return norm(gain * np.sin(2 * np.pi * fq * dt) * np.exp(-dt * decay))
def notif(at, gain=1.0):
    for j, fq in enumerate((1318.5, 1760.0, 2637.0)):
        place(tone(fq, 0.34, decay=9), at + j * 0.13, gain)
    # vibrate buzz under
    dt = np.arange(int(0.5 * SR)) / SR
    place(norm(0.5 * np.sin(2 * np.pi * 180 * dt) * (np.sin(2 * np.pi * 28 * dt) > 0)), at, 0.55 * gain)

notif(spans['order'][0] + 0.03, 1.0)                                   # HP orderan jam 12
place(norm(decode(os.path.join(SFX_DIR, 'sting.wav'))), spans['spion'][0] + 0.02, 1.0)
for j, fq in enumerate((146.83, 110.0)):                               # dun-dun spion kosong
    place(tone(fq, 0.34, decay=5), spans['spion'][0] + 0.3 + j * 0.26, 0.9)
# whoosh synth + gasp (nenek hilang)
dt = np.arange(int(0.62 * SR)) / SR
rng = np.random.default_rng(4)
noise = rng.standard_normal(len(dt))
kern = np.ones(240) / 240
whoosh = np.convolve(noise, kern, mode='same') * np.sin(np.pi * dt / 0.62) ** 1.5
place(norm(whoosh), spans['hilang'][0] + 0.02, 1.0)
place(norm(decode(os.path.join(SFX_DIR, 'gasp.wav'))), spans['hilang'][0] + 0.34, 0.95)
place(norm(decode(os.path.join(SFX_DIR, 'scratch.wav'))), spans['kuburan'][0] + 0.01, 1.0)
for j, fq in enumerate((110.0, 82.4)):                                 # dun-dun kuburan
    place(tone(fq, 0.4, decay=4.5), spans['kuburan'][0] + 0.22 + j * 0.3, 0.95)
for j in range(3):                                                     # notif barrage rame
    notif(spans['rame'][0] + 0.02 + j * 0.24, 0.95)
crowd = norm(decode(os.path.join(SFX_DIR, 'crowd.wav')))[:int(0.78 * SR)]
place(crowd, spans['rame'][0] + 0.02, 0.7)

peak = np.abs(mix).max()
if peak > 0.98: mix *= 0.98 / peak
write_wav(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32))
print(f'mix {TOTAL}s peak {np.abs(mix).max():.3f} -> {OUT}/mix.wav')
print(json.dumps({'gaps': gap_spans}))
