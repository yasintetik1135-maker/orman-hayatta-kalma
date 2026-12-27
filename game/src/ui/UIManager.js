import { ITEM_DEFS, CRAFT_RECIPES } from '../systems/Inventory.js';
import { BLUEPRINTS } from '../entities/BuildingSystem.js';
import { POND_CENTER, CRASH_CENTER, CAVE_ENTRANCE, WORLD_SIZE } from '../world/Terrain.js';
import { getItemIconSvg, getBlueprintIconSvg } from './Icons.js';
import { SaveSystem } from '../systems/SaveSystem.js';

export class UIManager {
  constructor(callbacks) {
    this.cb = callbacks;
    this.bookTab = 'Barınak';
    this.toastTimer = null;

    this.titleScreen = document.getElementById('title-screen');
    this.hud = document.getElementById('hud');
    this.btnContinue = document.getElementById('btn-continue');
    this.btnExitTitle = document.getElementById('btn-exit-title');
    this.btnExitPause = document.getElementById('btn-exit-pause');

    this.dlgBook = document.getElementById('dialog-book');
    this.dlgInv = document.getElementById('dialog-inventory');
    this.dlgMap = document.getElementById('dialog-map');
    this.dlgPause = document.getElementById('dialog-pause');
    this.dlgSettings = document.getElementById('dialog-settings');
    this.dlgDeath = document.getElementById('dialog-death');

    this.allDialogs = [this.dlgBook, this.dlgInv, this.dlgMap, this.dlgPause, this.dlgSettings, this.dlgDeath];

    // HUD cached elements
    this.elDayTime = document.getElementById('hud-daytime');
    this.elFps = document.getElementById('hud-fps');
    this.elCompass = document.getElementById('compass-dir');
    this.elObjective = document.getElementById('hud-objective');
    this.elStealthEye = document.getElementById('stealth-eye');
    this.elHotbar = document.getElementById('hud-hotbar');
    this.elPromptWrap = document.getElementById('interact-prompt');
    this.elPromptText = document.getElementById('interact-text');
    this.elBtnInteract = document.getElementById('btn-interact');
    this.elBtnDropLog = document.getElementById('btn-drop-log');
    this.elBpBar = document.getElementById('blueprint-bar');
    this.elTouchRight = document.getElementById('touch-right-controls');
    this.elJoyZone = document.getElementById('joystick-zone');
    this.elToast = document.getElementById('hud-toast');
    this.elVignetteDmg = document.getElementById('vignette-damage');
    this.elVignetteCold = document.getElementById('vignette-cold');
    this.elCaveFade = document.getElementById('cave-fade');

    this.elHealthBar = document.getElementById('bar-health');
    this.elArmorBar = document.getElementById('bar-armor');
    this.elStaminaBar = document.getElementById('bar-stamina');
    this.elEnergyBar = document.getElementById('bar-energy');
    this.elHungerFill = document.getElementById('vital-hunger');
    this.elThirstFill = document.getElementById('vital-thirst');
    this.elColdFill = document.getElementById('vital-cold');
    this.elSanityFill = document.getElementById('vital-sanity');
    this.elLogCount = document.getElementById('log-count');

    this._bindEvents();
    this._syncNativeExitButtons();
    this.refreshContinueButton();
  }

  _syncNativeExitButtons() {
    const native = SaveSystem.isNative();
    if (this.btnExitTitle) this.btnExitTitle.hidden = !native;
    if (this.btnExitPause) this.btnExitPause.hidden = !native;
  }

  refreshContinueButton() {
    if (this.btnContinue) {
      this.btnContinue.hidden = !SaveSystem.hasSave();
    }
  }

  isAnyDialogOpen() {
    return this.allDialogs.some((d) => d && d.open);
  }

  closeAllDialogs() {
    for (const d of this.allDialogs) {
      if (d && d.open) d.close();
    }
  }

  setTitleVisible(show) {
    this.titleScreen.hidden = !show;
    this.hud.hidden = show;
  }

