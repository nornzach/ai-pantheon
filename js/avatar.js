import * as THREE from 'three';

// ============================================================================
// FIRST-PERSON & THIRD-PERSON ACTION AVATAR CONTROLLER (v5.0)
// - True First-Person Camera (Pointer Lock + Mouse Look + WASD + Shift Sprint + Space Jump)
// - Seamless 'V' toggle between First-Person Action View & Third-Person Panoramic View
// - 3D First-Person Handheld Pontiff Scepter & Cyber Woodfish Viewmodel
// - Real-Time Oracle Energy Bolts [LMB / F] that physically hit & convert enemy pilgrims
//   and repair shrine crises in 3D space!
// - Real-Time Crosshair Context Targeting for Mascots (Whale-Chan, Claude-Chan, Buff Liang),
//   Shrines, Enemy Pilgrims, and Central B200 GPU Core!
// ============================================================================

const BRIDGE_ANGLES = Array.from({ length: 8 }, (_, i) => -Math.PI / 2 + (i * Math.PI * 2) / 8);

function nearestBridgeAngle(x, z) {
  const a = Math.atan2(z, x);
  let best = BRIDGE_ANGLES[0];
  let bestDiff = Infinity;
  for (let i = 0; i < BRIDGE_ANGLES.length; i++) {
    const diff = Math.abs(Math.atan2(Math.sin(a - BRIDGE_ANGLES[i]), Math.cos(a - BRIDGE_ANGLES[i])));
    if (diff < bestDiff) {
      bestDiff = diff;
      best = BRIDGE_ANGLES[i];
    }
  }
  return best;
}

function isInsideMirrorLake(x, z) {
  const r = Math.hypot(x, z);
  if (r <= 14.5 || r >= 39.2) return false;
  const ba = nearestBridgeAngle(x, z);
  const bx = Math.cos(ba);
  const bz = Math.sin(ba);
  const along = x * bx + z * bz;
  const perp = -x * bz + z * bx;
  if (Math.abs(perp) <= 3.2 && along > 0) return false;
  return true;
}

function getGroundY(x, z, inLake = false) {
  if (inLake && isInsideMirrorLake(x, z)) return -0.16;
  const r = Math.hypot(x, z);
  if (r <= 10.8) return 1.38;
  if (r <= 12.6) return 0.92;
  if (r <= 14.5) return 0.48;
  if (r < 39.2) {
    if (isInsideMirrorLake(x, z)) return -0.16;
    const t = Math.max(0, Math.min(1, (r - 14.5) / (39.2 - 14.5)));
    return 0.25 + Math.sin(t * Math.PI) * 1.45;
  }
  return 0.04;
}

function clampOutOfLake(pos, prevPos, allowLake = false) {
  const r = Math.hypot(pos.x, pos.z);
  if (r <= 14.5 || r >= 39.2) {
    if (r > 147) {
      const k = 147 / r;
      pos.x *= k;
      pos.z *= k;
    }
    return;
  }
  if (allowLake) return;
  const ba = nearestBridgeAngle(pos.x, pos.z);
  const bx = Math.cos(ba);
  const bz = Math.sin(ba);
  const along = pos.x * bx + pos.z * bz;
  const perp = -pos.x * bz + pos.z * bx;
  const halfBridgeWidth = 3.2;
  if (Math.abs(perp) <= halfBridgeWidth && along > 0) return;

  const prevR = Math.hypot(prevPos.x, prevPos.z);
  if (prevR <= 14.8 && Math.abs(perp) > halfBridgeWidth) {
    const k = 14.45 / Math.max(0.01, r);
    pos.x *= k;
    pos.z *= k;
  } else if (prevR >= 38.9 && Math.abs(perp) > halfBridgeWidth) {
    const k = 39.3 / Math.max(0.01, r);
    pos.x *= k;
    pos.z *= k;
  } else {
    const clampedPerp = Math.sign(perp) * halfBridgeWidth;
    pos.x = bx * along - bz * clampedPerp;
    pos.z = bz * along + bx * clampedPerp;
  }
}

export class PlayerAvatarController {
  constructor(scene, camera, renderer, controls, world, pilgrimMgr, particles, callbacks = {}) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.controls = controls;
    this.world = world;
    this.pilgrimMgr = pilgrimMgr;
    this.particles = particles;
    this.callbacks = callbacks;

    this.active = false;
    this.vendorId = null;
    this.nickname = 'Silicon Pontiff';

    // Camera mode: 'firstPerson' (TRUE FPS WASD + Mouse Look!) | 'thirdPerson' (Orbit / Follow)
    this.cameraMode = 'firstPerson';
    this.pointerLocked = false;
    this.mouseSensitivity = 0.0022;
    this._dragLooking = false;
    this._lastDragX = 0;
    this._lastDragY = 0;

    // Position & Physics (WASD + Jump + Gravity)
    this.pos = new THREE.Vector3(0, 0.04, 48);
    this.vy = 0;
    this.grounded = true;
    this.yaw = Math.PI;
    this.pitch = 0.04;
    this.walkBobPhase = 0;

    this.waypoints = [];
    this.keys = { w: false, a: false, s: false, d: false, shift: false, turnL: false, turnR: false };
    this.baseSpeed = 20.0;
    this.overclockTimer = 0;
    this.overclockMultiplier = 2.0;
    this.h100Cooldown = 0;
    this.twigTimer = 0;
    this.inLake = false;
    this.inCrypt = false;
    this.onSkywalk = false;
    this.updraftCooldown = 0;
    this.bowTimer = 0;
    this.swingTimer = 0;
    this.animTime = 0;

