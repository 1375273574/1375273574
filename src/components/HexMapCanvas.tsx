/**
 * Main Hexagonal World Map Canvas Viewport Component
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { TileData, MapSettings } from '../types/civ';
import { renderCivMap, screenToWorld, worldToScreen, axialToPixel, pixelToAxial, HEX_RADIUS } from '../utils/hexMath';
import { civAudio } from '../utils/CivAudioFx';
import { TileDetailDrawer } from './TileDetailDrawer';

interface HexMapCanvasProps {
  tiles: TileData[];
  selectedTileId: string | null;
  onSelectTile: (tileId: string | null) => void;
  settings: MapSettings;
  onUpdateSettings: (newSettings: Partial<MapSettings>) => void;
  onUpdateTile: (tile: TileData) => void;
  activeBrush: {
    terrain?: any;
    feature?: any;
    resource?: any;
    improvement?: any;
    district?: any;
  };
  currentNationId: string;
}

export const HexMapCanvas: React.FC<HexMapCanvasProps> = ({
  tiles,
  selectedTileId,
  onSelectTile,
  settings,
  onUpdateSettings,
  onUpdateTile,
  activeBrush,
  currentNationId,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [hoveredTileId, setHoveredTileId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const [containerSize, setContainerSize] = useState({ width: 1000, height: 700 });
  const [selectedTileScreenPos, setSelectedTileScreenPos] = useState<{ x: number; y: number } | null>(null);

  // Handle ResizeObserver & container size tracking
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      setContainerSize({
        width: container.clientWidth,
        height: container.clientHeight,
      });
    };
    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      updateSize();
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);

  // Animation render loop
  useEffect(() => {
    let animId: number;

    const render = (time: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          renderCivMap(
            ctx,
            tiles,
            selectedTileId,
            hoveredTileId,
            settings,
            canvas.width,
            canvas.height,
            time
          );
        }
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [tiles, selectedTileId, hoveredTileId, settings]);

  // Recalculate selected tile's screen position whenever tile, settings, or camera moves
  useEffect(() => {
    if (!selectedTileId || !canvasRef.current) {
      setSelectedTileScreenPos(null);
      return;
    }
    const canvas = canvasRef.current;
    const tile = tiles.find((t) => t.id === selectedTileId);
    if (!tile) {
      setSelectedTileScreenPos(null);
      return;
    }

    const worldPos = axialToPixel(tile.q, tile.r, HEX_RADIUS);
    const pos = worldToScreen(
      worldPos.x,
      worldPos.y,
      tile.elevationHeight,
      settings,
      canvas.width,
      canvas.height
    );
    setSelectedTileScreenPos(pos);
  }, [tiles, selectedTileId, settings, containerSize]);

  // Convert Screen Event to Tile ID
  const getTileAtEvent = useCallback(
    (clientX: number, clientY: number): TileData | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;

      const rect = canvas.getBoundingClientRect();
      const screenX = clientX - rect.left;
      const screenY = clientY - rect.top;

      const world = screenToWorld(screenX, screenY, settings, canvas.width, canvas.height);
      const axial = pixelToAxial(world.x, world.y);

      return tiles.find((t) => t.q === axial.q && t.r === axial.r) || null;
    },
    [tiles, settings]
  );

  const [touchStartDist, setTouchStartDist] = useState<number | null>(null);
  const [touchStartPos, setTouchStartPos] = useState<{ x: number; y: number } | null>(null);

  // Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return; // Left click only
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isDragging) {
      const dx = (e.clientX - dragStart.x) / settings.zoom;
      const dy = (e.clientY - dragStart.y) / settings.zoom;

      onUpdateSettings({
        panX: settings.panX + dx,
        panY: settings.panY + dy,
      });

      setDragStart({ x: e.clientX, y: e.clientY });
    } else {
      const tile = getTileAtEvent(e.clientX, e.clientY);
      setHoveredTileId(tile ? tile.id : null);
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) {
      // Check if distance was small enough to count as a click
      const dist = Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y);
      if (dist < 5) {
        const tile = getTileAtEvent(e.clientX, e.clientY);
        if (tile) {
          // If brush editor active, paint!
          if (
            activeBrush.terrain ||
            activeBrush.feature ||
            activeBrush.resource ||
            activeBrush.improvement ||
            activeBrush.district
          ) {
            civAudio.playBuild();
            onUpdateTile({
              ...tile,
              ...(activeBrush.terrain ? { terrain: activeBrush.terrain } : {}),
              ...(activeBrush.feature ? { feature: activeBrush.feature } : {}),
              ...(activeBrush.resource ? { resource: activeBrush.resource } : {}),
              ...(activeBrush.improvement ? { improvement: activeBrush.improvement } : {}),
              ...(activeBrush.district ? { district: activeBrush.district } : {}),
            });
          } else {
            civAudio.playSelectTile();
            onSelectTile(tile.id);
          }
        }
      }
    }
    setIsDragging(false);
  };

  // Touch Handlers for Mobile & Portrait Touchscreens (1080x1920)
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setTouchStartPos({ x: touch.clientX, y: touch.clientY });
      setDragStart({ x: touch.clientX, y: touch.clientY });
      setIsDragging(true);
      setTouchStartDist(null);
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDist(dist);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1 && isDragging) {
      const touch = e.touches[0];
      const dx = (touch.clientX - dragStart.x) / settings.zoom;
      const dy = (touch.clientY - dragStart.y) / settings.zoom;

      onUpdateSettings({
        panX: settings.panX + dx,
        panY: settings.panY + dy,
      });

      setDragStart({ x: touch.clientX, y: touch.clientY });
    } else if (e.touches.length === 2 && touchStartDist !== null) {
      const currentDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scale = currentDist / touchStartDist;
      const zoomDelta = (scale - 1) * 0.5;
      const newZoom = Math.min(2.5, Math.max(0.5, settings.zoom + zoomDelta));
      onUpdateSettings({ zoom: newZoom });
      setTouchStartDist(currentDist);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (touchStartPos && e.changedTouches.length > 0) {
      const touch = e.changedTouches[0];
      const dist = Math.hypot(touch.clientX - touchStartPos.x, touch.clientY - touchStartPos.y);
      if (dist < 8) {
        // Tap event
        const tile = getTileAtEvent(touch.clientX, touch.clientY);
        if (tile) {
          if (
            activeBrush.terrain ||
            activeBrush.feature ||
            activeBrush.resource ||
            activeBrush.improvement ||
            activeBrush.district
          ) {
            civAudio.playBuild();
            onUpdateTile({
              ...tile,
              ...(activeBrush.terrain ? { terrain: activeBrush.terrain } : {}),
              ...(activeBrush.feature ? { feature: activeBrush.feature } : {}),
              ...(activeBrush.resource ? { resource: activeBrush.resource } : {}),
              ...(activeBrush.improvement ? { improvement: activeBrush.improvement } : {}),
              ...(activeBrush.district ? { district: activeBrush.district } : {}),
            });
          } else {
            civAudio.playSelectTile();
            onSelectTile(tile.id);
          }
        }
      }
    }
    setIsDragging(false);
    setTouchStartPos(null);
    setTouchStartDist(null);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomDelta = e.deltaY < 0 ? 0.12 : -0.12;
    const newZoom = Math.min(2.5, Math.max(0.5, settings.zoom + zoomDelta));
    onUpdateSettings({ zoom: newZoom });
  };

  const selectedTile = tiles.find((t) => t.id === selectedTileId) || null;

  return (
    <div ref={containerRef} className="relative w-full h-full bg-[#0b1320] overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseLeave={() => {
          setIsDragging(false);
          setHoveredTileId(null);
        }}
        onWheel={handleWheel}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Tile Detail Popover statically docked in viewport */}
      <TileDetailDrawer
        tile={selectedTile}
        screenPos={selectedTileScreenPos}
        containerSize={containerSize}
        onClose={() => onSelectTile(null)}
        onUpdateTile={onUpdateTile}
        currentNationId={currentNationId}
        isDragging={isDragging}
      />
    </div>
  );
};
