import * as THREE from 'three';
import { CRASH_CENTER } from './Terrain.js';

export class CrashSite {
  constructor(scene, terrain, textures, smashedIds = [], assets = null) {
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

    if (assets?.tex?.metal_diff) {
      this.metalMat = new THREE.MeshStandardMaterial({
        map: assets.tex.metal_diff,
        normalMap: assets.tex.metal_nor,
        roughnessMap: assets.tex.metal_rough,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: 0.42,
        metalness: 0.68,
        side: THREE.DoubleSide
      });
    } else {
      this.metalMat = new THREE.MeshStandardMaterial({
        map: textures.get('airplaneMetal'),
        roughness: 0.45,
        metalness: 0.55,
        side: THREE.DoubleSide
      });
    }

    this.darkMetal = new THREE.MeshStandardMaterial({
      color: 0x262a2f,
      roughness: 0.55,
      metalness: 0.72
    });
    this.seatMat = new THREE.MeshStandardMaterial({
      color: 0x234469,
      roughness: 0.88,
      metalness: 0.04
    });
    this.suitcaseMat = new THREE.MeshStandardMaterial({
      map: textures.get('suitcase'),
      roughness: 0.52,
      metalness: 0.22
    });

    this._buildFuselage();
    this._buildSuitcases();

    this.smokeOrigin = new THREE.Vector3(CRASH_CENTER.x + 6.4, baseY + 1.25, CRASH_CENTER.z - 2.4);
    this.smokeTimer = 0;

    this.manifestPos = new THREE.Vector3(CRASH_CENTER.x + 1.1, baseY + 0.9, CRASH_CENTER.z + 2.5);
    this.manifestMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.04, 0.44),
      new THREE.MeshStandardMaterial({ color: 0xe6dec8, roughness: 0.85 })
    );
    this.manifestMesh.position.copy(this.manifestPos);
    this.manifestMesh.rotation.y = 0.5;
    this.scene.add(this.manifestMesh);
  }

  _buildFuselage() {
    // Open-ended hollow airliner tube resting tilted in the clearing
    const hull = new THREE.Mesh(
      new THREE.CylinderGeometry(2.15, 2.05, 13.5, 28, 1, true, 0, Math.PI * 1.62),
      this.metalMat
    );
    hull.rotation.x = Math.PI / 2;
    hull.rotation.z = Math.PI * 0.19;
    hull.position.set(0, 1.55, 0);
    hull.castShadow = true;
    hull.receiveShadow = true;
    this.group.add(hull);

    // Structural exposed aluminum fuselage ribs recessed inside the curved shell
    const ribMat = new THREE.MeshStandardMaterial({ color: 0x4c5258, roughness: 0.35, metalness: 0.82 });
    for (const rz of [-4.2, -1.4, 1.4]) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.055, 6, 22, Math.PI * 1.15), ribMat);
      rib.position.set(0, 1.55, rz);
      rib.rotation.z = -Math.PI * 0.075;
      this.group.add(rib);
    }

    // Glowing red emergency exit sign inside broken fuselage (triggers subtle bloom!)
    const exitSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.16, 0.08),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.25, 0.2) })
    );
    exitSign.position.set(0, 3.2, 3.2);
    this.group.add(exitSign);
    this.exitLight = new THREE.PointLight(0xff2c22, 1.5, 8);
    this.exitLight.position.set(0, 2.85, 3.2);
    this.group.add(this.exitLight);

    // Overhead luggage bins recessed inside cabin
    for (const sx of [-1.25, 1.25]) {
      const bin = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.32, 8.8), this.metalMat);
      bin.position.set(sx, 2.65, -1.2);
      this.group.add(bin);
    }

    // Outer nose section resting slightly angled further ahead
    const noseGroup = new THREE.Group();
    noseGroup.position.set(-1.5, 1.35, -8.5);
    noseGroup.rotation.y = 0.35;
    noseGroup.rotation.z = -0.18;
    const noseCone = new THREE.Mesh(new THREE.ConeGeometry(1.9, 3.9, 24), this.metalMat);
    noseCone.rotation.x = -Math.PI / 2;
    noseCone.castShadow = true;
    noseGroup.add(noseCone);
    const cockpitGlass = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 0.58, 1.25),
      new THREE.MeshStandardMaterial({ color: 0x162836, roughness: 0.08, metalness: 0.92 })
    );
    cockpitGlass.position.set(0, 0.65, 0.65);
    noseGroup.add(cockpitGlass);
    this.group.add(noseGroup);

    // Interior floor deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 13.2), this.darkMetal);
    deck.position.set(0, 0.45, 0);
    deck.receiveShadow = true;
    this.group.add(deck);

    // Twin rows of contoured airline seats with headrests
    const headCloth = new THREE.MeshStandardMaterial({ color: 0xc9c4ba, roughness: 0.9 });
    for (let rz = -4.8; rz <= 4.8; rz += 1.6) {
      for (const sx of [-1.05, 1.05]) {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.4, 0.58), this.seatMat);
        seat.position.set(sx, 0.78, rz);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.82, 0.14), this.seatMat);
        back.position.set(sx, 1.22, rz - 0.22);
        const antimacassar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.16), headCloth);
        antimacassar.position.set(sx, 1.5, rz - 0.22);
        this.group.add(seat, back, antimacassar);
      }
    }

    // Detached right wing & burning jet engine core (emissive orange catches bloom!)
    const wing = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.26, 2.7), this.metalMat);
    wing.position.set(7.2, 0.45, -1.6);
    wing.rotation.set(0.08, -0.35, -0.09);
    wing.castShadow = true;
    wing.receiveShadow = true;
    this.group.add(wing);

    const engineGroup = new THREE.Group();
    engineGroup.position.set(6.4, 0.65, -2.4);
    engineGroup.rotation.z = -0.32;
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.74, 2.5, 20), this.darkMetal);
    engine.rotation.x = Math.PI / 2;
    engine.castShadow = true;
    const engineGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.55, 16),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.75, 0.18) })
    );
    engineGlow.position.set(0, 0, 1.26);
    engineGroup.add(engine, engineGlow);
    this.engineLight = new THREE.PointLight(0xff6b22, 2.6, 9);
    this.engineLight.position.set(0, 0.2, 1.5);
    engineGroup.add(this.engineLight);
    this.group.add(engineGroup);

    // Detached tail stabilizer with flush airline stripe
    const tailGroup = new THREE.Group();
    tailGroup.position.set(-7.5, 1.5, 7.6);
    tailGroup.rotation.set(0.18, 0.55, 0.25);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.8, 2.9), this.metalMat);
    tail.castShadow = true;
    const tailStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.72, 2.92),
      new THREE.MeshStandardMaterial({ color: 0xa12620, roughness: 0.45, metalness: 0.35 })
    );
    tailStripe.position.set(0, 0.55, 0);
    tailGroup.add(tail, tailStripe);
    this.group.add(tailGroup);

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
    const latchMat = new THREE.MeshStandardMaterial({ color: 0xc2c8ce, metalness: 0.9, roughness: 0.25 });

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

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.06), this.darkMetal);
      handle.position.set(0, 0.12, 0.28);
      const latchL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.04), latchMat);
      latchL.position.set(-0.22, 0.12, 0.28);
      const latchR = latchL.clone();
      latchR.position.x = 0.22;
      g.add(handle, latchL, latchR);

      const smashed = this.smashedIds.has(id);
      if (smashed) {
        lid.rotation.x = -2.1;
        lid.position.set(0, 0.22, -0.36);
      }

      this.scene.add(g);
      this.suitcases.push({ id, x: wx, y: wy + 0.25, z: wz, group: g, lid, smashed });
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
      if (Math.random() < 0.45) particles.burstFlame(this.smokeOrigin, 0.65);
      this.smokeTimer = 0.22;
    }
    if (this.exitLight) {
      this.exitLight.intensity = 1.2 + Math.sin(performance.now() * 0.008) * 0.45;
    }
    if (this.engineLight) {
      this.engineLight.intensity = 2.1 + Math.random() * 0.9;
    }
  }
}
