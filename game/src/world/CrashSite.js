import * as THREE from 'three';
import { CRASH_CENTER } from './Terrain.js';

export class CrashSite {
  constructor(scene, terrain, textures, smashedIds = []) {
    this.scene = scene;
    this.terrain = terrain;
    this.colliders = [];
    this.suitcases = [];
    this.smashedIds = new Set(smashedIds);
    this.manifestFound = false;

    const baseY = terrain.getHeightAt(CRASH_CENTER.x, CRASH_CENTER.z);
    this.group = new THREE.Group();
    this.group.position.set(CRASH_CENTER.x, baseY, CRASH_CENTER.z);
    this.scene.add(this.group);

    this.metalMat = new THREE.MeshStandardMaterial({
      map: textures.get('airplaneMetal'),
      roughness: 0.45,
      metalness: 0.55,
      side: THREE.DoubleSide
    });
    this.darkMetal = new THREE.MeshStandardMaterial({
      color: 0x2a2e33,
      roughness: 0.65,
      metalness: 0.6
    });
    this.seatMat = new THREE.MeshStandardMaterial({
      color: 0x24466b,
      roughness: 0.85,
      metalness: 0.05
    });
    this.suitcaseMat = new THREE.MeshStandardMaterial({
      map: textures.get('suitcase'),
      roughness: 0.6,
      metalness: 0.15
    });

    this._buildFuselage(baseY);
    this._buildSuitcases(textures);

    // Smoking engine plume emitter world position
    this.smokeOrigin = new THREE.Vector3(CRASH_CENTER.x + 6.4, baseY + 1.25, CRASH_CENTER.z - 2.4);
    this.smokeTimer = 0;

    // Passenger manifest inside cabin
    this.manifestPos = new THREE.Vector3(CRASH_CENTER.x + 1.1, baseY + 0.9, CRASH_CENTER.z + 2.5);
    this.manifestMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.04, 0.44),
      new THREE.MeshStandardMaterial({ color: 0xe6dec8, roughness: 0.9 })
    );
    this.manifestMesh.position.copy(this.manifestPos);
    this.manifestMesh.rotation.y = 0.5;
    this.scene.add(this.manifestMesh);
  }

  _buildFuselage(baseY) {
    // Open-ended hollow airliner tube resting tilted in the clearing
    const hull = new THREE.Mesh(
      new THREE.CylinderGeometry(2.15, 2.05, 13.5, 20, 1, true, 0, Math.PI * 1.62),
      this.metalMat
    );
    hull.rotation.x = Math.PI / 2;
    hull.rotation.z = Math.PI * 0.19;
    hull.position.set(0, 1.55, 0);
    hull.castShadow = true;
    hull.receiveShadow = true;
    this.group.add(hull);

    // Outer nose section resting slightly angled further ahead
    const noseGroup = new THREE.Group();
    noseGroup.position.set(-1.5, 1.35, -8.5);
    noseGroup.rotation.y = 0.35;
    noseGroup.rotation.z = -0.18;
    const noseCone = new THREE.Mesh(
      new THREE.ConeGeometry(1.9, 3.8, 16),
      this.metalMat
    );
    noseCone.rotation.x = -Math.PI / 2;
    noseCone.castShadow = true;
    noseGroup.add(noseCone);
    const cockpitGlass = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.55, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x182530, roughness: 0.15, metalness: 0.8 })
    );
    cockpitGlass.position.set(0, 0.65, 0.65);
    noseGroup.add(cockpitGlass);
    this.group.add(noseGroup);

    // Interior floor deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 13.2), this.darkMetal);
    deck.position.set(0, 0.45, 0);
    deck.receiveShadow = true;
    this.group.add(deck);

    // Twin rows of airline seats
    for (let rz = -4.8; rz <= 4.8; rz += 1.6) {
      for (const sx of [-1.05, 1.05]) {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.42, 0.55), this.seatMat);
        seat.position.set(sx, 0.78, rz);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.82, 0.14), this.seatMat);
        back.position.set(sx, 1.22, rz - 0.22);
        this.group.add(seat, back);
      }
    }

    // Detached right wing & tail stabilizer across clearing
    const wing = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.28, 2.7), this.metalMat);
    wing.position.set(7.2, 0.45, -1.6);
    wing.rotation.set(0.08, -0.35, -0.09);
    wing.castShadow = true;
    wing.receiveShadow = true;
    this.group.add(wing);

    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 2.4, 14), this.darkMetal);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(6.4, 0.65, -2.4);
    engine.rotation.z = -0.32;
    engine.castShadow = true;
    this.group.add(engine);

    const tailGroup = new THREE.Group();
    tailGroup.position.set(-7.5, 1.5, 7.6);
    tailGroup.rotation.set(0.18, 0.55, 0.25);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.8, 2.9), this.metalMat);
    tail.castShadow = true;
    const tailStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.72, 2.92),
      new THREE.MeshStandardMaterial({ color: 0xa12620, roughness: 0.48 })
    );
    tailStripe.position.set(0, 0.55, 0);
    tailGroup.add(tail, tailStripe);
    this.group.add(tailGroup);

    // Side hull collision circles (walkable down the open center aisle)
    for (let rz = -5.5; rz <= 5.5; rz += 2.2) {
      this.colliders.push({ x: CRASH_CENTER.x - 1.9, z: CRASH_CENTER.z + rz, r: 0.65 });
      this.colliders.push({ x: CRASH_CENTER.x + 1.9, z: CRASH_CENTER.z + rz, r: 0.65 });
    }
    this.colliders.push({ x: CRASH_CENTER.x - 1.5, z: CRASH_CENTER.z - 8.5, r: 1.8 });
    this.colliders.push({ x: CRASH_CENTER.x + 6.4, z: CRASH_CENTER.z - 2.4, r: 1.1 });
  }

  _buildSuitcases() {
    const offsets = [
      [3.5, 5.2], [5.1, 3.8], [2.4, 7.8], [-3.8, 4.9], [-5.2, 2.1],
      [6.2, 7.4], [8.5, 2.8], [-4.5, -2.5], [4.6, -5.8], [7.8, -5.2],
      [-6.8, -5.1], [0.8, 9.6], [-2.5, 10.4], [4.1, 11.1]
    ];
    const palette = [0x6e7e8f, 0x9b5a4d, 0x4c7c71, 0x807c64, 0x9e3f3f, 0x576b91];

    offsets.forEach(([ox, oz], idx) => {
      const id = `sc_${idx}`;
      const wx = CRASH_CENTER.x + ox;
      const wz = CRASH_CENTER.z + oz;
      const wy = this.terrain.getHeightAt(wx, wz);

      const g = new THREE.Group();
      g.position.set(wx, wy + 0.17, wz);
      g.rotation.y = idx * 1.13;

      const mat = this.suitcaseMat.clone();
      mat.color.setHex(palette[idx % palette.length]);

      const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.24, 0.54), mat);
      base.castShadow = true;
      base.receiveShadow = true;
      g.add(base);

      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.1, 0.54), mat);
      lid.position.set(0, 0.16, 0);
      lid.castShadow = true;
      g.add(lid);

      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.04, 0.06),
        this.darkMetal
      );
      handle.position.set(0, 0.12, 0.28);
      g.add(handle);

      const smashed = this.smashedIds.has(id);
      if (smashed) {
        lid.rotation.x = -2.1;
        lid.position.set(0, 0.22, -0.36);
      }

      this.scene.add(g);
      this.suitcases.push({
        id,
        x: wx,
        y: wy + 0.25,
        z: wz,
        group: g,
        lid,
        smashed
      });
    });
  }

  smashSuitcase(sc, particles, audio) {
    if (!sc || sc.smashed) return null;
    sc.smashed = true;
    this.smashedIds.add(sc.id);
    sc.lid.rotation.x = -2.1;
    sc.lid.position.set(0, 0.22, -0.36);
    if (particles) particles.burstSuitcase(new THREE.Vector3(sc.x, sc.y + 0.2, sc.z));
    if (audio) audio.playSuitcaseSmash();

    const pool = [
      [{ id: 'cloth', qty: 2 }, { id: 'soda', qty: 1 }],
      [{ id: 'cloth', qty: 3 }, { id: 'snack', qty: 1 }],
      [{ id: 'meds', qty: 1 }, { id: 'cloth', qty: 1 }],
      [{ id: 'booze', qty: 1 }, { id: 'cloth', qty: 2 }],
      [{ id: 'rope', qty: 1 }, { id: 'soda', qty: 1 }],
      [{ id: 'flare', qty: 1 }, { id: 'snack', qty: 2 }]
    ];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  getNearbySuitcase(pos, maxDist = 2.6) {
    let best = null;
    let bestD = maxDist;
    for (const sc of this.suitcases) {
      if (sc.smashed) continue;
      const d = Math.hypot(pos.x - sc.x, pos.z - sc.z);
      if (d < bestD) { bestD = d; best = sc; }
    }
    return best;
  }

  update(dt, particles, isCave) {
    if (isCave) return;
    this.smokeTimer -= dt;
    if (this.smokeTimer <= 0 && particles) {
      particles.burstSmoke(this.smokeOrigin, true);
      this.smokeTimer = 0.22;
    }
  }
}
