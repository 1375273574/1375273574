/**
 * Canvas Renderer for Spore Hex Map (菌潮正六边形地图渲染器)
 */

import { SporeTileData } from '../types/spore';
import { MapSettings } from '../types/civ';
import {
  HEX_RADIUS,
  getHexCorners,
  worldToScreen,
  axialToPixel,
  ScreenPoint,
} from './hexMath';
import { TERRAIN_DATA } from '../data/civData';

export function renderSporeMap(
  ctx: CanvasRenderingContext2D,
  tiles: SporeTileData[],
  selectedTileId: string | null,
  hoveredTileId: string | null,
  settings: MapSettings,
  width: number,
  height: number,
  animTime: number
) {
  // Clear dark tactical canvas fill
  ctx.fillStyle = '#0a0d12';
  ctx.fillRect(0, 0, width, height);

  const { viewMode, cameraPitch, zoom } = settings;
  const pitchScale = viewMode === '3D_ISOMETRIC' ? Math.sin((cameraPitch * Math.PI) / 180) : 1.0;
  const rad = HEX_RADIUS * zoom;

  // Render Base Hex Tiles
  tiles.forEach((tile) => {
    const basePos = axialToPixel(tile.q, tile.r);
    const elevHeight = tile.isHill ? 2 : tile.terrain === 'MOUNTAIN' ? 3 : 1;
    const screenPos = worldToScreen(basePos.x, basePos.y, elevHeight, settings, width, height);

    if (
      screenPos.x < -rad * 3 ||
      screenPos.x > width + rad * 3 ||
      screenPos.y < -rad * 3 ||
      screenPos.y > height + rad * 3
    ) {
      return;
    }

    const isSelected = tile.id === selectedTileId;
    const isHovered = tile.id === hoveredTileId;

    renderSporeHexTile(
      ctx,
      tile,
      screenPos,
      rad,
      pitchScale,
      elevHeight,
      isSelected,
      isHovered,
      settings,
      animTime
    );
  });

  // Render Target Icons & Overlays
  tiles.forEach((tile) => {
    const basePos = axialToPixel(tile.q, tile.r);
    const elevHeight = tile.isHill ? 2 : tile.terrain === 'MOUNTAIN' ? 3 : 1;
    const screenPos = worldToScreen(basePos.x, basePos.y, elevHeight, settings, width, height);

    if (
      screenPos.x < -rad * 2 ||
      screenPos.x > width + rad * 2 ||
      screenPos.y < -rad * 2 ||
      screenPos.y > height + rad * 2
    ) {
      return;
    }

    const isSelected = tile.id === selectedTileId;
    const isHovered = tile.id === hoveredTileId;

    // Selection Ring
    if (isSelected) {
      drawSelectionHighlight(ctx, screenPos.x, screenPos.y, rad, pitchScale, '#f59e0b', animTime);
    } else if (isHovered) {
      drawSelectionHighlight(ctx, screenPos.x, screenPos.y, rad, pitchScale, 'rgba(255, 255, 255, 0.7)', animTime);
    }

    // High Priority Target Icon Overlay (Default 1 icon per tile to keep portrait clear)
    if (tile.fungalStatus !== 'unseen') {
      drawTileTargetIcon(ctx, tile, screenPos.x, screenPos.y, rad, pitchScale, animTime);
    }
  });
}

