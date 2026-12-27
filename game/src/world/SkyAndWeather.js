import * as THREE from 'three';

const RAIN_COUNT = 520;

export class SkyAndWeather {
  constructor(scene, renderer) {
    this.scene = scene;
    this.gameRenderer = renderer;

    // 24-hour clock (starts 08:30 AM Day 1; 1 full day = 9 real minutes)
    this.day = 1;
    this.timeOfDay = 8.5;
    this.hoursPerSecond = 24 / 540;

    // Weather state
    this.weather = 'CLEAR'; // CLEAR | OVERCAST | RAIN | STORM
    this.weatherTimer = 140;
    this.rainIntensity = 0;
    this.thunderTimer = 18;
    this.lightningFlash = 0;

    // Main directional sunlight / moonlight
    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 2.0);
    this.sunLight.castShadow = true;
    const smSize = renderer.preset.shadowMapSize;
    this.sunLight.shadow.mapSize.set(smSize, smSize);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 110;
    this.sunLight.shadow.camera.left = -32;
    this.sunLight.shadow.camera.right = 32;
    this.sunLight.shadow.camera.top = 32;
    this.sunLight.shadow.camera.bottom = -32;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.04;
    scene.add(this.sunLight);
    scene.add(this.sunLight.target);

    this.hemiLight = new THREE.HemisphereLight(0xbdd7ef, 0x3b482e, 0.85);
    scene.add(this.hemiLight);

    // Subtle moon/ambient lift so night silhouettes stay moody instead of flat #000
    this.ambientLight = new THREE.AmbientLight(0x203040, 0.14);
    scene.add(this.ambientLight);

    // Sky visual dome
    const skyGeo = new THREE.SphereGeometry(185, 16, 12);
    this.skyMat = new THREE.MeshBasicMaterial({
      color: 0x7ba4bd,
      side: THREE.BackSide,
      fog: false
    });
    this.skyDome = new THREE.Mesh(skyGeo, this.skyMat);
    scene.add(this.skyDome);

