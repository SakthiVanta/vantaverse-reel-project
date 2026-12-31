import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './theme';
import {Cast, Person, Phone, Seated} from './rig';
import {At, CUSTOMERS, ownerIdle, walkPose} from './cast';
import {Brand} from './ui';

const Label: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.ink}>{text}</text>
);

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.cream}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Brand />
      <text x={56} y={170} fontFamily={FONT} fontSize={48} fontWeight={900} fill={C.ink}>Cast sheet</text>
      {(['calm', 'happy', 'tired', 'surprised'] as const).map((mood, i) => (
        <g key={mood}>
          <At x={150 + i * 260} y={720} s={0.62}><Person {...ownerIdle(0)} mood={mood} /></At>
          <Label x={150 + i * 260} y={780} text={`Owner, ${mood}`} />
        </g>
      ))}
      <At x={170} y={1240} s={0.62}><Person mono={C.ink} eye {...walkPose(0.15)} /></At>
      <Label x={170} y={1300} text="Real shadow" />
      <At x={440} y={1240} s={0.62}><Person mono={C.teal} eye handL={[-168, -640]} handR={[168, -640]} /></At>
      <Label x={440} y={1300} text="Agent" />
      <At x={780} y={1220} s={0.7}><Seated color={C.ink} gap={C.cream} /></At>
      <Label x={780} y={1300} text="Resting shadow" />
      {CUSTOMERS.map((o, i) => (
        <At key={i} x={170 + i * 250} y={1750} s={0.62}><Person outfit={o} mood="happy" handR={[132, -406]} bendR={1} holdR={<Phone rot={8} s={0.85} />} /></At>
      ))}
      <At x={920} y={1750} s={0.46}><Cast skew={0.5} len={0.5}><Person mono={C.floorShade} /></Cast><Person {...ownerIdle(0)} /></At>
      <Label x={420} y={1820} text="Customers" />
    </svg>
  </AbsoluteFill>
);
