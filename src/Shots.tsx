// Bala Bags: 11 shots. Each is a self-contained scene with its own camera move and graphics.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing, Sequence} from 'remotion';
import {Stage, CamKey} from './three/Stage';
import {Selvam, POSES, blendPose} from './three/Selvam';
import {Shop, Street} from './three/Sets';
import {SHOTS, ShotId, shotLen} from './script';
import {UnreadCounter, ChatBubbles, BigType, SplitCompare, LightSweep, AgentFlow, OrdersPanel, EndCard, Chip, CutFlash} from './mg/Graphics';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const abs = (shot: ShotId, f: number) => SHOTS[shot][0] + f;
const PHONE: [number, number, number] = [0.35, 1.02, 0.63];

// Bala, the owner: the one character of this story.
const BALA = {
  palette: {shirt: '#1f8a70', shirtLine: '#14604e', shirtShade: '#187360', veshti: '#2b2f3a', grey: '#15100c', checked: 0},
  glasses: false,
};

// 1. Hook: the number is on screen from the first frame.
export const Shot1: React.FC = () => {
  const cam: CamKey[] = [
    {f: 0, pos: [-1, 8, 15], target: [0, 3, -4], fov: 40},
    {f: shotLen('s1'), pos: [0, 4, 6.5], target: [0, 2.9, -4.7], fov: 32},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="dawn" focus={[0, 3, -4.7]} focal={0.01} bloom={0.8} shadowSize={22}>
        <Street rival={false} sky="dawn" frame={abs('s1', useCurrentFrame())} />
      </Stage>
      <BigType text="40 பேர்" sub="“விலை என்ன?”" delay={-8} top={330} />
    </AbsoluteFill>
  );
};

// 2. The phone keeps buzzing.
export const Shot2: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.5 + Math.abs(Math.sin(f / 2.2)) * 0.5;
  const cam: CamKey[] = [
    {f: 0, pos: [0.5, 1.55, 1.3], target: PHONE, fov: 30},
    {f: 8, pos: [0.4, 1.3, 0.92], target: PHONE, fov: 22},
    {f: shotLen('s2'), pos: [0.38, 1.25, 0.85], target: PHONE, fov: 20},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="day" focus={PHONE} focal={0.05} shake={0.6}>
        <Shop frame={f} time="day" showPhoneOnCounter phoneGlow={glow} clockHours={11} />
        <Selvam frame={abs('s2', f)} pose={POSES.idle} mood="stressed" look={[0.3, -0.6]} {...BALA} />
      </Stage>
      <UnreadCounter to={40} top={420} />
      <Chip text="பதில்: 12 மட்டும்" tone="red" delay={24} top={780} />
      <CutFlash len={4} />
    </AbsoluteFill>
  );
};

// 3. Bala, overwhelmed, speaks.
export const Shot3: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [30, 46], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cam: CamKey[] = [
    {f: 0, pos: [0.22, 1.64, 2.05], target: [0, 1.56, 0], fov: 30},
    {f: shotLen('s3'), pos: [0.12, 1.63, 1.6], target: [0, 1.58, 0], fov: 28},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="day" focus={[0, 1.6, 0.1]} focal={0.035} shake={1}>
        <Shop frame={f} time="day" clockHours={11.2} fanAngle={f * 0.35} />
        <Selvam frame={abs('s3', f)} pose={blendPose(POSES.phone, POSES.shrug, t)} mood="stressed" phone phoneGlow={0.8} look={t > 0.5 ? [0, 0] : [0.2, -0.8]} {...BALA} />
      </Stage>
      <ChatBubbles />
      <CutFlash len={3} />
    </AbsoluteFill>
  );
};

