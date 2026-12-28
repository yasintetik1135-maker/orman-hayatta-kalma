import * as THREE from 'three';
import { GameRenderer } from './engine/Renderer.js';
import { ProceduralTextures } from './engine/Textures.js';
import { AssetManager } from './engine/AssetManager.js';
import { AudioEngine } from './engine/AudioEngine.js';
import { InputManager } from './engine/InputManager.js';
import { Terrain, CRASH_CENTER, POND_CENTER, CAVE_ENTRANCE, CAVE_ORIGIN } from './world/Terrain.js';
import { SkyAndWeather } from './world/SkyAndWeather.js';
import { WaterSystem } from './world/WaterSystem.js';
import { CrashSite } from './world/CrashSite.js';
import { ForestSystem } from './world/ForestSystem.js';
import { ParticleSystem } from './systems/ParticleSystem.js';
import { Inventory, ITEM_DEFS } from './systems/Inventory.js';
import { SaveSystem } from './systems/SaveSystem.js';
import { Player } from './entities/Player.js';
import { ViewModel } from './entities/ViewModel.js';
import { BuildingSystem, BP_MAP } from './entities/BuildingSystem.js';
import { CannibalAI } from './entities/CannibalAI.js';
import { Wildlife } from './entities/Wildlife.js';
import { UIManager } from './ui/UIManager.js';

class OrmanGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.settings = SaveSystem.loadSettings();
    this.renderer = new GameRenderer(this.canvas, this.settings.quality);
    this.textures = new ProceduralTextures();
    this.assets = new AssetManager(this.renderer.renderer);
    this.audio = new AudioEngine();
    this.audio.setVolume(this.settings.volume);

    this.mode = 'title'; // 'title' | 'playing' | 'paused' | 'dead'
    this.titleOrbitAngle = 0.45;
    this.lastTime = performance.now();
    this.fpsAccum = 0;
    this.fpsFrames = 0;
    this.currentFps = 60;
    this.activeInteract = null;
    this.objectiveText = 'Uçak enkazındaki bavulları kır, ağaç kes ve ateş yak.';
    this.appBackgroundPaused = false;
    this.ready = false;

    this.input = new InputManager({
      lookSensitivity: this.settings.sensitivity,
      invertY: this.settings.invertY,
      onAction: (act, arg) => this._handleAction(act, arg)
    });

    this.ui = new UIManager({
      onNewGame: () => this.startNewGame(),
      onContinueGame: () => this.continueSavedGame(),
      onReturnTitle: () => this.returnToTitle(),
      onResume: () => this._resumePlay(),
      onQuickSave: () => this.saveCurrentGame('Oyun kaydedildi!'),
      onDialogClosed: () => this._resumePlay(),
      onToggleBook: () => this._toggleDialog('book'),
      onToggleInventory: () => this._toggleDialog('inventory'),
      onToggleMap: () => this._toggleDialog('map'),
      onTogglePause: () => this._toggleDialog('pause'),
      onInteract: () => this.performInteract(),
      onDropLog: () => this.dropCarriedLog(),
      onJump: () => { if (this.mode === 'playing') this.player.jump(); },
      onCrouch: () => { if (this.mode === 'playing') this.player.crouching = !this.player.crouching; },
      onLighter: () => this.toggleLighter(),
      onToggleSprint: () => { this.input.sprintToggle = !this.input.sprintToggle; this.ui.showToast(this.input.sprintToggle ? 'Sürekli koşu açık' : 'Koşu normal', 1200); },
      onAttackDown: () => { this.audio.unlock(); this.input.attackHeld = true; this.performAttack(); },
      onAttackUp: () => { this.input.attackHeld = false; },
      onBlockChange: (b) => { this.input.blockHeld = b; },
      onHotbarSelect: (slot) => this._selectHotbar(slot),
      onSelectBlueprint: (bpId) => this._startBlueprint(bpId),
      onBpRotate: () => { if (this.buildings) this.buildings.rotatePlacement(); },
      onBpConfirm: () => this._confirmBlueprint(),
      onBpCancel: () => this._cancelBlueprint(),
      onInventoryItemClick: (itemId) => this._useInventoryItem(itemId),
      onCraft: (recipe) => this._craftRecipe(recipe),
      onSettingsChange: (s) => this._applySettings(s),
      onOpenSettings: () => this.ui.openSettings(this.settings),
      onWakeInCave: () => this._wakeUpInCave()
    });

    this.input.attachTouchZones(
      document.getElementById('joystick-zone'),
      document.getElementById('look-zone'),
      document.getElementById('floating-joystick'),
      document.getElementById('joystick-thumb')
    );

    this.ui.applyTouchVisibility(this.settings.touchMode);
    this._bindAndroidHooks();
    this._exposeDebugHooks();

    document.getElementById('look-zone').addEventListener('dblclick', () => {
      if (this.mode === 'playing' && !this.input.isTouchActive && this.canvas.requestPointerLock) {
        try { this.canvas.requestPointerLock(); } catch {}
      }
    });

    this._boot();
  }

  async _boot() {
    const loadOverlay = document.getElementById('loading-overlay');
    const loadBar = document.getElementById('load-bar');
    const loadStatus = document.getElementById('load-status');

    await this.assets.loadAll((pct, label) => {
      if (loadBar) loadBar.style.width = `${pct}%`;
      if (loadStatus) loadStatus.textContent = label;
    });

    if (this.assets.envMap) {
      this.renderer.setEnvironment(this.assets.envMap);
    }

    this._initWorld(null);
    this.ready = true;
    this.ui.setTitleVisible(true);
    if (loadOverlay) {
      loadOverlay.classList.add('done');
      setTimeout(() => loadOverlay.remove(), 500);
    }
    this.lastTime = performance.now();
    requestAnimationFrame((t) => this._loop(t));
  }

  _bindAndroidHooks() {
    window.onAndroidBack = () => {
      if (this.ui.isAnyDialogOpen()) {
        this.ui.closeAllDialogs();
        if (this.mode === 'paused') this._resumePlay();
        return;
      }
      if (this.buildings && this.buildings.placingType) {
        this._cancelBlueprint();
        return;
      }
      if (this.mode === 'playing') {
        this._toggleDialog('pause');
      }
    };

    window.onAndroidLifecycle = (state) => {
      if (state === 'pause') {
        this.appBackgroundPaused = true;
        this.audio.setPaused(true);
        if (this.mode === 'playing') this.saveCurrentGame();
      } else if (state === 'resume') {
        this.appBackgroundPaused = false;
        this.audio.setPaused(false);
        this.lastTime = performance.now();
      }
    };
  }

  _disposeWorld() {
    while (this.renderer.scene.children.length > 0) {
      this.renderer.scene.remove(this.renderer.scene.children[0]);
    }
    while (this.renderer.viewModelScene.children.length > 0) {
      this.renderer.viewModelScene.remove(this.renderer.viewModelScene.children[0]);
    }
    this.renderer.viewModelScene.add(this.renderer.vmAmbient);
    this.renderer.viewModelScene.add(this.renderer.vmDir);
  }

  _initWorld(saveData) {
    this._disposeWorld();

    this.terrain = new Terrain(this.renderer.scene, this.textures, this.assets);
    this.sky = new SkyAndWeather(this.renderer.scene, this.renderer);
    this.water = new WaterSystem(this.renderer.scene);
    this.particles = new ParticleSystem(this.renderer.scene);

    this.crashSite = new CrashSite(this.renderer.scene, this.terrain, this.textures, saveData?.smashedSuitcases || [], this.assets);
    this.forest = new ForestSystem(
      this.renderer.scene,
      this.terrain,
      this.textures,
      this.renderer.preset.grassCount,
      {
        choppedTrees: saveData?.choppedTrees || [],
        cavePickups: saveData?.cavePickups || []
      },
      this.assets,
      this.renderer.preset.fernCount || 190
    );
    this.buildings = new BuildingSystem(this.renderer.scene, this.terrain, this.textures, saveData?.buildings || [], this.assets);
    this.cannibals = new CannibalAI(this.renderer.scene, this.terrain, this.textures);
    this.wildlife = new Wildlife(this.renderer.scene, this.terrain);

    this.inventory = new Inventory();
    this.player = new Player(this.renderer.camera, this.terrain);
    this.viewModel = new ViewModel(this.renderer.viewModelScene, this.renderer.scene, this.textures, this.assets);

    if (saveData) {
      this.inventory.deserialize(saveData.inventory);
      this.player.deserialize(saveData.player);
      this.sky.day = saveData.day ?? 1;
      this.sky.timeOfDay = saveData.timeOfDay ?? 8.5;
      this.sky.weather = saveData.weather ?? 'CLEAR';
      this.crashSite.manifestFound = !!saveData.manifestFound;
    }

    this.viewModel.equip(this.inventory.getEquippedId());
    this.ui.renderHotbar(this.inventory);
    this._updateObjective();
  }

  startNewGame() {
    this.audio.unlock();
    this.audio.playUiClick();
    this._initWorld(null);
    this.player.isCave = !!this.player.isCave;
    this.renderer.camera.up.set(0, 1, 0);
    this.renderer.camera.rotation.set(this.player.pitch, this.player.yaw, 0, 'YXZ');
    this.mode = 'playing';
    this.input.setPaused(false);
    this.ui.closeAllDialogs();
    this.ui.setTitleVisible(false);
    this.ui.showToast('Uçak enkazından kurtuldun! Bavulları kır ve ateş yak.', 3800);
  }

  continueSavedGame() {
    this.audio.unlock();
    const save = SaveSystem.load();
    if (!save) {
      this.startNewGame();
      return;
    }
    this._initWorld(save);
    this.renderer.camera.up.set(0, 1, 0);
    this.renderer.camera.rotation.set(this.player.pitch, this.player.yaw, 0, 'YXZ');
    this.mode = 'playing';
    this.input.setPaused(false);
    this.ui.closeAllDialogs();
    this.ui.setTitleVisible(false);
    this.ui.showToast(`Gün ${this.sky.day} - ${this.sky.getFormattedTime()} yüklendi.`, 2800);
  }

  returnToTitle() {
    this.mode = 'title';
    this.input.setPaused(true);
    this.ui.closeAllDialogs();
    this.ui.refreshContinueButton();
    this.ui.setTitleVisible(true);
    if (document.pointerLockElement) document.exitPointerLock();
  }

  saveCurrentGame(toastMsg = null) {
    const state = {
      version: 1,
      day: this.sky.day,
      timeOfDay: this.sky.timeOfDay,
      weather: this.sky.weather,
      player: this.player.serialize(),
      inventory: this.inventory.serialize(),
      smashedSuitcases: Array.from(this.crashSite.smashedIds),
      choppedTrees: Array.from(this.forest.choppedTreeIds),
      cavePickups: Array.from(this.forest.collectedCaveItems),
      manifestFound: this.crashSite.manifestFound,
      buildings: this.buildings.serialize()
    };
    const ok = SaveSystem.save(state);
    this.ui.refreshContinueButton();
    if (toastMsg) this.ui.showToast(ok ? toastMsg : 'Kayıt başarısız', 2200);
  }

  _resumePlay() {
    if (this.mode === 'title' || this.mode === 'dead') return;
    this.mode = 'playing';
    this.input.setPaused(false);
    this.lastTime = performance.now();
  }

  _toggleDialog(which) {
    if (this.mode === 'title' || this.mode === 'dead') return;
    this.audio.unlock();
    const map = {
      book: this.ui.dlgBook,
      inventory: this.ui.dlgInv,
      map: this.ui.dlgMap,
      pause: this.ui.dlgPause
    };
    const target = map[which];
    if (target && target.open) {
      target.close();
      this._resumePlay();
      return;
    }
    this.ui.closeAllDialogs();
    this.mode = 'paused';
    this.input.setPaused(true);
    if (document.pointerLockElement) document.exitPointerLock();

    if (which === 'book') { this.audio.playBookPage(); this.ui.openBook(); }
    else if (which === 'inventory') this.ui.openInventory(this.inventory, this.player);
    else if (which === 'map') this.ui.openMap(this.player, this.buildings);
    else if (which === 'pause') this.ui.openPause();
  }

  _handleAction(act, arg) {
    if (act === 'pause') {
      if (this.ui.isAnyDialogOpen()) { this.ui.closeAllDialogs(); this._resumePlay(); }
      else if (this.buildings?.placingType) this._cancelBlueprint();
      else this._toggleDialog('pause');
    } else if (act === 'book') this._toggleDialog('book');
    else if (act === 'inventory') this._toggleDialog('inventory');
    else if (act === 'map') this._toggleDialog('map');
    else if (act === 'jump') this.player.jump();
    else if (act === 'crouch') this.player.crouching = !this.player.crouching;
    else if (act === 'lighter') this.toggleLighter();
    else if (act === 'interact') this.performInteract();
    else if (act === 'dropLog') this.dropCarriedLog();
    else if (act === 'bpRotate') this.buildings.rotatePlacement();
    else if (act === 'bpConfirm') this._confirmBlueprint();
    else if (act === 'hotbar') this._selectHotbar(arg);
    else if (act === 'attack') this.performAttack();
  }

  _selectHotbar(slot) {
    if (slot < 0 || slot > 3) return;
    const id = this.inventory.hotbar[slot];
    if (!id) return;
    this.inventory.activeSlot = slot;
    this.viewModel.equip(id);
    this.ui.renderHotbar(this.inventory);
    this.audio.playUiClick();
  }

  toggleLighter() {
    this.audio.unlock();
    this.player.isLighterOn = !this.player.isLighterOn;
    this.audio.playLighterFlick();
    SaveSystem.vibrate(18, 90);
  }

  dropCarriedLog() {
    if (this.player.carriedLogs <= 0) return;
    this.player.carriedLogs -= 1;
    const fwd = this.player.getHorizontalForward();
    this.forest.spawnDroppedLog(this.player.pos.x + fwd.x * 1.4, this.player.pos.z + fwd.z * 1.4);
    this.ui.showToast('Kütük bırakıldı', 1200);
  }

  _startBlueprint(bpId) {
    if (this.player.isCave) {
      this.ui.showToast('Mağara içinde inşa yapılamaz!', 2200);
      return;
    }
    this.buildings.startPlacement(bpId);
    this.ui.elBpBar.hidden = false;
    this._resumePlay();
    this.ui.showToast(`${BP_MAP[bpId].name}: Döndür ve Yerleştir`, 2200);
  }

  _confirmBlueprint() {
    if (this.buildings.confirmPlacement(this.audio)) {
      this.ui.elBpBar.hidden = true;
      SaveSystem.vibrate(35, 160);
      this.ui.showToast('Taslak yerleştirildi! Malzeme ekleyerek tamamla.', 2600);
    } else {
      this.ui.showToast('Buraya inşa edilemez (su veya dik yamaç)', 2000);
    }
  }

  _cancelBlueprint() {
    this.buildings.cancelPlacement();
    this.ui.elBpBar.hidden = true;
  }

  _useInventoryItem(id) {
    const def = ITEM_DEFS[id];
    if (!def) return;
    if (def.cat === 'food') {
      const name = this.inventory.consume(id, this.player);
      if (name) {
        this.audio[id === 'soda' ? 'playDrink' : 'playEat']();
        this.ui.showToast(`${name} kullanıldı`, 1600);
      }
    } else if (def.cat === 'weapon') {
      this.inventory.assignToHotbar(id);
      this.viewModel.equip(id);
      this.ui.renderHotbar(this.inventory);
      this.ui.showToast(`${def.name} kuşanıldı`, 1500);
    } else if (id === 'flare') {
      if (this.inventory.remove('flare', 1)) {
        this.player.flareTimer = 45;
        this.audio.playLighterFlick();
        this.ui.showToast('İşaret fişeği yakıldı (45 sn)', 2000);
      }
    }
  }

  _craftRecipe(recipe) {
    const res = this.inventory.craft(recipe, this.player);
    this.ui.showToast(res.msg, 2200);
    if (res.ok) {
      this.audio.playCraft();
      SaveSystem.vibrate(40, 170);
      this.viewModel.equip(this.inventory.getEquippedId());
      this.ui.renderHotbar(this.inventory);
    }
  }

  _applySettings(s) {
    this.settings = { ...this.settings, ...s };
    SaveSystem.saveSettings(this.settings);
    this.renderer.setQuality(this.settings.quality);
    this.input.lookSensitivity = this.settings.sensitivity;
    this.input.invertY = this.settings.invertY;
    this.audio.setVolume(this.settings.volume);
    this.ui.applyTouchVisibility(this.settings.touchMode);
    this.ui.showToast('Ayarlar kaydedildi', 1500);
  }

  performAttack() {
    if (this.mode !== 'playing') return;
    if (this.buildings.placingType) {
      this._confirmBlueprint();
      return;
    }
    const def = this.inventory.getEquippedDef();
    const eqId = this.inventory.getEquippedId();
    if (this.player.stamina < (def.stamina || 8) * 0.4) return;

    if (def.ranged === 'arrow') {
      if (this.inventory.remove('arrow', 1)) {
        const dir = this.player.getForwardVector();
        const origin = this.renderer.camera.position.clone().addScaledVector(dir, 0.7);
        this.viewModel.spawnArrow(origin, dir);
        this.audio.playBowShoot();
        this.viewModel.triggerSwing(def.cooldown);
        this.player.stamina = Math.max(0, this.player.stamina - 8);
      } else {
        this.ui.showToast('Ok kalmadı! Çantada 1 Dal + 5 Tüy ile üret.', 2000);
      }
      return;
    }

    if (def.ranged === 'molotov') {
      if (this.inventory.remove('molotov', 1)) {
        const dir = this.player.getForwardVector();
        const origin = this.renderer.camera.position.clone().addScaledVector(dir, 0.7);
        this.viewModel.spawnMolotov(origin, dir);
        this.audio.playSwing();
        this.viewModel.triggerSwing(0.45);
        this.viewModel.equip(this.inventory.getEquippedId());
        this.ui.renderHotbar(this.inventory);
      }
      return;
    }

    const started = this.viewModel.triggerSwing(def.cooldown || 0.48);
    if (started) {
      this.audio.playSwing();
      this.player.stamina = Math.max(0, this.player.stamina - (def.stamina || 8));
    }
  }

  _onSwingImpact() {
    const def = this.inventory.getEquippedDef();
    const fwd = this.player.getHorizontalForward();
    const hitX = this.player.pos.x + fwd.x * 1.9;
    const hitZ = this.player.pos.z + fwd.z * 1.9;
    const hitPos = new THREE.Vector3(hitX, this.player.pos.y + 1.15, hitZ);

    // 1. Check cannibals first
    for (const c of this.cannibals.enemies) {
      if (c.dead || c.isCave !== this.player.isCave) continue;
      if (Math.hypot(c.x - hitX, c.z - hitZ) < (def.range || 2.8) * 0.78) {
        this.cannibals.damageEnemy(c, def.damage || 22, !!def.ignites, this.particles, this.audio);
        this.player.addShake(0.16);
        SaveSystem.vibrate(45, 200);
        return;
      }
    }

    // 2. Check wildlife
    if (!this.player.isCave && this.wildlife.hitNear(hitPos, def.damage || 22, this.particles, this.audio)) {
      SaveSystem.vibrate(30, 150);
      return;
    }

    // 3. Check suitcases at crash site
    if (!this.player.isCave) {
      const sc = this.crashSite.getNearbySuitcase({ x: hitX, z: hitZ }, 2.2);
      if (sc) {
        const loot = this.crashSite.smashSuitcase(sc, this.particles, this.audio);
        if (loot) {
          loot.forEach((l) => this.inventory.add(l.id, l.qty));
          this.ui.showToast(`Bavul: ${loot.map((l) => `+${l.qty} ${ITEM_DEFS[l.id].name}`).join(', ')}`, 2400);
          SaveSystem.vibrate(40, 180);
          this._updateObjective();
        }
        return;
      }
    }

    // 4. Check choppable trees
    if (!this.player.isCave && (def.chopPower || 0) > 0) {
      const trees = this.forest.getNearbyTrees(hitX, hitZ, 2.2);
      const target = trees.find((t) => !t.chopped);
      if (target) {
        const felled = this.forest.hitTree(target, def.chopPower, this.player.pos, this.particles, this.audio);
        this.player.addShake(felled ? 0.34 : 0.14);
        SaveSystem.vibrate(felled ? 90 : 35, felled ? 230 : 160);
        if (felled) this.ui.showToast('Ağaç devrildi! Kütükleri topla.', 2200);
        return;
      }
    }

    // 5. Check bushes (yields sticks & leaves & berries)
    if (!this.player.isCave) {
      for (const b of this.forest.bushes) {
        if (b.cooldown > 0) continue;
        if (Math.hypot(b.x - hitX, b.z - hitZ) < 1.8) {
          b.cooldown = 35;
          this.inventory.add('leaf', 2);
          this.inventory.add('stick', 1);
          if (b.hasBerries) this.inventory.add('berries', 2);
          this.particles.emit(b.x, b.y + 0.5, b.z, 8, { color: 0x3b6e2d, speed: 2.2, upSpeed: 2.0, size: 0.08 });
          this.audio.playChop();
          this.ui.showToast(b.hasBerries ? '+2 Yaprak, +1 Dal, +2 Yaban Mersini' : '+2 Yaprak, +1 Dal', 1800);
          return;
        }
      }
    }
  }

  _computeBestInteract() {
    const p = this.player.pos;
    if (this.player.isCave) {
      // Exit rope
      if (Math.hypot(p.x - this.forest.caveExitWorld.x, p.z - this.forest.caveExitWorld.z) < 2.8) {
        return { label: 'Yüzeye Çık', run: () => this._enterSurface() };
      }
      // Cave rare loot
      for (const cp of this.forest.cavePickups) {
        if (!cp.collected && Math.hypot(p.x - cp.x, p.z - cp.z) < 2.5) {
          return {
            label: `Al: ${cp.label}`,
            run: () => {
              cp.collected = true;
              this.forest.collectedCaveItems.add(cp.id);
              cp.mesh.visible = false;
              if (cp.id === 'cave_crate_1') {
                this.inventory.add('meds', 2); this.inventory.add('cloth', 2);
              } else if (cp.id === 'cave_crate_2') {
                this.inventory.add('flare', 2); this.inventory.add('booze', 2);
              } else {
                this.inventory.add(cp.itemId, 1);
                this.inventory.assignToHotbar(cp.itemId);
                this.viewModel.equip(cp.itemId);
                this.ui.renderHotbar(this.inventory);
              }
              this.audio.playCraft();
              this.ui.showToast(`${cp.label} alındı!`, 2400);
            }
          };
        }
      }
      const corp = this.cannibals.getNearbyCorpse(p, 2.5);
      if (corp) return this._makeCannibalLootInteract(corp);
      return null;
    }

    // 1. Cave Entrance
    if (Math.hypot(p.x - this.forest.caveEntranceWorld.x, p.z - this.forest.caveEntranceWorld.z) < 3.0) {
      return { label: 'Mağaraya Gir', run: () => this._enterCave() };
    }

    // 2. Passenger Manifest inside fuselage
    if (!this.crashSite.manifestFound && Math.hypot(p.x - this.crashSite.manifestPos.x, p.z - this.crashSite.manifestPos.z) < 2.4) {
      return {
        label: 'Yolcu Listesini Oku',
        run: () => {
          this.crashSite.manifestFound = true;
          this.crashSite.manifestMesh.visible = false;
          this.ui.showToast('Yolcu Listesi: Kuzey mağarasında gizemli izler var!', 4000);
          this._updateObjective();
        }
      };
    }

    // 3. Nearest structure (add material, light fire, cook meat, sleep & save, drink rain collector)
    const st = this.buildings.getNearestStructure(p, 3.1);
    if (st) {
      if (!st.built) {
        const miss = this.buildings.getMissingInfo(st);
        const labelMap = { log: 'Kütük', stick: 'Dal', stone: 'Taş', leaf: 'Yaprak', cloth: 'Kumaş', bone: 'Kemik', skull: 'Kafatası' };
        const txt = miss.map((m) => `${labelMap[m.key] || m.key} ${m.cur}/${m.need}`).join(' ');
        return {
          label: `İnşa Et: ${txt}`,
          run: () => {
            const res = this.buildings.addMaterialToStructure(st, this.player, this.inventory, this.audio);
            this.ui.showToast(res.msg, 2000);
            this._updateObjective();
          }
        };
      }
      if (['basic_fire', 'fire_pit', 'standing_torch', 'skull_effigy'].includes(st.type)) {
        if (!st.lit) {
          return {
            label: `${BP_MAP[st.type].name} Yak`,
            run: () => {
              st.lit = true;
              st.fuel = st.type === 'fire_pit' ? 720 : st.type === 'basic_fire' ? 300 : 480;
              this.audio.playLighterFlick();
              this.ui.showToast(`${BP_MAP[st.type].name} yakıldı!`, 1800);
            }
          };
        }
        if (st.meatCooked > 0) {
          return {
            label: `Pişmiş Et Al (×${st.meatCooked})`,
            run: () => {
              this.inventory.add('cooked_meat', st.meatCooked);
              st.meatCooked = 0;
              this.ui.showToast('Pişmiş et çantaya eklendi!', 1800);
            }
          };
        }
        if (['basic_fire', 'fire_pit'].includes(st.type) && this.inventory.getCount('raw_meat') > 0 && st.meatCooking < 3) {
          return {
            label: 'Çiğ Et Pişir',
            run: () => {
              if (this.inventory.remove('raw_meat', 1)) {
                st.meatCooking += 1;
                st.meatTimer = 8;
                this.audio.playCookSizzle();
                this.ui.showToast('Et pişiyor (8 sn)...', 1800);
              }
            }
          };
        }
      }
      if (st.type === 'drying_rack') {
        if (st.meatCooked > 0) {
          return {
            label: `Kuru Et Al (×${st.meatCooked})`,
            run: () => {
              this.inventory.add('cooked_meat', st.meatCooked);
              st.meatCooked = 0;
              this.ui.showToast('Kuru et alındı!', 1800);
            }
          };
        }
        if (this.inventory.getCount('raw_meat') > 0) {
          return {
            label: 'Et As (Kurut)',
            run: () => {
              if (this.inventory.remove('raw_meat', 1)) {
                st.meatCooking += 1; st.meatTimer = 14;
                this.ui.showToast('Et askıya asıldı', 1600);
              }
            }
          };
        }
      }
      if (st.type === 'water_collector' && st.water >= 20) {
        return {
          label: 'Temiz Su İç',
          run: () => {
            st.water = Math.max(0, st.water - 40);
            this.player.thirst = Math.min(100, this.player.thirst + 50);
            this.audio.playDrink();
            this.ui.showToast('Temiz yağmur suyu içildi', 1600);
          }
        };
      }
      if (st.type === 'leaf_shelter' || st.type === 'log_cabin') {
        return {
          label: 'Kaydet & Uyu (Sabaha)',
          run: () => {
            this.sky.advanceToMorning();
            this.player.energy = 100;
            this.player.stamina = 100;
            this.player.sanity = Math.min(100, this.player.sanity + 25);
            this.saveCurrentGame(`Gün ${this.sky.day} sabahı uyandın • Kaydedildi!`);
          }
        };
      }
    }

    // 4. Dropped logs
    if (this.player.carriedLogs < 2) {
      for (let i = 0; i < this.forest.droppedLogs.length; i++) {
        const lg = this.forest.droppedLogs[i];
        if (Math.hypot(p.x - lg.x, p.z - lg.z) < 2.6) {
          return {
            label: `Kütük Al (${this.player.carriedLogs + 1}/2)`,
            run: () => {
              this.player.carriedLogs += 1;
              this.renderer.scene.remove(lg.mesh);
              this.forest.droppedLogs.splice(i, 1);
              this.audio.playBuildPlace();
            }
          };
        }
      }
    }

    // 5. Lootable dead cannibal
    const corp = this.cannibals.getNearbyCorpse(p, 2.5);
    if (corp) return this._makeCannibalLootInteract(corp);

    // 6. Lootable dead wildlife
    const anim = this.wildlife.getNearbyCorpse(p, 2.5);
    if (anim) {
      return {
        label: 'Avı Topla',
        run: () => {
          const drop = this.wildlife.loot(anim);
          if (drop) {
            this.inventory.add(drop.id, drop.qty);
            this.ui.showToast(`+${drop.qty} ${ITEM_DEFS[drop.id].name}`, 1800);
          }
        }
      };
    }

    // 7. Suitcase (interact shortcut without swinging)
    const sc = this.crashSite.getNearbySuitcase(p, 2.4);
    if (sc) {
      return {
        label: 'Bavulu Kır',
        run: () => {
          const loot = this.crashSite.smashSuitcase(sc, this.particles, this.audio);
          if (loot) {
            loot.forEach((l) => this.inventory.add(l.id, l.qty));
            this.ui.showToast(`Bavul: ${loot.map((l) => `+${l.qty} ${ITEM_DEFS[l.id].name}`).join(', ')}`, 2400);
          }
        }
      };
    }

    // 8. Ground sticks, stones, herbs
    for (const gi of this.forest.groundItems) {
      if (!gi.collected && Math.hypot(p.x - gi.x, p.z - gi.z) < 2.2) {
        return {
          label: `Al: ${ITEM_DEFS[gi.itemId]?.name || gi.itemId}`,
          run: () => {
            gi.collected = true;
            gi.mesh.visible = false;
            this.inventory.add(gi.itemId, gi.qty);
            this.audio.playUiClick();
            this.ui.showToast(`+${gi.qty} ${ITEM_DEFS[gi.itemId]?.name}`, 1200);
          }
        };
      }
    }

    // 9. Freshwater Pond Drink
    if (Math.hypot(p.x - POND_CENTER.x, p.z - POND_CENTER.z) < POND_CENTER.radius + 1.8) {
      return {
        label: 'Göletten Su İç',
        run: () => {
          this.player.thirst = Math.min(100, this.player.thirst + 38);
          this.audio.playDrink();
          this.ui.showToast('Su içildi (+38 Susuzluk)', 1600);
        }
      };
    }

    return null;
  }

  _makeCannibalLootInteract(corp) {
    return {
      label: 'Yamyam Eşyasını Al',
      run: () => {
        const drops = this.cannibals.lootDeadEnemy(corp);
        if (drops) {
          drops.forEach((d) => this.inventory.add(d.id, d.qty));
          this.ui.showToast(drops.map((d) => `+${d.qty} ${ITEM_DEFS[d.id].name}`).join(', '), 2000);
        }
      }
    };
  }

  performInteract() {
    if (this.mode !== 'playing') return;
    if (this.activeInteract) {
      this.activeInteract.run();
      this.activeInteract = this._computeBestInteract();
    }
  }

  _enterCave() {
    this.ui.fadeCaveTransition(() => {
      this.player.isCave = true;
      this.player.pos.set(CAVE_ORIGIN.x, this.terrain.getCaveHeightAt(CAVE_ORIGIN.x, CAVE_ORIGIN.z + 10), CAVE_ORIGIN.z + 10);
      this.player.yaw = 0;
      this.player.isLighterOn = true;
      this.ui.showToast('Karanlık Mağara • Çakmağın yakıldı. Modern Balta ve Katana burada!', 3500);
      this._updateObjective();
    });
  }

  _enterSurface() {
    this.ui.fadeCaveTransition(() => {
      this.player.isCave = false;
      const sx = CAVE_ENTRANCE.x;
      const sz = CAVE_ENTRANCE.z + 5.2;
      this.player.pos.set(sx, this.terrain.getHeightAt(sx, sz), sz);
      this.player.yaw = Math.PI;
      this.ui.showToast('Yüzeye çıktın!', 2000);
      this._updateObjective();
    });
  }

  _wakeUpInCave() {
    this.player.draggedToCaveOnce = true;
    this.player.isDead = false;
    this.player.health = 38;
    this.player.hunger = Math.max(40, this.player.hunger);
    this.player.thirst = Math.max(40, this.player.thirst);
    this.player.isCave = true;
    this.player.pos.set(CAVE_ORIGIN.x, 0, CAVE_ORIGIN.z + 8.5);
    this.player.isLighterOn = true;
    this.mode = 'playing';
    this.input.setPaused(false);
    this.ui.showToast('Mağarada uyandın! Çıkış halatını veya Modern Baltayı bul.', 3800);
  }

  _updateObjective() {
    if (this.player.isCave) {
      this.objectiveText = 'Mağarayı keşfet: Modern Balta & Katana bul, halattan çık.';
    } else if (this.crashSite.smashedIds.size < 2) {
      this.objectiveText = 'Uçak enkazındaki bavulları kır (vur veya Etkileşim).';
    } else if (!this.buildings.structures.some((s) => s.built && s.type.includes('fire'))) {
      this.objectiveText = 'Rehberden Basit Ateş kur, dal ve yaprak toplayıp yak.';
    } else if (!this.buildings.structures.some((s) => s.built && (s.type === 'leaf_shelter' || s.type === 'log_cabin'))) {
      this.objectiveText = 'Ağaç keserek Barınak veya Ahşap Kulübe inşa et.';
    } else {
      this.objectiveText = 'Kuzey sırtındaki Mağarayı bul ve hayatta kal.';
    }
  }

  _exposeDebugHooks() {
    window.__ormanDebug = {
      getState: () => ({
        ready: this.ready,
        cameraRoll: this.renderer.camera.rotation.z,
        mode: this.mode,
        player: { ...this.player?.pos, yaw: this.player?.yaw, isCave: this.player?.isCave, health: this.player?.health },
        day: this.sky?.day,
        timeOfDay: this.sky?.timeOfDay,
        trees: this.forest?.trees?.length,
        chopped: this.forest?.choppedTreeIds?.size,
        suitcases: this.crashSite?.suitcases?.length,
        smashed: this.crashSite?.smashedIds?.size,
        cannibals: this.cannibals?.enemies?.length,
        inventory: this.inventory?.items
      }),
      setTitleOrbitAngle: (a) => { this.titleOrbitAngle = a; },
      setTime: (h) => { this.sky.timeOfDay = h; },
      setLighter: (on) => { this.player.isLighterOn = !!on; },
      spawnCannibalFront: () => {
        const fwd = this.player.getHorizontalForward();
        const x = this.player.pos.x + fwd.x * 7.5;
        const z = this.player.pos.z + fwd.z * 7.5;
        this.cannibals._spawnEnemy('warrior', x, z, this.player.isCave);
      },
      placeBlueprintFront: (id = 'basic_fire') => {
        this._startBlueprint(id);
      },
      enterCaveInstant: () => {
        this.player.isCave = true;
        this.player.pos.set(CAVE_ORIGIN.x, 0, CAVE_ORIGIN.z - 5.5);
        this.player.yaw = 0;
        this.player.isLighterOn = true;
      },
      setPose: (x, z, yaw, pitch = -0.05) => {
        this.player.isCave = false;
        this.player.pos.set(x, this.terrain.getHeightAt(x, z), z);
        this.player.yaw = yaw;
        this.player.pitch = pitch;
      },
      openBook: () => this._toggleDialog('book'),
      openInventory: () => this._toggleDialog('inventory'),
      openMap: () => this._toggleDialog('map'),
      chopTreeDemo: () => {
        const t = this.forest.trees.find((tr) => !tr.chopped && Math.hypot(tr.x - this.player.pos.x, tr.z - this.player.pos.z) < 25);
        if (t) {
          this.player.pos.set(t.x - 1.8, this.terrain.getHeightAt(t.x - 1.8, t.z), t.z);
          this.player.yaw = -Math.PI / 2;
          this.forest.hitTree(t, 2, this.player.pos, this.particles, this.audio);
        }
      },
      giveLogs: (n = 2) => { this.player.carriedLogs = Math.min(2, n); },
      buildCampfireDemo: () => {
        const fwd = this.player.getHorizontalForward();
        const fx = this.player.pos.x + fwd.x * 4.5;
        const fz = this.player.pos.z + fwd.z * 4.5;
        this.buildings._createStructureInstance({
          id: 'demo_fire', type: 'fire_pit', x: fx, y: this.terrain.getHeightAt(fx, fz), z: fz,
          rotY: 0, added: { stick: 3, stone: 6, leaf: 5 }, built: true, lit: true, fuel: 500, meatCooking: 0, meatTimer: 0, meatCooked: 0
        });
      }
    };
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));
    if (this.appBackgroundPaused) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    this.fpsAccum += dt;
    this.fpsFrames += 1;
    if (this.fpsAccum >= 0.5) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsAccum = 0;
      this.fpsFrames = 0;
    }

    if (this.mode === 'title') {
      this.titleOrbitAngle += dt * 0.14;
      const cx = CRASH_CENTER.x + Math.sin(this.titleOrbitAngle) * 19.5;
      const cz = CRASH_CENTER.z + Math.cos(this.titleOrbitAngle) * 19.5;
      const cy = this.terrain.getHeightAt(cx, cz) + 6.5;
      this.renderer.camera.position.set(cx, cy, cz);
      this.renderer.camera.up.set(0, 1, 0);
      this.renderer.camera.lookAt(CRASH_CENTER.x, this.terrain.getHeightAt(CRASH_CENTER.x, CRASH_CENTER.z) + 1.4, CRASH_CENTER.z);
      this.sky.update(dt * 0.2, this.renderer.camera.position, false, null);
      this.water.update(dt, this.sky);
      this.forest.update(dt, null);
      this.crashSite.update(dt, this.particles, false);
      this.particles.update(dt);
      this.renderer.render(false);
      return;
    }

    if (this.mode === 'playing') {
      const mv = this.input.sampleMovement();
      const worldRefs = { forest: this.forest, crashSite: this.crashSite, buildings: this.buildings, sky: this.sky };
      this.player.update(dt, mv, worldRefs, this.audio);

      if (this.input.attackHeld && !this.viewModel.swinging) {
        this.performAttack();
      }

      this.viewModel.update(dt, this.player, this.input.blockHeld, () => this._onSwingImpact());
      this.viewModel.updateProjectiles(dt, this.terrain, this.cannibals, this.wildlife, this.particles, this.audio);

      this.sky.update(dt, this.player.pos, this.player.isCave, this.audio);
      this.water.update(dt, this.sky);
      this.crashSite.update(dt, this.particles, this.player.isCave);
      this.forest.update(dt, (tree) => {
        this.player.addShake(0.32);
        SaveSystem.vibrate(70, 210);
      });
      this.buildings.update(dt, this.player, this.particles, this.sky.rainIntensity);
      this.wildlife.update(dt, this.player);
      this.cannibals.update(dt, this.player, this.sky, this.buildings, this.particles, this.audio, (dmg) => {
        const applied = this.player.applyDamage(dmg, this.input.blockHeld);
        if (this.input.blockHeld) {
          this.audio.playBlock();
          SaveSystem.vibrate(30, 120);
        } else {
          this.audio.playPlayerHurt();
          SaveSystem.vibrate(110, 240);
        }
        if (this.player.isDead) {
          this.mode = 'dead';
          this.input.setPaused(true);
          this.ui.openDeath(!this.player.isCave && !this.player.draggedToCaveOnce);
        }
        return applied;
      });
      this.particles.update(dt);
      this.audio.updateAmbience(dt, { isCave: this.player.isCave, isNight: this.sky.isNight, rainIntensity: this.sky.rainIntensity });

      this.activeInteract = this._computeBestInteract();
      this.ui.updateHud({
        player: this.player,
        sky: this.sky,
        inventory: this.inventory,
        prompt: this.activeInteract ? this.activeInteract.label : null,
        fps: this.currentFps,
        showFps: this.settings.showFps,
        objective: this.objectiveText
      });
    }

    this.renderer.render(true);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new OrmanGame();
});
