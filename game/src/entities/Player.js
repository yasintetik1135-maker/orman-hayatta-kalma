import * as THREE from 'three';
import { CRASH_CENTER } from '../world/Terrain.js';

export class Player {
  constructor(camera, terrain) {
    this.camera = camera;
    this.terrain = terrain;

    const sx = CRASH_CENTER.x + 2.4;
    const sz = CRASH_CENTER.z + 12.2;
    this.pos = new THREE.Vector3(sx, terrain.getHeightAt(sx, sz), sz);
    this.velY = 0;
    this.yaw = -0.18;
    this.pitch = -0.04;

    this.grounded = true;
    this.crouching = false;
    this.isMoving = false;
    this.isSprinting = false;
    this.isCave = false;

    this.eyeHeightStand = 1.72;
    this.eyeHeightCrouch = 1.02;
    this.currentEyeHeight = this.eyeHeightStand;

    this.headBobTimer = 0;
    this.stepTimer = 0;
    this.shakeAmount = 0;
    this.damageFlash = 0;

    // Survival vitals
    this.health = 100;
    this.armor = 0;
    this.stamina = 100;
    this.energy = 100;
    this.hunger = 95;
    this.thirst = 92;
    this.cold = 12;
    this.sanity = 100;

    this.stealthArmor = 0;
    this.carriedLogs = 0;
    this.isLighterOn = false;
    this.flareTimer = 0;
    this.draggedToCaveOnce = false;
    this.isDead = false;
  }

  addShake(amt) {
    this.shakeAmount = Math.min(0.45, Math.max(this.shakeAmount, amt));
  }

  applyDamage(rawAmt, blocking = false) {
    if (this.isDead) return 0;
    let dmg = rawAmt;
    if (blocking) dmg *= 0.22;
    if (this.armor > 0) {
      const absorbed = Math.min(this.armor, dmg * 0.65);
      this.armor -= absorbed;
      dmg -= absorbed;
    }
    this.health = Math.max(0, this.health - dmg);
    this.damageFlash = Math.min(1, this.damageFlash + (blocking ? 0.22 : 0.72));
    this.sanity = Math.max(0, this.sanity - dmg * 0.25);
    this.addShake(blocking ? 0.12 : 0.28);
    if (this.health <= 0) {
      this.isDead = true;
    }
    return dmg;
  }

  jump() {
    if (this.grounded && this.stamina >= 12) {
      this.velY = 6.2;
      this.grounded = false;
      this.stamina = Math.max(0, this.stamina - 10);
      return true;
    }
    return false;
  }

