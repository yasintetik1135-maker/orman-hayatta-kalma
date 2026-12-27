import * as THREE from 'three';

export class ViewModel {
  constructor(vmScene, worldScene, textures) {
    this.vmScene = vmScene;
    this.worldScene = worldScene;
    this.textures = textures;

    this.root = new THREE.Group();
    this.vmScene.add(this.root);

    this.rightPivot = new THREE.Group();
    this.rightPivot.position.set(0.38, -0.34, -0.58);
    this.root.add(this.rightPivot);

    this.leftPivot = new THREE.Group();
    this.leftPivot.position.set(-0.36, -0.36, -0.52);
    this.root.add(this.leftPivot);

    this.logCarryGroup = new THREE.Group();
    this.logCarryGroup.position.set(-0.34, -0.22, -0.62);
    this.root.add(this.logCarryGroup);

    this.skinMat = new THREE.MeshStandardMaterial({ color: 0xc2987c, roughness: 0.78 });
    this.woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4628, roughness: 0.85 });
    this.metalMat = new THREE.MeshStandardMaterial({ color: 0xbac2ca, roughness: 0.28, metalness: 0.88 });
    this.redAxeMat = new THREE.MeshStandardMaterial({ color: 0xb52b22, roughness: 0.42, metalness: 0.35 });
    this.stoneMat = new THREE.MeshStandardMaterial({ color: 0x6e726d, roughness: 0.9 });
    this.clothMat = new THREE.MeshStandardMaterial({ color: 0xdfd4bd, roughness: 0.92 });
    this.flameMat = new THREE.MeshBasicMaterial({ color: 0xffa63d });

    // Right hand forearm + weapon container
    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.44), this.skinMat);
    rightArm.position.set(0.05, -0.05, 0.18);
    this.rightPivot.add(rightArm);

    this.weaponMeshes = {};
    this.activeWeaponId = null;
    this._buildWeapons();
    this._buildLighterAndLogs();

    // World-space dynamic lights attached to player hand (lighter / torch / flare)
    this.handLight = new THREE.PointLight(0xff9b40, 0, 14, 1.5);
    this.worldScene.add(this.handLight);

    // Swing animation state
    this.swingTime = 0;
    this.swingDur = 0.42;
    this.swinging = false;
    this.swingHitFired = false;
    this.blockMix = 0;
    this.swayTimer = 0;

    // Active projectiles (arrows & molotovs)
    this.projectiles = [];
    this.firePools = [];

    this.equip('plane_axe');
  }

  _buildWeapons() {
    const add = (id, group) => {
      group.visible = false;
      this.rightPivot.add(group);
      this.weaponMeshes[id] = group;
    };

    // Plane Axe (iconic red head)
    const pa = new THREE.Group();
    const paH = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.68, 8), this.woodMat);
    paH.position.set(0, 0.22, 0);
    const paHead = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.26), this.redAxeMat);
    paHead.position.set(0, 0.48, -0.08);
    const paBlade = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.17, 0.07), this.metalMat);
    paBlade.position.set(0, 0.48, -0.22);
    pa.add(paH, paHead, paBlade);
    add('plane_axe', pa);

    // Stone Axe
    const sa = new THREE.Group();
    const saH = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.66, 7), this.woodMat);
    saH.position.set(0, 0.2, 0);
    const saHead = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), this.stoneMat);
    saHead.scale.set(0.45, 0.85, 1.35);
    saHead.position.set(0, 0.46, -0.09);
    const saWrap = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.09, 0.09), this.clothMat);
    saWrap.position.set(0, 0.46, 0);
    sa.add(saH, saHead, saWrap);
    add('stone_axe', sa);

    // Modern Axe
    const ma = new THREE.Group();
    const maH = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.74, 8), new THREE.MeshStandardMaterial({ color: 0x3b4852 }));
    maH.position.set(0, 0.24, 0);
    const maHead = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.18, 0.28), this.metalMat);
    maHead.position.set(0, 0.54, -0.09);
    ma.add(maH, maHead);
    add('modern_axe', ma);

    // Katana
    const kt = new THREE.Group();
    const ktHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.26, 8), new THREE.MeshStandardMaterial({ color: 0x1e1e1e }));
    ktHandle.position.set(0, 0.04, 0);
    const ktGuard = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.015, 10), new THREE.MeshStandardMaterial({ color: 0xbfa048, metalness: 0.75 }));
    ktGuard.position.set(0, 0.17, 0);
    const ktBlade = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.78, 0.036), this.metalMat);
    ktBlade.position.set(0, 0.56, -0.01);
    kt.add(ktHandle, ktGuard, ktBlade);
    add('katana', kt);

    // Spear
    const sp = new THREE.Group();
    const spShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.35, 7), this.woodMat);
    spShaft.rotation.x = Math.PI * 0.42;
    spShaft.position.set(0, 0.18, -0.35);
    const spTip = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.18, 6), this.stoneMat);
    spTip.rotation.x = -Math.PI * 0.08;
    spTip.position.set(0, 0.34, -1.0);
    sp.add(spShaft, spTip);
    add('spear', sp);

    // Skull Club
    const sc = new THREE.Group();
    const scH = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.03, 0.65, 7), this.woodMat);
    scH.position.set(0, 0.2, 0);
    const scSkull = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), new THREE.MeshStandardMaterial({ color: 0xd9cfb8, roughness: 0.7 }));
    scSkull.position.set(0, 0.52, -0.02);
    sc.add(scH, scSkull);
    add('skull_club', sc);

    // Flaming Torch
    const tr = new THREE.Group();
    const trH = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.58, 7), this.woodMat);
    trH.position.set(0, 0.18, 0);
    const trCloth = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 7), this.clothMat);
    trCloth.position.set(0, 0.48, 0);
    this.torchFlame = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.19, 6), this.flameMat);
    this.torchFlame.position.set(0, 0.6, 0);
    tr.add(trH, trCloth, this.torchFlame);
    add('torch', tr);

    // Bow
    const bw = new THREE.Group();
    const bwArch = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 6, 16, Math.PI), this.woodMat);
    bwArch.rotation.z = -Math.PI / 2;
    bwArch.position.set(0, 0.18, -0.15);
    const bwStr = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.64, 4), this.clothMat);
    bwStr.position.set(0, 0.18, -0.15);
    bw.add(bwArch, bwStr);
    add('bow', bw);

    // Molotov
    const ml = new THREE.Group();
    const mlBottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.052, 0.24, 10),
      new THREE.MeshStandardMaterial({ color: 0x3b6633, transparent: true, opacity: 0.8, roughness: 0.15 })
    );
    mlBottle.position.set(0, 0.14, 0);
    const mlWick = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.09, 0.025), this.clothMat);
    mlWick.position.set(0, 0.29, 0);
    const mlFlame = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.09, 5), this.flameMat);
    mlFlame.position.set(0, 0.37, 0);
    ml.add(mlBottle, mlWick, mlFlame);
    add('molotov', ml);
  }

  _buildLighterAndLogs() {
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.4), this.skinMat);
    leftArm.position.set(-0.04, -0.05, 0.16);
    this.leftPivot.add(leftArm);

    // Zippo metallic lighter body
    const zippo = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.085, 0.025), this.metalMat);
    zippo.position.set(0, 0.05, -0.04);
    this.lighterLid = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.036, 0.025), this.metalMat);
    this.lighterLid.position.set(0, 0.105, -0.04);
    this.lighterFlame = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.075, 6), this.flameMat);
    this.lighterFlame.position.set(0, 0.145, -0.04);
    this.leftPivot.add(zippo, this.lighterLid, this.lighterFlame);

    // Carried shoulder logs (up to 2)
    const logSide = new THREE.MeshStandardMaterial({ map: this.textures.get('bark'), roughness: 0.9 });
    const logEnd = new THREE.MeshStandardMaterial({ map: this.textures.get('logEnd'), roughness: 0.8 });
    const lGeo = new THREE.CylinderGeometry(0.095, 0.1, 1.35, 8);
    lGeo.rotateX(Math.PI / 2);

    this.carriedLog1 = new THREE.Mesh(lGeo, [logSide, logEnd, logEnd]);
    this.carriedLog1.position.set(-0.05, 0, -0.15);
    this.carriedLog2 = new THREE.Mesh(lGeo, [logSide, logEnd, logEnd]);
    this.carriedLog2.position.set(0.12, 0.08, -0.15);
    this.logCarryGroup.add(this.carriedLog1, this.carriedLog2);
  }

  equip(id) {
    if (this.activeWeaponId === id) return;
    this.activeWeaponId = id;
    for (const [k, g] of Object.entries(this.weaponMeshes)) {
      g.visible = k === id;
    }
    if (!this.weaponMeshes[id]) {
      this.weaponMeshes.plane_axe.visible = true;
      this.activeWeaponId = 'plane_axe';
    }
  }

  triggerSwing(cooldown = 0.42) {
    if (this.swinging) return false;
    this.swinging = true;
    this.swingHitFired = false;
    this.swingTime = 0;
    this.swingDur = Math.max(0.24, cooldown * 0.88);
    return true;
  }

  spawnArrow(origin, dir) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.85, 5),
      this.woodMat
    );
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    mesh.position.copy(origin);
    this.worldScene.add(mesh);
    this.projectiles.push({
      type: 'arrow',
      mesh,
      pos: origin.clone(),
      vel: dir.clone().multiplyScalar(28),
      life: 4.0
    });
  }

  spawnMolotov(origin, dir) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 8, 8),
      this.flameMat
    );
    mesh.position.copy(origin);
    this.worldScene.add(mesh);
    this.projectiles.push({
      type: 'molotov',
      mesh,
      pos: origin.clone(),
      vel: dir.clone().multiplyScalar(14).add(new THREE.Vector3(0, 3.6, 0)),
      life: 3.0
    });
  }

  update(dt, player, blocking, onImpact) {
    // Sway
    const speed = player.isMoving ? (player.isSprinting ? 10.5 : 7.0) : 1.8;
    const amp = player.isMoving ? (player.isSprinting ? 0.025 : 0.014) : 0.004;
    this.swayTimer += dt * speed;
    const sx = Math.cos(this.swayTimer * 0.5) * amp;
    const sy = Math.abs(Math.sin(this.swayTimer)) * amp * 0.7;

    this.blockMix = THREE.MathUtils.lerp(this.blockMix, blocking && !this.swinging ? 1 : 0, dt * 12);

    // Swing curve
    let rotX = 0, rotY = 0, rotZ = 0, offZ = 0, offX = 0;
    if (this.swinging) {
      this.swingTime += dt;
      const t = this.swingTime / this.swingDur;
      if (t < 0.28) {
        const w = t / 0.28;
        rotX = 0.55 * w;
        rotZ = -0.35 * w;
        offZ = 0.1 * w;
      } else if (t < 0.58) {
        const s = (t - 0.28) / 0.3;
        rotX = 0.55 - 1.55 * s;
        rotZ = -0.35 + 1.05 * s;
        offX = -0.22 * s;
        offZ = 0.1 - 0.26 * s;
        if (t >= 0.44 && !this.swingHitFired) {
          this.swingHitFired = true;
          if (onImpact) onImpact();
        }
      } else if (t < 1.0) {
        const r = 1 - (t - 0.58) / 0.42;
        rotX = -1.0 * r;
        rotZ = 0.7 * r;
        offX = -0.22 * r;
        offZ = -0.16 * r;
      } else {
        this.swinging = false;
      }
    }

    this.rightPivot.position.set(
      0.42 + sx + offX - this.blockMix * 0.28,
      -0.44 - sy + this.blockMix * 0.2,
      -0.66 + offZ + this.blockMix * 0.08
    );
    this.rightPivot.rotation.set(
      rotX - 0.14 - this.blockMix * 0.3,
      rotY + 0.34 + this.blockMix * 0.65,
      rotZ + 0.16 + this.blockMix * 0.85
    );

    // Lighter / Left hand visibility & flicker
    const showLighter = player.isLighterOn && player.carriedLogs === 0;
    this.leftPivot.visible = showLighter;
    this.logCarryGroup.visible = player.carriedLogs > 0;
    this.carriedLog1.visible = player.carriedLogs >= 1;
    this.carriedLog2.visible = player.carriedLogs >= 2;

    if (showLighter) {
      this.leftPivot.position.set(-0.34 - sx * 0.6, -0.32 - sy * 0.6, -0.5);
      this.lighterLid.rotation.z = 0.95;
      this.lighterLid.position.set(-0.04, 0.12, -0.04);
      const flick = 0.85 + Math.sin(performance.now() * 0.025) * 0.18 + Math.random() * 0.08;
      this.lighterFlame.scale.set(flick, flick, flick);
    }

    if (this.activeWeaponId === 'torch' && this.torchFlame) {
      const f = 0.88 + Math.random() * 0.28;
      this.torchFlame.scale.set(f, f, f);
    }

    // Dynamic world hand light (lighter / torch / flare)
    const torchOn = this.activeWeaponId === 'torch';
    const flareOn = player.flareTimer > 0;
    if (flareOn || torchOn || player.isLighterOn) {
      const fwd = player.getHorizontalForward();
      this.handLight.position.set(
        player.pos.x + fwd.x * 0.65,
        player.pos.y + player.currentEyeHeight - 0.15,
        player.pos.z + fwd.z * 0.65
      );
      if (flareOn) {
        this.handLight.color.setHex(0xff3b2f);
        this.handLight.intensity = 3.2 + Math.random() * 0.6;
        this.handLight.distance = 22;
      } else if (torchOn) {
        this.handLight.color.setHex(0xff8c2b);
        this.handLight.intensity = 2.6 + Math.random() * 0.45;
        this.handLight.distance = 17;
      } else {
        this.handLight.color.setHex(0xffa64d);
        const caveBoost = player.isCave ? 1.75 : 1.0;
        this.handLight.intensity = (2.2 + Math.random() * 0.3) * caveBoost;
        this.handLight.distance = player.isCave ? 22 : 14;
      }
    } else {
      this.handLight.intensity = 0;
    }
  }

  updateProjectiles(dt, terrain, cannibals, wildlife, particles, audio) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.vel.y -= (p.type === 'arrow' ? 9.2 : 12.5) * dt;
      p.pos.addScaledVector(p.vel, dt);
      p.mesh.position.copy(p.pos);
      if (p.type === 'arrow') {
        p.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.vel.clone().normalize());
      }

      // Check cannibal hit
      let hit = false;
      for (const c of cannibals.enemies) {
        if (c.dead) continue;
        if (Math.hypot(p.pos.x - c.x, p.pos.z - c.z) < 0.85 && Math.abs(p.pos.y - (c.y + 1.05)) < 1.1) {
          hit = true;
          if (p.type === 'arrow') {
            cannibals.damageEnemy(c, 46, false, particles, audio);
          } else {
            this._explodeMolotov(p.pos, cannibals, particles, audio);
          }
          break;
        }
      }

      // Check wildlife hit for arrows
      if (!hit && p.type === 'arrow' && wildlife) {
        hit = wildlife.hitNear(p.pos, 40, particles, audio);
      }

      const groundY = p.pos.x > 250 ? terrain.getCaveHeightAt(p.pos.x, p.pos.z) : terrain.getHeightAt(p.pos.x, p.pos.z);
      if (hit || p.pos.y <= groundY + 0.1 || p.life <= 0) {
        if (p.type === 'molotov' && !hit) {
          this._explodeMolotov(p.pos, cannibals, particles, audio);
        }
        this.worldScene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    // Active molotov fire pools
    for (let i = this.firePools.length - 1; i >= 0; i--) {
      const fp = this.firePools[i];
      fp.life -= dt;
      if (Math.random() < 0.5) particles.burstFlame(fp.pos, 1.5);
      for (const c of cannibals.enemies) {
        if (!c.dead && Math.hypot(c.x - fp.pos.x, c.z - fp.pos.z) < 3.4) {
          c.burnTimer = Math.max(c.burnTimer, 5.5);
        }
      }
      if (fp.life <= 0) {
        this.worldScene.remove(fp.light);
        this.firePools.splice(i, 1);
      }
    }
  }

  _explodeMolotov(pos, cannibals, particles, audio) {
    if (audio) audio.playMolotovExplode();
    particles.emit(pos.x, pos.y + 0.3, pos.z, 26, {
      speed: 4.5, upSpeed: 4.2, size: 0.25, life: 0.75, gravity: 4, color: 0xff6a1a, spread: 0.6
    });
    for (const c of cannibals.enemies) {
      if (!c.dead && Math.hypot(c.x - pos.x, c.z - pos.z) < 4.5) {
        cannibals.damageEnemy(c, 55, true, particles, audio);
      }
    }
    const lt = new THREE.PointLight(0xff6b1a, 3.8, 16);
    lt.position.set(pos.x, pos.y + 1.0, pos.z);
    this.worldScene.add(lt);
    this.firePools.push({ pos: pos.clone(), light: lt, life: 7.5 });
  }
}
