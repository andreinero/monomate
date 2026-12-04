#!/bin/zsh
# Builds assets/sounds/horror.wav, the music for the horror moment (Meme moments): 10 seconds of
# "The Dread" by Kevin MacLeod (incompetech.com), licensed CC BY 4.0
# (https://creativecommons.org/licenses/by/4.0/). The credit is shown in Me → settings and in README.
#
# Of 123 slow, eerie incompetech tracks, this stretch (2:14.7 – 2:24.7) is the most dissonant (a
# dark drone with clashing tones), measured window by window. Before it was "Satiate", the closest
# match to the meme clip's music, which turned out not creepy enough.
#
# Run:  zsh scripts/make-horror-sound.sh   (needs curl and ffmpeg)
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
curl -sL --fail --max-time 120 -o "$tmp/track.mp3" "https://incompetech.com/music/royalty-free/mp3-royaltyfree/The%20Dread.mp3"
# Hard start like the clip (just enough fade to avoid a click), short fade at the end, even loudness.
ffmpeg -loglevel error -y -ss 134.7 -t 10 -i "$tmp/track.mp3" \
  -af "afade=t=in:d=0.01,afade=t=out:st=9.4:d=0.6,loudnorm=I=-18:TP=-1.5:LRA=11" \
  -ac 1 -ar 44100 -c:a pcm_s16le assets/sounds/horror.wav
echo "wrote assets/sounds/horror.wav"
