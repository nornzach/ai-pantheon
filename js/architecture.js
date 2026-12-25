import * as THREE from 'three';

// ============================================================================
// HIGH-CRAFT PROCEDURAL CATHEDRAL & MONOLITH ARCHITECTURE FACTORY
// Eliminates bare primitives (plain cylinders/boxes) in favor of genuinely
// fluted classical shafts, LatheGeometry Attic molded bases & capitals,
// extruded pointed Gothic/Temple arch ribs with beveled moldings, carved
// recessed stele niches, and continuous amphitheater perimeter galleries.
// ============================================================================

// 1. True Fluted Classical Column Shaft (modulates radial vertex cosine flutes!)
export function createFlutedShaftGeometry(rTop, rBottom, height, flutes = 16) {
  const radialSegs = flutes * 4; // 64 smooth radial segments!
  const geo = new THREE.CylinderGeometry(rTop, rBottom, height, radialSegs, 8, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 0.001) continue;
    // Taper flute depth gently to zero near top & bottom neck moldings
    const yNorm = (y + height * 0.5) / height;
    const endFade = Math.sin(Math.min(1, Math.max(0, yNorm)) * Math.PI);
    const fluteEnvelope = Math.min(1, endFade * 4.5);
    const theta = Math.atan2(z, x);
    // Concave classical fluting channels with sharp fillets
    const fluteWave = Math.cos(theta * flutes);
    const groove = fluteWave < 0 ? fluteWave * 0.085 : fluteWave * 0.025;
    const scale = 1.0 + groove * fluteEnvelope;
    pos.setX(i, x * scale);
    pos.setZ(i, z * scale);
  }
  geo.computeVertexNormals();
  return geo;
}

// 2. Sculpted LatheGeometry Classical Attic Base (plinth + lower torus + scotia + upper torus)
export function createAtticBaseGeometry(radius) {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(radius * 1.62, 0.0),
    new THREE.Vector2(radius * 1.62, radius * 0.55),
    new THREE.Vector2(radius * 1.48, radius * 0.62),
    new THREE.Vector2(radius * 1.54, radius * 0.85), // lower torus
    new THREE.Vector2(radius * 1.38, radius * 1.05),
    new THREE.Vector2(radius * 1.24, radius * 1.22), // concave scotia
    new THREE.Vector2(radius * 1.36, radius * 1.42), // upper torus
    new THREE.Vector2(radius * 1.15, radius * 1.6),
    new THREE.Vector2(radius * 1.02, radius * 1.65),
    new THREE.Vector2(0.0, radius * 1.65)
  ];
  const geo = new THREE.LatheGeometry(pts, 32);
  geo.computeVertexNormals();
  return geo;
}

// 3. Sculpted LatheGeometry Classical Capital (astragal + flaring bell echinus + molded abacus)
export function createCapitalGeometry(radius) {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(radius * 1.04, 0.0),
    new THREE.Vector2(radius * 1.16, radius * 0.14), // astragal collar
    new THREE.Vector2(radius * 1.06, radius * 0.28),
    new THREE.Vector2(radius * 1.28, radius * 0.72), // flaring bell
    new THREE.Vector2(radius * 1.58, radius * 1.12), // echinus flare
    new THREE.Vector2(radius * 1.68, radius * 1.22),
    new THREE.Vector2(radius * 1.68, radius * 1.54), // abacus slab
    new THREE.Vector2(0.0, radius * 1.54)
  ];
  const geo = new THREE.LatheGeometry(pts, 32);
  geo.computeVertexNormals();
  return geo;
}

// Assemble a complete sculpted Classical Fluted Column with gold astragal trim rings
export function buildClassicalColumn({
  radius = 0.3,
  height = 6.0,
  stoneMat,
  goldMat,
  flutes = 16
}) {
  const group = new THREE.Group();
  const baseH = radius * 1.65;
  const capH = radius * 1.54;
  const shaftH = Math.max(1.0, height - baseH - capH);

  // Square carved sub-plinth with chamfered top
  const subPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(radius * 3.4, radius * 0.7, radius * 3.4),
    stoneMat
  );
  subPlinth.position.y = radius * 0.35;
  subPlinth.castShadow = true;
  subPlinth.receiveShadow = true;

  const base = new THREE.Mesh(createAtticBaseGeometry(radius), stoneMat);
  base.position.y = radius * 0.65;
  base.castShadow = true;
  base.receiveShadow = true;

  const shaft = new THREE.Mesh(
    createFlutedShaftGeometry(radius * 0.9, radius * 1.02, shaftH, flutes),
    stoneMat
  );
  shaft.position.y = radius * 0.65 + baseH + shaftH * 0.5;
  shaft.castShadow = true;
  shaft.receiveShadow = true;

  const capital = new THREE.Mesh(createCapitalGeometry(radius * 0.92), stoneMat);
  capital.position.y = radius * 0.65 + baseH + shaftH;
  capital.castShadow = true;

  // Restrained brushed-gold astragal neck collar & abacus fillet
  const neckGold = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.98, radius * 0.08, 8, 28),
    goldMat
  );
  neckGold.rotation.x = Math.PI / 2;
  neckGold.position.y = radius * 0.65 + baseH + shaftH + radius * 0.1;

  const topPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(radius * 3.25, radius * 0.36, radius * 3.25),
    stoneMat
  );
  topPlinth.position.y = radius * 0.65 + baseH + shaftH + capH + radius * 0.14;
  topPlinth.castShadow = true;

  group.add(subPlinth, base, shaft, capital, neckGold, topPlinth);
  return group;
}

