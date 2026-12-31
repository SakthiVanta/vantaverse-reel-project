# Muse prompt: Two Shadows - Tamil audio + visual polish

Muse, "ONE MAN. TWO SHADOWS" reel-a finish pannu. Source: attached zip
(two-shadows-v2.zip) or GitHub SakthiVanta/vantaverse-reel-project,
branch `reel/two-shadows`, folder `two-shadows/`. `preview/two-shadows.mp4`
(zip-la) dhaan current render.

## 1. Tamil voiceover (pudhusu)
Munnadi "no dialogue" lock irundhuchu; ippo Tamil narration add pannalaam.
Natural Coimbatore conversational Tamil, warm male voice, slow and clear.
Robotic TTS venaam. Current sound design (`public/audio.wav`) keep pannu,
voice varumbodhu adha duck pannu.

| Time | Scene | Voice line |
|---|---|---|
| 0-4s | Owner still, shadow typing | நீங்க நிக்கிறீங்க… உங்க நிழல் மட்டும் வேலை செய்யுது. |
| 4-9s | Queue, shadow running | ரிப்ளை, ஸ்டாக், ஃபாலோ-அப்… எல்லாத்துக்கும் ஒரே ஆள். |
| 9-13s | Shadow stops, looks back | ஒரு நாள், அந்த நிழலுக்கும் டயர்ட் ஆகும். |
| 13-19s | Teal shadow steps out | அப்போ வருது உங்க ரெண்டாவது நிழல். Vantaverse Agent. |
| 19-26s | Agent serves, owner relaxes | கஸ்டமருக்கு ரிப்ளை அது பாத்துக்கும். நீங்க நிம்மதியா டீ குடிங்க. |
| 26-30s | End frame | உங்களுக்கும் வேணுமா? Comment பண்ணுங்க, SHADOW. |

Each line adha scene-kulla mudiyanum. Neelama irundha line-a short pannu,
voice speed yethaadha. Voice file `public/` la pottu `src/TwoShadows.tsx` la
`<Audio>` add pannu. Tamil captions venum-na bottom 350px-ku mela vei
(Instagram UI).

## 2. Visual polish (current video innum nalla illa)
- Animation stiff: anticipation, follow-through, smooth easing add pannu
- Character premium flat illustration quality: face, hands, pose innum nalla
- Scene 4: ukkaandhirukkura ink shadow blob maari theriyudhu
- Scene 5: crowded, teal agent customers pinnaadi marayudhu
- Scene transitions innum soft-a

## Design lock (maathaadha)
- Owner: marigold shirt, tea glass. Ink-blue shadow = velai, tired. Teal shadow = Vantaverse agent
- Palette: cream #FFF3D6, marigold #FFB703, coral #FF6B4A, ink #14213D, teal #00B8A9, white
- Pure 2D flat. 3D, perspective, gradients venaam
- "Comment SHADOW": frame 1-la small, end-la perusu
- "free" / "இலவசம்" word engayum venaam

## Output
30s, 1080x1920, 30fps, h264 crf 17.
`npm install` then `npx remotion render TwoShadows out/two-shadows.mp4 --codec=h264 --crf=17 --concurrency=8`
(Poppins font-ku render pannumbodhu internet venum.)

Render aanadhum Sakthi-kitta video + cover + caption kaatti approval vaangu.
Approval illama publish pannadha. Approve aana Drive `rendered/` la upload
panni, Sheet Ideas tab Two Shadows row Status READY + file name update pannu.
