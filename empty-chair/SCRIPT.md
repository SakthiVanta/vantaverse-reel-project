# The Empty Chair - script and audio cues (for Muse)

30s, 1080x1920, 30fps. Salon owner, Coimbatore. CTA: Comment CHAIR.

Note: the Sheet row's Notes say "no dialogue, sound design", so `sfx.wav` is the
default. Its Claude prompt also mentions Tamil dialogues: the lines below are
optional and Sakthi decides.

## Scenes, dialogue, sound effects

| Time | Picture | Tamil line (optional) | Sound effects |
|---|---|---|---|
| 0-3s | Owner sips tea; ink shadow cuts hair above an empty chair; clock spins | சேர் காலி… ஆனா கத்திரி ஓடுது? | scissor snips 3 per second (every 0.33s from 0.0s), fast clock tick; a soft question tone at 1.9s |
| 3-8s | Three booked customers melt away: 10:00, 10:30, 11:00 | பத்து மணி… பத்தரை… பதினொன்னு. யாரும் வரல. | clock tick, soft falling "whoosh" at 4.4s, 5.5s, 6.7s, each with a coin leaving |
| 8-12s | Ink shadow slumps into a chair; owner looks | நிழலுக்கே முடியல. | music drops out, scissors clatter on the floor at 9.4s, one tired exhale |
| 12-20s | Teal shadow reminds each one; they turn solid | அப்போ ரெண்டாவது நிழல் வந்துச்சு. ஒவ்வொருத்தருக்கும் ஒரு reminder. | 3 soft bells at 13.7s, 15.5s, 17.3s |
| 20-27s | Chairs full; owner and ink rest; teal sweeps | இப்போ எல்லா சேரும் full. நீங்க டீ குடிங்க. | broom swish on the beat, coins into a tin at 22.1s, 22.9s, 23.6s, warm music |
| 27-30s | Owner walks to camera with both shadows; end card | உங்க சேர் காலியா? CHAIR-னு comment பண்ணுங்க. | rising chime |

## File names (put in `public/`)

- `public/voice/line1.mp3` ... `line6.mp3` - one per row, each shorter than its scene
  (line1 and line6 under 2.8s)
- `public/sfx.wav` (or `.mp3`) - one 30s track with all effects and music

Missing files are skipped, so either can be used alone. The voice ducks the bed.

## Render

`npm install` then `npm run render` (font download needs internet).

## On-screen story lines

0s "10 mani booking... AAL ENGA?" · 3s "Innaikku 3 booking" · 6.2s "3 booking. 0 aal." ·
9s "Oru reminder kooda pogala." · 12.5s "Vantaverse agent: reminder!" ·
17.7s "Ellarum confirm pannaanga" · 20s "3 booking. 3 aal." · 24s "Chair full. Tea time!" ·
27s end card. The Vantaverse mark stays top right until the end card.
