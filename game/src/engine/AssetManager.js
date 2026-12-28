import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

export class AssetManager {
  constructor(renderer) {
    this.renderer = renderer;
    this.tex = {};
    this.envMap = null;
    this.models = {};
    this.maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy() || 1);
  }

  async loadAll(onProgress = () => {}) {
    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();
    const rgbeLoader = new RGBELoader();

    const pbrTexJobs = [
      ['forest_diff', './assets/pbr/forest_diff.webp', true, true],
      ['forest_nor', './assets/pbr/forest_nor.webp', false, true],
      ['forest_rough', './assets/pbr/forest_rough.webp', false, true],
      ['grass_diff', './assets/pbr/grass_diff.webp', true, true],
      ['grass_nor', './assets/pbr/grass_nor.webp', false, true],
      ['grass_rough', './assets/pbr/grass_rough.webp', false, true],
      ['sand_diff', './assets/pbr/sand_diff.webp', true, true],
      ['sand_nor', './assets/pbr/sand_nor.webp', false, true],
      ['sand_rough', './assets/pbr/sand_rough.webp', false, true],
      ['rock_diff', './assets/pbr/rock_diff.webp', true, true],
      ['rock_nor', './assets/pbr/rock_nor.webp', false, true],
      ['rock_rough', './assets/pbr/rock_rough.webp', false, true],
      ['bark_diff', './assets/pbr/bark_diff.webp', true, true],
      ['bark_nor', './assets/pbr/bark_nor.webp', false, true],
      ['bark_rough', './assets/pbr/bark_rough.webp', false, true],
      ['planks_diff', './assets/pbr/planks_diff.webp', true, true],
      ['planks_nor', './assets/pbr/planks_nor.webp', false, true],
      ['planks_rough', './assets/pbr/planks_rough.webp', false, true],
      ['metal_diff', './assets/pbr/metal_diff.webp', true, true],
      ['metal_nor', './assets/pbr/metal_nor.webp', false, true],
      ['metal_rough', './assets/pbr/metal_rough.webp', false, true],
      ['pine_bough', './assets/foliage/pine_bough.png', true, false],
      ['pine_bough_nor', './assets/foliage/pine_bough_nor.webp', false, false],
      ['birch_branch', './assets/foliage/birch_branch.png', true, false],
      ['birch_branch_nor', './assets/foliage/birch_branch_nor.webp', false, false],
      ['grass_tuft', './assets/foliage/grass_tuft.png', true, false]
    ];

    const modelJobs = [
      ['hatchet', './assets/models/hatchet/hatchet.gltf'],
      ['fern', './assets/models/fern_02/fern_02.gltf'],
      ['stump', './assets/models/tree_stump_01/tree_stump_01.gltf']
    ];

    const total = pbrTexJobs.length + modelJobs.length + 1;
    let done = 0;
    const tick = (label) => {
      done += 1;
      onProgress(Math.min(100, Math.round((done / total) * 100)), label);
    };

    // Load HDRI + convert to PMREM environment map
    const hdriPromise = rgbeLoader.loadAsync('./assets/hdri/epping_forest_1k.hdr')
      .then((hdr) => {
        const pmrem = new THREE.PMREMGenerator(this.renderer);
        pmrem.compileEquirectangularShader();
        const envRT = pmrem.fromEquirectangular(hdr);
        this.envMap = envRT.texture;
        hdr.dispose();
        pmrem.dispose();
        tick('Orman ışığı hazırlanıyor...');
      })
      .catch((err) => {
        console.warn('HDRI load fallback:', err);
        tick('Işık yedeği yüklendi');
      });

    const texPromises = pbrTexJobs.map(([key, url, isSRGB, repeat]) =>
      texLoader.loadAsync(url)
        .then((t) => {
          t.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
          t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
          t.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          t.anisotropy = this.maxAniso;
          t.needsUpdate = true;
          this.tex[key] = t;
          tick('PBR dokular yükleniyor...');
        })
        .catch((err) => {
          console.warn(`Texture failed ${key}:`, err);
          tick('Doku atlandı');
        })
    );

    const modelPromises = modelJobs.map(([key, url]) =>
      gltfLoader.loadAsync(url)
        .then((gltf) => {
          this.models[key] = gltf.scene;
          tick('3D modeller yükleniyor...');
        })
        .catch((err) => {
          console.warn(`Model failed ${key}:`, err);
          tick('Model atlandı');
        })
    );

    await Promise.all([hdriPromise, ...texPromises, ...modelPromises]);
    onProgress(100, 'Hazır!');
    return this;
  }

  cloneTex(key, rx = 1, ry = 1) {
    const base = this.tex[key];
    if (!base) return null;
    if (rx === 1 && ry === 1) return base;
    const c = base.clone();
    c.wrapS = THREE.RepeatWrapping;
    c.wrapT = THREE.RepeatWrapping;
    c.repeat.set(rx, ry);
    c.colorSpace = base.colorSpace;
    c.anisotropy = this.maxAniso;
    c.needsUpdate = true;
    return c;
  }
}
