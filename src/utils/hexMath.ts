/**
 * Hexagonal Grid Mathematics and 3D Isometric Canvas Renderer for Civ VI
 */

import { TileData, MapSettings, ViewMode } from '../types/civ';
import { TERRAIN_DATA, FEATURE_DATA, RESOURCE_DATA, DISTRICT_DATA, UNIT_DATA, calculateTileYields, CIV_NATIONS } from '../data/civData';

export const HEX_RADIUS = 52; // Base radius of pointy-top hex in pixels
export const SQRT_3 = Math.sqrt(3);

export interface ScreenPoint {
  x: number;
  y: number;
}

/**
 * Axial (q, r) to base 2D Cartesian coordinates (Pointy-Top Hex)
 */
export function axialToPixel(q: number, r: number, radius = HEX_RADIUS): ScreenPoint {
  const x = radius * SQRT_3 * (q + r / 2);
  const y = radius * 1.5 * r;
  return { x, y };
}

/**
 * Pixel (x, y) to closest Axial (q, r)
 */
export function pixelToAxial(x: number, y: number, radius = HEX_RADIUS): { q: number; r: number } {
  const qf = ((SQRT_3 / 3) * x - (1 / 3) * y) / radius;
  const rf = ((2 / 3) * y) / radius;
  return hexRound(qf, rf);
}

/**
 * Round floating hex coordinates to nearest integer hex
 */
export function hexRound(qf: number, rf: number): { q: number; r: number } {
  const sf = -qf - rf;
  let q = Math.round(qf);
  let r = Math.round(rf);
  let s = Math.round(sf);

  const qDiff = Math.abs(q - qf);
  const rDiff = Math.abs(r - rf);
  const sDiff = Math.abs(s - sf);

  if (qDiff > rDiff && qDiff > sDiff) {
    q = -r - s;
  } else if (rDiff > sDiff) {
    r = -q - s;
  }
  return { q, r };
}

/**
 * Calculate distance between two hexes in steps
 */
export function hexDistance(q1: number, r1: number, q2: number, r2: number): number {
  return (Math.abs(q1 - q2) + Math.abs(q1 + r1 - q2 - r2) + Math.abs(r1 - r2)) / 2;
}

/**
 * Get 6 corner points of a pointy-top hex
 */
export function getHexCorners(cx: number, cy: number, radius = HEX_RADIUS): ScreenPoint[] {
  const corners: ScreenPoint[] = [];
  for (let i = 0; i < 6; i++) {
    const angleRad = (Math.PI / 180) * (60 * i - 30); // Pointy top starts at -30 deg
    corners.push({
      x: cx + radius * Math.cos(angleRad),
      y: cy + radius * Math.sin(angleRad),
    });
  }
  return corners;
}

/**
 * Apply camera transformation (Pan, Zoom, Pitch/Tilt, Rotation) to convert World Pos to Screen Canvas Pos
 */
