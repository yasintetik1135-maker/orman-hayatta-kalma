import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';

class ViewModelPass extends Pass {
  constructor(vmScene, vmCamera) {
    super();
    this.vmScene = vmScene;
    this.vmCamera = vmCamera;
    this.needsSwap = false;
    this.enabled = true;
  }

  render(renderer, writeBuffer, readBuffer) {
    renderer.setRenderTarget(this.renderToScreen ? null : readBuffer);
    renderer.clearDepth();
    renderer.render(this.vmScene, this.vmCamera);
  }
}

export const QUALITY_PRESETS = {
  low: {
    pixelRatioCap: 1.0,
    shadowMapSize: 512,
    shadowsEnabled: false,
    postProcess: false,
    grassCount: 240,
    fernCount: 90,
    far: 170,
    fogScale: 1.2
  },
  medium: {
    pixelRatioCap: 1.35,
    shadowMapSize: 1024,
    shadowsEnabled: true,
    postProcess: true,
    grassCount: 460,
    fernCount: 190,
    far: 215,
    fogScale: 1.0
  },
  high: {
    pixelRatioCap: 1.75,
    shadowMapSize: 2048,
    shadowsEnabled: true,
    postProcess: true,
    grassCount: 680,
    fernCount: 280,
    far: 260,
    fogScale: 0.86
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
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = QUALITY_PRESETS[this.quality].shadowsEnabled;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.autoClear = false;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x7ca2ba);
    this.scene.fog = new THREE.FogExp2(0x88a9ba, 0.0068);

    this.camera = new THREE.PerspectiveCamera(
      70,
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

    this.vmAmbient = new THREE.HemisphereLight(0xd8e8f5, 0x544a3c, 1.05);
    this.viewModelScene.add(this.vmAmbient);
    this.vmDir = new THREE.DirectionalLight(0xfff4dd, 1.4);
    this.vmDir.position.set(1.8, 3.0, 2.2);
    this.viewModelScene.add(this.vmDir);

    // Post-processing pipeline (subtle cinematic bloom on fire, sun glint, glowing mushrooms)
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.vmPass = new ViewModelPass(this.viewModelScene, this.viewModelCamera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(1, window.innerWidth), Math.max(1, window.innerHeight)),
      0.24,
      0.45,
      0.90
    );
    this.outputPass = new OutputPass();

    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.vmPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.outputPass);

    this.resize();
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
  }

  get preset() {
    return QUALITY_PRESETS[this.quality];
  }

  setEnvironment(envMap) {
    if (!envMap) return;
    this.scene.environment = envMap;
    this.scene.environmentIntensity = 0.78;
    this.viewModelScene.environment = envMap;
    this.viewModelScene.environmentIntensity = 0.92;
  }

  setEnvironmentIntensity(val) {
    this.scene.environmentIntensity = val;
    this.viewModelScene.environmentIntensity = Math.max(0.18, val * 1.15);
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
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(width, height);
    this.bloomPass.setSize(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.viewModelCamera.aspect = width / height;
    this.viewModelCamera.updateProjectionMatrix();
  }

  updateViewModelLight(skyColor, groundColor, intensity, dirColor) {
    this.vmAmbient.color.copy(skyColor);
    this.vmAmbient.groundColor.copy(groundColor);
    this.vmAmbient.intensity = Math.max(0.22, intensity * 0.95);
    this.vmDir.color.copy(dirColor);
    this.vmDir.intensity = Math.max(0.12, intensity * 1.25);
  }

  render(showViewModel = true) {
    this.vmPass.enabled = showViewModel;
    if (this.preset.postProcess) {
      this.composer.render();
    } else {
      this.renderer.clear(true, true, true);
      this.renderer.render(this.scene, this.camera);
      if (showViewModel) {
        this.renderer.clearDepth();
        this.renderer.render(this.viewModelScene, this.viewModelCamera);
      }
    }
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
    this.composer.dispose();
    this.renderer.dispose();
  }
}
