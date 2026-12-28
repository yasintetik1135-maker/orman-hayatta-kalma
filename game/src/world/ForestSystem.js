import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CRASH_CENTER, POND_CENTER, CAVE_ENTRANCE, CAVE_ORIGIN } from './Terrain.js';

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

function normForMerge(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    const cnt = g.attributes.position.count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cnt * 2), 2));
  }
  return g;
}

function buildOrganicCard(w, h, droop = 0.28, baseAO = 0.42, tipAO = 1.0) {
  const g = new THREE.PlaneGeometry(w, h, 2, 3);
  // Shift origin so card stem starts at (0,0,0) and extends outward along +Z
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0, h * 0.5);
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, z / h));
    // Natural downward arch + subtle cross cup
    const y = -t * t * droop * h + Math.abs(x) * 0.08;
    pos.setY(i, y);
    const shade = baseAO + (tipAO - baseAO) * Math.sqrt(t);
    col[i * 3] = shade;
    col[i * 3 + 1] = shade;
    col[i * 3 + 2] = shade;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function buildPineGeometries() {
  const rnd = mulberry32(9001);
  const trunkParts = [];
  const foliageParts = [];

  // Slightly curved tapered Douglas Fir main trunk (12.2m tall)
  const main = new THREE.CylinderGeometry(0.09, 0.44, 12.2, 8, 5);
  main.translate(0, 6.1, 0);
  const mp = main.attributes.position;
  for (let i = 0; i < mp.count; i++) {
    const y = mp.getY(i);
    const t = y / 12.2;
    mp.setX(i, mp.getX(i) + Math.sin(t * 2.2) * 0.14);
    mp.setZ(i, mp.getZ(i) + Math.cos(t * 1.9) * 0.1);
  }
  main.computeVertexNormals();
  trunkParts.push(normForMerge(main));

  // Root buttresses flared into soil
  for (let r = 0; r < 4; r++) {
    const a = (r / 4) * Math.PI * 2 + 0.35;
    const butt = new THREE.CylinderGeometry(0.08, 0.22, 1.5, 5);
    butt.translate(0, 0.55, 0);
    butt.rotateZ(0.42);
    butt.rotateY(a);
    trunkParts.push(normForMerge(butt));
  }

  // Tiered whorls of real woody branches + drooping botanical bough cards
  const tiers = [
    { y: 2.6, r: 0.12, count: 5, len: 2.55, cw: 2.6, ch: 3.1, droop: 0.22 },
    { y: 4.1, r: 0.11, count: 5, len: 2.35, cw: 2.5, ch: 2.95, droop: 0.20 },
    { y: 5.5, r: 0.10, count: 5, len: 2.15, cw: 2.35, ch: 2.75, droop: 0.18 },
    { y: 6.9, r: 0.09, count: 4, len: 1.90, cw: 2.15, ch: 2.5, droop: 0.16 },
    { y: 8.3, r: 0.08, count: 4, len: 1.58, cw: 1.85, ch: 2.15, droop: 0.14 },
    { y: 9.6, r: 0.06, count: 4, len: 1.25, cw: 1.55, ch: 1.8, droop: 0.12 },
    { y: 10.9, r: 0.05, count: 3, len: 0.85, cw: 1.15, ch: 1.35, droop: 0.08 }
  ];

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();

  for (const tier of tiers) {
    for (let i = 0; i < tier.count; i++) {
      const ang = (i / tier.count) * Math.PI * 2 + tier.y * 0.72 + (rnd() - 0.5) * 0.28;
      const sx = Math.sin(tier.y / 12.2 * 2.2) * 0.14;
      const sz = Math.cos(tier.y / 12.2 * 1.9) * 0.1;

      // Woody branch limb
      const limb = new THREE.CylinderGeometry(0.025, 0.075, tier.len, 5);
      limb.translate(0, tier.len * 0.5, 0);
      limb.rotateX(Math.PI * 0.5 + 0.18);
      limb.rotateY(ang);
      limb.translate(sx, tier.y, sz);
      trunkParts.push(normForMerge(limb));

      // Main drooping bough card
      const card = buildOrganicCard(tier.cw, tier.ch, tier.droop, 0.44, 1.0);
      e.set(0.18 + (rnd() - 0.5) * 0.16, ang, (rnd() - 0.5) * 0.24, 'YXZ');
      q.setFromEuler(e);
      m4.compose(new THREE.Vector3(sx, tier.y + 0.06, sz), q, new THREE.Vector3(1, 1, 1));
      card.applyMatrix4(m4);
      foliageParts.push(normForMerge(card));

      // Tilted cross-card so boughs have lush 3D volume from every angle
      const cross = buildOrganicCard(tier.cw * 0.72, tier.ch * 0.88, tier.droop * 0.7, 0.46, 0.98);
      e.set(-0.22, ang, Math.PI * 0.36 * (i % 2 === 0 ? 1 : -1), 'YXZ');
      q.setFromEuler(e);
      m4.compose(new THREE.Vector3(sx, tier.y + 0.02, sz), q, new THREE.Vector3(1, 1, 1));
      cross.applyMatrix4(m4);
      foliageParts.push(normForMerge(cross));
    }
  }

  // Crown spire tufts pointing up
  for (let i = 0; i < 3; i++) {
    const topCard = buildOrganicCard(1.1, 1.5, 0.05, 0.6, 1.0);
    e.set(-1.18, (i / 3) * Math.PI * 2, 0, 'YXZ');
    q.setFromEuler(e);
    m4.compose(new THREE.Vector3(0.08, 11.4, -0.04), q, new THREE.Vector3(1, 1, 1));
    topCard.applyMatrix4(m4);
    foliageParts.push(normForMerge(topCard));
  }

  return {
    trunkGeo: mergeGeometries(trunkParts, false),
    foliageGeo: mergeGeometries(foliageParts, false)
  };
}

