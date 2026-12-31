# Vantaverse reels - standing instructions

Read this before making or voicing any reel. It applies to Claude and to Muse.
This repo is public: never commit private links, keys or customer data.

## Flow

1. Sakthi gives the idea (tracker row).
2. Claude: script and code on branch `reel/<name>`, folder `<name>/`, then push.
3. Muse: audio files into that folder on the same branch, then report the commit id.
4. Claude: pull, render, commit the MP4 to `<name>/rendered/<name>.mp4`, push.
5. Muse: QA, show Sakthi the video, cover and caption.
6. Muse publishes only after Sakthi approves. Never publish without approval.

## Defaults for every reel

- **Logo:** Vantaverse mark top right in every shot, large on the end card.
  Use `brand/Brand.tsx`.
- **Hook:** from frame 1, a big question on screen plus one impossible or curious
  picture. A viewer with sound off must understand the problem.
- **Story lines:** a short on-screen line for every beat, with a clear arc:
  problem, loss, agent steps in, payoff. Numbers at the start must be answered at
  the end (for example "3 booking. 0 aal." then "3 booking. 3 aal.").
- **CTA:** "Comment <WORD>" small from frame 1, large on the end card.
- The word "free" / "இலவசம்" never appears.

## Design lock

- Owner: marigold/yellow shirt, tea glass.
- Ink-blue shadow: the real shadow (works, gets tired). Teal shadow: Vantaverse agent.
- Palette: cream #FFF3D6, marigold #FFB703, coral #FF6B4A, ink #14213D, teal #00B8A9, white.
- Pure 2D flat. No 3D, perspective or gradients. Long flat shadows.

## Voice (Muse: follow this every time)

- **Female voice only.** Crisp, clear, one and the same voice across all reels.
- Natural Coimbatore conversational Tamil. No robotic delivery.
- One file per scene: `<name>/public/voice/line1.mp3`, `line2.mp3`, ...
  Each line must be shorter than its scene (see `<name>/SCRIPT.md`).
- Sound effects and music: one track, `<name>/public/sfx.wav`, as long as the video.
- Push to git on the reel branch. Do not send only a zip.

## Output

30s, 1080x1920, 30fps, h264, crf 17.
