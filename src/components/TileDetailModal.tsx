/**
 * Detailed Tile & Human Threat Modal (地块完整详情弹窗)
 * High-Impact Anime/Manga Comic Pop Tile Inspector
 */

import React, { useState } from 'react';
import { X, Sprout, ShieldAlert, Zap, ArrowRight, Layers, Cpu, Bug, Thermometer, Droplets, Mountain } from 'lucide-react';
import { SporeTileData } from '../types/spore';
import { civAudio } from '../utils/CivAudioFx';

interface TileDetailModalProps {
  tile: SporeTileData | null;
  onClose: () => void;
  onExpandToTile: (tileId: string) => void;
  onAssimilateTile: (tileId: string) => void;
  onEvolveColonyNexus?: (tileId: string) => void;
}

export const TileDetailModal: React.FC<TileDetailModalProps> = ({
  tile,
  onClose,
  onExpandToTile,
  onAssimilateTile,
  onEvolveColonyNexus,
}) => {
  const [activeTab, setActiveTab] = useState<'nexus' | 'communities' | 'environment' | 'human_threat'>(
    tile?.isColonyNexus ? 'nexus' : 'communities'
  );

  if (!tile) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 select-none font-sans">
      <div className="w-full max-w-sm bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_#000] text-black flex flex-col overflow-hidden max-h-[88vh]">
        {/* Modal Header */}
        <div className="p-3 border-b-3 border-black bg-[#FFE600] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sprout className="w-5 h-5 text-black fill-black" />
            <div>
              <h3 className="font-black text-sm text-black">
                地格 ({tile.q}, {tile.r}) · {tile.terrain}
              </h3>
              <p className="text-[10px] text-black/80 font-bold">
                基质: {tile.substrate} · {tile.isColonyNexus ? '🧬 菌落中枢' : `状态: ${tile.fungalStatus}`}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              civAudio.playComicClick();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-white hover:bg-red-100 text-black border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center border-b-3 border-black bg-slate-100 p-1 gap-1 text-xs font-black">
          {tile.isColonyNexus && (
            <button
              onClick={() => {
                civAudio.playComicClick();
                setActiveTab('nexus');
              }}
              className={`flex-1 py-1.5 rounded-xl border-2 border-black transition-all cursor-pointer flex items-center justify-center space-x-1 ${
                activeTab === 'nexus'
                  ? 'bg-[#FF0055] text-white shadow-[2px_2px_0px_#000]'
                  : 'bg-white hover:bg-slate-200 text-black'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-white" />
              <span>菌落中枢</span>
            </button>
          )}

          <button
            onClick={() => {
              civAudio.playComicClick();
              setActiveTab('communities');
            }}
            className={`flex-1 py-1.5 rounded-xl border-2 border-black transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              activeTab === 'communities'
                ? 'bg-[#00D4FF] text-black shadow-[2px_2px_0px_#000]'
                : 'bg-white hover:bg-slate-200 text-black'
            }`}
          >
            <Bug className="w-3.5 h-3.5 text-black" />
            <span>群落生态</span>
          </button>

          <button
            onClick={() => {
              civAudio.playComicClick();
              setActiveTab('environment');
            }}
            className={`flex-1 py-1.5 rounded-xl border-2 border-black transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              activeTab === 'environment'
                ? 'bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]'
                : 'bg-white hover:bg-slate-200 text-black'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-black" />
            <span>环境压力</span>
          </button>

          <button
            onClick={() => {
              civAudio.playComicClick();
              setActiveTab('human_threat');
            }}
            className={`flex-1 py-1.5 rounded-xl border-2 border-black transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              activeTab === 'human_threat'
                ? 'bg-purple-600 text-white shadow-[2px_2px_0px_#000]'
                : 'bg-white hover:bg-slate-200 text-black'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-black" />
            <span>威胁</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-3.5 overflow-y-auto space-y-3 flex-1 text-xs text-black font-extrabold">
          {/* Colony Nexus Detail Tab */}
          {activeTab === 'nexus' && tile.isColonyNexus && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
                <div className="flex items-center justify-between border-b-2 border-black pb-2">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xl">🧬</span>
                    <span className="font-black text-sm text-pink-950">
                      {tile.colonyNexusInfo?.name || '始祖菌落中枢'}
                    </span>
                  </div>
                  <span className="text-xs bg-[#FF0055] text-white border border-black px-2 py-0.5 rounded-full font-black">
                    Lv. {tile.colonyNexusInfo?.level || 1} 复合器官
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-black font-bold">
                  <p className="flex justify-between items-center bg-white p-1.5 rounded-xl border border-black">
                    <span>正六边形结构形态:</span>
                    <span className="font-black text-pink-700">六顶角地下菌丝贴合网</span>
                  </p>
                  <p className="flex justify-between items-center bg-white p-1.5 rounded-xl border border-black">
                    <span>局内DNA产出:</span>
                    <span className="font-black text-emerald-600">+ {tile.colonyNexusInfo?.dnaYieldPerTurn || 2} DNA / 回合</span>
                  </p>
                  <p className="flex justify-between items-center bg-white p-1.5 rounded-xl border border-black">
                    <span>菌核生物质储量 (Sclerotia):</span>
                    <span className="font-black text-purple-700">{tile.colonyNexusInfo?.sclerotiaBiomass || 85}%</span>
                  </p>
                  <p className="flex justify-between items-center bg-white p-1.5 rounded-xl border border-black">
                    <span>巨型子实体 (Fruiting Bodies):</span>
                    <span className="font-black text-amber-600">{tile.colonyNexusInfo?.fruitingBodyCount || 3} 株高柱</span>
                  </p>
                  <p className="flex justify-between items-center bg-white p-1.5 rounded-xl border border-black">
                    <span>融合宿主/基质:</span>
                    <span className="font-black text-slate-800">{tile.colonyNexusInfo?.assimilatedHostType || '原生土壤基质'}</span>
                  </p>
                </div>

                <div className="p-2 bg-[#FFE600] rounded-xl border-2 border-black text-[11px] font-black text-black">
                  💡 说明: 菌落中枢不是单纯的建筑，而是一整块正六边形地格地下菌丝、宿主组织、菌核与子实体的复合生态器官，能持续改造地格并辐射周围地块。
                </div>
              </div>
            </div>
          )}
          {activeTab === 'communities' && (
            <div className="space-y-2.5">
              {/* Plant Community */}
              <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-black shadow-[3px_3px_0px_#000] space-y-1">
                <div className="flex items-center justify-between font-black text-emerald-950">
                  <span>🌿 植物群落: {tile.plantCommunity ? tile.plantCommunity.name : '未知植物'}</span>
                  <span className="text-[10px] bg-emerald-300 text-black border border-black px-2 py-0.5 rounded-full font-black">
                    生物量 {tile.plantCommunity?.biomass || 0}%
                  </span>
                </div>
                <p className="text-[11px] text-black/80 font-bold">
                  作用: {tile.plantCommunity?.role || '无明显光合作用供给'}
                </p>
              </div>

              {/* Animal Community */}
              <div className="p-3 rounded-2xl bg-purple-50 border-2 border-black shadow-[3px_3px_0px_#000] space-y-1">
                <div className="flex items-center justify-between font-black text-purple-950">
                  <span>🦌 动物宿主: {tile.animalCommunity ? tile.animalCommunity.name : '暂无显著动物群'}</span>
                  {tile.animalCommunity && (
                    <span className="text-[10px] bg-purple-300 text-black border border-black px-2 py-0.5 rounded-full font-mono font-black">
                      规模 {tile.animalCommunity.population}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-black/80 font-bold">
                  路线: {tile.animalCommunity?.route || '未建立肠道/表面携带路线'}
                </p>
              </div>

              {/* Local Fungi */}
              <div className="p-3 rounded-2xl bg-amber-50 border-2 border-black shadow-[3px_3px_0px_#000] space-y-1">
                <div className="flex items-center justify-between font-black text-amber-950">
                  <span>🍄 本地真菌: {tile.localFungi ? tile.localFungi.name : '无土著真菌'}</span>
                  {tile.localFungi && (
                    <span className="text-[10px] bg-[#FFE600] text-black border border-black px-2 py-0.5 rounded-full font-black">
                      {tile.localFungi.status === 'assimilated' ? '已同化' : '竞争中'}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-black/80 font-bold">
                  生态特征: {tile.localFungi?.trait || '无'}
                </p>
              </div>

              {/* Extreme Fungi */}
              {tile.extremeFungi && (
                <div className="p-3 rounded-2xl bg-rose-50 border-2 border-black shadow-[3px_3px_0px_#000] space-y-1">
                  <div className="flex items-center justify-between font-black text-rose-950">
                    <span>☣️ 极端真菌: {tile.extremeFungi.name}</span>
                  </div>
                  <p className="text-[11px] text-black/80 font-bold">
                    耐受特质: {tile.extremeFungi.trait} ({tile.extremeFungi.resistance})
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'environment' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-2xl bg-rose-50 border-2 border-black shadow-[3px_3px_0px_#000] flex items-center space-x-2">
                  <Thermometer className="w-5 h-5 text-rose-600" />
                  <div>
                    <p className="text-[10px] text-black/70 font-bold">环境气温</p>
                    <p className="font-black text-black text-sm">{tile.temperature} °C</p>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-cyan-50 border-2 border-black shadow-[3px_3px_0px_#000] flex items-center space-x-2">
                  <Droplets className="w-5 h-5 text-cyan-600" />
                  <div>
                    <p className="text-[10px] text-black/70 font-bold">空气湿度</p>
                    <p className="font-black text-black text-sm">{tile.humidity} %</p>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-yellow-50 border-2 border-black shadow-[3px_3px_0px_#000] space-y-1">
                <span className="font-black text-black flex items-center space-x-1">
                  <Mountain className="w-4 h-4 text-black" />
                  <span>土壤与基质构成</span>
                </span>
                <p className="text-black leading-relaxed text-xs">
                  主要基质: <span className="font-black bg-white px-2 py-0.5 rounded border border-black">{tile.substrate}</span>
                </p>
                <p className="text-black/70 text-[10px] font-bold">
                  可利用外消化酶分解腐殖质，持续补充局内菌群能量。
                </p>
              </div>
            </div>
          )}

          {activeTab === 'human_threat' && (
            <div className="space-y-2.5">
              {tile.isCityCenter && tile.cityThreat ? (
                <div className="p-3 rounded-2xl bg-indigo-50 border-2 border-black shadow-[3px_3px_0px_#000] space-y-2">
                  <div className="flex items-center justify-between font-black text-indigo-950 text-sm border-b-2 border-black pb-1.5">
                    <span>🏛️ 城市中心: {tile.cityThreat.name}</span>
                    <span className="text-[10px] bg-[#FF0055] text-white border border-black px-2 py-0.5 rounded-full font-black">
                      警戒度 {tile.cityThreat.alertLevel}%
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-black font-bold">
                    <p>城防驻军: <span className="font-black text-purple-700">{tile.cityThreat.garrison}</span></p>
                    <p>下一支清剿部队派遣进度: <span className="font-mono font-black text-rose-600">{tile.cityThreat.spawnProgress}%</span></p>
                  </div>

                  {/* Institute Internal Facility */}
                  {tile.cityThreat.instituteProject && (
                    <div className="p-2 rounded-xl bg-white border-2 border-black space-y-1 text-xs shadow-[2px_2px_0px_#000]">
                      <div className="flex items-center space-x-1 font-black text-purple-900">
                        <Cpu className="w-4 h-4 text-purple-600" />
                        <span>城市研究所: {tile.cityThreat.instituteProject}</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full border border-black overflow-hidden">
                        <div
                          className="bg-purple-600 h-full transition-all"
                          style={{ width: `${tile.cityThreat.instituteProgress || 0}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-black font-mono text-right">
                        研发进度 {tile.cityThreat.instituteProgress}%
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-500 font-bold text-center py-2">
                  此六边形格无人类城市中心。
                </p>
              )}

              {/* Active Removal Troop */}
              {tile.removalTroop ? (
                <div className="p-3 rounded-2xl bg-rose-100 border-2 border-black shadow-[3px_3px_0px_#000] space-y-1 text-rose-950">
                  <div className="flex items-center justify-between font-black text-sm">
                    <span>🚨 {tile.removalTroop.name}</span>
                    <span className="text-[10px] bg-rose-600 text-white border border-black px-2 py-0.5 rounded-full font-mono font-black">
                      清剿强度 {tile.removalTroop.strength}
                    </span>
                  </div>
                  <p className="text-xs font-bold">
                    来源城市: {tile.removalTroop.sourceCity}
                  </p>
                  <p className="text-xs font-bold">
                    下一次推进清剿倒计时: <span className="font-mono font-black text-red-600 text-sm">{tile.removalTroop.moveTimerSeconds}s</span>
                  </p>
                </div>
              ) : (
                <p className="text-xs text-slate-500 font-bold text-center py-2">
                  无清除部队驻扎或巡逻。
                </p>
              )}
            </div>
          )}
        </div>

        {/* Modal Action Footer */}
        <div className="p-3 border-t-3 border-black bg-slate-50 flex flex-col gap-2">
          {tile.isColonyNexus ? (
            <button
              onClick={() => {
                civAudio.playSporeBurst();
                if (onEvolveColonyNexus) onEvolveColonyNexus(tile.id);
                onClose();
              }}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-black text-xs sm:text-sm flex items-center justify-center space-x-1.5 cursor-pointer border-3 border-black shadow-[4px_4px_0px_#000] active:translate-x-0 active:translate-y-0"
            >
              <Cpu className="w-4 h-4 text-yellow-300" />
              <span>升级菌落中枢 (强化产出与生态辐射)</span>
            </button>
          ) : tile.fungalStatus === 'rooted' ? (
            <div className="flex items-center space-x-2">
              {onEvolveColonyNexus && (
                <button
                  onClick={() => {
                    civAudio.playSporeBurst();
                    onEvolveColonyNexus(tile.id);
                    onClose();
                  }}
                  className="flex-1 py-2.5 rounded-2xl bg-[#FF0055] hover:bg-pink-600 text-white font-black text-xs flex items-center justify-center space-x-1 cursor-pointer border-2.5 border-black shadow-[3px_3px_0px_#000] active:translate-x-0 active:translate-y-0"
                >
                  <Cpu className="w-3.5 h-3.5 text-yellow-300" />
                  <span>演化为菌落中枢</span>
                </button>
              )}

              <button
                onClick={() => {
                  civAudio.playSporeBurst();
                  onClose();
                  onAssimilateTile(tile.id);
                }}
                className="flex-1 py-2.5 rounded-2xl bg-[#FFE600] hover:bg-yellow-300 text-black font-black text-xs flex items-center justify-center space-x-1 cursor-pointer border-2.5 border-black shadow-[3px_3px_0px_#000] active:translate-x-0 active:translate-y-0"
              >
                <Zap className="w-3.5 h-3.5 text-black" />
                <span>直接分解同化</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                civAudio.playSporeBurst();
                onClose();
                onExpandToTile(tile.id);
              }}
              className="w-full py-3 rounded-2xl bg-[#FFE600] hover:bg-yellow-300 text-black font-black text-xs sm:text-sm flex items-center justify-center space-x-1.5 cursor-pointer border-3 border-black shadow-[4px_4px_0px_#000] active:translate-x-0 active:translate-y-0"
            >
              <ArrowRight className="w-4 h-4 text-black" />
              <span>向此地格建立新扩张</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
