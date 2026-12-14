import type * as ThreeNamespace from 'three';
import { buildSurfaceNetsGeometry } from './surfaceNets';

export interface ProceduralSkullResult {
  group: ThreeNamespace.Group;
  eyeMaterials: ThreeNamespace.MeshStandardMaterial[];
  textures: ThreeNamespace.Texture[];
  mandibleGroup?: ThreeNamespace.Group;
}

// Smooth minimum (polynomial smin) for organic anatomical bone fusion
function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

// Smooth maximum for clean recessed cavities (orbits, nasal aperture, temples)
function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function sdEllipsoid(
  px: number,
  py: number,
  pz: number,
  rx: number,
  ry: number,
  rz: number
): number {
  const k0x = px / rx;
  const k0y = py / ry;
  const k0z = pz / rz;
  const k0 = Math.hypot(k0x, k0y, k0z);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);

  const k1x = px / (rx * rx);
  const k1y = py / (ry * ry);
  const k1z = pz / (rz * rz);
  const k1 = Math.hypot(k1x, k1y, k1z);
  return (k0 * (k0 - 1)) / k1;
}

function sdCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const pax = px - ax;
  const pay = py - ay;
  const paz = pz - az;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const baDot = bax * bax + bay * bay + baz * baz;
  const t = Math.min(Math.max((pax * bax + pay * bay + paz * baz) / baDot, 0), 1);
  return Math.hypot(pax - bax * t, pay - bay * t, paz - baz * t) - r;
}

// Deterministic 3D trigonometric trabecular bone / crack noise
function boneSurfaceNoise(x: number, y: number, z: number): number {
  const n1 = Math.sin(x * 7.3 + Math.cos(z * 5.9)) * Math.cos(y * 6.7 + Math.sin(x * 4.3));
  const n2 = Math.sin(x * 16.1 + y * 13.7) * Math.cos(z * 15.3 - x * 11.2);
  const n3 = Math.sin((x + y) * 29.0) * Math.cos((y - z) * 26.5);
  return 0.5 + 0.25 * n1 + 0.16 * n2 + 0.09 * n3;
}

