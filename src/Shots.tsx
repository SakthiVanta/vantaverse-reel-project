// The 12 shots. Each one is a self-contained scene with its own camera move and graphics.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing, Sequence} from 'remotion';
import {Stage, CamKey} from './three/Stage';
import {Selvam, POSES, blendPose} from './three/Selvam';
import {Shop, Street} from './three/Sets';
import {SHOTS, ShotId, shotLen} from './script';
import {TypeOn, UnreadCounter, ChatBubbles, Tags, BigType, SplitCompare, LightSweep, AgentFlow, OrdersPanel, EndCard, Chip, CutFlash} from './mg/Graphics';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const abs = (shot: ShotId, f: number) => SHOTS[shot][0] + f;
const PHONE: [number, number, number] = [0.35, 1.02, 0.63];

// 1. Dawn drone shot down to the shop.
export const Shot1: React.FC = () => {
  const cam: CamKey[] = [
    {f: 0, pos: [-2, 15, 24], target: [0, 3, -4], fov: 40},
    {f: shotLen('s1'), pos: [0, 4.2, 6.5], target: [0, 2.9, -4.7], fov: 32},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="dawn" focus={[0, 3, -4.7]} focal={0.01} bloom={0.8} shadowSize={22}>
        <Street sky="dawn" frame={abs('s1', useCurrentFrame())} />
      </Stage>
      <TypeOn text="கோயம்புத்தூர்" sub="COIMBATORE" top={330} />
    </AbsoluteFill>
  );
};

// 2. Snap zoom onto the buzzing phone.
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
        <Shop frame={useCurrentFrame()} time="day" showPhoneOnCounter phoneGlow={glow} clockHours={11} />
        <Selvam frame={abs('s2', f)} pose={POSES.idle} mood="stressed" look={[0.3, -0.6]} />
      </Stage>
      <UnreadCounter to={60} top={480} />
      <CutFlash len={4} />
    </AbsoluteFill>
  );
};

// 3. Selvam, overwhelmed, speaks.
export const Shot3: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [30, 46], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const pose = blendPose(POSES.phone, POSES.shrug, t);
  const cam: CamKey[] = [
    {f: 0, pos: [0.22, 1.64, 2.05], target: [0, 1.56, 0], fov: 30},
    {f: shotLen('s3'), pos: [0.12, 1.63, 1.6], target: [0, 1.58, 0], fov: 28},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="day" focus={[0, 1.6, 0.1]} focal={0.035} shake={1}>
        <Shop frame={useCurrentFrame()} time="day" clockHours={11.2} fanAngle={f * 0.35} />
        <Selvam frame={abs('s3', f)} pose={pose} mood="stressed" phone phoneGlow={0.8} look={t > 0.5 ? [0, 0] : [0.2, -0.8]} />
      </Stage>
      <ChatBubbles />
      <CutFlash len={3} />
    </AbsoluteFill>
  );
};

// 4. Over the shoulder: ledger, then a whip pan to the shelves.
export const Shot4: React.FC = () => {
  const f = useCurrentFrame();
  const cam: CamKey[] = [
    {f: 0, pos: [0.55, 1.95, -0.75], target: [-0.45, 1.03, 0.62], fov: 36},
    {f: 24, pos: [0.5, 1.9, -0.6], target: [-0.45, 1.03, 0.62], fov: 34},
    {f: 32, pos: [0.4, 1.8, 0.4], target: [-0.7, 1.5, -1.36], fov: 38},
    {f: shotLen('s4'), pos: [0.3, 1.75, 0.2], target: [-0.8, 1.45, -1.36], fov: 36},
  ];
  const blur = interpolate(f, [24, 28, 32], [0, 18, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: `blur(${blur}px)`}}>
        <Stage cam={cam} mood="day" focus={f < 28 ? [-0.45, 1.03, 0.62] : [-0.8, 1.5, -1.36]} focal={0.03} shake={0.8}>
          <Shop frame={useCurrentFrame()} time="day" clockHours={11.5} fanAngle={f * 0.35} />
          <Selvam frame={abs('s4', f)} pose={blendPose(POSES.idle, POSES.explain, 0.3)} mood="stressed" />
        </Stage>
      </AbsoluteFill>
      <Tags
        items={[
          {t: 'Rate?', x: 140, y: 700, d: 34},
          {t: 'Stock?', x: 560, y: 900, d: 40},
        ]}
      />
    </AbsoluteFill>
  );
};