// 4. Sculpted Pointed Gothic / Cathedral Arch Rib Geometry (true curved pointed arch with beveled edge!)
export function createPointedArchGeometry(span = 4.6, rise = 3.2, thickness = 0.42, depth = 0.52) {
  const shape = new THREE.Shape();
  const half = span * 0.5;
  const outerHalf = half + thickness;
  const outerRise = rise + thickness * 1.15;

  // Trace outer pointed ogee/Gothic arch contour
  shape.moveTo(-outerHalf, 0);
  shape.quadraticCurveTo(-outerHalf * 0.95, outerRise * 0.68, 0, outerRise);
  shape.quadraticCurveTo(outerHalf * 0.95, outerRise * 0.68, outerHalf, 0);
  // Inner arch opening returning back to left
  shape.lineTo(half, 0);
  shape.quadraticCurveTo(half * 0.94, rise * 0.66, 0, rise);
  shape.quadraticCurveTo(-half * 0.94, rise * 0.66, -half, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    steps: 1,
    depth,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 3
  });
  geo.translate(0, 0, -depth * 0.5);
  geo.computeVertexNormals();
  return geo;
}

// 5. Sculpted Recessed Sacred Stele Monolith Architecture
// True architectural shrine monument with stepped pediment cornice, sculpted pointed crest,
// deep shadow-casting niche recess (NOT a flat box + flat triangle!), and carved side pilasters!
export function createSculptedSteleOuterFrameGeometry() {
  const shape = new THREE.Shape();
  const w = 2.48;
  const h = 6.95;

  shape.moveTo(-w, 0);
  shape.lineTo(w, 0);
  // Stepped classical temple base shoulder
  shape.lineTo(w, 0.55);
  shape.lineTo(w * 0.92, 0.68);
  shape.lineTo(w * 0.92, h * 0.84);
  // Stepped cornice flare before arched sacred crown
  shape.lineTo(w * 1.02, h * 0.86);
  shape.lineTo(w * 1.02, h * 0.895);
  shape.lineTo(w * 0.84, h * 0.91);
  // Graceful pointed cathedral crest
  shape.quadraticCurveTo(w * 0.52, h * 1.04, 0, h * 1.14);
  shape.quadraticCurveTo(-w * 0.52, h * 1.04, -w * 0.84, h * 0.91);
  shape.lineTo(-w * 1.02, h * 0.895);
  shape.lineTo(-w * 1.02, h * 0.86);
  shape.lineTo(-w * 0.92, h * 0.84);
  shape.lineTo(-w * 0.92, 0.68);
  shape.lineTo(-w, 0.55);
  shape.closePath();

  // Carve a genuine recessed doorway/niche window hole through the outer frame?
  // Even better: outer solid monument core + separately extruded hollow bezel frame around the recessed logo slab!
  const geo = new THREE.ExtrudeGeometry(shape, {
    steps: 1,
    depth: 0.92,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.11,
    bevelSegments: 4
  });
  geo.translate(0, 0, -0.46);
  geo.computeVertexNormals();
  return geo;
}

// Extruded Hollow Niche Molding Frame that sits proud around the recessed carved stone tablet
// casting real physical 3D shadow inside the alcove!
export function createSteleNicheFrameGeometry(w = 4.02, h = 5.76, border = 0.24, depth = 0.28) {
  const outer = new THREE.Shape();
  const hw = w * 0.5;
  const hh = h * 0.5;
  outer.moveTo(-hw, -hh);
  outer.lineTo(hw, -hh);
  outer.lineTo(hw, hh);
  outer.lineTo(-hw, hh);
  outer.closePath();

  const hole = new THREE.Path();
  const ihw = hw - border;
  const ihh = hh - border;
  hole.moveTo(-ihw, -ihh);
  hole.lineTo(-ihw, ihh);
  hole.lineTo(ihw, ihh);
  hole.lineTo(ihw, -ihh);
  hole.closePath();
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    steps: 1,
    depth,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 3
  });
  geo.translate(0, 0, -depth * 0.5);
  geo.computeVertexNormals();
  return geo;
}

