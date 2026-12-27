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
export const SEGMENTS = 128;
export const HALF_WORLD = WORLD_SIZE / 2;
export const POND_CENTER = { x: -32, z: 22, radius: 11.5, waterY: 2.6 };
export const CRASH_CENTER = { x: -4, z: -6 };
export const CAVE_ENTRANCE = { x: 18, z: -50 };
export const CAVE_ORIGIN = { x: 300, y: 0, z: 0 };

export class Terrain {
  constructor(scene, textures) {
    this.scene = scene;
    this.size = WORLD_SIZE;
    this.segments = SEGMENTS;
    this.heights = new Float32Array((SEGMENTS + 1) * (SEGMENTS + 1));

    this._generateMesh(textures);
  }

  _computeRawHeight(x, z) {
    // Distance from island center (slightly elongated E-W)
    const nx = x / 74;
    const nz = z / 68;
    const radial = Math.sqrt(nx * nx + nz * nz);

    // Organic coastline wobble
    const coastNoise = (fbm(x * 0.025 + 11.3, z * 0.025 - 4.7, 3) - 0.5) * 0.28;
    const islandMask = 1 - smoothstep(0.68, 1.04, radial + coastNoise);

    // Base rolling forest hills
    const rolling = fbm(x * 0.022 + 3.1, z * 0.022 + 7.4, 4) * 7.2;
    const detail = (fbm(x * 0.08, z * 0.08, 2) - 0.5) * 0.85;
    let h = -2.2 + islandMask * (4.6 + rolling + detail);

    // Southern sandy beach slope down to ocean
    const southSlope = smoothstep(34, 62, z);
    h = THREE.MathUtils.lerp(h, Math.max(-1.6, h * 0.35 + 0.4), southSlope * 0.78);

    // Northern rocky ridge & cave cliff
    const ridgeDist = Math.hypot((x - 12) * 0.75, z + 55);
    const ridge = (1 - smoothstep(6, 28, ridgeDist)) * 11.5;
    h += ridge * islandMask;

    // Flatten a natural entry pad right in front of the cave entrance
    const cavePadDist = Math.hypot(x - CAVE_ENTRANCE.x, z - (CAVE_ENTRANCE.z + 5));
    const cavePad = 1 - smoothstep(4.5, 11, cavePadDist);
    h = THREE.MathUtils.lerp(h, 7.6, cavePad * 0.85);

    // Central crash site gentle clearing
    const crashDist = Math.hypot(x - CRASH_CENTER.x, z - CRASH_CENTER.z);
    const crashFlat = 1 - smoothstep(8.5, 22, crashDist);
    h = THREE.MathUtils.lerp(h, 4.6, crashFlat * 0.92);

    // Freshwater pond basin
    const pondDist = Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z);
    if (pondDist < POND_CENTER.radius + 7) {
      const basin = 1 - smoothstep(POND_CENTER.radius - 4.5, POND_CENTER.radius + 6.5, pondDist);
      h = THREE.MathUtils.lerp(h, 1.55, basin * 0.96);
    }

    return h;
  }

  _generateMesh(textures) {
    const geom = new THREE.PlaneGeometry(this.size, this.size, this.segments, this.segments);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    const colors = new Float32Array(pos.count * 3);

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

    const cSand = new THREE.Color(0xbfa77e);
    const cWetSand = new THREE.Color(0x7c6a51);
    const cGrass = new THREE.Color(0x3b5930);
    const cForestFloor = new THREE.Color(0x47452e);
    const cDirt = new THREE.Color(0x5d4630);
    const cRock = new THREE.Color(0x62655f);
    const cMud = new THREE.Color(0x4b4432);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = norm.getY(i);
      const slope = 1 - ny;

      const pondDist = Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z);
      const crashDist = Math.hypot(x - CRASH_CENTER.x, z - CRASH_CENTER.z);
      const patch = fbm(x * 0.09 + 4.2, z * 0.09 - 1.9, 2);

      if (y < 0.25) {
        tmp.copy(cWetSand);
      } else if (y < 1.65) {
        tmp.copy(cWetSand).lerp(cSand, smoothstep(0.25, 1.3, y));
      } else if (y < 2.7) {
        tmp.copy(cSand).lerp(cGrass, smoothstep(1.65, 2.7, y));
      } else {
        tmp.copy(cGrass).lerp(cForestFloor, patch * 0.72);
      }

      // Pond muddy rim
      if (pondDist < POND_CENTER.radius + 3.8 && y < 3.4) {
        const rim = 1 - smoothstep(POND_CENTER.radius - 1.5, POND_CENTER.radius + 3.6, pondDist);
        tmp.lerp(cMud, rim * 0.85);
      }

      // Scorched/churned earth along plane crash skid
      if (crashDist < 12) {
        const skid = (1 - smoothstep(3, 12, crashDist)) * (0.45 + patch * 0.4);
        tmp.lerp(cDirt, skid * 0.7);
      }

      // Rocky cliffs on steep slopes or high ridge
      if (slope > 0.16 || y > 10.5) {
        const rockMix = Math.max(
          smoothstep(0.16, 0.34, slope),
          smoothstep(10.5, 14.2, y) * 0.85
        );
        tmp.lerp(cRock, rockMix);
      }

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: textures.get('terrainDetail'),
      roughness: 0.94,
      metalness: 0.02
    });

    this.mesh = new THREE.Mesh(geom, mat);
    this.mesh.receiveShadow = true;
    this.scene.add(this.mesh);
  }

  getHeightAt(x, z) {
    // Check if player is inside the underground cave system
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
    return Math.sin(lx * 0.25) * 0.12 + Math.cos(lz * 0.22) * 0.12;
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
