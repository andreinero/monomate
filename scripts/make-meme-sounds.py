"""Builds the two "meme moment" sounds (synthesized, unlike the wooden game sounds):
- boom.wav: a loud, distorted bass boom with a long tail. The coach's blunder rage plays it four
  times: on each of the three white flashes and when the lasers hit.
- horror.wav: 10 seconds of dark drone for the horror ending: it hits hard the moment the lights
  go out, then a dissonant cluster of low tones hangs in the air and swells a little at the end.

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


finish(boom(), 'boom.wav')

def drone(length: float = 10.0) -> np.ndarray:
    """A clashing cluster of low tones (close pitches beat against each other), with a rumble under
    it and a hard hit at the start."""
    x = t(length)
    tones = [(70, 0.34), (98, 0.28), (155.5, 0.44), (176.6, 0.57), (209.2, 0.35), (223.4, 0.37), (228.8, 0.71),
             (277.5, 0.43), (281.6, 0.31), (297.9, 0.7), (302.7, 1.0), (311.2, 0.36), (421.6, 0.38), (515.4, 0.37)]
    out = np.zeros(len(x))
    for f, a in tones:
        wobble = 1 + 0.003 * np.sin(2 * np.pi * rng.uniform(0.1, 0.4) * x + rng.uniform(0, 6.3))
        phase = 2 * np.pi * np.cumsum(f * wobble) / RATE + rng.uniform(0, 6.3)
        # Each tone is rich (a buzzy, reedy sound with many overtones), not a pure sine.
        for k in range(1, 14):
            if f * k > 6000:
                break
            out += a * np.sin(k * phase) / k ** 2.3
    out /= np.abs(out).max()
    rumble = sosfilt(butter(4, 220, 'low', fs=RATE, output='sos'), rng.standard_normal(len(x)))
    rumble /= np.abs(rumble).max()
    air = sosfilt(butter(2, [500, 4000], 'band', fs=RATE, output='sos'), rng.standard_normal(len(x)))
    air /= np.abs(air).max()
    # Loud for the first second and a half, then it settles, and swells a little at the very end.
    env = np.interp(x, [0, 1.5, 2.1, 5.5, 7.0, 9.3, length], [1.0, 1.0, 0.5, 0.45, 0.28, 0.4, 0.0])
    return np.tanh((out * 0.85 + rumble * 0.35 + air * 0.03) * env * 1.3)


finish(drone(), 'horror.wav')