function renderSporeHexTile(
  ctx: CanvasRenderingContext2D,
  tile: SporeTileData,
  pos: ScreenPoint,
  radius: number,
  pitchScale: number,
  elevation: number,
  isSelected: boolean,
  isHovered: boolean,
  settings: MapSettings,
  animTime: number
) {
  const corners = getHexCorners(pos.x, pos.y, radius);

  const flatCorners = corners.map((c) => ({
    x: pos.x + (c.x - pos.x),
    y: pos.y + (c.y - pos.y) * pitchScale,
  }));

  const terrain = TERRAIN_DATA[tile.terrain] || TERRAIN_DATA.GRASSLAND;

  // Top Hex Path
  ctx.beginPath();
  ctx.moveTo(flatCorners[0].x, flatCorners[0].y);
  for (let i = 1; i < 6; i++) {
    ctx.lineTo(flatCorners[i].x, flatCorners[i].y);
  }
  ctx.closePath();

  // Terrain Base Color
  if (tile.fungalStatus === 'unseen' && settings.showFogOfWar) {
    ctx.fillStyle = '#111622';
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.stroke();
    return;
  }

  ctx.fillStyle = terrain.color;
  ctx.fill();

  // Fungal Coverage Bioluminescent Overlay
  if (tile.isColonyNexus) {
    // 菌落中枢 (Colony Nexus) - 正六边形复合生态器官
    drawColonyNexusHexOrgan(ctx, pos.x, pos.y, radius, pitchScale, animTime, flatCorners);
  } else if (tile.fungalStatus === 'rooted' || tile.fungalStatus === 'newborn' || tile.fungalStatus === 'dormant') {
    const pulse = Math.sin(animTime * 0.003 + tile.q * 0.5 + tile.r * 0.3) * 0.12;

    if (tile.fungalStatus === 'rooted') {
      // Bioluminescent Purple Mycelium Network
      ctx.fillStyle = `rgba(168, 85, 247, ${0.45 + pulse})`;
      ctx.fill();

      // Glowing Mycelium Veins
      drawMyceliumVeins(ctx, pos.x, pos.y, radius, pitchScale, animTime, '#d8b4fe');
    } else if (tile.fungalStatus === 'newborn') {
      // Soft Cyan Spore Glow
      ctx.fillStyle = `rgba(6, 182, 212, ${0.35 + pulse})`;
      ctx.fill();
    } else if (tile.fungalStatus === 'dormant') {
      ctx.fillStyle = `rgba(107, 114, 128, 0.4)`;
      ctx.fill();
    }
  } else if (tile.fungalStatus === 'surveyed') {
    // Surveyed / Discovered border hint
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Hex Grid Outline
  if (settings.showGrid) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function drawMyceliumVeins(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  animTime: number,
  color: string
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.shadowColor = color;
  ctx.shadowBlur = 6;

  const pulse = Math.sin(animTime * 0.004) * 2;

  ctx.beginPath();
  ctx.moveTo(x - radius * 0.3, y - radius * 0.2 * pitchScale);
  ctx.lineTo(x, y);
  ctx.lineTo(x + radius * 0.35, y - radius * 0.15 * pitchScale);
  ctx.moveTo(x, y);
  ctx.lineTo(x - radius * 0.1, y + radius * 0.3 * pitchScale);
  ctx.stroke();

  // Spore particle dots
  ctx.fillStyle = '#f472b6';
  ctx.beginPath();
  ctx.arc(x + pulse, y - radius * 0.15 * pitchScale, 2, 0, Math.PI * 2);
  ctx.arc(x - radius * 0.2, y + radius * 0.1 * pitchScale, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;
}

function drawSelectionHighlight(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  color: string,
  animTime: number
) {
  const pulse = Math.sin(animTime * 0.006) * 3;
  const corners = getHexCorners(x, y, radius + pulse);

  ctx.beginPath();
  ctx.moveTo(corners[0].x, y + (corners[0].y - y) * pitchScale);
  for (let i = 1; i < 6; i++) {
    ctx.lineTo(corners[i].x, y + (corners[i].y - y) * pitchScale);
  }
  ctx.closePath();

  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;
}

function drawColonyNexusHexOrgan(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  animTime: number,
  flatCorners: { x: number; y: number }[]
) {
  const pulse = Math.sin(animTime * 0.003) * 0.15;
  const fastPulse = Math.sin(animTime * 0.008) * 0.2;

  // 1. Base Deep Purple Bio-Organic Fill with Radial Organic Gradient
  const grad = ctx.createRadialGradient(x, y, radius * 0.1, x, y, radius);
  grad.addColorStop(0, `rgba(255, 0, 85, ${0.8 + pulse})`);
  grad.addColorStop(0.5, `rgba(147, 51, 234, ${0.65 + pulse})`);
  grad.addColorStop(1, `rgba(30, 10, 55, ${0.85})`);
  
  ctx.fillStyle = grad;
  ctx.fill();

  // 2. Embedded Hexagonal Hyphae Ring & Boundary Filaments (正六边形贴合双环发光菌丝)
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const cx = x + (flatCorners[i].x - x) * 0.92;
    const cy = y + (flatCorners[i].y - y) * 0.92;
    if (i === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  }
  ctx.closePath();
  ctx.strokeStyle = '#ffe600';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#ffe600';
  ctx.shadowBlur = 10 + fastPulse * 5;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Inner Hex Sub-Ring
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const cx = x + (flatCorners[i].x - x) * 0.65;
    const cy = y + (flatCorners[i].y - y) * 0.65;
    if (i === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  }
  ctx.closePath();
  ctx.strokeStyle = '#00d4ff';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // 3. Underground Hyphae Network branching to all 6 Hexagon Vertices & Sub-branches
  ctx.strokeStyle = '#f472b6';
  ctx.lineWidth = 2;
  ctx.shadowColor = '#f472b6';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const vx = flatCorners[i].x;
    const vy = flatCorners[i].y;
    ctx.moveTo(x, y);
    // Slight curve to make it look organic
    const midX = (x + vx) / 2 + Math.sin(animTime * 0.002 + i) * 3;
    const midY = (y + vy) / 2 + Math.cos(animTime * 0.002 + i) * 3;
    ctx.quadraticCurveTo(midX, midY, vx, vy);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  // 4. Central Sclerotia Core & Bio-Luminescent Organ Nucleus (菌核储能与活性细胞核)
  const coreRadius = radius * 0.38;
  ctx.beginPath();
  ctx.arc(x, y, coreRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#ff0055';
  ctx.shadowColor = '#ff0055';
  ctx.shadowBlur = 15;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x, y, coreRadius * 0.6, 0, Math.PI * 2);
  ctx.fillStyle = '#ffe600';
  ctx.shadowColor = '#ffe600';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;

  // 5. Towering Fruiting Bodies (巨型子实体菌伞与高柱群)
  const fruitingBodyOffsets = [
    { dx: -radius * 0.22, dy: -radius * 0.15 * pitchScale, size: 5, color: '#00d4ff' },
    { dx: radius * 0.22, dy: -radius * 0.12 * pitchScale, size: 6, color: '#a855f7' },
    { dx: 0, dy: radius * 0.2 * pitchScale, size: 5.5, color: '#f43f5e' },
  ];

  fruitingBodyOffsets.forEach((fb, idx) => {
    const floatY = Math.sin(animTime * 0.004 + idx * 1.5) * 3;
    const fx = x + fb.dx;
    const fy = y + fb.dy + floatY;

    // Stem
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    // Cap (Mushroom Head)
    ctx.beginPath();
    ctx.arc(fx, fy, fb.size, Math.PI, 0, false);
    ctx.fillStyle = fb.color;
    ctx.shadowColor = fb.color;
    ctx.shadowBlur = 8;
    ctx.fill();

    // Cap Stem Rim Glow
    ctx.beginPath();
    ctx.arc(fx, fy, fb.size * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe600';
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  // 6. Floating Bioluminescent Spore Fog Particles (漂浮发光孢子粒)
  for (let p = 0; p < 8; p++) {
    const pAngle = (animTime * 0.001 + p * (Math.PI / 4)) % (Math.PI * 2);
    const pDist = radius * (0.2 + (p % 4) * 0.18);
    const px = x + Math.cos(pAngle) * pDist;
    const py = y + Math.sin(pAngle) * pDist * pitchScale;

    ctx.fillStyle = p % 2 === 0 ? '#00d4ff' : '#ffe600';
    ctx.beginPath();
    ctx.arc(px, py, 1.5 + (p % 2), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTileTargetIcon(
  ctx: CanvasRenderingContext2D,
  tile: SporeTileData,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  animTime: number
) {
  // Determine highest priority target
  let icon = '';
  let badgeBg = 'rgba(18, 14, 10, 0.85)';
  let borderColor = '#866839';

  if (tile.isColonyNexus) {
    icon = '🧬';
    badgeBg = '#831843';
    borderColor = '#ffe600';
  } else if (tile.removalTroop) {
    icon = '🚨';
    badgeBg = '#7f1d1d';
    borderColor = '#ef4444';
  } else if (tile.isCityCenter) {
    icon = '🏛️';
    badgeBg = '#1e1b4b';
    borderColor = '#818cf8';
  } else if (tile.extremeFungi) {
    icon = '☣️';
    badgeBg = '#064e3b';
    borderColor = '#10b981';
  } else if (tile.localFungi) {
    icon = '🍄';
    badgeBg = '#4c1d95';
    borderColor = '#c084fc';
  } else if (tile.animalCommunity) {
    icon = '🦌';
    badgeBg = '#701a75';
    borderColor = '#f0abfc';
  } else if (tile.plantCommunity) {
    icon = '🌿';
    badgeBg = '#14532d';
    borderColor = '#4ade80';
  }

  if (!icon) return;

  const badgeSize = radius * 0.36;

  // Floating Badge
  ctx.beginPath();
  ctx.arc(x, y, badgeSize, 0, Math.PI * 2);
  ctx.fillStyle = badgeBg;
  ctx.fill();

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = `${Math.round(badgeSize * 1.1)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(icon, x, y);

  // Pulse animation for active removal troops
  if (tile.removalTroop) {
    const p = (animTime % 1000) / 1000;
    ctx.beginPath();
    ctx.arc(x, y, badgeSize + p * 8, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(239, 68, 68, ${1 - p})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}
