/**
 * Civ VI Secondary UI - Floating Hex Tile Popover Card attached to Clicked Tile
 */

import React, { useState } from 'react';
import { TileData, ImprovementType, DistrictType, ResourceType, FeatureType, UnitType } from '../types/civ';
import {
  TERRAIN_DATA,
  FEATURE_DATA,
  RESOURCE_DATA,
  IMPROVEMENT_DATA,
  DISTRICT_DATA,
  UNIT_DATA,
  CIV_NATIONS,
  calculateTileYields,
} from '../data/civData';
import { civAudio } from '../utils/CivAudioFx';
import {
  X,
  Pickaxe,
  Hammer,
  TreePine,
  Shield,
  Sparkles,
  Award,
  Flag,
  ChevronRight,
  Zap,
  Compass,
} from 'lucide-react';

interface TileDetailDrawerProps {
  tile: TileData | null;
  screenPos: { x: number; y: number } | null;
  containerSize?: { width: number; height: number };
  onClose: () => void;
  onUpdateTile: (updatedTile: TileData) => void;
  currentNationId: string;
  isDragging?: boolean;
}

export const TileDetailDrawer: React.FC<TileDetailDrawerProps> = ({
  tile,
  screenPos,
  containerSize = { width: 1000, height: 700 },
  onClose,
  onUpdateTile,
  currentNationId,
  isDragging = false,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'build' | 'military'>('overview');

  if (!tile) return null;

  const terrain = TERRAIN_DATA[tile.terrain];
  const feature = FEATURE_DATA[tile.feature];
  const resource = RESOURCE_DATA[tile.resource];
  const currentImprovement = IMPROVEMENT_DATA[tile.improvement];
  const currentDistrict = DISTRICT_DATA[tile.district];
  const yields = calculateTileYields(tile);

  const ownerNation = tile.ownerId ? CIV_NATIONS[tile.ownerId] : null;

  // Tactical stats
  const movementCost = terrain.movementCost + (tile.isHill ? 1 : 0) + feature.movementCostAdd;
  const defenseMod = terrain.defenseModifier + (tile.isHill ? 15 : 0) + feature.defenseModifierAdd;

  // Actions
  const handleBuildImprovement = (impType: ImprovementType) => {
    civAudio.playBuild();
    onUpdateTile({
      ...tile,
      improvement: impType,
      ownerId: tile.ownerId || currentNationId,
    });
  };

  const handleBuildDistrict = (distType: DistrictType, customName?: string) => {
    civAudio.playBuild();
    onUpdateTile({
      ...tile,
      district: distType,
      districtName: customName || (distType === 'CITY_CENTER' ? '新城市' : DISTRICT_DATA[distType].name),
      cityName: distType === 'CITY_CENTER' ? tile.cityName || '新都' : tile.cityName,
      ownerId: tile.ownerId || currentNationId,
    });
  };

  const handleHarvestResource = () => {
    civAudio.playHarvest();
    onUpdateTile({
      ...tile,
      resource: 'NONE',
    });
  };

  const handleClearFeature = () => {
    civAudio.playHarvest();
    onUpdateTile({
      ...tile,
      feature: 'NONE',
    });
  };

  const handleSpawnUnit = (unitType: UnitType) => {
    civAudio.playSelectTile();
    onUpdateTile({
      ...tile,
      unit: unitType,
      unitOwnerId: currentNationId,
    });
  };

  const handleToggleOwnership = () => {
    civAudio.playSelectTile();
    onUpdateTile({
      ...tile,
      ownerId: tile.ownerId === currentNationId ? undefined : currentNationId,
    });
  };

  return (
    <>
      {/* 1. Target Indicator Ring directly over clicked tile center */}
      {screenPos && (
        <div
          className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 transition-opacity duration-150 ${
            isDragging ? 'opacity-30' : 'opacity-100'
          }`}
          style={{ left: screenPos.x, top: screenPos.y }}
        >
          <div className="w-8 h-8 rounded-full border-2 border-amber-400 bg-amber-400/20 animate-ping" />
          <div className="w-3 h-3 -mt-5.5 -ml-1.5 rounded-full border border-amber-300 bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.9)]" />
        </div>
      )}

      {/* 2. Static Tile Detail Card Docked in Top-Right Corner */}
      <div
        className={`absolute z-40 top-2 right-2 sm:top-3 sm:right-4 w-[calc(100vw-24px)] max-w-[220px] sm:max-w-[250px] bg-[#120e0a]/80 backdrop-blur-md text-[#f2e9d8] border border-amber-500/40 rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden transition-all duration-200 ${
          isDragging ? 'opacity-15 pointer-events-none scale-95' : 'opacity-100 scale-100'
        }`}
      >
        {/* Header Banner */}
        <div className="relative p-1.5 sm:p-2 border-b border-[#5e492b]/60 bg-gradient-to-r from-[#2a2016]/80 via-[#1f170f]/80 to-[#2a2016]/80">
          <button
            onClick={onClose}
            className="absolute top-1.5 right-1.5 p-0.5 rounded-full text-amber-300/70 hover:text-amber-100 hover:bg-[#3d2f20]/60 transition-all cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center space-x-1.5">
            {/* Terrain Badge */}
            <div className="w-7 h-7 rounded-md bg-[#0e0b08]/80 border border-[#866839]/80 flex items-center justify-center text-sm shadow-inner shrink-0">
              {currentDistrict.icon || feature.icon || terrain.strategicSymbol}
            </div>

            <div className="min-w-0 flex-1 pr-3">
              <div className="flex items-center space-x-1">
                <h2 className="text-[11px] sm:text-xs font-bold text-amber-200 truncate tracking-wide">
                  {tile.cityName ? `城市: ${tile.cityName}` : `${terrain.name} ${tile.isHill ? '(丘陵)' : ''}`}
                </h2>
                <span className="text-[8px] px-1 py-0.2 rounded bg-[#382b1d]/80 text-amber-400 border border-[#69512f]/60 shrink-0 font-mono">
                  q:{tile.q},r:{tile.r}
                </span>
              </div>

              {/* Subtitle / Owner */}
              <div className="text-[9px] text-amber-200/70 mt-0.5 flex items-center space-x-1 truncate">
                {ownerNation ? (
                  <span className="flex items-center space-x-1 truncate" style={{ color: ownerNation.primaryColor }}>
                    <span>{ownerNation.icon}</span>
                    <span className="truncate">{ownerNation.name} 领土</span>
                  </span>
                ) : (
                  <span className="text-amber-400/60">中立野外地块</span>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center space-x-1 mt-1.5 pt-1 border-t border-[#423422]/60 text-[9px] sm:text-[10px] font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-0.5 rounded text-center transition-all cursor-pointer flex items-center justify-center space-x-0.5 ${
                activeTab === 'overview'
                  ? 'bg-amber-600/90 text-slate-950 font-bold shadow'
                  : 'bg-[#1e1710]/60 hover:bg-[#2c2217]/80 text-amber-200/80'
              }`}
            >
              <Sparkles className="w-2.5 h-2.5" />
              <span>概览</span>
            </button>

            <button
              onClick={() => setActiveTab('build')}
              className={`flex-1 py-0.5 rounded text-center transition-all cursor-pointer flex items-center justify-center space-x-0.5 ${
                activeTab === 'build'
                  ? 'bg-amber-600/90 text-slate-950 font-bold shadow'
                  : 'bg-[#1e1710]/60 hover:bg-[#2c2217]/80 text-amber-200/80'
              }`}
            >
              <Hammer className="w-2.5 h-2.5" />
              <span>建设</span>
            </button>

            <button
              onClick={() => setActiveTab('military')}
              className={`flex-1 py-0.5 rounded text-center transition-all cursor-pointer flex items-center justify-center space-x-0.5 ${
                activeTab === 'military'
                  ? 'bg-amber-600/90 text-slate-950 font-bold shadow'
                  : 'bg-[#1e1710]/60 hover:bg-[#2c2217]/80 text-amber-200/80'
              }`}
            >
              <Flag className="w-2.5 h-2.5" />
              <span>军事</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-1.5 sm:p-2 max-h-[32vh] sm:max-h-[38vh] overflow-y-auto space-y-1.5 text-[10px] no-scrollbar">
          {/* TAB 1: OVERVIEW & YIELDS */}
          {activeTab === 'overview' && (
            <div className="space-y-1.5">
              {/* YIELD MATRIX */}
              <div className="p-1.5 bg-[#110e0a]/60 rounded-md border border-[#483822]/60">
                <div className="flex items-center justify-between pb-1 border-b border-[#332717]/60 mb-1 text-[10px]">
                  <span className="font-bold text-amber-300 flex items-center space-x-1">
                    <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                    <span>地格总产出</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1 text-center">
                  <div className="p-0.5 bg-[#1a140d]/60 rounded border border-lime-900/40">
                    <div className="text-lime-400 text-[9px] font-semibold">🌾 食物</div>
                    <div className="text-xs font-bold text-white">{yields.food}</div>
                  </div>
                  <div className="p-0.5 bg-[#1a140d]/60 rounded border border-orange-900/40">
                    <div className="text-orange-400 text-[9px] font-semibold">⚙️ 生产</div>
                    <div className="text-xs font-bold text-white">{yields.production}</div>
                  </div>
                  <div className="p-0.5 bg-[#1a140d]/60 rounded border border-amber-900/40">
                    <div className="text-amber-400 text-[9px] font-semibold">🪙 金币</div>
                    <div className="text-xs font-bold text-white">{yields.gold}</div>
                  </div>
                  <div className="p-0.5 bg-[#1a140d]/60 rounded border border-cyan-900/40">
                    <div className="text-cyan-400 text-[9px] font-semibold">🧪 科技</div>
                    <div className="text-xs font-bold text-white">{yields.science}</div>
                  </div>
                  <div className="p-0.5 bg-[#1a140d]/60 rounded border border-purple-900/40">
                    <div className="text-purple-400 text-[9px] font-semibold">🎨 文化</div>
                    <div className="text-xs font-bold text-white">{yields.culture}</div>
                  </div>
                  <div className="p-0.5 bg-[#1a140d]/60 rounded border border-emerald-900/40">
                    <div className="text-emerald-400 text-[9px] font-semibold">🕊️ 信仰</div>
                    <div className="text-xs font-bold text-white">{yields.faith}</div>
                  </div>
                </div>
              </div>

              {/* TACTICAL METRICS */}
              <div className="p-1.5 bg-[#110e0a]/60 rounded-md border border-[#483822]/60 space-y-1">
                <div className="font-bold text-amber-300 pb-0.5 border-b border-[#332717]/60 flex items-center justify-between text-[10px]">
                  <span>战术与地理</span>
                  <span className="text-[#a89060] text-[9px]">
                    {tile.freshWater ? '💧 淡水水源' : '🚫 无淡水'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1 text-[9px]">
                  <div className="flex items-center justify-between p-1 bg-[#1a140d]/60 rounded">
                    <span className="text-amber-200/70 flex items-center space-x-0.5">
                      <Shield className="w-2.5 h-2.5 text-amber-400" />
                      <span>防御:</span>
                    </span>
                    <span className="font-bold text-amber-300">
                      {defenseMod >= 0 ? `+${defenseMod}%` : `${defenseMod}%`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-1 bg-[#1a140d]/60 rounded">
                    <span className="text-amber-200/70 flex items-center space-x-0.5">
                      <Zap className="w-2.5 h-2.5 text-amber-400" />
                      <span>移动:</span>
                    </span>
                    <span className="font-bold text-amber-300">
                      {movementCost > 50 ? '不可通行' : `${movementCost} 点`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-1 bg-[#1a140d]/60 rounded">
                    <span className="text-amber-200/70 flex items-center space-x-0.5">
                      <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                      <span>魅力:</span>
                    </span>
                    <span className="font-bold text-emerald-400">
                      {tile.appeal >= 3 ? '3(惊艳)' : tile.appeal >= 1 ? '1(迷人)' : '0(普通)'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-1 bg-[#1a140d]/60 rounded">
                    <span className="text-amber-200/70 flex items-center space-x-0.5">
                      <Compass className="w-2.5 h-2.5 text-amber-400" />
                      <span>地貌:</span>
                    </span>
                    <span className="font-bold text-amber-200 truncate">
                      {feature.name !== '无' ? feature.name : '标准开阔'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BUILD & IMPROVEMENTS */}
          {activeTab === 'build' && (
            <div className="space-y-1.5">
              {/* RESOURCE STATUS */}
              <div className="p-1.5 bg-[#110e0a]/60 rounded-md border border-[#483822]/60 space-y-1">
                <div className="font-bold text-amber-300 pb-0.5 border-b border-[#332717]/60 flex items-center justify-between text-[10px]">
                  <span className="flex items-center space-x-1">
                    <Award className="w-3 h-3 text-amber-400" />
                    <span>天然资源</span>
                  </span>
                  <span className="text-[8px] px-1 py-0.2 rounded bg-amber-950/80 text-amber-300 border border-amber-800/60">
                    {resource.category === 'LUXURY'
                      ? '奢侈'
                      : resource.category === 'STRATEGIC'
                      ? '战略'
                      : resource.category === 'BONUS'
                      ? '附加'
                      : '无'}
                  </span>
                </div>

                {tile.resource !== 'NONE' ? (
                  <div className="bg-[#1a140d]/60 p-1 rounded border border-[#524125]/60 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-lg">{resource.icon}</span>
                      <div>
                        <div className="font-bold text-amber-200 text-[10px]">{resource.name}</div>
                        <div className="text-[8px] text-amber-200/60">
                          需: {IMPROVEMENT_DATA[resource.requiredImprovement].name}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleHarvestResource}
                      className="px-1.5 py-0.5 bg-red-950/70 hover:bg-red-900 text-red-200 text-[9px] rounded border border-red-700/60 flex items-center space-x-0.5 transition-all cursor-pointer"
                    >
                      <Pickaxe className="w-2.5 h-2.5" />
                      <span>剥离</span>
                    </button>
                  </div>
                ) : (
                  <div className="text-amber-200/50 text-[9px] py-0.5 text-center bg-[#1a140d]/40 rounded italic">
                    无天然资源
                  </div>
                )}
              </div>

              {/* IMPROVEMENTS */}
              <div className="p-1.5 bg-[#110e0a]/60 rounded-md border border-[#483822]/60 space-y-1">
                <div className="text-[10px] font-semibold text-amber-300 flex items-center justify-between">
                  <span>改良设施:</span>
                  <span className="text-[9px] text-amber-400 font-normal">
                    {currentImprovement.name}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1">
                  {[
                    { type: 'FARM' as ImprovementType, name: '农场🚜' },
                    { type: 'MINE' as ImprovementType, name: '矿山⛏️' },
                    { type: 'QUARRY' as ImprovementType, name: '采石🪨' },
                    { type: 'PLANTATION' as ImprovementType, name: '种植🌱' },
                    { type: 'LUMBER_MILL' as ImprovementType, name: '伐木🪓' },
                    { type: 'GREAT_WALL' as ImprovementType, name: '长城🧱' },
                  ].map((item) => (
                    <button
                      key={item.type}
                      onClick={() => handleBuildImprovement(item.type)}
                      className={`p-1 rounded text-center text-[9px] font-medium transition-all cursor-pointer border ${
                        tile.improvement === item.type
                          ? 'bg-amber-600/90 text-slate-950 border-amber-300 font-bold'
                          : 'bg-[#1e1710]/60 hover:bg-[#33261a]/80 text-amber-200 border-[#524125]/60'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* DISTRICTS */}
              <div className="p-1.5 bg-[#110e0a]/60 rounded-md border border-[#483822]/60 space-y-1">
                <div className="text-[10px] font-semibold text-amber-300 flex items-center justify-between">
                  <span>城市与区域:</span>
                  <span className="text-[9px] text-amber-400 font-normal">
                    {currentDistrict.name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  {[
                    { type: 'CITY_CENTER' as DistrictType, name: '城市中心 🏛️' },
                    { type: 'CAMPUS' as DistrictType, name: '学院区域 🎓' },
                    { type: 'COMMERCIAL_HUB' as DistrictType, name: '商业中心 💰' },
                    { type: 'THEATER' as DistrictType, name: '剧院广场 🎭' },
                    { type: 'INDUSTRIAL' as DistrictType, name: '工业区 🏭' },
                    { type: 'WONDER_PYRAMIDS' as DistrictType, name: '金字塔 📐' },
                  ].map((item) => (
                    <button
                      key={item.type}
                      onClick={() => handleBuildDistrict(item.type)}
                      className={`p-1 rounded text-left px-1.5 font-medium text-[9px] transition-all cursor-pointer border flex items-center justify-between ${
                        tile.district === item.type
                          ? 'bg-amber-600/90 text-slate-950 border-amber-300 font-bold'
                          : 'bg-[#1e1710]/60 hover:bg-[#33261a]/80 text-amber-200 border-[#524125]/60'
                      }`}
                    >
                      <span className="truncate">{item.name}</span>
                      <ChevronRight className="w-2.5 h-2.5 opacity-60 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Feature */}
              {tile.feature !== 'NONE' && (
                <button
                  onClick={handleClearFeature}
                  className="w-full py-1 bg-amber-950/60 hover:bg-amber-900/80 text-amber-200 border border-amber-700/60 rounded text-[9px] flex items-center justify-center space-x-1 transition-all cursor-pointer"
                >
                  <TreePine className="w-3 h-3 text-amber-400" />
                  <span>清理地貌 ({feature.name})</span>
                </button>
              )}
            </div>
          )}

          {/* TAB 3: TERRITORY & MILITARY UNITS */}
          {activeTab === 'military' && (
            <div className="space-y-1.5">
              <div className="p-1.5 bg-[#110e0a]/60 rounded-md border border-[#483822]/60 space-y-1">
                <div className="font-bold text-amber-300 pb-0.5 border-b border-[#332717]/60 text-[10px]">
                  领土划归
                </div>

                <button
                  onClick={handleToggleOwnership}
                  className={`w-full py-1.5 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                    tile.ownerId === currentNationId
                      ? 'bg-amber-700/90 text-amber-100 border-amber-400'
                      : 'bg-[#1a140d]/60 hover:bg-[#2c2216]/80 text-amber-200 border-[#5e4a2d]/60'
                  }`}
                >
                  {tile.ownerId === currentNationId ? '✓ 已划归我方领土' : '🚩 划归我方领土'}
                </button>
              </div>

              <div className="p-1.5 bg-[#110e0a]/60 rounded-md border border-[#483822]/60 space-y-1">
                <div className="font-bold text-amber-300 pb-0.5 border-b border-[#332717]/60 text-[10px] flex items-center justify-between">
                  <span>驻扎单位</span>
                  {tile.unit !== 'NONE' && (
                    <span className="text-[9px] text-amber-400">
                      {UNIT_DATA[tile.unit].name}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-1">
                  {[
                    { type: 'SETTLER' as UnitType, name: '开拓者 🚩' },
                    { type: 'BUILDER' as UnitType, name: '建造者 🔨' },
                    { type: 'WARRIOR' as UnitType, name: '勇士 ⚔️' },
                    { type: 'CROSSBOWMAN' as UnitType, name: '弩手 🏹' },
                  ].map((u) => (
                    <button
                      key={u.type}
                      onClick={() => handleSpawnUnit(u.type)}
                      className={`p-1.5 rounded text-[9px] text-center border cursor-pointer font-medium transition-all ${
                        tile.unit === u.type
                          ? 'bg-red-700/90 text-white border-red-400 font-bold'
                          : 'bg-[#1f1710]/60 hover:bg-[#33261a]/80 text-amber-200 border-[#5e492b]/60'
                      }`}
                    >
                      {u.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
