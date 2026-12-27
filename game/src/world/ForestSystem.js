import * as THREE from 'three';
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

export class ForestSystem {
  constructor(scene, terrain, textures, grassCount = 420, savedData = {}) {
    this.scene = scene;
    this.terrain = terrain;
    this.textures = textures;
    this.rnd = mulberry32(424242);

    this.choppedTreeIds = new Set(savedData.choppedTrees || []);
    this.collectedCaveItems = new Set(savedData.cavePickups || []);

    this.trees = []; // { id, type, instIdx, x, y, z, scale, rotY, radius, hp, maxHp, chopped, activeMesh }
    this.fallingTrees = [];
    this.droppedLogs = []; // { mesh, x, y, z, id }
    this.bushes = [];
    this.boulders = [];
    this.groundItems = []; // { id, itemId, qty, x, y, z, mesh, collected }
    this.herbs = [];
    this.cavePickups = [];
    this.caveColliders = [];

    this.treeSpatial = new Map();
    this.dummy = new THREE.Object3D();

    this.barkMat = new THREE.MeshStandardMaterial({
      map: textures.get('bark'),
      color: 0xd0bca5,
      bumpMap: textures.get('barkBump'),
      bumpScale: 0.08,
      roughness: 0.9
    });
    this.birchMat = new THREE.MeshStandardMaterial({
      map: textures.get('birchBark'),
      roughness: 0.85
    });
    this.pineLeafMat = new THREE.MeshStandardMaterial({
      map: textures.get('pineNeedles'),
      color: 0xb6dba6,
      roughness: 0.86
    });
    this.birchLeafMat = new THREE.MeshStandardMaterial({
      map: textures.get('leaf'),
      color: 0xd4eaac,
      roughness: 0.84
    });
    this.logSideMat = new THREE.MeshStandardMaterial({
      map: textures.get('bark'),
      roughness: 0.9
    });
    this.logEndMat = new THREE.MeshStandardMaterial({
      map: textures.get('logEnd'),
      roughness: 0.82
    });
    this.rockMat = new THREE.MeshStandardMaterial({
      map: textures.get('rock'),
      bumpMap: textures.get('rockBump'),
      bumpScale: 0.14,
      roughness: 0.92
    });

    this._buildForest();
    this._buildBushesAndHerbs();
    this._buildBouldersAndPickups();
    this._buildGrass(grassCount);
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

  _isValidForestPos(x, z, minClear = 15.5) {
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
    const pineTarget = 250;
    const birchTarget = 85;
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

      // Minimum spacing between trees
      const k = this._gridKey(x, z);
      const bucket = this.treeSpatial.get(k);
      let crowded = false;
      if (bucket) {
        for (const ot of bucket) {
          if (Math.hypot(x - ot.x, z - ot.z) < 3.4) { crowded = true; break; }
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

      if (isChopped) {
        this._spawnStump(entry);
      }
    }

    // Pine InstancedMeshes (1 trunk + 3 foliage cone tiers)
    const pCount = pineTransforms.length;
    this.pineTrunkGeo = new THREE.CylinderGeometry(0.24, 0.44, 7.6, 7);
    this.pineTrunkGeo.translate(0, 3.8, 0);
    this.pineCone1Geo = new THREE.ConeGeometry(2.85, 5.2, 8);
    this.pineCone1Geo.translate(0, 6.2, 0);
    this.pineCone2Geo = new THREE.ConeGeometry(2.25, 4.6, 8);
    this.pineCone2Geo.translate(0, 8.9, 0);
    this.pineCone3Geo = new THREE.ConeGeometry(1.5, 4.1, 7);
    this.pineCone3Geo.translate(0, 11.4, 0);

    this.pineTrunkMesh = new THREE.InstancedMesh(this.pineTrunkGeo, this.barkMat, pCount);
    this.pineCone1Mesh = new THREE.InstancedMesh(this.pineCone1Geo, this.pineLeafMat, pCount);
    this.pineCone2Mesh = new THREE.InstancedMesh(this.pineCone2Geo, this.pineLeafMat, pCount);
    this.pineCone3Mesh = new THREE.InstancedMesh(this.pineCone3Geo, this.pineLeafMat, pCount);

    for (const m of [this.pineTrunkMesh, this.pineCone1Mesh, this.pineCone2Mesh, this.pineCone3Mesh]) {
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
    }

    pineTransforms.forEach((t, i) => {
      this.dummy.position.set(t.x, t.y - 0.1, t.z);
      this.dummy.rotation.set(0, t.rotY, 0);
      const s = t.chopped ? 0 : t.scale;
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.pineTrunkMesh.setMatrixAt(i, this.dummy.matrix);
      this.pineCone1Mesh.setMatrixAt(i, this.dummy.matrix);
      this.pineCone2Mesh.setMatrixAt(i, this.dummy.matrix);
      this.pineCone3Mesh.setMatrixAt(i, this.dummy.matrix);
    });

    // Birch InstancedMeshes (1 trunk + 1 crown)
    const bCount = birchTransforms.length;
    this.birchTrunkGeo = new THREE.CylinderGeometry(0.18, 0.3, 6.8, 7);
    this.birchTrunkGeo.translate(0, 3.4, 0);
    this.birchCrownGeo = new THREE.DodecahedronGeometry(2.35, 1);
    this.birchCrownGeo.scale(1.0, 1.35, 1.0);
    this.birchCrownGeo.translate(0, 7.6, 0);

    this.birchTrunkMesh = new THREE.InstancedMesh(this.birchTrunkGeo, this.birchMat, bCount);
    this.birchCrownMesh = new THREE.InstancedMesh(this.birchCrownGeo, this.birchLeafMat, bCount);
    for (const m of [this.birchTrunkMesh, this.birchCrownMesh]) {
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
    }

    birchTransforms.forEach((t, i) => {
      this.dummy.position.set(t.x, t.y - 0.1, t.z);
      this.dummy.rotation.set(0, t.rotY, 0);
      const s = t.chopped ? 0 : t.scale;
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.birchTrunkMesh.setMatrixAt(i, this.dummy.matrix);
      this.birchCrownMesh.setMatrixAt(i, this.dummy.matrix);
    });

    this.pineTrunkMesh.instanceMatrix.needsUpdate = true;
    this.pineCone1Mesh.instanceMatrix.needsUpdate = true;
    this.pineCone2Mesh.instanceMatrix.needsUpdate = true;
    this.pineCone3Mesh.instanceMatrix.needsUpdate = true;
    this.birchTrunkMesh.instanceMatrix.needsUpdate = true;
    this.birchCrownMesh.instanceMatrix.needsUpdate = true;
  }

  _hideTreeInstance(t) {
    this.dummy.position.set(0, -100, 0);
    this.dummy.scale.set(0, 0, 0);
    this.dummy.updateMatrix();
    if (t.type === 'pine') {
      this.pineTrunkMesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.pineCone1Mesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.pineCone2Mesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.pineCone3Mesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.pineTrunkMesh.instanceMatrix.needsUpdate = true;
      this.pineCone1Mesh.instanceMatrix.needsUpdate = true;
      this.pineCone2Mesh.instanceMatrix.needsUpdate = true;
      this.pineCone3Mesh.instanceMatrix.needsUpdate = true;
    } else {
      this.birchTrunkMesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.birchCrownMesh.setMatrixAt(t.instIdx, this.dummy.matrix);
      this.birchTrunkMesh.instanceMatrix.needsUpdate = true;
      this.birchCrownMesh.instanceMatrix.needsUpdate = true;
    }
  }

  _spawnActiveTree(t) {
    if (t.activeMesh) return;
    this._hideTreeInstance(t);
    const g = new THREE.Group();
    g.position.set(t.x, t.y - 0.1, t.z);
    g.rotation.y = t.rotY;
    g.scale.setScalar(t.scale);

    if (t.type === 'pine') {
      const tr = new THREE.Mesh(this.pineTrunkGeo, this.barkMat);
      tr.castShadow = true;
      g.add(tr);
      for (const geo of [this.pineCone1Geo, this.pineCone2Geo, this.pineCone3Geo]) {
        const c = new THREE.Mesh(geo, this.pineLeafMat);
        c.castShadow = true;
        g.add(c);
      }
    } else {
      const tr = new THREE.Mesh(this.birchTrunkGeo, this.birchMat);
      tr.castShadow = true;
      g.add(tr);
      const cr = new THREE.Mesh(this.birchCrownGeo, this.birchLeafMat);
      cr.castShadow = true;
      g.add(cr);
    }

    // Visible wood V-notch carving block
    const notch = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.34, 0.55),
      this.logEndMat
    );
    notch.position.set(0.28, 1.15, 0);
    g.add(notch);
    t.notchMesh = notch;

    this.scene.add(g);
    t.activeMesh = g;
  }

