# Reads public/voice/*.wav and writes:
#   src/lipsync/timing.json  - each line's length in seconds (the edit is timed to it)
#   src/lipsync/amp.json     - per-frame mouth data (loudness and brightness) for the speaking lines
# Works with any voice: TTS, your own recording, or a voice artist. Run: python3 scripts/analyze_voice.py
import wave, array, json, os, glob, math

FPS = 30
timing, amp = {}, {}
for path in sorted(glob.glob('public/voice/*.wav')):
    lid = os.path.splitext(os.path.basename(path))[0]
    with wave.open(path) as w:
        sr, n, ch, sw = w.getframerate(), w.getnframes(), w.getnchannels(), w.getsampwidth()
        assert sw == 2, f'{path}: use 16-bit WAV'
        data = array.array('h', w.readframes(n))
    if ch > 1:
        data = data[::ch]
    timing[lid] = round(len(data) / sr, 3)
    hop = sr // FPS
    frames = []
    for i in range(0, len(data), hop):
        seg = data[i:i + hop]
        if not seg:
            break
        rms = math.sqrt(sum(s * s for s in seg) / len(seg)) / 32768
        zc = sum(1 for a, b in zip(seg, seg[1:]) if (a < 0) != (b < 0)) / len(seg)
        frames.append((rms, zc))
    peak = max(r for r, _ in frames) or 1
    amp[lid] = [[round(min(1, (r / peak) ** 0.7), 3), round(min(1, z * 8), 3)] for r, z in frames]
os.makedirs('src/lipsync', exist_ok=True)
json.dump(timing, open('src/lipsync/timing.json', 'w'), indent=1)
json.dump(amp, open('src/lipsync/amp.json', 'w'))
print('timing:', timing)
