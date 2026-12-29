// Runs Rhubarb Lip Sync on every Selvam line in public/voice and writes src/lipsync/visemes.json.
// Install Rhubarb from https://github.com/DanielSWolf/rhubarb-lip-sync/releases and put it on your PATH.
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';

const script = readFileSync('src/script.ts', 'utf8');
const ids = [...script.matchAll(/id: '([^']+)', speaker: 'SELVAM'/g)].map((m) => m[1]);
const out = {};
for (const id of ids) {
  const wav = `public/voice/${id}.wav`;
  if (!existsSync(wav)) {
    console.log(`skip ${id}: ${wav} not found`);
    continue;
  }
  console.log(`lip sync ${id}...`);
  const json = execFileSync('rhubarb', ['-r', 'phonetic', '-f', 'json', '--extendedShapes', 'GHX', wav], {encoding: 'utf8'});
  out[id] = JSON.parse(json);
}
writeFileSync('src/lipsync/visemes.json', JSON.stringify(out, null, 2));
console.log('wrote src/lipsync/visemes.json');