  _spawnStump(t) {
    const stump = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32 * t.scale, 0.45 * t.scale, 0.65, 8),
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
    const geo = new THREE.CylinderGeometry(0.19, 0.2, 2.35, 8);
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

    if (particles) {
      particles.burstWood(new THREE.Vector3(t.x, t.y + 1.2, t.z));
    }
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
    const bushGeo = new THREE.DodecahedronGeometry(0.9, 0);
    const bushMat = new THREE.MeshStandardMaterial({
      map: this.textures.get('leaf'),
      color: 0x9ec97e,
      roughness: 0.88
    });
    const bushCount = 90;
    this.bushInst = new THREE.InstancedMesh(bushGeo, bushMat, bushCount);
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
      const s = 0.65 + this.rnd() * 0.55;
      const hasBerries = this.rnd() < 0.28;
      this.dummy.position.set(x, y + 0.35 * s, z);
      this.dummy.rotation.set(0, this.rnd() * Math.PI, 0);
      this.dummy.scale.set(s * 1.15, s * 0.8, s * 1.15);
      this.dummy.updateMatrix();
      this.bushInst.setMatrixAt(placed, this.dummy.matrix);
      this.bushes.push({ idx: placed, x, y, z, hasBerries, cooldown: 0 });
      if (hasBerries) {
        const berryDot = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 6, 6),
          new THREE.MeshBasicMaterial({ color: 0x5c369e })
        );
        berryDot.position.set(x + 0.35, y + 0.55, z + 0.2);
        this.scene.add(berryDot);
      }
      placed++;
    }
    this.bushInst.count = placed;
    this.bushInst.instanceMatrix.needsUpdate = true;
    this.scene.add(this.bushInst);

    // Medicinal Aloe & Marigold herbs
    const aloeMat = new THREE.MeshStandardMaterial({ color: 0x3b8f54, roughness: 0.7 });
    const mariMat = new THREE.MeshStandardMaterial({ color: 0xe68422, roughness: 0.65 });
    for (let i = 0; i < 30; i++) {
      const a = this.rnd() * Math.PI * 2;
      const d = 11 + this.rnd() * 44;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (!this._isValidForestPos(x, z, 9)) continue;
      const y = this.terrain.getHeightAt(x, z);
      const isAloe = i % 2 === 0;
      const mesh = new THREE.Mesh(
        isAloe ? new THREE.ConeGeometry(0.28, 0.55, 6) : new THREE.DodecahedronGeometry(0.22, 0),
        isAloe ? aloeMat : mariMat
      );
      mesh.position.set(x, y + 0.22, z);
      this.scene.add(mesh);
      this.groundItems.push({
        id: `herb_${i}`,
        itemId: isAloe ? 'aloe' : 'marigold',
        qty: 1,
        x, y: y + 0.22, z,
        mesh,
        collected: false
      });
    }
  }

  _buildBouldersAndPickups() {
    const bGeo = new THREE.DodecahedronGeometry(1.4, 1);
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
      this.dummy.position.set(x, y + s * 0.45, z);
      this.dummy.rotation.set(this.rnd(), this.rnd() * 3, this.rnd());
      this.dummy.scale.set(s * 1.2, s * 0.75, s);
      this.dummy.updateMatrix();
      this.boulderInst.setMatrixAt(placed, this.dummy.matrix);
      this.boulders.push({ x, z, r: s * 1.25 });
      placed++;
    }
    this.boulderInst.count = placed;
    this.boulderInst.instanceMatrix.needsUpdate = true;
    this.scene.add(this.boulderInst);

    // Ground small sticks
    const stickGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.95, 5);
    stickGeo.rotateZ(Math.PI / 2);
    const stickMat = new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.95 });
    for (let i = 0; i < 55; i++) {
      const a = this.rnd() * Math.PI * 2;
      const d = 6 + this.rnd() * 52;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      const y = this.terrain.getHeightAt(x, z);
      if (y < 2.1) continue;
      const mesh = new THREE.Mesh(stickGeo, stickMat);
      mesh.position.set(x, y + 0.05, z);
      mesh.rotation.y = this.rnd() * Math.PI;
      this.scene.add(mesh);
      this.groundItems.push({
        id: `stk_${i}`, itemId: 'stick', qty: 1, x, y: y + 0.05, z, mesh, collected: false
      });
    }

    // Ground small stones
    const stoneGeo = new THREE.DodecahedronGeometry(0.18, 0);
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
      this.groundItems.push({
        id: `stn_${i}`, itemId: 'stone', qty: 1, x, y: y + 0.1, z, mesh, collected: false
      });
    }
  }

  _buildGrass(grassCount) {
    const gGeo = new THREE.ConeGeometry(0.28, 0.72, 4);
    gGeo.translate(0, 0.36, 0);
    const gMat = new THREE.MeshStandardMaterial({
      color: 0x3f632e,
      roughness: 0.96,
      flatShading: true
    });
    this.grassInst = new THREE.InstancedMesh(gGeo, gMat, grassCount);
    let placed = 0;
    let tries = 0;
    while (placed < grassCount && tries < grassCount * 4) {
      tries++;
      const a = this.rnd() * Math.PI * 2;
      const d = 5 + Math.sqrt(this.rnd()) * 58;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      const y = this.terrain.getHeightAt(x, z);
      if (y < 2.6 || y > 12.2 || this.terrain.isInPond(x, z)) continue;
      const s = 0.55 + this.rnd() * 0.75;
      this.dummy.position.set(x, y - 0.04, z);
      this.dummy.rotation.set((this.rnd() - 0.5) * 0.2, this.rnd() * Math.PI, (this.rnd() - 0.5) * 0.2);
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.grassInst.setMatrixAt(placed, this.dummy.matrix);
      placed++;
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

    // Rock arch boulders framing the dark cave mouth
    const archGeo = new THREE.DodecahedronGeometry(3.2, 1);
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

    // Pitch dark portal plane
    const hole = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.4),
      new THREE.MeshBasicMaterial({ color: 0x050506 })
    );
    hole.position.set(0, 1.9, 0.15);

    // Creepy tribal warning poles with skulls
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x4b3523, roughness: 0.9 });
    const skullMat = new THREE.MeshStandardMaterial({ color: 0xd9d1be, roughness: 0.72 });
    for (const sx of [-2.4, 2.4]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.7, 6), poleMat);
      pole.position.set(sx, 1.25, 2.8);
      pole.rotation.z = sx < 0 ? -0.14 : 0.14;
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), skullMat);
      skull.position.set(sx + (sx < 0 ? 0.18 : -0.18), 2.55, 2.8);
      g.add(pole, skull);
    }

    // Subtle warm lantern beacon near entrance to make landmark discoverable
    const lantern = new THREE.PointLight(0xd95f2c, 1.6, 12);
    lantern.position.set(0, 2.2, 2.1);
    g.add(leftRock, rightRock, topRock, hole, lantern);
    this.scene.add(g);

    this.caveEntranceWorld = new THREE.Vector3(ex, ey + 1.0, ez + 1.8);
  }

  _buildCaveInterior() {
    const ox = CAVE_ORIGIN.x;
    const oz = CAVE_ORIGIN.z;
    const wallMat = new THREE.MeshStandardMaterial({
      map: this.textures.get('caveWall'),
      bumpMap: this.textures.get('rockBump'),
      bumpScale: 0.25,
      roughness: 0.95,
      side: THREE.BackSide
    });
    const propRockMat = new THREE.MeshStandardMaterial({
      map: this.textures.get('caveWall'),
      roughness: 0.92
    });

    // Main vaulted cave cavern shell
    const cavern = new THREE.Mesh(new THREE.CylinderGeometry(18, 22, 13, 18), wallMat);
    cavern.position.set(ox, 5.5, oz - 14);
    this.scene.add(cavern);

    // Entry corridor dome connecting entrance rope
    const corridor = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 7.5, 26, 12), wallMat);
    corridor.rotation.x = Math.PI / 2;
    corridor.position.set(ox, 2.5, oz + 2);
    this.scene.add(corridor);

    // Solid cave floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 62),
      new THREE.MeshStandardMaterial({ map: this.textures.get('caveWall'), roughness: 0.94 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(ox, 0, oz - 10);
    this.scene.add(floor);

    // Stalactites & stalagmites
    const coneGeo = new THREE.ConeGeometry(0.65, 3.8, 7);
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

    // Bioluminescent cyan cave mushrooms + soft point lights
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x3ed4dc });
    const glowSpots = [
      [ox - 4, oz + 4], [ox + 4, oz - 4], [ox - 9, oz - 15], [ox + 8, oz - 18], [ox, oz - 25]
    ];
    for (const [gx, gz] of glowSpots) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), glowMat);
      cap.scale.set(1.2, 0.55, 1.2);
      cap.position.set(gx, 0.55, gz);
      const lt = new THREE.PointLight(0x2fb5c2, 1.6, 13);
      lt.position.set(gx, 1.2, gz);
      this.scene.add(cap, lt);
    }

    // Shallow glowing underground pool
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 16),
      new THREE.MeshStandardMaterial({ color: 0x103c42, roughness: 0.15, metalness: 0.3 })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(ox - 5, 0.06, oz - 13);
    this.scene.add(pool);

    // Exit rope back to surface
    const rope = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 10, 6),
      new THREE.MeshStandardMaterial({ color: 0x9b8259, roughness: 0.9 })
    );
    rope.position.set(ox, 4.8, oz + 12.2);
    this.scene.add(rope);
    const exitLight = new THREE.PointLight(0xd9e8ff, 1.8, 12);
    exitLight.position.set(ox, 6.2, oz + 11.5);
    this.scene.add(exitLight);
    this.caveExitWorld = new THREE.Vector3(ox, 1.2, oz + 11.5);

    // Cave rare weapons & supply crates
    const addCaveLoot = (id, itemId, label, x, z, colorHex, geoType) => {
      if (this.collectedCaveItems.has(id)) return;
      let mesh;
      if (geoType === 'axe') {
        mesh = new THREE.Group();
        const h = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.08), new THREE.MeshStandardMaterial({ color: 0x5c3c20 }));
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.06), new THREE.MeshStandardMaterial({ color: 0x9ca4ad, metalness: 0.85, roughness: 0.25 }));
        b.position.set(0.14, 0.38, 0);
        mesh.add(h, b);
        mesh.rotation.z = 0.5;
        mesh.position.set(x, 0.65, z);
      } else if (geoType === 'katana') {
        mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 1.35, 0.1),
          new THREE.MeshStandardMaterial({ color: 0xd9e2ec, metalness: 0.95, roughness: 0.15 })
        );
        mesh.rotation.z = -0.3;
        mesh.position.set(x, 0.8, z);
      } else {
        mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.48, 0.62),
          new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.78 })
        );
        mesh.position.set(x, 0.26, z);
      }
      this.scene.add(mesh);
      this.cavePickups.push({ id, itemId, label, x, y: 0.6, z, mesh, collected: false });
    };

    addCaveLoot('cave_modern_axe', 'modern_axe', 'Modern Balta', ox + 7.5, oz - 16.5, 0xaaaaaa, 'axe');
    addCaveLoot('cave_katana', 'katana', 'Katana', ox - 8.5, oz - 20.5, 0xdde5ed, 'katana');
    addCaveLoot('cave_crate_1', 'meds', 'İlaç Sandığı (+2 İlaç, +2 Kumaş)', ox + 2.5, oz - 10.5, 0x6b472b, 'crate');
    addCaveLoot('cave_crate_2', 'flare', 'Malzeme Sandığı (+2 Fişek, +2 İçki)', ox - 1.5, oz - 23.0, 0x4f4438, 'crate');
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
      // Constrain to cave interior walls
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

    // Surface tree trunks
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

    // Boulders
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
          // Spawn 3-4 pickupable logs along the felled trunk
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

    // Gentle bush cooldown tick
    for (const b of this.bushes) {
      if (b.cooldown > 0) b.cooldown -= dt;
    }
  }
}
