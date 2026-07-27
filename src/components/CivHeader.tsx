/**
 * Civ VI Top Header Bar Component
 */

import React from 'react';
import { TileData, CivNation } from '../types/civ';
import { CIV_NATIONS, calculateTileYields } from '../data/civData';
import { Sparkles, Globe, Edit3, Trophy, Compass, Shield, Flame, RotateCcw } from 'lucide-react';

interface CivHeaderProps {
  tiles: TileData[];
  currentTurn: number;
  currentNationId: string;
  onNationChange: (nationId: string) => void;
  presetMap: string;
  onPresetChange: (preset: 'EARTH' | 'PANGAEA' | 'ARCHIPELAGO' | 'HIGHLANDS') => void;
  onOpenEditor: () => void;
  onNextTurn: () => void;
  onResetMap: () => void;
}

export const CivHeader: React.FC<CivHeaderProps> = ({
  tiles,
  currentTurn,
  currentNationId,
  onNationChange,
  presetMap,
  onPresetChange,
  onOpenEditor,
  onNextTurn,
  onResetMap,
}) => {
  const currentNation: CivNation = CIV_NATIONS[currentNationId] || CIV_NATIONS.CHINA;

  // Calculate global yields across owned tiles
  const ownedTiles = tiles.filter((t) => t.ownerId === currentNationId);
  const cityCount = tiles.filter((t) => t.district === 'CITY_CENTER' && t.ownerId === currentNationId).length;

  let totalScience = 0;
  let totalCulture = 0;
  let totalGold = 0;
  let totalFaith = 0;
  let totalFood = 0;
  let totalProd = 0;

  ownedTiles.forEach((tile) => {
    const y = calculateTileYields(tile);
    totalScience += y.science;
    totalCulture += y.culture;
    totalGold += y.gold;
    totalFaith += y.faith;
    totalFood += y.food;
    totalProd += y.production;
  });

  // Calculate strategic resource stock
  const ironCount = ownedTiles.filter((t) => t.resource === 'IRON').length * 20;
  const horseCount = ownedTiles.filter((t) => t.resource === 'HORSES').length * 20;
  const coalCount = ownedTiles.filter((t) => t.resource === 'COAL').length * 15;
  const oilCount = ownedTiles.filter((t) => t.resource === 'OIL').length * 10;

  // Era determination based on turns
  const eraName =
    currentTurn < 30
      ? '远古时代'
      : currentTurn < 80
      ? '古典时代'
      : currentTurn < 150
      ? '中世纪时代'
      : currentTurn < 250
      ? '工业时代'
      : '原子能时代';

  return (
    <header className="relative z-30 flex flex-col bg-gradient-to-r from-[#17130e] via-[#241c14] to-[#17130e] text-[#f2e9d8] border-b-2 border-[#866839] px-2 sm:px-4 py-1.5 shadow-2xl select-none">
      {/* Row 1: Nation, Selector, Presets & Action Buttons */}
      <div className="flex items-center justify-between gap-1.5 sm:gap-3 flex-wrap">
        {/* Left: Civilization & Leader Info */}
        <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
          <div
            className="flex items-center space-x-1.5 px-2 py-1 rounded-lg border border-[#866839] bg-[#120f0b] shadow-inner"
            style={{ borderColor: currentNation.primaryColor }}
          >
            <span className="text-xl sm:text-2xl">{currentNation.icon}</span>
            <div>
              <div className="flex items-center space-x-1 sm:space-x-2">
                <span className="font-bold text-amber-200 text-xs sm:text-sm tracking-wide">{currentNation.name}</span>
                <span className="text-[10px] sm:text-xs px-1 py-0.2 rounded bg-[#2a2117] text-amber-400/80 border border-amber-900/50">
                  {currentNation.leader}
                </span>
              </div>
              <div className="text-[10px] sm:text-[11px] text-amber-200/60 flex items-center space-x-1.5">
                <span>{eraName}</span>
                <span>•</span>
                <span className="text-amber-400">城市: {cityCount}</span>
              </div>
            </div>
          </div>

          {/* Civ Switcher */}
          <select
            value={currentNationId}
            onChange={(e) => onNationChange(e.target.value)}
            className="bg-[#1f1811] text-amber-200 text-[11px] sm:text-xs border border-[#634e2c] rounded px-1.5 py-1 focus:outline-none focus:border-amber-400 cursor-pointer max-w-[110px] sm:max-w-none"
          >
            {Object.values(CIV_NATIONS).map((n) => (
              <option key={n.id} value={n.id}>
                {n.icon} {n.name}
              </option>
            ))}
          </select>
        </div>

        {/* Right: Map Presets & Action Controls */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0 my-0.5">
          {/* Map Preset Selector */}
          <div className="flex items-center space-x-1 bg-[#1a140e] border border-[#594425] rounded px-1.5 py-1 text-[11px] sm:text-xs">
            <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
            <select
              value={presetMap}
              onChange={(e) => onPresetChange(e.target.value as 'EARTH' | 'PANGAEA' | 'ARCHIPELAGO' | 'HIGHLANDS')}
              className="bg-transparent text-amber-200 focus:outline-none cursor-pointer text-[11px] sm:text-xs"
            >
              <option value="EARTH">🌍 地球</option>
              <option value="PANGAEA">🌋 盘古</option>
              <option value="ARCHIPELAGO">⛵ 群岛</option>
              <option value="HIGHLANDS">🏔️ 高地</option>
            </select>
          </div>

          {/* Map Brush Editor Modal Toggle */}
          <button
            onClick={onOpenEditor}
            className="flex items-center space-x-1 px-2 py-1 bg-[#2e2316] hover:bg-[#423321] text-amber-200 text-[11px] sm:text-xs border border-[#6b532d] rounded transition-all cursor-pointer shadow active:scale-95"
            title="地图编辑器"
          >
            <Edit3 className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xs:inline sm:inline">刷子</span>
          </button>

          {/* Next Turn Button */}
          <button
            onClick={onNextTurn}
            className="flex items-center space-x-1 px-2.5 py-1 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-[11px] sm:text-xs rounded-lg shadow-lg border border-amber-300 transition-all active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">回合 ({currentTurn})</span>
          </button>
        </div>
      </div>

      {/* Row 2: Scrollable Yield & Resource Bar (Optimized for 1080x1920 vertical layout) */}
      <div className="flex items-center justify-between mt-1 pt-1 border-t border-[#3a2d1a]/70 gap-2 overflow-x-auto no-scrollbar text-[11px] font-semibold">
        <div className="flex items-center space-x-3 bg-[#14100b] px-3 py-1 rounded-full border border-[#524125] shrink-0">
          {/* Science */}
          <div className="flex items-center space-x-1 text-cyan-400" title="科技值 / 回合">
            <span>🧪</span>
            <span>+{totalScience}</span>
          </div>

          {/* Culture */}
          <div className="flex items-center space-x-1 text-purple-400" title="文化值 / 回合">
            <span>🎨</span>
            <span>+{totalCulture}</span>
          </div>

          {/* Gold */}
          <div className="flex items-center space-x-1 text-amber-400" title="金币">
            <span>🪙</span>
            <span>{totalGold * 10 + 150} (+{totalGold})</span>
          </div>

          {/* Faith */}
          <div className="flex items-center space-x-1 text-emerald-400" title="信仰值 / 回合">
            <span>🕊️</span>
            <span>+{totalFaith}</span>
          </div>

          {/* Production & Food */}
          <div className="flex items-center space-x-1 text-orange-400" title="生产力">
            <span>⚙️</span>
            <span>+{totalProd}</span>
          </div>
          <div className="flex items-center space-x-1 text-lime-400" title="食物">
            <span>🌾</span>
            <span>+{totalFood}</span>
          </div>
        </div>

        {/* Strategic Stocks */}
        <div className="flex items-center space-x-2 px-2.5 py-1 bg-[#120e0a] rounded-full border border-[#3a2d1a] text-amber-100/80 text-[10px] shrink-0">
          <span title="马匹">🐎 {horseCount}</span>
          <span title="铁矿">⚔️ {ironCount}</span>
          <span title="煤炭">⬛ {coalCount}</span>
          <span title="石油">🛢️ {oilCount}</span>
        </div>
      </div>
    </header>
  );
};
