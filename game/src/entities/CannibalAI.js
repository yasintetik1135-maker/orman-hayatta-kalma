import * as THREE from 'three';
import { CAVE_ORIGIN } from '../world/Terrain.js';

export class CannibalAI {
  constructor(scene, terrain, textures) {
    this.scene = scene;
    this.terrain = terrain;
    this.enemies = [];
    this.spawnTimer = 115; // Day 1 morning grace period (~2 min)
    this.lootDrops = [];

    this.skinMat = new THREE.MeshStandardMaterial({
      map: textures.get('cannibalSkin'),
      roughness: 0.72
    });
    this.paleMat = new THREE.MeshStandardMaterial({ color: 0xb7b1a8, roughness: 0.65 });
    this.eyeMat = new THREE.MeshBasicMaterial({ color: 0xe6e6dc });
    this.clubMat = new THREE.MeshStandardMaterial({ color: 0x4d3421, roughness: 0.88 });
    this.boneMat = new THREE.MeshStandardMaterial({ color: 0xd9cfb8, roughness: 0.75 });

    // Spawn permanent Cave Brute & Pale Crawler inside the cavern
    this._spawnEnemy('brute', CAVE_ORIGIN.x + 1.5, CAVE_ORIGIN.z - 16.5, true);
    this._spawnEnemy('scout', CAVE_ORIGIN.x - 4.0, CAVE_ORIGIN.z - 8.5, true);
  }

