/**
 * Civ VI World Minimap Component
 */

import React, { useRef, useEffect, useState } from 'react';
import { TileData, MapSettings } from '../types/civ';
import { TERRAIN_DATA, CIV_NATIONS } from '../data/civData';
import { axialToPixel } from '../utils/hexMath';
import { Compass, ChevronDown, ChevronUp, Map as MapIcon } from 'lucide-react';

interface MinimapProps {
  tiles: TileData[];
  settings: MapSettings;
  onMoveCamera: (panX: number, panY: number) => void;
}

export const Minimap: React.FC<MinimapProps> = ({ tiles, settings, onMoveCamera }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isOpen, setIsOpen] = useState(false); // Collapsed by default on mobile, open on desktop

  useEffect(() => {
    if (!isOpen && window.innerWidth < 640) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (tiles.length === 0) return;

    // Calculate map bounds
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;

    tiles.forEach((tile) => {
      const pos = axialToPixel(tile.q, tile.r, 10);
      if (pos.x < minX) minX = pos.x;
      if (pos.x > maxX) maxX = pos.x;
      if (pos.y < minY) minY = pos.y;
      if (pos.y > maxY) maxY = pos.y;
    });

    const mapWidth = maxX - minX + 20;
    const mapHeight = maxY - minY + 20;

    const scaleX = canvas.width / mapWidth;
    const scaleY = canvas.height / mapHeight;
    const scale = Math.min(scaleX, scaleY);

    // Draw tiles
    tiles.forEach((tile) => {
      const pos = axialToPixel(tile.q, tile.r, 10);
      const mx = (pos.x - minX + 10) * scale;
      const my = (pos.y - minY + 10) * scale;

      const terrain = TERRAIN_DATA[tile.terrain];
      let color = terrain.color;

      if (tile.ownerId && CIV_NATIONS[tile.ownerId]) {
        color = CIV_NATIONS[tile.ownerId].primaryColor;
      }

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(mx, my, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw camera viewport box
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    const vx = canvas.width / 2 - settings.panX * scale * 0.15;
    const vy = canvas.height / 2 - settings.panY * scale * 0.15;
    const vw = (canvas.width / settings.zoom) * 0.25;
    const vh = (canvas.height / settings.zoom) * 0.25;

    ctx.strokeRect(vx - vw / 2, vy - vh / 2, vw, vh);
  }, [tiles, settings, isOpen]);

  const handleMinimapClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const targetPanX = -(clickX - canvas.width / 2) * 8;
    const targetPanY = -(clickY - canvas.height / 2) * 8;

    onMoveCamera(targetPanX, targetPanY);
  };

  return (
    <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 z-30 bg-[#120e0a]/75 border border-[#866839]/60 rounded-lg p-1 shadow-lg backdrop-blur-md select-none">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-1 pb-1 text-[10px] font-bold text-amber-300 cursor-pointer sm:cursor-default"
      >
        <span className="flex items-center space-x-1">
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">世界小地图</span>
          <span className="sm:hidden">地图</span>
        </span>
        <button className="sm:hidden text-amber-300">
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <MapIcon className="w-3.5 h-3.5" />}
        </button>
      </div>

      <div className={`${isOpen ? 'block' : 'hidden sm:block'}`}>
        <canvas
          ref={canvasRef}
          width={130}
          height={85}
          onClick={handleMinimapClick}
          className="rounded border border-[#4d3c22] cursor-pointer hover:border-amber-400 transition-all"
        />
      </div>
    </div>
  );
};
