/**
 * Campaign Canvas Viewport Component
 * Renders Spore Hex Map Canvas, handles Pan/Zoom dragging & Follow Card overlay
 */

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { SporeTileData } from '../types/spore';
import { MapSettings } from '../types/civ';
import { renderSporeMap } from '../utils/sporeRenderer';
import { screenToWorld, worldToScreen, pixelToAxial, axialToPixel, ScreenPoint } from '../utils/hexMath';
import { TileFollowCard } from './TileFollowCard';
import { TileDetailModal } from './TileDetailModal';
import { CameraControls } from './CameraControls';

interface SporeCampaignCanvasProps {
  tiles: SporeTileData[];
  selectedTileId: string | null;
  onSelectTile: (id: string | null) => void;
  onExpandToTile: (tileId: string) => void;
  onAssimilateTile: (tileId: string) => void;
  onEvolveColonyNexus?: (tileId: string) => void;
}

export const SporeCampaignCanvas: React.FC<SporeCampaignCanvasProps> = ({
  tiles,
  selectedTileId,
  onSelectTile,
  onExpandToTile,
  onAssimilateTile,
  onEvolveColonyNexus,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [settings, setSettings] = useState<MapSettings>({
    showYields: false,
    showResources: true,
    showGrid: true,
    showFogOfWar: true,
    showFreshWater: false,
    showAppealHeatmap: false,
    showTerritoryBorders: true,
    viewMode: '3D_ISOMETRIC',
    cameraPitch: 45,
    cameraYaw: 0,
    zoom: 1.1,
    panX: 0,
    panY: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<ScreenPoint>({ x: 0, y: 0 });
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [viewportSize, setViewportSize] = useState({ width: 360, height: 600 });

  // ResizeObserver for canvas dimensions
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setViewportSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Main Render Loop
  useEffect(() => {
    let animFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      canvas.width = viewportSize.width;
      canvas.height = viewportSize.height;

      renderSporeMap(
        ctx,
        tiles,
        selectedTileId,
        null,
        settings,
        viewportSize.width,
        viewportSize.height,
        Date.now()
      );

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animFrameId);
  }, [tiles, selectedTileId, settings, viewportSize]);

  // Handle Drag / Pointer Interactions
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(false);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.buttons !== 1) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      setIsDragging(true);
      setSettings((prev) => ({
        ...prev,
        panX: prev.panX + dx / prev.zoom,
        panY: prev.panY + dy / prev.zoom,
      }));
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) {
      // Precise Hex Tile Picker
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const world = screenToWorld(mouseX, mouseY, settings, viewportSize.width, viewportSize.height);
      const axial = pixelToAxial(world.x, world.y);

      const hitTile = tiles.find((t) => t.q === axial.q && t.r === axial.r);
      if (hitTile) {
        onSelectTile(hitTile.id);
      } else {
        onSelectTile(null);
      }
    }
  };

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    setSettings((prev) => ({
      ...prev,
      zoom: Math.min(2.5, Math.max(0.5, prev.zoom * zoomFactor)),
    }));
  };

  const selectedTile = tiles.find((t) => t.id === selectedTileId) || null;

  // Calculate screen position for follow card
  let followCardPos: ScreenPoint | null = null;
  if (selectedTile) {
    const basePos = axialToPixel(selectedTile.q, selectedTile.r);
    followCardPos = worldToScreen(
      basePos.x,
      basePos.y,
      selectedTile.isHill ? 2 : 1,
      settings,
      viewportSize.width,
      viewportSize.height
    );
  }

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      className="relative w-full h-full bg-[#0a0d12] overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Camera Tilt & Mode Controls */}
      <CameraControls
        settings={settings}
        onUpdateSettings={(newSet) => setSettings((prev) => ({ ...prev, ...newSet }))}
        onResetView={() => setSettings((prev) => ({ ...prev, panX: 0, panY: 0, zoom: 1.1 }))}
      />

      {/* Compact Tile Follow Card (Attached near tile, fades on drag) */}
      <TileFollowCard
        tile={selectedTile}
        screenPos={followCardPos}
        viewportSize={viewportSize}
        isDragging={isDragging}
        onClose={() => onSelectTile(null)}
        onOpenDetails={() => setShowDetailModal(true)}
        onExpandToTile={onExpandToTile}
        onAssimilateTile={onAssimilateTile}
      />

      {/* Complete Tile Breakdown & Human Threat Modal */}
      {showDetailModal && selectedTile && (
        <TileDetailModal
          tile={selectedTile}
          onClose={() => setShowDetailModal(false)}
          onExpandToTile={onExpandToTile}
          onAssimilateTile={onAssimilateTile}
          onEvolveColonyNexus={onEvolveColonyNexus}
        />
      )}
    </div>
  );
};
