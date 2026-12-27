const SAVE_KEY = 'orman_hayatta_kalma_save_v1';
const SETTINGS_KEY = 'orman_hayatta_kalma_settings_v1';

function hasNativeBridge() {
  return typeof window !== 'undefined' &&
    window.AndroidBridge &&
    typeof window.AndroidBridge.saveGame === 'function';
}

export class SaveSystem {
  static isNative() {
    return hasNativeBridge() && window.AndroidBridge.isAndroidNative?.() === true;
  }

  static vibrate(ms = 30, amp = 140) {
    try {
      if (hasNativeBridge() && typeof window.AndroidBridge.vibrate === 'function') {
        window.AndroidBridge.vibrate(ms, amp);
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch {
      // Ignore
    }
  }

  static exitApp() {
    if (hasNativeBridge() && typeof window.AndroidBridge.exitApp === 'function') {
      window.AndroidBridge.exitApp();
    }
  }

  static save(state) {
    const json = JSON.stringify(state);
    try {
      if (hasNativeBridge()) {
        return !!window.AndroidBridge.saveGame(json);
      }
      localStorage.setItem(SAVE_KEY, json);
      return true;
    } catch {
      return false;
    }
  }

  static load() {
    try {
      const raw = hasNativeBridge()
        ? window.AndroidBridge.loadGame()
        : localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  static hasSave() {
    try {
      if (hasNativeBridge()) {
        return !!window.AndroidBridge.hasSave();
      }
      return !!localStorage.getItem(SAVE_KEY);
    } catch {
      return false;
    }
  }

  static deleteSave() {
    try {
      if (hasNativeBridge()) {
        return !!window.AndroidBridge.deleteSave();
      }
      localStorage.removeItem(SAVE_KEY);
      return true;
    } catch {
      return false;
    }
  }

  static loadSettings() {
    const defaults = {
      quality: 'medium',
      sensitivity: 1.0,
      invertY: false,
      volume: 0.7,
      touchMode: 'auto', // 'auto' | 'always' | 'hide'
      showFps: false
    };
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return defaults;
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return defaults;
    }
  }

  static saveSettings(settings) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore
    }
  }
}
