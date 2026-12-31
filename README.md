# Vantaverse reel: "Selvam Pump Spares"

A 45-second, 1080 x 1920 Tamil story reel rendered entirely from code (Remotion + React Three Fiber). No AI video models.

## Run it on your PC

Needs Node.js 18+ and Google Chrome.

```
npm install
npm run studio      # live editor and preview at localhost:3000
npm run render      # writes out/vantaverse-reel.mp4
```

## Voice and lip sync

The reel ships with a synthetic Tamil draft voice in `public/voice/` (l1 to l8, see `src/script.ts`).
To use a better voice (your own recording, a voice artist or a paid TTS):

1. Save each line as a 16-bit WAV with the same name (l1.wav ... l8.wav) in `public/voice/`.
2. Run `npm run voice`. It measures each line, re-times every shot and caption to it, and builds Selvam's mouth movement from the audio.
3. Render again.

## Add the logo and music

- Logo: save as `public/logo.png`, set `hasLogoFile: true` in `src/script.ts`.
- Music: save as `public/music.mp3`, set `HAS_MUSIC = true` in `src/Reel.tsx`. It ducks under speech automatically.

## Reuse for the next episode

- `src/script.ts`: lines, captions and shot timings.
- `src/three/Selvam.tsx`: the character. Poses, moods, palette and mouth are props, so he can act in any new scene, and recoloured he plays other people.
- `src/three/Sets.tsx`: the shop and the street.
- `src/mg/Graphics.tsx`: captions, chat bubbles, counters, agent flow, end card.
- `src/Shots.tsx`: the 12 shots and their camera moves.

If your GPU struggles, set `POST_ENABLED = false` in `src/three/Stage.tsx` to turn off depth of field and bloom.

## Reel instructions

Production standard for every reel: [CLAUDE.md](CLAUDE.md), [docs/STYLE.md](docs/STYLE.md), shared code and sound in [kit/](kit/).
