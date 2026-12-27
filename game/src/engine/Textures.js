import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, repeatX = 1, repeatY = 1, isSRGB = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class ProceduralTextures {
  constructor() {
    this.cache = new Map();
  }

  get(name, repeatX = 1, repeatY = 1) {
    const key = `${name}:${repeatX}:${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    let base;
    if (!this.cache.has(`__base_${name}`)) {
      base = this._buildBase(name);
      this.cache.set(`__base_${name}`, base);
    } else {
      base = this.cache.get(`__base_${name}`);
    }

    if (repeatX === 1 && repeatY === 1) return base;
    const clone = base.clone();
    clone.wrapS = THREE.RepeatWrapping;
    clone.wrapT = THREE.RepeatWrapping;
    clone.repeat.set(repeatX, repeatY);
    clone.needsUpdate = true;
    this.cache.set(key, clone);
    return clone;
  }

  _buildBase(name) {
    switch (name) {
      case 'bark':
        return this._bark();
      case 'barkBump':
        return this._barkBump();
      case 'birchBark':
        return this._birchBark();
      case 'pineNeedles':
        return this._pineNeedles();
      case 'terrainDetail':
        return this._terrainDetail();
      case 'rock':
        return this._rock();
      case 'rockBump':
        return this._rockBump();
      case 'caveWall':
        return this._caveWall();
      case 'airplaneMetal':
        return this._airplaneMetal();
      case 'suitcase':
        return this._suitcase();
      case 'woodPlank':
        return this._woodPlank();
      case 'logEnd':
        return this._logEnd();
      case 'cannibalSkin':
        return this._cannibalSkin();
      case 'leaf':
        return this._leaf();
      case 'waterNormal':
        return this._waterNormal();
      default:
        return this._terrainDetail();
    }
  }

  _bark() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(101);
    ctx.fillStyle = '#3b291d';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 160; i++) {
      const x = rnd() * 256;
      const w = 2 + rnd() * 8;
      const shade = Math.floor(38 + rnd() * 44);
      ctx.fillStyle = `rgb(${shade + 18}, ${shade}, ${Math.floor(shade * 0.62)})`;
      ctx.fillRect(x, 0, w, 256);
    }
    for (let i = 0; i < 240; i++) {
      const x = rnd() * 256;
      const y = rnd() * 256;
      const h = 14 + rnd() * 46;
      ctx.fillStyle = rnd() > 0.35 ? 'rgba(20,12,8,0.55)' : 'rgba(92,70,48,0.28)';
      ctx.fillRect(x, y, 1 + rnd() * 3, h);
    }
    return toTex(c, 1, 2, true);
  }

  _barkBump() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(102);
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 120; i++) {
      const x = rnd() * 128;
      const v = Math.floor(60 + rnd() * 140);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, 0, 1 + rnd() * 4, 128);
    }
    return toTex(c, 1, 2, false);
  }

  _birchBark() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(103);
    ctx.fillStyle = '#d4d0c5';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 110; i++) {
      const x = rnd() * 256;
      const y = rnd() * 256;
      const w = 10 + rnd() * 34;
      const h = 2 + rnd() * 6;
      ctx.fillStyle = rnd() > 0.25 ? 'rgba(42,38,34,0.8)' : 'rgba(96,86,74,0.45)';
      ctx.fillRect(x, y, w, h);
    }
    return toTex(c, 1, 2, true);
  }

  _pineNeedles() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(104);
    ctx.fillStyle = '#335935';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const x = rnd() * 256;
      const y = rnd() * 256;
      const ang = rnd() * Math.PI * 2;
      const len = 8 + rnd() * 16;
      const g = Math.floor(78 + rnd() * 64);
      ctx.strokeStyle = `rgb(${Math.floor(g * 0.56)}, ${g}, ${Math.floor(g * 0.48)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    return toTex(c, 2, 2, true);
  }

  _terrainDetail() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(105);
    ctx.fillStyle = '#d8d8d2';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1600; i++) {
      const x = rnd() * 256;
      const y = rnd() * 256;
      const r = 1 + rnd() * 4.5;
      const v = Math.floor(175 + rnd() * 75);
      ctx.fillStyle = `rgba(${v},${v},${v - 8},0.35)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 320; i++) {
      const x = rnd() * 256;
      const y = rnd() * 256;
      ctx.strokeStyle = rnd() > 0.5 ? 'rgba(92,82,66,0.28)' : 'rgba(255,250,235,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rnd() - 0.5) * 9, y + (rnd() - 0.5) * 9);
      ctx.stroke();
    }
    return toTex(c, 26, 26, true);
  }

  _rock() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(106);
    ctx.fillStyle = '#5c5f5a';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      const x = rnd() * 256;
      const y = rnd() * 256;
      const r = 4 + rnd() * 18;
      const v = Math.floor(65 + rnd() * 75);
      const moss = rnd() > 0.84 ? 14 : 0;
      ctx.fillStyle = `rgba(${v - moss / 2}, ${v + moss}, ${v - 4}, 0.25)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(24,26,24,0.45)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 28; i++) {
      let x = rnd() * 256;
      let y = rnd() * 256;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        x += (rnd() - 0.5) * 32;
        y += (rnd() - 0.5) * 32;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    return toTex(c, 2, 2, true);
  }

  _rockBump() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(107);
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 260; i++) {
      const v = Math.floor(40 + rnd() * 170);
      ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
      ctx.beginPath();
      ctx.arc(rnd() * 128, rnd() * 128, 2 + rnd() * 12, 0, Math.PI * 2);
      ctx.fill();
    }
    return toTex(c, 2, 2, false);
  }

  _caveWall() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(108);
    ctx.fillStyle = '#242322';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 480; i++) {
      const v = Math.floor(22 + rnd() * 44);
      ctx.fillStyle = `rgba(${v + 4},${v + 2},${v},0.32)`;
      ctx.beginPath();
      ctx.arc(rnd() * 256, rnd() * 256, 4 + rnd() * 22, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 45; i++) {
      ctx.strokeStyle = 'rgba(10,10,10,0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const x = rnd() * 256;
      const y = rnd() * 256;
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rnd() - 0.5) * 44, y + (rnd() - 0.5) * 44);
      ctx.stroke();
    }
    return toTex(c, 3, 2, true);
  }

  _airplaneMetal() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(109);
    ctx.fillStyle = '#cfd3d4';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle dirt / scorch gradient
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, 'rgba(60,64,66,0.18)');
    grad.addColorStop(0.55, 'rgba(220,224,225,0.0)');
    grad.addColorStop(1, 'rgba(58,48,38,0.48)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Airline red stripe
    ctx.fillStyle = '#9e2822';
    ctx.fillRect(0, 128, 256, 22);
    ctx.fillStyle = '#1f2b38';
    ctx.fillRect(0, 152, 256, 6);

    // Panel seams & rivets
    ctx.strokeStyle = 'rgba(70,74,78,0.45)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 0; y < 256; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    // Scratches
    for (let i = 0; i < 65; i++) {
      ctx.strokeStyle = `rgba(38,34,30,${0.12 + rnd() * 0.25})`;
      ctx.beginPath();
      const x = rnd() * 256;
      const y = rnd() * 256;
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rnd() - 0.5) * 40, y + (rnd() - 0.5) * 8);
      ctx.stroke();
    }
    return toTex(c, 2, 1, true);
  }

  _suitcase() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(110);
    ctx.fillStyle = '#b4b9be';
    ctx.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 8) {
      ctx.fillStyle = y % 16 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.16)';
      ctx.fillRect(0, y, 128, 3);
    }
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.12})`;
      ctx.fillRect(rnd() * 128, rnd() * 128, 4, 2);
    }
    return toTex(c, 1, 1, true);
  }

  _woodPlank() {
    const c = makeCanvas(256, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(111);
    ctx.fillStyle = '#6c4b30';
    ctx.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 120; i++) {
      const y = rnd() * 128;
      const h = 1 + rnd() * 3.5;
      const d = Math.floor(rnd() * 34 - 16);
      ctx.fillStyle = `rgb(${108 + d}, ${75 + d}, ${48 + Math.floor(d * 0.7)})`;
      ctx.fillRect(0, y, 256, h);
    }
    for (let y = 32; y < 128; y += 32) {
      ctx.fillStyle = 'rgba(24,14,8,0.5)';
      ctx.fillRect(0, y, 256, 2);
    }
    return toTex(c, 1, 1, true);
  }

  _logEnd() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#9e7448';
    ctx.fillRect(0, 0, 128, 128);
    const cx = 64, cy = 64;
    for (let r = 60; r > 4; r -= 5) {
      ctx.strokeStyle = r % 10 === 0 ? '#74502d' : '#b78c5d';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#382518';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, 61, 0, Math.PI * 2);
    ctx.stroke();
    return toTex(c, 1, 1, true);
  }

  _cannibalSkin() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(112);
    ctx.fillStyle = '#a99e90';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(65,58,50,0.2)' : 'rgba(205,195,180,0.18)';
      ctx.beginPath();
      ctx.arc(rnd() * 128, rnd() * 128, 3 + rnd() * 10, 0, Math.PI * 2);
      ctx.fill();
    }
    // Red & white tribal war paint stripes
    ctx.fillStyle = 'rgba(138,24,20,0.75)';
    ctx.fillRect(0, 26, 128, 10);
    ctx.fillRect(0, 52, 128, 7);
    ctx.fillStyle = 'rgba(232,226,214,0.68)';
    ctx.fillRect(0, 39, 128, 6);
    ctx.fillRect(0, 68, 128, 5);
    return toTex(c, 1, 1, true);
  }

  _leaf() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(113);
    ctx.fillStyle = '#2d4b26';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 160; i++) {
      const x = rnd() * 128;
      const y = rnd() * 128;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rnd() * Math.PI * 2);
      const g = Math.floor(55 + rnd() * 52);
      ctx.fillStyle = `rgb(${Math.floor(g * 0.56)}, ${g}, ${Math.floor(g * 0.36)})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    return toTex(c, 2, 2, true);
  }

  _waterNormal() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(114);
    ctx.fillStyle = '#8080ff';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 180; i++) {
      const x = rnd() * 128;
      const y = rnd() * 128;
      const w = 10 + rnd() * 24;
      const v = Math.floor(110 + rnd() * 45);
      ctx.fillStyle = `rgba(${v},${v + 8},255,0.28)`;
      ctx.fillRect(x, y, w, 2 + rnd() * 4);
    }
    return toTex(c, 8, 8, false);
  }
}
