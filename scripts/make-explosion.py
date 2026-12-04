"""Builds the explosion for the coach's blunder rage (Meme moments): a short animation of a
photo-like fireball, like the cheap stock explosion in the meme clip (drawn from scratch here,
nothing copied). Frames go to assets/explosion/0.png … N.png (transparent PNGs); the app plays
them over the piece the lightning hits (src/components/MemeRage.tsx).

The fireball is fractal noise that churns from frame to frame: a white-hot core that cools to
yellow, orange and red, ragged billowing edges, a few streaks flying out, dark smoke at the rim
that grows as it burns out.

Run (Python with numpy and scipy, plus ffmpeg):  python scripts/make-explosion.py
"""
import os
import subprocess

import numpy as np
from scipy.ndimage import gaussian_filter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'explosion')
FFMPEG = os.environ.get('FFMPEG', '/opt/homebrew/bin/ffmpeg')
N = 14  # frames
S = 256  # pixels

rng = np.random.default_rng(7)


def noise3(sigmas, weights):
    """Fractal noise over (frame, y, x), smooth in time too so the fire churns, normalised to 0..1."""
    total = np.zeros((N, S, S))
    for sig, w in zip(sigmas, weights):
        v = gaussian_filter(rng.standard_normal((N, S, S)), sigma=(sig[0], sig[1], sig[1]), mode='wrap')
        total += w * v / v.std()
    total -= total.min()
    return total / total.max()


billow = noise3([(1.2, 22), (1.0, 10), (0.8, 4), (0.6, 1.8)], [1.0, 0.6, 0.4, 0.3])
y, x = np.mgrid[0:S, 0:S]
cx = cy = (S - 1) / 2
dx, dy = (x - cx) / (S / 2), (y - cy) / (S / 2)
r = np.hypot(dx, dy * 1.12)  # a little wider than tall
ang = np.arctan2(dy, dx)

# Streaks flying out: a few narrow angular rays.
rays = np.zeros_like(r)
for a0 in rng.uniform(-np.pi, np.pi, 9):
    d = np.angle(np.exp(1j * (ang - a0)))
    rays += np.exp(-(d / 0.05) ** 2)

# Colour by heat: white-hot → yellow → orange → red → brown smoke.
HEAT = [0.0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1.0]
COL = np.array([
    [60, 35, 25], [95, 50, 32], [165, 55, 18], [232, 92, 22], [255, 150, 40], [255, 214, 90], [255, 246, 205], [255, 255, 245],
], float)

os.makedirs(OUT, exist_ok=True)
for k in range(N):
    t = k / (N - 1)
    R = 0.8 + 0.15 * min(1, t / 0.2)  # bursts out almost full size at once
    temp = 1.3 - 0.55 * t  # cools down
    n = billow[k]
    f = (1 - r / R) + 0.55 * (n - 0.5) + 0.1 * rays * np.clip(1.25 - r, 0, 1) * (1 - t)
    heat = np.clip(f * temp, 0, 1)
    rgb = np.stack([np.interp(heat, HEAT, COL[:, c]) for c in range(3)], -1)
    # Smoke takes over the rim as it burns out.
    smoke = np.clip((0.35 - heat) / 0.3, 0, 1) * (0.4 + 0.6 * t)
    rgb = rgb * (1 - smoke[..., None] * 0.6) + np.array([55, 40, 34]) * smoke[..., None] * 0.6
    alpha = np.clip((f - 0.02) / 0.3, 0, 1) ** 1.3
    alpha *= np.clip(1.6 - r, 0, 1)  # never a hard edge at the frame border
    img = np.dstack([rgb, alpha * 255]).round().clip(0, 255).astype(np.uint8)
    subprocess.run(
        [FFMPEG, '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{S}x{S}', '-i', '-', '-frames:v', '1', os.path.join(OUT, f'{k}.png')],
        input=img.tobytes(), check=True,
    )
print('wrote', N, 'frames to', OUT)
