import React from 'react';
import {Composition, Still} from 'remotion';
import {Reel} from './Reel';
import {DURATION, FPS, WIDTH, HEIGHT} from './script';
import {CharacterSheet} from './CharacterSheet';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '@fontsource/noto-sans-tamil/600.css';
import '@fontsource/noto-sans-tamil/800.css';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="VantaverseReel" component={Reel} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Still id="SelvamCharacterSheet" component={CharacterSheet} width={1920} height={1080} />
  </>
);
