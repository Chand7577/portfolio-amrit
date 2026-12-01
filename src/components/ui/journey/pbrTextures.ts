import * as THREE from 'three';

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  aoMap: THREE.CanvasTexture;
}

/**
 * Converts a grayscale height canvas into a tangent-space normal map via Sobel filter.
 */
function heightCanvasToNormalTexture(
  heightCanvas: HTMLCanvasElement,
  strength: number,
  repeatX: number,
  repeatY: number
): THREE.CanvasTexture {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d');
  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');

  if (srcCtx && outCtx) {
    const src = srcCtx.getImageData(0, 0, w, h).data;
    const dst = outCtx.createImageData(w, h);
    const d = dst.data;

    const sample = (x: number, y: number) => {
      const wx = ((x % w) + w) % w;
      const wy = ((y % h) + h) % h;
      return src[(wy * w + wx) * 4] / 255;
    };

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const tl = sample(x - 1, y - 1);
        const t = sample(x, y - 1);
        const tr = sample(x + 1, y - 1);
        const l = sample(x - 1, y);
        const r = sample(x + 1, y);
        const bl = sample(x - 1, y + 1);
        const b = sample(x, y + 1);
        const br = sample(x + 1, y + 1);

        const dX = tr + 2 * r + br - (tl + 2 * l + bl);
        const dY = bl + 2 * b + br - (tl + 2 * t + tr);

        let nx = -dX * strength;
        let ny = -dY * strength;
        let nz = 1.0;
        const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        nx /= len;
        ny /= len;
        nz /= len;

        const idx = (y * w + x) * 4;
        d[idx] = Math.round((nx * 0.5 + 0.5) * 255);
        d[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
        d[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
        d[idx + 3] = 255;
      }
    }
    outCtx.putImageData(dst, 0, 0);
  }

  const tex = new THREE.CanvasTexture(outCanvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates PBR textures (albedo, normal, roughness, AO) for the rolling grassy/rocky terrain.
 */
export function createTerrainPBRSet(): PBRTextureSet {
  const size = 512;
  const repeatX = 14;
  const repeatY = 18;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hCtx = heightCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const aoCanvas = document.createElement('canvas');
  aoCanvas.width = size;
  aoCanvas.height = size;
  const aoCtx = aoCanvas.getContext('2d');

  if (aCtx && hCtx && rCtx && aoCtx) {
    aCtx.fillStyle = '#485b27';
    aCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#808080';
    hCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#dcdcdc';
    rCtx.fillRect(0, 0, size, size);
    aoCtx.fillStyle = '#e5e5e5';
    aoCtx.fillRect(0, 0, size, size);

    // Organic moss, grass & exposed soil patches
    for (let i = 0; i < 260; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 10 + Math.random() * 34;

      const ag = aCtx.createRadialGradient(x, y, 2, x, y, r);
      const tone =
        i % 3 === 0
          ? 'rgba(105, 128, 48, 0.36)'
          : i % 3 === 1
            ? 'rgba(46, 60, 24, 0.42)'
            : 'rgba(86, 78, 58, 0.28)';
      ag.addColorStop(0, tone);
      ag.addColorStop(1, 'rgba(0,0,0,0)');
      aCtx.fillStyle = ag;
      aCtx.beginPath();
      aCtx.arc(x, y, r, 0, Math.PI * 2);
      aCtx.fill();

      const hg = hCtx.createRadialGradient(x, y, 1, x, y, r);
      hg.addColorStop(0, i % 2 === 0 ? 'rgba(210,210,210,0.35)' : 'rgba(60,60,60,0.35)');
      hg.addColorStop(1, 'rgba(128,128,128,0)');
      hCtx.fillStyle = hg;
      hCtx.beginPath();
      hCtx.arc(x, y, r, 0, Math.PI * 2);
      hCtx.fill();
    }

    // Fine grass/rock micro-detail
    for (let i = 0; i < 3600; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const len = 4 + Math.random() * 6;
      aCtx.fillStyle =
        i % 4 === 0
          ? 'rgba(140, 165, 68, 0.28)'
          : i % 4 === 1
            ? 'rgba(34, 45, 18, 0.32)'
            : 'rgba(92, 114, 42, 0.24)';
      aCtx.fillRect(x, y, 1.5, len);

      hCtx.fillStyle = i % 2 === 0 ? 'rgba(220,220,220,0.3)' : 'rgba(50,50,50,0.28)';
      hCtx.fillRect(x, y, 1.5, len);

      aoCtx.fillStyle = 'rgba(120,120,120,0.18)';
      aoCtx.fillRect(x, y, 1.5, 2);

      rCtx.fillStyle = i % 5 === 0 ? 'rgba(170,170,170,0.3)' : 'rgba(235,235,235,0.25)';
      rCtx.fillRect(x, y, 2, 3);
    }
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);

  const aoMap = new THREE.CanvasTexture(aoCanvas);
  aoMap.wrapS = THREE.RepeatWrapping;
  aoMap.wrapT = THREE.RepeatWrapping;
  aoMap.repeat.set(repeatX, repeatY);

  const normalMap = heightCanvasToNormalTexture(heightCanvas, 2.2, repeatX, repeatY);

  return { map, normalMap, roughnessMap, aoMap };
}

/**
 * Generates PBR textures (albedo, normal, wet-sheen roughness, AO) for weathered asphalt road.
 */
export function createRoadPBRSet(): PBRTextureSet {
  const size = 512;
  const repeatX = 1;
  const repeatY = 16;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hCtx = heightCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const aoCanvas = document.createElement('canvas');
  aoCanvas.width = size;
  aoCanvas.height = size;
  const aoCtx = aoCanvas.getContext('2d');

  if (aCtx && hCtx && rCtx && aoCtx) {
    // Base weathered asphalt gradient
    const baseGrad = aCtx.createLinearGradient(0, 0, size, 0);
    baseGrad.addColorStop(0, '#36372e');
    baseGrad.addColorStop(0.12, '#323236');
    baseGrad.addColorStop(0.5, '#3e3d42');
    baseGrad.addColorStop(0.88, '#323236');
    baseGrad.addColorStop(1, '#36372e');
    aCtx.fillStyle = baseGrad;
    aCtx.fillRect(0, 0, size, size);

    hCtx.fillStyle = '#888888';
    hCtx.fillRect(0, 0, size, size);

    // Base damp asphalt roughness (~0.52), tire tracks smoother (~0.24) for wet reflection
    rCtx.fillStyle = '#8a8a8a';
    rCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#404040';
    rCtx.fillRect(140, 0, 68, size);
    rCtx.fillRect(304, 0, 68, size);

    aoCtx.fillStyle = '#ececec';
    aoCtx.fillRect(0, 0, size, size);

    // Subtle worn edge lines (faded cream/yellow)
    aCtx.fillStyle = 'rgba(205, 198, 170, 0.24)';
    aCtx.fillRect(58, 0, 6, size);
    aCtx.fillRect(448, 0, 6, size);

    // Cracks across asphalt
    aCtx.strokeStyle = 'rgba(16, 16, 18, 0.58)';
    hCtx.strokeStyle = 'rgba(20, 20, 20, 0.85)';
    aoCtx.strokeStyle = 'rgba(70, 70, 70, 0.7)';
    aCtx.lineWidth = 1.4;
    hCtx.lineWidth = 2.0;
    aoCtx.lineWidth = 2.2;

    for (let c = 0; c < 14; c++) {
      let cx = 70 + Math.random() * 372;
      let cy = Math.random() * size;
      aCtx.beginPath();
      hCtx.beginPath();
      aoCtx.beginPath();
      aCtx.moveTo(cx, cy);
      hCtx.moveTo(cx, cy);
      aoCtx.moveTo(cx, cy);
      for (let s = 0; s < 6; s++) {
        cx += (Math.random() - 0.5) * 34;
        cy += 12 + Math.random() * 24;
        aCtx.lineTo(cx, cy);
        hCtx.lineTo(cx, cy);
        aoCtx.lineTo(cx, cy);
      }
      aCtx.stroke();
      hCtx.stroke();
      aoCtx.stroke();
    }

    // Aggregate asphalt grain
    for (let i = 0; i < 5500; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const bright = Math.random() > 0.5;
      aCtx.fillStyle = bright
        ? 'rgba(170, 162, 152, 0.13)'
        : 'rgba(18, 18, 20, 0.2)';
      aCtx.fillRect(x, y, 2, 2);

      hCtx.fillStyle = bright ? 'rgba(195,195,195,0.22)' : 'rgba(65,65,65,0.22)';
      hCtx.fillRect(x, y, 2, 2);
    }

    // Mossy shoulder fade
    const leftEdge = aCtx.createLinearGradient(0, 0, 52, 0);
    leftEdge.addColorStop(0, 'rgba(66, 82, 34, 0.94)');
    leftEdge.addColorStop(1, 'rgba(66, 82, 34, 0)');
    aCtx.fillStyle = leftEdge;
    aCtx.fillRect(0, 0, 52, size);

    const rightEdge = aCtx.createLinearGradient(size - 52, 0, size, 0);
    rightEdge.addColorStop(0, 'rgba(66, 82, 34, 0)');
    rightEdge.addColorStop(1, 'rgba(66, 82, 34, 0.94)');
    aCtx.fillStyle = rightEdge;
    aCtx.fillRect(size - 52, 0, 52, size);
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.ClampToEdgeWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.ClampToEdgeWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);

  const aoMap = new THREE.CanvasTexture(aoCanvas);
  aoMap.wrapS = THREE.ClampToEdgeWrapping;
  aoMap.wrapT = THREE.RepeatWrapping;
  aoMap.repeat.set(repeatX, repeatY);

  const normalMap = heightCanvasToNormalTexture(heightCanvas, 2.5, repeatX, repeatY);

  return { map, normalMap, roughnessMap, aoMap };
}

/**
 * Generates soft radial mist/cloud puff texture for fog planes & cloud layers.
 */
export function createMistSpriteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 126);
    g.addColorStop(0, 'rgba(214, 206, 224, 0.42)');
    g.addColorStop(0.45, 'rgba(165, 158, 182, 0.2)');
    g.addColorStop(1, 'rgba(136, 131, 151, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a transparent mountain & optional distant castle silhouette texture
 * with an alpha fade on ALL four edges so no rectangular boundary can ever show.
 */
export function createMountainSilhouetteTexture(
  seed: number,
  withCastle: boolean
): THREE.CanvasTexture {
  const w = 1024;
  const h = 384;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, h);

    // Jagged craggy ridge profile
    const steps = 56;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = t * w;
      const ridge =
        Math.sin(t * 7.5 + seed) * 58 +
        Math.cos(t * 17.0 + seed * 2.1) * 26 +
        Math.sin(t * 33.0 + seed * 0.7) * 12;
      const y = h * 0.58 - Math.abs(ridge);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Optional ancient castle towers perched on a cliff
    if (withCastle) {
      const cx = w * 0.68;
      const baseY = h * 0.36;
      ctx.fillRect(cx - 28, baseY - 48, 22, 68);
      ctx.fillRect(cx - 4, baseY - 76, 26, 96);
      ctx.fillRect(cx + 26, baseY - 38, 18, 58);

      ctx.beginPath();
      ctx.moveTo(cx - 4, baseY - 76);
      ctx.lineTo(cx + 9, baseY - 104);
      ctx.lineTo(cx + 22, baseY - 76);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx - 28, baseY - 48);
      ctx.lineTo(cx - 17, baseY - 68);
      ctx.lineTo(cx - 6, baseY - 48);
      ctx.closePath();
      ctx.fill();
    }

    // Fade left, right, and bottom edges cleanly to transparent
    ctx.globalCompositeOperation = 'destination-out';
    const sideFade = ctx.createLinearGradient(0, 0, w, 0);
    sideFade.addColorStop(0, 'rgba(0,0,0,1)');
    sideFade.addColorStop(0.12, 'rgba(0,0,0,0)');
    sideFade.addColorStop(0.88, 'rgba(0,0,0,0)');
    sideFade.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = sideFade;
    ctx.fillRect(0, 0, w, h);

    const vertFade = ctx.createLinearGradient(0, 0, 0, h);
    vertFade.addColorStop(0, 'rgba(0,0,0,1)');
    vertFade.addColorStop(0.08, 'rgba(0,0,0,0)');
    vertFade.addColorStop(0.92, 'rgba(0,0,0,0)');
    vertFade.addColorStop(1, 'rgba(0,0,0,0.9)');
    ctx.fillStyle = vertFade;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an organic dark pine tree alpha-card silhouette texture
 * (replaces flat-shaded low-poly cone trees).
 */
export function createPineSilhouetteTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 384;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    // Trunk
    ctx.fillStyle = '#252422';
    ctx.fillRect(w * 0.47, h * 0.72, w * 0.06, h * 0.28);

    // Layered organic pine boughs with irregular jagged needles
    const tiers = 7;
    for (let t = 0; t < tiers; t++) {
      const frac = t / (tiers - 1);
      const topY = h * (0.06 + frac * 0.56);
      const botY = topY + h * (0.14 + frac * 0.06);
      const halfW = w * (0.08 + frac * 0.34);

      ctx.fillStyle = t < 2 ? '#2b3921' : t < 5 ? '#24311b' : '#1d2716';
      ctx.beginPath();
      ctx.moveTo(w * 0.5, topY);
      const steps = 10;
      for (let s = 1; s <= steps; s++) {
        const st = s / steps;
        const jag = s % 2 === 0 ? 0.82 : 1.06;
        ctx.lineTo(w * 0.5 + halfW * st * jag, topY + (botY - topY) * st);
      }
      ctx.lineTo(w * 0.5, botY - 8);
      for (let s = steps; s >= 1; s--) {
        const st = s / steps;
        const jag = s % 2 === 0 ? 0.82 : 1.06;
        ctx.lineTo(w * 0.5 - halfW * st * jag, topY + (botY - topY) * st);
      }
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a vertical linear-alpha-gradient texture for the volumetric headlight cone
 * so it fades smoothly to zero at the far end (no hard cone edge).
 */
export function createBeamFalloffTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Cone UV v=1 is tip (near headlight), v=0 is base (far end)
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(255, 244, 218, 0.95)');
    g.addColorStop(0.35, 'rgba(255, 236, 200, 0.42)');
    g.addColorStop(0.75, 'rgba(255, 224, 175, 0.10)');
    g.addColorStop(1, 'rgba(255, 220, 170, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 256);
  }
  return new THREE.CanvasTexture(c);
}
