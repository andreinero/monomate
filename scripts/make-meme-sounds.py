"""Builds the two "meme moment" sounds (synthesized, unlike the wooden game sounds):
- boom.wav: a loud, distorted bass boom with a long tail. The coach's blunder rage plays it four
  times: on each of the three white flashes and when the lasers hit.
- horror.wav: 10 seconds of eerie music for the horror ending (when you miss a mate in one): a
  pulsing, out-of-tune pad, a deep bass note creeping in and slow, lonely high notes.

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

def note(x: np.ndarray, f: float, t0: float, t1: float, harmonics, attack: float, release: float, vibrato: float = 0.0, spread: float = 0.003) -> np.ndarray:
    """One held note between t0 and t1 (seconds), slightly out of tune with a twin for a wide, uneasy sound."""
    env = np.clip((x - t0) / attack, 0, 1) * np.clip((t1 + release - x) / release, 0, 1) * (x >= t0)
    out = np.zeros(len(x))
    for detune in (1 - spread, 1 + spread):
        wob = 1 + vibrato * np.sin(2 * np.pi * 5.1 * x)
        phase = 2 * np.pi * np.cumsum(f * detune * wob) / RATE + rng.uniform(0, 6.3)
        for k, a in enumerate(harmonics, 1):
            out += a * np.sin(k * phase)
    return out * env


def horror_music(length: float = 10.0) -> np.ndarray:
    """A short, eerie piece in the mood of the meme clip's music (not a copy of it): a slightly
    out-of-tune pad in the low middle that pulses about 3.4 times a second, a deep bass note that
    creeps in, and slow, lonely high notes above. Loud at first, then it hangs in the air."""
    x = t(length)
    pad_h = (1.0, 0.2, 0.06, 0.02)
    pad = sum(note(x, f, t0, t1, pad_h, 0.5, 0.9) for f, t0, t1 in [
        (155.6, 0.0, 2.4), (185.0, 0.0, 3.0), (207.7, 0.0, 3.2), (277.2, 0.0, 3.0), (296.0, 0.0, 2.8),
        (176.0, 2.6, 6.2), (229.0, 2.6, 6.0), (297.0, 2.8, 5.6), (313.0, 4.8, 6.6),
        (138.6, 5.8, length), (155.6, 6.0, length), (176.0, 6.2, length), (312.0, 6.4, length), (350.0, 7.0, length),
    ])
    pad *= 0.72 + 0.28 * np.sin(2 * np.pi * 3.4 * x)  # the slow pulse
    bass = note(x, 98.0, 3.0, 3.6, (1.0, 0.4), 0.2, 0.5) + note(x, 69.3, 6.2, 6.8, (1.0, 0.5, 0.25), 0.15, 0.5) * 1.4
    lead_h = (1.0, 0.15)
    lead = sum(a * note(x, f, t0, t1, lead_h, 0.1, 0.35, vibrato=0.004, spread=0.0008) for f, t0, t1, a in [
        (622.3, 0.05, 0.35, 0.8), (987.8, 0.45, 0.75, 0.5), (466.2, 1.0, 1.7, 0.9), (466.2, 2.0, 2.6, 0.8),
        (1046.5, 4.0, 4.4, 0.5), (493.9, 4.4, 4.8, 0.8), (698.5, 4.9, 5.3, 0.6), (415.3, 5.2, 5.8, 0.8),
        (698.5, 6.0, 6.4, 0.6), (523.3, 6.9, 7.3, 0.8), (1046.5, 6.9, 7.3, 0.3), (415.3, 7.6, 8.4, 0.8),
        (932.3, 8.0, 8.4, 0.3), (311.1, 8.3, 9.0, 0.7), (659.3, 9.1, 9.6, 0.6), (987.8, 9.2, 9.5, 0.3),
    ])
    murk = sosfilt(butter(2, [90, 1200], 'band', fs=RATE, output='sos'), rng.standard_normal(len(x)))
    murk *= (0.72 + 0.28 * np.sin(2 * np.pi * 3.4 * x)) / np.abs(murk).max()
    dry = pad / 6 + bass / 8 + lead / 7 + murk * 0.06
    # A big, dark room: the notes ring on.
    ir_t = t(2.0)
    ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t / 0.55)
    ir = sosfilt(butter(2, 3000, 'low', fs=RATE, output='sos'), ir)
    wet = np.convolve(dry, ir)[: len(dry)]
    wet *= np.abs(dry).max() / (np.abs(wet).max() + 1e-9)
    out = dry * 0.7 + wet * 0.45
    out += sosfilt(butter(2, [400, 3000], 'band', fs=RATE, output='sos'), rng.standard_normal(len(x))) * 0.004  # faint hiss
    env = np.interp(x, [0, 1.6, 2.3, 8.0, 9.4, length - 0.4, length], [1.0, 1.0, 0.55, 0.5, 0.65, 0.6, 0.0])
    return out * env


finish(horror_music(), 'horror.wav')