export function worldToScreen(
  worldX: number,
  worldY: number,
  elevationHeight: number,
  settings: MapSettings,
  canvasWidth: number,
  canvasHeight: number
): ScreenPoint {
  const { panX, panY, zoom, cameraPitch, cameraYaw, viewMode } = settings;

  let x = worldX;
  let y = worldY;

  // Yaw Rotation if applicable
  if (cameraYaw !== 0) {
    const rad = (cameraYaw * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const rx = x * cos - y * sin;
    const ry = x * sin + y * cos;
    x = rx;
    y = ry;
  }

  // Pitch Angle Compression (3D Isometric Tilt)
  let pitchScale = 1.0;
  if (viewMode === '3D_ISOMETRIC') {
    pitchScale = Math.sin((cameraPitch * Math.PI) / 180);
  }

  // Elevation Offset (Higher tiles pop UP along Y)
  const elevY = viewMode === '3D_ISOMETRIC' ? -elevationHeight * 18 * (1.1 - pitchScale * 0.2) : 0;

  const screenX = (x + panX) * zoom + canvasWidth / 2;
  const screenY = (y * pitchScale + elevY + panY) * zoom + canvasHeight / 2;

  return { x: screenX, y: screenY };
}

/**
 * Inverse screen to world coordinate picking
 */
export function screenToWorld(
  screenX: number,
  screenY: number,
  settings: MapSettings,
  canvasWidth: number,
  canvasHeight: number
): { x: number; y: number } {
  const { panX, panY, zoom, cameraPitch, cameraYaw, viewMode } = settings;

  let pitchScale = 1.0;
  if (viewMode === '3D_ISOMETRIC') {
    pitchScale = Math.sin((cameraPitch * Math.PI) / 180);
  }

  // Reverse translation & zoom
  let x = (screenX - canvasWidth / 2) / zoom - panX;
  let y = (screenY - canvasHeight / 2) / zoom - panY;

  // Reverse pitch compression
  y = y / pitchScale;

  // Reverse rotation
  if (cameraYaw !== 0) {
    const rad = (-cameraYaw * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const rx = x * cos - y * sin;
    const ry = x * sin + y * cos;
    x = rx;
    y = ry;
  }

  return { x, y };
}

/**
 * Main Civ VI Hex Map Renderer
 */
export function renderCivMap(
  ctx: CanvasRenderingContext2D,
  tiles: TileData[],
  selectedTileId: string | null,
  hoveredTileId: string | null,
  settings: MapSettings,
  width: number,
  height: number,
  animTime: number
) {
  // Clear background
  if (settings.viewMode === '2D_STRATEGIC') {
    // Civ VI Parchment Strategic View Background
    ctx.fillStyle = '#1c1712';
  } else {
    // Deep Ocean / Space Canvas Fill
    ctx.fillStyle = '#0b1320';
  }
  ctx.fillRect(0, 0, width, height);

  // Sort tiles for 3D Isometric Depth (back-to-front rendering order by r and elevation)
  const sortedTiles = [...tiles].sort((a, b) => {
    if (a.r !== b.r) return a.r - b.r;
    if (a.q !== b.q) return a.q - b.q;
    return a.elevation - b.elevation;
  });

  const { viewMode, cameraPitch, zoom } = settings;
  const pitchScale = viewMode === '3D_ISOMETRIC' ? Math.sin((cameraPitch * Math.PI) / 180) : 1.0;
  const rad = HEX_RADIUS * zoom;

  // Render Base Hex Prisms & Terrain
  sortedTiles.forEach((tile) => {
    const basePos = axialToPixel(tile.q, tile.r);
    const elevHeight = tile.elevation;
    const screenPos = worldToScreen(basePos.x, basePos.y, elevHeight, settings, width, height);

    // Skip off-screen tiles for high performance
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

    if (viewMode === '2D_STRATEGIC') {
      renderStrategicHexTile(ctx, tile, screenPos, rad, isSelected, isHovered, settings);
    } else {
      render3DIsometricHexTile(ctx, tile, screenPos, rad, pitchScale, elevHeight, isSelected, isHovered, settings, animTime);
    }
  });

  // Render Overlays: Yields, Resources, Unit Badges & Selection Highlights
  sortedTiles.forEach((tile) => {
    const basePos = axialToPixel(tile.q, tile.r);
    const elevHeight = tile.elevation;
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

    // Selection Highlight Ring
    if (isSelected) {
      drawSelectionRing(ctx, screenPos.x, screenPos.y, rad, pitchScale, '#f59e0b', animTime);
    } else if (isHovered) {
      drawSelectionRing(ctx, screenPos.x, screenPos.y, rad, pitchScale, 'rgba(255, 255, 255, 0.7)', animTime);
    }

    // Overlays
    if (settings.showYields && tile.fogStatus === 'VISIBLE') {
      drawYieldBadges(ctx, tile, screenPos.x, screenPos.y - rad * 0.1, rad);
    }

    if (settings.showResources && tile.resource !== 'NONE' && tile.fogStatus === 'VISIBLE') {
      drawResourceBadge(ctx, tile, screenPos.x - rad * 0.4, screenPos.y - rad * 0.3, rad);
    }

    if (tile.unit !== 'NONE' && tile.fogStatus === 'VISIBLE') {
      drawUnitBadge(ctx, tile, screenPos.x, screenPos.y - rad * 0.25, rad);
    }

    if (settings.showAppealHeatmap) {
      drawAppealBadge(ctx, tile, screenPos.x + rad * 0.4, screenPos.y + rad * 0.3, rad);
    }

    if (settings.showFreshWater && tile.freshWater) {
      drawWaterDropBadge(ctx, screenPos.x - rad * 0.4, screenPos.y + rad * 0.3, rad);
    }
  });
}

/**
 * Render 3D Elevated Isometric Hex Prism Tile
 */
function render3DIsometricHexTile(
  ctx: CanvasRenderingContext2D,
  tile: TileData,
  pos: ScreenPoint,
  radius: number,
  pitchScale: number,
  elevation: number,
  isSelected: boolean,
  isHovered: boolean,
  settings: MapSettings,
  animTime: number
) {
  const terrain = TERRAIN_DATA[tile.terrain];
  const corners = getHexCorners(pos.x, pos.y, radius);

  // Compress Y for 3D tilt
  const flatCorners = corners.map((c) => ({
    x: pos.x + (c.x - pos.x),
    y: pos.y + (c.y - pos.y) * pitchScale,
  }));

  const sideThickness = elevation * 16 * pitchScale;

  // 1. Draw 3D Prism Sides (for elevated hills/mountains)
  if (sideThickness > 1) {
    ctx.fillStyle = terrain.darkColor || '#222';
    // Draw front side faces (corners 1-2-3-4)
    ctx.beginPath();
    ctx.moveTo(flatCorners[1].x, flatCorners[1].y);
    ctx.lineTo(flatCorners[2].x, flatCorners[2].y);
    ctx.lineTo(flatCorners[3].x, flatCorners[3].y);
    ctx.lineTo(flatCorners[4].x, flatCorners[4].y);
    ctx.lineTo(flatCorners[4].x, flatCorners[4].y + sideThickness);
    ctx.lineTo(flatCorners[3].x, flatCorners[3].y + sideThickness);
    ctx.lineTo(flatCorners[2].x, flatCorners[2].y + sideThickness);
    ctx.lineTo(flatCorners[1].x, flatCorners[1].y + sideThickness);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 2. Draw Top Hex Face
  ctx.beginPath();
  ctx.moveTo(flatCorners[0].x, flatCorners[0].y);
  for (let i = 1; i < 6; i++) {
    ctx.lineTo(flatCorners[i].x, flatCorners[i].y);
  }
  ctx.closePath();

  // Color fill
  ctx.fillStyle = terrain.color;
  ctx.fill();

  // Owner Territory Border Overlay
  if (settings.showTerritoryBorders && tile.ownerId) {
    const nation = CIV_NATIONS[tile.ownerId] || { primaryColor: '#f59e0b', secondaryColor: '#1e293b' };
    ctx.fillStyle = `${nation.primaryColor}33`; // 20% alpha fill
    ctx.fill();

    ctx.strokeStyle = nation.primaryColor;
    ctx.lineWidth = 3;
    ctx.stroke();
  } else if (settings.showGrid) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 3. Draw Water Wave Animation for Coast/Ocean
  if (tile.terrain === 'COAST' || tile.terrain === 'OCEAN' || tile.terrain === 'LAKE') {
    drawWaterWaves(ctx, pos.x, pos.y, radius, pitchScale, animTime, tile.terrain);
  }

  // 4. Draw 3D Mountain / Wood / Wonder Graphics
  if (tile.terrain === 'MOUNTAIN') {
    draw3DMountain(ctx, pos.x, pos.y, radius, pitchScale, tile.feature);
  } else if (tile.feature === 'WOODS' || tile.feature === 'RAINFOREST') {
    draw3DForest(ctx, pos.x, pos.y, radius, pitchScale, tile.feature);
  } else if (tile.feature.startsWith('WONDER') || tile.feature === 'OASIS' || tile.feature === 'VOLCANO') {
    drawFeatureIcon(ctx, pos.x, pos.y, radius, pitchScale, tile.feature);
  }

  // 5. Draw District 3D Building Models
  if (tile.district !== 'NONE') {
    draw3DDistrict(ctx, tile, pos.x, pos.y, radius, pitchScale);
  } else if (tile.improvement !== 'NONE') {
    drawImprovementModel(ctx, tile, pos.x, pos.y, radius, pitchScale);
  }

  // 6. Fog of War
  if (settings.showFogOfWar && tile.fogStatus === 'UNEXPLORED') {
    ctx.beginPath();
    ctx.moveTo(flatCorners[0].x, flatCorners[0].y);
    for (let i = 1; i < 6; i++) {
      ctx.lineTo(flatCorners[i].x, flatCorners[i].y);
    }
    ctx.closePath();
    ctx.fillStyle = '#0f172a';
    ctx.fill();
  }
}

/**
 * Render Civ VI 2D Strategic View (Parchment Flat Mode)
 */
function renderStrategicHexTile(
  ctx: CanvasRenderingContext2D,
  tile: TileData,
  pos: ScreenPoint,
  radius: number,
  isSelected: boolean,
  isHovered: boolean,
  settings: MapSettings
) {
  const corners = getHexCorners(pos.x, pos.y, radius);

  ctx.beginPath();
  ctx.moveTo(corners[0].x, corners[0].y);
  for (let i = 1; i < 6; i++) {
    ctx.lineTo(corners[i].x, corners[i].y);
  }
  ctx.closePath();

  const terrain = TERRAIN_DATA[tile.terrain];
  ctx.fillStyle = terrain.darkColor || '#1a1714';
  ctx.fill();

  // Strategic Brass Hex Outline
  ctx.strokeStyle = isSelected ? '#f59e0b' : '#3a2d21';
  ctx.lineWidth = isSelected ? 3 : 1;
  ctx.stroke();

  // Territory outline
  if (tile.ownerId) {
    const nation = CIV_NATIONS[tile.ownerId];
    if (nation) {
      ctx.strokeStyle = nation.primaryColor;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  // Center Symbol
  ctx.font = `${Math.round(radius * 0.5)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let symbol = terrain.strategicSymbol;
  if (tile.district !== 'NONE') {
    symbol = DISTRICT_DATA[tile.district].icon;
  } else if (tile.feature !== 'NONE') {
    symbol = FEATURE_DATA[tile.feature].icon;
  }

  ctx.fillText(symbol, pos.x, pos.y);
}

/**
 * 3D Mountain Renderer
 */
function draw3DMountain(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  feature: string
) {
  const h = radius * 1.1 * pitchScale;

  // Mountain Shadow side
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x - radius * 0.45, y + radius * 0.2 * pitchScale);
  ctx.lineTo(x, y + radius * 0.3 * pitchScale);
  ctx.closePath();
  ctx.fillStyle = '#334155';
  ctx.fill();

  // Mountain Light side
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x + radius * 0.45, y + radius * 0.2 * pitchScale);
  ctx.lineTo(x, y + radius * 0.3 * pitchScale);
  ctx.closePath();
  ctx.fillStyle = '#64748b';
  ctx.fill();

  // Snow Cap
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.lineTo(x - radius * 0.15, y - h * 0.65);
  ctx.lineTo(x, y - h * 0.55);
  ctx.lineTo(x + radius * 0.15, y - h * 0.65);
  ctx.closePath();
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
}

/**
 * 3D Forest Trees Cluster
 */
function draw3DForest(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  featureType: string
) {
  const isRainforest = featureType === 'RAINFOREST';
  const treeColor = isRainforest ? '#15803d' : '#166534';
  const highlightColor = isRainforest ? '#22c55e' : '#4ad268';

  const offsets = [
    { dx: -0.25, dy: -0.1 },
    { dx: 0.2, dy: -0.15 },
    { dx: 0, dy: 0.1 },
    { dx: -0.15, dy: 0.2 },
  ];

  offsets.forEach((off) => {
    const tx = x + off.dx * radius;
    const ty = y + off.dy * radius * pitchScale;
    const treeH = radius * 0.45 * pitchScale;

    // Trunk
    ctx.fillStyle = '#78350f';
    ctx.fillRect(tx - 2, ty - treeH * 0.3, 4, treeH * 0.4);

    // Foliage Cone / Puff
    ctx.beginPath();
    ctx.arc(tx, ty - treeH, radius * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = treeColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(tx - 2, ty - treeH - 2, radius * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = highlightColor;
    ctx.fill();
  });
}

/**
 * District 3D Building Renderer
 */
function draw3DDistrict(
  ctx: CanvasRenderingContext2D,
  tile: TileData,
  x: number,
  y: number,
  radius: number,
  pitchScale: number
) {
  const district = DISTRICT_DATA[tile.district];
  if (!district) return;

  const bSize = radius * 0.45;

  if (tile.district === 'CITY_CENTER') {
    // City Castle / City Walls
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x - bSize * 0.6, y - bSize * 0.8 * pitchScale, bSize * 1.2, bSize * 0.8 * pitchScale);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x - bSize * 0.8, y - bSize * 0.4 * pitchScale, bSize * 1.6, bSize * 0.4 * pitchScale);

    // Red roof
    ctx.beginPath();
    ctx.moveTo(x - bSize * 0.7, y - bSize * 0.8 * pitchScale);
    ctx.lineTo(x, y - bSize * 1.3 * pitchScale);
    ctx.lineTo(x + bSize * 0.7, y - bSize * 0.8 * pitchScale);
    ctx.closePath();
    ctx.fillStyle = '#dc2626';
    ctx.fill();
  } else if (tile.district === 'CAMPUS') {
    // Campus Observatory Dome
    ctx.beginPath();
    ctx.arc(x, y - bSize * 0.4 * pitchScale, bSize * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0284c7';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y - bSize * 0.4 * pitchScale, bSize * 0.3, 0, Math.PI);
    ctx.fillStyle = '#e0f2fe';
    ctx.fill();
  } else {
    // Generic District Badge Icon
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#cbb06d';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = `${Math.round(radius * 0.35)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(district.icon, x, y);
  }
}

/**
 * Improvement Model
 */
function drawImprovementModel(
  ctx: CanvasRenderingContext2D,
  tile: TileData,
  x: number,
  y: number,
  radius: number,
  pitchScale: number
) {
  const imp = tile.improvement;
  if (imp === 'GREAT_WALL') {
    // Great wall line segment
    ctx.beginPath();
    ctx.moveTo(x - radius * 0.4, y);
    ctx.lineTo(x + radius * 0.4, y);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Tower
    ctx.fillStyle = '#b45309';
    ctx.fillRect(x - 5, y - 8, 10, 10);
  } else if (imp === 'FARM') {
    // Green field lines
    ctx.strokeStyle = '#84cc16';
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 5, y - 8 * pitchScale);
      ctx.lineTo(x + i * 5, y + 8 * pitchScale);
      ctx.stroke();
    }
  } else if (imp === 'MINE') {
    // Mine entrance
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.25, 0, Math.PI, true);
    ctx.fill();
  }
}

/**
 * Feature Icon (Wonders, Volcano, Oasis)
 */
function drawFeatureIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  feature: string
) {
  const feat = FEATURE_DATA[feature];
  if (!feat) return;

  ctx.font = `${Math.round(radius * 0.5)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(feat.icon, x, y - radius * 0.1 * pitchScale);
}

/**
 * Water Wave Animation Ripple
 */
function drawWaterWaves(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  animTime: number,
  terrain: string
) {
  const speed = animTime * 0.002;
  const offset = (x + y) * 0.05;

  ctx.strokeStyle = terrain === 'COAST' ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1.5;

  for (let i = 0; i < 2; i++) {
    const waveY = y + Math.sin(speed + offset + i) * 3 * pitchScale;
    ctx.beginPath();
    ctx.arc(x + (i - 0.5) * 10, waveY, radius * 0.25, 0, Math.PI * 0.8);
    ctx.stroke();
  }
}

/**
 * Selection Ring Highlight
 */
function drawSelectionRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  pitchScale: number,
  color: string,
  animTime: number
) {
  const pulse = Math.sin(animTime * 0.005) * 3;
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
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.shadowBlur = 0; // reset
}

/**
 * Yield Badges Overlay (Civ VI Style)
 */
function drawYieldBadges(
  ctx: CanvasRenderingContext2D,
  tile: TileData,
  x: number,
  y: number,
  radius: number
) {
  const yields = calculateTileYields(tile);
  const items: { label: string; count: number; color: string }[] = [];

  if (yields.food > 0) items.push({ label: '🌾', count: yields.food, color: '#84cc16' });
  if (yields.production > 0) items.push({ label: '⚙️', count: yields.production, color: '#f97316' });
  if (yields.gold > 0) items.push({ label: '🪙', count: yields.gold, color: '#eab308' });
  if (yields.science > 0) items.push({ label: '🧪', count: yields.science, color: '#06b6d4' });
  if (yields.culture > 0) items.push({ label: '🎨', count: yields.culture, color: '#a855f7' });
  if (yields.faith > 0) items.push({ label: '🕊️', count: yields.faith, color: '#10b981' });

  if (items.length === 0) return;

  const badgeWidth = items.length * 16 + 8;
  const badgeHeight = 16;
  const bx = x - badgeWidth / 2;
  const by = y + radius * 0.2;

  // Background capsule
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.beginPath();
  ctx.roundRect(bx, by, badgeWidth, badgeHeight, 8);
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Yield text
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  items.forEach((item, index) => {
    const ix = bx + 12 + index * 16;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${item.label}${item.count}`, ix, by + 8);
  });
}

