import type * as ThreeNamespace from 'three';

export interface SdfSampleContext {
  x: number;
  y: number;
  z: number;
}

export interface SurfaceNetsOptions {
  boundsMin: [number, number, number];
  boundsMax: [number, number, number];
  resolution: [number, number, number];
  evaluateSdf: (x: number, y: number, z: number) => number;
  smoothPasses?: number;
  shadeVertex?: (
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    outRgb: [number, number, number]
  ) => void;
}

const CUBE_EDGES: ReadonlyArray<[number, number]> = [
  [0, 1],
  [1, 3],
  [3, 2],
  [2, 0],
  [4, 5],
  [5, 7],
  [7, 6],
  [6, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

/**
 * Generates a watertight, smooth-shaded manifold BufferGeometry from any 3D Signed Distance Function
 * using Dual Surface Nets + Taubin-style Laplacian smoothing + gradient normal & crevice AO shading.
 */
export function buildSurfaceNetsGeometry(
  THREE: typeof ThreeNamespace,
  options: SurfaceNetsOptions
): ThreeNamespace.BufferGeometry {
  const { boundsMin, boundsMax, resolution, evaluateSdf, smoothPasses = 2, shadeVertex } = options;
  const [nx, ny, nz] = resolution;
  const [minX, minY, minZ] = boundsMin;
  const [maxX, maxY, maxZ] = boundsMax;

  const dx = (maxX - minX) / (nx - 1);
  const dy = (maxY - minY) / (ny - 1);
  const dz = (maxZ - minZ) / (nz - 1);

  const totalNodes = nx * ny * nz;
  const field = new Float32Array(totalNodes);

  // 1. Sample 3D scalar field
  let ptr = 0;
  for (let iz = 0; iz < nz; iz++) {
    const wz = minZ + iz * dz;
    for (let iy = 0; iy < ny; iy++) {
      const wy = minY + iy * dy;
      for (let ix = 0; ix < nx; ix++) {
        const wx = minX + ix * dx;
        field[ptr++] = evaluateSdf(wx, wy, wz);
      }
    }
  }

  const strideY = nx;
  const strideZ = nx * ny;

  // Map grid cell (ix, iy, iz) -> vertex index (-1 if inactive)
  const cellVertex = new Int32Array(totalNodes);
  cellVertex.fill(-1);

  const positions: number[] = [];
  const cornerVals = new Float32Array(8);
  const cornerPosX = new Float32Array(8);
  const cornerPosY = new Float32Array(8);
  const cornerPosZ = new Float32Array(8);

  // 2. Place one dual vertex per sign-changing voxel at edge-crossing centroid
  for (let iz = 0; iz < nz - 1; iz++) {
    const z0 = minZ + iz * dz;
    const z1 = z0 + dz;
    for (let iy = 0; iy < ny - 1; iy++) {
      const y0 = minY + iy * dy;
      const y1 = y0 + dy;
      for (let ix = 0; ix < nx - 1; ix++) {
        const x0 = minX + ix * dx;
        const x1 = x0 + dx;

        const base = ix + iy * strideY + iz * strideZ;
        const v0 = field[base];
        const v1 = field[base + 1];
        const v2 = field[base + strideY];
        const v3 = field[base + strideY + 1];
        const v4 = field[base + strideZ];
        const v5 = field[base + strideZ + 1];
        const v6 = field[base + strideZ + strideY];
        const v7 = field[base + strideZ + strideY + 1];

        let mask = 0;
        if (v0 < 0) mask |= 1;
        if (v1 < 0) mask |= 2;
        if (v2 < 0) mask |= 4;
        if (v3 < 0) mask |= 8;
        if (v4 < 0) mask |= 16;
        if (v5 < 0) mask |= 32;
        if (v6 < 0) mask |= 64;
        if (v7 < 0) mask |= 128;

        if (mask === 0 || mask === 255) continue;

        cornerVals[0] = v0;
        cornerVals[1] = v1;
        cornerVals[2] = v2;
        cornerVals[3] = v3;
        cornerVals[4] = v4;
        cornerVals[5] = v5;
        cornerVals[6] = v6;
        cornerVals[7] = v7;

        cornerPosX[0] = x0; cornerPosY[0] = y0; cornerPosZ[0] = z0;
        cornerPosX[1] = x1; cornerPosY[1] = y0; cornerPosZ[1] = z0;
        cornerPosX[2] = x0; cornerPosY[2] = y1; cornerPosZ[2] = z0;
        cornerPosX[3] = x1; cornerPosY[3] = y1; cornerPosZ[3] = z0;
        cornerPosX[4] = x0; cornerPosY[4] = y0; cornerPosZ[4] = z1;
        cornerPosX[5] = x1; cornerPosY[5] = y0; cornerPosZ[5] = z1;
        cornerPosX[6] = x0; cornerPosY[6] = y1; cornerPosZ[6] = z1;
        cornerPosX[7] = x1; cornerPosY[7] = y1; cornerPosZ[7] = z1;

        let sumX = 0;
        let sumY = 0;
        let sumZ = 0;
        let edgeCrossings = 0;

        for (let e = 0; e < 12; e++) {
          const [a, b] = CUBE_EDGES[e];
          const va = cornerVals[a];
          const vb = cornerVals[b];
          if ((va < 0) === (vb < 0)) continue;

          const denom = va - vb;
          const t = Math.abs(denom) > 1e-6 ? va / denom : 0.5;
          sumX += cornerPosX[a] + t * (cornerPosX[b] - cornerPosX[a]);
          sumY += cornerPosY[a] + t * (cornerPosY[b] - cornerPosY[a]);
          sumZ += cornerPosZ[a] + t * (cornerPosZ[b] - cornerPosZ[a]);
          edgeCrossings += 1;
        }

        if (edgeCrossings > 0) {
          const vIdx = positions.length / 3;
          const inv = 1 / edgeCrossings;
          positions.push(sumX * inv, sumY * inv, sumZ * inv);
          cellVertex[base] = vIdx;
        }
      }
    }
  }

  // 3. Emit quads across each active grid edge (oriented outward: inside is < 0, outside is >= 0)
  const indices: number[] = [];

  for (let iz = 1; iz < nz - 1; iz++) {
    for (let iy = 1; iy < ny - 1; iy++) {
      for (let ix = 1; ix < nx - 1; ix++) {
        const base = ix + iy * strideY + iz * strideZ;
        const v0 = field[base];
        const inside0 = v0 < 0;

        // X-aligned edge (base -> base + 1): shared by 4 cells along Y and Z
        const insideX = field[base + 1] < 0;
        if (inside0 !== insideX) {
          const a = cellVertex[base - strideY - strideZ];
          const b = cellVertex[base - strideZ];
          const c = cellVertex[base];
          const d = cellVertex[base - strideY];
          if (a >= 0 && b >= 0 && c >= 0 && d >= 0) {
            if (inside0) {
              indices.push(a, b, c, a, c, d);
            } else {
              indices.push(a, c, b, a, d, c);
            }
          }
        }

        // Y-aligned edge (base -> base + strideY): shared by 4 cells along X and Z
        const insideY = field[base + strideY] < 0;
        if (inside0 !== insideY) {
          const a = cellVertex[base - 1 - strideZ];
          const b = cellVertex[base - 1];
          const c = cellVertex[base];
          const d = cellVertex[base - strideZ];
          if (a >= 0 && b >= 0 && c >= 0 && d >= 0) {
            if (inside0) {
              indices.push(a, b, c, a, c, d);
            } else {
              indices.push(a, c, b, a, d, c);
            }
          }
        }

        // Z-aligned edge (base -> base + strideZ): shared by 4 cells along X and Y
        const insideZ = field[base + strideZ] < 0;
        if (inside0 !== insideZ) {
          const a = cellVertex[base - 1 - strideY];
          const b = cellVertex[base - strideY];
          const c = cellVertex[base];
          const d = cellVertex[base - 1];
          if (a >= 0 && b >= 0 && c >= 0 && d >= 0) {
            if (inside0) {
              indices.push(a, b, c, a, c, d);
            } else {
              indices.push(a, c, b, a, d, c);
            }
          }
        }
      }
    }
  }

  const vertCount = positions.length / 3;
  const posArr = new Float32Array(positions);

  // 4. Taubin smoothing pass (smooths grid steps without shrinking sharp bone ridges)
  if (smoothPasses > 0 && vertCount > 0 && indices.length > 0) {
    const accum = new Float32Array(vertCount * 3);
    const counts = new Uint16Array(vertCount);

    const applyLaplacian = (factor: number) => {
      accum.fill(0);
      counts.fill(0);

      for (let t = 0; t < indices.length; t += 3) {
        const i0 = indices[t];
        const i1 = indices[t + 1];
        const i2 = indices[t + 2];

        const addEdge = (u: number, v: number) => {
          accum[u * 3] += posArr[v * 3];
          accum[u * 3 + 1] += posArr[v * 3 + 1];
          accum[u * 3 + 2] += posArr[v * 3 + 2];
          counts[u] += 1;
        };

        addEdge(i0, i1);
        addEdge(i1, i2);
        addEdge(i2, i0);
        addEdge(i1, i0);
        addEdge(i2, i1);
        addEdge(i0, i2);
      }

      for (let i = 0; i < vertCount; i++) {
        const c = counts[i];
        if (c === 0) continue;
        const avgX = accum[i * 3] / c;
        const avgY = accum[i * 3 + 1] / c;
        const avgZ = accum[i * 3 + 2] / c;
        posArr[i * 3] += (avgX - posArr[i * 3]) * factor;
        posArr[i * 3 + 1] += (avgY - posArr[i * 3 + 1]) * factor;
        posArr[i * 3 + 2] += (avgZ - posArr[i * 3 + 2]) * factor;
      }
    };

    for (let pass = 0; pass < smoothPasses; pass++) {
      applyLaplacian(0.5);
      applyLaplacian(-0.42);
    }
  }

  // 5. Assemble BufferGeometry + smooth vertex normals + SDF vertex colors
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  // Generate planar-spherical UVs for micro-bump bone pore texture mapping
  const uvArr = new Float32Array(vertCount * 2);
  for (let i = 0; i < vertCount; i++) {
    const vx = posArr[i * 3];
    const vy = posArr[i * 3 + 1];
    const vz = posArr[i * 3 + 2];
    const u = Math.atan2(vx, vz) / (Math.PI * 2) + 0.5;
    const v = (vy - minY) / Math.max(maxY - minY, 0.001);
    uvArr[i * 2] = u;
    uvArr[i * 2 + 1] = v;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));

  if (shadeVertex) {
    const normAttr = geometry.attributes.normal;
    const colorArr = new Float32Array(vertCount * 3);
    const rgb: [number, number, number] = [0.5, 0.5, 0.5];

    for (let i = 0; i < vertCount; i++) {
      shadeVertex(
        posArr[i * 3],
        posArr[i * 3 + 1],
        posArr[i * 3 + 2],
        normAttr.getX(i),
        normAttr.getY(i),
        normAttr.getZ(i),
        rgb
      );
      colorArr[i * 3] = rgb[0];
      colorArr[i * 3 + 1] = rgb[1];
      colorArr[i * 3 + 2] = rgb[2];
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colorArr, 3));
  }

  return geometry;
}
