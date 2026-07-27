/**
 * Civ VI Map Brush / Editor Modal
 */

import React, { useState } from 'react';
import { TerrainType, FeatureType, ResourceType, ImprovementType, DistrictType, TileData } from '../types/civ';
import { TERRAIN_DATA, FEATURE_DATA, RESOURCE_DATA, IMPROVEMENT_DATA, DISTRICT_DATA } from '../data/civData';
import { X, Paintbrush, Mountain, TreePine, Award, Hammer, Building2, Check } from 'lucide-react';

interface MapEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeBrush: {
    terrain?: TerrainType;
    feature?: FeatureType;
    resource?: ResourceType;
    improvement?: ImprovementType;
    district?: DistrictType;
  };
  onSelectBrush: (brush: {
    terrain?: TerrainType;
    feature?: FeatureType;
    resource?: ResourceType;
    improvement?: ImprovementType;
    district?: DistrictType;
  }) => void;
  onClearAll: () => void;
}

export const MapEditorModal: React.FC<MapEditorModalProps> = ({
  isOpen,
  onClose,
  activeBrush,
  onSelectBrush,
  onClearAll,
}) => {
  const [activeTab, setActiveTab] = useState<'TERRAIN' | 'FEATURE' | 'RESOURCE' | 'IMPROVEMENT' | 'DISTRICT'>('TERRAIN');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2 sm:p-4 select-none">
      <div className="bg-[#17130e] text-[#f2e9d8] border-2 border-[#866839] rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-2.5 sm:p-4 border-b border-[#5e4a2c] bg-gradient-to-r from-[#2c2217] via-[#1f1810] to-[#2c2217] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Paintbrush className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            <h2 className="text-sm sm:text-lg font-bold text-amber-200">《文明VI》地图刷子与编辑器</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-amber-300/70 hover:text-amber-100 hover:bg-[#3d2f20] transition-all cursor-pointer"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center space-x-1 border-b border-[#3d2f1b] bg-[#120f0b] p-1.5 sm:p-2 overflow-x-auto no-scrollbar text-[11px] sm:text-xs font-semibold">
          {[
            { id: 'TERRAIN', label: '地形刷', icon: Mountain },
            { id: 'FEATURE', label: '地貌/奇观', icon: TreePine },
            { id: 'RESOURCE', label: '自然资源', icon: Award },
            { id: 'IMPROVEMENT', label: '改良设施', icon: Hammer },
            { id: 'DISTRICT', label: '城市区域', icon: Building2 },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-amber-600 text-slate-950 font-bold shadow'
                    : 'text-amber-200/70 hover:bg-[#281f14] hover:text-amber-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Brush Grid Selection */}
        <div className="p-2.5 sm:p-4 flex-1 overflow-y-auto">
          {activeTab === 'TERRAIN' && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {Object.entries(TERRAIN_DATA).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => onSelectBrush({ terrain: key as TerrainType })}
                  className={`p-3 rounded-lg border text-left flex flex-col space-y-1 transition-all cursor-pointer ${
                    activeBrush.terrain === key
                      ? 'bg-amber-700/80 border-amber-300 shadow-lg text-white font-bold'
                      : 'bg-[#1e1710] border-[#473822] text-amber-200 hover:bg-[#33261a]'
                  }`}
                >
                  <span className="text-xl">{info.strategicSymbol}</span>
                  <span className="text-xs font-bold">{info.name}</span>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'FEATURE' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(FEATURE_DATA).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => onSelectBrush({ feature: key as FeatureType })}
                  className={`p-2.5 rounded-lg border text-left flex items-center space-x-2 transition-all cursor-pointer ${
                    activeBrush.feature === key
                      ? 'bg-amber-700/80 border-amber-300 shadow-lg text-white font-bold'
                      : 'bg-[#1e1710] border-[#473822] text-amber-200 hover:bg-[#33261a]'
                  }`}
                >
                  <span className="text-xl">{info.icon || '🧼'}</span>
                  <span className="text-xs">{info.name}</span>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'RESOURCE' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(RESOURCE_DATA).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => onSelectBrush({ resource: key as ResourceType })}
                  className={`p-2.5 rounded-lg border text-left flex items-center space-x-2 transition-all cursor-pointer ${
                    activeBrush.resource === key
                      ? 'bg-amber-700/80 border-amber-300 shadow-lg text-white font-bold'
                      : 'bg-[#1e1710] border-[#473822] text-amber-200 hover:bg-[#33261a]'
                  }`}
                >
                  <span className="text-xl">{info.icon || '🧼'}</span>
                  <span className="text-xs">{info.name}</span>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'IMPROVEMENT' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(IMPROVEMENT_DATA).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => onSelectBrush({ improvement: key as ImprovementType })}
                  className={`p-2.5 rounded-lg border text-left flex items-center space-x-2 transition-all cursor-pointer ${
                    activeBrush.improvement === key
                      ? 'bg-amber-700/80 border-amber-300 shadow-lg text-white font-bold'
                      : 'bg-[#1e1710] border-[#473822] text-amber-200 hover:bg-[#33261a]'
                  }`}
                >
                  <span className="text-xl">{info.icon || '🧼'}</span>
                  <span className="text-xs">{info.name}</span>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'DISTRICT' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(DISTRICT_DATA).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => onSelectBrush({ district: key as DistrictType })}
                  className={`p-2.5 rounded-lg border text-left flex items-center space-x-2 transition-all cursor-pointer ${
                    activeBrush.district === key
                      ? 'bg-amber-700/80 border-amber-300 shadow-lg text-white font-bold'
                      : 'bg-[#1e1710] border-[#473822] text-amber-200 hover:bg-[#33261a]'
                  }`}
                >
                  <span className="text-xl">{info.icon || '🧼'}</span>
                  <span className="text-xs">{info.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 border-t border-[#3d2f1b] bg-[#120f0b] flex items-center justify-between text-xs">
          <div className="text-amber-300/80">
            {activeBrush.terrain || activeBrush.feature || activeBrush.resource || activeBrush.improvement || activeBrush.district ? (
              <span>当前选中刷子: <strong className="text-amber-200">准备在地图上点击涂刷</strong></span>
            ) : (
              <span>未选择任何刷子 (模式: 点击查看详情)</span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClearAll}
              className="px-3 py-1.5 bg-[#2c1a14] hover:bg-[#3d241c] text-red-200 border border-red-800 rounded transition-all cursor-pointer"
            >
              重置刷子
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded shadow transition-all cursor-pointer"
            >
              完成并开始刷涂
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
