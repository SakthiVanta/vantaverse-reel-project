import React from 'react';
import {Composition, Still} from 'remotion';
import {Panel, Sheet} from './Board';
import {SameDay} from './SameDay';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SameDay" component={SameDay} durationInFrames={900} fps={30} width={1080} height={1920} />
    <Still id="CharacterSheet" component={Sheet} width={1080} height={1920} />
    {[0, 1, 2, 3, 4, 5].map((n) => (
      <Still key={n} id={`Frame${n + 1}`} component={Panel} width={1080} height={1920} defaultProps={{n}} />
    ))}
  </>
);
