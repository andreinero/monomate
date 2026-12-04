"""Builds the "ghost" pictures for the horror moment (Meme moments): each bot's and coach's surprised portrait,
turned into a warped grey ghost floating in the dark, like the bot's picture in the meme clip.

- colours inverted: pale lines on black;
- the face stretched long (and a little narrower) and the eyes bulged out;
- the edges fade out (transparent), so there is no box around it.

The list of files is src/assets/ghostPortraits.ts.

Run (Python with numpy and scipy, plus ffmpeg):  python scripts/make-ghost-portraits.py
"""
import os
import subprocess

import numpy as np
from scipy.ndimage import map_coordinates

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'portraits')
OUT = os.path.join(ROOT, 'assets', 'portraits', 'ghost')
# The bots, and the coaches (in coach games the coach turns into the ghost).
BOTS = ['biscuit', 'pip', 'rosa', 'theo', 'juno', 'marcus', 'ingrid', 'kenji', 'vex', 'titan', 'sage', 'bolt', 'nova', 'knox']
SIZE = 320

# The stretch: output point (u, v) shows drawing point (0.5 + (u - 0.5) * SQUEEZE, TOP + v * SPAN).
TOP, SPAN, SQUEEZE = 0.2, 0.6, 1.3


def eyes_of(who: str):
    """Same as eyesOf() in src/components/MemeRage.tsx."""
    return (0.355, 0.62, 0.52) if who == 'biscuit' else (0.48, 0.61, 0.52)


def read_gray(path: str) -> np.ndarray:
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', path, '-vf', f'scale={SIZE}:{SIZE},format=gray', '-f', 'rawvideo', '-'])
    return np.frombuffer(raw, np.uint8).reshape(SIZE, SIZE).astype(np.float64) / 255


def write_rgba(path: str, gray: np.ndarray, alpha: np.ndarray) -> None:
    rgba = np.dstack([gray, gray, gray, alpha])
    data = (np.clip(rgba, 0, 1) * 255).astype(np.uint8).tobytes()
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{SIZE}x{SIZE}', '-i', '-', '-frames:v', '1', path], input=data, check=True)


def ghost(who: str) -> None:
    img = 1 - read_gray(os.path.join(SRC, f'{who}-surprised.png'))  # pale lines on black
    v, u = np.mgrid[0:SIZE, 0:SIZE] / (SIZE - 1)
    # Stretch: each output point shows this point of the drawing.
    sx = 0.5 + (u - 0.5) * SQUEEZE
    sy = TOP + v * SPAN
    # Bulging eyes: near each eye, pull the drawing in toward the eye (it looks magnified).
    el, er, ey = eyes_of(who)
    for ex in (el, er):
        dx, dy = sx - ex, sy - ey
        d2 = dx * dx + dy * dy
        pull = 1 - 0.6 * np.exp(-d2 / 0.007)
        sx, sy = ex + dx * pull, ey + dy * pull
    # The mouth hangs open: stretched downward around it.
    mx, my = (el + er) / 2, ey + 0.15
    d2 = (sx - mx) ** 2 + (sy - my) ** 2
    sy = my + (sy - my) * (1 - 0.45 * np.exp(-d2 / 0.01))
    warped = map_coordinates(img, [sy * (SIZE - 1), sx * (SIZE - 1)], order=1, mode='constant', cval=0)
    # Fade out toward the edges (an oval), so the ghost floats in the dark.
    r = np.sqrt(((u - 0.5) / 0.5) ** 2 + ((v - 0.47) / 0.56) ** 2)
    alpha = np.clip((1.0 - r) / 0.35, 0, 1) * np.clip(warped * 1.6, 0, 1)
    write_rgba(os.path.join(OUT, f'{who}.png'), np.full_like(warped, 0.85), alpha)
    print('wrote', who)


os.makedirs(OUT, exist_ok=True)
for b in BOTS:
    ghost(b)
