// Procedural textures drawn into canvases: no image files, same result every render.
import * as THREE from 'three';

const cache = new Map<string, THREE.CanvasTexture>();

export const rand = (seed: number) => {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

const make = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void, repeat: [number, number] = [1, 1], color = true) => {
  const k = `${key}|${repeat.join('x')}`;
  const hit = cache.get(k);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  draw(g, rand(key.length * 7919 + w));
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  cache.set(k, t);
  return t;
};

const speckle = (g: CanvasRenderingContext2D, r: () => number, w: number, h: number, n: number, alpha: number, dark = true) => {
  for (let i = 0; i < n; i++) {
    const v = dark ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${r() * alpha})`;
    const s = 1 + r() * 3;
    g.fillRect(r() * w, r() * h, s, s);
  }
};

const blotches = (g: CanvasRenderingContext2D, r: () => number, w: number, h: number, n: number, rgb: string, alpha: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * w;
    const y = r() * h;
    const rad = 20 + r() * 120;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, `rgba(${rgb},${alpha * r()})`);
    grd.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grd;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
};

// Red oxide floor tiles with grout and wear.
export const floorTex = (repeat: [number, number] = [4, 5]) =>
  make('floor', 512, 512, (g, r) => {
    g.fillStyle = '#8e3b2a';
    g.fillRect(0, 0, 512, 512);
    blotches(g, r, 512, 512, 40, '60,20,12', 0.35);
    blotches(g, r, 512, 512, 25, '190,110,80', 0.18);
    speckle(g, r, 512, 512, 3000, 0.25);
    g.strokeStyle = 'rgba(40,15,10,0.55)';
    g.lineWidth = 4;
    for (let i = 0; i <= 2; i++) {
      g.beginPath();
      g.moveTo(i * 256, 0);
      g.lineTo(i * 256, 512);
      g.stroke();
      g.beginPath();
      g.moveTo(0, i * 256);
      g.lineTo(512, i * 256);
      g.stroke();
    }
  }, repeat);

// Lime-washed plaster with damp stains near the bottom.
export const plasterTex = (base: string, repeat: [number, number] = [2, 1], key = 'plaster') =>
  make(key + base, 512, 512, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 512);
    blotches(g, r, 512, 512, 60, '120,100,70', 0.12);
    blotches(g, r, 512, 512, 30, '255,255,240', 0.15);
    speckle(g, r, 512, 512, 4000, 0.12);
    const grd = g.createLinearGradient(0, 380, 0, 512);
    grd.addColorStop(0, 'rgba(70,55,35,0)');
    grd.addColorStop(1, 'rgba(70,55,35,0.35)');
    g.fillStyle = grd;
    g.fillRect(0, 380, 512, 132);
  }, repeat);

// Glossy painted dado with chips.
export const paintTex = (base: string, repeat: [number, number] = [3, 1]) =>
  make('paint' + base, 512, 256, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 256);
    blotches(g, r, 512, 256, 30, '0,0,0', 0.12);
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(220,210,190,${0.3 + r() * 0.4})`;
      g.beginPath();
      g.ellipse(r() * 512, r() * 256, 1 + r() * 5, 1 + r() * 3, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,0.18)';
    g.fillRect(0, 0, 512, 6);
  }, repeat);

// Wood grain.
export const woodTex = (base = '#6b4226', repeat: [number, number] = [2, 1]) =>
  make('wood' + base, 512, 512, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 140; i++) {
      const y = r() * 512;
      g.strokeStyle = `rgba(${r() > 0.5 ? '30,15,5' : '160,110,70'},${0.08 + r() * 0.16})`;
      g.lineWidth = 1 + r() * 3;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 60 + i) * 4 + (r() - 0.5) * 3);
      g.stroke();
    }
    speckle(g, r, 512, 512, 800, 0.15);
  }, repeat);

// Fine check shirt fabric.
export const checkTex = (base: string, line: string, repeat: [number, number] = [3, 3]) =>
  make('check' + base + line, 256, 256, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = line;
    for (let i = 0; i < 256; i += 32) {
      g.globalAlpha = 0.35;
      g.fillRect(i, 0, 3, 256);
      g.fillRect(0, i, 256, 3);
      g.globalAlpha = 0.15;
      g.fillRect(i + 12, 0, 1, 256);
      g.fillRect(0, i + 12, 256, 1);
    }
    g.globalAlpha = 1;
    // woven noise
    for (let i = 0; i < 5000; i++) {
      g.fillStyle = `rgba(0,0,0,${r() * 0.06})`;
      g.fillRect(r() * 256, r() * 256, 1, 2);
    }
  }, repeat);

