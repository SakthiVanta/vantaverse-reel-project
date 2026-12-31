import React from 'react';
import {Still} from 'remotion';
import {Panel, Sheet} from './Board';

export const RemotionRoot: React.FC = () => (
  <>
    <Still id="CharacterSheet" component={Sheet} width={1080} height={1920} />
    {[0, 1, 2, 3, 4, 5].map((n) => (
      <Still key={n} id={`Frame${n + 1}`} component={Panel} width={1080} height={1920} defaultProps={{n}} />
    ))}
  </>
);
