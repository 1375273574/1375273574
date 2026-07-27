/**
 * Civ VI Dynamic Camera & Viewport Control Panel
 */

import React, { useState } from 'react';
import { MapSettings, ViewMode } from '../types/civ';
import { civAudio } from '../utils/CivAudioFx';
import {
  Box,
  Map,
  FileText,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Eye,
  Grid,
  Layers,
  Sliders,
  Sparkles,
  Droplets,
  Heart,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface CameraControlsProps {
  settings: MapSettings;
  onUpdateSettings: (newSettings: Partial<MapSettings>) => void;
  onResetView: () => void;
}

export const CameraControls: React.FC<CameraControlsProps> = ({
  settings,
  onUpdateSettings,
  onResetView,
}) => {
  const [isExpanded, setIsExpanded] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 640);

  const handleViewModeChange = (mode: ViewMode) => {
    civAudio.playViewSwitch();
    onUpdateSettings({ viewMode: mode });
  };

  return (
    <div className="absolute left-2 sm:left-4 bottom-2 sm:bottom-4 z-30 flex flex-col space-y-1 max-w-[calc(100vw-80px)] sm:max-w-none select-none">
      {/* Toggle Collapse Button for Mobile */}
      <div className="flex items-center justify-between bg-[#120e0a]/75 backdrop-blur-md px-2 py-1 rounded-lg border border-[#866839]/60 shadow-lg text-amber-200 text-[10px] sm:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full space-x-2 font-bold cursor-pointer"
        >
          <span className="flex items-center space-x-1">
            <Layers className="w-3 h-3 text-amber-400" />
            <span>视角控制</span>
          </span>
          {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>
      </div>

      {isExpanded && (
        <>
          {/* View Mode Selector Tabs */}
          <div className="flex items-center space-x-1 bg-[#120e0a]/75 backdrop-blur-md p-1 rounded-lg border border-[#866839]/60 shadow-lg overflow-x-auto no-scrollbar">
            <button
              onClick={() => handleViewModeChange('3D_ISOMETRIC')}
              className={`px-2 py-1 rounded flex items-center space-x-1 text-[10px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
                settings.viewMode === '3D_ISOMETRIC'
                  ? 'bg-amber-600/90 text-slate-950 border border-amber-300 shadow'
                  : 'text-amber-200/80 hover:bg-[#2e2316]/60 hover:text-amber-100'
              }`}
              title="3D斜视角"
            >
              <Box className="w-3 h-3" />
              <span>3D斜视角</span>
            </button>

            <button
              onClick={() => handleViewModeChange('2D_TOPDOWN')}
              className={`px-2 py-1 rounded flex items-center space-x-1 text-[10px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
                settings.viewMode === '2D_TOPDOWN'
                  ? 'bg-amber-600/90 text-slate-950 border border-amber-300 shadow'
                  : 'text-amber-200/80 hover:bg-[#2e2316]/60 hover:text-amber-100'
              }`}
              title="2D俯视图"
            >
              <Map className="w-3 h-3" />
              <span>2D俯视图</span>
            </button>

            <button
              onClick={() => handleViewModeChange('2D_STRATEGIC')}
              className={`px-2 py-1 rounded flex items-center space-x-1 text-[10px] sm:text-xs font-bold transition-all cursor-pointer shrink-0 ${
                settings.viewMode === '2D_STRATEGIC'
                  ? 'bg-amber-600/90 text-slate-950 border border-amber-300 shadow'
                  : 'text-amber-200/80 hover:bg-[#2e2316]/60 hover:text-amber-100'
              }`}
              title="2D战略视图"
            >
              <FileText className="w-3 h-3" />
              <span>战略视图</span>
            </button>
          </div>

          {/* Camera Pitch & Zoom Controls */}
          <div className="bg-[#120e0a]/75 backdrop-blur-md p-1 sm:p-1.5 rounded-lg border border-[#866839]/60 shadow-lg flex items-center space-x-1.5 sm:space-x-2 text-xs text-amber-200 flex-wrap gap-y-1">
            {/* Pitch Angle Slider (Only for 3D mode) */}
            {settings.viewMode === '3D_ISOMETRIC' && (
              <div className="flex items-center space-x-1 border-r border-[#4d3c22]/60 pr-1.5">
                <Sliders className="w-3 h-3 text-amber-400" />
                <span className="text-[9px] sm:text-[10px] whitespace-nowrap">倾角:{settings.cameraPitch}°</span>
                <input
                  type="range"
                  min="25"
                  max="85"
                  value={settings.cameraPitch}
                  onChange={(e) => onUpdateSettings({ cameraPitch: Number(e.target.value) })}
                  className="w-10 sm:w-14 accent-amber-500 cursor-pointer"
                />
              </div>
            )}

            {/* Zoom Controls */}
            <div className="flex items-center space-x-0.5">
              <button
                onClick={() => onUpdateSettings({ zoom: Math.min(2.5, settings.zoom + 0.2) })}
                className="p-0.5 sm:p-1 rounded bg-[#2e2316]/60 hover:bg-[#453320] border border-[#69512f]/60 transition-all cursor-pointer"
                title="放大"
              >
                <ZoomIn className="w-3 h-3 text-amber-300" />
              </button>
              <span className="text-[9px] sm:text-[10px] px-1 font-mono font-bold text-amber-300">
                {Math.round(settings.zoom * 100)}%
              </span>
              <button
                onClick={() => onUpdateSettings({ zoom: Math.max(0.5, settings.zoom - 0.2) })}
                className="p-0.5 sm:p-1 rounded bg-[#2e2316]/60 hover:bg-[#453320] border border-[#69512f]/60 transition-all cursor-pointer"
                title="缩小"
              >
                <ZoomOut className="w-3 h-3 text-amber-300" />
              </button>
            </div>

            {/* Reset Camera View */}
            <button
              onClick={onResetView}
              className="p-0.5 sm:p-1 rounded bg-[#2e2316]/60 hover:bg-[#453320] border border-[#69512f]/60 text-amber-300 transition-all cursor-pointer"
              title="重置视角到中央"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* Layer Toggles (Map Overlays) */}
          <div className="bg-[#120e0a]/75 backdrop-blur-md p-1 sm:p-1.5 rounded-lg border border-[#866839]/60 shadow-lg flex flex-wrap items-center gap-1 text-[9px] sm:text-[10px] max-w-[260px] sm:max-w-none">
            {/* Toggle Yield Badges */}
            <button
              onClick={() => onUpdateSettings({ showYields: !settings.showYields })}
              className={`px-1.5 py-0.5 rounded flex items-center space-x-0.5 border cursor-pointer transition-all ${
                settings.showYields
                  ? 'bg-amber-950/80 text-amber-200 border-amber-500 font-bold'
                  : 'bg-[#1e1710]/50 text-amber-200/50 border-[#3d2f1b]/50'
              }`}
            >
              <span>🫘 收益</span>
            </button>

            {/* Toggle Resources */}
            <button
              onClick={() => onUpdateSettings({ showResources: !settings.showResources })}
              className={`px-1.5 py-0.5 rounded flex items-center space-x-0.5 border cursor-pointer transition-all ${
                settings.showResources
                  ? 'bg-amber-950/80 text-amber-200 border-amber-500 font-bold'
                  : 'bg-[#1e1710]/50 text-amber-200/50 border-[#3d2f1b]/50'
              }`}
            >
              <span>💎 资源</span>
            </button>

            {/* Toggle Grid Lines */}
            <button
              onClick={() => onUpdateSettings({ showGrid: !settings.showGrid })}
              className={`px-1.5 py-0.5 rounded flex items-center space-x-0.5 border cursor-pointer transition-all ${
                settings.showGrid
                  ? 'bg-amber-950/80 text-amber-200 border-amber-500 font-bold'
                  : 'bg-[#1e1710]/50 text-amber-200/50 border-[#3d2f1b]/50'
              }`}
            >
              <Grid className="w-2.5 h-2.5" />
              <span>网格</span>
            </button>

            {/* Toggle Fog of War */}
            <button
              onClick={() => onUpdateSettings({ showFogOfWar: !settings.showFogOfWar })}
              className={`px-1.5 py-0.5 rounded flex items-center space-x-0.5 border cursor-pointer transition-all ${
                settings.showFogOfWar
                  ? 'bg-amber-950/80 text-amber-200 border-amber-500 font-bold'
                  : 'bg-[#1e1710]/50 text-amber-200/50 border-[#3d2f1b]/50'
              }`}
            >
              <Eye className="w-2.5 h-2.5" />
              <span>迷雾</span>
            </button>

            {/* Toggle Territory Borders */}
            <button
              onClick={() => onUpdateSettings({ showTerritoryBorders: !settings.showTerritoryBorders })}
              className={`px-1.5 py-0.5 rounded flex items-center space-x-0.5 border cursor-pointer transition-all ${
                settings.showTerritoryBorders
                  ? 'bg-amber-950/80 text-amber-200 border-amber-500 font-bold'
                  : 'bg-[#1e1710]/50 text-amber-200/50 border-[#3d2f1b]/50'
              }`}
            >
              <span>🚩 领土</span>
            </button>

            {/* Toggle Fresh Water */}
            <button
              onClick={() => onUpdateSettings({ showFreshWater: !settings.showFreshWater })}
              className={`px-1.5 py-0.5 rounded flex items-center space-x-0.5 border cursor-pointer transition-all ${
                settings.showFreshWater
                  ? 'bg-cyan-950/80 text-cyan-200 border-cyan-500 font-bold'
                  : 'bg-[#1e1710]/50 text-amber-200/50 border-[#3d2f1b]/50'
              }`}
            >
              <Droplets className="w-2.5 h-2.5" />
              <span>淡水</span>
            </button>

            {/* Toggle Appeal */}
            <button
              onClick={() => onUpdateSettings({ showAppealHeatmap: !settings.showAppealHeatmap })}
              className={`px-1.5 py-0.5 rounded flex items-center space-x-0.5 border cursor-pointer transition-all ${
                settings.showAppealHeatmap
                  ? 'bg-emerald-950/80 text-emerald-200 border-emerald-500 font-bold'
                  : 'bg-[#1e1710]/50 text-amber-200/50 border-[#3d2f1b]/50'
              }`}
            >
              <Heart className="w-2.5 h-2.5" />
              <span>魅力</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};
