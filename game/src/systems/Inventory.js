export const ITEM_DEFS = {
  // Weapons & Tools
  plane_axe: { name: 'Uçak Baltası', cat: 'weapon', damage: 22, chopPower: 1.0, range: 2.9, stamina: 10, cooldown: 0.48, desc: 'Uçaktan kurtarılan kırmızı balta. Ağaç kesmek ve savunma için ideal.' },
  stone_axe: { name: 'Taş Balta', cat: 'weapon', damage: 26, chopPower: 1.25, range: 2.9, stamina: 12, cooldown: 0.54, desc: 'Güçlü el yapımı taş balta.' },
  modern_axe: { name: 'Modern Balta', cat: 'weapon', damage: 38, chopPower: 1.8, range: 3.1, stamina: 12, cooldown: 0.52, desc: 'Mağarada bulunan ağır profesyonel balta.' },
  katana: { name: 'Katana', cat: 'weapon', damage: 34, chopPower: 0.6, range: 3.3, stamina: 8, cooldown: 0.30, desc: 'Çok hızlı ve keskin çelik kılıç.' },
  spear: { name: 'Mızrak', cat: 'weapon', damage: 28, chopPower: 0.4, range: 3.6, stamina: 9, cooldown: 0.42, desc: 'Uzak menzilli sivri av mızrağı.' },
  skull_club: { name: 'Kafatası Sopası', cat: 'weapon', damage: 42, chopPower: 0.6, range: 2.8, stamina: 14, cooldown: 0.62, desc: 'Yamyam kafatasından yapılan ağır sopa.' },
  torch: { name: 'Meşale', cat: 'weapon', damage: 18, chopPower: 0.25, range: 2.8, stamina: 9, cooldown: 0.48, ignites: true, desc: 'Yanan meşale: karanlığı aydınlatır ve düşmanları yakar.' },
  bow: { name: 'Yay', cat: 'weapon', damage: 46, chopPower: 0, range: 36, stamina: 10, cooldown: 0.55, ranged: 'arrow', desc: 'Avlanmak ve sessiz saldırı için yay. Ok gerektirir.' },
  molotov: { name: 'Molotof', cat: 'weapon', damage: 65, chopPower: 0, range: 16, stamina: 8, cooldown: 0.7, ranged: 'molotov', consumableWeapon: true, desc: 'Fırlatıldığında patlayıp alanı ateşe verir.' },

  // Ammo / Light
  arrow: { name: 'Ok', cat: 'ammo', max: 30, desc: 'Yay için tüylü ahşap ok.' },
  flare: { name: 'İşaret Fişeği', cat: 'utility', max: 10, desc: 'Karanlıkta güçlü kırmızı ışık saçar.' },

  // Resources
  stick: { name: 'Dal', cat: 'res', max: 20, desc: 'Ateş, silah ve barınak yapımı için temel dal.' },
  stone: { name: 'Taş', cat: 'res', max: 15, desc: 'Taş balta ve taş ocak yapımı için.' },
  leaf: { name: 'Yaprak', cat: 'res', max: 40, desc: 'Barınak çatısı ve ateş yakmak için.' },
  cloth: { name: 'Kumaş', cat: 'res', max: 25, desc: 'Meşale, yay, ip ve molotof için.' },
  rope: { name: 'İp', cat: 'res', max: 10, desc: 'Sağlam bağlantı ipi.' },
  bone: { name: 'Kemik', cat: 'res', max: 20, desc: 'Kemik zırh ve totem için.' },
  skull: { name: 'Kafatası', cat: 'res', max: 8, desc: 'Kafatası sopası ve korkutucu totem için.' },
  feather: { name: 'Tüy', cat: 'res', max: 30, desc: 'Ok üretimi için kuş tüyü.' },
  lizard_skin: { name: 'Kertenkele Derisi', cat: 'res', max: 10, desc: 'Gizlilik zırhı yapımında kullanılır.' },

  // Food / Meds
  soda: { name: 'Gazoz', cat: 'food', max: 8, hunger: 6, thirst: 45, energy: 35, desc: 'Susuzluğu giderir ve enerji verir.' },
  snack: { name: 'Atıştırmalık', cat: 'food', max: 10, hunger: 32, energy: 18, desc: 'Uçak paketli enerji çubuğu.' },
  meds: { name: 'İlaç', cat: 'food', max: 6, health: 45, desc: 'Canı hızla yeniler.' },
  booze: { name: 'İçki', cat: 'res', max: 6, energy: -10, hunger: 5, thirst: 10, desc: 'Molotof yapımı için yüksek alkol.' },
  raw_meat: { name: 'Çiğ Et', cat: 'food', max: 8, hunger: 12, health: -8, desc: 'Yemeden önce ateşte pişirilmesi önerilir.' },
  cooked_meat: { name: 'Pişmiş Et', cat: 'food', max: 8, hunger: 52, energy: 28, health: 14, desc: 'Ateşte pişmiş besleyici et.' },
  berries: { name: 'Yaban Mersini', cat: 'food', max: 20, hunger: 10, thirst: 14, desc: 'Orman çalılarından taze meyve.' },
  aloe: { name: 'Aloe Vera', cat: 'res', max: 10, desc: 'Şifa karışımı için şifalı bitki.' },
  marigold: { name: 'Kadife Çiçeği', cat: 'res', max: 10, desc: 'Şifa karışımı için turuncu bitki.' },
  health_mix: { name: 'Şifa Karışımı', cat: 'food', max: 6, health: 65, energy: 20, desc: 'Bitkisel güçlü ilk yardım karışımı.' }
};

