#!/usr/bin/env python3
"""ep10 Bakso Penglaris mix: VO hard-paused (4 silence gaps) + ducked bed +
LOUD meme SFX inside gaps (earshot). Writes public/02_bakso/{voice,mix}.wav
and verifies VO peak inside each gap == 0."""
import subprocess, os, json
import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
CODE = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(CODE, 'public', '02_bakso')
VO_MP3 = os.path.expanduser('~/workspace/shorts/bakso-penglaris/vo-andra.mp3')
SFX_DIR = os.path.expanduser('~/workspace/shorts/bakso-penglaris/sfx')
os.makedirs(OUT, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
for name in ('gasp.wav', 'crowd.wav', 'bookopen.wav', 'page.wav'):
    src = f'/tmp/ep10sfx/{name}'
    if os.path.exists(src) and not os.path.exists(os.path.join(SFX_DIR, name)):
        subprocess.run(['cp', src, SFX_DIR], check=True)

# gaps: (raw_cut, dur, label) — must match timeline.ts word shifts
GAPS = [(18.05, 0.85, 'gosip'), (25.62, 0.95, 'geruduk'), (33.85, 0.90, 'buku'), (48.90, 0.80, 'malu')]
TOTAL = 64.5

def decode(path, sr=SR):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr),
                          '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

vo = decode(VO_MP3)
print(f'VO raw {len(vo)/SR:.3f}s peak {np.abs(vo).max():.3f}')
# build gapped VO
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

# --- music bed: Am F C G pad + pluck arp, ducked by VO envelope ---
t = np.arange(n) / SR
chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63),
          (130.81, 164.81, 196.0), (196.0, 246.94, 293.66)]
bar = 2.0
bed = np.zeros(n, dtype=np.float64)
for i, ch in enumerate(chords * 9):
    a, b = int(i * bar * SR), min(n, int((i + 1) * bar * SR))
    if a >= n: break
    tt = t[a:b] - i * bar
    env = np.minimum(1, tt / 0.25) * np.minimum(1, (bar - tt) / 0.4)
    for fq in ch:
        bed[a:b] += 0.055 * env * (np.sin(2 * np.pi * fq * tt) + 0.4 * np.sin(2 * np.pi * fq * 2 * tt))
    for j, fq in enumerate(ch):
        s0 = int((i * bar + j * 0.5) * SR)
        if s0 >= n: break
        m = min(n - s0, int(0.45 * SR))
        pt = np.arange(m) / SR
        bed[s0:s0 + m] += 0.07 * np.exp(-pt * 7) * np.sin(2 * np.pi * fq * 2 * pt)
# duck: VO envelope (moving max via reshape blocks + smooth)
blk = 2048
env = np.abs(voice[: (n // blk) * blk]).reshape(-1, blk).max(axis=1)
env = np.repeat(env, blk)
if len(env) < n: env = np.pad(env, (0, n - len(env)))
k = np.ones(4410) / 4410
env_s = np.convolve(env, k, mode='same')
duck = 1.0 - 0.78 * np.minimum(1, env_s * 2.2)
bed *= duck
for label, a, b in gap_spans:  # dip bed harder in gaps so SFX punches
    i0, i1 = int(a * SR), int(b * SR)
    bed[i0:i1] *= 0.35

# --- SFX (LOUD, inside gaps) ---
mix = voice.astype(np.float64) + bed
def place(x, at, gain):
    i = int(at * SR); m = min(len(x), n - i)
    if m > 0: mix[i:i + m] += gain * x[:m].astype(np.float64)
def norm(x, peak=0.95):
    p = np.abs(x).max()
    return x * (peak / p) if p > 0 else x
spans = {l: (a, b) for l, a, b in gap_spans}
gasp = norm(decode(os.path.join(SFX_DIR, 'gasp.wav')))
place(gasp, spans['gosip'][0] + 0.03, 1.0)
# record scratch synth under gasp tail
st = np.arange(int(0.4 * SR)) / SR
scratch = norm(0.6 * np.sin(2 * np.pi * (900 - 1600 * st) * st) * np.exp(-st * 6))
place(scratch, spans['gosip'][0] + 0.42, 0.8)
crowd = norm(decode(os.path.join(SFX_DIR, 'crowd.wav')))
place(crowd[int(0.2 * SR):int(1.15 * SR)], spans['geruduk'][0] + 0.02, 1.0)
book = norm(decode(os.path.join(SFX_DIR, 'bookopen.wav')))
place(book, spans['buku'][0] + 0.02, 1.0)
page = norm(decode(os.path.join(SFX_DIR, 'page.wav')))
place(page, spans['buku'][0] + 0.45, 0.85)
# dun-dun reveal sting
for j, fq in enumerate((196.0, 164.81)):
    dt = np.arange(int(0.34 * SR)) / SR
    sting = norm(0.8 * np.sin(2 * np.pi * fq * dt) * np.exp(-dt * 5))
    place(sting, spans['buku'][0] + 0.05 + j * 0.34, 0.9)
# wah-wah malu: 3 descending trombone-ish notes
for j, fq in enumerate((392.0, 349.23, 311.13)):
    dt = np.arange(int(0.26 * SR)) / SR
    wah = np.sin(2 * np.pi * fq * dt + 0.6 * np.sin(2 * np.pi * 6 * dt)) \
        + 0.5 * np.sin(2 * np.pi * fq * 2 * dt)
    place(norm(wah * np.minimum(1, dt / 0.04) * np.exp(-dt * 3.5)), spans['malu'][0] + 0.02 + j * 0.24, 0.95)

peak = np.abs(mix).max()
if peak > 0.98: mix *= 0.98 / peak
write_wav(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32))
print(f'mix {TOTAL}s peak {np.abs(mix).max():.3f} -> {OUT}/mix.wav')
print(json.dumps({'gaps': gap_spans}))