function buildBirchGeometries() {
  const rnd = mulberry32(9002);
  const trunkParts = [];
  const foliageParts = [];

  const main = new THREE.CylinderGeometry(0.08, 0.28, 9.5, 8, 5);
  main.translate(0, 4.75, 0);
  const mp = main.attributes.position;
  for (let i = 0; i < mp.count; i++) {
    const t = mp.getY(i) / 9.5;
    mp.setX(i, mp.getX(i) + Math.sin(t * 3.1) * 0.22);
    mp.setZ(i, mp.getZ(i) + Math.cos(t * 2.5) * 0.14);
  }
  main.computeVertexNormals();
  trunkParts.push(normForMerge(main));

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();

  for (let b = 0; b < 6; b++) {
    const by = 4.6 + b * 0.72;
    const ang = b * 1.18 + rnd() * 0.4;
    const len = 2.0 + rnd() * 1.1;
    const bx = Math.sin(by / 9.5 * 3.1) * 0.22;
    const bz = Math.cos(by / 9.5 * 2.5) * 0.14;

    const limb = new THREE.CylinderGeometry(0.025, 0.065, len, 5);
    limb.translate(0, len * 0.5, 0);
    limb.rotateX(0.68);
    limb.rotateY(ang);
    limb.translate(bx, by, bz);
    trunkParts.push(normForMerge(limb));

    for (let c = 0; c < 3; c++) {
      const card = buildOrganicCard(2.35, 2.35, 0.14, 0.55, 1.0);
      e.set(-0.35 + (rnd() - 0.5) * 0.6, ang + (c - 1) * 0.9, (rnd() - 0.5) * 0.8, 'YXZ');
      q.setFromEuler(e);
      const dist = len * (0.45 + c * 0.22);
      m4.compose(
        new THREE.Vector3(bx + Math.sin(ang) * dist * 0.62, by + 0.55 + c * 0.45, bz + Math.cos(ang) * dist * 0.62),
        q,
        new THREE.Vector3(1, 1, 1)
      );
      card.applyMatrix4(m4);
      foliageParts.push(normForMerge(card));
    }
  }

  return {
    trunkGeo: mergeGeometries(trunkParts, false),
    foliageGeo: mergeGeometries(foliageParts, false)
  };
}

function buildCrossedGrassGeo() {
  const parts = [];
  for (let i = 0; i < 3; i++) {
    const p = new THREE.PlaneGeometry(0.88, 0.68, 1, 2);
    p.translate(0, 0.32, 0);
    p.rotateY((i / 3) * Math.PI);
    const pos = p.attributes.position;
    const col = new Float32Array(pos.count * 3);
    for (let v = 0; v < pos.count; v++) {
      const t = Math.max(0, pos.getY(v) / 0.68);
      const s = 0.52 + 0.48 * t;
      col[v * 3] = s * 0.9;
      col[v * 3 + 1] = s;
      col[v * 3 + 2] = s * 0.84;
    }
    p.setAttribute('color', new THREE.BufferAttribute(col, 3));
    p.computeVertexNormals();
    parts.push(normForMerge(p));
  }
  return mergeGeometries(parts, false);
}

function applyWindSway(material, amp = 0.12, freq = 1.4, cacheKey = 'wind') {
  const uniforms = { uWindTime: { value: 0 } };
  material.userData.windUniforms = uniforms;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = uniforms.uWindTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uWindTime;`)
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float hMask = clamp((transformed.y - 0.15) * 0.18, 0.0, 1.0);
        float ph = position.x * 0.7 + position.z * 0.6;
        #ifdef USE_INSTANCING
          ph += instanceMatrix[3].x * 0.25 + instanceMatrix[3].z * 0.21;
        #endif
        transformed.x += sin(uWindTime * ${freq.toFixed(2)} + ph) * ${amp.toFixed(3)} * hMask;
        transformed.z += cos(uWindTime * ${(freq * 0.85).toFixed(2)} + ph * 1.1) * ${(amp * 0.6).toFixed(3)} * hMask;`
      );
  };
  material.customProgramCacheKey = () => cacheKey;
  return uniforms;
}

