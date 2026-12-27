import * as THREE from 'three';

export class Wildlife {
  constructor(scene, terrain) {
    this.scene = scene;
    this.terrain = terrain;
    this.animals = [];

    const deerMat = new THREE.MeshStandardMaterial({ color: 0x7c5534, roughness: 0.88 });
    const rabbitMat = new THREE.MeshStandardMaterial({ color: 0xb2a595, roughness: 0.92 });
    const lizardMat = new THREE.MeshStandardMaterial({ color: 0x3b6e3c, roughness: 0.72 });
    const birdMat = new THREE.MeshStandardMaterial({ color: 0x2f343b, roughness: 0.8 });

    const spawn = (kind, count) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = 14 + Math.random() * 44;
        const x = Math.cos(a) * d;
        const z = Math.sin(a) * d;
        const y = terrain.getHeightAt(x, z);
        if (y < 2.2) continue;

        const g = new THREE.Group();
        let hp = 15, dropId = 'raw_meat', dropQty = 1;

        if (kind === 'deer') {
          hp = 35;
          dropQty = 2;
          const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 1.05), deerMat);
          body.position.set(0, 0.86, 0);
          body.castShadow = true;
          const neck = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.22), deerMat);
          neck.position.set(0, 1.25, 0.42);
          const head = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.34), deerMat);
          head.position.set(0, 1.48, 0.55);
          for (const [lx, lz] of [[-0.16, -0.35], [0.16, -0.35], [-0.16, 0.35], [0.16, 0.35]]) {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.65, 0.1), deerMat);
            leg.position.set(lx, 0.34, lz);
            g.add(leg);
          }
          g.add(body, neck, head);
        } else if (kind === 'rabbit') {
          hp = 12;
          const body = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.38), rabbitMat);
          body.position.set(0, 0.14, 0);
          const ear1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.05), rabbitMat);
          ear1.position.set(-0.06, 0.32, 0.12);
          const ear2 = ear1.clone();
          ear2.position.x = 0.06;
          g.add(body, ear1, ear2);
        } else if (kind === 'lizard') {
          hp = 14;
          dropId = 'lizard_skin';
          const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.62), lizardMat);
          body.position.set(0, 0.08, 0);
          g.add(body);
        } else {
          hp = 10;
          dropId = 'feather';
          dropQty = 5;
          const body = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 6), birdMat);
          body.rotation.x = Math.PI / 2;
          body.position.set(0, 0.18, 0);
          const wing = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.18), birdMat);
          wing.position.set(0, 0.22, 0);
          g.add(body, wing);
        }

        g.position.set(x, y, z);
        scene.add(g);
        this.animals.push({
          kind,
          x, y, z,
          yaw: Math.random() * Math.PI * 2,
          hp,
          dropId,
          dropQty,
          dead: false,
          looted: false,
          fleeTimer: 0,
          wanderTimer: 2 + Math.random() * 4,
          targetX: x,
          targetZ: z,
          mesh: g
        });
      }
    };

    spawn('deer', 4);
    spawn('rabbit', 6);
    spawn('lizard', 6);
    spawn('bird', 6);
  }

  hitNear(pos, dmg, particles, audio) {
    for (const a of this.animals) {
      if (a.dead) continue;
      if (Math.hypot(pos.x - a.x, pos.z - a.z) < 1.15 && Math.abs(pos.y - (a.y + 0.6)) < 1.3) {
        a.hp -= dmg;
        if (particles) particles.burstBlood(new THREE.Vector3(a.x, a.y + 0.4, a.z));
        if (audio) audio.playHitFlesh();
        if (a.hp <= 0) {
          a.dead = true;
          a.mesh.rotation.z = Math.PI / 2;
          a.mesh.position.y = a.y + 0.12;
        } else {
          a.fleeTimer = 5.0;
        }
        return true;
      }
    }
    return false;
  }

  getNearbyCorpse(pos, maxDist = 2.4) {
    for (const a of this.animals) {
      if (a.dead && !a.looted && Math.hypot(pos.x - a.x, pos.z - a.z) < maxDist) return a;
    }
    return null;
  }

  loot(a) {
    if (!a || !a.dead || a.looted) return null;
    a.looted = true;
    a.mesh.visible = false;
    return { id: a.dropId, qty: a.dropQty };
  }

  update(dt, player) {
    if (player.isCave) return;
    const stealth = player.getStealthFactor();

    for (const a of this.animals) {
      if (a.dead) continue;
      const dx = a.x - player.pos.x;
      const dz = a.z - player.pos.z;
      const dist = Math.hypot(dx, dz);

      const fleeRange = (a.kind === 'deer' ? 14 : 8) * stealth;
      if (dist < fleeRange) a.fleeTimer = 3.5;

      let speed = 1.4;
      let mx = 0, mz = 0;

      if (a.fleeTimer > 0) {
        a.fleeTimer -= dt;
        mx = dx / (dist || 1);
        mz = dz / (dist || 1);
        speed = a.kind === 'deer' ? 6.2 : a.kind === 'rabbit' ? 4.4 : 3.2;
      } else {
        a.wanderTimer -= dt;
        if (a.wanderTimer <= 0) {
          a.targetX = a.x + (Math.random() - 0.5) * 16;
          a.targetZ = a.z + (Math.random() - 0.5) * 16;
          a.wanderTimer = 3 + Math.random() * 5;
        }
        const tdx = a.targetX - a.x;
        const tdz = a.targetZ - a.z;
        const td = Math.hypot(tdx, tdz) || 1;
        if (td > 1.5) {
          mx = tdx / td;
          mz = tdz / td;
        }
      }

      if (Math.hypot(mx, mz) > 0.05) {
        const nx = a.x + mx * speed * dt;
        const nz = a.z + mz * speed * dt;
        const ny = this.terrain.getHeightAt(nx, nz);
        if (ny > 1.6 && Math.hypot(nx, nz) < 72) {
          a.x = nx;
          a.z = nz;
          a.y = ny;
          a.yaw = Math.atan2(mx, mz);
        } else {
          a.wanderTimer = 0;
        }
      }

      const hover = a.kind === 'bird' ? 1.4 + Math.sin(performance.now() * 0.004 + a.x) * 0.45 : 0;
      a.mesh.position.set(a.x, a.y + hover, a.z);
      a.mesh.rotation.y = a.yaw;
    }
  }
}
