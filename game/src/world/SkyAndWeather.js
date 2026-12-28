import * as THREE from 'three';

const RAIN_COUNT = 560;

export class SkyAndWeather {
  constructor(scene, renderer) {
    this.scene = scene;
    this.gameRenderer = renderer;

    this.day = 1;
    this.timeOfDay = 8.8;
    this.hoursPerSecond = 24 / 540;

    this.weather = 'CLEAR';
    this.weatherTimer = 140;
    this.rainIntensity = 0;
    this.thunderTimer = 18;
    this.lightningFlash = 0;
    this.elapsed = 0;

    // Main directional sunlight / moonlight
    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 2.3);
    this.sunLight.castShadow = true;
    const smSize = renderer.preset.shadowMapSize;
    this.sunLight.shadow.mapSize.set(smSize, smSize);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 120;
    this.sunLight.shadow.camera.left = -38;
    this.sunLight.shadow.camera.right = 38;
    this.sunLight.shadow.camera.top = 38;
    this.sunLight.shadow.camera.bottom = -38;
    this.sunLight.shadow.bias = -0.00045;
    this.sunLight.shadow.normalBias = 0.038;
    scene.add(this.sunLight);
    scene.add(this.sunLight.target);

    this.hemiLight = new THREE.HemisphereLight(0xbdd7ef, 0x3b482e, 0.85);
    scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight(0x283644, 0.14);
    scene.add(this.ambientLight);

    // Custom GLSL atmospheric sky dome with Rayleigh/Mie scattering & drifting fBm clouds
    this.skyUniforms = {
      uSunDir: { value: new THREE.Vector3(0.5, 0.5, -0.5).normalize() },
      uZenithColor: { value: new THREE.Color(0x2a5f94) },
      uHorizonColor: { value: new THREE.Color(0xaec6d6) },
      uSunColor: { value: new THREE.Color(0xfff0c8) },
      uCloudColor: { value: new THREE.Color(0xf2f4f8) },
      uTime: { value: 0 },
      uCloudCover: { value: 0.42 },
      uDayFactor: { value: 1.0 }
    };

