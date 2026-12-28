import * as THREE from 'three';

function hash2(ix, iz) {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm(x, z, octaves = 4) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += valueNoise(x * freq, z * freq) * amp;
    freq *= 2.02;
    amp *= 0.5;
  }
  return val;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export const WORLD_SIZE = 180;
export const SEGMENTS = 144;
export const HALF_WORLD = WORLD_SIZE / 2;
export const POND_CENTER = { x: -32, z: 22, radius: 11.5, waterY: 2.6 };
export const CRASH_CENTER = { x: -4, z: -6 };
export const CAVE_ENTRANCE = { x: 18, z: -50 };
export const CAVE_ORIGIN = { x: 300, y: 0, z: 0 };

export class Terrain {
  constructor(scene, textures, assets = null) {
    this.scene = scene;
    this.size = WORLD_SIZE;
    this.segments = SEGMENTS;
    this.heights = new Float32Array((SEGMENTS + 1) * (SEGMENTS + 1));

    this._generateMesh(textures, assets);
  }

  _computeRawHeight(x, z) {
    const nx = x / 74;
    const nz = z / 68;
    const radial = Math.sqrt(nx * nx + nz * nz);
    const coastNoise = (fbm(x * 0.025 + 11.3, z * 0.025 - 4.7, 3) - 0.5) * 0.28;
    const islandMask = 1 - smoothstep(0.68, 1.04, radial + coastNoise);

    const rolling = fbm(x * 0.022 + 3.1, z * 0.022 + 7.4, 4) * 7.2;
    const detail = (fbm(x * 0.08, z * 0.08, 2) - 0.5) * 0.85;
    let h = -2.2 + islandMask * (4.6 + rolling + detail);

    const southSlope = smoothstep(34, 62, z);
    h = THREE.MathUtils.lerp(h, Math.max(-1.6, h * 0.35 + 0.4), southSlope * 0.78);

    const ridgeDist = Math.hypot((x - 12) * 0.75, z + 55);
    const ridge = (1 - smoothstep(6, 28, ridgeDist)) * 11.5;
    h += ridge * islandMask;

    const cavePadDist = Math.hypot(x - CAVE_ENTRANCE.x, z - (CAVE_ENTRANCE.z + 5));
    const cavePad = 1 - smoothstep(4.5, 11, cavePadDist);
    h = THREE.MathUtils.lerp(h, 7.6, cavePad * 0.85);

    const crashDist = Math.hypot(x - CRASH_CENTER.x, z - CRASH_CENTER.z);
    const crashFlat = 1 - smoothstep(8.5, 22, crashDist);
    h = THREE.MathUtils.lerp(h, 4.6, crashFlat * 0.92);

    const pondDist = Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z);
    if (pondDist < POND_CENTER.radius + 7) {
      const basin = 1 - smoothstep(POND_CENTER.radius - 4.5, POND_CENTER.radius + 6.5, pondDist);
      h = THREE.MathUtils.lerp(h, 1.55, basin * 0.96);
    }

