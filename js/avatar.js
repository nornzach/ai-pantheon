import * as THREE from 'three';

// ============================================================================
// HERO 3D PLAYER AVATAR · FOLLOWER PARADE · SHRINE DISCOVERY · 3D CRISIS BEACON
// Lets the visitor physically enter the 310m Silicon Cathedral as a gilded
// High Priest, walk via WASD or click-to-move, claim H100 Overclock buffs,
// debate rival pilgrims into a following parade, and offer them at their Patron Shrine.
// ============================================================================

const BRIDGE_ANGLES = Array.from({ length: 8 }, (_, i) => -Math.PI / 2 + (i * Math.PI * 2) / 8);

function nearestBridgeAngle(x, z) {
  const a = Math.atan2(z, x);
  let best = BRIDGE_ANGLES[0];
  let bestDiff = Infinity;
  for (let i = 0; i < BRIDGE_ANGLES.length; i++) {
    let diff = Math.abs(Math.atan2(Math.sin(a - BRIDGE_ANGLES[i]), Math.cos(a - BRIDGE_ANGLES[i])));
    if (diff < bestDiff) {
      bestDiff = diff;
      best = BRIDGE_ANGLES[i];
    }
  }
  return best;
}

// Keep avatar dry when moving across the 78m Mirror Lake (R in [14.6, 39.0]):
// allow crossing only along the 8 arched marble bridges!
function clampOutOfLake(pos, prevPos) {
  const r = Math.hypot(pos.x, pos.z);
  if (r <= 14.5 || r >= 39.2) {
    // Clamp to outer citadel rim
    if (r > 147) {
      const k = 147 / r;
      pos.x *= k;
      pos.z *= k;
    }
    return;
  }
  // Inside lake annulus: check distance to nearest bridge centerline
  const ba = nearestBridgeAngle(pos.x, pos.z);
  const bx = Math.cos(ba);
  const bz = Math.sin(ba);
  const along = pos.x * bx + pos.z * bz;
  const perp = -pos.x * bz + pos.z * bx;
  const halfBridgeWidth = 3.0;
  if (Math.abs(perp) <= halfBridgeWidth && along > 0) {
    // On a bridge! Compute gentle bridge arch elevation
    const t = Math.max(0, Math.min(1, (r - 14.5) / (39.2 - 14.5)));
    pos.y = 0.25 + Math.sin(t * Math.PI) * 1.45;
    return;
  }
  // Gently slide onto the bridge or shore instead of splashing into water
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
    // Clamp laterally to bridge deck edges
    const clampedPerp = Math.sign(perp) * halfBridgeWidth;
    pos.x = bx * along - bz * clampedPerp;
    pos.z = bz * along + bx * clampedPerp;
  }
}

function getGroundY(x, z) {
  const r = Math.hypot(x, z);
  if (r <= 10.8) return 1.38;
  if (r <= 12.6) return 0.92;
  if (r <= 14.5) return 0.48;
  if (r < 39.2) {
    const t = Math.max(0, Math.min(1, (r - 14.5) / (39.2 - 14.5)));
    return 0.25 + Math.sin(t * Math.PI) * 1.45;
  }
  return 0.04;
}

