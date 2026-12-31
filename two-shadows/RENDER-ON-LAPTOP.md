# ONE MAN. TWO SHADOWS — Render on Laptop

30 seconds, 1080x1920, 30fps, no dialogue. Sound design is included
(`public/audio.wav`, generated locally — no copyrighted music, no voice).

## Steps (Node 18+)

```bash
npm install
npm run render
```

Output: `out/two-shadows.mp4`

Faster (parallel tabs, adjust to your CPU cores):

```bash
npx remotion render TwoShadows out/two-shadows.mp4 --codec=h264 --crf=17 --concurrency=8
```

Preview / cover still:

```bash
npm run studio
npm run still
```

## After rendering

Upload `out/two-shadows.mp4` to Google Drive folder **Vantaverse Reels >
rendered/** and tell Muse. Muse will quality-check, show Sakthi the exact
video + cover + caption for approval, then publish on @vantaverse.ai at a
good time and update the tracker sheet. Do not publish directly.

## Design lock (do not change)

Same owner (marigold shirt + tea glass), ink-blue real shadow, teal second
shadow = Vantaverse agent. Palette: cream #FFF3D6, marigold #FFB703,
coral #FF6B4A, ink #14213D, teal #00B8A9, white. PURE FLAT 2D: flat colour shapes, no gradients/perspective/3D depth.
Minimal bright pastel frames, long flat shadows, no dialogue.
