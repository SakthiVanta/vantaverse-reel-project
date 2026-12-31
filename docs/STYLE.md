# Style guide

Reference image: [`kit/character-sheet.png`](../kit/character-sheet.png).

## Characters

| Character | Look | Meaning | Code |
|---|---|---|---|
| Owner | marigold shirt, cream veshti, moustache, quiff, tea glass | the business owner | `<Person>` with `ownerIdle(t)` |
| Real shadow | owner's silhouette in ink, cream eyes | the work, and getting tired | `<Person mono={C.ink} eye>`, `<Seated>` |
| Agent | owner's silhouette in teal, cream eyes | the Vantaverse agent | `<Person mono={C.teal} eye>` |
| Customers | three fixed outfits | customers | `CUSTOMERS` |

Moods: calm, happy, tired, surprised.

## Colour

| Name | Hex | Use |
|---|---|---|
| cream | #FFF3D6 | background |
| marigold | #FFB703 | owner, warmth |
| coral | #FF6B4A | problem, CTA |
| ink | #14213D | text, real shadow |
| teal | #00B8A9 | agent, solution |
| white | #FFFFFF | cards, pills |

Supporting tints and skin tones are defined in `kit/src/theme.ts`. Do not add others.

## Drawing rules

- Pure flat 2D. No 3D, perspective, gradients or blur.
- Long flat cast shadows with `<Cast>`.
- One hero per shot, large, with space around it.
- Minimal bright pastel frames. Font: Poppins.

## Layout (1080x1920)

| Zone | y | Content |
|---|---|---|
| Top bar | 120-198 | small CTA left, logo right |
| Caption | 214-320 | story line (hook question may be taller) |
| Action | 320-1600 | characters and set |
| Bottom | 1600-1920 | floor only; the Instagram interface covers it. No essential text |

## Animation

| Motion | Rule | Helper (`theme.ts`) |
|---|---|---|
| Moves | ease in and out, never linear | `seg(f, from, to)` |
| Appearing | overshoot pop, about 16 frames | `pop(f, at)` |
| Before a big move | small dip the opposite way | `antic(f, at)` |
| After a move | damped wobble | `settle(f, at, amount)` |
| Idle | breathing, blink every 2.7s, steam | `ownerIdle(t)` |
| Walking | about 1.7 cycles per second | `walkPose(t, amount)` |
| Transitions | circle wipe with a thin colour ring, 18-22 frames | see a finished reel |

Nothing stays completely still for more than a second. Arms use the rig's two-bone
solver; position the hands and let the elbows follow.
