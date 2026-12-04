"""Builds the coach-rage sound for Meme moments (synthesized, unlike the wooden game sounds):
- boom.wav: a loud, distorted bass boom with a long tail. The coach's blunder rage plays it four
  times: on each of the three white flashes and when the lasers hit.
(The horror moment's music, horror.wav, is a piece of real music: scripts/make-horror-sound.sh.)

Run (Python with numpy, soundfile, scipy):  python scripts/make-meme-sounds.py
"""
import os

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'sounds')
RATE = 44100
rng = np.random.default_rng(7)


def t(seconds: float) -> np.ndarray:
    return np.arange(int(RATE * seconds)) / RATE


def boom(length: float = 2.4) -> np.ndarray:
    """A blown-out explosion: a falling sub thump plus a wall of noise (bass-heavy, but reaching up
    to the highs) that dies away slowly, all overdriven."""
    x = t(length)
    sub = np.sin(2 * np.pi * np.cumsum(38 + 70 * np.exp(-x * 6)) / RATE) * np.exp(-x * 1.2)
    noise = rng.standard_normal(len(x))
    low = sosfilt(butter(4, 500, 'low', fs=RATE, output='sos'), noise) * 3.0
    wide = sosfilt(butter(4, 14000, 'low', fs=RATE, output='sos'), noise) * 0.9 * np.exp(-x * 2.6)
    attack = np.minimum(1, x / 0.004)
    out = np.tanh((sub * 1.3 + low * np.exp(-x * 1.1) + wide) * attack * 1.8)
    out = sosfilt(butter(6, 15000, 'low', fs=RATE, output='sos'), out)  # like the clip: nothing above 15 kHz
    return out * np.minimum(1, (length - x) / 0.3)  # no click at the end


def finish(track: np.ndarray, name: str) -> None:
    track = track / np.abs(track).max() * 0.9
    fade = int(RATE * 0.05)
    track[-fade:] *= np.linspace(1, 0, fade)
    sf.write(os.path.join(OUT, name), track.astype(np.float32), RATE, subtype='PCM_16')
    print('wrote', name, f'{len(track) / RATE:.1f}s')


finish(boom(), 'boom.wav')