// 5. Time-lapse: three hours pass.
export const Shot5: React.FC = () => {
  const f = useCurrentFrame();
  const L5 = shotLen('s5');
  const hours = interpolate(f, [0, L5 * 0.78], [11, 14 + 10 / 60], {...clamp, easing: Easing.inOut(Easing.quad)});
  const sad = interpolate(f, [L5 * 0.45, L5 * 0.78], [0, 1], clamp);
  const cam: CamKey[] = [
    {f: 0, pos: [1.6, 1.85, 2.6], target: [0.45, 1.95, -0.9], fov: 36},
    {f: L5, pos: [1.5, 1.85, 2.35], target: [0.45, 1.95, -0.9], fov: 35},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="afternoon" focus={[0.5, 2.2, -1.2]} focal={0.015} saturation={-0.2 * sad}>
        <Shop frame={useCurrentFrame()} time="afternoon" clockHours={hours} fanAngle={f * 0.9} shaft={0.6 + Math.sin(f / 12) * 0.3} />
        <Selvam frame={abs('s5', f)} pose={blendPose(POSES.phone, POSES.headInHands, sad)} mood="sad" phone={sad < 0.5} />
      </Stage>
      <BigType text="3 மணி நேரம்" sub="to send one quote" delay={18} top={330} />
    </AbsoluteFill>
  );
};

// 6. Across the road, the rival replies first.
export const Shot6: React.FC = () => {
  const cam: CamKey[] = [
    {f: 0, pos: [-8, 1.8, 1], target: [4, 2.2, 1], fov: 52},
    {f: shotLen('s6'), pos: [-6.8, 1.85, 1], target: [4, 2.2, 1], fov: 50},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="day" focus={[0, 2, 1]} focal={0.01} shadowSize={20}>
        <Street sky="day" frame={abs('s6', useCurrentFrame())} />
      </Stage>
      <SplitCompare />
      <CutFlash len={4} />
    </AbsoluteFill>
  );
};

// 7. Selvam's face falls; colour drains away.
export const Shot7: React.FC = () => {
  const f = useCurrentFrame();
  const desat = interpolate(f, [0, shotLen('s7') * 0.8], [0, -0.75], clamp);
  const cam: CamKey[] = [
    {f: 0, pos: [0.05, 1.67, 1.35], target: [0, 1.63, 0], fov: 26},
    {f: shotLen('s7'), pos: [0.02, 1.65, 0.98], target: [0, 1.63, 0], fov: 25},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="afternoon" focus={[0, 1.65, 0.15]} focal={0.045} saturation={desat}>
        <Shop frame={useCurrentFrame()} time="afternoon" clockHours={14.2} />
        <Selvam frame={abs('s7', f)} pose={blendPose(POSES.idle, POSES.shrug, 0.7)} mood="sad" look={[0, -0.2]} />
      </Stage>
    </AbsoluteFill>
  );
};

// 8. Beat drop transition.
export const Shot8: React.FC = () => (
  <AbsoluteFill style={{background: '#05070d'}}>
    <LightSweep text="இப்போ அதே கடை." />
  </AbsoluteFill>
);