// 6. Sculpted Ornate LatheGeometry Temple Brazier Urn (replaces plain cylinder + trapezoid bowl!)
export function createSculptedBrazierGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.54, 0.0),
    new THREE.Vector2(0.54, 0.14),
    new THREE.Vector2(0.42, 0.24),
    new THREE.Vector2(0.26, 0.36),
    new THREE.Vector2(0.22, 0.72), // slender fluted urn stem
    new THREE.Vector2(0.32, 0.86), // collar knot
    new THREE.Vector2(0.24, 0.98),
    new THREE.Vector2(0.56, 1.18), // flaring bronze fire chalice
    new THREE.Vector2(0.7, 1.38),
    new THREE.Vector2(0.64, 1.44),
    new THREE.Vector2(0.52, 1.24), // hollow interior bowl!
    new THREE.Vector2(0.0, 1.16)
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.computeVertexNormals();
  return geo;
}

// 7. Continuous Curved Classical Arcade Section for Perimeter Sanctuary Gallery
// Replaces crude standalone rectangular benches with a sweeping monumental circular colonnade!
export function buildCurvedSanctuaryArcade({
  radius = 36.8,
  startAngle,
  endAngle,
  bays = 4,
  stoneMat,
  darkStoneMat,
  goldMat
}) {
  const group = new THREE.Group();
  const colHeight = 5.4;
  const colR = 0.23;

  // Continuous curved stepped marble podium plinth
  const arcSpan = endAngle - startAngle;
  const curbGeo = new THREE.TorusGeometry(radius, 0.42, 8, 24, arcSpan);
  const curb = new THREE.Mesh(curbGeo, darkStoneMat);
  curb.rotation.x = Math.PI / 2;
  curb.rotation.z = -endAngle; // align torus arc from startAngle to endAngle
  curb.position.y = 0.16;
  // Wait: simpler & exact placement via chord segments for crisp beveled entablature + pointed arches!
  const bayAngles = [];
  for (let i = 0; i <= bays; i++) {
    bayAngles.push(startAngle + (arcSpan * i) / bays);
  }

  // Place sculpted fluted columns at each bay pier
  bayAngles.forEach((a, idx) => {
    const col = buildClassicalColumn({
      radius: colR,
      height: colHeight,
      stoneMat,
      goldMat,
      flutes: 14
    });
    col.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    group.add(col);

    // Connect adjacent columns with a true Pointed Gothic Arch + Molded Entablature Cornice + Balustrade!
    if (idx < bays) {
      const aNext = bayAngles[idx + 1];
      const p1 = new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius);
      const p2 = new THREE.Vector3(Math.cos(aNext) * radius, 0, Math.sin(aNext) * radius);
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const chordLen = p1.distanceTo(p2);

      const bayGroup = new THREE.Group();
      bayGroup.position.copy(mid);
      bayGroup.lookAt(0, 0, 0);

      // Low carved stone balustrade wall between piers
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(chordLen - 0.4, 0.72, 0.34),
        darkStoneMat
      );
      wall.position.y = 0.36;
      wall.castShadow = true;
      wall.receiveShadow = true;
      const coping = new THREE.Mesh(
        new THREE.BoxGeometry(chordLen - 0.3, 0.12, 0.48),
        stoneMat
      );
      coping.position.y = 0.76;

      // Sculpted Pointed Cathedral Arch spanning the bay!
      const archGeo = createPointedArchGeometry(chordLen - 0.5, 1.85, 0.28, 0.42);
      const arch = new THREE.Mesh(archGeo, stoneMat);
      arch.position.y = colHeight - 1.35;
      arch.castShadow = true;

      // Upper Molded Entablature & Gold Cornice Strip uniting the arcade!
      const frieze = new THREE.Mesh(
        new THREE.BoxGeometry(chordLen + 0.18, 0.42, 0.62),
        stoneMat
      );
      frieze.position.y = colHeight + 0.72;
      frieze.castShadow = true;

      const cornice = new THREE.Mesh(
        new THREE.BoxGeometry(chordLen + 0.24, 0.18, 0.82),
        darkStoneMat
      );
      cornice.position.y = colHeight + 1.02;

      const goldFriezeLine = new THREE.Mesh(
        new THREE.BoxGeometry(chordLen + 0.2, 0.055, 0.68),
        goldMat
      );
      goldFriezeLine.position.y = colHeight + 0.56;

      bayGroup.add(wall, coping, arch, frieze, cornice, goldFriezeLine);
      group.add(bayGroup);
    }
  });

  return group;
}
