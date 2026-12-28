import * as THREE from 'three';
import { POND_CENTER } from './Terrain.js';

function createWaterMaterial(deepColor, shallowColor, isOcean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.5, 0.5, -0.5).normalize() },
      uSunColor: { value: new THREE.Color(0xfff0cc) },
      uSkyColor: { value: new THREE.Color(0x8cb3cc) },
      uDeepColor: { value: new THREE.Color(deepColor) },
      uShallowColor: { value: new THREE.Color(shallowColor) },
      uFogColor: { value: new THREE.Color(0x88a9ba) },
      uFogDensity: { value: 0.0068 },
      uWaveScale: { value: isOcean ? 0.14 : 0.35 },
      uWaveAmp: { value: isOcean ? 0.12 : 0.025 }
    },
    vertexShader: /* glsl */`
      uniform float uTime;
      uniform float uWaveAmp;
      varying vec3 vWorldPos;
      varying float vFogDepth;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float w = sin(wp.x * 0.25 + uTime * 1.15) * cos(wp.z * 0.22 + uTime * 0.9) * uWaveAmp;
        wp.y += w;
        vWorldPos = wp.xyz;
        vec4 mv = viewMatrix * wp;
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uWaveScale;
      varying vec3 vWorldPos;
      varying float vFogDepth;

      float waveH(vec2 p) {
        float t = uTime;
        float h = 0.0;
        h += sin(p.x * 1.3 + t * 1.4) * cos(p.y * 1.1 - t * 1.0) * 0.45;
        h += sin(p.x * 2.9 - p.y * 2.2 + t * 2.1) * 0.25;
        h += cos(p.x * 4.7 + p.y * 3.8 - t * 2.8) * 0.14;
        return h;
      }

      void main() {
        vec2 p = vWorldPos.xz * uWaveScale;
        float e = 0.08;
        float hC = waveH(p);
        float hX = waveH(p + vec2(e, 0.0));
        float hZ = waveH(p + vec2(0.0, e));
        vec3 N = normalize(vec3((hC - hX) * 2.2, 1.0, (hC - hZ) * 2.2));
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);

        // Schlick Fresnel reflection
        float fresnel = 0.06 + 0.94 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
        vec3 baseWater = mix(uDeepColor, uShallowColor, clamp(hC * 0.45 + 0.35, 0.0, 1.0));
        vec3 col = mix(baseWater, uSkyColor, fresnel * 0.78);

        // Crisp sun specular sparkle
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 180.0);
        float specBroad = pow(max(dot(N, H), 0.0), 22.0) * 0.18;
        col += uSunColor * (spec * 2.1 + specBroad);

        // Subtle crest foam shimmer
        float foam = smoothstep(0.62, 0.84, hC);
        col = mix(col, vec3(0.84, 0.90, 0.92), foam * 0.22);

        // Distance exponential fog matching world sky
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, 0.84 + fresnel * 0.14);
      }
    `
  });
}

export class WaterSystem {
  constructor(scene) {
    this.scene = scene;

    const oceanGeo = new THREE.PlaneGeometry(520, 520, 48, 48);
    oceanGeo.rotateX(-Math.PI / 2);
    this.oceanMat = createWaterMaterial(0x0c3447, 0x1a5f72, true);
    this.ocean = new THREE.Mesh(oceanGeo, this.oceanMat);
    this.ocean.position.y = 0.05;
    scene.add(this.ocean);

    const pondGeo = new THREE.CircleGeometry(POND_CENTER.radius, 36);
    pondGeo.rotateX(-Math.PI / 2);
    this.pondMat = createWaterMaterial(0x103c42, 0x1f676e, false);
    this.pond = new THREE.Mesh(pondGeo, this.pondMat);
    this.pond.position.set(POND_CENTER.x, POND_CENTER.waterY, POND_CENTER.z);
    scene.add(this.pond);

    this.time = 0;
  }

  update(dt, sky = null) {
    this.time += dt;
    for (const m of [this.oceanMat, this.pondMat]) {
      m.uniforms.uTime.value = this.time;
      if (sky) {
        m.uniforms.uSunDir.value.copy(sky.sunDir);
        m.uniforms.uSunColor.value.copy(sky.currentSunColor);
        m.uniforms.uSkyColor.value.copy(sky.currentHorizonColor).lerp(sky.currentZenithColor, 0.4);
        m.uniforms.uFogColor.value.copy(this.scene.fog.color);
        m.uniforms.uFogDensity.value = this.scene.fog.density;
      }
    }
  }
}