    // Parade snake followers
    this.paradePilgrims = [];
    this.trailHistory = [];

    // Real-time 3D Oracle Energy Bolts
    this.bolts = [];
    this.boltGeo = new THREE.SphereGeometry(0.32, 10, 8);

    // Discovery & Context Targeting
    this.visitedShrines = new Set();
    this.mascotCooldowns = new Map();
    this.nearbyEnemy = null;
    this.nearbyMascot = null;
    this.nearPatronShrine = false;
    this.nearH100 = false;
    this.aimContext = null;

    // Build 3rd-person avatar mesh
    this.group = new THREE.Group();
    this.group.visible = false;
    this.buildAvatarMesh();
    this.scene.add(this.group);

    // Build 1st-person handheld Pontiff Scepter + Cyber Woodfish Viewmodel attached to camera!
    if (!this.camera.parent) this.scene.add(this.camera);
    this.fpWeaponGroup = this.buildFirstPersonViewmodel();
    this.fpWeaponGroup.visible = false;
    this.camera.add(this.fpWeaponGroup);

    // Click-to-move target marker (used in 3rd-person mode)
    this.targetRing = this.buildTargetMarker();
    this.targetRing.visible = false;
    this.scene.add(this.targetRing);

    // Crisis beacon & Shield dome
    this.crisisBeacon = this.buildCrisisBeacon();
    this.crisisBeacon.visible = false;
    this.scene.add(this.crisisBeacon);

    this.shieldDome = this.buildShieldDome();
    this.shieldDome.visible = false;
    this.scene.add(this.shieldDome);

    this.badgeEl = null;
    this._fpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
    this._tmpFwd = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpRayOrigin = new THREE.Vector3();
    this._tmpRayDir = new THREE.Vector3();

