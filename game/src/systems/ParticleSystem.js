import * as THREE from 'three';

const MAX_PARTICLES = 260;

export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.geom = new THREE.BoxGeometry(1, 1, 1);
    this.mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    this.mesh = new THREE.InstancedMesh(this.geom, this.mat, MAX_PARTICLES);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    this.particles = [];
    this.dummy = new THREE.Object3D();
    this.colorTmp = new THREE.Color();

    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0, y: -999, z: 0,
        vx: 0, vy: 0, vz: 0,
        size: 0.1,
        grow: 0,
        life: 0,
        maxLife: 1,
        gravity: 9.8,
        r: 1, g: 1, b: 1
      });
      this.dummy.position.set(0, -999, 0);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
      this.mesh.setColorAt(i, this.colorTmp.setHex(0xffffff));
    }

    this.cursor = 0;
    this.scene.add(this.mesh);
  }

  emit(x, y, z, count, opts = {}) {
    const {
      speed = 3.2,
      upSpeed = 2.4,
      size = 0.09,
      grow = 0,
      life = 0.65,
      gravity = 9.8,
      color = 0xc9965c,
      spread = 0.35
    } = opts;

    const baseColor = new THREE.Color(color);

    for (let i = 0; i < count; i++) {
      const p = this.particles[this.cursor];
      this.cursor = (this.cursor + 1) % MAX_PARTICLES;
      p.active = true;
      p.x = x + (Math.random() - 0.5) * spread;
      p.y = y + (Math.random() - 0.5) * spread;
      p.z = z + (Math.random() - 0.5) * spread;
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.4 + Math.random() * 0.8);
      p.vx = Math.cos(ang) * spd;
      p.vz = Math.sin(ang) * spd;
      p.vy = upSpeed * (0.5 + Math.random() * 0.9);
      p.size = size * (0.7 + Math.random() * 0.6);
      p.grow = grow;
      p.maxLife = life * (0.75 + Math.random() * 0.5);
      p.life = p.maxLife;
      p.gravity = gravity;
      const shade = 0.82 + Math.random() * 0.36;
      p.r = Math.min(1, baseColor.r * shade);
      p.g = Math.min(1, baseColor.g * shade);
      p.b = Math.min(1, baseColor.b * shade);
    }
  }

  burstWood(pos) {
    this.emit(pos.x, pos.y, pos.z, 10, {
      speed: 2.8, upSpeed: 2.6, size: 0.075, life: 0.55, gravity: 11, color: 0xb9854d, spread: 0.25
    });
  }

  burstBlood(pos) {
    this.emit(pos.x, pos.y, pos.z, 9, {
      speed: 2.5, upSpeed: 2.1, size: 0.07, life: 0.48, gravity: 12, color: 0x9e1c1c, spread: 0.25
    });
  }

  burstSuitcase(pos) {
    this.emit(pos.x, pos.y, pos.z, 12, {
      speed: 3.4, upSpeed: 3.1, size: 0.08, life: 0.7, gravity: 10, color: 0xd0c6b5, spread: 0.4
    });
  }

  burstSmoke(pos, dark = true) {
    this.emit(pos.x, pos.y, pos.z, 1, {
      speed: 0.6, upSpeed: 1.85, size: 0.42, grow: 0.65, life: 3.6, gravity: -0.25,
      color: dark ? 0x262626 : 0x6f6c66, spread: 0.45
    });
  }

  burstFlame(pos, scale = 1) {
    this.emit(pos.x, pos.y, pos.z, 1, {
      speed: 0.35 * scale, upSpeed: 1.4 * scale, size: 0.14 * scale, grow: -0.1,
      life: 0.45, gravity: -0.9,
      color: Math.random() > 0.35 ? 0xff7b1f : 0xffd04a, spread: 0.26 * scale
    });
  }

  update(dt) {
    let dirty = false;
    let colorDirty = false;

    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      dirty = true;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        this.dummy.scale.set(0, 0, 0);
        this.dummy.position.set(0, -999, 0);
        this.dummy.updateMatrix();
        this.mesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }

      p.vy -= p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.size = Math.max(0.01, p.size + p.grow * dt);

      const t = p.life / p.maxLife;
      const s = p.size * (p.grow > 0 ? 1 : Math.max(0.15, t));

      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.life * 4, p.life * 3, 0);
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);

      this.colorTmp.setRGB(p.r, p.g, p.b);
      this.mesh.setColorAt(i, this.colorTmp);
      colorDirty = true;
    }

    if (dirty) this.mesh.instanceMatrix.needsUpdate = true;
    if (colorDirty && this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
