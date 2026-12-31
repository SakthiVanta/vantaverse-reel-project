"""Original synthesised one-shot effects (48 kHz mono). Run: python make_sfx.py"""
import math, random, struct, wave, os

R = 48000
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'oneshots')
random.seed(7)

def env(t, attack, decay):
    return min(1.0, t / attack) * math.exp(-t / decay)

def tone(dur, partials, attack=0.002, decay=0.2):
    return [env(i / R, attack, decay) * sum(a * math.sin(2 * math.pi * f * i / R) for f, a in partials)
            for i in range(int(R * dur))]

def noise(dur, attack, decay, smooth=0.0, sweep=None):
    out, last = [], 0.0
    for i in range(int(R * dur)):
        t = i / R
        k = smooth if sweep is None else sweep(t / dur)
        last = last * k + random.uniform(-1, 1) * (1 - k)
        out.append(env(t, attack, decay) * last)
    return out

def join(*parts):
    n = max(int(at * R) + len(s) for at, s in parts)
    out = [0.0] * n
    for at, s in parts:
        for i, v in enumerate(s):
            out[int(at * R) + i] += v
    return out

def save(name, samples, peak=0.5):
    top = max(abs(v) for v in samples) or 1
    fade = int(R * 0.008)
    data = []
    for i, v in enumerate(samples):
        v = v / top * peak * min(1.0, (len(samples) - i) / fade)
        data.append(struct.pack('<h', int(v * 32767)))
    with wave.open(os.path.join(OUT, name + '.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
        w.writeframes(b''.join(data))
    print(name)

os.makedirs(OUT, exist_ok=True)
save('snip', join((0, noise(0.05, 0.001, 0.012, 0.1)), (0.07, noise(0.05, 0.001, 0.01, 0.05))))
save('tick', tone(0.08, [(2200, 1), (3300, 0.4)], 0.001, 0.012))
save('bell', tone(1.2, [(1320, 1), (2640, 0.45), (3560, 0.25)], 0.003, 0.33))
save('coin', join((0, tone(0.12, [(1976, 1)], 0.002, 0.05)), (0.08, tone(0.5, [(2637, 1), (5274, 0.2)], 0.002, 0.14))))
save('whoosh', noise(0.6, 0.25, 0.18, sweep=lambda p: 0.98 - 0.16 * math.sin(p * math.pi)))
save('swish', noise(0.3, 0.08, 0.09, sweep=lambda p: 0.9 - 0.3 * p))
save('pop', [env(i / R, 0.002, 0.04) * math.sin(2 * math.pi * (300 + 900 * i / R / 0.1) * i / R) for i in range(int(R * 0.14))])
save('thud', tone(0.35, [(90, 1), (140, 0.4)], 0.004, 0.09))
save('ring', join(*[(k * 0.09, tone(0.09, [(1568, 1), (2093, 0.6)], 0.004, 0.06)) for k in range(6)]))
save('chime', join((0, tone(0.9, [(1047, 1)], 0.004, 0.3)), (0.12, tone(0.9, [(1319, 1)], 0.004, 0.3)), (0.24, tone(1.1, [(1568, 1), (3136, 0.2)], 0.004, 0.4))))