// Cranial SDF (Neurocranium + Brow + Zygomatic Cheekbones + Arches + Carved Orbits & Nose)
function evalCraniumSdf(x: number, y: number, z: number): number {
  const ax = Math.abs(x);

  // 1. Cranial Vault (tapering slightly toward brow, full parietal sides)
  const parietalSpread = 1 + 0.08 * Math.exp(-Math.pow((y - 0.34) / 0.28, 2));
  const foreheadTaper = y > 0.4 ? Math.max(0.85, 1 - (y - 0.4) * 0.24) : 1;
  const vault = sdEllipsoid(
    x / (parietalSpread * foreheadTaper),
    y - 0.36,
    z + 0.19,
    0.74,
    0.66,
    0.88
  );

  // 2. Frontal Slope connecting vault smoothly to supraorbital brow
  const frontal = sdEllipsoid(x / foreheadTaper, y - 0.33, z - 0.3, 0.62, 0.42, 0.44);
  let d = smin(vault, frontal, 0.22);

  // 3. Occipital Neck Shelf at back base
  const occiput = sdEllipsoid(x, y + 0.08, z + 0.34, 0.56, 0.42, 0.54);
  d = smin(d, occiput, 0.16);

  // 4. Heavy Supraorbital Brow Ridge (arched over eye orbits)
  const browArchY = 0.205 - Math.pow(Math.max(0, ax - 0.18), 1.5) * 0.16;
  const brow = sdCapsule(ax, y, z, 0.05, 0.195, 0.72, 0.47, browArchY, 0.59, 0.115);
  d = smin(d, brow, 0.11);

  // Glabella (bony bridge between eyebrows)
  const glabella = sdEllipsoid(x, y - 0.17, z - 0.69, 0.13, 0.11, 0.13);
  d = smin(d, glabella, 0.08);

  // 5. Midface Maxilla Block
  const maxilla = sdEllipsoid(x, y + 0.17, z - 0.34, 0.46, 0.31, 0.44);
  d = smin(d, maxilla, 0.16);

  // 6. Nasal Bridge Ridge (prominent bone spine between orbits)
  const nasalBridge = sdCapsule(x, y, z, 0, 0.18, 0.72, 0, -0.02, 0.81, 0.085);
  d = smin(d, nasalBridge, 0.075);

  // 7. Prominent Zygomatic Cheekbones + Sweeping Temporal Arches
  const cheek = sdCapsule(ax, y, z, 0.36, -0.14, 0.63, 0.61, -0.09, 0.41, 0.145);
  d = smin(d, cheek, 0.12);

  const zygArch = sdCapsule(ax, y, z, 0.61, -0.09, 0.41, 0.65, -0.03, -0.12, 0.068);
  d = smin(d, zygArch, 0.075);

  // 8. Upper Alveolar Dental Arch (curved bone socket ridge above upper teeth)
  const archAngle = Math.atan2(x, z - 0.36);
  const archClamp = Math.min(Math.max(archAngle, -1.25), 1.25);
  const archTargetX = Math.sin(archClamp) * 0.34;
  const archTargetZ = 0.36 + Math.cos(archClamp) * 0.37;
  const alveolarRidge =
    Math.hypot(x - archTargetX, (y + 0.36) * 1.15, z - archTargetZ) - 0.092;
  d = smin(d, alveolarRidge, 0.085);

  // --- CARVED ANATOMICAL CAVITIES ---

  // A. Deep Sunken Temporal Fossae (critical sunken temples behind brow ridges)
  const templeCut = sdEllipsoid(ax - 0.73, y - 0.16, z - 0.16, 0.25, 0.28, 0.35);
  d = smax(d, -templeCut, 0.11);

  // B. Sub-Zygomatic Cheek Hollows (creates dramatic dark hollow under cheekbones & open arch)
  const subZygCut = sdEllipsoid(ax - 0.58, y + 0.29, z - 0.22, 0.28, 0.21, 0.36);
  d = smax(d, -subZygCut, 0.09);

  // Open tunnel behind zygomatic arch
  const archTunnel = sdCapsule(ax, y, z, 0.48, -0.08, 0.36, 0.52, 0.05, -0.08, 0.12);
  d = smax(d, -archTunnel, 0.045);

  // C. Two Deep Human Eye Sockets (slanted rounded-square orbital apertures)
  const ex = ax - 0.295;
  const ey = y - 0.025;
  // Tilt orbit outward & downward ~10 deg
  const rotCos = 0.985;
  const rotSin = 0.174;
  const ox = ex * rotCos + ey * rotSin;
  const oy = -ex * rotSin + ey * rotCos;
  const depthFactor = Math.min(Math.max((0.76 - z) / 0.52, 0), 1);
  const taper = 1 - depthFactor * 0.42;
  const halfW = 0.178 * taper;
  const halfH = 0.148 * taper;
  const cornerR = 0.055 * taper;
  const qx = Math.max(Math.abs(ox) - (halfW - cornerR), 0);
  const qy = Math.max(Math.abs(oy) - (halfH - cornerR), 0);
  const orbit2D = Math.hypot(qx, qy) - cornerR;
  const orbitZ = Math.max(0.25 - z, z - 1.15);
  const orbitCut = Math.max(orbit2D, orbitZ);
  d = smax(d, -orbitCut, 0.045);

  // D. Piriform Nasal Cavity (classic inverted-teardrop skeletal nose aperture)
  const nyNorm = Math.min(Math.max((-0.02 - y) / 0.27, 0), 1);
  const noseHalfW = 0.042 + 0.105 * Math.pow(nyNorm, 0.85);
  const noseDepthScale = Math.min(Math.max((0.82 - z) / 0.48, 0), 1);
  const noseProfile =
    Math.hypot(x / (noseHalfW * (1 - noseDepthScale * 0.32)), (y + 0.165) / 0.145) - 1;
  const noseDist2D = noseProfile * 0.085;
  const noseZ = Math.max(0.32 - z, z - 1.1);
  const noseCut = Math.max(noseDist2D, noseZ);
  d = smax(d, -noseCut, 0.028);

  // E. Oral Palate Hollow (under upper teeth arch so mouth cavity is deep & dark)
  const palateCut = sdEllipsoid(x, y + 0.45, z - 0.36, 0.26, 0.14, 0.34);
  d = smax(d, -palateCut, 0.04);

  // Skip fine cavities/sutures/micro-noise when far from the zero-isosurface
  if (Math.abs(d) > 0.16) {
    return d;
  }

  // F. Infraorbital Foramina (twin signature nerve pits under eyes) & Supraorbital notches
  const infraForamen = Math.hypot(ax - 0.25, y + 0.135, z - 0.69) - 0.026;
  d = smax(d, -infraForamen, 0.014);

  const supraNotch = Math.hypot(ax - 0.2, y - 0.165, z - 0.72) - 0.024;
  d = smax(d, -supraNotch, 0.012);

  // G. Cranial Suture Micro-Grooves (Coronal & Sagittal hairline jagged sutures)
  if (y > 0.12) {
    const coronalZ = 0.04 + Math.sin(x * 26.0) * 0.014 + Math.cos(y * 19.0) * 0.008;
    const distCoronal = Math.abs(z - coronalZ);
    if (distCoronal < 0.025) {
      d += 0.012 * Math.exp(-Math.pow(distCoronal / 0.008, 2));
    }
    if (z < 0.25 && z > -0.65) {
      const sagX = Math.sin(z * 28.0) * 0.012;
      const distSag = Math.abs(x - sagX);
      if (distSag < 0.025) {
        d += 0.011 * Math.exp(-Math.pow(distSag / 0.008, 2));
      }
    }
  }

  // Subtle organic bone irregularity
  const microWave = (boneSurfaceNoise(x * 1.4, y * 1.4, z * 1.4) - 0.5) * 0.016;
  return d + microWave;
}