// 3D glass cards fly in and settle around the phone (the "parts fly in" technique).
const FlyInPanels: React.FC<{f: number}> = ({f}) => {
  const cards = [
    {to: [-0.35, 1.45, 0.35], from: [-3, 2.5, 2], d: 8, c: '#4F7CFF'},
    {to: [0.95, 1.5, 0.3], from: [3, 2.8, 1.5], d: 34, c: '#7FE3FF'},
    {to: [-0.2, 1.85, 0.2], from: [-2, 4, -1], d: 60, c: '#5df2a0'},
    {to: [0.75, 1.9, 0.15], from: [2.5, 4, -1], d: 86, c: '#FFD84D'},
  ];
  return (
    <group>
      {cards.map((c, i) => {
        const t = interpolate(f, [c.d, c.d + 18], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
        const p = c.from.map((v, k) => v + (c.to[k] - v) * t) as [number, number, number];
        const bob = Math.sin((f + i * 20) / 18) * 0.015 * t;
        return (
          <group key={i} position={[p[0], p[1] + bob, p[2]]} rotation={[0, (1 - t) * 2.5 + (p[0] > 0.35 ? -0.35 : 0.35), (1 - t) * 1.2]}>
            <mesh>
              <planeGeometry args={[0.42, 0.24]} />
              <meshPhysicalMaterial color="#0d1630" transparent opacity={0.55 * t} roughness={0.1} clearcoat={1} side={2} />
            </mesh>
            <mesh position={[0, 0, 0.002]}>
              <planeGeometry args={[0.42, 0.012]} />
              <meshBasicMaterial color={c.c} toneMapped={false} transparent opacity={t} />
            </mesh>
            <mesh position={[-0.15, 0.03, 0.003]}>
              <circleGeometry args={[0.035, 20]} />
              <meshBasicMaterial color={c.c} toneMapped={false} transparent opacity={t} />
            </mesh>
            {[0.02, -0.03].map((y) => (
              <mesh key={y} position={[0.04, y, 0.003]}>
                <planeGeometry args={[0.22, 0.018]} />
                <meshBasicMaterial color="#cfd8ff" transparent opacity={0.8 * t} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};

// 9. 10:47 PM, the shop is closed, the agent replies on its own.
export const Shot9: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, shotLen('s9')], [-0.7, 0.55], clamp);
  const r = 0.95;
  const cam: CamKey[] = [{f: 0, pos: [PHONE[0] + Math.sin(a) * r, 1.42, PHONE[2] + Math.cos(a) * r], target: [PHONE[0], 1.05, PHONE[2]], fov: 34}];
  const glow = interpolate(f, [0, 6, 12], [0.1, 1.2, 0.9], clamp);
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="night" focus={PHONE} focal={0.04} bloom={1.2}>
        <Shop frame={useCurrentFrame()} time="night" showPhoneOnCounter phoneGlow={glow} clockHours={22 + 47 / 60} />
        <FlyInPanels f={f} />
      </Stage>
      <AgentFlow />
      <Chip text="10:47 PM" top={180} tone="dark" />
    </AbsoluteFill>
  );
};

// 10. Next morning: follow-ups sent, orders confirmed.
export const Shot10: React.FC = () => {
  const f = useCurrentFrame();
  const cam: CamKey[] = [
    {f: 0, pos: [0.95, 1.55, 1.7], target: PHONE, fov: 34},
    {f: shotLen('s10'), pos: [0.6, 1.35, 1.1], target: PHONE, fov: 30},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="day" focus={PHONE} focal={0.03}>
        <Shop frame={useCurrentFrame()} time="day" showPhoneOnCounter phoneGlow={0.7} clockHours={9 + f / 400} fanAngle={f * 0.4} />
        <Selvam frame={abs('s10', f)} pose={POSES.tea} mood="happy" tumbler talkOverride={false} />
      </Stage>
      <OrdersPanel />
      <Chip text="9:00 AM" top={150} tone="dark" />
      <CutFlash len={4} />
    </AbsoluteFill>
  );
};

// 11. Golden light: Selvam relaxed, talking to a customer face to face.
export const Shot11: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [70, 90], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cam: CamKey[] = [
    {f: 0, pos: [1.3, 2.7, 2.8], target: [0, 1.55, 0], fov: 32},
    {f: 70, pos: [0.95, 1.7, 2.1], target: [0, 1.58, 0], fov: 30},
    {f: shotLen('s11'), pos: [0.85, 1.66, 1.9], target: [0, 1.6, 0], fov: 29},
  ];
  return (
    <AbsoluteFill>
      <Stage cam={cam} mood="golden" focus={[0, 1.62, 0.1]} focal={0.035} bloom={0.9}>
        <Shop frame={useCurrentFrame()} time="golden" clockHours={16.5} shaft={1} fanAngle={f * 0.3} />
        <Selvam frame={abs('s11', f)} pose={blendPose(POSES.tea, POSES.explain, t)} mood="happy" tumbler={t < 0.5} look={[0.35, 0]} />
        {/* walk-in customer, back to camera */}
        <group position={[0.75, 0, 1.55]} rotation={[0, Math.PI + 0.35, 0]}>
          <Selvam frame={abs('s11', f) + 37} pose={POSES.idle} mood="happy" palette={{shirt: '#3a6ea5', shirtLine: '#24476e', shirtShade: '#2f5c8c', veshti: '#2b2f3a', grey: '#15100c', checked: 0}} glasses={false} moustache={false} talkOverride={false} />
        </group>
      </Stage>
    </AbsoluteFill>
  );
};

// 12. Pull back over the street at dusk, then the end card.
export const Shot12: React.FC = () => {
  const f = useCurrentFrame();
  const cam: CamKey[] = [
    {f: 0, pos: [0, 2.2, 3.2], target: [0, 2.6, -4.7], fov: 34},
    {f: 80, pos: [0, 9, 18], target: [0, 2.6, -4.7], fov: 38},
  ];
  const endO = interpolate(f, [60, 72], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 75 && (
        <Stage cam={cam} mood="dusk" focus={[0, 2.6, -4.7]} focal={0.008} bloom={1.2} shadowSize={24}>
          <Street lit sky="dusk" frame={abs('s12', f)} />
        </Stage>
      )}
      <AbsoluteFill style={{opacity: endO}}>
        <EndCardFrom from={60} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const EndCardFrom: React.FC<{from: number}> = ({from}) => (
  <Sequence from={from} layout="none">
    <EndCard />
  </Sequence>
);
