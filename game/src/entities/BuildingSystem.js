import * as THREE from 'three';

export const BLUEPRINTS = [
  { id: 'basic_fire', name: 'Basit Ateş', cat: 'Ateş', req: { stick: 2, leaf: 5 }, desc: 'Sıcaklık, ışık sağlar ve çiğ et pişirir.' },
  { id: 'fire_pit', name: 'Taş Ocak', cat: 'Ateş', req: { stick: 3, stone: 6, leaf: 5 }, desc: 'Uzun süre yanan büyük kamp ateşi.' },
  { id: 'leaf_shelter', name: 'Yaprak Barınak', cat: 'Barınak', req: { stick: 6, leaf: 15 }, desc: 'Hızlı barınak: Kaydet ve sabaha kadar uyu.' },
  { id: 'log_cabin', name: 'Ahşap Kulübe', cat: 'Barınak', req: { log: 12, stick: 6 }, desc: 'Kalıcı korunaklı ev: Kaydet, uyu, yağmurdan korun.' },
  { id: 'defensive_wall', name: 'Savunma Duvarı', cat: 'Savunma', req: { log: 4 }, desc: 'Yamyamları durduran sivri kazık duvar.' },
  { id: 'drying_rack', name: 'Kurutma Askısı', cat: 'Yiyecek', req: { stick: 5 }, desc: 'Çiğ eti kurutarak bozulmayan yemeğe çevirir.' },
  { id: 'standing_torch', name: 'Ayaklı Meşale', cat: 'Ateş', req: { stick: 2, cloth: 1, stone: 2 }, desc: 'Kamp çevresini gece boyu aydınlatır.' },
  { id: 'skull_effigy', name: 'Kafatası Totemi', cat: 'Savunma', req: { stick: 3, skull: 1, bone: 2 }, desc: 'Yakıldığında yamyamları korkutup uzaklaştırır.' },
  { id: 'water_collector', name: 'Yağmur Toplayıcı', cat: 'Yiyecek', req: { stick: 4, cloth: 2 }, desc: 'Yağmurda ve zamanla temiz içme suyu biriktirir.' }
];

export const BP_MAP = Object.fromEntries(BLUEPRINTS.map((b) => [b.id, b]));