    const skyGeo = new THREE.SphereGeometry(205, 32, 18);
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */`
        uniform vec3 uSunDir;
        uniform vec3 uZenithColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunColor;
        uniform vec3 uCloudColor;
        uniform float uTime;
        uniform float uCloudCover;
        uniform float uDayFactor;
        varying vec3 vDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.05;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float elev = max(0.0, d.y);
          float grad = pow(elev, 0.58);
          vec3 sky = mix(uHorizonColor, uZenithColor, grad);

          // Mie forward sun scattering halo & bright solar disc
          float sunDot = max(0.0, dot(d, normalize(uSunDir)));
          float halo = pow(sunDot, 10.0) * 0.42 * (0.25 + 0.75 * uDayFactor);
          float disc = smoothstep(0.9982, 0.9994, sunDot) * 2.2 * uDayFactor;
          sky += uSunColor * (halo + disc);

          // Moon subtle glow opposite sun
          float moonDot = max(0.0, dot(d, -normalize(uSunDir)));
          float moonDisc = smoothstep(0.9987, 0.9993, moonDot) * (1.0 - uDayFactor) * 1.1;
          sky += vec3(0.75, 0.84, 1.0) * (moonDisc + pow(moonDot, 40.0) * 0.2 * (1.0 - uDayFactor));

          // Layered drifting volumetric-feel clouds
          if (d.y > 0.02) {
            vec2 cuv = d.xz / (d.y + 0.22) * 1.8 + vec2(uTime * 0.012, uTime * 0.005);
            float cl = fbm(cuv);
            float cl2 = fbm(cuv * 2.1 - vec2(uTime * 0.009, 0.0));
            float density = smoothstep(1.0 - uCloudCover - 0.14, 1.0 - uCloudCover + 0.26, cl * 0.72 + cl2 * 0.34);
            float horizonFade = smoothstep(0.02, 0.22, d.y);
            float sunLit = 0.65 + 0.45 * pow(sunDot, 4.0);
            vec3 cCol = uCloudColor * sunLit;
            sky = mix(sky, cCol, density * horizonFade * 0.82);
          }

          // Subtle ground haze below horizon
          if (d.y < 0.0) {
            sky = mix(uHorizonColor, uHorizonColor * 0.55, clamp(-d.y * 5.0, 0.0, 1.0));
          }

          gl_FragColor = vec4(sky, 1.0);
        }
      `
    });
    this.skyDome = new THREE.Mesh(skyGeo, this.skyMat);
    scene.add(this.skyDome);

    // Expose live sun/sky colors for water shader reflection sync
    this.sunDir = new THREE.Vector3(0.5, 0.5, -0.5).normalize();
    this.currentHorizonColor = new THREE.Color(0xaec6d6);
    this.currentZenithColor = new THREE.Color(0x2a5f94);
    this.currentSunColor = new THREE.Color(0xfff0c8);

    // Starfield for clear nights
    const starPos = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i++) {
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(0.12 + Math.random() * 0.88);
      const r = 190;
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.cos(ph);
      starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starMat = new THREE.PointsMaterial({ color: 0xeaf2ff, size: 1.5, transparent: true, opacity: 0, fog: false });
    this.stars = new THREE.Points(starGeo, this.starMat);
    scene.add(this.stars);

    // 3D Rain streaks around player
    this.rainGeo = new THREE.BufferGeometry();
    this.rainPositions = new Float32Array(RAIN_COUNT * 6);
    for (let i = 0; i < RAIN_COUNT; i++) {
      const rx = (Math.random() - 0.5) * 34;
      const ry = Math.random() * 19;
      const rz = (Math.random() - 0.5) * 34;
      this.rainPositions[i * 6] = rx;
      this.rainPositions[i * 6 + 1] = ry;
      this.rainPositions[i * 6 + 2] = rz;
      this.rainPositions[i * 6 + 3] = rx;
      this.rainPositions[i * 6 + 4] = ry - 0.95;
      this.rainPositions[i * 6 + 5] = rz;
    }
    this.rainGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    this.rainMat = new THREE.LineBasicMaterial({ color: 0xbed4e6, transparent: true, opacity: 0.0 });
    this.rainLines = new THREE.LineSegments(this.rainGeo, this.rainMat);
    this.rainLines.frustumCulled = false;
    scene.add(this.rainLines);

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
    this.elapsed += dt;
    this.timeOfDay += dt * this.hoursPerSecond;
    if (this.timeOfDay >= 24) {
      this.timeOfDay -= 24;
      this.day += 1;
    }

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

    this.skyDome.position.copy(playerPos);
    this.stars.position.copy(playerPos);

    if (isCave) {
      this.scene.background.setHex(0x06090c);
      this.scene.fog.color.setHex(0x06090c);
      this.scene.fog.density = 0.032;
      this.sunLight.intensity = 0.06;
      this.hemiLight.color.setHex(0x456779);
      this.hemiLight.groundColor.setHex(0x1b1e22);
      this.hemiLight.intensity = 0.34;
      this.ambientLight.intensity = 0.16;
      this.gameRenderer.setEnvironmentIntensity(0.08);
      this.skyDome.visible = false;
      this.starMat.opacity = 0;
      this.rainMat.opacity = 0;
      this.rainLines.visible = false;
      this.gameRenderer.updateViewModelLight(
        new THREE.Color(0x5a7080),
        new THREE.Color(0x221d18),
        0.48,
        new THREE.Color(0xffb566)
      );
      return;
    }

    this.skyDome.visible = true;

    const sunAngle = ((this.timeOfDay - 6) / 12) * Math.PI;
    const sunY = Math.sin(sunAngle);
    const sunX = Math.cos(sunAngle);
    this.sunDir.set(sunX * 0.78, sunY, -0.45).normalize();

    const dayFactor = THREE.MathUtils.clamp((sunY + 0.16) / 0.55, 0, 1);
    const duskFactor = THREE.MathUtils.clamp(1 - Math.abs(sunY - 0.06) / 0.28, 0, 1);

    const nightZen = new THREE.Color(0x050a14);
    const nightHor = new THREE.Color(0x0f1a29);
    const dayZen = new THREE.Color(0x2c66a1);
    const dayHor = new THREE.Color(0xaac4d4);
    const duskHor = new THREE.Color(0xd97b4c);
    const stormCol = new THREE.Color(0x3a4650);

    this.currentZenithColor.copy(nightZen).lerp(dayZen, dayFactor);
    this.currentHorizonColor.copy(nightHor).lerp(dayHor, dayFactor);
    this.currentHorizonColor.lerp(duskHor, duskFactor * 0.68);
    this.currentSunColor.setHex(0xfff1cc).lerp(new THREE.Color(0xff9248), duskFactor * 0.72);

    const cloudColor = new THREE.Color(0x1f2b3a)
      .lerp(new THREE.Color(0xf6f6f4), dayFactor)
      .lerp(new THREE.Color(0xffb485), duskFactor * 0.58);

    if (this.weather === 'OVERCAST' || this.rainIntensity > 0.05) {
      const m = 0.58 * (this.weather === 'OVERCAST' ? 0.55 : 1);
      this.currentZenithColor.lerp(stormCol, m);
      this.currentHorizonColor.lerp(stormCol, m * 0.85);
      cloudColor.lerp(new THREE.Color(0x4b555f), m);
    }
    if (this.lightningFlash > 0) {
      this.currentZenithColor.lerp(new THREE.Color(0xdce8ff), this.lightningFlash * 0.6);
      this.currentHorizonColor.lerp(new THREE.Color(0xdce8ff), this.lightningFlash * 0.6);
    }

    this.skyUniforms.uSunDir.value.copy(this.sunDir);
    this.skyUniforms.uZenithColor.value.copy(this.currentZenithColor);
    this.skyUniforms.uHorizonColor.value.copy(this.currentHorizonColor);
    this.skyUniforms.uSunColor.value.copy(this.currentSunColor);
    this.skyUniforms.uCloudColor.value.copy(cloudColor);
    this.skyUniforms.uTime.value = this.elapsed;
    this.skyUniforms.uCloudCover.value = this.weather === 'STORM' ? 0.78 : this.weather === 'RAIN' ? 0.68 : this.weather === 'OVERCAST' ? 0.60 : 0.42;
    this.skyUniforms.uDayFactor.value = dayFactor;

    this.scene.background.copy(this.currentHorizonColor);
    this.scene.fog.color.copy(this.currentHorizonColor).lerp(new THREE.Color(0x5d766e), dayFactor * 0.14);
    const baseFog = 0.0068 + (1 - dayFactor) * 0.011 + this.rainIntensity * 0.011;
    this.scene.fog.density = baseFog * this.gameRenderer.preset.fogScale;

    // Sync HDRI environment intensity with time & weather
    const weatherEnv = 1 - this.rainIntensity * 0.42 - (this.weather === 'OVERCAST' ? 0.18 : 0);
    this.gameRenderer.setEnvironmentIntensity((0.08 + dayFactor * 0.76) * weatherEnv);

    // Directional sun/moon light snapping to player
    const activeDir = sunY > -0.05 ? this.sunDir : this.sunDir.clone().negate();
    this.sunLight.position.set(
      playerPos.x + activeDir.x * 58,
      playerPos.y + Math.max(14, activeDir.y * 58),
      playerPos.z + activeDir.z * 58
    );
    this.sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);

    if (sunY > -0.05) {
      const weatherDim = 1 - this.rainIntensity * 0.55 - (this.weather === 'OVERCAST' ? 0.24 : 0);
      this.sunLight.intensity = (0.48 + dayFactor * 2.35) * weatherDim + this.lightningFlash * 2.2;
    } else {
      this.sunLight.intensity = 0.34 + this.lightningFlash * 2.5;
    }
    this.sunLight.color.copy(sunY > -0.05 ? this.currentSunColor : new THREE.Color(0x88aad6));

    this.hemiLight.color.copy(this.currentZenithColor).lerp(this.currentHorizonColor, 0.55);
    this.tmpGround.setHex(0x182118).lerp(new THREE.Color(0x4b5c37), dayFactor);
    this.hemiLight.groundColor.copy(this.tmpGround);
    this.hemiLight.intensity = 0.25 + dayFactor * 0.65;
    this.ambientLight.intensity = 0.10 + dayFactor * 0.12;

    this.starMat.opacity = Math.max(0, (1 - dayFactor * 1.45) * (1 - this.rainIntensity));

    this.gameRenderer.updateViewModelLight(
      this.hemiLight.color,
      this.tmpGround,
      0.34 + dayFactor * 0.72,
      this.sunLight.color
    );

    this.rainLines.visible = this.rainIntensity > 0.03;
    if (this.rainLines.visible) {
      this.rainMat.opacity = this.rainIntensity * 0.5;
      this.rainLines.position.set(playerPos.x, playerPos.y, playerPos.z);
      const arr = this.rainPositions;
      const fall = 22 * dt;
      for (let i = 0; i < RAIN_COUNT; i++) {
        const idx = i * 6;
        arr[idx + 1] -= fall;
        arr[idx + 4] -= fall;
        if (arr[idx + 1] < -4) {
          const rx = (Math.random() - 0.5) * 34;
          const ry = 13 + Math.random() * 6;
          const rz = (Math.random() - 0.5) * 34;
          arr[idx] = rx;
          arr[idx + 1] = ry;
          arr[idx + 2] = rz;
          arr[idx + 3] = rx - 0.09;
          arr[idx + 4] = ry - 0.95;
          arr[idx + 5] = rz;
        }
      }
      this.rainGeo.attributes.position.needsUpdate = true;
    }
  }
}
