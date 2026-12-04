"""Builds the two "meme moment" sounds (synthesized, unlike the wooden game sounds):
- laser.wav: two quick laser zaps and a bang, for the bot's laser eyes.
- horror.wav: a low, creepy hum with two heartbeats, for the horror ending.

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


def zap(length: float = 0.32) -> np.ndarray:
    """A falling laser 'pew': the pitch drops fast, with a buzzy edge."""
    x = t(length)
    freq = 2400 * np.exp(-x * 9) + 180
    phase = 2 * np.pi * np.cumsum(freq) / RATE
    tone = np.sin(phase) + 0.35 * np.sign(np.sin(phase * 2))
    return tone * np.exp(-x * 7) * 0.5


def bang(length: float = 0.7) -> np.ndarray:
    """An explosion: low rumbling noise that dies away."""
    x = t(length)
    noise = rng.standard_normal(len(x))
    low = sosfilt(butter(4, 900, 'low', fs=RATE, output='sos'), noise)
    thump = np.sin(2 * np.pi * (70 * np.exp(-x * 3)) * x)
    return (low * 1.6 + thump) * np.exp(-x * 5)


def heartbeat() -> np.ndarray:
    """One 'lub-dub'."""
    def beat(f: float) -> np.ndarray:
        x = t(0.16)
        return np.sin(2 * np.pi * f * x) * np.exp(-x * 30)
    out = np.zeros(int(RATE * 0.5))
    a, b = beat(55), beat(48) * 0.8
    out[: len(a)] += a
    out[int(RATE * 0.2): int(RATE * 0.2) + len(b)] += b
    return out


def place(track: np.ndarray, sound: np.ndarray, at: float, gain: float = 1.0) -> None:
    i = int(RATE * at)
    end = min(len(track), i + len(sound))
    track[i:end] += sound[: end - i] * gain


def finish(track: np.ndarray, name: str) -> None:
    track = track / np.abs(track).max() * 0.9
    fade = int(RATE * 0.05)
    track[-fade:] *= np.linspace(1, 0, fade)
    sf.write(os.path.join(OUT, name), track.astype(np.float32), RATE, subtype='PCM_16')
    print('wrote', name, f'{len(track) / RATE:.1f}s')


laser = np.zeros(int(RATE * 1.6))
place(laser, zap(), 0.0)
place(laser, zap(), 0.18, 0.8)
place(laser, bang(), 0.75, 0.9)
finish(laser, 'laser.wav')

x = t(3.6)
hum = np.sin(2 * np.pi * 49 * x) + np.sin(2 * np.pi * 51.5 * x)  # two close low notes "beat" slowly
whine = np.sin(2 * np.pi * 1310 * x) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * x)) * 0.05  # faint, wobbling high tone
air = sosfilt(butter(2, [300, 700], 'band', fs=RATE, output='sos'), rng.standard_normal(len(x))) * 0.25
horror = (hum * 0.5 + whine + air) * np.minimum(1, x / 0.8)  # creeps in
place(horror, heartbeat(), 1.0, 1.4)
place(horror, heartbeat(), 2.1, 1.4)
finish(horror, 'horror.wav')