  applyTouchVisibility(mode) {
    const coarse = window.matchMedia('(pointer: coarse)').matches || SaveSystem.isNative();
    const show = mode === 'always' || (mode === 'auto' && coarse);
    this.elTouchRight.classList.toggle('touch-hidden', !show);
    this.elJoyZone.classList.toggle('touch-hidden', !show);
  }

  showToast(msg, ms = 2500) {
    if (!this.elToast) return;
    this.elToast.textContent = msg;
    this.elToast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.elToast.classList.remove('show'), ms);
  }

  fadeCaveTransition(fn) {
    this.elCaveFade.classList.add('active');
    setTimeout(() => {
      fn();
      setTimeout(() => this.elCaveFade.classList.remove('active'), 180);
    }, 360);
  }

  _bindEvents() {
    // Title screen buttons
    document.getElementById('btn-new-game').addEventListener('click', () => this.cb.onNewGame());
    this.btnContinue.addEventListener('click', () => this.cb.onContinueGame());
    document.getElementById('btn-settings-title').addEventListener('click', () => this.cb.onOpenSettings());
    this.btnExitTitle.addEventListener('click', () => SaveSystem.exitApp());

    // HUD top buttons (prevent touch leaking to look zone)
    const bindHudBtn = (id, fn) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('pointerdown', (e) => e.stopPropagation());
      el.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
    };

    bindHudBtn('btn-open-book', () => this.cb.onToggleBook());
    bindHudBtn('btn-open-inv', () => this.cb.onToggleInventory());
    bindHudBtn('btn-open-map', () => this.cb.onToggleMap());
    bindHudBtn('btn-open-pause', () => this.cb.onTogglePause());
    bindHudBtn('btn-interact', () => this.cb.onInteract());
    bindHudBtn('btn-drop-log', () => this.cb.onDropLog());
    bindHudBtn('btn-jump', () => this.cb.onJump());
    bindHudBtn('btn-crouch', () => this.cb.onCrouch());
    bindHudBtn('btn-lighter', () => this.cb.onLighter());
    bindHudBtn('btn-sprint', () => this.cb.onToggleSprint());
    bindHudBtn('btn-bp-rotate', () => this.cb.onBpRotate());
    bindHudBtn('btn-bp-confirm', () => this.cb.onBpConfirm());
    bindHudBtn('btn-bp-cancel', () => this.cb.onBpCancel());

    // Holdable Attack & Block touch buttons
    const btnAtk = document.getElementById('btn-attack');
    btnAtk.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.cb.onAttackDown();
    });
    const endAtk = (e) => { e.stopPropagation(); this.cb.onAttackUp(); };
    btnAtk.addEventListener('pointerup', endAtk);
    btnAtk.addEventListener('pointercancel', endAtk);
    btnAtk.addEventListener('pointerleave', endAtk);

    const btnBlk = document.getElementById('btn-block');
    btnBlk.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.cb.onBlockChange(true);
    });
    const endBlk = (e) => { e.stopPropagation(); this.cb.onBlockChange(false); };
    btnBlk.addEventListener('pointerup', endBlk);
    btnBlk.addEventListener('pointercancel', endBlk);
    btnBlk.addEventListener('pointerleave', endBlk);

    // Pause dialog buttons
    document.getElementById('btn-resume').addEventListener('click', () => { this.dlgPause.close(); this.cb.onResume(); });
    document.getElementById('btn-quick-save').addEventListener('click', () => { this.cb.onQuickSave(); });
    document.getElementById('btn-pause-settings').addEventListener('click', () => { this.cb.onOpenSettings(); });
    document.getElementById('btn-return-title').addEventListener('click', () => { this.closeAllDialogs(); this.cb.onReturnTitle(); });
    this.btnExitPause.addEventListener('click', () => SaveSystem.exitApp());

    // Close dialog buttons & native close sync
    for (const d of this.allDialogs) {
      d.addEventListener('close', () => {
        d.returnValue = '';
        if (!this.isAnyDialogOpen() && this.titleScreen.hidden) {
          this.cb.onDialogClosed();
        }
      });
    }

    // Book tabs
    document.querySelectorAll('.book-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.bookTab = btn.dataset.tab;
        document.querySelectorAll('.book-tab').forEach((b) => b.classList.toggle('active', b === btn));
        this.renderBookPage();
      });
    });

    // Settings controls
    const elQual = document.getElementById('set-quality');
    const elSens = document.getElementById('set-sens');
    const elInvert = document.getElementById('set-invert');
    const elVol = document.getElementById('set-volume');
    const elTouch = document.getElementById('set-touch');
    const elFps = document.getElementById('set-fps');

    document.getElementById('btn-save-settings').addEventListener('click', () => {
      this.cb.onSettingsChange({
        quality: elQual.value,
        sensitivity: parseFloat(elSens.value),
        invertY: elInvert.checked,
        volume: parseFloat(elVol.value),
        touchMode: elTouch.value,
        showFps: elFps.checked
      });
      this.dlgSettings.close();
    });

    // Death screen actions
    document.getElementById('btn-wake-cave').addEventListener('click', () => {
      this.dlgDeath.close();
      this.cb.onWakeInCave();
    });
    document.getElementById('btn-reload-save').addEventListener('click', () => {
      this.dlgDeath.close();
      this.cb.onContinueGame();
    });
    document.getElementById('btn-death-title').addEventListener('click', () => {
      this.dlgDeath.close();
      this.cb.onReturnTitle();
    });
  }

  openBook() {
    this.renderBookPage();
    if (!this.dlgBook.open) this.dlgBook.showModal();
  }

  renderBookPage() {
    const grid = document.getElementById('book-grid');
    const items = BLUEPRINTS.filter((b) => b.cat === this.bookTab);
    const labelMap = { log: 'Kütük', stick: 'Dal', stone: 'Taş', leaf: 'Yaprak', cloth: 'Kumaş', bone: 'Kemik', skull: 'Kafatası' };
    grid.innerHTML = items.map((bp) => {
      const reqStr = Object.entries(bp.req).map(([k, v]) => `${v} ${labelMap[k] || k}`).join(' • ');
      return `
        <button type="button" class="bp-card" data-bp="${bp.id}">
          <span class="bp-icon">${getBlueprintIconSvg(bp.id)}</span>
          <span class="bp-info">
            <strong>${bp.name}</strong>
            <small>${reqStr}</small>
            <em>${bp.desc}</em>
          </span>
        </button>
      `;
    }).join('');
    grid.querySelectorAll('.bp-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dlgBook.close();
        this.cb.onSelectBlueprint(btn.dataset.bp);
      });
    });
  }

  openInventory(inventory, player) {
    this.renderInventory(inventory, player);
    if (!this.dlgInv.open) this.dlgInv.showModal();
  }

  renderInventory(inventory, player) {
    const invGrid = document.getElementById('inv-grid');
    const entries = Object.entries(inventory.items).filter(([, q]) => q > 0);
    invGrid.innerHTML = entries.map(([id, qty]) => {
      const def = ITEM_DEFS[id];
      if (!def) return '';
      const isEq = inventory.getEquippedId() === id;
      const actionLabel = def.cat === 'food' ? 'Kullan' : def.cat === 'weapon' ? (isEq ? 'Elde' : 'Kuşan') : id === 'flare' ? 'Yak' : '';
      return `
        <button type="button" class="inv-slot ${isEq ? 'equipped' : ''}" data-item="${id}" title="${def.desc}">
          <span class="inv-ico">${getItemIconSvg(id)}</span>
          <span class="inv-name">${def.name}</span>
          <span class="inv-qty">×${qty}</span>
          ${actionLabel ? `<span class="inv-tag">${actionLabel}</span>` : ''}
        </button>
      `;
    }).join('');

    invGrid.querySelectorAll('.inv-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onInventoryItemClick(btn.dataset.item);
        this.renderInventory(inventory, player);
      });
    });

    const craftList = document.getElementById('craft-list');
    craftList.innerHTML = CRAFT_RECIPES.map((r) => {
      const ok = inventory.canCraft(r);
      const reqStr = Object.entries(r.req)
        .map(([k, q]) => `${ITEM_DEFS[k]?.name || k} ${inventory.getCount(k)}/${q}`)
        .join(', ');
      return `
        <div class="craft-row ${ok ? 'ready' : ''}">
          <div>
            <strong>${r.name}</strong>
            <small>${reqStr}</small>
          </div>
          <button type="button" class="btn-craft" data-recipe="${r.id}" ${ok ? '' : 'disabled'}>Üret</button>
        </div>
      `;
    }).join('');

    craftList.querySelectorAll('.btn-craft').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = CRAFT_RECIPES.find((r) => r.id === btn.dataset.recipe);
        if (rec) this.cb.onCraft(rec);
        this.renderInventory(inventory, player);
      });
    });

    document.getElementById('inv-armor-readout').textContent = `Zırh: ${Math.round(player.armor)}% • Kütük: ${player.carriedLogs}/2`;
  }

  openMap(player, buildings) {
    if (!this.dlgMap.open) this.dlgMap.showModal();
    const canvas = document.getElementById('map-canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Parchment ocean backdrop
    ctx.fillStyle = '#536f7d';
    ctx.fillRect(0, 0, W, H);

    const toPx = (wx, wz) => [
      W / 2 + (wx / (WORLD_SIZE * 0.92)) * W,
      H / 2 + (wz / (WORLD_SIZE * 0.92)) * H
    ];

    // Stylized peninsula landmass
    ctx.fillStyle = '#c9b88e';
    ctx.beginPath();
    ctx.ellipse(W / 2, H / 2 - 4, W * 0.41, H * 0.39, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6f8756';
    ctx.beginPath();
    ctx.ellipse(W / 2, H / 2 - 8, W * 0.35, H * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();

    // Freshwater pond
    const [px, pz] = toPx(POND_CENTER.x, POND_CENTER.z);
    ctx.fillStyle = '#2d7a8a';
    ctx.beginPath();
    ctx.arc(px, pz, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b1a14';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('Gölet', px - 14, pz + 30);

    // Crash site marker
    const [cx, cz] = toPx(CRASH_CENTER.x, CRASH_CENTER.z);
    ctx.fillStyle = '#b52b22';
    ctx.fillRect(cx - 8, cz - 3, 16, 6);
    ctx.fillStyle = '#1b1a14';
    ctx.fillText('Uçak Enkazı', cx - 30, cz + 18);

    // Cave entrance marker
    const [cvx, cvz] = toPx(CAVE_ENTRANCE.x, CAVE_ENTRANCE.z);
    ctx.fillStyle = '#1c1816';
    ctx.beginPath();
    ctx.arc(cvx, cvz, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText('Mağara', cvx - 18, cvz - 12);

    // Built shelters & campfires
    for (const s of buildings.structures) {
      if (!s.built) continue;
      const [bx, bz] = toPx(s.x, s.z);
      ctx.fillStyle = s.type.includes('fire') || s.type === 'standing_torch' ? '#eb7f23' : '#f5e2aa';
      ctx.strokeStyle = '#241b12';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(bx, bz, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Player live marker & facing arrow
    if (!player.isCave) {
      const [ux, uz] = toPx(player.pos.x, player.pos.z);
      ctx.save();
      ctx.translate(ux, uz);
      ctx.rotate(-player.yaw);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(6, 7);
      ctx.lineTo(-6, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.fillStyle = '#f2efe6';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('Yeraltı Mağarası İçindesin', W / 2 - 86, H / 2);
    }
  }

  openPause() {
    if (!this.dlgPause.open) this.dlgPause.showModal();
  }

  openSettings(settings) {
    if (settings) {
      document.getElementById('set-quality').value = settings.quality;
      document.getElementById('set-sens').value = settings.sensitivity;
      document.getElementById('set-invert').checked = settings.invertY;
      document.getElementById('set-volume').value = settings.volume;
      document.getElementById('set-touch').value = settings.touchMode;
      document.getElementById('set-fps').checked = settings.showFps;
    }
    if (!this.dlgSettings.open) this.dlgSettings.showModal();
  }

  openDeath(canWakeInCave) {
    const title = document.getElementById('death-title');
    const desc = document.getElementById('death-desc');
    const btnCave = document.getElementById('btn-wake-cave');
    const btnLoad = document.getElementById('btn-reload-save');
    if (canWakeInCave) {
      title.textContent = 'Bayıldın...';
      desc.textContent = 'Yamyamlar seni bilinçsiz halde karanlık mağaraya sürükledi.';
      btnCave.hidden = false;
    } else {
      title.textContent = 'Hayatta Kalamadın';
      desc.textContent = 'Ormanın karanlığı seni yuttu. Tekrar dene veya son kaydını yükle.';
      btnCave.hidden = true;
    }
    btnLoad.hidden = !SaveSystem.hasSave();
    if (!this.dlgDeath.open) this.dlgDeath.showModal();
  }

  renderHotbar(inventory) {
    this.elHotbar.innerHTML = inventory.hotbar.map((id, idx) => {
      const active = idx === inventory.activeSlot;
      const content = id ? getItemIconSvg(id) : `<span class="hb-num">${idx + 1}</span>`;
      return `<button type="button" class="hb-slot ${active ? 'active' : ''}" data-slot="${idx}" aria-label="Slot ${idx + 1}">${content}</button>`;
    }).join('');
    this.elHotbar.querySelectorAll('.hb-slot').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => e.stopPropagation());
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cb.onHotbarSelect(Number(btn.dataset.slot));
      });
    });
  }

  updateHud({ player, sky, inventory, prompt, fps, showFps, objective }) {
    this.elDayTime.textContent = `Gün ${sky.day} • ${sky.getFormattedTime()}${player.isCave ? ' • Mağara' : sky.rainIntensity > 0.35 ? ' • Yağmur' : ''}`;
    this.elFps.hidden = !showFps;
    if (showFps) this.elFps.textContent = `${fps} FPS`;

    // Compass heading
    const deg = (((-player.yaw * 180) / Math.PI) % 360 + 360) % 360;
    const dirs = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
    this.elCompass.textContent = dirs[Math.round(deg / 45) % 8];

    if (objective) this.elObjective.textContent = objective;

    // Stealth eye opacity based on crouch
    this.elStealthEye.classList.toggle('hidden-low', player.crouching);

    // Bars
    this.elHealthBar.style.width = `${Math.round(player.health)}%`;
    this.elArmorBar.style.width = `${Math.round(player.armor)}%`;
    this.elStaminaBar.style.width = `${Math.round(player.stamina)}%`;
    this.elEnergyBar.style.width = `${Math.round(player.energy)}%`;

    this.elHungerFill.style.setProperty('--val', `${Math.round(player.hunger)}%`);
    this.elThirstFill.style.setProperty('--val', `${Math.round(player.thirst)}%`);
    this.elColdFill.style.setProperty('--val', `${Math.round(player.cold)}%`);
    this.elSanityFill.style.setProperty('--val', `${Math.round(player.sanity)}%`);

    this.elLogCount.textContent = player.carriedLogs > 0 ? `${player.carriedLogs}/2` : '';
    this.elBtnDropLog.hidden = player.carriedLogs === 0;

    // Damage & cold screen vignettes
    this.elVignetteDmg.style.opacity = String(Math.max(player.damageFlash, player.health < 30 ? 0.25 + Math.sin(performance.now() * 0.008) * 0.14 : 0));
    this.elVignetteCold.style.opacity = String(player.cold > 55 ? ((player.cold - 55) / 45) * 0.65 : 0);

    // Interact prompt
    if (prompt) {
      this.elPromptWrap.hidden = false;
      this.elPromptText.textContent = prompt;
      this.elBtnInteract.classList.add('ready');
    } else {
      this.elPromptWrap.hidden = true;
      this.elBtnInteract.classList.remove('ready');
    }
  }
}