// Articulated Mandible (Lower Jawbone) SDF
function evalMandibleSdf(x: number, y: number, z: number): number {
  const ax = Math.abs(x);

  // Horseshoe body sweeping from chin (0, -0.71, 0.68) back to gonial jaw angle (Â±0.50, -0.53, 0.02)
  const t = Math.min(Math.max(ax / 0.51, 0), 1);
  const bodyX = t * 0.51;
  const bodyY = -0.7 + t * t * 0.16;
  const bodyZ = 0.67 - Math.pow(t, 1.55) * 0.65;

  const thickness = 0.092 - t * 0.016;
  let d = Math.hypot((x - Math.sign(x || 1) * bodyX) * 1.15, (y - bodyY) * 0.86, z - bodyZ) - thickness;

  // Sculpted Square Mental Protuberance (Chin)
  const chin = sdEllipsoid(x, y + 0.745, z - 0.665, 0.19, 0.105, 0.115);
  d = smin(d, chin, 0.065);

  // Twin Mental Tubercles (makes front chin square & anatomical)
  const chinTubercle = sdCapsule(ax, y, z, 0.06, -0.77, 0.69, 0.14, -0.74, 0.67, 0.055);
  d = smin(d, chinTubercle, 0.05);

  // Ascending Mandibular Rami (jaw arms rising into temples behind cheekbones)
  const ramus = sdCapsule(ax, y, z, 0.5, -0.53, 0.02, 0.57, -0.05, -0.1, 0.075);
  // Flatten rami laterally for crisp bone blade look
  const ramusFlat = ramus + Math.max(0, (ax - 0.55) * 0.35);
  d = smin(d, ramusFlat, 0.065);

  // Coronoid process tip
  const coronoid = sdCapsule(ax, y, z, 0.53, -0.22, 0.04, 0.53, -0.06, 0.14, 0.042);
  d = smin(d, coronoid, 0.04);

  // Twin Mental Foramina (signature dark chin holes)
  const mentalPit = Math.hypot(ax - 0.215, y + 0.715, z - 0.59) - 0.024;
  d = smax(d, -mentalPit, 0.012);

  // Hollow sub-lingual mouth interior
  const tongueCut = sdEllipsoid(x, y + 0.52, z - 0.34, 0.24, 0.19, 0.36);
  d = smax(d, -tongueCut, 0.035);

  return d + (boneSurfaceNoise(x * 1.6, y * 1.6, z * 1.6) - 0.5) * 0.01;
}

