import React from 'react';
import {Still} from 'remotion';
import {CharacterSheet} from './CharacterSheet';

export const RemotionRoot: React.FC = () => <Still id="CharacterSheet" component={CharacterSheet} width={1080} height={1920} />;
