# Render "Selvam Pump Spares" on your laptop

Full quality is restored for your GPU laptop: post-processing (depth of field + bloom) ON, 4096 shadow map, dpr 1, antialias ON, original materials. New Tamil voices are already in `public/voice/` (narrator + Selvam, two different voices), and captions show full sentences.

## Steps

Needs Node.js 18+ and Google Chrome.

```bash
# 1. Unzip, then in the project folder:
npm install

# 2. Re-time shots/captions + lip-sync from the new voice files (already done once, safe to re-run):
npm run voice

# 3. Render (1080x1920, 30fps):
npm run render
```

Output lands at:

```
out/vantaverse-reel.mp4
```

## Faster option (if render is slow)

Use more parallel tabs (adjust to your CPU cores, e.g. 8):

```bash
npx remotion render VantaverseReel out/vantaverse-reel.mp4 --concurrency=8 --crf=17
```

If your GPU still struggles, set `POST_ENABLED = false` in `src/three/Stage.tsx` (turns off depth of field + bloom) and render again — but try full quality first.

Optional preview before rendering: `npm run studio` (live editor at localhost:3000).

## Send back to Muse

Send the rendered **`out/vantaverse-reel.mp4`** back to Muse in chat. Muse will then:

1. Quality-check it (clarity, smoothness, character, full-sentence captions, Tamil voice)
2. Make the cover image ("60 WhatsApp enquiry. 1 aalu.")
3. Finalise the caption (draft is in `out/caption.txt`, comment "QUOTE" CTA)
4. Show you the exact final version for publish approval on @vantaverse.ai — nothing publishes without your approval.