// Cotton veshti with soft fold shading and a zari border at the bottom.
export const veshtiTex = () =>
  make('veshti', 512, 512, (g, r) => {
    g.fillStyle = '#f4f0e6';
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 18; i++) {
      const x = r() * 512;
      const w = 10 + r() * 40;
      const grd = g.createLinearGradient(x - w, 0, x + w, 0);
      grd.addColorStop(0, 'rgba(120,110,90,0)');
      grd.addColorStop(0.5, `rgba(120,110,90,${0.06 + r() * 0.08})`);
      grd.addColorStop(1, 'rgba(120,110,90,0)');
      g.fillStyle = grd;
      g.fillRect(x - w, 0, w * 2, 512);
    }
    for (let i = 0; i < 4000; i++) {
      g.fillStyle = `rgba(0,0,0,${r() * 0.035})`;
      g.fillRect(r() * 512, r() * 512, 2, 1);
    }
    // border at the bottom of the cylinder (v = 0 is the bottom)
    g.fillStyle = '#7a1f2b';
    g.fillRect(0, 470, 512, 30);
    g.fillStyle = '#d4a84a';
    g.fillRect(0, 474, 512, 4);
    g.fillRect(0, 492, 512, 3);
  });

// Skin micro variation for roughness.
export const skinRough = () =>
  make('skinr', 256, 256, (g, r) => {
    g.fillStyle = '#8c8c8c';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6000; i++) {
      const v = Math.floor(110 + r() * 60);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(r() * 256, r() * 256, 1, 1);
    }
  }, [3, 3], false);

// Hair strands, used as a bump/roughness-like colour map.
export const hairTex = () =>
  make('hair', 256, 256, (g, r) => {
    g.fillStyle = '#15100c';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      g.strokeStyle = `rgba(${r() > 0.85 ? '150,145,140' : '60,48,40'},${0.25 + r() * 0.4})`;
      g.lineWidth = 0.8;
      const x = r() * 256;
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + 8, 80, x - 8, 170, x + 4, 256);
      g.stroke();
    }
  }, [2, 1]);

// Gradient sky with soft clouds for a sky dome.
export const skyTex = (top: string, horizon: string, clouds: number, key: string) =>
  make('sky' + key, 1024, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, top);
    grd.addColorStop(0.62, horizon);
    grd.addColorStop(1, horizon);
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < clouds; i++) {
      const x = r() * 1024;
      const y = 120 + r() * 170;
      for (let j = 0; j < 7; j++) {
        const rx = 30 + r() * 70;
        const cg = g.createRadialGradient(x + j * 22, y + (r() - 0.5) * 12, 0, x + j * 22, y, rx);
        cg.addColorStop(0, 'rgba(255,255,255,0.33)');
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = cg;
        g.fillRect(x + j * 22 - rx, y - rx, rx * 2, rx * 2);
      }
    }
  });

// Painted building facade with weathering streaks.
export const facadeTex = (base: string) =>
  make('facade' + base, 256, 256, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 256);
    blotches(g, r, 256, 256, 25, '0,0,0', 0.12);
    for (let i = 0; i < 14; i++) {
      const x = r() * 256;
      const grd = g.createLinearGradient(0, 0, 0, 120 + r() * 120);
      grd.addColorStop(0, 'rgba(40,35,30,0.22)');
      grd.addColorStop(1, 'rgba(40,35,30,0)');
      g.fillStyle = grd;
      g.fillRect(x, 0, 2 + r() * 6, 256);
    }
    speckle(g, r, 256, 256, 1500, 0.15);
  }, [1, 1]);

// Cardboard box with a printed label.
export const boxTex = (label: string, base = '#c9a46a') =>
  make('box' + label + base, 256, 256, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 256);
    speckle(g, r, 256, 256, 1200, 0.15);
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.fillRect(40, 80, 176, 90);
    g.fillStyle = '#1f3b73';
    g.font = '800 34px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText(label, 128, 128);
    g.font = '600 20px Inter, Arial, sans-serif';
    g.fillStyle = '#444';
    g.fillText('ISI  •  1 PC', 128, 156);
    g.strokeStyle = 'rgba(120,80,30,0.6)';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(0, 30);
    g.lineTo(256, 30);
    g.stroke();
  });
