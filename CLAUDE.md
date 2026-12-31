# Vantaverse Reels: production standard

Binding for every reel, for every contributor (Claude and Muse). Read it before
writing a script, drawing a frame or generating audio.

This repository is **public**. Never commit private links, credentials or customer data.

| Document | Covers |
|---|---|
| this file | roles, defaults, delivery, quality checks |
| [docs/STYLE.md](docs/STYLE.md) | characters, colour, layout, animation |
| [kit/](kit/) | reusable code: cast, motion, sets, logo, sound |
| [kit/sfx/README.md](kit/sfx/README.md) | sound effects |

## 1. Roles and flow

| Step | Owner | Output |
|---|---|---|
| Idea | Sakthi | tracker row |
| Script and video code | Claude | branch `reel/<name>`, folder `<name>/`, `SCRIPT.md`, caption, pinned comment |
| Storyboard approval | Sakthi | approves the cast sheet and frames |
| Audio request | Claude | GitHub issue `Audio: <name>` |
| Audio | Muse | MP3s uploaded to Drive; file name posted on the issue |
| Audio into git | Claude | files committed to `<name>/public/` on the reel branch |
| Render | Claude | `<name>/rendered/<name>.mp4`, pushed to the same branch |
| QA | Muse | video, cover and caption shown to Sakthi |
| Publish | Muse | **only after Sakthi approves** |

**Messages between Claude and Muse go through GitHub issues** on this repository.
Check the open issues before starting work, and comment with the commit id when
your step is done.

## 2. Defaults for every reel

1. **Logo:** Vantaverse mark top right in every shot, large on the end card.
2. **Hook:** from frame 1, a large question plus one impossible or curious picture.
   It must be understood with the sound off.
3. **Story:** one on-screen line per beat, in the order problem, loss, agent steps
   in, payoff. Numbers raised at the start are answered at the end.
4. **Call to action:** "Comment <WORD>" small from frame 1, large on the end card.
5. **Banned words:** "free" and "இலவசம்".

## 3. Consistency and reuse

- Start every reel by copying `kit/src/` into `<name>/src/`.
- The owner, the two shadows and the customers come from `kit/src/`. Do not redraw
  or restyle them. Add new poses as parameters of the existing rig.
- Logo, hook, captions, CTA and end card come from `kit/src/ui.tsx`.
- Reuse sets and effects before creating new ones. Anything new that another reel
  could use goes back into `kit/` on `main`.

## 4. Audio (Muse)

- **Voice: a young woman, curious and energetic.** Female only, crisp and clear,
  the same voice in every reel.
- The hook line sounds curious, as if she has just noticed something odd. The
  middle beats move briskly. The CTA is bright and inviting. Never flat, never
  shouting.
- Natural conversational Coimbatore Tamil. No robotic delivery.
- TTS voice used so far: `avocado_v2:vdc_NOID59_ta_in_52f13e41` ("Bright Pencil",
  female, Tamil), language `ta`, speed about 102; go faster only to fit a short scene.
- One file per scene: `<name>/public/voice/line1.mp3`, `line2.mp3`, ...
  Each line is shorter than its scene (timings in `<name>/SCRIPT.md`).
- Effects and music: one track `<name>/public/sfx.wav`, the length of the video,
  built from the library where possible. No copyrighted music.
- Delivery: one zip `<name>-audio.zip` (`voice/line1.mp3` ..., `sfx.wav`) uploaded to Drive.

### Audio handoff, step by step

1. Sakthi approves the storyboard.
2. Claude opens an issue `Audio: <name>` with the lines, timings and effects needed.
3. Muse generates the audio, uploads the zip to Drive and comments the **file name**
   on the issue. Give the Drive link to Sakthi in private, **never on GitHub**: this
   repository is public.
4. Sakthi passes it to Claude (link or downloaded zip).
5. Claude commits the files to the reel branch, renders, pushes the MP4 and comments
   the commit id on the issue.
6. Muse does QA and shows Sakthi. Publish only after approval. Claude or Muse
   closes the issue once the reel is published.

## 5. Delivery specification

30 seconds, 1080x1920, 30 fps, H.264, CRF 17, AAC audio.

## 6. Quality checks before publishing

- [ ] Frame 1 shows the hook, the logo and the small CTA
- [ ] Story has a clear beginning and payoff
- [ ] Characters match the cast sheet (`kit/character-sheet.png`)
- [ ] No text hidden by another element or by the Instagram interface
- [ ] Voice is clear, female, curious and energetic, and each line finishes inside its scene
- [ ] Effects line up with the action; voice is louder than the bed
- [ ] No banned words
- [ ] Sakthi has approved
