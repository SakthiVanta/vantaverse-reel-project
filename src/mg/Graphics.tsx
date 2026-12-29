// Motion graphics layers drawn over the 3D shots.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing, Img, staticFile} from 'remotion';
import {BRAND, LINES, captionWords} from '../script';

export const FONT = '"Inter", "Noto Sans Tamil", system-ui, sans-serif';

const pop = (frame: number, fps: number, delay = 0, damping = 12) => spring({frame: frame - delay, fps, config: {damping, mass: 0.6, stiffness: 160}});

// ---------- Captions: Tamil, word by word, key word highlighted ----------
export const Captions: React.FC<{absFrom: number}> = ({absFrom}) => {
  const frame = useCurrentFrame() + absFrom; // absolute frame
  const line = LINES.find((l) => frame >= l.from - 2 && frame < l.to + 6);
  if (!line) return null;
  const words = captionWords(line);
  // Show the current group of up to 4 words.
  const idx = Math.max(0, words.findIndex((w) => frame >= w.from && frame < w.to));
  const cur = frame >= line.to ? words.length - 1 : idx;
  const groupStart = Math.floor(cur / 4) * 4;
  const group = words.slice(groupStart, groupStart + 4);
  const groupFrame = frame - group[0].from;
  const enter = interpolate(groupFrame, [0, 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [line.to, line.to + 6], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 360, opacity: fadeOut}}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 62,
          lineHeight: 1.25,
          color: 'white',
          textAlign: 'center',
          maxWidth: 900,
          padding: '18px 34px',
          borderRadius: 22,
          background: 'rgba(10,12,18,0.72)',
          backdropFilter: 'blur(6px)',
          transform: `translateY(${(1 - enter) * 24}px) scale(${0.96 + enter * 0.04})`,
          boxShadow: '0 18px 50px rgba(0,0,0,0.35)',
        }}
      >
        {group.map((w, i) => {
          const active = groupStart + i === cur && frame < line.to;
          const shown = frame >= w.from - 1;
          return (
            <span key={i} style={{color: active ? BRAND.highlight : 'white', opacity: shown ? 1 : 0.25, marginRight: 14, display: 'inline-block', transform: active ? 'scale(1.06)' : 'none'}}>
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Small chip, e.g. a time stamp ----------
export const Chip: React.FC<{text: string; icon?: string; delay?: number; top?: number; tone?: 'dark' | 'red' | 'accent' | 'light'}> = ({text, icon, delay = 0, top = 1180, tone = 'dark'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(frame, fps, delay);
  const bg = {dark: 'rgba(14,18,30,0.85)', red: '#c62828', accent: BRAND.accent, light: 'rgba(255,255,255,0.95)'}[tone];
  const fg = tone === 'light' ? '#c62828' : 'white';
  return (
    <AbsoluteFill style={{alignItems: 'center', top}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: fg, background: bg, padding: '14px 30px', borderRadius: 999, transform: `scale(${s})`, display: 'flex', gap: 14, alignItems: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}}>
        {icon && <span>{icon}</span>}
        {text}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Title type-on ----------
export const TypeOn: React.FC<{text: string; sub?: string; top?: number}> = ({text, sub, top = 300}) => {
  const frame = useCurrentFrame();
  const chars = [...text];
  const n = Math.floor(interpolate(frame, [4, 4 + chars.length * 1.6], [0, chars.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const subO = interpolate(frame, [20, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center', top}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 112, color: 'white', letterSpacing: 2, textShadow: '0 8px 40px rgba(0,0,0,0.45)'}}>{chars.slice(0, n).join('')}</div>
      {sub && <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: BRAND.highlight, opacity: subO, marginTop: 6, letterSpacing: 6}}>{sub}</div>}
    </AbsoluteFill>
  );
};

// ---------- Unread counter ----------
export const UnreadCounter: React.FC<{to: number; top?: number}> = ({to, top = 520}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = Math.round(interpolate(frame, [0, 24], [1, to], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
  const bump = 1 + Math.max(0, Math.sin(frame * 1.4)) * 0.06 * (frame < 24 ? 1 : 0);
  const s = pop(frame, fps, 0, 10);
  return (
    <AbsoluteFill style={{alignItems: 'center', top}}>
      <div style={{transform: `scale(${s * bump})`, display: 'flex', alignItems: 'center', gap: 26, background: 'rgba(14,18,30,0.86)', padding: '26px 44px', borderRadius: 36, boxShadow: '0 20px 60px rgba(0,0,0,0.45)'}}>
        <div style={{width: 92, height: 92, borderRadius: 24, background: '#25D366', display: 'grid', placeItems: 'center'}}><svg width="56" height="56" viewBox="0 0 24 24" fill="white"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg></div>
        <div>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 120, color: 'white', lineHeight: 1}}>{n}</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: '#b9c3d6'}}>unread enquiries</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Chat bubbles flying around Selvam ----------
const BUBBLES = [
  {t: 'Rate enna anna?', x: 120, y: 520, d: 0, blur: 0},
  {t: 'Stock irukka?', x: 610, y: 600, d: 6, blur: 2},
  {t: '1HP motor price?', x: 90, y: 760, d: 12, blur: 3},
  {t: 'Quote anuppunga', x: 640, y: 820, d: 18, blur: 0},
  {t: 'Delivery eppo?', x: 160, y: 980, d: 26, blur: 4},
  {t: 'Anna reply pls 🙏', x: 600, y: 1040, d: 34, blur: 1},
  {t: 'Hello??', x: 380, y: 440, d: 44, blur: 5},
];
export const ChatBubbles: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      {BUBBLES.map((b, i) => {
        const s = pop(frame, fps, b.d, 11);
        const drift = Math.sin((frame + i * 20) / 18) * 8;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: b.x,
              top: b.y + drift,
              transform: `scale(${s})`,
              filter: `blur(${b.blur}px)`,
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 38,
              color: '#0b1a12',
              background: '#dcf8c6',
              padding: '14px 24px',
              borderRadius: '26px 26px 26px 6px',
              boxShadow: '0 10px 28px rgba(0,0,0,0.28)',
              whiteSpace: 'nowrap',
            }}
          >
            {b.t}
            <span style={{fontSize: 22, color: '#5d7a66', marginLeft: 12}}>✓✓</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Pop tags on shelf items ----------
export const Tags: React.FC<{items: {t: string; x: number; y: number; d: number}[]}> = ({items}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      {items.map((it, i) => {
        const s = pop(frame, fps, it.d, 9);
        return (
          <div key={i} style={{position: 'absolute', left: it.x, top: it.y, transform: `scale(${s}) rotate(${(i % 2 ? 1 : -1) * 4}deg)`, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#111', background: BRAND.highlight, padding: '10px 26px', borderRadius: 16, boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
            {it.t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Big kinetic type ----------
export const BigType: React.FC<{text: string; sub?: string; delay?: number; color?: string; top?: number}> = ({text, sub, delay = 0, color = 'white', top = 360}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(frame, fps, delay, 9);
  const shake = frame - delay < 8 ? Math.sin(frame * 3) * (8 - (frame - delay)) : 0;
  return (
    <AbsoluteFill style={{alignItems: 'center', top}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 150, color, transform: `scale(${s}) translateX(${shake}px)`, textShadow: '0 10px 50px rgba(0,0,0,0.6)', textAlign: 'center', lineHeight: 1.05}}>{text}</div>
      {sub && <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 44, color: '#ffd9b0', opacity: s, marginTop: 10}}>{sub}</div>}
    </AbsoluteFill>
  );
};

// ---------- Split screen comparison ----------
export const SplitCompare: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = pop(frame, fps, 2);
  const b = pop(frame, fps, 10);
  const tick = pop(frame, fps, 30, 8);
  const card = (title: string, time: string, good: boolean, s: number) => (
    <div style={{transform: `scale(${s})`, background: 'rgba(255,255,255,0.95)', borderRadius: 28, padding: '26px 30px', width: 420, boxShadow: '0 18px 50px rgba(0,0,0,0.35)', fontFamily: FONT}}>
      <div style={{fontWeight: 800, fontSize: 34, color: '#333'}}>{title}</div>
      <div style={{fontWeight: 900, fontSize: 64, color: good ? '#1b8a4b' : '#c62828', marginTop: 6}}>{time}</div>
      <div style={{fontWeight: 700, fontSize: 28, color: '#666'}}>to reply</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 539, top: 0, bottom: 0, width: 3, background: 'rgba(255,255,255,0.7)'}} />
      <div style={{position: 'absolute', top: 420, left: 50}}>{card('Selvam Pump Spares', '3 hrs', false, a)}</div>
      <div style={{position: 'absolute', top: 420, right: 50}}>{card('Kumar Motors', '2 min', true, b)}</div>
      <div style={{position: 'absolute', top: 760, right: 90, transform: `scale(${tick})`, background: '#1b8a4b', color: 'white', fontFamily: FONT, fontWeight: 900, fontSize: 44, padding: '16px 30px', borderRadius: 999}}>Order confirmed ✓</div>
    </AbsoluteFill>
  );
};

// ---------- Transition: light sweep and accent line ----------
export const LightSweep: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [0, 14], [-1200, 1400], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const line = interpolate(frame, [16, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const textO = interpolate(frame, [22, 32], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const textY = interpolate(frame, [22, 36], [40, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const bgO = interpolate(frame, [6, 14, 70, 90], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#05070d', opacity: bgO}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, left: sweep, width: 500, background: `linear-gradient(90deg, transparent, ${BRAND.accentGlow}, white, ${BRAND.accentGlow}, transparent)`, transform: 'skewX(-18deg)', filter: 'blur(14px)', opacity: 0.9}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: bgO}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 96, color: 'white', opacity: textO, transform: `translateY(${textY}px)`}}>{text}</div>
        <div style={{height: 8, width: 700 * line, marginTop: 34, borderRadius: 8, background: `linear-gradient(90deg, ${BRAND.accent}, ${BRAND.accentGlow})`, boxShadow: `0 0 40px ${BRAND.accentGlow}`}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- The AI agent's flow, built step by step ----------
const STEPS = [
  {t: 'New message', s: '"1HP motor rate?"', icon: '1'},
  {t: 'Stock checked', s: '4 in stock', icon: '2'},
  {t: 'Rate added', s: 'from your price list', icon: '3'},
  {t: 'Quote sent', s: 'PDF on WhatsApp', icon: '4'},
];
export const AgentFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const secs = Math.min(40, Math.round(interpolate(frame, [10, 120], [0, 40], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  return (
    <AbsoluteFill style={{alignItems: 'center', top: 300}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: BRAND.accentGlow, letterSpacing: 6, marginBottom: 22}}>VANTAVERSE AI AGENT</div>
      {STEPS.map((st, i) => {
        const d = 8 + i * 26;
        const s = pop(frame, fps, d, 12);
        const done = frame > d + 14;
        const lineH = interpolate(frame, [d + 10, d + 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{transform: `scale(${s})`, opacity: s, display: 'flex', alignItems: 'center', gap: 24, width: 760, padding: '22px 30px', borderRadius: 26, background: 'rgba(16,24,48,0.72)', border: `2px solid ${done ? BRAND.accentGlow : 'rgba(127,227,255,0.35)'}`, boxShadow: done ? `0 0 40px rgba(79,124,255,0.55)` : 'none', backdropFilter: 'blur(8px)'}}>
              <div style={{width: 76, height: 76, borderRadius: 20, background: BRAND.accent, display: 'grid', placeItems: 'center', fontSize: 42, color: 'white', fontFamily: FONT, fontWeight: 900}}>{st.icon}</div>
              <div style={{flex: 1, fontFamily: FONT}}>
                <div style={{fontWeight: 800, fontSize: 42, color: 'white'}}>{st.t}</div>
                <div style={{fontWeight: 600, fontSize: 30, color: '#b9c9ff'}}>{st.s}</div>
              </div>
              <div style={{fontSize: 48, color: '#5df2a0', opacity: done ? 1 : 0, transform: `scale(${done ? 1 : 0.4})`}}>✓</div>
            </div>
            {i < STEPS.length - 1 && <div style={{width: 6, height: 40 * lineH, background: `linear-gradient(${BRAND.accentGlow}, ${BRAND.accent})`, margin: '4px 0', borderRadius: 3}} />}
            {i < STEPS.length - 1 && lineH < 1 && <div style={{height: 40 * (1 - lineH) + 8}} />}
          </div>
        );
      })}
      <div style={{marginTop: 30, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: 'white', background: 'rgba(0,0,0,0.5)', padding: '12px 36px', borderRadius: 999}}>
        00:{String(secs).padStart(2, '0')} sec
      </div>
    </AbsoluteFill>
  );
};

// ---------- Morning: follow-up and orders ----------
export const OrdersPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rows = [
    {n: 'Ravi, Tiruppur', i: '1HP motor ×2', a: '₹14,800'},
    {n: 'Lakshmi Agro', i: 'PVC pipes ×40', a: '₹9,200'},
    {n: 'Arun Farms', i: 'Submersible pump', a: '₹21,500'},
    {n: 'KGM Textiles', i: 'Valves ×12', a: '₹6,300'},
    {n: 'Sri Ganesh', i: 'Starter panel', a: '₹4,900'},
  ];
  const count = Math.round(interpolate(frame, [20, 90], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const follow = pop(frame, fps, 0);
  return (
    <AbsoluteFill style={{alignItems: 'center', top: 250}}>
      <div style={{transform: `scale(${follow})`, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: '#0b1a12', background: '#dcf8c6', padding: '18px 28px', borderRadius: 26, marginBottom: 26, boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}}>
        Auto follow-up, 9:00 AM: "Quote pidichudha? Order confirm pannalama?"
      </div>
      <div style={{width: 860, background: 'rgba(255,255,255,0.95)', borderRadius: 30, padding: 26, boxShadow: '0 20px 60px rgba(0,0,0,0.4)', fontFamily: FONT}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
          <div style={{fontWeight: 900, fontSize: 40, color: '#111'}}>Orders confirmed</div>
          <div style={{fontWeight: 900, fontSize: 64, color: '#1b8a4b'}}>{count}</div>
        </div>
        {rows.map((r, i) => {
          const d = 20 + i * 14;
          const x = interpolate(frame, [d, d + 10], [80, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
          const o = interpolate(frame, [d, d + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 4px', borderTop: '2px solid #eee', opacity: o, transform: `translateX(${x}px)`, fontSize: 32}}>
              <span style={{fontWeight: 800, color: '#222', width: 290}}>{r.n}</span>
              <span style={{color: '#666', flex: 1}}>{r.i}</span>
              <span style={{fontWeight: 800, color: '#1b8a4b'}}>{r.a}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- End card ----------
export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bg = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const logo = pop(frame, fps, 10, 14);
  const tag = interpolate(frame, [26, 38], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const dm = pop(frame, fps, 44, 9);
  const pulse = 1 + Math.max(0, Math.sin((frame - 60) / 6)) * 0.04 * (frame > 60 ? 1 : 0);
  const glow = interpolate(frame, [10, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: bg, background: `radial-gradient(circle at 50% 42%, rgba(79,124,255,${0.35 * glow}) 0%, #05070d 55%)`, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `scale(${logo})`, textAlign: 'center'}}>
        {BRAND.hasLogoFile ? (
          <Img src={staticFile('logo.png')} style={{width: 620}} />
        ) : (
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 120, letterSpacing: 10, color: 'white'}}>
            VANTA<span style={{color: BRAND.accentGlow}}>VERSE</span>
          </div>
        )}
        <div style={{height: 6, width: 560 * glow, margin: '22px auto 0', borderRadius: 6, background: `linear-gradient(90deg, ${BRAND.accent}, ${BRAND.accentGlow})`, boxShadow: `0 0 30px ${BRAND.accentGlow}`}} />
      </div>
      <div style={{opacity: tag, fontFamily: FONT, fontWeight: 700, fontSize: 48, color: '#cfd8ff', marginTop: 34}}>{BRAND.tagline}</div>
      <div style={{transform: `scale(${dm * pulse})`, marginTop: 90, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#0b0f1a', background: `linear-gradient(90deg, ${BRAND.highlight}, #ffe98a)`, padding: '26px 60px', borderRadius: 999, boxShadow: '0 20px 60px rgba(255,216,77,0.35)'}}>
        DM பண்ணுங்க →
      </div>
      <div style={{opacity: tag, fontFamily: FONT, fontWeight: 700, fontSize: 42, color: 'white', marginTop: 50, letterSpacing: 2}}>{BRAND.url}</div>
    </AbsoluteFill>
  );
};

// ---------- Always-on brand mark ----------
export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', top: 120, left: 60, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: 'rgba(255,255,255,0.8)', letterSpacing: 3, textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}>
    VANTA<span style={{color: BRAND.accentGlow}}>VERSE</span>
  </div>
);

// ---------- Cut flash for fast-paced edits ----------
export const CutFlash: React.FC<{len?: number; color?: string}> = ({len = 5, color = 'white'}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, len], [0.55, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};
