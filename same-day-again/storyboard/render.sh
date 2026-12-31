#!/bin/sh
# run from the reel folder: sh storyboard/render.sh
npx remotion still CharacterSheet storyboard/character-sheet.png "$@"
for n in 1 2 3 4 5 6; do npx remotion still Frame$n storyboard/frame$n.png "$@"; done
ffmpeg -v error -y -i storyboard/frame%d.png -vf "scale=540:960,tile=3x2:padding=12:color=white" -frames:v 1 storyboard/contact-sheet.jpg
