#!/usr/bin/env python3
"""Kontrakan Kosong mix: VO hard-paused (4 silence gaps) + ducked night bed +
LOUD meme SFX inside gaps (earshot). Writes public/04_kontrakan/{voice,mix}.wav
and verifies VO peak inside each gap == 0."""
import subprocess, os, json
import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
CODE = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(CODE, 'public', '04_kontrakan')
VO_MP3 = os.path.expanduser('~/workspace/shorts/kontrakan-kosong/vo-andra.mp3')
SFX_DIR = os.path.expanduser('~/workspace/shorts/kontrakan-kosong/sfx')
os.makedirs(OUT, exist_ok=True)

# gaps: (raw_cut, dur, label) — must match timeline.ts word shifts
GAPS = [(15.45, 0.85, 'galak'), (24.95, 0.90, 'nangis'),
        (27.78, 0.80, 'hantu'), (43.35, 0.85, 'diam')]
TOTAL = 57.6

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
for label, a, b in gap_spans:
    seg = voice[int(a * SR):int(b * SR)]
    print(f'gap {label}: {a:.2f}-{b:.2f}s VO peak inside = {np.abs(seg).max() if len(seg) else 0:.6f}')

def write_wav(path, x):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1',
                    '-i', '-', '-c:a', 'pcm_s16le', path],
                   input=np.clip(x, -1, 1).astype(np.float32).tobytes(), check=True)

write_wav(os.path.join(OUT, 'voice.wav'), voice)

# --- night bed: Am F C G pad (minor, warm ending), ducked by VO envelope ---
t = np.arange(n) / SR
chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63),
          (130.81, 164.81, 196.0), (196.0, 246.94, 293.66)]
bar = 2.4
bed = np.zeros(n, dtype=np.float64)
for i, ch in enumerate(chords * 8):
    a, b = int(i * bar * SR), min(n, int((i + 1) * bar * SR))
    if a >= n: break
    tt = t[a:b] - i * bar
    env = np.minimum(1, tt / 0.3) * np.minimum(1, (bar - tt) / 0.5)
    for fq in ch:
        bed[a:b] += 0.045 * env * (np.sin(2 * np.pi * fq * tt) + 0.35 * np.sin(2 * np.pi * fq * 2 * tt))
    for j, fq in enumerate(ch):
        s0 = int((i * bar + j * 0.6) * SR)
        if s0 >= n: break
        m = min(n - s0, int(0.5 * SR))
        pt = np.arange(m) / SR
        bed[s0:s0 + m] += 0.055 * np.exp(-pt * 6) * np.sin(2 * np.pi * fq * 2 * pt)
# soft night crickets under everything (quiet, dies at day shot 46.96, back warm 50.82)
rng = np.random.default_rng(7)
cricket = np.zeros(n)
for start in np.arange(0.3, TOTAL - 0.2, 0.47):
    if 46.9 < start < 50.8:  # daytime patungan: no crickets
        continue
    i0 = int(start * SR); m = int(0.09 * SR)
    pt = np.arange(m) / SR
    cricket[i0:i0 + m] += 0.012 * np.sin(2 * np.pi * 4300 * pt) * np.sin(np.pi * pt / 0.09) ** 2
bed += cricket
# duck by VO
blk = 2048
env = np.abs(voice[: (n // blk) * blk]).reshape(-1, blk).max(axis=1)
env = np.repeat(env, blk)
if len(env) < n: env = np.pad(env, (0, n - len(env)))
k = np.ones(4410) / 4410
env_s = np.convolve(env, k, mode='same')
duck = 1.0 - 0.78 * np.minimum(1, env_s * 2.2)
bed *= duck
for label, a, b in gap_spans:  # dip bed harder in gaps so SFX punches
    bed[int(a * SR):int(b * SR)] *= 0.3

# --- SFX (LOUD, inside gaps) ---
mix = voice.astype(np.float64) + bed
def place(x, at, gain):
    i = int(at * SR); m = min(len(x), n - i)
    if m > 0: mix[i:i + m] += gain * x[:m].astype(np.float64)
def norm(x, peak=0.95):
    p = np.abs(x).max()
    return x * (peak / p) if p > 0 else x
spans = {l: (a, b) for l, a, b in gap_spans}
place(norm(decode(os.path.join(SFX_DIR, 'gasp.wav'))), spans['galak'][0] + 0.02, 1.0)
# dun-dun sting under gasp tail (penunggunya galak)
for j, fq in enumerate((146.83, 110.0)):
    dt = np.arange(int(0.32 * SR)) / SR
    sting = norm(0.85 * np.sin(2 * np.pi * fq * dt) * np.exp(-dt * 5))
    place(sting, spans['galak'][0] + 0.18 + j * 0.3, 0.9)
place(norm(decode(os.path.join(SFX_DIR, 'wah.wav'))), spans['nangis'][0] + 0.02, 1.0)
place(norm(decode(os.path.join(SFX_DIR, 'scratch.wav'))), spans['hantu'][0] + 0.01, 1.0)
place(norm(decode(os.path.join(SFX_DIR, 'crickets.wav'))), spans['diam'][0] + 0.02, 1.0)

peak = np.abs(mix).max()
if peak > 0.98: mix *= 0.98 / peak
write_wav(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32))
print(f'mix {TOTAL}s peak {np.abs(mix).max():.3f} -> {OUT}/mix.wav')
print(json.dumps({'gaps': gap_spans}))