  getForwardVector(out = new THREE.Vector3()) {
    out.set(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    return out.normalize();
  }

  getHorizontalForward(out = new THREE.Vector3()) {
    out.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)).normalize();
    return out;
  }

  update(dt, input, worldRefs, audio) {
    if (this.isDead) return;

    this.yaw -= input.lookDeltaX;
    this.pitch = THREE.MathUtils.clamp(this.pitch - input.lookDeltaY, -1.32, 1.32);

    const logPenalty = this.carriedLogs > 0 ? 0.84 : 1.0;
    const wantSprint = input.sprint && input.moveY < -0.15 && !this.crouching && this.stamina > 6 && this.carriedLogs < 2;
    this.isSprinting = wantSprint;

    let speed = this.crouching ? 2.35 : wantSprint ? 7.35 : 4.45;
    speed *= logPenalty;
    if (this.cold > 82) speed *= 0.84;

    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    const vx = (rightX * input.moveX + fwdX * -input.moveY) * speed;
    const vz = (rightZ * input.moveX + fwdZ * -input.moveY) * speed;
    this.isMoving = Math.hypot(input.moveX, input.moveY) > 0.08;

    const nextX = this.pos.x + vx * dt;
    const nextZ = this.pos.z + vz * dt;

    // Prevent walking deep into ocean
    if (!this.isCave) {
      const nextH = this.terrain.getHeightAt(nextX, nextZ);
      if (nextH > -0.65 && Math.hypot(nextX, nextZ) < 82) {
        this.pos.x = nextX;
        this.pos.z = nextZ;
      }
    } else {
      this.pos.x = nextX;
      this.pos.z = nextZ;
    }

    // World & building collisions
    worldRefs.forest.resolveWorldCollisions(this.pos, 0.45);
    if (!this.isCave) {
      for (const c of worldRefs.crashSite.colliders) {
        const dx = this.pos.x - c.x;
        const dz = this.pos.z - c.z;
        const d = Math.hypot(dx, dz);
        if (d < c.r + 0.4 && d > 0.001) {
          this.pos.x = c.x + (dx / d) * (c.r + 0.4);
          this.pos.z = c.z + (dz / d) * (c.r + 0.4);
        }
      }
      worldRefs.buildings.resolveCollisions(this.pos, 0.45);
    }

    // Vertical gravity & ground snapping
    const groundY = this.isCave ? this.terrain.getCaveHeightAt(this.pos.x, this.pos.z) : this.terrain.getHeightAt(this.pos.x, this.pos.z);
    if (!this.grounded || this.velY > 0) {
      this.velY -= 17.5 * dt;
      this.pos.y += this.velY * dt;
      if (this.pos.y <= groundY) {
        this.pos.y = groundY;
        this.velY = 0;
        this.grounded = true;
      }
    } else {
      this.pos.y = groundY;
    }

    // Eye height smoothing (crouch)
    const targetEye = this.crouching ? this.eyeHeightCrouch : this.eyeHeightStand;
    this.currentEyeHeight = THREE.MathUtils.lerp(this.currentEyeHeight, targetEye, dt * 10);

    // Headbob & footsteps
    let bobY = 0;
    let bobX = 0;
    if (this.isMoving && this.grounded) {
      const bobFreq = this.isSprinting ? 11.5 : this.crouching ? 5.2 : 8.2;
      const bobAmp = this.isSprinting ? 0.075 : this.crouching ? 0.025 : 0.045;
      this.headBobTimer += dt * bobFreq;
      bobY = Math.sin(this.headBobTimer) * bobAmp;
      bobX = Math.cos(this.headBobTimer * 0.5) * bobAmp * 0.55;

      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        if (audio) audio.playFootstep(this.terrain.getSurfaceType(this.pos.x, this.pos.z));
        this.stepTimer = this.isSprinting ? 0.30 : this.crouching ? 0.58 : 0.44;
      }
    } else {
      this.stepTimer = 0.08;
    }

    // Decay screen shake & damage flash
    if (this.shakeAmount > 0) this.shakeAmount = Math.max(0, this.shakeAmount - dt * 1.4);
    if (this.damageFlash > 0) this.damageFlash = Math.max(0, this.damageFlash - dt * 1.6);
    if (this.flareTimer > 0) this.flareTimer = Math.max(0, this.flareTimer - dt);

    // Update camera transform
    const shakeX = (Math.random() - 0.5) * this.shakeAmount * 0.14;
    const shakeY = (Math.random() - 0.5) * this.shakeAmount * 0.14;
    this.camera.position.set(
      this.pos.x + rightX * bobX + shakeX,
      this.pos.y + this.currentEyeHeight + bobY + shakeY,
      this.pos.z + rightZ * bobX
    );
    this.camera.up.set(0, 1, 0);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.set(this.pitch + shakeY * 0.25, this.yaw, 0, 'YXZ');

    // Survival vitals tick
    this._updateVitals(dt, worldRefs);
  }

  _updateVitals(dt, worldRefs) {
    // Stamina & Energy
    if (this.isSprinting && this.isMoving) {
      this.stamina = Math.max(0, this.stamina - 14 * dt);
      this.energy = Math.max(25, this.energy - 0.28 * dt);
    } else {
      const regen = this.cold > 80 ? 10 : 20;
      this.stamina = Math.min(this.energy, this.stamina + regen * dt);
    }

    // Hunger (~15 min) & Thirst (~12 min)
    this.hunger = Math.max(0, this.hunger - 0.11 * dt);
    this.thirst = Math.max(0, this.thirst - 0.14 * dt);
    this.energy = Math.max(25, this.energy - 0.04 * dt);

    // Temperature / Cold
    const nearFire = worldRefs.buildings.isNearLitFire(this.pos, 6.2);
    const insideCabin = worldRefs.buildings.isInsideShelter(this.pos);
    const wet = worldRefs.sky.rainIntensity > 0.35 && !this.isCave && !insideCabin;
    const isNight = worldRefs.sky.isNight && !this.isCave;

    if (nearFire || insideCabin) {
      this.cold = Math.max(0, this.cold - 16 * dt);
      this.sanity = Math.min(100, this.sanity + 1.2 * dt);
    } else if (wet || isNight || this.isCave) {
      const chill = (wet ? 1.8 : 0) + (isNight ? 1.1 : 0) + (this.isCave ? 0.65 : 0);
      this.cold = Math.min(100, this.cold + chill * dt);
    } else {
      this.cold = Math.max(10, this.cold - 1.4 * dt);
    }

    if (this.isCave) {
      this.sanity = Math.max(0, this.sanity - 0.32 * dt);
    }

    // Slow starvation / dehydration / freezing damage
    if (this.hunger <= 0 || this.thirst <= 0 || this.cold >= 96) {
      this.health = Math.max(0, this.health - 1.8 * dt);
      if (this.health <= 0) this.isDead = true;
    }
  }

  getStealthFactor() {
    let f = this.crouching ? 0.45 : this.isSprinting ? 1.35 : 0.9;
    f *= (1 - (this.stealthArmor || 0));
    return f;
  }

  serialize() {
    return {
      x: this.pos.x, y: this.pos.y, z: this.pos.z,
      yaw: this.yaw, pitch: this.pitch,
      isCave: this.isCave,
      health: this.health, armor: this.armor,
      stamina: this.stamina, energy: this.energy,
      hunger: this.hunger, thirst: this.thirst,
      cold: this.cold, sanity: this.sanity,
      stealthArmor: this.stealthArmor,
      carriedLogs: this.carriedLogs,
      isLighterOn: this.isLighterOn,
      draggedToCaveOnce: this.draggedToCaveOnce
    };
  }

  deserialize(d) {
    if (!d) return;
    this.pos.set(d.x ?? this.pos.x, d.y ?? this.pos.y, d.z ?? this.pos.z);
    this.yaw = d.yaw ?? this.yaw;
    this.pitch = d.pitch ?? this.pitch;
    this.isCave = !!d.isCave;
    this.health = d.health ?? 100;
    this.armor = d.armor ?? 0;
    this.stamina = d.stamina ?? 100;
    this.energy = d.energy ?? 100;
    this.hunger = d.hunger ?? 95;
    this.thirst = d.thirst ?? 92;
    this.cold = d.cold ?? 12;
    this.sanity = d.sanity ?? 100;
    this.stealthArmor = d.stealthArmor ?? 0;
    this.carriedLogs = d.carriedLogs ?? 0;
    this.isLighterOn = !!d.isLighterOn;
    this.draggedToCaveOnce = !!d.draggedToCaveOnce;
    this.isDead = false;
  }
}
