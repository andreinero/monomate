// Writes every fixed character line to scripts/voice-lines.json for scripts/make-voices.py.
// Run: npx tsx scripts/export-voice-lines.ts
import fs from 'node:fs';
import { allCoachVoiceLines } from '../src/engine/coaches';
import { BOTS } from '../src/engine/bots';
import { allBotVoiceLines } from '../src/engine/botTalk';
import { allPathVoiceLines } from '../src/lib/pathVoice';

const lines = allCoachVoiceLines();
lines.push(...allBotVoiceLines(BOTS));
// The learning path, taught by Coach Sage (each line also carries its German words in `de`).
lines.push(...allPathVoiceLines());
fs.writeFileSync('scripts/voice-lines.json', JSON.stringify(lines, null, 1));
console.log('exported', lines.length, 'lines');
