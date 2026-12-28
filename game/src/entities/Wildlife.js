import * as THREE from 'three';

export class Wildlife {
  constructor(scene, terrain) {
    this.scene = scene;
    this.terrain = terrain;
    this.animals = [];

    const deerMat = new THREE.MeshStandardMaterial({ color: 0x7c5534, roughness: 0.88 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xcab99c, roughness: 0.92 });
    const antlerMat = new THREE.MeshStandardMaterial({ color: 0x5c4732, roughness: 0.8 });
    const rabbitMat = new THREE.MeshStandardMaterial({ color: 0xb2a595, roughness: 0.92 });
    const lizardMat = new THREE.MeshStandardMaterial({ color: 0x3b6e3c, roughness: 0.62 });
    const birdMat = new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.78 });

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
        let wingL = null, wingR = null;

        if (kind === 'deer') {
          hp = 35; dropQty = 2;
          const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.72, 6, 12), deerMat);
          body.rotation.x = Math.PI / 2;
          body.position.set(0, 0.88, 0);
          body.castShadow = true;
          const tail = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 7), bellyMat);
          tail.position.set(0, 0.94, -0.56);
          const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.36, 5, 10), deerMat);
          neck.position.set(0, 1.24, 0.42);
          neck.rotation.x = -0.45;
          const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.2, 5, 10), deerMat);
          head.rotation.x = Math.PI / 2;
          head.position.set(0, 1.48, 0.56);
          // Antlers
          for (const sx of [-0.08, 0.08]) {
            const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.38, 5), antlerMat);
            ant.position.set(sx, 1.68, 0.5);
            ant.rotation.z = sx < 0 ? 0.38 : -0.38;
            g.add(ant);
          }
          for (const [lx, lz] of [[-0.15, -0.36], [0.15, -0.36], [-0.15, 0.34], [0.15, 0.34]]) {
            const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.62, 5, 8), deerMat);
            leg.position.set(lx, 0.36, lz);
            leg.castShadow = true;
            g.add(leg);
          }
          g.add(body, tail, neck, head);
        } else if (kind === 'rabbit') {
          hp = 12;
          const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), rabbitMat);
          body.scale.set(0.95, 0.85, 1.3);
          body.position.set(0, 0.14, 0);
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 9, 8), rabbitMat);
          head.position.set(0, 0.24, 0.16);
          for (const sx of [-0.048, 0.048]) {
            const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.14, 4, 6), rabbitMat);
            ear.position.set(sx, 0.38, 0.12);
            ear.rotation.x = -0.25;
            g.add(ear);
          }
          g.add(body, head);
        } else if (kind === 'lizard') {
          hp = 14; dropId = 'lizard_skin';
          const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.38, 4, 8), lizardMat);
          body.rotation.x = Math.PI / 2;
          body.position.set(0, 0.07, 0);
          const tail = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.32, 6), lizardMat);
          tail.rotation.x = -Math.PI / 2;
          tail.position.set(0, 0.06, -0.35);
          g.add(body, tail);
        } else {
          hp = 10; dropId = 'feather'; dropQty = 5;
          const body = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.32, 8), birdMat);
          body.rotation.x = Math.PI / 2;
          body.position.set(0, 0.18, 0);
          wingL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.15), birdMat);
          wingL.position.set(-0.18, 0.2, 0);
          wingR = wingL.clone();
          wingR.position.x = 0.18;
          g.add(body, wingL, wingR);
        }

        g.position.set(x, y, z);
        scene.add(g);
        this.animals.push({
          kind, x, y, z, yaw: Math.random() * Math.PI * 2,
          hp, dropId, dropQty, dead: false, looted: false,
          fleeTimer: 0, wanderTimer: 2 + Math.random() * 4,
          targetX: x, targetZ: z, mesh: g, wingL, wingR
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
        } else a.fleeTimer = 5.0;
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
    const now = performance.now() * 0.008;

    for (const a of this.animals) {
      if (a.dead) continue;
      const dx = a.x - player.pos.x;
      const dz = a.z - player.pos.z;
      const dist = Math.hypot(dx, dz);

      const fleeRange = (a.kind === 'deer' ? 14 : 8) * stealth;
      if (dist < fleeRange) a.fleeTimer = 3.5;

      let speed = 1.4, mx = 0, mz = 0;

      if (a.fleeTimer > 0) {
        a.fleeTimer -= dt;
        mx = dx / (dist || 1); mz = dz / (dist || 1);
        speed = a.kind === 'deer' ? 6.2 : a.kind === 'rabbit' ? 4.4 : 3.2;
      } else {
        a.wanderTimer -= dt;
        if (a.wanderTimer <= 0) {
          a.targetX = a.x + (Math.random() - 0.5) * 16;
          a.targetZ = a.z + (Math.random() - 0.5) * 16;
          a.wanderTimer = 3 + Math.random() * 5;
        }
        const tdx = a.targetX - a.x, tdz = a.targetZ - a.z;
        const td = Math.hypot(tdx, tdz) || 1;
        if (td > 1.5) { mx = tdx / td; mz = tdz / td; }
      }

      if (Math.hypot(mx, mz) > 0.05) {
        const nx = a.x + mx * speed * dt;
        const nz = a.z + mz * speed * dt;
        const ny = this.terrain.getHeightAt(nx, nz);
        if (ny > 1.6 && Math.hypot(nx, nz) < 72) {
          a.x = nx; a.z = nz; a.y = ny;
          a.yaw = Math.atan2(mx, mz);
        } else a.wanderTimer = 0;
      }

      if (a.kind === 'bird' && a.wingL && a.wingR) {
        const flap = Math.sin(now * 1.4 + a.x) * 0.6;
        a.wingL.rotation.z = flap;
        a.wingR.rotation.z = -flap;
      }

      const hover = a.kind === 'bird' ? 1.7 + Math.sin(now * 0.5 + a.x) * 0.45 : 0;
      a.mesh.position.set(a.x, a.y + hover, a.z);
      a.mesh.rotation.y = a.yaw;
    }
  }
}