    return h;
  }

  _generateMesh(textures, assets) {
    const geom = new THREE.PlaneGeometry(this.size, this.size, this.segments, this.segments);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    for (let iz = 0; iz <= this.segments; iz++) {
      for (let ix = 0; ix <= this.segments; ix++) {
        const idx = iz * (this.segments + 1) + ix;
        const x = pos.getX(idx);
        const z = pos.getZ(idx);
        const y = this._computeRawHeight(x, z);
        pos.setY(idx, y);
        this.heights[idx] = y;
      }
    }

    geom.computeVertexNormals();
    const norm = geom.attributes.normal;

    const colors = new Float32Array(pos.count * 3);
    const splats = new Float32Array(pos.count * 4); // x=grass, y=forestFloor, z=sand, w=rock

    const cWetSand = new THREE.Color(0x96856e);
    const cDryTint = new THREE.Color(0xf2f0e6);
    const cLush = new THREE.Color(0xc2cfa6);
    const cSkid = new THREE.Color(0x8a755e);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = norm.getY(i);
      const slope = 1 - ny;

      const pondDist = Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z);
      const crashDist = Math.hypot(x - CRASH_CENTER.x, z - CRASH_CENTER.z);
      const patch = fbm(x * 0.085 + 4.2, z * 0.085 - 1.9, 2);

      let wGrass = 0;
      let wForest = 0;
      let wSand = 0;
      let wRock = 0;

      if (y < 2.2) {
        wSand = 1.0 - smoothstep(1.3, 2.2, y);
        wGrass = 1.0 - wSand;
      } else {
        wForest = smoothstep(0.28, 0.72, patch);
        wGrass = 1.0 - wForest;
      }

      // Pond muddy shoreline blends forest floor
      if (pondDist < POND_CENTER.radius + 4.0 && y < 3.5) {
        const rim = 1 - smoothstep(POND_CENTER.radius - 1.0, POND_CENTER.radius + 3.8, pondDist);
        wForest = Math.max(wForest, rim * 0.9);
      }

      // Crash skid blends raw churned forest soil
      if (crashDist < 12) {
        const skid = (1 - smoothstep(3, 12, crashDist)) * (0.55 + patch * 0.45);
        wForest = Math.max(wForest, skid * 0.85);
      }

      // Cliffs and northern ridge blend rock normal & diffuse
      if (slope > 0.14 || y > 10.2) {
        wRock = Math.max(
          smoothstep(0.14, 0.30, slope),
          smoothstep(10.2, 14.0, y) * 0.88
        );
      }

      const sum = wGrass + wForest + wSand + wRock + 1e-5;
      splats[i * 4] = wGrass / sum;
      splats[i * 4 + 1] = wForest / sum;
      splats[i * 4 + 2] = wSand / sum;
      splats[i * 4 + 3] = wRock / sum;

      // Subtle macro color tinting (wet sand near shoreline, richer forest shade)
      tmp.copy(cDryTint);
      if (y < 0.8) tmp.lerp(cWetSand, 1 - smoothstep(-0.2, 0.8, y));
      else if (wGrass > 0.3) tmp.lerp(cLush, wGrass * 0.38);
      if (crashDist < 10) tmp.lerp(cSkid, (1 - smoothstep(2.5, 10, crashDist)) * 0.45);

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.setAttribute('splatWeights', new THREE.BufferAttribute(splats, 4));

    const hasPBR = assets?.tex?.grass_diff && assets?.tex?.forest_diff && assets?.tex?.sand_diff && assets?.tex?.rock_diff;

    let mat;
    if (hasPBR) {
      const tGrassD = assets.tex.grass_diff;
      const tForestD = assets.tex.forest_diff;
      const tSandD = assets.tex.sand_diff;
      const tRockD = assets.tex.rock_diff;
      const tGrassN = assets.tex.grass_nor;
      const tForestN = assets.tex.forest_nor;
      const tSandN = assets.tex.sand_nor;
      const tRockN = assets.tex.rock_nor;

      mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: tGrassD,
        normalMap: tGrassN,
        normalScale: new THREE.Vector2(1.25, 1.25),
        roughness: 0.90,
        metalness: 0.02
      });

      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uForestDiff = { value: tForestD };
        shader.uniforms.uSandDiff = { value: tSandD };
        shader.uniforms.uRockDiff = { value: tRockD };
        shader.uniforms.uForestNor = { value: tForestN };
        shader.uniforms.uSandNor = { value: tSandN };
        shader.uniforms.uRockNor = { value: tRockN };

        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
            attribute vec4 splatWeights;
            varying vec4 vSplat;
            varying vec2 vWorldUv;`
          )
          .replace(
            '#include <worldpos_vertex>',
            `#include <worldpos_vertex>
            vSplat = splatWeights;
            vWorldUv = position.xz * 0.20;`
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform sampler2D uForestDiff;
            uniform sampler2D uSandDiff;
            uniform sampler2D uRockDiff;
            uniform sampler2D uForestNor;
            uniform sampler2D uSandNor;
            uniform sampler2D uRockNor;
            varying vec4 vSplat;
            varying vec2 vWorldUv;`
          )
          .replace(
            '#include <map_fragment>',
            `#ifdef USE_MAP
              vec2 uvM = vWorldUv * 0.24;
              vec3 cGrass = mix(texture2D(map, vWorldUv).rgb, texture2D(map, uvM).rgb, 0.28);
              vec3 cForest = mix(texture2D(uForestDiff, vWorldUv * 0.95).rgb, texture2D(uForestDiff, uvM * 1.1).rgb, 0.25);
              vec3 cSand = mix(texture2D(uSandDiff, vWorldUv * 1.15).rgb, texture2D(uSandDiff, uvM).rgb, 0.22);
              vec3 cRock = mix(texture2D(uRockDiff, vWorldUv * 0.72).rgb, texture2D(uRockDiff, uvM * 0.85).rgb, 0.30);
              vec4 w = vSplat;
              vec3 blendCol = cGrass * w.x + cForest * w.y + cSand * w.z + cRock * w.w;
              diffuseColor *= vec4(blendCol, 1.0);
            #endif`
          )
          .replace(
            '#include <normal_fragment_maps>',
            `#ifdef USE_NORMALMAP_TANGENTSPACE
              vec3 nGrass = texture2D(normalMap, vWorldUv).xyz * 2.0 - 1.0;
              vec3 nForest = texture2D(uForestNor, vWorldUv * 0.95).xyz * 2.0 - 1.0;
              vec3 nSand = texture2D(uSandNor, vWorldUv * 1.15).xyz * 2.0 - 1.0;
              vec3 nRock = texture2D(uRockNor, vWorldUv * 0.72).xyz * 2.0 - 1.0;
              vec4 wn = vSplat;
              vec3 mapN = normalize(nGrass * wn.x + nForest * wn.y + nSand * wn.z + nRock * wn.w);
              mapN.xy *= normalScale;
              normal = normalize(tbn * mapN);
            #endif`
          );
      };
      mat.customProgramCacheKey = () => 'orman_terrain_splat_v2';
    } else {
      mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: textures.get('terrainDetail'),
        roughness: 0.94,
        metalness: 0.02
      });
    }

    this.mesh = new THREE.Mesh(geom, mat);
    this.mesh.receiveShadow = true;
    this.scene.add(this.mesh);
  }

  getHeightAt(x, z) {
    if (x > 250) {
      return this.getCaveHeightAt(x, z);
    }
    const u = ((x + HALF_WORLD) / this.size) * this.segments;
    const v = ((z + HALF_WORLD) / this.size) * this.segments;
    const ix = Math.max(0, Math.min(this.segments - 1, Math.floor(u)));
    const iz = Math.max(0, Math.min(this.segments - 1, Math.floor(v)));
    const fx = Math.max(0, Math.min(1, u - ix));
    const fz = Math.max(0, Math.min(1, v - iz));
    const stride = this.segments + 1;
    const h00 = this.heights[iz * stride + ix];
    const h10 = this.heights[iz * stride + ix + 1];
    const h01 = this.heights[(iz + 1) * stride + ix];
    const h11 = this.heights[(iz + 1) * stride + ix + 1];
    const hx0 = h00 + (h10 - h00) * fx;
    const hx1 = h01 + (h11 - h01) * fx;
    return hx0 + (hx1 - hx0) * fz;
  }

  getCaveHeightAt(x, z) {
    const lx = x - CAVE_ORIGIN.x;
    const lz = z - CAVE_ORIGIN.z;
    return Math.sin(lx * 0.25) * 0.14 + Math.cos(lz * 0.22) * 0.14;
  }

  getNormalYAt(x, z) {
    const d = 0.7;
    const hL = this.getHeightAt(x - d, z);
    const hR = this.getHeightAt(x + d, z);
    const hD = this.getHeightAt(x, z - d);
    const hU = this.getHeightAt(x, z + d);
    const v = new THREE.Vector3(hL - hR, 2 * d, hD - hU).normalize();
    return v.y;
  }

  isInPond(x, z) {
    return Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z) < POND_CENTER.radius - 1.2;
  }

  getSurfaceType(x, z) {
    if (x > 250) return 'rock';
    const y = this.getHeightAt(x, z);
    if (this.isInPond(x, z) && y < POND_CENTER.waterY - 0.1) return 'water';
    if (y < 0.25) return 'water';
    if (y < 1.85) return 'sand';
    if (this.getNormalYAt(x, z) < 0.85 || y > 11.2) return 'rock';
    return 'grass';
  }
}
