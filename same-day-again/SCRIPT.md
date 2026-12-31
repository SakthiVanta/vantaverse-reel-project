# The Same Day Again - script (for Sakthi's approval, then Muse)

30s, 1080x1920, 30fps. Any business with repeat enquiries. CTA: Comment LOOP.
Problem: the same 5 questions 30-50 times a day; 2-3 hours lost.

**Status: storyboard approved by Sakthi. Full animation built; waiting for audio (issue #2).**

| Time | Picture | On screen | Voice (young woman, curious, energetic) | Sound |
|---|---|---|---|---|
| 0-3s | 9:00 alarm, shutter opens, "Rate evlo?", SNAP, rewind, same again | Innaikkum adhe KELVI-YA? | ரேட் எவ்ளோ? இப்போதானே சொன்னேன்! | alarm 0.0s, snap and rewind 1.6s, alarm 2.2s |
| 3-9s | Loops speed up: five regulars, five questions; calendar tears but stays JAN 1; clock spins back; smile fades; film frame shrinks each reset | 5 kelvi. 2 mani neram pochu. | ரேட், டைமிங், லொகேஷன், ஸ்டாக், ஆஃபர்… திரும்பத் திரும்ப அதே கேள்வி. | rewind and calendar tear at 4.5s, 6.0s, 7.2s, 8.2s; ticks speed up |
| 9-13s | Picture glitches; owner answers before the question, freezes mid-sip, looks at the camera | ...naan loop-la irukkena? | ஒரு நிமிஷம்… நான் loop-ல மாட்டிக்கிட்டேனா? | glitch at 9.0s, then silence from 11s |
| 13-20s | Teal agent steps out of the frame edge and answers before they ask; loop slows; calendar tears to JAN 2 | Kekkum munnadiye bathil! | அப்போ வந்துச்சு ரெண்டாவது நிழல். கேக்குறதுக்கு முன்னாடியே பதில்! | pop per bubble, tear to JAN 2 at 19s |
| 20-27s | New day, no frame: owner does real work, tea is hot, agent handles repeats behind | Pudhu naal. Soodaana tea. | புது நாள். சூடான டீ. உண்மையான வேலைக்கு நேரம்! | warm music, soft bubbles |
| 27-30s | Alarm shows 9:00, owner smiles and walks past it; end card | Neenga loop-la maatiteengala? / Comment LOOP | நீங்களும் loop-லயா? LOOP-னு comment பண்ணுங்க! | chime |

## Audio files (after approval)

`public/voice/line1.mp3` ... `line6.mp3`, one per row, each shorter than its
scene (line1 and line6 under 2.8s). `public/sfx.wav`, 30s. The library has no
alarm, rewind, snap, glitch or calendar-tear effect yet: add them to
`kit/sfx/oneshots/` under those names.
