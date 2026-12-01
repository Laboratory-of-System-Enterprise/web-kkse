import * as THREE from "three";
import jacketData from "@/lib/jacket-3d-data.json";

interface TorsoRing {
  yPx: number;
  y: number;
  cx: number;
  rx: number;
  rzFront: number;
  rzBack: number;
}

interface ArmRing {
  yPx: number;
  y: number;
  cx: number;
  cz: number;
  rx: number;
  rz: number;
}

const TAU = Math.PI * 2;

/**
 * Superelliptical shaping keeps chest/back panels crisply tailored while curving smoothly around ribs.
 */
function superEllipseFactor(angle: number, exponent = 2.85): number {
  const c = Math.abs(Math.cos(angle));
  const s = Math.abs(Math.sin(angle));
  return Math.pow(Math.pow(c, exponent) + Math.pow(s, exponent), -1 / exponent);
}

/**
 * Builds the 3D closed Torso shell with tailored chest/back panels, V-neck collar cradle, and bottom hem cap.
 */
function buildTorsoGeometry(): THREE.BufferGeometry {
  const rings = jacketData.torsoRings as TorsoRing[];
  const rows = rings.length;
  const cols = 72;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < rows; i++) {
    const r = rings[i];
    const rowFrac = i / (rows - 1);
    const vUv = 0.998 - rowFrac * 0.496;

    const ribTuck =
      rowFrac > 0.25 && rowFrac < 0.85
        ? 1 - 0.045 * Math.sin(((rowFrac - 0.25) / 0.6) * Math.PI)
        : 1;

    // Gentle shoulder corner taper at top rings so set-in arm cap merges flush without a step
    const shoulderCornerRound = i < 5 ? 0.86 + 0.14 * (i / 5) : 1.0;

    for (let j = 0; j <= cols; j++) {
      const uFrac = j / cols;
      const uUv = 0.002 + uFrac * 0.996;
      const theta = -Math.PI * 0.5 + uFrac * TAU;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      const shape = superEllipseFactor(theta, 2.85);
      const sideFactor = Math.abs(sinT) > 0.65 ? shoulderCornerRound : 1.0;
      const x = r.cx + r.rx * ribTuck * sideFactor * sinT * shape;
      const rz = cosT >= 0 ? r.rzFront : r.rzBack;
      const z = rz * cosT * shape;

      // Sculpt neck cradle + clean front V-opening drop under the 3D collar
      let y = r.y;
      if (rowFrac < 0.24 && cosT > 0.0) {
        const frontFocus = Math.max(0, 1 - Math.abs(sinT) / 0.46);
        const depthFade = 1 - rowFrac / 0.24;
        y -= 0.165 * Math.pow(frontFocus, 1.35) * depthFade * Math.min(1, cosT * 1.45);
      }
      // Match shared anatomical shoulder arch cleanly into the set-in sleeve dome
      if (rowFrac < 0.22 && Math.abs(x) > 0.22) {
        const archY = 0.805 - 0.175 * Math.pow((Math.abs(x) - 0.22) / 0.36, 1.35);
        y = Math.min(y, archY);
      }

      positions.push(x, y, z);
      uvs.push(uUv, vUv);
    }
  }

  const stride = cols + 1;
  for (let i = 0; i < rows - 1; i++) {
    for (let j = 0; j < cols; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = (i + 1) * stride + j;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  // Cap top neck cradle with shaded inner collar backing
  const topRing = rings[0];
  const topCenterIdx = positions.length / 3;
  positions.push(topRing.cx, topRing.y - 0.14, -0.02);
  uvs.push(0.84, 0.115);
  for (let j = 0; j < cols; j++) {
    indices.push(j, j + 1, topCenterIdx);
  }

  // Cap bottom waistband underside cleanly
  const botStart = (rows - 1) * stride;
  const botRing = rings[rows - 1];
  const botCenterIdx = positions.length / 3;
  positions.push(botRing.cx, botRing.y + 0.015, 0.0);
  uvs.push(0.85, 0.025);
  for (let j = 0; j < cols; j++) {
    indices.push(botStart + j + 1, botStart + j, botCenterIdx);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds one tubular 3D Sleeve mesh with an anatomically sloped shoulder cap that seats
 * seamlessly under the torso shoulder line (eliminating flat top shelves).
 */
function buildSleeveGeometry(isLeftArm: boolean): THREE.BufferGeometry {
  const rings = (isLeftArm ? jacketData.leftArmRings : jacketData.rightArmRings) as ArmRing[];
  const rows = rings.length;
  const cols = 48;

  const uMin = isLeftArm ? 0.002 : 0.502;
  const uMax = isLeftArm ? 0.498 : 0.998;
  const vTop = 0.497;
  const vBot = 0.144;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const sideSign = isLeftArm ? 1 : -1;

  for (let i = 0; i < rows; i++) {
    const r = rings[i];
    const rowFrac = i / (rows - 1);
    const vUv = vTop - rowFrac * (vTop - vBot);

    // Smooth set-in sleeve shoulder cap dome merging continuously into torso shoulder arch
    const capT = Math.min(1, i / 6);
    const capRadiusScale = 0.72 + 0.28 * Math.sin(capT * Math.PI * 0.5);
    const shoulderTuckX = -sideSign * 0.088 * Math.pow(1 - capT, 1.25);

    for (let j = 0; j <= cols; j++) {
      const uFrac = j / cols;
      const uUv = uMin + uFrac * (uMax - uMin);
      const phi = isLeftArm
        ? -Math.PI * 0.5 + uFrac * TAU
        : Math.PI * 0.5 - uFrac * TAU;

      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const shape = superEllipseFactor(phi, 2.15);

      const isInner = sinP * sideSign < 0;
      const innerFlatten = isInner && rowFrac > 0.16 && rowFrac < 0.88 ? 0.78 : 1.0;

      const x = r.cx + shoulderTuckX + r.rx * capRadiusScale * innerFlatten * sinP * shape;
      const z = r.cz + r.rz * (0.76 + 0.24 * capT) * cosP * shape;

      // Raise top shoulder cap smoothly to kiss the shared anatomical shoulder arch curve
      const rawY = r.y + 0.068 * Math.pow(1 - capT, 1.3);
      const archY = 0.805 - 0.175 * Math.pow(Math.max(0, Math.abs(x) - 0.22) / 0.36, 1.35);
      const y = i < 7 ? Math.min(rawY, archY) : r.y;

      positions.push(x, y, z);
      uvs.push(uUv, vUv);
    }
  }

  const stride = cols + 1;
  for (let i = 0; i < rows - 1; i++) {
    for (let j = 0; j < cols; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = (i + 1) * stride + j;
      const d = c + 1;
      if (isLeftArm) {
        indices.push(a, c, b);
        indices.push(b, c, d);
      } else {
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }
  }

  // Cap shoulder top dome tucked inside torso shoulder ridge
  const topRing = rings[0];
  const topCenterIdx = positions.length / 3;
  positions.push(topRing.cx - sideSign * 0.09, topRing.y - 0.02, topRing.cz);
  uvs.push((uMin + uMax) * 0.5, vTop - 0.01);
  for (let j = 0; j < cols; j++) {
    if (isLeftArm) indices.push(j, j + 1, topCenterIdx);
    else indices.push(j + 1, j, topCenterIdx);
  }

  // Cap cuff opening underside with shaded interior cloth
  const botStart = (rows - 1) * stride;
  const botRing = rings[rows - 1];
  const botCenterIdx = positions.length / 3;
  positions.push(botRing.cx, botRing.y + 0.02, botRing.cz);
  uvs.push(0.84, 0.03);
  for (let j = 0; j < cols; j++) {
    if (isLeftArm) indices.push(botStart + j + 1, botStart + j, botCenterIdx);
    else indices.push(botStart + j, botStart + j + 1, botCenterIdx);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the 3D sculpted Deep Wine work-jacket Collar: seated snugly around the neckline
 * with diagonal folded lapels sweeping forward toward the zipper top.
 */
function buildCollarGeometry(): THREE.BufferGeometry {
  const cols = 72;
  const profileCount = 5;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // Alpha = 0 is Front Center (+Z), +pi/2 Left Neck (+X), pi Back Neck (-Z), 3pi/2 Right Neck (-X)
  const startAlpha = 0.005 * Math.PI;
  const endAlpha = 1.995 * Math.PI;

  for (let j = 0; j <= cols; j++) {
    const tCol = j / cols;
    const alpha = startAlpha + tCol * (endAlpha - startAlpha);
    const sinA = Math.sin(alpha);
    const cosA = Math.cos(alpha);
    const frontness = Math.max(0, cosA);
    const backness = Math.max(0, -cosA);
    const absSin = Math.abs(sinA);

    // Sharp pointed front lapel blades peaking cleanly near alpha ~ +-38 deg
    const distFromCenter = alpha <= Math.PI ? alpha : TAU - alpha;
    const lapelTip = Math.exp(-Math.pow(distFromCenter - 0.66, 2) / 0.14);

    // Seated snugly onto torso neck ring with clean front chest Z clearance
    const baseRx = 0.21;
    const baseRz = 0.165;
    const baseY = 0.775 - 0.125 * Math.pow(frontness, 1.15) + 0.015 * backness;
    const bx = baseRx * sinA;
    const bz = baseRz * cosA - 0.012;

    // Collar crest arches cleanly above neckline (y=0.915 back -> y=0.755 front V-notch)
    const crestY = 0.915 - 0.16 * Math.pow(frontness, 1.25) + 0.012 * backness;
    const crestFlareX = bx * (1.1 + 0.08 * frontness);
    const crestFlareZ = Math.max(bz * 1.08 + 0.012 * cosA, frontness > 0.15 ? 0.19 * frontness + 0.02 : -9);

    // Turned-down outer collar blades clear chest rzFront (+0.206) cleanly with +0.23..0.248 Z clearance
    const frontZipSweep = Math.max(0, (cosA - 0.78) / 0.22);
    const skirtDrop =
      0.135 + 0.15 * lapelTip * frontness - 0.03 * frontZipSweep;
    const outerX = bx * (1.34 + 0.28 * absSin * frontness + 0.08 * backness);
    const zChestClear = frontness > 0.12 ? 0.215 * frontness + 0.035 : -9;
    const outerZ = Math.max(
      bz * (1.24 + 0.22 * frontness) - 0.025 * backness,
      zChestClear,
    );
    const outerY = crestY - skirtDrop;

    const ringPts: [number, number, number, number][] = [
      [bx * 0.94, baseY - 0.04, bz * 0.92, 0.125],
      [bx * 1.01, crestY - 0.008, Math.max(bz * 0.98, frontness > 0.18 ? 0.175 * frontness : -9), 0.105],
      [crestFlareX, crestY + 0.016, crestFlareZ, 0.075],
      [outerX, outerY, outerZ, 0.022],
      [outerX * 0.93, outerY + 0.015, outerZ * 0.94, 0.012],
    ];

    const uUv = 0.02 + tCol * 0.64;
    for (let k = 0; k < profileCount; k++) {
      const [px, py, pz, vUv] = ringPts[k];
      positions.push(px, py, pz);
      uvs.push(uUv, vUv);
    }
  }

  for (let j = 0; j < cols; j++) {
    for (let k = 0; k < profileCount - 1; k++) {
      const a = j * profileCount + k;
      const b = a + 1;
      const c = (j + 1) * profileCount + k;
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const capFrontEnd = (colIdx: number, reverse: boolean) => {
    const base = colIdx * profileCount;
    const tri = reverse
      ? [
          [base + 0, base + 2, base + 1],
          [base + 0, base + 3, base + 2],
          [base + 0, base + 4, base + 3],
        ]
      : [
          [base + 0, base + 1, base + 2],
          [base + 0, base + 2, base + 3],
          [base + 0, base + 3, base + 4],
        ];
    for (const t of tri) indices.push(t[0], t[1], t[2]);
  };
  capFrontEnd(0, false);
  capFrontEnd(cols, true);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the complete Three.js Group for the Lab Jacket (Torso + Left Sleeve + Right Sleeve + 3D Collar).
 */
export function createLabJacketAssembly(
  onTexturesReady?: () => void,
): { group: THREE.Group; dispose: () => void } {
  const group = new THREE.Group();
  const geometries = [
    buildTorsoGeometry(),
    buildSleeveGeometry(true),
    buildSleeveGeometry(false),
    buildCollarGeometry(),
  ];

  const loader = new THREE.TextureLoader();
  let loadedCount = 0;
  const markLoaded = () => {
    loadedCount += 1;
    if (loadedCount >= 2 && onTexturesReady) onTexturesReady();
  };

  const colorMap = loader.load("/images/jacket-uv-atlas.png", markLoaded);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;
  colorMap.wrapS = THREE.ClampToEdgeWrapping;
  colorMap.wrapT = THREE.ClampToEdgeWrapping;

  const bumpMap = loader.load("/images/jacket-bump-atlas.png", markLoaded);
  bumpMap.anisotropy = 4;

  const fabricMat = new THREE.MeshStandardMaterial({
    map: colorMap,
    bumpMap,
    bumpScale: 0.011,
    roughness: 0.84,
    metalness: 0.03,
    side: THREE.DoubleSide,
  });

  const collarMat = new THREE.MeshStandardMaterial({
    map: colorMap,
    bumpMap,
    bumpScale: 0.013,
    roughness: 0.76,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });

  const torsoMesh = new THREE.Mesh(geometries[0], fabricMat);
  const leftArmMesh = new THREE.Mesh(geometries[1], fabricMat);
  const rightArmMesh = new THREE.Mesh(geometries[2], fabricMat);
  const collarMesh = new THREE.Mesh(geometries[3], collarMat);

  torsoMesh.name = "torso";
  leftArmMesh.name = "left-sleeve";
  rightArmMesh.name = "right-sleeve";
  collarMesh.name = "collar";

  group.add(torsoMesh, leftArmMesh, rightArmMesh, collarMesh);
  group.position.set(0, -0.02, 0);

  return {
    group,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      fabricMat.dispose();
      collarMat.dispose();
      colorMap.dispose();
      bumpMap.dispose();
    },
  };
}