    this._bindInput();
  }

  buildFirstPersonViewmodel() {
    // Sleek, slender, unobtrusive jewelry-grade obsidian & gold Pontiff Wand tucked cleanly in bottom-right!
    const grp = new THREE.Group();
    grp.position.set(0.54, -0.44, -0.96);
    grp.scale.setScalar(0.62);

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: '#111622',
      roughness: 0.26,
      metalness: 0.85
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#f5cc6c',
      emissive: '#92400e',
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.94
    });
    this.fpGemMat = new THREE.MeshStandardMaterial({
      color: '#fde047',
      emissive: '#fbbf24',
      emissiveIntensity: 1.45,
      roughness: 0.14,
      metalness: 0.45
    });

    const scepter = new THREE.Group();
    scepter.rotation.set(-0.42, -0.22, 0.14);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.86, 12), obsidianMat);
    shaft.position.y = -0.18;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.08, 12), goldMat);
    collar.position.y = 0.22;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.011, 8, 28), goldMat);
    ring.position.y = 0.34;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.052, 0), this.fpGemMat);
    gem.position.y = 0.34;
    scepter.add(shaft, collar, ring, gem);

    grp.add(scepter);
    grp.userData.scepter = scepter;
    grp.userData.gem = gem;
    grp.userData.ring = ring;
    return grp;
  }

  buildAvatarMesh() {
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#f5cc6c',
      emissive: '#d97706',
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.88
    });
    this.robeMat = new THREE.MeshStandardMaterial({
      color: '#e07a5f',
      emissive: '#e07a5f',
      emissiveIntensity: 0.22,
      roughness: 0.55,
      metalness: 0.15
    });
    this.accentMat = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#fbbf24',
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.6
    });

    this.bodyPivot = new THREE.Group();
    this.group.add(this.bodyPivot);

    const robePts = [
      new THREE.Vector2(0.03, 1.34),
      new THREE.Vector2(0.24, 1.28),
      new THREE.Vector2(0.35, 1.12),
      new THREE.Vector2(0.31, 0.8),
      new THREE.Vector2(0.42, 0.38),
      new THREE.Vector2(0.52, 0.06),
      new THREE.Vector2(0.35, 0.02),
      new THREE.Vector2(0.0, 0.02)
    ];
    const robe = new THREE.Mesh(new THREE.LatheGeometry(robePts, 20), this.robeMat);
    robe.castShadow = true;
    this.bodyPivot.add(robe);

    const mantle = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.36, 20), goldMat);
    mantle.position.y = 1.08;
    this.bodyPivot.add(mantle);

    const stole = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.04), this.accentMat);
    stole.position.set(0, 0.48, 0.34);
    stole.rotation.x = -0.18;
    this.bodyPivot.add(stole);

    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 1.38;
    this.bodyPivot.add(this.headGroup);

    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.62, 18), this.robeMat);
    hood.position.y = 0.22;
    this.headGroup.add(hood);

    const face = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 12, 10),
      new THREE.MeshBasicMaterial({ color: '#05060c' })
    );
    face.position.set(0, 0.04, 0.04);
    this.headGroup.add(face);

    const eyeMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.042, 0.03), eyeMat);
    const eyeR = eyeL.clone();
    eyeL.position.set(-0.085, 0.05, 0.23);
    eyeR.position.set(0.085, 0.05, 0.23);
    this.headGroup.add(eyeL, eyeR);

    this.haloOuter = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.036, 10, 32), this.accentMat);
    this.haloOuter.rotation.x = Math.PI / 2;
    this.haloOuter.position.y = 0.72;
    this.headGroup.add(this.haloOuter);

    this.haloInner = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.024, 8, 24), goldMat);
    this.haloInner.rotation.x = Math.PI / 2.6;
    this.haloInner.position.y = 0.72;
    this.headGroup.add(this.haloInner);

    this.staffGroup = new THREE.Group();
    this.staffGroup.position.set(0.46, 0.85, 0.22);
    this.bodyPivot.add(this.staffGroup);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 1.95, 10), goldMat);
    shaft.position.y = 0.12;
    this.staffGroup.add(shaft);

    this.staffGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), this.accentMat);
    this.staffGem.position.y = 1.24;
    this.staffGroup.add(this.staffGem);

    this.groundRing = new THREE.Mesh(
      new THREE.RingGeometry(0.82, 1.08, 36),
      new THREE.MeshBasicMaterial({
        color: '#fde68a',
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.groundRing.rotation.x = -Math.PI / 2;
    this.groundRing.position.y = 0.08;
    this.group.add(this.groundRing);
  }

  buildTargetMarker() {
    const grp = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.85, 32),
      new THREE.MeshBasicMaterial({
        color: '#fef08a',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.12;
    grp.add(ring);
    return grp;
  }

  buildCrisisBeacon() {
    const grp = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 3.6, 54, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#ef4444',
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    beam.position.y = 27;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(5.8, 7.2, 42),
      new THREE.MeshBasicMaterial({
        color: '#f87171',
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.25;
    grp.add(beam, ring);
    grp.userData.beam = beam;
    grp.userData.ring = ring;
    return grp;
  }

  buildShieldDome() {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(11.5, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(11.6, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshBasicMaterial({
        color: '#7dd3fc',
        transparent: true,
        opacity: 0.24,
        wireframe: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    dome.add(wire);
    return dome;
  }

  _bindInput() {
    const dom = this.renderer.domElement;

    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (document.querySelector('#philosophy-modal-backdrop.open, #codex-modal-backdrop.open, #settings-modal-backdrop.open, #report-modal-backdrop.open, #json-modal-backdrop.open, #onboarding-overlay.open, #ban-appeal-overlay.open')) return;
      if (!this.active) return;

      const l = e.key.toLowerCase();
      if (l === 'w' || l === 'arrowup') { this.keys.w = true; this.waypoints = []; }
      else if (l === 's' || l === 'arrowdown') { this.keys.s = true; this.waypoints = []; }
      else if (l === 'a') { this.keys.a = true; this.waypoints = []; }
      else if (l === 'd') { this.keys.d = true; this.waypoints = []; }
      else if (l === 'arrowleft' || l === 'q') { this.keys.turnL = true; }
      else if (l === 'arrowright') { this.keys.turnR = true; }
      else if (e.key === 'Shift') { this.keys.shift = true; }
      else if (e.code === 'Space' && this.cameraMode === 'firstPerson') {
        e.preventDefault();
        if (this.grounded) {
          this.vy = this.inLake ? 15.8 : 11.4;
          this.grounded = false;
        }
      } else if (l === 'v') {
        this.toggleCameraMode();
      }
    });

    window.addEventListener('keyup', (e) => {
      const l = e.key.toLowerCase();
      if (l === 'w' || l === 'arrowup') this.keys.w = false;
      else if (l === 's' || l === 'arrowdown') this.keys.s = false;
      else if (l === 'a') this.keys.a = false;
      else if (l === 'd') this.keys.d = false;
      else if (l === 'arrowleft' || l === 'q') this.keys.turnL = false;
      else if (l === 'arrowright') this.keys.turnR = false;
      else if (e.key === 'Shift') this.keys.shift = false;
    });

    window.addEventListener('blur', () => {
      Object.keys(this.keys).forEach((k) => { this.keys[k] = false; });
      this._dragLooking = false;
    });

    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === dom;
      document.body.classList.toggle('fp-locked', this.pointerLocked);
      if (this.callbacks.onPointerLockChange) {
        this.callbacks.onPointerLockChange(this.pointerLocked);
      }
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.active || this.cameraMode !== 'firstPerson') return;
      if (this.pointerLocked) {
        this.yaw -= e.movementX * this.mouseSensitivity;
        this.pitch = Math.max(-1.22, Math.min(1.38, this.pitch - e.movementY * this.mouseSensitivity));
      } else if (this._dragLooking) {
        const dx = e.clientX - this._lastDragX;
        const dy = e.clientY - this._lastDragY;
        this._lastDragX = e.clientX;
        this._lastDragY = e.clientY;
        this.yaw -= dx * 0.0045;
        this.pitch = Math.max(-1.22, Math.min(1.38, this.pitch - dy * 0.0045));
      }
    });

    dom.addEventListener('mousedown', (e) => {
      if (!this.active || this.cameraMode !== 'firstPerson') return;
      if (e.button === 0) {
        if (this.pointerLocked) {
          if (this.callbacks.onPrimaryStrike) this.callbacks.onPrimaryStrike();
        } else {
          this._dragLooking = true;
          this._lastDragX = e.clientX;
          this._lastDragY = e.clientY;
        }
      }
    });

    window.addEventListener('mouseup', () => {
      this._dragLooking = false;
    });
  }

  requestFirstPersonLock() {
    if (!this.active || this.cameraMode !== 'firstPerson') return;
    try {
      const dom = this.renderer.domElement;
      if (document.pointerLockElement !== dom && dom.requestPointerLock) {
        dom.requestPointerLock();
      }
    } catch (e) {}
  }

  exitPointerLock() {
    try {
      if (document.pointerLockElement && document.exitPointerLock) {
        document.exitPointerLock();
      }
    } catch (e) {}
  }

  setCameraMode(mode) {
    this.cameraMode = mode === 'thirdPerson' ? 'thirdPerson' : 'firstPerson';
    const isFP = this.cameraMode === 'firstPerson' && this.active;

    if (this.controls) this.controls.enabled = !isFP;
    this.group.visible = this.active && !isFP;
    this.fpWeaponGroup.visible = isFP;
    if (this.badgeEl) this.badgeEl.style.display = this.active && !isFP ? 'inline-flex' : 'none';
    document.body.classList.toggle('fp-mode', isFP);

    if (!isFP) {
      this.exitPointerLock();
      if (this.active && this.controls) {
        const backX = Math.sin(this.yaw) * 18;
        const backZ = Math.cos(this.yaw) * 18;
        this.camera.position.set(this.pos.x + backX, this.pos.y + 11, this.pos.z + backZ);
        this.controls.target.set(this.pos.x, this.pos.y + 2.4, this.pos.z);
        this.controls.update();
      }
    } else {
      this.targetRing.visible = false;
      this.waypoints = [];
    }

    if (this.callbacks.onCameraModeChange) {
      this.callbacks.onCameraModeChange(this.cameraMode);
    }
  }

  toggleCameraMode() {
    this.setCameraMode(this.cameraMode === 'firstPerson' ? 'thirdPerson' : 'firstPerson');
  }

  spawnForPatron(vendor, nickname, savedPos = null, preferredMode = 'firstPerson') {
    this.vendorId = vendor.id;
    this.nickname = nickname || 'Silicon Pontiff';
    this.active = true;
    this.releaseParade();
    this.trailHistory = [];
    this.vy = 0;
    this.grounded = true;

    const primary = new THREE.Color(vendor.color);
    const secondary = new THREE.Color(vendor.secondaryColor || '#fde68a');
    this.robeMat.color.copy(primary);
    this.robeMat.emissive.copy(primary);
    this.accentMat.color.copy(secondary);
    this.accentMat.emissive.copy(secondary);
    this.groundRing.material.color.copy(secondary);
    this.fpGemMat.color.copy(secondary);
    this.fpGemMat.emissive.copy(secondary);

    const altar = this.world.altars.get(vendor.id);
    if (savedPos && Number.isFinite(savedPos.x) && Number.isFinite(savedPos.z)) {
      this.pos.set(savedPos.x, getGroundY(savedPos.x, savedPos.z), savedPos.z);
      this.yaw = Number.isFinite(savedPos.yaw) ? savedPos.yaw : 0;
      this.pitch = 0.08;
    } else if (altar) {
      const startPos = altar.position.clone().addScaledVector(altar.inwardDir, 18.5);
      startPos.y = getGroundY(startPos.x, startPos.z);
      this.pos.copy(startPos);
      const dx = altar.position.x - startPos.x;
      const dz = altar.position.z - startPos.z;
      this.yaw = Math.atan2(-dx, -dz);
      this.pitch = 0.1;
    } else {
      this.pos.set(0, 0.04, 48);
      this.yaw = 0;
      this.pitch = 0.08;
    }

    if (!this.visitedShrines.has(vendor.id)) this.visitedShrines.add(vendor.id);
    this.group.position.copy(this.pos);
    this.ensureBadge();
    this.updateBadgeLabel();
    this.setCameraMode(preferredMode || 'firstPerson');
  }

  despawn() {
    this.active = false;
    this.exitPointerLock();
    if (this.controls) this.controls.enabled = true;
    this.group.visible = false;
    this.fpWeaponGroup.visible = false;
    this.targetRing.visible = false;
    this.crisisBeacon.visible = false;
    this.shieldDome.visible = false;
    document.body.classList.remove('fp-mode', 'fp-locked');
    this.releaseParade();
    if (this.badgeEl) this.badgeEl.style.display = 'none';
  }

  ensureBadge() {
    if (this.badgeEl) return;
    const overlay = document.getElementById('world-overlay');
    if (!overlay) return;
    const el = document.createElement('div');
    el.className = 'avatar-badge';
    el.innerHTML = `<span class="av-crown">👑</span><span class="av-name"></span><span class="av-parade"></span>`;
    overlay.appendChild(el);
    this.badgeEl = el;
  }

  updateBadgeLabel() {
    if (!this.badgeEl) return;
    this.badgeEl.querySelector('.av-name').textContent = this.nickname;
    const paradeEl = this.badgeEl.querySelector('.av-parade');
    if (this.paradePilgrims.length > 0) {
      paradeEl.textContent = ` +${this.paradePilgrims.length}`;
      paradeEl.style.display = 'inline';
    } else {
      paradeEl.style.display = 'none';
    }
  }

  setMoveDestination(dest) {
    if (!this.active) return;
    const target = dest.clone();
    const rDest = Math.hypot(target.x, target.z);
    if (rDest > 146) {
      const k = 146 / rDest;
      target.x *= k;
      target.z *= k;
    }
    if (rDest > 14.5 && rDest < 39.2) {
      const snapR = rDest < 26.8 ? 13.6 : 40.5;
      const k = snapR / rDest;
      target.x *= k;
      target.z *= k;
    }
    target.y = getGroundY(target.x, target.z);
    this.waypoints = [target];
    if (this.cameraMode === 'thirdPerson') {
      this.targetRing.position.set(target.x, target.y + 0.08, target.z);
      this.targetRing.visible = true;
    }
  }

  walkHomeToPatron() {
    if (!this.active || !this.vendorId) return;
    const altar = this.world.altars.get(this.vendorId);
    if (!altar) return;
    const front = altar.position.clone().addScaledVector(altar.inwardDir, 13.5);
    if (this.cameraMode === 'firstPerson') {
      this.pos.set(front.x, getGroundY(front.x, front.z), front.z);
      const dx = altar.position.x - front.x;
      const dz = altar.position.z - front.z;
      this.yaw = Math.atan2(-dx, -dz);
      this.pitch = 0.08;
    } else {
      this.setMoveDestination(front);
    }
  }

  setWeaponTheme(weaponDef) {
    if (!weaponDef || !this.fpGemMat) return;
    this.fpGemMat.color.set(weaponDef.color || '#fde047');
    this.fpGemMat.emissive.set(weaponDef.color || '#fbbf24');
  }

  fireOracleBolt(activeCrisisVendorId = null, weaponDef = null) {
    this.swingTimer = 0.24;
    if (!this.active) return;

    const wId = weaponDef?.id || 'staff';
    const colHex = weaponDef?.color || `#${this.accentMat.color.getHexString()}`;
    const speed = weaponDef?.boltSpeed || 92;
    const gravity = weaponDef?.gravity || 0;
    const scale = (weaponDef?.boltScale || 1.0) * (this.twigTimer > 0 ? 0.48 : 1.0);
    if (this.particles) this.particles.emitMeritSpark(this.pos);

    const origin = new THREE.Vector3();
    const dir = new THREE.Vector3();
    if (this.cameraMode === 'firstPerson') {
      this.camera.getWorldDirection(dir);
      origin.copy(this.camera.position).addScaledVector(dir, 1.4);
      origin.y -= 0.18;
    } else {
      dir.set(-Math.sin(this.yaw), 0.02, -Math.cos(this.yaw)).normalize();
      origin.copy(this.pos).add(new THREE.Vector3(0, 1.5, 0)).addScaledVector(dir, 1.0);
    }
    if (gravity > 0) {
      dir.y += 0.14;
      dir.normalize();
    }

    const mesh = new THREE.Mesh(
      this.boltGeo,
      new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.96 })
    );
    mesh.scale.setScalar(scale);
    mesh.position.copy(origin);
    this.scene.add(mesh);

    this.bolts.push({
      mesh,
      vel: dir.multiplyScalar(speed),
      gravity,
      life: wId === 'fakenews' ? 0.72 : 1.15,
      colorHex: colHex,
      weaponId: wId,
      crisisVendorId: activeCrisisVendorId
    });
  }

  convertPilgrimIntoParade(p) {
    if (!p || p.vendorId === this.vendorId) return null;
    const oldVendorId = p.vendorId;
    this.pilgrimMgr.forceConvertSinglePilgrim(p, this.vendorId);
    if (this.paradePilgrims.length < 18 && !this.paradePilgrims.includes(p)) {
      p.state = 'PARADE_FOLLOW';
      p.stateTimer = 999;
      this.paradePilgrims.push(p);
      this.updateBadgeLabel();
    }
    if (this.particles) {
      this.particles.emitConversionBurst(p.pos, `#${this.accentMat.color.getHexString()}`);
    }
    return { pilgrim: p, fromVendorId: oldVendorId, paradeSize: this.paradePilgrims.length };
  }

  debateNearestEnemy() {
    if (!this.active || !this.nearbyEnemy) return null;
    const res = this.convertPilgrimIntoParade(this.nearbyEnemy);
    this.nearbyEnemy = null;
    return res;
  }

  offerParadeAtPatron() {
    const count = this.paradePilgrims.length;
    if (count === 0) return 0;
    const altar = this.world.altars.get(this.vendorId);
    const colHex = `#${this.accentMat.color.getHexString()}`;
    this.paradePilgrims.forEach((p) => {
      p.state = 'WALKING';
      p.stateTimer = 0;
      if (altar && this.particles) {
        this.particles.emitFaithStream(p.pos.clone().add(new THREE.Vector3(0, 0.9, 0)), altar.steleWorldPos, colHex);
      }
    });
    this.paradePilgrims = [];
    this.pilgrimMgr.reassignAllSlots();
    this.updateBadgeLabel();
    return count;
  }

  releaseParade() {
    this.paradePilgrims.forEach((p) => {
      if (p.state === 'PARADE_FOLLOW') {
        p.state = 'WALKING';
        p.stateTimer = 0;
      }
    });
    this.paradePilgrims = [];
    this.updateBadgeLabel();
  }

  setCrisisBeacon(vendorId, colorHex = '#ef4444') {
    if (!vendorId) {
      this.crisisBeacon.visible = false;
      return;
    }
    const altar = this.world.altars.get(vendorId);
    if (!altar) {
      this.crisisBeacon.visible = false;
      return;
    }
    this.crisisBeacon.position.set(altar.position.x, 0.05, altar.position.z);
    this.crisisBeacon.userData.beam.material.color.set(colorHex);
    this.crisisBeacon.userData.ring.material.color.set(colorHex);
    this.crisisBeacon.visible = true;
  }

  setShieldVisual(vendorId, visible) {
    if (!visible || !vendorId) {
      this.shieldDome.visible = false;
      return;
    }
    const altar = this.world.altars.get(vendorId);
    if (!altar) return;
    this.shieldDome.position.set(altar.position.x, 0.05, altar.position.z);
    this.shieldDome.visible = true;
  }

  updateBolts(dt) {
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.life -= dt;
      if (b.gravity > 0) b.vel.y -= b.gravity * dt;
      b.mesh.position.addScaledVector(b.vel, dt);

      let hit = false;

      if (this.callbacks.checkExtraBoltHit && this.callbacks.checkExtraBoltHit(b)) {
        hit = true;
      }

      if (!hit && b.crisisVendorId) {
        const cAltar = this.world.altars.get(b.crisisVendorId);
        if (cAltar && b.mesh.position.distanceTo(cAltar.steleWorldPos) < 9.5) {
          hit = true;
          if (this.particles) this.particles.emitConversionBurst(b.mesh.position, '#4ade80');
          if (this.callbacks.onBoltHitCrisis) this.callbacks.onBoltHitCrisis();
        }
      }

      if (!hit) {
        const list = this.pilgrimMgr.pilgrims;
        const hitR2 = b.weaponId === 'staff' ? 3.4 : 4.8;
        for (let j = 0; j < list.length; j++) {
          const p = list[j];
          if (!p.visible || p.vendorId === this.vendorId) continue;
          const dx = p.pos.x - b.mesh.position.x;
          const dz = p.pos.z - b.mesh.position.z;
          const dy = p.pos.y + 0.75 - b.mesh.position.y;
          if (dx * dx + dz * dz + dy * dy < hitR2) {
            hit = true;
            if (b.weaponId === 'staff') {
              const res = this.convertPilgrimIntoParade(p);
              if (res && this.callbacks.onBoltConvert) this.callbacks.onBoltConvert(res);
            } else if (this.callbacks.onChaosBoltImpact) {
              this.callbacks.onChaosBoltImpact({
                weaponId: b.weaponId,
                hitPos: b.mesh.position.clone(),
                directPilgrim: p
              });
            }
            break;
          }
        }
      }

      const groundHit = b.mesh.position.y <= 0.28;
      if (!hit && (groundHit || (b.weaponId === 'fakenews' && b.life <= 0))) {
        if (b.weaponId !== 'staff' && this.callbacks.onChaosBoltImpact) {
          this.callbacks.onChaosBoltImpact({
            weaponId: b.weaponId,
            hitPos: b.mesh.position.clone(),
            directPilgrim: null
          });
        }
        hit = true;
      }

      if (hit || b.life <= 0 || b.mesh.position.y < -2) {
        this.scene.remove(b.mesh);
        b.mesh.material.dispose();
        this.bolts.splice(i, 1);
      }
    }
  }

  update(dt, elapsed) {
    if (this.crisisBeacon.visible) {
      const pulse = 0.88 + Math.sin(elapsed * 9.5) * 0.16;
      this.crisisBeacon.userData.ring.scale.setScalar(pulse);
      this.crisisBeacon.userData.beam.material.opacity = 0.22 + Math.sin(elapsed * 8.0) * 0.14;
    }
    if (this.shieldDome.visible) {
      this.shieldDome.rotation.y += dt * 0.35;
    }

    this.updateBolts(dt);
    if (!this.active) return;

    this.animTime += dt;
    if (this.overclockTimer > 0) {
      this.overclockTimer = Math.max(0, this.overclockTimer - dt);
      if (this.overclockTimer <= 0) this.overclockMultiplier = 2.0;
    }
    if (this.h100Cooldown > 0) this.h100Cooldown = Math.max(0, this.h100Cooldown - dt);
    if (this.twigTimer > 0) this.twigTimer = Math.max(0, this.twigTimer - dt);
    if (this.updraftCooldown > 0) this.updraftCooldown = Math.max(0, this.updraftCooldown - dt);
    if (this.swingTimer > 0) this.swingTimer = Math.max(0, this.swingTimer - dt);
    this.mascotCooldowns.forEach((val, key) => {
      if (val > 0) this.mascotCooldowns.set(key, Math.max(0, val - dt));
    });

    if (this.keys.turnL) this.yaw += 2.1 * dt;
    if (this.keys.turnR) this.yaw -= 2.1 * dt;

    const sprintMul = this.keys.shift ? 1.55 : 1.0;
    const buffMul = this.overclockTimer > 0 ? 1.4 : 1.0;
    const lakeMul = this.inLake ? 0.72 : 1.0;
    const speed = this.baseSpeed * sprintMul * buffMul * lakeMul;
    const prevPos = this.pos.clone();
    let moving = false;

    const moveZ = (this.keys.w ? 1 : 0) - (this.keys.s ? 1 : 0);
    const moveX = (this.keys.d ? 1 : 0) - (this.keys.a ? 1 : 0);

    if (moveZ !== 0 || moveX !== 0) {
      if (this.cameraMode === 'firstPerson') {
        this._tmpFwd.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
        this._tmpRight.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      } else {
        this.camera.getWorldDirection(this._tmpFwd);
        this._tmpFwd.y = 0;
        if (this._tmpFwd.lengthSq() < 0.001) this._tmpFwd.set(0, 0, -1);
        this._tmpFwd.normalize();
        this._tmpRight.set(-this._tmpFwd.z, 0, this._tmpFwd.x);
      }
      const dir = new THREE.Vector3()
        .addScaledVector(this._tmpFwd, moveZ)
        .addScaledVector(this._tmpRight, moveX)
        .normalize();

      this.pos.x += dir.x * speed * dt;
      this.pos.z += dir.z * speed * dt;
      if (this.cameraMode !== 'firstPerson') {
        this.yaw = Math.atan2(-dir.x, -dir.z);
      }
      moving = true;
      if (this.callbacks.onPlayerMoved) this.callbacks.onPlayerMoved();
    } else if (this.waypoints.length > 0 && this.cameraMode === 'thirdPerson') {
      const wp = this.waypoints[0];
      const dx = wp.x - this.pos.x;
      const dz = wp.z - this.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= 0.85) {
        this.waypoints.shift();
        if (this.waypoints.length === 0) this.targetRing.visible = false;
      } else {
        const step = Math.min(dist, speed * dt);
        this.pos.x += (dx / dist) * step;
        this.pos.z += (dz / dist) * step;
        this.yaw = Math.atan2(-dx, -dz);
        moving = true;
      }
    }

    if (this.inCrypt) {
      // Clamp cleanly inside the 23.2m circular Subterranean Liquid-Cooling Crypt (y = -14.0m)
      const cr = Math.hypot(this.pos.x, this.pos.z);
      if (cr > 23.2) {
        const k = 23.2 / cr;
        this.pos.x *= k;
        this.pos.z *= k;
      }
      const cryptFloor = -14.0;
      if (!this.grounded || this.pos.y > cryptFloor + 0.01) {
        this.vy -= 28.0 * dt;
        this.pos.y += this.vy * dt;
        if (this.pos.y <= cryptFloor) {
          this.pos.y = cryptFloor;
          this.vy = 0;
          this.grounded = true;
        }
      } else {
        this.pos.y = cryptFloor;
      }
      this.onSkywalk = false;
    } else {
      // Check 4 Radiant Updraft Jump Geysers (R = 54m at 22.5°, 112.5°, 202.5°, 292.5°) -> launch onto 22.5m Cloud Skywalk!
      if (this.updraftCooldown <= 0 && this.pos.y < 3.5) {
        for (let gi = 0; gi < 4; gi++) {
          const ga = Math.PI / 8 + (gi * Math.PI) / 2;
          if (Math.hypot(this.pos.x - Math.cos(ga) * 54.0, this.pos.z - Math.sin(ga) * 54.0) < 3.1) {
            this.vy = 36.4;
            this.grounded = false;
            this.updraftCooldown = 2.2;
            if (this.callbacks.onUpdraftLaunch) this.callbacks.onUpdraftLaunch();
            break;
          }
        }
      }

      const rNow = Math.hypot(this.pos.x, this.pos.z);
      const overSkywalk = Math.abs(rNow - 54.0) <= 2.95 && this.pos.y >= 21.4 && this.vy <= 0.1;

      // Once airborne over the lake curb (y > 0.55) or already over lake water, allow clean drop & splash into Mirror Lake!
      const wasOverLake = isInsideMirrorLake(prevPos.x, prevPos.z);
      const allowLake = this.inLake || wasOverLake || (!this.grounded && this.pos.y > 0.55) || overSkywalk;
      clampOutOfLake(this.pos, prevPos, allowLake);
      const nowOverLake = !overSkywalk && isInsideMirrorLake(this.pos.x, this.pos.z);
      if (!nowOverLake && this.inLake) {
        this.inLake = false;
      }
      const floorY = overSkywalk ? 22.5 : getGroundY(this.pos.x, this.pos.z, this.inLake || nowOverLake);
      this.onSkywalk = overSkywalk && this.pos.y <= 23.0;

      if (!this.grounded || this.pos.y > floorY + 0.01) {
        this.vy -= 28.0 * dt;
        this.pos.y += this.vy * dt;
        if (this.pos.y <= floorY) {
          this.pos.y = floorY;
          this.vy = 0;
          this.grounded = true;
          if (nowOverLake && !this.inLake && !overSkywalk) {
            this.inLake = true;
            if (this.callbacks.onEnteredLake) this.callbacks.onEnteredLake();
          }
        }
      } else {
        this.pos.y = floorY;
      }
    }

    if (this.cameraMode === 'firstPerson') {
      if (moving && this.grounded) {
        this.walkBobPhase += dt * (this.keys.shift ? 13.5 : 9.5);
      }
      const bobY = moving && this.grounded ? Math.sin(this.walkBobPhase) * 0.1 : Math.sin(elapsed * 2.0) * 0.02;
      const bobX = moving && this.grounded ? Math.cos(this.walkBobPhase * 0.5) * 0.06 : 0;

      this.camera.position.set(this.pos.x, this.pos.y + 2.05 + bobY, this.pos.z);
      this._fpEuler.set(this.pitch, this.yaw, 0, 'YXZ');
      this.camera.quaternion.setFromEuler(this._fpEuler);

      const swingProgress = this.swingTimer > 0 ? Math.sin((this.swingTimer / 0.24) * Math.PI) : 0;
      const targetWandScale = this.twigTimer > 0 ? 0.26 : 0.62;
      const curS = this.fpWeaponGroup.scale.x;
      this.fpWeaponGroup.scale.setScalar(curS + (targetWandScale - curS) * Math.min(1, dt * 8));
      const scep = this.fpWeaponGroup.userData.scepter;
      this.fpWeaponGroup.position.set(
        0.54 + bobX * 0.35 - swingProgress * 0.14,
        -0.44 + bobY * 0.28 + swingProgress * 0.08,
        -0.96 - swingProgress * 0.22
      );
      if (scep) {
        scep.rotation.x = -0.35 - swingProgress * 0.85;
        scep.rotation.z = 0.12 + swingProgress * 0.28;
      }
      if (this.fpWeaponGroup.userData.gem) {
        this.fpWeaponGroup.userData.gem.rotation.y = elapsed * 2.4;
      }
      if (this.fpWeaponGroup.userData.ring) {
        this.fpWeaponGroup.userData.ring.rotation.z = elapsed * 1.4;
      }
    } else {
      this.group.position.copy(this.pos);
      this.group.rotation.y = this.yaw + Math.PI;
      const bob = moving ? Math.abs(Math.sin(elapsed * 11.5)) * 0.2 : Math.sin(elapsed * 2.6) * 0.05;
      this.bodyPivot.position.y = bob;
      this.haloOuter.rotation.z = elapsed * 1.4;
      this.haloInner.rotation.y = -elapsed * 2.1;
      this.staffGem.rotation.y = elapsed * 2.4;

      if (this.badgeEl) {
        const proj = new THREE.Vector3(this.pos.x, this.pos.y + 3.25, this.pos.z).project(this.camera);
        if (proj.z > 1) {
          this.badgeEl.style.display = 'none';
        } else {
          this.badgeEl.style.display = 'inline-flex';
          this.badgeEl.style.left = `${(proj.x * 0.5 + 0.5) * window.innerWidth}px`;
          this.badgeEl.style.top = `${(-proj.y * 0.5 + 0.5) * window.innerHeight}px`;
        }
      }
    }

    const lastTrail = this.trailHistory[0];
    if (!lastTrail || Math.hypot(this.pos.x - lastTrail.x, this.pos.z - lastTrail.z) > 0.65) {
      this.trailHistory.unshift({ x: this.pos.x, y: this.pos.y, z: this.pos.z });
      if (this.trailHistory.length > 96) this.trailHistory.length = 96;
    }
    for (let i = this.paradePilgrims.length - 1; i >= 0; i--) {
      const p = this.paradePilgrims[i];
      if (!p || p.vendorId !== this.vendorId || p.state !== 'PARADE_FOLLOW') {
        this.paradePilgrims.splice(i, 1);
        this.updateBadgeLabel();
        continue;
      }
      const anchor = this.trailHistory[Math.min(this.trailHistory.length - 1, (i + 1) * 3)] || this.pos;
      const dx = anchor.x - p.pos.x;
      const dz = anchor.z - p.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.35) {
        const fStep = Math.min(d, speed * 1.05 * dt);
        p.pos.x += (dx / d) * fStep;
        p.pos.z += (dz / d) * fStep;
        p.pos.y = getGroundY(p.pos.x, p.pos.z);
        p.yaw = Math.atan2(dx, dz);
      }
    }

    if (this.inCrypt) {
      this.nearH100 = false;
      this.nearPatronShrine = false;
      this.nearbyMascot = null;
      this.nearbyEnemy = null;
      this.aimContext = null;
      return;
    }

    const distCenter = Math.hypot(this.pos.x, this.pos.z);
    this.nearH100 = distCenter < 13.0;
    if (this.nearH100 && this.h100Cooldown <= 0) {
      this.overclockTimer = 20.0;
      this.overclockMultiplier = 2.0;
      this.h100Cooldown = 35.0;
      if (this.particles) this.particles.emitConversionBurst(this.pos, '#38bdf8');
      if (this.callbacks.onH100Buff) this.callbacks.onH100Buff();
    }

    this.nearPatronShrine = false;
    for (let i = 0; i < this.world.altarList.length; i++) {
      const altar = this.world.altarList[i];
      const d = Math.hypot(this.pos.x - altar.position.x, this.pos.z - altar.position.z);
      if (d < 16.5) {
        if (altar.id === this.vendorId) {
          this.nearPatronShrine = true;
          if (this.paradePilgrims.length > 0 && d < 14.5 && this.callbacks.onAutoOfferReady) {
            this.callbacks.onAutoOfferReady(this.paradePilgrims.length);
          }
        }
        if (!this.visitedShrines.has(altar.id)) {
          this.visitedShrines.add(altar.id);
          if (this.callbacks.onShrineDiscovered) {
            this.callbacks.onShrineDiscovered(altar.vendor, this.visitedShrines.size);
          }
        }
      }
    }

    this.nearbyMascot = this.world.mascots ? this.world.mascots.getNearestMascot(this.pos, 11.5) : null;

    let closest = null;
    let bestScore = Infinity;
    const list = this.pilgrimMgr.pilgrims;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (!p.visible || p.vendorId === this.vendorId) continue;
      const d = Math.hypot(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
      if (d < 12.5 && d < bestScore) {
        bestScore = d;
        closest = p;
      }
    }
    this.nearbyEnemy = closest;

    if (this.nearbyMascot && (this.mascotCooldowns.get(this.nearbyMascot.id) || 0) <= 0) {
      this.aimContext = { kind: 'mascot', target: this.nearbyMascot };
    } else if (this.paradePilgrims.length > 0 && this.nearPatronShrine) {
      this.aimContext = { kind: 'offer', count: this.paradePilgrims.length };
    } else if (this.nearbyEnemy) {
      this.aimContext = { kind: 'enemy', pilgrim: this.nearbyEnemy };
    } else {
      this.aimContext = null;
    }
  }
}