export class BuildingSystem {
  constructor(scene, terrain, textures, savedBuildings = [], assets = null) {
    this.scene = scene;
    this.terrain = terrain;
    this.textures = textures;
    this.structures = [];

    this.placingType = null;
    this.ghostMesh = null;
    this.ghostRotY = 0;
    this.ghostValid = false;
    this.ghostPos = new THREE.Vector3();

    this.woodMat = assets?.tex?.bark_diff
      ? new THREE.MeshStandardMaterial({ map: assets.tex.bark_diff, normalMap: assets.tex.bark_nor, roughnessMap: assets.tex.bark_rough, roughness: 0.9 })
      : new THREE.MeshStandardMaterial({ map: textures.get('bark'), roughness: 0.9 });

    this.plankMat = assets?.tex?.planks_diff
      ? new THREE.MeshStandardMaterial({ map: assets.tex.planks_diff, normalMap: assets.tex.planks_nor, roughnessMap: assets.tex.planks_rough, roughness: 0.85 })
      : new THREE.MeshStandardMaterial({ map: textures.get('woodPlank'), roughness: 0.85 });

    this.stoneMat = assets?.tex?.rock_diff
      ? new THREE.MeshStandardMaterial({ map: assets.tex.rock_diff, normalMap: assets.tex.rock_nor, roughnessMap: assets.tex.rock_rough, roughness: 0.9 })
      : new THREE.MeshStandardMaterial({ map: textures.get('rock'), roughness: 0.92 });

    this.leafMat = assets?.tex?.pine_bough
      ? new THREE.MeshStandardMaterial({ map: assets.tex.pine_bough, alphaTest: 0.35, roughness: 0.85, side: THREE.DoubleSide })
      : new THREE.MeshStandardMaterial({ map: textures.get('leaf'), roughness: 0.9, side: THREE.DoubleSide });

    this.boneMat = new THREE.MeshStandardMaterial({ color: 0xd9d1be, roughness: 0.68 });
    this.clothMat = new THREE.MeshStandardMaterial({ color: 0xd9cdb5, roughness: 0.9 });
    this.emberMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 0.92, 0.18) });
    this.ghostOkMat = new THREE.MeshBasicMaterial({ color: 0x62d9f5, wireframe: true, transparent: true, opacity: 0.72 });
    this.ghostBadMat = new THREE.MeshBasicMaterial({ color: 0xf2483b, wireframe: true, transparent: true, opacity: 0.72 });

    for (const sb of savedBuildings) {
      this._createStructureInstance(sb);
    }
  }

  startPlacement(typeId) {
    if (!BP_MAP[typeId]) return;
    this.cancelPlacement();
    this.placingType = typeId;
    this.ghostRotY = 0;
    const g = this._buildMeshForType(typeId);
    g.traverse((o) => { if (o.isMesh) o.material = this.ghostOkMat; });
    this.ghostMesh = g;
    this.scene.add(g);
  }

  rotatePlacement() { this.ghostRotY += Math.PI / 8; }

  cancelPlacement() {
    this.placingType = null;
    if (this.ghostMesh) {
      this.scene.remove(this.ghostMesh);
      this.ghostMesh = null;
    }
  }

  confirmPlacement(audio) {
    if (!this.placingType || !this.ghostValid) return false;
    const s = {
      id: `b_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      type: this.placingType,
      x: this.ghostPos.x, y: this.ghostPos.y, z: this.ghostPos.z,
      rotY: this.ghostRotY, added: {}, built: false, lit: false, fuel: 0,
      meatCooking: 0, meatTimer: 0, meatCooked: 0, water: 0
    };
    this._createStructureInstance(s);
    this.cancelPlacement();
    if (audio) audio.playBuildPlace();
    return true;
  }

  _createStructureInstance(data) {
    const s = { ...data, added: { ...(data.added || {}) } };
    const group = this._buildMeshForType(s.type);
    group.position.set(s.x, s.y, s.z);
    group.rotation.y = s.rotY;
    this.scene.add(group);
    s.group = group;

    if (['basic_fire', 'fire_pit', 'standing_torch', 'skull_effigy'].includes(s.type)) {
      const py = s.type === 'standing_torch' ? 2.1 : s.type === 'skull_effigy' ? 2.0 : 0.7;
      const lt = new THREE.PointLight(0xff8a2e, s.lit ? 4.0 : 0, s.type === 'fire_pit' ? 24 : 16, 1.35);
      lt.position.set(0, py, 0);
      group.add(lt);
      s.light = lt;

      // Glowing ember coal core (triggers warm bloom!)
      const ember = new THREE.Mesh(
        new THREE.SphereGeometry(s.type === 'fire_pit' ? 0.34 : 0.2, 8, 6),
        this.emberMat
      );
      ember.scale.set(1.2, 0.45, 1.2);
      ember.position.set(0, s.type === 'standing_torch' ? 2.15 : s.type === 'skull_effigy' ? 2.1 : 0.14, 0);
      ember.visible = !!s.lit;
      group.add(ember);
      s.emberMesh = ember;
    }

    this._applyStructureVisualState(s);
    this.structures.push(s);
  }

  _applyStructureVisualState(s) {
    const req = BP_MAP[s.type]?.req || {};
    let totalReq = 0, totalAdd = 0;
    for (const [k, v] of Object.entries(req)) {
      totalReq += v;
      totalAdd += Math.min(v, s.added[k] || 0);
    }
    const pct = totalReq > 0 ? totalAdd / totalReq : 1;
    s.built = pct >= 1;

    s.group.traverse((o) => {
      if (!o.isMesh || o === s.emberMesh) return;
      if (s.built) {
        o.material = o.userData.solidMat || o.material;
      } else {
        if (!o.userData.bpMat) {
          o.userData.bpMat = new THREE.MeshBasicMaterial({
            color: pct > 0.05 ? 0xf5c862 : 0xe8f4ff,
            wireframe: true,
            transparent: true,
            opacity: 0.45 + pct * 0.4
          });
        }
        o.material = o.userData.bpMat;
      }
    });
  }

  _mk(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.solidMat = mat;
    return m;
  }

  _buildMeshForType(type) {
    const g = new THREE.Group();
    if (type === 'basic_fire') {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        g.add(this._mk(new THREE.CylinderGeometry(0.04, 0.05, 0.85, 7), this.woodMat, Math.cos(a) * 0.25, 0.14, Math.sin(a) * 0.25, Math.PI / 2 - 0.35, a, 0));
      }
    } else if (type === 'fire_pit') {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        g.add(this._mk(new THREE.IcosahedronGeometry(0.24, 1), this.stoneMat, Math.cos(a) * 0.68, 0.15, Math.sin(a) * 0.68));
      }
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        g.add(this._mk(new THREE.CylinderGeometry(0.05, 0.06, 0.95, 7), this.woodMat, Math.cos(a) * 0.2, 0.22, Math.sin(a) * 0.2, 0.65, a, 0));
      }
    } else if (type === 'leaf_shelter') {
      g.add(this._mk(new THREE.BoxGeometry(2.3, 0.16, 2.5), this.leafMat, 0, 0.9, 0, -0.52, 0, 0));
      g.add(this._mk(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), this.woodMat, -1.05, 0.85, -0.95));
      g.add(this._mk(new THREE.CylinderGeometry(0.06, 0.07, 1.8, 7), this.woodMat, 1.05, 0.85, -0.95));
    } else if (type === 'log_cabin') {
      g.add(this._mk(new THREE.BoxGeometry(4.4, 0.22, 4.2), this.plankMat, 0, 0.11, 0));
      g.add(this._mk(new THREE.BoxGeometry(4.4, 2.35, 0.28), this.woodMat, 0, 1.25, -1.96));
      g.add(this._mk(new THREE.BoxGeometry(0.28, 2.35, 4.2), this.woodMat, -2.06, 1.25, 0));
      g.add(this._mk(new THREE.BoxGeometry(0.28, 2.35, 4.2), this.woodMat, 2.06, 1.25, 0));
      g.add(this._mk(new THREE.BoxGeometry(1.4, 2.35, 0.28), this.woodMat, -1.5, 1.25, 1.96));
      g.add(this._mk(new THREE.BoxGeometry(1.4, 2.35, 0.28), this.woodMat, 1.5, 1.25, 1.96));
      g.add(this._mk(new THREE.BoxGeometry(5.1, 0.22, 2.8), this.plankMat, 0, 3.0, -1.05, 0.42, 0, 0));
      g.add(this._mk(new THREE.BoxGeometry(5.1, 0.22, 2.8), this.plankMat, 0, 3.0, 1.05, -0.42, 0, 0));
    } else if (type === 'defensive_wall') {
      for (let i = -3; i <= 3; i++) {
        g.add(this._mk(new THREE.CylinderGeometry(0.16, 0.19, 2.6, 8), this.woodMat, i * 0.34, 1.25, 0));
        g.add(this._mk(new THREE.ConeGeometry(0.16, 0.45, 8), this.plankMat, i * 0.34, 2.75, 0));
      }
    } else if (type === 'drying_rack') {
      g.add(this._mk(new THREE.CylinderGeometry(0.05, 0.06, 1.9, 7), this.woodMat, -0.85, 0.95, 0));
      g.add(this._mk(new THREE.CylinderGeometry(0.05, 0.06, 1.9, 7), this.woodMat, 0.85, 0.95, 0));
      g.add(this._mk(new THREE.CylinderGeometry(0.04, 0.04, 1.9, 7), this.woodMat, 0, 1.75, 0, 0, 0, Math.PI / 2));
    } else if (type === 'standing_torch') {
      g.add(this._mk(new THREE.CylinderGeometry(0.06, 0.08, 2.1, 8), this.woodMat, 0, 1.05, 0));
      g.add(this._mk(new THREE.IcosahedronGeometry(0.24, 1), this.stoneMat, 0, 0.12, 0));
      g.add(this._mk(new THREE.SphereGeometry(0.12, 9, 9), this.clothMat, 0, 2.08, 0));
    } else if (type === 'skull_effigy') {
      g.add(this._mk(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 8), this.woodMat, 0, 1.1, 0));
      g.add(this._mk(new THREE.CylinderGeometry(0.04, 0.05, 1.2, 6), this.woodMat, 0, 1.4, 0, 0, 0, 0.85));
      g.add(this._mk(new THREE.CylinderGeometry(0.04, 0.05, 1.2, 6), this.woodMat, 0, 1.4, 0, 0, 0, -0.85));
      g.add(this._mk(new THREE.SphereGeometry(0.24, 10, 10), this.boneMat, 0, 2.25, 0));
    } else if (type === 'water_collector') {
      for (const [lx, lz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) {
        g.add(this._mk(new THREE.CylinderGeometry(0.04, 0.05, 1.05, 6), this.woodMat, lx, 0.52, lz));
      }
      g.add(this._mk(new THREE.BoxGeometry(1.15, 0.08, 1.15), this.clothMat, 0, 1.05, 0));
    }
    return g;
  }

  getMissingInfo(s) {
    const req = BP_MAP[s.type]?.req || {};
    const parts = [];
    for (const [k, v] of Object.entries(req)) {
      const cur = s.added[k] || 0;
      if (cur < v) parts.push({ key: k, cur, need: v });
    }
    return parts;
  }

  addMaterialToStructure(s, player, inventory, audio) {
    const missing = this.getMissingInfo(s);
    if (!missing.length) return { ok: false, msg: 'Zaten tamamlandı' };

    for (const m of missing) {
      if (m.key === 'log' && player.carriedLogs > 0) {
        player.carriedLogs -= 1;
        s.added.log = (s.added.log || 0) + 1;
        this._applyStructureVisualState(s);
        if (audio) audio[s.built ? 'playBuildComplete' : 'playBuildPlace']();
        return { ok: true, built: s.built, msg: s.built ? `${BP_MAP[s.type].name} tamamlandı!` : `Kütük eklendi (${s.added.log}/${m.need})` };
      }
      if (m.key !== 'log' && inventory.getCount(m.key) > 0) {
        inventory.remove(m.key, 1);
        s.added[m.key] = (s.added[m.key] || 0) + 1;
        this._applyStructureVisualState(s);
        if (audio) audio[s.built ? 'playBuildComplete' : 'playBuildPlace']();
        return { ok: true, built: s.built, msg: s.built ? `${BP_MAP[s.type].name} tamamlandı!` : `Malzeme eklendi (${s.added[m.key]}/${m.need})` };
      }
    }
    const labelMap = { log: 'Kütük', stick: 'Dal', stone: 'Taş', leaf: 'Yaprak', cloth: 'Kumaş', bone: 'Kemik', skull: 'Kafatası' };
    return { ok: false, msg: `Eksik: ${missing.map((m) => `${labelMap[m.key] || m.key} ${m.cur}/${m.need}`).join(', ')}` };
  }

  getNearestStructure(pos, maxDist = 3.2) {
    let best = null, bestD = maxDist;
    for (const s of this.structures) {
      const d = Math.hypot(pos.x - s.x, pos.z - s.z);
      if (d < bestD) { bestD = d; best = s; }
    }
    return best;
  }

  isNearLitFire(pos, radius = 6.2) {
    return this.structures.some((s) => s.built && s.lit && ['basic_fire', 'fire_pit', 'standing_torch'].includes(s.type) && Math.hypot(pos.x - s.x, pos.z - s.z) < radius);
  }

  isNearLitEffigy(pos, radius = 13.5) {
    return this.structures.some((s) => s.built && s.lit && s.type === 'skull_effigy' && Math.hypot(pos.x - s.x, pos.z - s.z) < radius);
  }

  isInsideShelter(pos) {
    return this.structures.some((s) => s.built && ((s.type === 'log_cabin' && Math.hypot(pos.x - s.x, pos.z - s.z) < 2.3) || (s.type === 'leaf_shelter' && Math.hypot(pos.x - s.x, pos.z - s.z) < 1.8)));
  }

  resolveCollisions(pos, r = 0.45) {
    for (const s of this.structures) {
      if (!s.built || s.type !== 'defensive_wall') continue;
      const dx = pos.x - s.x, dz = pos.z - s.z;
      const cos = Math.cos(-s.rotY), sin = Math.sin(-s.rotY);
      const lx = dx * cos - dz * sin, lz = dx * sin + dz * cos;
      if (Math.abs(lx) < 1.25 && Math.abs(lz) < 0.35 + r) {
        const pushZ = lz >= 0 ? 0.35 + r : -(0.35 + r);
        const wcos = Math.cos(s.rotY), wsin = Math.sin(s.rotY);
        pos.x = s.x + lx * wcos - pushZ * wsin;
        pos.z = s.z + lx * wsin + pushZ * wcos;
      }
    }
  }

  update(dt, player, particles, rainIntensity) {
    if (this.placingType && this.ghostMesh) {
      const fwd = player.getHorizontalForward();
      const gx = player.pos.x + fwd.x * 3.8;
      const gz = player.pos.z + fwd.z * 3.8;
      const gy = this.terrain.getHeightAt(gx, gz);
      this.ghostPos.set(gx, gy, gz);
      this.ghostMesh.position.copy(this.ghostPos);
      this.ghostMesh.rotation.y = this.ghostRotY;

      const valid = !player.isCave && gy > 1.35 && !this.terrain.isInPond(gx, gz) && this.terrain.getNormalYAt(gx, gz) > 0.84;
      this.ghostValid = valid;
      const targetMat = valid ? this.ghostOkMat : this.ghostBadMat;
      this.ghostMesh.traverse((o) => { if (o.isMesh) o.material = targetMat; });
    }

    for (const s of this.structures) {
      if (!s.built) continue;
      if (s.emberMesh) s.emberMesh.visible = !!s.lit;
      if (s.lit) {
        s.fuel -= dt;
        if (s.fuel <= 0) { s.lit = false; s.fuel = 0; }
        if (s.light) {
          const baseInt = s.type === 'fire_pit' ? 4.4 : 3.2;
          s.light.intensity = baseInt + Math.sin(performance.now() * 0.017) * 0.55 + Math.random() * 0.3;
        }
        if (Math.random() < 0.35 && particles) {
          const py = s.type === 'standing_torch' ? 2.15 : s.type === 'skull_effigy' ? 2.1 : 0.45;
          particles.burstFlame(new THREE.Vector3(s.x, s.y + py, s.z), s.type === 'fire_pit' ? 1.25 : 0.9);
        }
        if (s.meatCooking > 0) {
          s.meatTimer -= dt;
          if (s.meatTimer <= 0) { s.meatCooked += s.meatCooking; s.meatCooking = 0; }
        }
      } else if (s.light) {
        s.light.intensity = 0;
      }

      if (s.type === 'drying_rack' && s.meatCooking > 0) {
        s.meatTimer -= dt;
        if (s.meatTimer <= 0) { s.meatCooked += s.meatCooking; s.meatCooking = 0; }
      }
      if (s.type === 'water_collector') {
        s.water = Math.min(100, (s.water || 0) + (0.8 + rainIntensity * 12) * dt);
      }
    }
  }

  serialize() {
    return this.structures.map((s) => ({
      id: s.id, type: s.type, x: s.x, y: s.y, z: s.z, rotY: s.rotY,
      added: { ...s.added }, built: s.built, lit: s.lit, fuel: s.fuel,
      meatCooking: s.meatCooking, meatTimer: s.meatTimer, meatCooked: s.meatCooked, water: s.water
    }));
  }
}