    // Visible Sun disc & Moon disc
    this.sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfff4cf, fog: false })
    );
    scene.add(this.sunDisc);

    this.moonDisc = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xd9e6ff, fog: false })
    );
    scene.add(this.moonDisc);

    // Starfield for clear nights
    const starPos = new Float32Array(320 * 3);
    for (let i = 0; i < 320; i++) {
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(0.15 + Math.random() * 0.85);
      const r = 172;
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.cos(ph);
      starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starMat = new THREE.PointsMaterial({ color: 0xe6efff, size: 1.4, transparent: true, opacity: 0, fog: false });
    this.stars = new THREE.Points(starGeo, this.starMat);
    scene.add(this.stars);

    // 3D Rain streaks around player
    this.rainGeo = new THREE.BufferGeometry();
    this.rainPositions = new Float32Array(RAIN_COUNT * 6);
    for (let i = 0; i < RAIN_COUNT; i++) {
      const rx = (Math.random() - 0.5) * 32;
      const ry = Math.random() * 18;
      const rz = (Math.random() - 0.5) * 32;
      this.rainPositions[i * 6] = rx;
      this.rainPositions[i * 6 + 1] = ry;
      this.rainPositions[i * 6 + 2] = rz;
      this.rainPositions[i * 6 + 3] = rx;
      this.rainPositions[i * 6 + 4] = ry - 0.85;
      this.rainPositions[i * 6 + 5] = rz;
    }
    this.rainGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    this.rainMat = new THREE.LineBasicMaterial({ color: 0xaec6da, transparent: true, opacity: 0.0 });
    this.rainLines = new THREE.LineSegments(this.rainGeo, this.rainMat);
    this.rainLines.frustumCulled = false;
    scene.add(this.rainLines);

    this.tmpSky = new THREE.Color();
    this.tmpFog = new THREE.Color();
    this.tmpSun = new THREE.Color();
    this.tmpGround = new THREE.Color();
  }

  get isNight() {
    return this.timeOfDay < 5.7 || this.timeOfDay >= 19.7;
  }

  getFormattedTime() {
    const h = Math.floor(this.timeOfDay) % 24;
    const m = Math.floor((this.timeOfDay - Math.floor(this.timeOfDay)) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  advanceToMorning() {
    if (this.timeOfDay >= 7.0) this.day += 1;
    this.timeOfDay = 7.0;
    this.weather = Math.random() < 0.72 ? 'CLEAR' : 'OVERCAST';
    this.weatherTimer = 130;
  }

  update(dt, playerPos, isCave, audio) {
    this.timeOfDay += dt * this.hoursPerSecond;
    if (this.timeOfDay >= 24) {
      this.timeOfDay -= 24;
      this.day += 1;
    }

    // Weather transitions
    this.weatherTimer -= dt;
    if (this.weatherTimer <= 0) {
      const r = Math.random();
      if (this.weather === 'CLEAR') {
        this.weather = r < 0.55 ? 'OVERCAST' : 'RAIN';
        this.weatherTimer = 90 + Math.random() * 60;
      } else if (this.weather === 'OVERCAST') {
        this.weather = r < 0.45 ? 'RAIN' : r < 0.7 ? 'STORM' : 'CLEAR';
        this.weatherTimer = 85 + Math.random() * 55;
      } else {
        this.weather = r < 0.65 ? 'CLEAR' : 'OVERCAST';
        this.weatherTimer = 120 + Math.random() * 80;
      }
    }

    const targetRain = this.weather === 'STORM' ? 1.0 : this.weather === 'RAIN' ? 0.68 : 0.0;
    this.rainIntensity = THREE.MathUtils.lerp(this.rainIntensity, targetRain, dt * 0.4);

    if (this.weather === 'STORM' && !isCave) {
      this.thunderTimer -= dt;
      if (this.thunderTimer <= 0) {
        this.lightningFlash = 1.0;
        this.thunderTimer = 12 + Math.random() * 14;
        if (audio) audio.playThunder();
      }
    }
    if (this.lightningFlash > 0) this.lightningFlash = Math.max(0, this.lightningFlash - dt * 2.8);

    // Keep sky elements centered around player
    this.skyDome.position.copy(playerPos);
    this.stars.position.copy(playerPos);

    if (isCave) {
      this.scene.background.setHex(0x070a0d);
      this.scene.fog.color.setHex(0x080c10);
      this.scene.fog.density = 0.032;
      this.sunLight.intensity = 0.08;
      this.hemiLight.color.setHex(0x4a6b7d);
      this.hemiLight.groundColor.setHex(0x1f2226);
      this.hemiLight.intensity = 0.32;
      this.ambientLight.intensity = 0.18;
      this.sunDisc.visible = false;
      this.moonDisc.visible = false;
      this.starMat.opacity = 0;
      this.rainMat.opacity = 0;
      this.rainLines.visible = false;
      this.gameRenderer.updateViewModelLight(
        new THREE.Color(0x526472),
        new THREE.Color(0x201c18),
        0.42,
        new THREE.Color(0xffb566)
      );
      return;
    }

    this.sunDisc.visible = true;
    this.moonDisc.visible = true;

    // Sun angle around sky
    const sunAngle = ((this.timeOfDay - 6) / 12) * Math.PI;
    const sunY = Math.sin(sunAngle);
    const sunX = Math.cos(sunAngle);
    const sunDir = new THREE.Vector3(sunX * 0.78, sunY, -0.45).normalize();

    this.sunDisc.position.copy(playerPos).addScaledVector(sunDir, 155);
    this.moonDisc.position.copy(playerPos).addScaledVector(sunDir, -155);

    const dayFactor = THREE.MathUtils.clamp((sunY + 0.18) / 0.55, 0, 1);
    const duskFactor = THREE.MathUtils.clamp(1 - Math.abs(sunY - 0.05) / 0.28, 0, 1);

    // Base palette interpolation
    const nightSky = new THREE.Color(0x0a111d);
    const duskSky = new THREE.Color(0xb65e3b);
    const daySky = new THREE.Color(0x7ca2ba);
    const stormTint = new THREE.Color(0x3a4752);

    this.tmpSky.copy(nightSky).lerp(daySky, dayFactor);
    this.tmpSky.lerp(duskSky, duskFactor * 0.62);
    if (this.weather === 'OVERCAST' || this.rainIntensity > 0.05) {
      this.tmpSky.lerp(stormTint, 0.52 * (this.weather === 'OVERCAST' ? 0.6 : 1));
    }
    if (this.lightningFlash > 0) {
      this.tmpSky.lerp(new THREE.Color(0xdce8ff), this.lightningFlash * 0.65);
    }

    this.skyMat.color.copy(this.tmpSky);
    this.scene.background.copy(this.tmpSky);

    this.tmpFog.copy(this.tmpSky).lerp(new THREE.Color(0x3a4d42), dayFactor * 0.14);
    this.scene.fog.color.copy(this.tmpFog);
    const baseFog = 0.0085 + (1 - dayFactor) * 0.011 + this.rainIntensity * 0.011;
    this.scene.fog.density = baseFog * this.gameRenderer.preset.fogScale;

    // Directional sun/moon light snapping to player to keep crisp shadows
    const activeDir = sunY > -0.05 ? sunDir : sunDir.clone().negate();
    this.sunLight.position.set(
      playerPos.x + activeDir.x * 52,
      playerPos.y + Math.max(12, activeDir.y * 52),
      playerPos.z + activeDir.z * 52
    );
    this.sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);

    if (sunY > -0.05) {
      this.tmpSun.setHex(0xfff3d8).lerp(new THREE.Color(0xff9452), duskFactor * 0.68);
      const weatherDim = 1 - this.rainIntensity * 0.52 - (this.weather === 'OVERCAST' ? 0.22 : 0);
      this.sunLight.intensity = (0.48 + dayFactor * 2.25) * weatherDim + this.lightningFlash * 2.2;
    } else {
      this.tmpSun.setHex(0x88aad6);
      this.sunLight.intensity = 0.34 + this.lightningFlash * 2.5;
    }
    this.sunLight.color.copy(this.tmpSun);

    this.hemiLight.color.copy(this.tmpSky).lerp(new THREE.Color(0xffffff), dayFactor * 0.32);
    this.tmpGround.setHex(0x223023).lerp(new THREE.Color(0x5d7044), dayFactor);
    this.hemiLight.groundColor.copy(this.tmpGround);
    this.hemiLight.intensity = 0.34 + dayFactor * 0.96;
    this.ambientLight.intensity = 0.16 + dayFactor * 0.22;

    this.starMat.opacity = Math.max(0, (1 - dayFactor * 1.5) * (1 - this.rainIntensity));

    this.gameRenderer.updateViewModelLight(
      this.hemiLight.color,
      this.tmpGround,
      0.32 + dayFactor * 0.75,
      this.tmpSun
    );

    // Update falling rain lines around player
    this.rainLines.visible = this.rainIntensity > 0.03;
    if (this.rainLines.visible) {
      this.rainMat.opacity = this.rainIntensity * 0.48;
      this.rainLines.position.set(playerPos.x, playerPos.y, playerPos.z);
      const arr = this.rainPositions;
      const fall = 21 * dt;
      for (let i = 0; i < RAIN_COUNT; i++) {
        const idx = i * 6;
        arr[idx + 1] -= fall;
        arr[idx + 4] -= fall;
        if (arr[idx + 1] < -4) {
          const rx = (Math.random() - 0.5) * 32;
          const ry = 13 + Math.random() * 6;
          const rz = (Math.random() - 0.5) * 32;
          arr[idx] = rx;
          arr[idx + 1] = ry;
          arr[idx + 2] = rz;
          arr[idx + 3] = rx - 0.08;
          arr[idx + 4] = ry - 0.9;
          arr[idx + 5] = rz;
        }
      }
      this.rainGeo.attributes.position.needsUpdate = true;
    }
  }
}