export class PlayerAvatarController {
  constructor(scene, world, pilgrimMgr, particles, callbacks = {}) {
    this.scene = scene;
    this.world = world;
    this.pilgrimMgr = pilgrimMgr;
    this.particles = particles;
    this.callbacks = callbacks;

    this.active = false;
    this.vendorId = null;
    this.nickname = 'Silicon Pontiff';

    this.pos = new THREE.Vector3(0, 0.04, 48);
    this.yaw = Math.PI;
    this.waypoints = [];
    this.keys = { w: false, a: false, s: false, d: false };
    this.followCamera = false;

    this.baseSpeed = 19.5;
    this.overclockTimer = 0;
    this.h100Cooldown = 0;
    this.bowTimer = 0;
    this.woodfishPulse = 0;
    this.animTime = 0;

    // Parade: converted pilgrims following behind the player in a joyful snake line!
    this.paradePilgrims = [];
    this.trailHistory = []; // Array of {x, y, z} breadcrumb samples

    // Shrine discovery set
    this.visitedShrines = new Set();
    this.nearbyEnemy = null;
    this.nearPatronShrine = false;
    this.nearH100 = false;

    // 3D Meshes
    this.group = new THREE.Group();
    this.group.visible = false;
    this.buildAvatarMesh();
    this.scene.add(this.group);

    // Ground click target ripple marker
    this.targetRing = this.buildTargetMarker();
    this.targetRing.visible = false;
    this.scene.add(this.targetRing);

    // 3D Crisis Beacon (pulsing crimson/violet ring + spire over threatened Patron Shrine)
    this.crisisBeacon = this.buildCrisisBeacon();
    this.crisisBeacon.visible = false;
    this.scene.add(this.crisisBeacon);

    // Shield dome over Patron Shrine when Skill 4 is active
    this.shieldDome = this.buildShieldDome();
    this.shieldDome.visible = false;
    this.scene.add(this.shieldDome);

    // Floating HTML badge above avatar
    this.badgeEl = null;
    this._bindKeyboard();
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

    // Sculpted flowing pontiff robe (1.55x larger than regular pilgrims so you stand out cleanly!)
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
    const robe = new THREE.Mesh(new THREE.LatheGeometry(robePts, 22), this.robeMat);
    robe.castShadow = true;
    this.bodyPivot.add(robe);

    // Imperial gilded shoulder mantle
    const mantlePts = [
      new THREE.Vector2(0.18, 0.36),
      new THREE.Vector2(0.34, 0.25),
      new THREE.Vector2(0.46, 0.08),
      new THREE.Vector2(0.48, 0.0)
    ];
    const mantle = new THREE.Mesh(new THREE.LatheGeometry(mantlePts, 22), goldMat);
    mantle.position.y = 0.92;
    this.bodyPivot.add(mantle);

    // Ornate glowing front stole
    const stole = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.04), this.accentMat);
    stole.position.set(0, 0.48, 0.34);
    stole.rotation.x = -0.18;
    this.bodyPivot.add(stole);

    // Hood + shadowy face + bright golden eyes
    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 1.38;
    this.bodyPivot.add(this.headGroup);

    const hoodPts = [
      new THREE.Vector2(0.02, 0.56),
      new THREE.Vector2(0.16, 0.44),
      new THREE.Vector2(0.28, 0.22),
      new THREE.Vector2(0.33, 0.02),
      new THREE.Vector2(0.27, -0.08)
    ];
    const hood = new THREE.Mesh(new THREE.LatheGeometry(hoodPts, 18), this.robeMat);
    hood.rotation.x = -0.16;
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

    // Floating Imperial Pontiff Halo (twin counter-rotating rings above head!)
    this.haloOuter = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.036, 10, 36),
      this.accentMat
    );
    this.haloOuter.rotation.x = Math.PI / 2;
    this.haloOuter.position.y = 0.72;
    this.headGroup.add(this.haloOuter);

    this.haloInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.38, 0.024, 8, 28),
      goldMat
    );
    this.haloInner.rotation.x = Math.PI / 2.6;
    this.haloInner.position.y = 0.72;
    this.headGroup.add(this.haloInner);

    // Pontiff Staff with glowing floating GPU crystal orb
    this.staffGroup = new THREE.Group();
    this.staffGroup.position.set(0.46, 0.85, 0.22);
    this.bodyPivot.add(this.staffGroup);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 1.95, 10), goldMat);
    shaft.position.y = 0.12;
    this.staffGroup.add(shaft);

    this.staffGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      this.accentMat
    );
    this.staffGem.position.y = 1.24;
    this.staffGroup.add(this.staffGem);

    // Ground Golden Aura Ring beneath player so you NEVER lose sight of yourself in 1,000 pilgrims!
    this.groundRing = new THREE.Mesh(
      new THREE.RingGeometry(0.82, 1.08, 40),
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

    // Tall subtle vertical light-thread above avatar (easy to spot from panoramic camera!)
    this.beaconBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.48, 16, 14, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#fde68a',
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.beaconBeam.position.y = 8.4;
    this.group.add(this.beaconBeam);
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
      new THREE.CylinderGeometry(1.4, 3.6, 54, 20, 1, true),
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
      new THREE.RingGeometry(5.8, 7.2, 48),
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
      new THREE.SphereGeometry(11.5, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.16,
        wireframe: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(11.6, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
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

  _bindKeyboard() {
    const mapKey = (k) => {
      const l = k.toLowerCase();
      if (l === 'w' || l === 'arrowup') return 'w';
      if (l === 's' || l === 'arrowdown') return 's';
      if (l === 'a' || l === 'arrowleft') return 'a';
      if (l === 'd' || l === 'arrowright') return 'd';
      return null;
    };
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      const k = mapKey(e.key);
      if (k && this.active) {
        this.keys[k] = true;
        this.waypoints = [];
        this.targetRing.visible = false;
      }
    });
    window.addEventListener('keyup', (e) => {
      const k = mapKey(e.key);
      if (k) this.keys[k] = false;
    });
    window.addEventListener('blur', () => {
      this.keys.w = this.keys.a = this.keys.s = this.keys.d = false;
    });
  }

  spawnForPatron(vendor, nickname) {
    this.vendorId = vendor.id;
    this.nickname = nickname || 'Silicon Pontiff';
    this.active = true;
    this.visitedShrines.clear();
    this.visitedShrines.add(vendor.id);
    this.releaseParade();
    this.trailHistory = [];
    this.overclockTimer = 0;

    // Tint avatar robe & glow to Patron colors
    const primary = new THREE.Color(vendor.color);
    const secondary = new THREE.Color(vendor.secondaryColor || '#fde68a');
    this.robeMat.color.copy(primary);
    this.robeMat.emissive.copy(primary);
    this.accentMat.color.copy(secondary);
    this.accentMat.emissive.copy(secondary);
    this.groundRing.material.color.copy(secondary);
    this.beaconBeam.material.color.copy(secondary);

    // Spawn on the outer plaza facing the Patron Shrine, then march right up to its steps!
    const altar = this.world.altars.get(vendor.id);
    if (altar) {
      const startPos = altar.position.clone().addScaledVector(altar.inwardDir, 18);
      startPos.y = getGroundY(startPos.x, startPos.z);
      this.pos.copy(startPos);
      const shrineFront = altar.position.clone().addScaledVector(altar.inwardDir, 10.5);
      shrineFront.y = getGroundY(shrineFront.x, shrineFront.z);
      this.yaw = Math.atan2(altar.position.x - startPos.x, altar.position.z - startPos.z);
      this.waypoints = [shrineFront];
      this.bowTimer = 1.6;
    } else {
      this.pos.set(0, 0.04, 48);
    }

    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
    this.group.visible = true;

    this.ensureBadge();
    this.updateBadgeLabel();
  }

  despawn() {
    this.active = false;
    this.group.visible = false;
    this.targetRing.visible = false;
    this.crisisBeacon.visible = false;
    this.shieldDome.visible = false;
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

  // Click-to-move with smart bridge routing when crossing the 78m Mirror Lake!
  setMoveDestination(dest) {
    if (!this.active) return;
    const target = dest.clone();
    const rDest = Math.hypot(target.x, target.z);
    if (rDest > 146) {
      const k = 146 / rDest;
      target.x *= k;
      target.z *= k;
    }
    // If clicked directly into water, snap onto nearest dry shore
    if (rDest > 14.5 && rDest < 39.2) {
      const snapR = rDest < 26.8 ? 13.6 : 40.5;
      const k = snapR / rDest;
      target.x *= k;
      target.z *= k;
    }
    target.y = getGroundY(target.x, target.z);

    const rNow = Math.hypot(this.pos.x, this.pos.z);
    const rFinal = Math.hypot(target.x, target.z);
    const wps = [];

    // Crossing from outer plaza -> central island via nearest bridge
    if (rNow >= 38.5 && rFinal <= 14.6) {
      const ba = nearestBridgeAngle(this.pos.x, this.pos.z);
      wps.push(new THREE.Vector3(Math.cos(ba) * 40.0, 0.04, Math.sin(ba) * 40.0));
      wps.push(new THREE.Vector3(Math.cos(ba) * 13.8, 0.48, Math.sin(ba) * 13.8));
    } else if (rNow <= 14.8 && rFinal >= 38.5) {
      const ba = nearestBridgeAngle(target.x, target.z);
      wps.push(new THREE.Vector3(Math.cos(ba) * 14.0, 0.48, Math.sin(ba) * 14.0));
      wps.push(new THREE.Vector3(Math.cos(ba) * 40.0, 0.04, Math.sin(ba) * 40.0));
    }
    wps.push(target);

    this.waypoints = wps;
    this.targetRing.position.set(target.x, target.y + 0.08, target.z);
    this.targetRing.visible = true;
  }

  walkHomeToPatron() {
    if (!this.active || !this.vendorId) return;
    const altar = this.world.altars.get(this.vendorId);
    if (!altar) return;
    const front = altar.position.clone().addScaledVector(altar.inwardDir, 10.5);
    this.setMoveDestination(front);
  }

  pulseWoodfish() {
    this.woodfishPulse = 0.28;
    if (this.active && this.particles) {
      const altar = this.world.altars.get(this.vendorId);
      const colHex = `#${this.accentMat.color.getHexString()}`;
      this.particles.emitMeritSpark(this.pos);
      if (altar) {
        this.particles.emitFaithStream(
          this.pos.clone().add(new THREE.Vector3(0, 1.5, 0)),
          altar.steleWorldPos,
          colHex
        );
      }
    }
  }

  // Convert the nearest rival pilgrim into a parade follower marching behind the player!
  debateNearestEnemy() {
    if (!this.active || !this.nearbyEnemy) return null;
    const p = this.nearbyEnemy;
    const oldVendorId = p.vendorId;
    this.pilgrimMgr.forceConvertSinglePilgrim(p, this.vendorId);

    // Attach to parade if under cap (up to 16 lively snake followers!)
    if (this.paradePilgrims.length < 16 && !this.paradePilgrims.includes(p)) {
      p.state = 'PARADE_FOLLOW';
      p.stateTimer = 999;
      this.paradePilgrims.push(p);
      this.updateBadgeLabel();
    }

    if (this.particles) {
      this.particles.emitConversionBurst(p.pos, `#${this.accentMat.color.getHexString()}`);
    }
    this.nearbyEnemy = null;
    return { pilgrim: p, fromVendorId: oldVendorId, paradeSize: this.paradePilgrims.length };
  }

  // Offer all parade followers at Patron Shrine for massive faith & permanent altar worship!
  offerParadeAtPatron() {
    const count = this.paradePilgrims.length;
    if (count === 0) return 0;
    const altar = this.world.altars.get(this.vendorId);
    this.paradePilgrims.forEach((p) => {
      p.state = 'WALKING';
      p.stateTimer = 0;
      if (altar && this.particles) {
        this.particles.emitFaithStream(
          p.pos.clone().add(new THREE.Vector3(0, 0.9, 0)),
          altar.steleWorldPos,
          `#${this.accentMat.color.getHexString()}`
        );
      }
    });
    this.paradePilgrims = [];
    this.pilgrimMgr.reassignAllSlots();
    this.bowTimer = 1.4;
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

  update(dt, elapsed, camera, controls) {
    // Animate crisis beacon & shield dome even if avatar idle
    if (this.crisisBeacon.visible) {
      const pulse = 0.88 + Math.sin(elapsed * 9.5) * 0.16;
      this.crisisBeacon.userData.ring.scale.setScalar(pulse);
      this.crisisBeacon.userData.beam.material.opacity = 0.22 + Math.sin(elapsed * 8.0) * 0.14;
    }
    if (this.shieldDome.visible) {
      this.shieldDome.rotation.y += dt * 0.35;
    }

    if (!this.active) return;

    this.animTime += dt;
    if (this.overclockTimer > 0) this.overclockTimer = Math.max(0, this.overclockTimer - dt);
    if (this.h100Cooldown > 0) this.h100Cooldown = Math.max(0, this.h100Cooldown - dt);
    if (this.bowTimer > 0) this.bowTimer = Math.max(0, this.bowTimer - dt);
    if (this.woodfishPulse > 0) this.woodfishPulse = Math.max(0, this.woodfishPulse - dt);

    const speed = this.baseSpeed * (this.overclockTimer > 0 ? 1.45 : 1.0);
    const prevPos = this.pos.clone();
    let moving = false;

    // 1. Keyboard WASD movement relative to current camera horizontal direction
    const kx = (this.keys.d ? 1 : 0) - (this.keys.a ? 1 : 0);
    const kz = (this.keys.s ? 1 : 0) - (this.keys.w ? 1 : 0);
    if (kx !== 0 || kz !== 0) {
      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      forward.y = 0;
      if (forward.lengthSq() < 0.001) forward.set(0, 0, -1);
      forward.normalize();
      const right = new THREE.Vector3(-forward.z, 0, forward.x);

      const moveDir = new THREE.Vector3()
        .addScaledVector(forward, -kz)
        .addScaledVector(right, kx)
        .normalize();

      this.pos.x += moveDir.x * speed * dt;
      this.pos.z += moveDir.z * speed * dt;
      this.yaw = Math.atan2(moveDir.x, moveDir.z);
      moving = true;
      if (this.callbacks.onPlayerMoved) this.callbacks.onPlayerMoved();
    } else if (this.waypoints.length > 0) {
      // 2. Click-to-move waypoint navigation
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
        this.yaw = Math.atan2(dx, dz);
        moving = true;
      }
    }

    clampOutOfLake(this.pos, prevPos);
    this.pos.y = getGroundY(this.pos.x, this.pos.z);

    // Record breadcrumb trail for parade snake followers
    const lastTrail = this.trailHistory[0];
    if (!lastTrail || Math.hypot(this.pos.x - lastTrail.x, this.pos.z - lastTrail.z) > 0.65) {
      this.trailHistory.unshift({ x: this.pos.x, y: this.pos.y, z: this.pos.z });
      if (this.trailHistory.length > 90) this.trailHistory.length = 90;
    }

    // Update parade followers smoothly along breadcrumbs
    for (let i = this.paradePilgrims.length - 1; i >= 0; i--) {
      const p = this.paradePilgrims[i];
      if (!p || p.vendorId !== this.vendorId || p.state !== 'PARADE_FOLLOW') {
        this.paradePilgrims.splice(i, 1);
        this.updateBadgeLabel();
        continue;
      }
      const trailIdx = Math.min(this.trailHistory.length - 1, (i + 1) * 3);
      const anchor = this.trailHistory[trailIdx] || this.pos;
      const dx = anchor.x - p.pos.x;
      const dz = anchor.z - p.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.35) {
        const fStep = Math.min(d, (speed * 1.05) * dt);
        p.pos.x += (dx / d) * fStep;
        p.pos.z += (dz / d) * fStep;
        p.pos.y = getGroundY(p.pos.x, p.pos.z);
        p.yaw = Math.atan2(dx, dz);
      }
    }

    // Check Central H100 Reliquary Buff!
    const distCenter = Math.hypot(this.pos.x, this.pos.z);
    this.nearH100 = distCenter < 11.5;
    if (this.nearH100 && this.h100Cooldown <= 0) {
      this.overclockTimer = 20.0;
      this.h100Cooldown = 35.0;
      if (this.particles) {
        this.particles.emitConversionBurst(this.pos, '#38bdf8');
      }
      if (this.callbacks.onH100Buff) this.callbacks.onH100Buff();
    }

    // Check Shrine Proximity (Patron Offering + 22-Shrine Discovery!)
    this.nearPatronShrine = false;
    for (let i = 0; i < this.world.altarList.length; i++) {
      const altar = this.world.altarList[i];
      const d = Math.hypot(this.pos.x - altar.position.x, this.pos.z - altar.position.z);
      if (d < 15.5) {
        if (altar.id === this.vendorId) {
          this.nearPatronShrine = true;
          if (this.paradePilgrims.length > 0 && d < 13.5 && this.callbacks.onAutoOfferReady) {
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

    // Find closest enemy pilgrim within debate reach (11m)
    let closest = null;
    let bestD = 11.5;
    const list = this.pilgrimMgr.pilgrims;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (!p.visible || p.vendorId === this.vendorId) continue;
      const d = Math.hypot(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
      if (d < bestD) {
        bestD = d;
        closest = p;
      }
    }
    this.nearbyEnemy = closest;

    // Animate Hero Avatar
    this.group.position.copy(this.pos);
    // Smooth yaw interpolation
    let dYaw = Math.atan2(Math.sin(this.yaw - this.group.rotation.y), Math.cos(this.yaw - this.group.rotation.y));
    this.group.rotation.y += dYaw * Math.min(1, dt * 12);

    const bob = moving ? Math.abs(Math.sin(elapsed * 11.5)) * 0.22 : Math.sin(elapsed * 2.8) * 0.05;
    const pulseBoost = this.woodfishPulse > 0 ? Math.sin((this.woodfishPulse / 0.28) * Math.PI) * 0.35 : 0;
    this.bodyPivot.position.y = bob + pulseBoost;
    this.bodyPivot.rotation.x = this.bowTimer > 0 ? Math.sin(elapsed * 5.0) * 0.35 + 0.35 : moving ? 0.14 : 0;
    this.bodyPivot.rotation.z = moving ? Math.sin(elapsed * 11.5) * 0.08 : 0;

    this.haloOuter.rotation.z = elapsed * 1.4;
    this.haloInner.rotation.y = -elapsed * 2.1;
    this.staffGem.rotation.y = elapsed * 2.4;
    this.staffGem.position.y = 1.24 + Math.sin(elapsed * 4.0) * 0.07;

    const ringScale = (this.overclockTimer > 0 ? 1.28 : 1.0) + Math.sin(elapsed * 5.0) * 0.08;
    this.groundRing.scale.setScalar(ringScale);

    if (this.targetRing.visible) {
      const trs = 0.9 + Math.sin(elapsed * 7.0) * 0.14;
      this.targetRing.scale.setScalar(trs);
    }

    // Optional smooth third-person follow camera
    if (this.followCamera && controls) {
      const desiredTarget = new THREE.Vector3(this.pos.x, this.pos.y + 2.2, this.pos.z);
      const delta = desiredTarget.clone().sub(controls.target).multiplyScalar(Math.min(1, dt * 4.5));
      controls.target.add(delta);
      camera.position.add(delta);
    }

    // Project floating Avatar Badge into 2D overlay
    if (this.badgeEl) {
      const proj = new THREE.Vector3(this.pos.x, this.pos.y + 3.25, this.pos.z).project(camera);
      if (proj.z > 1) {
        this.badgeEl.style.display = 'none';
      } else {
        this.badgeEl.style.display = 'inline-flex';
        this.badgeEl.style.left = `${(proj.x * 0.5 + 0.5) * window.innerWidth}px`;
        this.badgeEl.style.top = `${(-proj.y * 0.5 + 0.5) * window.innerHeight}px`;
      }
    }
  }
}
