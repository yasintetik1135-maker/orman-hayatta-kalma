export class InputManager {
  constructor(options = {}) {
    this.lookSensitivity = options.lookSensitivity ?? 1.0;
    this.invertY = options.invertY ?? false;
    this.onAction = options.onAction || (() => {});

    this.moveX = 0;
    this.moveY = 0;
    this.sprint = false;
    this.sprintToggle = false;
    this.crouch = false;
    this.lookDeltaX = 0;
    this.lookDeltaY = 0;
    this.attackHeld = false;
    this.blockHeld = false;

    this.keys = new Set();
    this.movePointerId = null;
    this.moveOriginX = 0;
    this.moveOriginY = 0;
    this.moveMaxRadius = 48;

    this.lookPointerId = null;
    this.lookLastX = 0;
    this.lookLastY = 0;

    this.joystickEl = null;
    this.joystickThumbEl = null;
    this.isTouchActive = false;
    this.pointerLocked = false;
    this.paused = true;

    this._bindEvents();
  }

  setPaused(p) {
    this.paused = p;
    if (p) {
      this.resetMovement();
    }
  }

  resetMovement() {
    this.moveX = 0;
    this.moveY = 0;
    this.lookDeltaX = 0;
    this.lookDeltaY = 0;
    this.attackHeld = false;
    this.blockHeld = false;
    this.movePointerId = null;
    this.lookPointerId = null;
    this.keys.clear();
    if (this.joystickEl) this.joystickEl.classList.remove('active');
    if (this.joystickThumbEl) this.joystickThumbEl.style.transform = 'translate(0px, 0px)';
  }

  attachTouchZones(joyZone, lookZone, joystickEl, joystickThumbEl) {
    this.joystickEl = joystickEl;
    this.joystickThumbEl = joystickThumbEl;

    if (joyZone) {
      joyZone.addEventListener('pointerdown', (e) => {
        if (this.paused) return;
        e.preventDefault();
        e.stopPropagation();
        this.isTouchActive = true;
        if (this.movePointerId !== null) return;
        this.movePointerId = e.pointerId;
        try { joyZone.setPointerCapture(e.pointerId); } catch {}
        this.moveOriginX = e.clientX;
        this.moveOriginY = e.clientY;
        if (this.joystickEl) {
          this.joystickEl.style.left = `${e.clientX}px`;
          this.joystickEl.style.top = `${e.clientY}px`;
          this.joystickEl.classList.add('active');
        }
        if (this.joystickThumbEl) {
          this.joystickThumbEl.style.transform = 'translate(0px, 0px)';
        }
      });

      joyZone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.movePointerId) return;
        e.preventDefault();
        const dx = e.clientX - this.moveOriginX;
        const dy = e.clientY - this.moveOriginY;
        const dist = Math.hypot(dx, dy);
        const clamped = Math.min(dist, this.moveMaxRadius);
        const angle = Math.atan2(dy, dx);
        const nx = dist > 6 ? (Math.cos(angle) * clamped) / this.moveMaxRadius : 0;
        const ny = dist > 6 ? (Math.sin(angle) * clamped) / this.moveMaxRadius : 0;
        this.moveX = nx;
        this.moveY = ny;
        this.sprint = this.sprintToggle || (dist > this.moveMaxRadius * 0.88 && ny < -0.35);
        if (this.joystickThumbEl) {
          this.joystickThumbEl.style.transform = `translate(${nx * this.moveMaxRadius * 0.72}px, ${ny * this.moveMaxRadius * 0.72}px)`;
        }
      });

      const endMove = (e) => {
        if (e.pointerId !== this.movePointerId) return;
        this.movePointerId = null;
        this.moveX = 0;
        this.moveY = 0;
        this.sprint = this.sprintToggle;
        if (this.joystickEl) this.joystickEl.classList.remove('active');
        if (this.joystickThumbEl) this.joystickThumbEl.style.transform = 'translate(0px, 0px)';
      };
      joyZone.addEventListener('pointerup', endMove);
      joyZone.addEventListener('pointercancel', endMove);
    }

    if (lookZone) {
      lookZone.addEventListener('pointerdown', (e) => {
        if (this.paused) return;
        e.preventDefault();
        if (e.pointerType === 'touch') this.isTouchActive = true;
        if (this.lookPointerId !== null) return;
        this.lookPointerId = e.pointerId;
        try { lookZone.setPointerCapture(e.pointerId); } catch {}
        this.lookLastX = e.clientX;
        this.lookLastY = e.clientY;
      });

      lookZone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.lookPointerId) return;
        e.preventDefault();
        const dx = e.clientX - this.lookLastX;
        const dy = e.clientY - this.lookLastY;
        this.lookLastX = e.clientX;
        this.lookLastY = e.clientY;
        const sens = 0.0052 * this.lookSensitivity;
        this.lookDeltaX += dx * sens;
        this.lookDeltaY += dy * sens * (this.invertY ? -1 : 1);
      });

      const endLook = (e) => {
        if (e.pointerId !== this.lookPointerId) return;
        this.lookPointerId = null;
      };
      lookZone.addEventListener('pointerup', endLook);
      lookZone.addEventListener('pointercancel', endLook);
    }
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat && ['KeyB', 'KeyI', 'Tab', 'KeyM', 'KeyE', 'KeyL', 'KeyC', 'Escape', 'KeyG', 'KeyR', 'Space'].includes(e.code)) {
        return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(e.code)) {
        if (!this.paused) e.preventDefault();
      }
      this.keys.add(e.code);

      if (e.code === 'Escape') { this.onAction('pause'); return; }
      if (e.code === 'KeyB') { this.onAction('book'); return; }
      if (e.code === 'KeyI' || e.code === 'Tab') { e.preventDefault(); this.onAction('inventory'); return; }
      if (e.code === 'KeyM') { this.onAction('map'); return; }

      if (this.paused) return;
      if (e.code === 'Space') this.onAction('jump');
      else if (e.code === 'KeyC' || e.code === 'ControlLeft') this.onAction('crouch');
      else if (e.code === 'KeyL') this.onAction('lighter');
      else if (e.code === 'KeyE') this.onAction('interact');
      else if (e.code === 'KeyG') this.onAction('dropLog');
      else if (e.code === 'KeyR') this.onAction('bpRotate');
      else if (e.code === 'Enter') this.onAction('bpConfirm');
      else if (e.code === 'Digit1') this.onAction('hotbar', 0);
      else if (e.code === 'Digit2') this.onAction('hotbar', 1);
      else if (e.code === 'Digit3') this.onAction('hotbar', 2);
      else if (e.code === 'Digit4') this.onAction('hotbar', 3);
      else if (e.code === 'KeyF') this.onAction('attack');
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = !!document.pointerLockElement;
    });

    window.addEventListener('mousemove', (e) => {
      if (this.paused || !this.pointerLocked) return;
      const sens = 0.0024 * this.lookSensitivity;
      this.lookDeltaX += e.movementX * sens;
      this.lookDeltaY += e.movementY * sens * (this.invertY ? -1 : 1);
    });

    window.addEventListener('mousedown', (e) => {
      if (this.paused || !this.pointerLocked) return;
      if (e.button === 0) {
        this.attackHeld = true;
        this.onAction('attack');
      } else if (e.button === 2) {
        this.blockHeld = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.attackHeld = false;
      if (e.button === 2) this.blockHeld = false;
    });

    window.addEventListener('contextmenu', (e) => {
      if (!this.paused) e.preventDefault();
    });
  }

  sampleMovement() {
    let x = this.moveX;
    let y = this.moveY;
    let kbMove = false;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) { y -= 1; kbMove = true; }
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) { y += 1; kbMove = true; }
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) { x -= 1; kbMove = true; }
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) { x += 1; kbMove = true; }

    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }

    const sprint = kbMove
      ? (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.sprintToggle)
      : this.sprint;

    const dx = this.lookDeltaX;
    const dy = this.lookDeltaY;
    this.lookDeltaX = 0;
    this.lookDeltaY = 0;

    return { moveX: x, moveY: y, sprint, lookDeltaX: dx, lookDeltaY: dy };
  }
}