/**
 * Resource Brass Badge
 */
function drawResourceBadge(
  ctx: CanvasRenderingContext2D,
  tile: TileData,
  x: number,
  y: number,
  radius: number
) {
  const res = RESOURCE_DATA[tile.resource];
  if (!res || res.category === 'NONE') return;

  const bSize = radius * 0.28;

  ctx.beginPath();
  ctx.arc(x, y, bSize, 0, Math.PI * 2);
  ctx.fillStyle =
    res.category === 'LUXURY'
      ? '#7e22ce' // Luxury = Purple
      : res.category === 'STRATEGIC'
      ? '#b45309' // Strategic = Gold/Bronze
      : '#0369a1'; // Bonus = Blue
  ctx.fill();

  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = `${Math.round(bSize * 1.1)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(res.icon, x, y);
}

/**
 * Unit Badge
 */
function drawUnitBadge(
  ctx: CanvasRenderingContext2D,
  tile: TileData,
  x: number,
  y: number,
  radius: number
) {
  const unit = UNIT_DATA[tile.unit];
  if (!unit) return;

  const uSize = radius * 0.32;

  ctx.beginPath();
  ctx.arc(x, y, uSize, 0, Math.PI * 2);
  ctx.fillStyle = '#dc2626'; // Unit Red Badge
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = `${Math.round(uSize * 1.2)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(unit.icon, x, y);
}

/**
 * Appeal Badge
 */
function drawAppealBadge(ctx: CanvasRenderingContext2D, tile: TileData, x: number, y: number, radius: number) {
  const appealColor =
    tile.appeal >= 3 ? '#22c55e' : tile.appeal >= 1 ? '#eab308' : tile.appeal >= 0 ? '#f97316' : '#ef4444';

  ctx.beginPath();
  ctx.arc(x, y, radius * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = appealColor;
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${tile.appeal}`, x, y);
}

/**
 * Water Drop Badge
 */
function drawWaterDropBadge(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.font = `${Math.round(radius * 0.3)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('💧', x, y);
}
