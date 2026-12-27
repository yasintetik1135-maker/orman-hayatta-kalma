import * as THREE from 'three';

export const QUALITY_PRESETS = {
  low: {
    pixelRatioCap: 0.9,
    shadowMapSize: 512,
    shadowsEnabled: false,
    grassCount: 180,
    far: 155,
    fogScale: 1.25
  },
  medium: {
    pixelRatioCap: 1.25,
    shadowMapSize: 1024,
    shadowsEnabled: true,
    grassCount: 420,
    far: 195,
    fogScale: 1.0
  },
  high: {
    pixelRatioCap: 1.6,
    shadowMapSize: 2048,
    shadowsEnabled: true,
    grassCount: 680,
    far: 240,
    fogScale: 0.88
  }
};

export class GameRenderer {
  constructor(canvas, quality = 'medium') {
    this.canvas = canvas;
    this.quality = QUALITY_PRESETS[quality] ? quality : 'medium';

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;
    this.renderer.shadowMap.enabled = QUALITY_PRESETS[this.quality].shadowsEnabled;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.autoClear = false;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x7ca2ba);
    this.scene.fog = new THREE.FogExp2(0x88a9ba, 0.0088);

    this.camera = new THREE.PerspectiveCamera(
      72,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.15,
      QUALITY_PRESETS[this.quality].far
    );

    this.viewModelScene = new THREE.Scene();
    this.viewModelCamera = new THREE.PerspectiveCamera(
      62,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.03,
      10
    );

    // Dedicated lighting on the viewmodel so hands/axe/lighter are crisp
    this.vmAmbient = new THREE.HemisphereLight(0xd8e8f5, 0x544a3c, 1.2);
    this.viewModelScene.add(this.vmAmbient);
    this.vmDir = new THREE.DirectionalLight(0xfff4dd, 1.25);
    this.vmDir.position.set(1.5, 2.5, 2.0);
    this.viewModelScene.add(this.vmDir);

    this.resize();
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
  }

  get preset() {
    return QUALITY_PRESETS[this.quality];
  }

  setQuality(quality) {
    if (!QUALITY_PRESETS[quality]) return;
    this.quality = quality;
    const p = QUALITY_PRESETS[quality];
    this.renderer.shadowMap.enabled = p.shadowsEnabled;
    this.camera.far = p.far;
    this.camera.updateProjectionMatrix();
    this.resize();
  }

  resize() {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, this.preset.pixelRatioCap);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.viewModelCamera.aspect = width / height;
    this.viewModelCamera.updateProjectionMatrix();
  }

  updateViewModelLight(skyColor, groundColor, intensity, dirColor) {
    this.vmAmbient.color.copy(skyColor);
    this.vmAmbient.groundColor.copy(groundColor);
    this.vmAmbient.intensity = Math.max(0.18, intensity * 0.95);
    this.vmDir.color.copy(dirColor);
    this.vmDir.intensity = Math.max(0.08, intensity * 0.85);
  }

  render(showViewModel = true) {
    this.renderer.clear(true, true, true);
    this.renderer.render(this.scene, this.camera);
    if (showViewModel) {
      this.renderer.clearDepth();
      this.renderer.render(this.viewModelScene, this.viewModelCamera);
    }
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
  }
}