export class ForestSystem {
  constructor(scene, terrain, textures, grassCount = 460, savedData = {}, assets = null, fernCount = 190) {
    this.scene = scene;
    this.terrain = terrain;
    this.textures = textures;
    this.assets = assets;
    this.rnd = mulberry32(424242);

    this.choppedTreeIds = new Set(savedData.choppedTrees || []);
    this.collectedCaveItems = new Set(savedData.cavePickups || []);

    this.trees = [];
    this.fallingTrees = [];
    this.droppedLogs = [];
    this.bushes = [];
    this.boulders = [];
    this.groundItems = [];
    this.cavePickups = [];
    this.caveColliders = [];
    this.windUniforms = [];

    this.treeSpatial = new Map();
    this.dummy = new THREE.Object3D();

    // Real Poly Haven PBR Bark Material
    if (assets?.tex?.bark_diff) {
      this.barkMat = new THREE.MeshStandardMaterial({
        map: assets.cloneTex('bark_diff', 1, 3),
        normalMap: assets.cloneTex('bark_nor', 1, 3),
        roughnessMap: assets.cloneTex('bark_rough', 1, 3),
        normalScale: new THREE.Vector2(1.25, 1.25),
        roughness: 0.92,
        metalness: 0.02
      });
    } else {
      this.barkMat = new THREE.MeshStandardMaterial({
        map: textures.get('bark'),
        bumpMap: textures.get('barkBump'),
        bumpScale: 0.08,
        roughness: 0.9
      });
    }

    this.birchMat = new THREE.MeshStandardMaterial({
      map: textures.get('birchBark'),
      bumpMap: textures.get('barkBump'),
      bumpScale: 0.05,
      roughness: 0.84
    });

    // Alpha-keyed botanical Pine & Birch foliage materials with normal maps & wind sway!
    this.pineLeafMat = new THREE.MeshStandardMaterial({
      map: assets?.tex?.pine_bough || textures.get('pineNeedles'),
      normalMap: assets?.tex?.pine_bough_nor || null,
      normalScale: new THREE.Vector2(0.85, 0.85),
      color: 0x7b9670,
      vertexColors: !!assets?.tex?.pine_bough,
      alphaTest: 0.42,
      side: THREE.DoubleSide,
      roughness: 0.86,
      metalness: 0.0
    });
    if (assets?.tex?.pine_bough) {
      this.windUniforms.push(applyWindSway(this.pineLeafMat, 0.14, 1.3, 'pine_wind_v2'));
    }

    this.birchLeafMat = new THREE.MeshStandardMaterial({
      map: assets?.tex?.birch_branch || textures.get('leaf'),
      normalMap: assets?.tex?.birch_branch_nor || null,
      normalScale: new THREE.Vector2(0.75, 0.75),
      color: 0x9cb384,
      vertexColors: !!assets?.tex?.birch_branch,
      alphaTest: 0.42,
      side: THREE.DoubleSide,
      roughness: 0.84,
      metalness: 0.0
    });
    if (assets?.tex?.birch_branch) {
      this.windUniforms.push(applyWindSway(this.birchLeafMat, 0.18, 1.55, 'birch_wind_v2'));
    }

    this.logSideMat = this.barkMat;
    this.logEndMat = new THREE.MeshStandardMaterial({
      map: textures.get('logEnd'),
      roughness: 0.84
    });

    // Real Poly Haven PBR Mossy Cliff Rock Material
    if (assets?.tex?.rock_diff) {
      this.rockMat = new THREE.MeshStandardMaterial({
        map: assets.tex.rock_diff,
        normalMap: assets.tex.rock_nor,
        roughnessMap: assets.tex.rock_rough,
        normalScale: new THREE.Vector2(1.3, 1.3),
        roughness: 0.88,
        metalness: 0.04
      });
    } else {
      this.rockMat = new THREE.MeshStandardMaterial({
        map: textures.get('rock'),
        bumpMap: textures.get('rockBump'),
        bumpScale: 0.14,
        roughness: 0.92
      });
    }

    this._buildForest();
    this._buildBushesAndHerbs();
    this._buildBouldersAndPickups();
    this._buildFernsAndGrass(fernCount, grassCount);
    this._buildCaveEntrance();
    this._buildCaveInterior();
  }

  _gridKey(x, z) {
    return `${Math.floor(x / 10)},${Math.floor(z / 10)}`;
  }

  _addTreeToGrid(t) {
    const k = this._gridKey(t.x, t.z);
    if (!this.treeSpatial.has(k)) this.treeSpatial.set(k, []);
    this.treeSpatial.get(k).push(t);
  }