function createBoneMicroTexture(THREE: typeof ThreeNamespace): ThreeNamespace.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#848484';
    ctx.fillRect(0, 0, size, size);

    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Mottled weathered bone patches
    for (let i = 0; i < 420; i++) {
      const gx = rand() * size;
      const gy = rand() * size;
      const gr = 14 + rand() * 38;
      const shade = Math.floor(85 + rand() * 88);
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
      grad.addColorStop(0, `rgba(${shade}, ${shade}, ${shade}, 0.22)`);
      grad.addColorStop(1, 'rgba(130, 130, 130, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Trabecular micro-pores & dark cranial pitting
    for (let i = 0; i < 9500; i++) {
      const px = rand() * size;
      const py = rand() * size;
      const pr = 0.5 + rand() * 1.5;
      const dark = rand() < 0.62;
      ctx.fillStyle = dark
        ? `rgba(28, 28, 28, ${0.18 + rand() * 0.35})`
        : `rgba(210, 210, 210, ${0.12 + rand() * 0.2})`;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Jagged hairline bone fractures
    for (let f = 0; f < 42; f++) {
      let fx = rand() * size;
      let fy = rand() * size;
      ctx.strokeStyle = `rgba(22, 22, 22, ${0.22 + rand() * 0.26})`;
      ctx.lineWidth = 0.6 + rand() * 0.8;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      const segs = 5 + Math.floor(rand() * 7);
      for (let s = 0; s < segs; s++) {
        fx += (rand() - 0.5) * 26;
        fy += (rand() - 0.5) * 26;
        ctx.lineTo(fx, fy);
      }
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.needsUpdate = true;
  return texture;
}

function createSoftHaloTexture(THREE: typeof ThreeNamespace): ThreeNamespace.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 42, 54, 1)');
    grad.addColorStop(0.28, 'rgba(196, 18, 28, 0.72)');
    grad.addColorStop(0.62, 'rgba(92, 6, 11, 0.24)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildAnatomicalDentalRow(
  THREE: typeof ThreeNamespace,
  isUpper: boolean,
  material: ThreeNamespace.Material
): ThreeNamespace.Group {
  const rowGroup = new THREE.Group();

  // Anatomical sculpted tooth crown & root collar via LatheGeometry
  const points = [
    new THREE.Vector2(0.0, -0.055),
    new THREE.Vector2(0.021, -0.048),
    new THREE.Vector2(0.028, -0.015),
    new THREE.Vector2(0.032, 0.025),
    new THREE.Vector2(0.028, 0.055),
    new THREE.Vector2(0.015, 0.068),
    new THREE.Vector2(0.0, 0.071),
  ];
  const baseToothGeo = new THREE.LatheGeometry(points, 10);

  // Vertex-shade tooth root abyssal black -> crown aged smoked bone (high contrast chiaroscuro)
  const posAttr = baseToothGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  for (let i = 0; i < posAttr.count; i++) {
    const py = posAttr.getY(i);
    const t = Math.min(Math.max((py + 0.055) / 0.126, 0), 1);
    const rootDark = 0.012;
    const crownBone = 0.34;
    const lum = rootDark + (crownBone - rootDark) * Math.pow(t, 0.96);
    colors[i * 3] = lum * 1.02;
    colors[i * 3 + 1] = lum * 0.96;
    colors[i * 3 + 2] = lum * 0.9;
  }
  baseToothGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const count = 12;
  for (let i = 0; i < count; i++) {
    const frac = i / (count - 1) - 0.5;
    const angle = frac * Math.PI * 0.88;
    const radiusX = isUpper ? 0.325 : 0.295;
    const radiusZ = isUpper ? 0.355 : 0.325;
    const centerZ = isUpper ? 0.37 : 0.36;

    const tx = Math.sin(angle) * radiusX;
    const tz = centerZ + Math.cos(angle) * radiusZ;

    // Anatomical tooth scale differences: wider central incisors, sharper canines, broader molars
    const distFromCenter = Math.abs(frac) * (count - 1);
    let sx = 0.88;
    let sy = 1.0;
    let sz = 0.84;

    if (distFromCenter < 1.1) {
      sx = isUpper ? 1.14 : 0.84;
      sy = isUpper ? 1.12 : 0.96;
      sz = 0.72;
    } else if (distFromCenter < 2.1) {
      sx = isUpper ? 0.9 : 0.82;
      sy = 0.98;
      sz = 0.72;
    } else if (distFromCenter < 3.1) {
      sx = 0.94;
      sy = 1.24;
      sz = 0.88;
    } else {
      sx = 1.15;
      sy = 0.88;
      sz = 1.15;
    }

    const tooth = new THREE.Mesh(baseToothGeo, material);
    tooth.position.set(tx, isUpper ? -0.445 : -0.585, tz);
    tooth.rotation.y = angle;
    tooth.rotation.x = isUpper ? Math.PI - 0.06 : 0.08;
    const microTilt = Math.sin(i * 4.7 + (isUpper ? 1 : 3)) * 0.045;
    tooth.rotation.z = microTilt;
    tooth.scale.set(sx, sy, sz);
    rowGroup.add(tooth);
  }

  return rowGroup;
}

export function buildProceduralSkull(THREE: typeof ThreeNamespace): ProceduralSkullResult {
  const root = new THREE.Group();
  root.name = 'ORION_REALISTIC_SDF_SKULL';

  const boneTexture = createBoneMicroTexture(THREE);
  const haloTexture = createSoftHaloTexture(THREE);

  // Dark weathered bone/obsidian material: metalness 0.4, roughness 0.5
  const skullMaterial = new THREE.MeshStandardMaterial({
    vertexColors: true,
    color: 0xffffff,
    metalness: 0.4,
    roughness: 0.5,
    bumpMap: boneTexture,
    bumpScale: 0.032,
    roughnessMap: boneTexture,
    envMapIntensity: 0.76,
  });

  const teethMaterial = new THREE.MeshStandardMaterial({
    vertexColors: true,
    color: 0xffffff,
    metalness: 0.4,
    roughness: 0.5,
    bumpMap: boneTexture,
    bumpScale: 0.015,
    envMapIntensity: 0.68,
  });

  const deepCavityMat = new THREE.MeshStandardMaterial({
    color: 0x010102,
    metalness: 0.1,
    roughness: 0.98,
  });

  // High-contrast charred obsidian & dark bone cavity shader
  const shadeSkullVertex = (
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    outRgb: [number, number, number],
    sdfFn: (sx: number, sy: number, sz: number) => number
  ) => {
    const occ1 = sdfFn(x + nx * 0.075, y + ny * 0.075, z + nz * 0.075);
    const occ2 = sdfFn(x + nx * 0.17, y + ny * 0.17, z + nz * 0.17);
    const occ3 = sdfFn(x + nx * 0.3, y + ny * 0.3, z + nz * 0.3);
    const ao = Math.min(
      Math.max((occ1 / 0.075) * 0.45 + (occ2 / 0.17) * 0.35 + (occ3 / 0.3) * 0.2, 0),
      1
    );

    const mottle = boneSurfaceNoise(x * 2.6, y * 2.6, z * 2.6);
    const microPore = boneSurfaceNoise(x * 9.5 + 3.1, y * 9.5, z * 9.5 - 1.7);

    const cavityDarkness = Math.pow(ao, 2.05);
    const baseAsh = 0.01 + cavityDarkness * (0.18 + mottle * 0.16 + microPore * 0.06);

    let sutureDarken = 1.0;
    if (y > 0.14) {
      const coronalZ = 0.04 + Math.sin(x * 26.0) * 0.014;
      if (Math.abs(z - coronalZ) < 0.026) sutureDarken *= 0.32;
      if (z < 0.25 && z > -0.65 && Math.abs(x - Math.sin(z * 28.0) * 0.012) < 0.025) {
        sutureDarken *= 0.34;
      }
    }

    const lum = Math.min(Math.max(baseAsh * sutureDarken, 0.01), 0.38);
    outRgb[0] = lum * 1.02;
    outRgb[1] = lum * 0.96;
    outRgb[2] = lum * 0.92;
  };

  // 1. Watertight Sculpted Cranium Mesh (Surface Nets + Taubin smoothing)
  const craniumGeo = buildSurfaceNetsGeometry(THREE, {
    boundsMin: [-0.95, -0.58, -1.12],
    boundsMax: [0.95, 1.08, 0.98],
    resolution: [56, 60, 62],
    smoothPasses: 2,
    evaluateSdf: evalCraniumSdf,
    shadeVertex: (x, y, z, nx, ny, nz, rgb) =>
      shadeSkullVertex(x, y, z, nx, ny, nz, rgb, evalCraniumSdf),
  });
  const craniumMesh = new THREE.Mesh(craniumGeo, skullMaterial);
  root.add(craniumMesh);

  // 2. Watertight Sculpted Mandible (Lower Jawbone) Mesh
  const mandibleGeo = buildSurfaceNetsGeometry(THREE, {
    boundsMin: [-0.72, -0.92, -0.25],
    boundsMax: [0.72, 0.06, 0.84],
    resolution: [44, 34, 42],
    smoothPasses: 2,
    evaluateSdf: evalMandibleSdf,
    shadeVertex: (x, y, z, nx, ny, nz, rgb) =>
      shadeSkullVertex(x, y, z, nx, ny, nz, rgb, evalMandibleSdf),
  });
  const mandibleGroup = new THREE.Group();
  mandibleGroup.position.set(0, -0.028, 0);
  mandibleGroup.rotation.x = 0.045;
  const mandibleMesh = new THREE.Mesh(mandibleGeo, skullMaterial);
  mandibleGroup.add(mandibleMesh);

  // Lower teeth mounted directly onto mandible
  const lowerTeeth = buildAnatomicalDentalRow(THREE, false, teethMaterial);
  mandibleGroup.add(lowerTeeth);
  root.add(mandibleGroup);

  // 3. Upper Dental Arch Teeth
  const upperTeeth = buildAnatomicalDentalRow(THREE, true, teethMaterial);
  root.add(upperTeeth);

  // 4. Anatomical Nasal Septum (Vomer Bone) & Internal Nasal Cavity Depth
  const septumGeo = new THREE.BoxGeometry(0.018, 0.24, 0.24);
  const septumMesh = new THREE.Mesh(septumGeo, deepCavityMat);
  septumMesh.position.set(0, -0.17, 0.61);
  septumMesh.rotation.x = -0.15;
  root.add(septumMesh);

  // Recessed abyss backing inside mouth & nasal back so shadows stay bottomless
  const mouthAbyssGeo = new THREE.SphereGeometry(0.24, 16, 12);
  const mouthAbyss = new THREE.Mesh(mouthAbyssGeo, deepCavityMat);
  mouthAbyss.position.set(0, -0.5, 0.4);
  mouthAbyss.scale.set(1.15, 0.65, 1.0);
  root.add(mouthAbyss);

  // 5. Deep Recessed Haunted Eye Abyss + Bright Glowing Crimson Embers
  const createEyeMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x160003,
      emissive: new THREE.Color(0xff2a36),
      emissiveIntensity: 1.35,
      metalness: 0.2,
      roughness: 0.35,
    });

  const leftEyeMat = createEyeMat();
  const rightEyeMat = createEyeMat();

  const emberCoreGeo = new THREE.SphereGeometry(0.042, 16, 12);
  const emberHaloGeo = new THREE.PlaneGeometry(0.32, 0.32);
  const haloMat = new THREE.MeshBasicMaterial({
    map: haloTexture,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  ([-1, 1] as const).forEach((side) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * 0.27, 0.025, 0.36);

    const emberCore = new THREE.Mesh(emberCoreGeo, side === -1 ? leftEyeMat : rightEyeMat);
    eyeGroup.add(emberCore);

    const emberHalo = new THREE.Mesh(emberHaloGeo, haloMat);
    emberHalo.position.z = 0.035;
    eyeGroup.add(emberHalo);

    root.add(eyeGroup);
  });

  return {
    group: root,
    eyeMaterials: [leftEyeMat, rightEyeMat],
    textures: [boneTexture, haloTexture],
    mandibleGroup,
  };
}