export const CRAFT_RECIPES = [
  { id: 'r_spear', name: 'Mızrak', req: { stick: 2 }, out: { id: 'spear', qty: 1 }, equip: true },
  { id: 'r_stone_axe', name: 'Taş Balta', req: { stick: 1, stone: 1, rope: 1 }, out: { id: 'stone_axe', qty: 1 }, equip: true },
  { id: 'r_skull_club', name: 'Kafatası Sopası', req: { stick: 1, skull: 1 }, out: { id: 'skull_club', qty: 1 }, equip: true },
  { id: 'r_torch', name: 'Meşale', req: { stick: 1, cloth: 1 }, out: { id: 'torch', qty: 1 }, equip: true },
  { id: 'r_molotov', name: 'Molotof', req: { booze: 1, cloth: 1 }, out: { id: 'molotov', qty: 1 }, equip: true },
  { id: 'r_bow', name: 'Yay', req: { stick: 1, cloth: 1, rope: 1 }, out: { id: 'bow', qty: 1 }, equip: true },
  { id: 'r_arrows', name: '5× Ok', req: { stick: 1, feather: 5 }, out: { id: 'arrow', qty: 5 } },
  { id: 'r_health_mix', name: 'Şifa Karışımı', req: { aloe: 1, marigold: 1 }, out: { id: 'health_mix', qty: 1 } },
  { id: 'r_bone_armor', name: 'Kemik Zırh (+25)', req: { bone: 4, cloth: 2 }, armorGain: 25 },
  { id: 'r_stealth_armor', name: 'Gizlilik Zırhı (+15)', req: { lizard_skin: 1 }, armorGain: 15, stealthBonus: true },
  { id: 'r_rope', name: 'İp', req: { cloth: 5 }, out: { id: 'rope', qty: 1 } }
];

export class Inventory {
  constructor() {
    this.items = {
      plane_axe: 1,
      soda: 2,
      snack: 2,
      cloth: 2,
      meds: 1,
      stick: 2
    };
    this.hotbar = ['plane_axe', null, null, null];
    this.activeSlot = 0;
  }

  getCount(id) {
    return this.items[id] || 0;
  }

