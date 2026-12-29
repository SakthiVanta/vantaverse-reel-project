// A turnaround of Selvam in four moods, useful for checking the character and for future episodes.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Stage} from './three/Stage';
import {Selvam, POSES, Mood} from './three/Selvam';
import {FONT} from './mg/Graphics';

const ROW: {mood: Mood; pose: keyof typeof POSES; ry: number}[] = [
  {mood: 'neutral', pose: 'idle', ry: 0},
  {mood: 'stressed', pose: 'phone', ry: 0.5},
  {mood: 'sad', pose: 'headInHands', ry: -0.4},
  {mood: 'happy', pose: 'tea', ry: 0.25},
];

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#efe6d6'}}>
    <Stage cam={[{f: 0, pos: [0, 1.35, 7.2], target: [0, 1.0, 0], fov: 30}]} mood="day" focal={0} bloom={0.3}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#e8dcc6" roughness={1} />
      </mesh>
      {ROW.map((r, i) => (
        <group key={r.mood} position={[(i - 1.5) * 1.15, 0, 0]} rotation={[0, r.ry, 0]}>
          <Selvam frame={20} pose={POSES[r.pose]} mood={r.mood} phone={r.pose === 'phone'} tumbler={r.pose === 'tea'} talkOverride={false} />
        </group>
      ))}
    </Stage>
    <div style={{position: 'absolute', top: 50, left: 70, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#2a1a10'}}>Selvam anna</div>
    <div style={{position: 'absolute', top: 130, left: 72, fontFamily: FONT, fontWeight: 600, fontSize: 30, color: '#6b4a33'}}>Vantaverse reel character, built in code: neutral, stressed, sad, happy</div>
  </AbsoluteFill>
);
