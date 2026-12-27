import * as THREE from 'three';
import { POND_CENTER } from './Terrain.js';

export class WaterSystem {
  constructor(scene, textures) {
    this.scene = scene;
    this.oceanNormal = textures.get('waterNormal', 16, 16);
    this.pondNormal = textures.get('waterNormal', 3, 3);

    const oceanGeo = new THREE.PlaneGeometry(520, 520, 1, 1);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x164c5f,
      roughness: 0.24,
      metalness: 0.28,
      normalMap: this.oceanNormal,
      normalScale: new THREE.Vector2(0.35, 0.35),
      transparent: true,
      opacity: 0.88
    });
    this.ocean = new THREE.Mesh(oceanGeo, oceanMat);
    this.ocean.position.y = 0.0;
    this.ocean.receiveShadow = true;
    this.scene.add(this.ocean);

    const pondGeo = new THREE.CircleGeometry(POND_CENTER.radius, 28);
    pondGeo.rotateX(-Math.PI / 2);
    const pondMat = new THREE.MeshStandardMaterial({
      color: 0x1d5f68,
      roughness: 0.18,
      metalness: 0.22,
      normalMap: this.pondNormal,
      normalScale: new THREE.Vector2(0.28, 0.28),
      transparent: true,
      opacity: 0.82
    });
    this.pond = new THREE.Mesh(pondGeo, pondMat);
    this.pond.position.set(POND_CENTER.x, POND_CENTER.waterY, POND_CENTER.z);
    this.pond.receiveShadow = true;
    this.scene.add(this.pond);

    this.time = 0;
  }

  update(dt) {
    this.time += dt;
    this.oceanNormal.offset.x = (this.time * 0.025) % 1;
    this.oceanNormal.offset.y = (this.time * 0.015) % 1;
    this.pondNormal.offset.x = (this.time * 0.03) % 1;
    this.pondNormal.offset.y = -(this.time * 0.02) % 1;
    this.ocean.position.y = Math.sin(this.time * 0.9) * 0.08;
  }
}