  add(id, qty = 1) {
    const def = ITEM_DEFS[id];
    if (!def) return false;
    const max = def.max || (def.cat === 'weapon' ? 1 : 99);
    const cur = this.getCount(id);
    if (def.cat === 'weapon' && !def.consumableWeapon) {
      this.items[id] = 1;
      if (!this.hotbar.includes(id)) {
        const emptyIdx = this.hotbar.findIndex((s) => s === null);
        if (emptyIdx !== -1) this.hotbar[emptyIdx] = id;
      }
      return true;
    }
    this.items[id] = Math.min(max, cur + qty);
    if (def.consumableWeapon && !this.hotbar.includes(id)) {
      const emptyIdx = this.hotbar.findIndex((s) => s === null);
      if (emptyIdx !== -1) this.hotbar[emptyIdx] = id;
    }
    return true;
  }

  remove(id, qty = 1) {
    const cur = this.getCount(id);
    if (cur < qty) return false;
    const next = cur - qty;
    if (next <= 0) {
      delete this.items[id];
      const slotIdx = this.hotbar.indexOf(id);
      if (slotIdx !== -1 && ITEM_DEFS[id]?.consumableWeapon) {
        this.hotbar[slotIdx] = null;
        if (this.activeSlot === slotIdx) this.activeSlot = 0;
      }
    } else {
      this.items[id] = next;
    }
    return true;
  }

  getEquippedId() {
    return this.hotbar[this.activeSlot] || 'plane_axe';
  }

  getEquippedDef() {
    const id = this.getEquippedId();
    return ITEM_DEFS[id] || ITEM_DEFS.plane_axe;
  }

  assignToHotbar(id, slotIdx = null) {
    if (!this.getCount(id) || ITEM_DEFS[id]?.cat !== 'weapon') return false;
    const existing = this.hotbar.indexOf(id);
    if (existing !== -1) {
      this.activeSlot = existing;
      return true;
    }
    const target = slotIdx !== null ? slotIdx : Math.max(0, this.hotbar.findIndex((s) => s === null));
    this.hotbar[target] = id;
    this.activeSlot = target;
    return true;
  }

  canCraft(recipe) {
    return Object.entries(recipe.req).every(([id, q]) => this.getCount(id) >= q);
  }

  craft(recipe, player) {
    if (!this.canCraft(recipe)) return { ok: false, msg: 'Yeterli malzeme yok' };
    for (const [id, q] of Object.entries(recipe.req)) {
      this.remove(id, q);
    }
    if (recipe.out) {
      this.add(recipe.out.id, recipe.out.qty);
      if (recipe.equip) this.assignToHotbar(recipe.out.id);
    }
    if (recipe.armorGain && player) {
      player.armor = Math.min(100, player.armor + recipe.armorGain);
    }
    if (recipe.stealthBonus && player) {
      player.stealthArmor = Math.min(0.65, (player.stealthArmor || 0.35) + 0.15);
    }
    return { ok: true, msg: `${recipe.name} üretildi!` };
  }

  consume(id, player) {
    const def = ITEM_DEFS[id];
    if (!def || def.cat !== 'food' || this.getCount(id) <= 0) return null;
    this.remove(id, 1);
    if (def.health) player.health = Math.max(0, Math.min(100, player.health + def.health));
    if (def.hunger) player.hunger = Math.max(0, Math.min(100, player.hunger + def.hunger));
    if (def.thirst) player.thirst = Math.max(0, Math.min(100, player.thirst + def.thirst));
    if (def.energy) {
      player.energy = Math.max(25, Math.min(100, player.energy + def.energy));
      player.stamina = Math.min(player.energy, player.stamina + Math.max(0, def.energy));
    }
    return def.name;
  }

  serialize() {
    return {
      items: { ...this.items },
      hotbar: [...this.hotbar],
      activeSlot: this.activeSlot
    };
  }

  deserialize(data) {
    if (!data) return;
    if (data.items) this.items = { ...data.items };
    if (Array.isArray(data.hotbar)) this.hotbar = [...data.hotbar];
    if (typeof data.activeSlot === 'number') this.activeSlot = data.activeSlot;
    if (!this.items.plane_axe) this.items.plane_axe = 1;
    if (!this.hotbar[0]) this.hotbar[0] = 'plane_axe';
  }
}
