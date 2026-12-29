// Tamil voiceover with ElevenLabs v3 (emotion tags come from "tts" in src/lines.json).
//   node --env-file=.env scripts/generate_voice.mjs --list     show the voices on your account
//   node --env-file=.env scripts/generate_voice.mjs            make all lines, then re-time the edit
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, unlinkSync} from 'node:fs';

const {ELEVENLABS_API_KEY: key, VOICE_NARRATOR, VOICE_OWNER} = process.env;
if (!key) throw new Error('ELEVENLABS_API_KEY is missing from .env');
const api = async (path, init = {}) => {
  const res = await fetch(`https://api.elevenlabs.io/v1/${path}`, {...init, headers: {'xi-api-key': key, 'content-type': 'application/json'}});
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  return res;
};

if (process.argv.includes('--list')) {
  const {voices} = await (await api('voices')).json();
  for (const v of voices) console.log(v.voice_id, '|', v.name, '|', Object.values(v.labels ?? {}).join(', '));
  process.exit(0);
}
if (!VOICE_NARRATOR || !VOICE_OWNER) throw new Error('Set VOICE_NARRATOR and VOICE_OWNER in .env (see --list)');

for (const line of JSON.parse(readFileSync('src/lines.json', 'utf8'))) {
  const voice = line.speaker === 'OWNER' ? VOICE_OWNER : VOICE_NARRATOR;
  const res = await api(`text-to-speech/${voice}?output_format=mp3_44100_128`, {method: 'POST', body: JSON.stringify({text: line.tts, model_id: 'eleven_v3'})});
  const mp3 = `public/voice/${line.id}.mp3`;
  writeFileSync(mp3, Buffer.from(await res.arrayBuffer()));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', `public/voice/${line.id}.wav`]);
  unlinkSync(mp3);
  console.log('voiced', line.id);
}
execFileSync('python', ['scripts/analyze_voice.py'], {stdio: 'inherit'});
writeFileSync('src/voice.json', '{"ready": true}\n');