// 4. Two hours pass while the customer waits.
export const Shot4: React.FC = () => {
  const f = useCurrentFrame();
  const L = shotLen('s4');
  const hours = interpolate(f, [0, L * 0.8], [11, 13.1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const sad = interpolate(f, [L * 0.45, L * 0.8], [0, 1], clamp);
  const cam: CamKey[] = [
    {f: 0, pos: [1.2, 1.9, 2.9], target: [0.2, 1.8, -0.5], fov: 36},
    {f: L, pos: [1.0, 1.85, 2.5], target: [0.2, 1.8, -0.5], fov: 34},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="afternoon" focus={[0, 1.7, 0]} focal={0.015} saturation={-0.2 * sad}>
        <Shop frame={f} time="afternoon" clockHours={hours} fanAngle={f * 0.9} />
        <Selvam frame={abs('s4', f)} pose={blendPose(POSES.phone, POSES.headInHands, sad)} mood="sad" phone={sad < 0.5} {...BALA} />
      </Stage>
      <BigType text="2 மணி நேரம்" sub="பொங்கல் பெட்டி கேள்வி" delay={24} top={300} />
    </AbsoluteFill>
  );
};

// 5. The customer orders online instead.
export const Shot5: React.FC = () => {
  const cam: CamKey[] = [
    {f: 0, pos: [-8, 1.8, 1], target: [4, 2.2, 1], fov: 52},
    {f: shotLen('s5'), pos: [-6.8, 1.85, 1], target: [4, 2.2, 1], fov: 50},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="day" focus={[0, 2, 1]} focal={0.01} shadowSize={20}>
        <Street sky="day" frame={abs('s5', useCurrentFrame())} />
      </Stage>
      <SplitCompare />
      <CutFlash len={4} />
    </AbsoluteFill>
  );
};

// 6. Bala's face falls.
export const Shot6: React.FC = () => {
  const f = useCurrentFrame();
  const desat = interpolate(f, [0, shotLen('s6') * 0.8], [0, -0.75], clamp);
  const cam: CamKey[] = [
    {f: 0, pos: [0.05, 1.67, 1.5], target: [0, 1.6, 0], fov: 27},
    {f: shotLen('s6'), pos: [0.02, 1.65, 1.25], target: [0, 1.61, 0], fov: 26},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="afternoon" focus={[0, 1.65, 0.15]} focal={0.045} saturation={desat}>
        <Shop frame={f} time="afternoon" clockHours={14.2} />
        <Selvam frame={abs('s6', f)} pose={blendPose(POSES.idle, POSES.shrug, 0.7)} mood="sad" look={[0, -0.2]} {...BALA} />
      </Stage>
    </AbsoluteFill>
  );
};

// 7. Beat drop transition.
export const Shot7: React.FC = () => (
  <AbsoluteFill style={{background: '#05070d'}}>
    <LightSweep text="இப்போ அதே கடை." />
  </AbsoluteFill>
);

// 8. 10:47 PM, the shop is closed, the agent replies on its own.
export const Shot8: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, shotLen('s8')], [-0.7, 0.55], clamp);
  const cam: CamKey[] = [{f: 0, pos: [PHONE[0] + Math.sin(a) * 0.95, 1.42, PHONE[2] + Math.cos(a) * 0.95], target: [PHONE[0], 1.05, PHONE[2]], fov: 34}];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="night" focus={PHONE} focal={0.04} bloom={1.2}>
        <Shop frame={f} time="night" showPhoneOnCounter phoneGlow={0.9} clockHours={22 + 47 / 60} />
      </Stage>
      <AgentFlow />
      <Chip text="ராத்திரி 10:47" top={180} />
    </AbsoluteFill>
  );
};

// 9. Next morning: orders waiting.
export const Shot9: React.FC = () => {
  const f = useCurrentFrame();
  const cam: CamKey[] = [
    {f: 0, pos: [0.95, 1.55, 1.7], target: PHONE, fov: 34},
    {f: shotLen('s9'), pos: [0.6, 1.35, 1.1], target: PHONE, fov: 30},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="day" focus={PHONE} focal={0.03}>
        <Shop frame={f} time="day" showPhoneOnCounter phoneGlow={0.7} clockHours={9 + f / 400} fanAngle={f * 0.4} />
      </Stage>
      <OrdersPanel />
      <Chip text="காலை 9:00" top={150} />
      <CutFlash len={4} />
    </AbsoluteFill>
  );
};

// 10. Golden light: Bala shows a bag to a customer. The customer stands to the side, never in front of the lens.
export const Shot10: React.FC = () => {
  const f = useCurrentFrame();
  const cam: CamKey[] = [
    {f: 0, pos: [0.9, 1.9, 3.4], target: [0.3, 1.4, 0], fov: 33},
    {f: shotLen('s10'), pos: [0.5, 1.75, 2.9], target: [0.3, 1.45, 0], fov: 31},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="golden" focus={[0.2, 1.6, 0]} focal={0.02} bloom={0.9}>
        <Shop frame={f} time="golden" clockHours={16.5} shaft={1} fanAngle={f * 0.3} />
        <Selvam frame={abs('s10', f)} pose={POSES.explain} mood="happy" look={[0.5, 0]} {...BALA} />
        <group position={[0.85, 0, 1.0]} rotation={[0, -2.1, 0]}>
          <Selvam frame={abs('s10', f) + 37} pose={POSES.idle} mood="happy" palette={{shirt: '#a23b6b', shirtLine: '#6e2449', shirtShade: '#8a3159', veshti: '#3b3b3b', grey: '#15100c', checked: 0}} glasses={false} moustache={false} talkOverride={false} />
        </group>
      </Stage>
    </AbsoluteFill>
  );
};

// 11. Pull back over the street at dusk, then the end card.
export const Shot11: React.FC = () => {
  const f = useCurrentFrame();
  const cam: CamKey[] = [
    {f: 0, pos: [0, 2.2, 3.2], target: [0, 2.6, -4.7], fov: 34},
    {f: 60, pos: [0, 9, 18], target: [0, 2.6, -4.7], fov: 38},
  ];
  const endO = interpolate(f, [40, 52], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 55 && (
        <Stage cam={cam} mood="dusk" focus={[0, 2.6, -4.7]} focal={0.008} bloom={1.2} shadowSize={24}>
          <Street lit rival={false} sky="dusk" frame={abs('s11', f)} />
        </Stage>
      )}
      <AbsoluteFill style={{opacity: endO}}>
        <Sequence from={40} layout="none">
          <EndCard />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