export function prepareLoadedSkullModel(
  THREE: typeof ThreeNamespace,
  loadedScene: ThreeNamespace.Group
): ProceduralSkullResult {
  const wrapper = new THREE.Group();
  wrapper.name = 'ORION_LOADED_SKULL';

  const boneTexture = createBoneMicroTexture(THREE);

  const obsidianBoneMat = new THREE.MeshStandardMaterial({
    color: 0x353234,
    metalness: 0.4,
    roughness: 0.5,
    bumpMap: boneTexture,
    bumpScale: 0.018,
    envMapIntensity: 0.92,
  });

  const eyeMaterials: ThreeNamespace.MeshStandardMaterial[] = [];

  loadedScene.traverse((child) => {
    const mesh = child as ThreeNamespace.Mesh;
    if (!mesh.isMesh) return;

    const lowerName = (mesh.name || '').toLowerCase();
    if (lowerName.includes('eye') || lowerName.includes('socket') || lowerName.includes('glow')) {
      const eyeMat = new THREE.MeshStandardMaterial({
        color: 0x1a0004,
        emissive: new THREE.Color(0xff2a36),
        emissiveIntensity: 1.2,
        metalness: 0.25,
        roughness: 0.35,
      });
      mesh.material = eyeMat;
      eyeMaterials.push(eyeMat);
    } else {
      mesh.material = obsidianBoneMat;
    }
  });

  const box = new THREE.Box3().setFromObject(loadedScene);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);

  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const targetScale = 2.0 / maxDim;
  loadedScene.scale.setScalar(targetScale);
  loadedScene.position.set(
    -center.x * targetScale,
    -center.y * targetScale,
    -center.z * targetScale
  );

  wrapper.add(loadedScene);

  if (eyeMaterials.length === 0) {
    const emberGeo = new THREE.SphereGeometry(0.048, 16, 12);
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0x1a0004,
      emissive: new THREE.Color(0xff2a36),
      emissiveIntensity: 1.2,
      metalness: 0.2,
      roughness: 0.35,
    });
    eyeMaterials.push(emberMat);

    ([-1, 1] as const).forEach((side) => {
      const ember = new THREE.Mesh(emberGeo, emberMat);
      ember.position.set(side * 0.27, 0.03, 0.36);
      wrapper.add(ember);
    });
  }

  return {
    group: wrapper,
    eyeMaterials,
    textures: [boneTexture],
  };
}

export function disposeObjectHierarchy(
  object: ThreeNamespace.Object3D | null | undefined,
  extraTextures: ThreeNamespace.Texture[] = []
): void {
  if (object) {
    const geometries = new Set<ThreeNamespace.BufferGeometry>();
    const materials = new Set<ThreeNamespace.Material>();
    const textures = new Set<ThreeNamespace.Texture>(extraTextures);

    object.traverse((child) => {
      const mesh = child as ThreeNamespace.Mesh;
      if (mesh.geometry) {
        geometries.add(mesh.geometry);
      }
      if (mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const mat of mats) {
          materials.add(mat);
          const std = mat as ThreeNamespace.MeshStandardMaterial;
          if (std.map) textures.add(std.map);
          if (std.bumpMap) textures.add(std.bumpMap);
          if (std.roughnessMap) textures.add(std.roughnessMap);
          if (std.metalnessMap) textures.add(std.metalnessMap);
          if (std.normalMap) textures.add(std.normalMap);
          if (std.emissiveMap) textures.add(std.emissiveMap);
        }
      }
    });

    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  } else {
    extraTextures.forEach((t) => t.dispose());
  }
}
