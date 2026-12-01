import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { IconType } from 'react-icons';
import * as THREE from 'three';

export const galleryScrollState = {
  progress: 0,
  velocity: 0,
  activeRoomIndex: 0,
  hoveredDoorIndex: -1,
  clickedDoorIndex: -1,
  clickedDoorTimestamp: 0,
  hoveredTechName: null as string | null,
  selectedTechCategory: 'All' as 'All' | 'Frontend' | 'Backend' | 'Tools',
};

let cachedMaterials: {
  travertineWall: THREE.MeshStandardMaterial;
  travertineTrim: THREE.MeshStandardMaterial;
  travertineDark: THREE.MeshStandardMaterial;
  ceilingPlaster: THREE.MeshStandardMaterial;
  stoneFloor: THREE.MeshStandardMaterial;
  oakFloor: THREE.MeshStandardMaterial;
  wovenRug: THREE.MeshStandardMaterial;
  walnutWood: THREE.MeshStandardMaterial;
  sculptedDoorMaterial: THREE.MeshStandardMaterial;
  lightOakWood: THREE.MeshStandardMaterial;
  brushedBronze: THREE.MeshStandardMaterial;
  darkCharcoalMetal: THREE.MeshStandardMaterial;
  windowGlass: THREE.MeshPhysicalMaterial;
  foliageGreen: THREE.MeshStandardMaterial;
  terracottaPot: THREE.MeshStandardMaterial;
  linenFabric: THREE.MeshStandardMaterial;
  sunbeamMaterial: THREE.MeshBasicMaterial;
  wallWashMaterial: THREE.MeshBasicMaterial;
  lightHaloMaterial: THREE.MeshBasicMaterial;
  warmLightStrip: THREE.MeshBasicMaterial;
} | null = null;

function createStoneFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFE5CA';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 4 + Math.random() * 28;
    const h = 1 + Math.random() * 2;
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(210, 196, 166, 0.25)' : 'rgba(255, 252, 245, 0.35)';
    ctx.fillRect(x, y, w, h);
  }

  ctx.strokeStyle = 'rgba(139, 115, 91, 0.14)';
  ctx.lineWidth = 2;
  for (let g = 0; g <= 512; g += 128) {
    ctx.beginPath();
    ctx.moveTo(g, 0);
    ctx.lineTo(g, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, g);
    ctx.lineTo(512, g);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWalnutTexture(baseHex = '#6B4F38'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 450; i++) {
    const x = Math.random() * 512;
    const w = 1 + Math.random() * 3;
    ctx.fillStyle =
      Math.random() > 0.45 ? 'rgba(42, 28, 17, 0.2)' : 'rgba(155, 122, 92, 0.16)';
    ctx.fillRect(x, 0, w, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Sculpted architectural V-shaped spotlight wall-wash cone (apex at top, feathered edges) */
function createWallWashTexture(): THREE.CanvasTexture {
  const W = 256;
  const H = 256;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const imgData = ctx.createImageData(W, H);
  const data = imgData.data;

  for (let y = 0; y < H; y++) {
    const t = Math.max(0, (y - 10) / (H - 22));
    if (y < 10 || t > 1) continue;

    // V-cone half-width widens linearly from apex (10px) to base (116px)
    const halfW = 10 + t * 106;
    const topFade = Math.min(1, (y - 10) / 14);
    const vertFade = Math.pow(1 - t, 1.35) * topFade;

    for (let x = 0; x < W; x++) {
      const dx = Math.abs(x - 128);
      if (dx >= halfW) continue;

      const normX = dx / halfW;
      // Smooth feathered V-cone edge
      const horizFade = Math.pow(1 - normX * normX, 1.8);
      const alpha = Math.min(1, vertFade * horizFade * 0.92);

      const idx = (y * W + x) * 4;
      // Warm champagne-gold core shifting softly toward ivory
      data[idx] = 255;
      data[idx + 1] = Math.round(248 - t * 10);
      data[idx + 2] = Math.round(224 - t * 24);
      data[idx + 3] = Math.round(alpha * 255);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Soft V-shaped glow halo for light strips and sconces */
function createLightHaloTexture(): THREE.CanvasTexture {
  const W = 256;
  const H = 256;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const imgData = ctx.createImageData(W, H);
  const data = imgData.data;

  for (let y = 0; y < H; y++) {
    const t = Math.max(0, (y - 14) / (H - 28));
    if (y < 14 || t > 1) continue;

    const halfW = 18 + t * 102;
    const topFade = Math.min(1, (y - 14) / 16);
    const vertFade = Math.pow(1 - t, 1.55) * topFade;

    for (let x = 0; x < W; x++) {
      const dx = Math.abs(x - 128);
      if (dx >= halfW) continue;
      const normX = dx / halfW;
      const horizFade = Math.pow(1 - normX * normX, 2.0);
      const alpha = Math.min(1, vertFade * horizFade * 0.82);

      const idx = (y * W + x) * 4;
      data[idx] = 255;
      data[idx + 1] = 244;
      data[idx + 2] = 205;
      data[idx + 3] = Math.round(alpha * 255);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSculptedDoorTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const W = 512;
  const H = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = W;
  colorCanvas.height = H;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = W;
  bumpCanvas.height = H;
  const bCtx = bumpCanvas.getContext('2d')!;

  const woodGrad = cCtx.createLinearGradient(0, 0, W, H);
  woodGrad.addColorStop(0, '#A57242');
  woodGrad.addColorStop(0.5, '#C48D56');
  woodGrad.addColorStop(1, '#8D5C32');
  cCtx.fillStyle = woodGrad;
  cCtx.fillRect(0, 0, W, H);

  bCtx.fillStyle = '#D0D0D0';
  bCtx.fillRect(0, 0, W, H);

  for (let i = 0; i < 650; i++) {
    const x = Math.random() * W;
    const w = 1 + Math.random() * 2.5;
    cCtx.fillStyle =
      Math.random() > 0.48 ? 'rgba(65, 38, 16, 0.14)' : 'rgba(232, 186, 134, 0.12)';
    cCtx.fillRect(x, 0, w, H);
  }

  const drawContourLayers = (
    cx: number,
    cy: number,
    steps: number,
    scaleX: number,
    scaleY: number
  ) => {
    for (let s = steps; s >= 1; s--) {
      const rx = s * scaleX;
      const ry = s * scaleY;
      const shade = 255 - s * 14;
      bCtx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
      bCtx.beginPath();
      bCtx.ellipse(cx, cy, rx, ry, -0.35, 0, Math.PI * 2);
      bCtx.fill();

      cCtx.strokeStyle = 'rgba(62, 34, 14, 0.32)';
      cCtx.lineWidth = 2.2;
      cCtx.beginPath();
      cCtx.ellipse(cx, cy, rx, ry, -0.35, 0, Math.PI * 2);
      cCtx.stroke();

      cCtx.fillStyle =
        s % 2 === 0 ? 'rgba(235, 190, 140, 0.08)' : 'rgba(92, 54, 24, 0.07)';
      cCtx.beginPath();
      cCtx.ellipse(cx, cy, rx, ry, -0.35, 0, Math.PI * 2);
      cCtx.fill();
    }
  };

  drawContourLayers(W * 0.78, H * 0.18, 9, 32, 46);
  drawContourLayers(W * 0.16, H * 0.84, 9, 34, 50);

  const drawSCurvePath = (ctx: CanvasRenderingContext2D) => {
    ctx.beginPath();
    ctx.moveTo(W * 0.14, 0);
    ctx.bezierCurveTo(W * -0.02, H * 0.34, W * 0.45, H * 0.56, W * 0.82, H * 0.68);
    ctx.bezierCurveTo(W * 0.96, H * 0.75, W * 0.88, H * 0.92, W * 0.72, H);
    ctx.lineTo(W * 0.02, H);
    ctx.bezierCurveTo(W * 0.48, H * 0.82, W * 0.32, H * 0.6, W * 0.12, H * 0.46);
    ctx.bezierCurveTo(W * 0.02, H * 0.34, W * 0.06, H * 0.14, W * 0.14, 0);
    ctx.closePath();
  };

  cCtx.save();
  drawSCurvePath(cCtx);
  cCtx.fillStyle = '#3B3027';
  cCtx.fill();
  cCtx.clip();

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const sz = 1.5 + Math.random() * 4.5;
    cCtx.fillStyle =
      Math.random() > 0.5 ? 'rgba(22, 16, 12, 0.55)' : 'rgba(116, 94, 74, 0.35)';
    cCtx.fillRect(x, y, sz, sz * 0.7);
  }
  cCtx.restore();

  bCtx.save();
  drawSCurvePath(bCtx);
  bCtx.fillStyle = '#383838';
  bCtx.fill();
  bCtx.clip();
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const g = 30 + Math.floor(Math.random() * 75);
    bCtx.fillStyle = `rgb(${g},${g},${g})`;
    bCtx.fillRect(x, y, 2 + Math.random() * 3, 2 + Math.random() * 3);
  }
  bCtx.restore();

  cCtx.strokeStyle = 'rgba(232, 218, 198, 0.55)';
  cCtx.lineWidth = 2.5;
  cCtx.beginPath();
  cCtx.moveTo(W * 0.06, H);
  cCtx.bezierCurveTo(W * 0.54, H * 0.84, W * 0.72, H * 0.74, W * 0.84, H * 0.64);
  cCtx.stroke();

  cCtx.strokeStyle = '#1E1A17';
  cCtx.lineWidth = 10;
  cCtx.strokeRect(5, 5, W - 10, H - 10);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

export function getArchitecturalMaterials() {
  if (cachedMaterials) return cachedMaterials;

  const floorTex = createStoneFloorTexture();
  const woodTex = createWalnutTexture('#6B4F38');
  const oakTex = createWalnutTexture('#B69672');
  const doorMaps = createSculptedDoorTextures();
  const wallWashTex = createWallWashTexture();
  const lightHaloTex = createLightHaloTexture();

  cachedMaterials = {
    travertineWall: new THREE.MeshStandardMaterial({
      color: '#F2E8CF',
      roughness: 0.88,
      metalness: 0.02,
    }),
    travertineTrim: new THREE.MeshStandardMaterial({
      color: '#E6D9BA',
      roughness: 0.7,
      metalness: 0.04,
    }),
    travertineDark: new THREE.MeshStandardMaterial({
      color: '#D4C5A3',
      roughness: 0.78,
      metalness: 0.05,
    }),
    ceilingPlaster: new THREE.MeshStandardMaterial({
      color: '#F8F1DE',
      roughness: 0.92,
      metalness: 0.0,
    }),
    stoneFloor: new THREE.MeshStandardMaterial({
      map: floorTex,
      color: '#F4EBD5',
      roughness: 0.34,
      metalness: 0.05,
    }),
    oakFloor: new THREE.MeshStandardMaterial({
      map: oakTex,
      color: '#C8A984',
      roughness: 0.48,
      metalness: 0.04,
    }),
    wovenRug: new THREE.MeshStandardMaterial({
      color: '#E5D8BA',
      roughness: 0.95,
      metalness: 0.0,
    }),
    walnutWood: new THREE.MeshStandardMaterial({
      map: woodTex,
      color: '#76563D',
      roughness: 0.52,
      metalness: 0.06,
    }),
    sculptedDoorMaterial: new THREE.MeshStandardMaterial({
      map: doorMaps.map,
      bumpMap: doorMaps.bumpMap,
      bumpScale: 0.055,
      roughness: 0.58,
      metalness: 0.08,
    }),
    lightOakWood: new THREE.MeshStandardMaterial({
      map: oakTex,
      color: '#B89772',
      roughness: 0.55,
      metalness: 0.04,
    }),
    brushedBronze: new THREE.MeshStandardMaterial({
      color: '#B5946B',
      roughness: 0.24,
      metalness: 0.88,
    }),
    darkCharcoalMetal: new THREE.MeshStandardMaterial({
      color: '#221E1B',
      roughness: 0.36,
      metalness: 0.72,
    }),
    windowGlass: new THREE.MeshPhysicalMaterial({
      color: '#FFFDF8',
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.05,
      reflectivity: 0.6,
    }),
    foliageGreen: new THREE.MeshStandardMaterial({
      color: '#5C6F56',
      roughness: 0.78,
      metalness: 0.02,
    }),
    terracottaPot: new THREE.MeshStandardMaterial({
      color: '#C7B8A3',
      roughness: 0.82,
      metalness: 0.02,
    }),
    linenFabric: new THREE.MeshStandardMaterial({
      color: '#EAE3D5',
      roughness: 0.92,
      metalness: 0.0,
    }),
    sunbeamMaterial: new THREE.MeshBasicMaterial({
      color: '#FFF6DE',
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    wallWashMaterial: new THREE.MeshBasicMaterial({
      map: wallWashTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.NormalBlending,
    }),
    lightHaloMaterial: new THREE.MeshBasicMaterial({
      map: lightHaloTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
    warmLightStrip: new THREE.MeshBasicMaterial({
      color: '#FFF8DF',
      toneMapped: false,
    }),
  };

  return cachedMaterials;
}

const plaqueCache = new Map<string, THREE.CanvasTexture>();

export function getDoorPlaqueTexture(doorNumber: string, label: string): THREE.CanvasTexture {
  const key = `${doorNumber}-${label}`;
  const existing = plaqueCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const drawPlaque = () => {
    ctx.fillStyle = '#FAF3E3';
    ctx.fillRect(0, 0, 512, 160);

    ctx.strokeStyle = '#9C8163';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 144);

    ctx.fillStyle = '#8B735B';
    ctx.font = '600 22px "Geist Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(doorNumber === '00' ? 'HOME' : `DOOR ${doorNumber}`, 256, 54);

    ctx.fillStyle = 'rgba(139, 115, 91, 0.35)';
    ctx.fillRect(196, 68, 120, 2);

    ctx.fillStyle = '#231F1B';
    ctx.font = '800 46px "Barlow Condensed", sans-serif';
    ctx.fillText(label.toUpperCase(), 256, 122);
    tex.needsUpdate = true;
  };

  drawPlaque();
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    void document.fonts.ready.then(drawPlaque);
  }

  plaqueCache.set(key, tex);
  return tex;
}

const techCutoutCache = new Map<
  string,
  {
    frontMap: THREE.CanvasTexture;
    depthMap: THREE.CanvasTexture;
    labelMap: THREE.CanvasTexture;
  }
>();

/**
 * Creates high-resolution (512x512) anti-aliased 3D logo textures + crisp 512x128 nameplate
 * so both logo and name remain razor-sharp even when zoomed in closely.
 */
export function getTechLogoCutoutTextures(
  name: string,
  IconComponent: IconType,
  color: string
) {
  const existing = techCutoutCache.get(name);
  if (existing) return existing;

  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = 512;
  frontCanvas.height = 512;
  const fCtx = frontCanvas.getContext('2d')!;

  const depthCanvas = document.createElement('canvas');
  depthCanvas.width = 512;
  depthCanvas.height = 512;
  const dCtx = depthCanvas.getContext('2d')!;

  const frontMap = new THREE.CanvasTexture(frontCanvas);
  frontMap.colorSpace = THREE.SRGBColorSpace;
  frontMap.anisotropy = 8;
  frontMap.minFilter = THREE.LinearMipmapLinearFilter;
  frontMap.magFilter = THREE.LinearFilter;

  const depthMap = new THREE.CanvasTexture(depthCanvas);
  depthMap.colorSpace = THREE.SRGBColorSpace;
  depthMap.anisotropy = 8;

  const rasterizeSvg = (
    targetCanvas: HTMLCanvasElement,
    ctx: CanvasRenderingContext2D,
    tex: THREE.CanvasTexture,
    svgColor: string
  ) => {
    try {
      const svgMarkup = renderToStaticMarkup(
        createElement(IconComponent, {
          size: 416,
          color: svgColor,
          xmlns: 'http://www.w3.org/2000/svg',
        })
      );
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
        ctx.drawImage(img, 48, 48, 416, 416);
        tex.needsUpdate = true;
        URL.revokeObjectURL(url);
      };
      img.onerror = () => URL.revokeObjectURL(url);
      img.src = url;
    } catch {
      ctx.fillStyle = svgColor;
      ctx.font = '800 168px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(name.slice(0, 2).toUpperCase(), 256, 304);
      tex.needsUpdate = true;
    }
  };

  rasterizeSvg(frontCanvas, fCtx, frontMap, color);
  rasterizeSvg(depthCanvas, dCtx, depthMap, 'rgba(35, 31, 27, 0.25)');

  // High-DPI Nameplate texture (512x128) for sharp text when zoomed in
  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 512;
  labelCanvas.height = 128;
  const lCtx = labelCanvas.getContext('2d')!;
  const labelMap = new THREE.CanvasTexture(labelCanvas);
  labelMap.colorSpace = THREE.SRGBColorSpace;
  labelMap.anisotropy = 8;
  labelMap.minFilter = THREE.LinearMipmapLinearFilter;
  labelMap.magFilter = THREE.LinearFilter;

  const drawLabel = () => {
    lCtx.clearRect(0, 0, 512, 128);
    lCtx.fillStyle = '#231F1B';
    lCtx.fillRect(0, 0, 512, 128);
    lCtx.strokeStyle = '#B5946B';
    lCtx.lineWidth = 6;
    lCtx.strokeRect(3, 3, 506, 122);
    lCtx.fillStyle = '#FAF3E3';
    lCtx.font = '700 60px "Barlow Condensed", sans-serif';
    lCtx.textAlign = 'center';
    lCtx.fillText(name.toUpperCase(), 256, 84);
    labelMap.needsUpdate = true;
  };

  drawLabel();
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    void document.fonts.ready.then(drawLabel);
  }

  const bundle = { frontMap, depthMap, labelMap };
  techCutoutCache.set(name, bundle);
  return bundle;
}

const projectPlaqueCache = new Map<string, THREE.CanvasTexture>();

/**
 * Draws the 3D gallery project frame with small project number at top and
 * LARGE bold project name in Barlow Condensed as the focal centerpiece.
 */
export function getProjectFrameTexture(
  number: string,
  title: string,
  subtitle: string
): THREE.CanvasTexture {
  const key = `${number}-${title}`;
  const existing = projectPlaqueCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 520;
  const ctx = canvas.getContext('2d')!;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const drawFrame = () => {
    ctx.fillStyle = '#FAF3E3';
    ctx.fillRect(0, 0, 420, 520);

    ctx.strokeStyle = '#C8B99B';
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 22, 376, 476);

    // Small understated project number at top
    ctx.fillStyle = '#8B735B';
    ctx.font = '600 22px "Geist Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(number, 210, 88);

    ctx.fillStyle = 'rgba(139, 115, 91, 0.35)';
    ctx.fillRect(160, 108, 100, 3);

    // LARGE bold project name in Barlow Condensed
    ctx.fillStyle = '#231F1B';
    ctx.font = '800 54px "Barlow Condensed", sans-serif';
    const words = title.toUpperCase().split(' ');
    const lines: string[] = [];
    let currentLine = '';
    for (const w of words) {
      const test = currentLine ? `${currentLine} ${w}` : w;
      if (ctx.measureText(test).width > 330 && currentLine) {
        lines.push(currentLine);
        currentLine = w;
      } else {
        currentLine = test;
      }
    }
    if (currentLine) lines.push(currentLine);

    const startY = 235 - ((lines.length - 1) * 58) / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, 210, startY + idx * 60);
    });

    // Clean wrapped subtitle at bottom
    ctx.fillStyle = '#524B42';
    ctx.font = '500 20px "Geist", sans-serif';
    const subWords = subtitle.split(' ');
    const subLines: string[] = [];
    let subLine = '';
    for (const sw of subWords) {
      const test = subLine ? `${subLine} ${sw}` : sw;
      if (ctx.measureText(test).width > 320 && subLine) {
        subLines.push(subLine);
        subLine = sw;
      } else {
        subLine = test;
      }
    }
    if (subLine) subLines.push(subLine);

    subLines.slice(0, 2).forEach((sl, idx) => {
      ctx.fillText(sl, 210, 412 + idx * 28);
    });

    tex.needsUpdate = true;
  };

  drawFrame();
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    void document.fonts.ready.then(drawFrame);
  }

  projectPlaqueCache.set(key, tex);
  return tex;
}