  _isValidForestPos(x, z, minClear = 15.0) {
    const y = this.terrain.getHeightAt(x, z);
    if (y < 2.25 || y > 13.5) return false;
    if (this.terrain.getNormalYAt(x, z) < 0.86) return false;
    if (Math.hypot(x - CRASH_CENTER.x, z - CRASH_CENTER.z) < minClear) return false;
    if (Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z) < POND_CENTER.radius + 2.5) return false;
    if (Math.hypot(x - CAVE_ENTRANCE.x, z - CAVE_ENTRANCE.z) < 9.5) return false;
    if (Math.hypot(x - CAVE_ENTRANCE.x, z - (CAVE_ENTRANCE.z + 5)) < 8.5) return false;
    return true;
  }

  _buildForest() {
    const pineTarget = 220;
    const birchTarget = 75;
    const pineTransforms = [];
    const birchTransforms = [];

    let attempts = 0;
    while ((pineTransforms.length < pineTarget || birchTransforms.length < birchTarget) && attempts < 5500) {
      attempts++;
      const angle = this.rnd() * Math.PI * 2;
      const dist = 12 + Math.sqrt(this.rnd()) * 62;
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;
      if (!this._isValidForestPos(x, z, 13.8)) continue;

      const k = this._gridKey(x, z);
      const bucket = this.treeSpatial.get(k);
      let crowded = false;
      if (bucket) {
        for (const ot of bucket) {
          if (Math.hypot(x - ot.x, z - ot.z) < 3.6) { crowded = true; break; }
        }
      }
      if (crowded) continue;

      const y = this.terrain.getHeightAt(x, z);
      const scale = 0.85 + this.rnd() * 0.55;
      const rotY = this.rnd() * Math.PI * 2;
      const wantPine = pineTransforms.length < pineTarget && (birchTransforms.length >= birchTarget || this.rnd() < 0.74);
      const id = `tr_${this.trees.length}`;
      const isChopped = this.choppedTreeIds.has(id);

      const entry = {
        id,
        type: wantPine ? 'pine' : 'birch',
        instIdx: wantPine ? pineTransforms.length : birchTransforms.length,
        x, y, z, scale, rotY,
        radius: 0.42 * scale,
        hp: wantPine ? 5 : 4,
        maxHp: wantPine ? 5 : 4,
        chopped: isChopped,
        activeMesh: null,
        stumpMesh: null
      };

      if (wantPine) pineTransforms.push(entry);
      else birchTransforms.push(entry);
      this.trees.push(entry);
      this._addTreeToGrid(entry);

      if (isChopped) this._spawnStump(entry);
    }

    const pineGeos = buildPineGeometries();
    this.pineTrunkGeo = pineGeos.trunkGeo;
    this.pineFoliageGeo = pineGeos.foliageGeo;

    this.pineTrunkMesh = new THREE.InstancedMesh(this.pineTrunkGeo, this.barkMat, pineTransforms.length);
    this.pineFoliageMesh = new THREE.InstancedMesh(this.pineFoliageGeo, this.pineLeafMat, pineTransforms.length);
    for (const m of [this.pineTrunkMesh, this.pineFoliageMesh]) {
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
    }

    pineTransforms.forEach((t, i) => {
      this.dummy.position.set(t.x, t.y - 0.14, t.z);
      this.dummy.rotation.set(0, t.rotY, 0);
      const s = t.chopped ? 0 : t.scale;
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.pineTrunkMesh.setMatrixAt(i, this.dummy.matrix);
      this.pineFoliageMesh.setMatrixAt(i, this.dummy.matrix);
    });
    this.pineTrunkMesh.instanceMatrix.needsUpdate = true;
    this.pineFoliageMesh.instanceMatrix.needsUpdate = true;

    const birchGeos = buildBirchGeometries();
    this.birchTrunkGeo = birchGeos.trunkGeo;
    this.birchFoliageGeo = birchGeos.foliageGeo;

    this.birchTrunkMesh = new THREE.InstancedMesh(this.birchTrunkGeo, this.birchMat, birchTransforms.length);
    this.birchFoliageMesh = new THREE.InstancedMesh(this.birchFoliageGeo, this.birchLeafMat, birchTransforms.length);
    for (const m of [this.birchTrunkMesh, this.birchFoliageMesh]) {
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
    }

    birchTransforms.forEach((t, i) => {
      this.dummy.position.set(t.x, t.y - 0.12, t.z);
      this.dummy.rotation.set(0, t.rotY, 0);
      const s = t.chopped ? 0 : t.scale;
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.birchTrunkMesh.setMatrixAt(i, this.dummy.matrix);
      this.birchFoliageMesh.setMatrixAt(i, this.dummy.matrix);
    });
    this.birchTrunkMesh.instanceMatrix.needsUpdate = true;
    this.birchFoliageMesh.instanceMatrix.needsUpdate = true;
  }

  _hideTreeInstance(t) {
    this.dummy.position.set(0, -100, 0);
    this.dummy.scale.set(0, 0, 0);
    this.dummy.updateMatrix();
    if (t.type === 'pine') {
      this.pineTrunkMesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.pineFoliageMesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.pineTrunkMesh.instanceMatrix.needsUpdate = true;
      this.pineFoliageMesh.instanceMatrix.needsUpdate = true;
    } else {
      this.birchTrunkMesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.birchFoliageMesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.birchTrunkMesh.instanceMatrix.needsUpdate = true;
      this.birchFoliageMesh.instanceMatrix.needsUpdate = true;
    }
  }

  _spawnActiveTree(t) {
    if (t.activeMesh) return;
    this._hideTreeInstance(t);
    const g = new THREE.Group();
    g.position.set(t.x, t.y - 0.14, t.z);
    g.rotation.y = t.rotY;
    g.scale.setScalar(t.scale);

    const tr = new THREE.Mesh(
      t.type === 'pine' ? this.pineTrunkGeo : this.birchTrunkGeo,
      t.type === 'pine' ? this.barkMat : this.birchMat
    );
    tr.castShadow = true;
    const fol = new THREE.Mesh(
      t.type === 'pine' ? this.pineFoliageGeo : this.birchFoliageGeo,
      t.type === 'pine' ? this.pineLeafMat : this.birchLeafMat
    );
    fol.castShadow = true;
    g.add(tr, fol);

    const notch = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.34, 0.55), this.logEndMat);
    notch.position.set(0.28, 1.15, 0);
    g.add(notch);
    t.notchMesh = notch;

    this.scene.add(g);
    t.activeMesh = g;
  }

  _spawnStump(t) {
    if (this.assets?.models?.stump) {
      const s = this.assets.models.stump.clone();
      s.position.set(t.x, t.y - 0.05, t.z);
      s.rotation.y = t.rotY;
      s.scale.setScalar(t.scale * 1.15);
      s.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      this.scene.add(s);
      t.stumpMesh = s;
      return;
    }
    const stump = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32 * t.scale, 0.45 * t.scale, 0.65, 10),
      [this.logSideMat, this.logEndMat, this.logSideMat]
    );
    stump.position.set(t.x, t.y + 0.25, t.z);
    stump.castShadow = true;
    stump.receiveShadow = true;
    this.scene.add(stump);
    t.stumpMesh = stump;
  }

  spawnDroppedLog(x, z, rotY = Math.random() * Math.PI) {
    const y = this.terrain.getHeightAt(x, z);
    const geo = new THREE.CylinderGeometry(0.19, 0.2, 2.35, 10);
    geo.rotateZ(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, [this.logSideMat, this.logEndMat, this.logEndMat]);
    mesh.position.set(x, y + 0.22, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    this.droppedLogs.push({ id: `log_${Date.now()}_${Math.random()}`, mesh, x, y: y + 0.22, z });
  }

  hitTree(t, chopPower, playerPos, particles, audio) {
    if (!t || t.chopped) return false;
    this._spawnActiveTree(t);
    t.hp -= chopPower;
    const progress = Math.max(0.1, 1 - t.hp / t.maxHp);
    if (t.notchMesh) {
      t.notchMesh.scale.set(0.8 + progress * 1.1, 0.7 + progress * 0.65, 1);
    }
    if (particles) particles.burstWood(new THREE.Vector3(t.x, t.y + 1.2, t.z));
    if (audio) audio.playChop();

    if (t.hp <= 0) {
      t.chopped = true;
      this.choppedTreeIds.add(t.id);
      this._spawnStump(t);
      const dx = t.x - playerPos.x;
      const dz = t.z - playerPos.z;
      const fallAngle = Math.atan2(dx, dz);
      this.fallingTrees.push({
        tree: t,
        angle: 0,
        vel: 0.4,
        dirX: Math.sin(fallAngle),
        dirZ: Math.cos(fallAngle),
        axis: new THREE.Vector3(Math.cos(fallAngle), 0, -Math.sin(fallAngle)).normalize(),
        fallen: false
      });
      if (audio) audio.playTreeFall();
      return true;
    }
    return false;
  }

  _buildBushesAndHerbs() {
    // Organic leaf-card shrubs instead of boxy dodecahedrons
    const shrubCard = buildOrganicCard(1.35, 1.35, 0.22, 0.48, 1.0);
    const parts = [];
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    for (let i = 0; i < 6; i++) {
      const c = shrubCard.clone();
      e.set(-0.55 - (i % 2) * 0.35, (i / 6) * Math.PI * 2, 0, 'YXZ');
      q.setFromEuler(e);
      m4.compose(new THREE.Vector3(0, 0.1, 0), q, new THREE.Vector3(1, 1, 1));
      c.applyMatrix4(m4);
      parts.push(normForMerge(c));
    }
    const bushGeo = mergeGeometries(parts, false);
    const bushCount = 90;
    this.bushInst = new THREE.InstancedMesh(bushGeo, this.birchLeafMat, bushCount);
    this.bushInst.receiveShadow = true;

    let placed = 0;
    let tries = 0;
    while (placed < bushCount && tries < 2500) {
      tries++;
      const a = this.rnd() * Math.PI * 2;
      const d = 10 + Math.sqrt(this.rnd()) * 58;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (!this._isValidForestPos(x, z, 9.5)) continue;
      const y = this.terrain.getHeightAt(x, z);
      const s = 0.65 + this.rnd() * 0.52;
      const hasBerries = this.rnd() < 0.28;
      this.dummy.position.set(x, y - 0.04, z);
      this.dummy.rotation.set(0, this.rnd() * Math.PI, 0);
      this.dummy.scale.set(s, s * 0.85, s);
      this.dummy.updateMatrix();
      this.bushInst.setMatrixAt(placed, this.dummy.matrix);
      this.bushes.push({ idx: placed, x, y, z, hasBerries, cooldown: 0 });
      if (hasBerries) {
        const berryDot = new THREE.Mesh(
          new THREE.SphereGeometry(0.07, 7, 7),
          new THREE.MeshStandardMaterial({ color: 0x5c369e, roughness: 0.35 })
        );
        berryDot.position.set(x + 0.32, y + 0.52, z + 0.18);
        this.scene.add(berryDot);
      }
      placed++;
    }
    this.bushInst.count = placed;
    this.bushInst.instanceMatrix.needsUpdate = true;
    this.scene.add(this.bushInst);

    const aloeMat = new THREE.MeshStandardMaterial({ color: 0x3b8f54, roughness: 0.65 });
    const mariMat = new THREE.MeshStandardMaterial({ color: 0xe68422, roughness: 0.6, emissive: 0x331800 });
    for (let i = 0; i < 30; i++) {
      const a = this.rnd() * Math.PI * 2;
      const d = 11 + this.rnd() * 44;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (!this._isValidForestPos(x, z, 9)) continue;
      const y = this.terrain.getHeightAt(x, z);
      const isAloe = i % 2 === 0;
      const g = new THREE.Group();
      if (isAloe) {
        for (let l = 0; l < 5; l++) {
          const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.52, 5), aloeMat);
          leaf.position.set(0, 0.2, 0);
          leaf.rotation.set(0.45, (l / 5) * Math.PI * 2, 0);
          g.add(leaf);
        }
      } else {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.38, 5), aloeMat);
        stem.position.y = 0.19;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), mariMat);
        head.position.y = 0.4;
        g.add(stem, head);
      }
      g.position.set(x, y, z);
      this.scene.add(g);
      this.groundItems.push({ id: `herb_${i}`, itemId: isAloe ? 'aloe' : 'marigold', qty: 1, x, y: y + 0.22, z, mesh: g, collected: false });
    }
  }

  _buildBouldersAndPickups() {
    // Organic vertex-displaced mossy boulder geometry using Poly Haven rock PBR maps
    const bGeo = new THREE.IcosahedronGeometry(1.4, 2);
    const bp = bGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const vx = bp.getX(i), vy = bp.getY(i), vz = bp.getZ(i);
      const n = Math.sin(vx * 1.9 + 0.5) * Math.cos(vy * 2.1 - 0.3) * 0.2 + Math.sin(vz * 2.5) * 0.14;
      bp.setXYZ(i, vx * (1 + n), vy * (0.72 + n * 0.6), vz * (1 + n));
    }
    bGeo.computeVertexNormals();

    const bCount = 55;
    this.boulderInst = new THREE.InstancedMesh(bGeo, this.rockMat, bCount);
    this.boulderInst.castShadow = true;
    this.boulderInst.receiveShadow = true;
    let placed = 0;
    let tries = 0;
    while (placed < bCount && tries < 2000) {
      tries++;
      const a = this.rnd() * Math.PI * 2;
      const d = 14 + Math.sqrt(this.rnd()) * 58;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (!this._isValidForestPos(x, z, 12)) continue;
      const y = this.terrain.getHeightAt(x, z);
      const s = 0.65 + this.rnd() * 1.1;
      this.dummy.position.set(x, y + s * 0.35, z);
      this.dummy.rotation.set(this.rnd(), this.rnd() * 3, this.rnd());
      this.dummy.scale.set(s * 1.18, s * 0.8, s);
      this.dummy.updateMatrix();
      this.boulderInst.setMatrixAt(placed, this.dummy.matrix);
      this.boulders.push({ x, z, r: s * 1.25 });
      placed++;
    }
    this.boulderInst.count = placed;
    this.boulderInst.instanceMatrix.needsUpdate = true;
    this.scene.add(this.boulderInst);

    const stickGeo = new THREE.CylinderGeometry(0.032, 0.044, 0.98, 6);
    stickGeo.rotateZ(Math.PI / 2);
    for (let i = 0; i < 55; i++) {
      const a = this.rnd() * Math.PI * 2;
      const d = 6 + this.rnd() * 52;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      const y = this.terrain.getHeightAt(x, z);
      if (y < 2.1) continue;
      const mesh = new THREE.Mesh(stickGeo, this.barkMat);
      mesh.position.set(x, y + 0.05, z);
      mesh.rotation.y = this.rnd() * Math.PI;
      this.scene.add(mesh);
      this.groundItems.push({ id: `stk_${i}`, itemId: 'stick', qty: 1, x, y: y + 0.05, z, mesh, collected: false });
    }

    const stoneGeo = new THREE.IcosahedronGeometry(0.18, 1);
    for (let i = 0; i < 42; i++) {
      const a = this.rnd() * Math.PI * 2;
      const d = 7 + this.rnd() * 52;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      const y = this.terrain.getHeightAt(x, z);
      if (y < 1.6) continue;
      const mesh = new THREE.Mesh(stoneGeo, this.rockMat);
      mesh.position.set(x, y + 0.1, z);
      mesh.rotation.set(this.rnd(), this.rnd(), this.rnd());
      this.scene.add(mesh);
      this.groundItems.push({ id: `stn_${i}`, itemId: 'stone', qty: 1, x, y: y + 0.1, z, mesh, collected: false });
    }
  }

  _buildFernsAndGrass(fernCount, grassCount) {
    // 1. Real 3D photogrammetry fern_02 instanced across forest floor!
    if (this.assets?.models?.fern) {
      let fernMesh = null;
      this.assets.models.fern.traverse((o) => { if (o.isMesh && !fernMesh) fernMesh = o; });
      if (fernMesh) {
        const fm = fernMesh.material.clone();
        fm.side = THREE.DoubleSide;
        fm.alphaTest = 0.4;
        this.windUniforms.push(applyWindSway(fm, 0.08, 1.7, 'fern_wind_v2'));
        this.fernInst = new THREE.InstancedMesh(fernMesh.geometry, fm, fernCount);
        let fp = 0, tries = 0;
        while (fp < fernCount && tries < fernCount * 5) {
          tries++;
          const a = this.rnd() * Math.PI * 2;
          const d = 7 + Math.sqrt(this.rnd()) * 58;
          const x = Math.cos(a) * d;
          const z = Math.sin(a) * d;
          const y = this.terrain.getHeightAt(x, z);
          if (y < 2.6 || y > 12.2 || this.terrain.isInPond(x, z)) continue;
          const s = 0.85 + this.rnd() * 0.75;
          this.dummy.position.set(x, y - 0.03, z);
          this.dummy.rotation.set(0, this.rnd() * Math.PI * 2, 0);
          this.dummy.scale.setScalar(s);
          this.dummy.updateMatrix();
          this.fernInst.setMatrixAt(fp++, this.dummy.matrix);
        }
        this.fernInst.count = fp;
        this.fernInst.instanceMatrix.needsUpdate = true;
        this.scene.add(this.fernInst);
      }
    }

    // 2. Wild photorealistic crossed grass_tuft.png clusters with wind sway!
    const gGeo = buildCrossedGrassGeo();
    const gMat = new THREE.MeshStandardMaterial({
      map: this.assets?.tex?.grass_tuft || null,
      color: this.assets?.tex?.grass_tuft ? 0xcfd9b8 : 0x4b7434,
      vertexColors: true,
      alphaTest: 0.4,
      side: THREE.DoubleSide,
      roughness: 0.85,
      metalness: 0.01
    });
    this.windUniforms.push(applyWindSway(gMat, 0.11, 2.0, 'grass_wind_v2'));
    this.grassInst = new THREE.InstancedMesh(gGeo, gMat, grassCount);
    let placed = 0, tries = 0;
    while (placed < grassCount && tries < grassCount * 4) {
      tries++;
      const a = this.rnd() * Math.PI * 2;
      const d = 5 + Math.sqrt(this.rnd()) * 58;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      const y = this.terrain.getHeightAt(x, z);
      if (y < 2.6 || y > 12.2 || this.terrain.isInPond(x, z)) continue;
      const s = 0.65 + this.rnd() * 0.72;
      this.dummy.position.set(x, y - 0.06, z);
      this.dummy.rotation.set(0, this.rnd() * Math.PI, 0);
      this.dummy.scale.set(s, s * (0.8 + this.rnd() * 0.4), s);
      this.dummy.updateMatrix();
      this.grassInst.setMatrixAt(placed++, this.dummy.matrix);
    }
    this.grassInst.count = placed;
    this.grassInst.instanceMatrix.needsUpdate = true;
    this.scene.add(this.grassInst);
  }

  _buildCaveEntrance() {
    const ex = CAVE_ENTRANCE.x;
    const ez = CAVE_ENTRANCE.z;
    const ey = this.terrain.getHeightAt(ex, ez + 3);
    const g = new THREE.Group();
    g.position.set(ex, ey, ez);

    const archGeo = new THREE.IcosahedronGeometry(3.2, 2);
    const leftRock = new THREE.Mesh(archGeo, this.rockMat);
    leftRock.position.set(-3.4, 1.8, 0.2);
    leftRock.scale.set(1.2, 1.4, 1.1);
    leftRock.castShadow = true;
    const rightRock = new THREE.Mesh(archGeo, this.rockMat);
    rightRock.position.set(3.4, 1.8, 0.2);
    rightRock.scale.set(1.2, 1.4, 1.1);
    rightRock.castShadow = true;
    const topRock = new THREE.Mesh(archGeo, this.rockMat);
    topRock.position.set(0, 4.4, -0.4);
    topRock.scale.set(1.9, 0.95, 1.2);
    topRock.castShadow = true;

    const hole = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.4),
      new THREE.MeshBasicMaterial({ color: 0x050506 })
    );
    hole.position.set(0, 1.9, 0.15);

    const skullMat = new THREE.MeshStandardMaterial({ color: 0xd9d1be, roughness: 0.72 });
    for (const sx of [-2.4, 2.4]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.7, 7), this.barkMat);
      pole.position.set(sx, 1.25, 2.8);
      pole.rotation.z = sx < 0 ? -0.14 : 0.14;
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), skullMat);
      skull.position.set(sx + (sx < 0 ? 0.18 : -0.18), 2.55, 2.8);
      g.add(pole, skull);
    }

    const lantern = new THREE.PointLight(0xd95f2c, 2.4, 14);
    lantern.position.set(0, 2.2, 2.1);
    g.add(leftRock, rightRock, topRock, hole, lantern);
    this.scene.add(g);

    this.caveEntranceWorld = new THREE.Vector3(ex, ey + 1.0, ez + 1.8);
  }

  _buildCaveInterior() {
    const ox = CAVE_ORIGIN.x;
    const oz = CAVE_ORIGIN.z;

    // Damp wet specular rock walls using Poly Haven cliff normal map!
    const wallMat = this.assets?.tex?.rock_diff
      ? new THREE.MeshStandardMaterial({
          map: this.assets.cloneTex('rock_diff', 4, 2),
          normalMap: this.assets.cloneTex('rock_nor', 4, 2),
          roughnessMap: this.assets.cloneTex('rock_rough', 4, 2),
          color: 0x62666b,
          roughness: 0.48,
          metalness: 0.15,
          side: THREE.BackSide
        })
      : new THREE.MeshStandardMaterial({ map: this.textures.get('caveWall'), roughness: 0.7, side: THREE.BackSide });

    const propRockMat = wallMat.clone();
    propRockMat.side = THREE.FrontSide;

    // Jagged vertex-displaced cavern dome shell
    const cavGeo = new THREE.CylinderGeometry(18, 22, 13, 28, 8);
    const cp = cavGeo.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      const vx = cp.getX(i), vy = cp.getY(i), vz = cp.getZ(i);
      const disp = Math.sin(vx * 0.55 + vy * 0.8) * Math.cos(vz * 0.48) * 1.15;
      cp.setX(i, vx + disp * 0.7);
      cp.setZ(i, vz + disp * 0.7);
    }
    cavGeo.computeVertexNormals();
    const cavern = new THREE.Mesh(cavGeo, wallMat);
    cavern.position.set(ox, 5.5, oz - 14);
    this.scene.add(cavern);

    const corGeo = new THREE.CylinderGeometry(6.5, 7.5, 26, 20, 6);
    const corridor = new THREE.Mesh(corGeo, wallMat);
    corridor.rotation.x = Math.PI / 2;
    corridor.position.set(ox, 2.5, oz + 2);
    this.scene.add(corridor);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(54, 62), propRockMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(ox, 0, oz - 10);
    this.scene.add(floor);

    const coneGeo = new THREE.ConeGeometry(0.65, 3.8, 9);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const r = 7 + (i % 3) * 4.2;
      const sx = ox + Math.cos(a) * r;
      const sz = oz - 14 + Math.sin(a) * r;
      const st = new THREE.Mesh(coneGeo, propRockMat);
      if (i % 2 === 0) {
        st.position.set(sx, 10.6, sz);
        st.rotation.x = Math.PI;
      } else {
        st.position.set(sx, 1.4, sz);
        this.caveColliders.push({ x: sx, z: sz, r: 0.8 });
      }
      this.scene.add(st);
    }

    // Bioluminescent cyan cave mushrooms (emissive > 1.0 triggers subtle UnrealBloom glow!)
    const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.32, 1.85, 2.05) });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x265b62, roughness: 0.6 });
    const glowSpots = [
      [ox - 3.6, oz + 3.5], [ox + 3.8, oz - 4.0], [ox - 8.5, oz - 14.5], [ox + 8.0, oz - 17.5], [ox, oz - 24.5]
    ];
    for (const [gx, gz] of glowSpots) {
      for (let k = 0; k < 3; k++) {
        const dx = (k - 1) * 0.42;
        const h = 0.4 + k * 0.14;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, h, 6), stemMat);
        stem.position.set(gx + dx, h * 0.5, gz + (k % 2) * 0.25);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.22 + k * 0.05, 10, 8), glowMat);
        cap.scale.set(1.25, 0.48, 1.25);
        cap.position.set(gx + dx, h, gz + (k % 2) * 0.25);
        this.scene.add(stem, cap);
      }
      const lt = new THREE.PointLight(0x2cd8ea, 3.0, 15);
      lt.position.set(gx, 1.4, gz);
      this.scene.add(lt);
    }

    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(4.4, 24),
      new THREE.MeshStandardMaterial({ color: 0x0d363d, roughness: 0.08, metalness: 0.72 })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(ox - 5, 0.06, oz - 13);
    this.scene.add(pool);

    const rope = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x9b8259, roughness: 0.9 })
    );
    rope.position.set(ox, 4.8, oz + 12.2);
    this.scene.add(rope);
    const exitLight = new THREE.PointLight(0xd9e8ff, 2.2, 14);
    exitLight.position.set(ox, 6.2, oz + 11.5);
    this.scene.add(exitLight);
    this.caveExitWorld = new THREE.Vector3(ox, 1.2, oz + 11.5);

    const addCaveLoot = (id, itemId, label, x, z, colorHex, geoType) => {
      if (this.collectedCaveItems.has(id)) return;
      let mesh;
      if (geoType === 'axe') {
        mesh = new THREE.Group();
        const h = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.08), this.barkMat);
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.06), new THREE.MeshStandardMaterial({ color: 0xb4bcc4, metalness: 0.9, roughness: 0.2 }));
        b.position.set(0.14, 0.38, 0);
        mesh.add(h, b);
        mesh.rotation.z = 0.5;
        mesh.position.set(x, 0.65, z);
      } else if (geoType === 'katana') {
        mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, 1.35, 0.09),
          new THREE.MeshStandardMaterial({ color: 0xd9e2ec, metalness: 0.96, roughness: 0.12 })
        );
        mesh.rotation.z = -0.3;
        mesh.position.set(x, 0.8, z);
      } else {
        mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.48, 0.62),
          new THREE.MeshStandardMaterial({ map: this.assets?.tex?.planks_diff || null, color: colorHex, roughness: 0.78 })
        );
        mesh.position.set(x, 0.26, z);
      }
      this.scene.add(mesh);
      this.cavePickups.push({ id, itemId, label, x, y: 0.6, z, mesh, collected: false });
    };

    addCaveLoot('cave_modern_axe', 'modern_axe', 'Modern Balta', ox + 7.5, oz - 16.5, 0xaaaaaa, 'axe');
    addCaveLoot('cave_katana', 'katana', 'Katana', ox - 8.5, oz - 20.5, 0xdde5ed, 'katana');
    addCaveLoot('cave_crate_1', 'meds', 'İlaç Sandığı (+2 İlaç, +2 Kumaş)', ox + 2.5, oz - 10.5, 0x8b674b, 'crate');
    addCaveLoot('cave_crate_2', 'flare', 'Malzeme Sandığı (+2 Fişek, +2 İçki)', ox - 1.5, oz - 23.0, 0x6f6458, 'crate');
  }

  getNearbyTrees(x, z, radius = 3.5) {
    const out = [];
    const cx = Math.floor(x / 10);
    const cz = Math.floor(z / 10);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const list = this.treeSpatial.get(`${cx + dx},${cz + dz}`);
        if (!list) continue;
        for (const t of list) {
          if (Math.hypot(t.x - x, t.z - z) <= radius) out.push(t);
        }
      }
    }
    return out;
  }

  resolveWorldCollisions(pos, playerRadius = 0.45) {
    if (pos.x > 250) {
      const ox = CAVE_ORIGIN.x;
      const oz = CAVE_ORIGIN.z;
      const inCorridor = pos.z > oz - 5;
      if (inCorridor) {
        pos.x = Math.max(ox - 5.2, Math.min(ox + 5.2, pos.x));
        pos.z = Math.min(oz + 12.6, pos.z);
      } else {
        const dx = pos.x - ox;
        const dz = pos.z - (oz - 14);
        const d = Math.hypot(dx, dz);
        if (d > 16.4) {
          pos.x = ox + (dx / d) * 16.4;
          pos.z = oz - 14 + (dz / d) * 16.4;
        }
      }
      for (const c of this.caveColliders) {
        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        const d = Math.hypot(dx, dz);
        if (d < c.r + playerRadius && d > 0.001) {
          pos.x = c.x + (dx / d) * (c.r + playerRadius);
          pos.z = c.z + (dz / d) * (c.r + playerRadius);
        }
      }
      return;
    }

    const trees = this.getNearbyTrees(pos.x, pos.z, 2.5);
    for (const t of trees) {
      if (t.chopped) continue;
      const dx = pos.x - t.x;
      const dz = pos.z - t.z;
      const d = Math.hypot(dx, dz);
      const minD = t.radius + playerRadius;
      if (d < minD && d > 0.001) {
        pos.x = t.x + (dx / d) * minD;
        pos.z = t.z + (dz / d) * minD;
      }
    }

    for (const b of this.boulders) {
      const dx = pos.x - b.x;
      const dz = pos.z - b.z;
      const d = Math.hypot(dx, dz);
      const minD = b.r + playerRadius;
      if (d < minD && d > 0.001) {
        pos.x = b.x + (dx / d) * minD;
        pos.z = b.z + (dz / d) * minD;
      }
    }
  }

  update(dt, onTreeLand) {
    const nowSec = performance.now() * 0.001;
    for (const u of this.windUniforms) {
      u.uWindTime.value = nowSec;
    }

    for (let i = this.fallingTrees.length - 1; i >= 0; i--) {
      const ft = this.fallingTrees[i];
      if (!ft.fallen) {
        ft.vel += 3.2 * dt;
        ft.angle += ft.vel * dt;
        if (ft.tree.activeMesh) {
          ft.tree.activeMesh.setRotationFromAxisAngle(ft.axis, Math.min(Math.PI / 2, ft.angle));
        }
        if (ft.angle >= Math.PI / 2 - 0.04) {
          ft.fallen = true;
          const t = ft.tree;
          if (t.activeMesh) {
            this.scene.remove(t.activeMesh);
            t.activeMesh = null;
          }
          const logCount = t.type === 'pine' ? 4 : 3;
          for (let k = 1; k <= logCount; k++) {
            const dist = k * 1.9 + 0.5;
            this.spawnDroppedLog(
              t.x + ft.dirX * dist + (Math.random() - 0.5) * 0.6,
              t.z + ft.dirZ * dist + (Math.random() - 0.5) * 0.6,
              Math.atan2(ft.dirX, ft.dirZ) + Math.PI / 2 + (Math.random() - 0.5) * 0.4
            );
          }
          if (onTreeLand) onTreeLand(t);
          this.fallingTrees.splice(i, 1);
        }
      }
    }

    for (const b of this.bushes) {
      if (b.cooldown > 0) b.cooldown -= dt;
    }
  }
}
