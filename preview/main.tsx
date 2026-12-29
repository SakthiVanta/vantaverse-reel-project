import React from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {Reel} from '../src/Reel';
import {DURATION, FPS, WIDTH, HEIGHT} from '../src/script';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '@fontsource/noto-sans-tamil/600.css';
import '@fontsource/noto-sans-tamil/800.css';

const App = () => (
  <Player
    component={Reel}
    durationInFrames={DURATION}
    fps={FPS}
    compositionWidth={WIDTH}
    compositionHeight={HEIGHT}
    controls
    loop
    clickToPlay
    style={{width: '100%', height: '100%'}}
  />
);

const el = document.getElementById('app')!;
document.getElementById('wait')?.remove();
createRoot(el).render(<App />);