  _buildCannibalMesh(kind) {
    const g = new THREE.Group();
    const isBrute = kind === 'brute';
    const mat = isBrute ? this.paleMat : this.skinMat;
    const scale = isBrute ? 1.28 : 1.0;

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.28), mat);
    torso.position.set(0, 1.15, 0);
    torso.castShadow = true;
    g.add(torso);

    // Head + eerie pale eyes
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 8), mat);
    head.position.set(0, 1.68, 0.04);
    head.castShadow = true;
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.025, 5, 5), this.eyeMat);
    eyeL.position.set(-0.07, 1.71, 0.2);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.07;
    g.add(head, eyeL, eyeR);

    // Limbs
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.78, 0.16), mat);
    legL.position.set(-0.14, 0.4, 0);
    const legR = legL.clone();
    legR.position.x = 0.14;

    const armL = new THREE.Group();
    armL.position.set(-0.31, 1.44, 0);
    const armLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.68, 0.13), mat);
    armLMesh.position.set(0, -0.32, 0);
    armL.add(armLMesh);

    const armR = new THREE.Group();
    armR.position.set(0.31, 1.44, 0);
    const armRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.68, 0.13), mat);
    armRMesh.position.set(0, -0.32, 0);
    armR.add(armRMesh);

    // Weapon club on warrior/brute
    if (kind !== 'scout') {
      const club = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.055, 0.72, 6), this.clubMat);
      club.position.set(0, -0.62, 0.2);
      club.rotation.x = Math.PI * 0.42;
      armR.add(club);
    }

    // Extra creepy mutant arm on Cave Brute
    if (isBrute) {
      const extraArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.12), mat);
      extraArm.position.set(-0.28, 1.15, 0.18);
      extraArm.rotation.x = -0.7;
      g.add(extraArm);
    }

    g.add(legL, legR, armL, armR);
    g.scale.setScalar(scale);

    return { group: g, legL, legR, armL, armR };
  }

  _spawnEnemy(kind, x, z, isCave = false) {
    const y = isCave ? this.terrain.getCaveHeightAt(x, z) : this.terrain.getHeightAt(x, z);
    const parts = this._buildCannibalMesh(kind);
    parts.group.position.set(x, y, z);
    this.scene.add(parts.group);

    this.enemies.push({
      id: `can_${Date.now()}_${Math.random()}`,
      kind,
      isCave,
      x, y, z,
      yaw: 0,
      hp: kind === 'brute' ? 140 : kind === 'warrior' ? 78 : 52,
      maxHp: kind === 'brute' ? 140 : kind === 'warrior' ? 78 : 52,
      state: 'patrol', // patrol | stalk | chase | windup | retreat | dead
      stateTimer: 3 + Math.random() * 4,
      attackCooldown: 1.0,
      windupTimer: 0,
      burnTimer: 0,
      burnTick: 0,
      dead: false,
      looted: false,
      deathTimer: 0,
      walkPhase: Math.random() * 6,
      targetX: x,
      targetZ: z,
      ...parts
    });
  }

  spawnNearPlayer(player, isNight = false) {
    const surfaceCount = this.enemies.filter((e) => !e.isCave && !e.dead).length;
    if (surfaceCount >= 6) return;
    const ang = Math.random() * Math.PI * 2;
    const dist = isNight ? 18 + Math.random() * 10 : 24 + Math.random() * 10;
    const x = Math.max(-68, Math.min(68, player.pos.x + Math.cos(ang) * dist));
    const z = Math.max(-62, Math.min(58, player.pos.z + Math.sin(ang) * dist));
    const y = this.terrain.getHeightAt(x, z);
    if (y < 2.0) return;
    const kind = isNight && Math.random() < 0.65 ? 'warrior' : Math.random() < 0.45 ? 'warrior' : 'scout';
    this._spawnEnemy(kind, x, z, false);
  }

  damageEnemy(e, dmg, ignite = false, particles, audio) {
    if (!e || e.dead) return;
    e.hp -= dmg;
    if (ignite) e.burnTimer = 5.5;
    if (particles) particles.burstBlood(new THREE.Vector3(e.x, e.y + 1.15, e.z));
    if (audio) audio.playHitFlesh();

    if (e.hp <= 0) {
      e.dead = true;
      e.state = 'dead';
      e.group.rotation.x = -Math.PI / 2;
      e.group.position.y = e.y + 0.16;
      e.deathTimer = 60;
      if (audio) audio.playCannibalScream(0.24);
    } else if (e.hp < e.maxHp * 0.28 && e.kind === 'scout') {
      e.state = 'retreat';
      e.stateTimer = 6;
    } else {
      e.state = 'chase';
      e.stateTimer = 12;
    }
  }

  lootDeadEnemy(e) {
    if (!e || !e.dead || e.looted) return null;
    e.looted = true;
    e.deathTimer = 1.5;
    return [
      { id: 'bone', qty: e.kind === 'brute' ? 4 : 2 },
      { id: 'skull', qty: 1 }
    ];
  }

  getNearbyCorpse(pos, maxDist = 2.6) {
    for (const e of this.enemies) {
      if (e.dead && !e.looted && Math.hypot(pos.x - e.x, pos.z - e.z) < maxDist) return e;
    }
    return null;
  }

  update(dt, player, sky, buildings, particles, audio, onHitPlayer) {
    // Periodic surface patrols (respecting Day 1 grace period)
    if (!player.isCave) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        const isNight = sky.isNight;
        this.spawnNearPlayer(player, isNight);
        const dayScale = Math.max(0.55, 1 - (sky.day - 1) * 0.12);
        this.spawnTimer = (isNight ? 32 : 58) * dayScale + Math.random() * 20;
      }
    }

    const stealth = player.getStealthFactor();

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.dead) {
        e.deathTimer -= dt;
        if (e.deathTimer <= 0) {
          this.scene.remove(e.group);
          this.enemies.splice(i, 1);
        }
        continue;
      }

      // Skip inactive zone enemies for FPS
      if (e.isCave !== player.isCave) continue;

      // Burning damage over time
      if (e.burnTimer > 0) {
        e.burnTimer -= dt;
        e.burnTick -= dt;
        if (Math.random() < 0.45 && particles) {
          particles.burstFlame(new THREE.Vector3(e.x, e.y + 1.0, e.z), 0.9);
        }
        if (e.burnTick <= 0) {
          e.burnTick = 0.65;
          this.damageEnemy(e, 10, false, particles, null);
          if (e.dead) continue;
        }
      }

      const dx = player.pos.x - e.x;
      const dz = player.pos.z - e.z;
      const dist = Math.hypot(dx, dz);

      const detectRange = (sky.isNight ? 24 : 19) * stealth;
      const nearEffigy = !e.isCave && buildings.isNearLitEffigy(new THREE.Vector3(e.x, e.y, e.z));

      if (nearEffigy && e.kind !== 'brute') {
        e.state = 'retreat';
        e.stateTimer = 4;
      }

      e.stateTimer -= dt;
      if (e.attackCooldown > 0) e.attackCooldown -= dt;

      let speed = 0;
      let moveX = 0;
      let moveZ = 0;

      if (e.state === 'patrol') {
        if (dist < detectRange) {
          e.state = e.kind === 'scout' && !sky.isNight && Math.random() < 0.55 ? 'stalk' : 'chase';
          e.stateTimer = 5 + Math.random() * 4;
          if (audio) audio.playCannibalScream(0.22);
        } else {
          if (e.stateTimer <= 0 || Math.hypot(e.targetX - e.x, e.targetZ - e.z) < 2) {
            e.targetX = e.x + (Math.random() - 0.5) * 18;
            e.targetZ = e.z + (Math.random() - 0.5) * 18;
            e.stateTimer = 4 + Math.random() * 4;
          }
          const tdx = e.targetX - e.x;
          const tdz = e.targetZ - e.z;
          const td = Math.hypot(tdx, tdz) || 1;
          moveX = tdx / td;
          moveZ = tdz / td;
          speed = 2.1;
        }
      } else if (e.state === 'stalk') {
        // Creeps at edge of view and stares
        if (dist < 10) {
          e.state = 'chase';
          e.stateTimer = 9;
        } else if (e.stateTimer <= 0) {
          e.state = Math.random() < 0.55 ? 'chase' : 'retreat';
          e.stateTimer = 6;
        }
        e.yaw = Math.atan2(dx, dz);
      } else if (e.state === 'retreat') {
        moveX = -dx / (dist || 1);
        moveZ = -dz / (dist || 1);
        speed = 4.5;
        if (dist > 34 || e.stateTimer <= 0) {
          e.state = 'patrol';
          e.stateTimer = 5;
        }
      } else if (e.state === 'windup') {
        e.yaw = Math.atan2(dx, dz);
        e.windupTimer -= dt;
        e.armR.rotation.x = -2.2;
        if (e.windupTimer <= 0) {
          if (dist < (e.kind === 'brute' ? 2.9 : 2.3)) {
            const dmg = e.kind === 'brute' ? 22 : e.kind === 'warrior' ? 14 : 9;
            if (onHitPlayer) onHitPlayer(dmg, e);
          }
          e.armR.rotation.x = 0.6;
          e.attackCooldown = e.kind === 'brute' ? 1.55 : 1.15;
          e.state = 'chase';
        }
      } else if (e.state === 'chase') {
        if (dist > 38 && !e.isCave) {
          e.state = 'patrol';
        } else if (dist < (e.kind === 'brute' ? 2.4 : 1.95) && e.attackCooldown <= 0) {
          e.state = 'windup';
          e.windupTimer = 0.48;
        } else {
          // Slight circling strafe when close
          const nx = dx / (dist || 1);
          const nz = dz / (dist || 1);
          const strafe = dist < 5 ? 0.35 : 0;
          moveX = nx - nz * strafe;
          moveZ = nz + nx * strafe;
          speed = e.burnTimer > 0 ? 4.8 : (e.kind === 'brute' ? 3.55 : 4.25);
        }
      }

      if (speed > 0.01) {
        const len = Math.hypot(moveX, moveZ) || 1;
        const nx = e.x + (moveX / len) * speed * dt;
        const nz = e.z + (moveZ / len) * speed * dt;
        const ny = e.isCave ? this.terrain.getCaveHeightAt(nx, nz) : this.terrain.getHeightAt(nx, nz);
        if (e.isCave || ny > 1.2) {
          e.x = nx;
          e.z = nz;
          e.y = ny;
        }
        e.yaw = Math.atan2(moveX, moveZ);
        e.walkPhase += dt * speed * 2.2;
        e.legL.rotation.x = Math.sin(e.walkPhase) * 0.55;
        e.legR.rotation.x = -Math.sin(e.walkPhase) * 0.55;
        e.armL.rotation.x = -Math.sin(e.walkPhase) * 0.45;
        if (e.state !== 'windup') e.armR.rotation.x = Math.sin(e.walkPhase) * 0.45;
      }

      // Defensive walls block cannibals
      if (!e.isCave) {
        buildings.resolveCollisions(e, 0.55);
      }

      e.group.position.set(e.x, e.y, e.z);
      e.group.rotation.y = e.yaw;
    }
  }
}
