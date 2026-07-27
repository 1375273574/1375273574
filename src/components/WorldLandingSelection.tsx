/**
 * World Landing Selection Screen (世界落点选择页)
 * High-Impact Anime/Manga Cyber-Tactical Landing Selector
 */

import React, { useState } from 'react';
import { ArrowLeft, Check, Compass, Thermometer, Droplets, Mountain, Sprout, Sparkles, Zap, Radio } from 'lucide-react';
import { SporeTileData, CampaignType } from '../types/spore';
import { MapSettings } from '../types/civ';
import { renderSporeMap } from '../utils/sporeRenderer';
import { civAudio } from '../utils/CivAudioFx';

import sporeMangaBg from '../assets/images/spore_manga_bg_1785056682364.jpg';

interface WorldLandingSelectionProps {
  tiles: SporeTileData[];
  onConfirmLanding: (selectedTileId: string, campaignType: CampaignType) => void;
  onBackToMenu: () => void;
}

export const WorldLandingSelection: React.FC<WorldLandingSelectionProps> = ({
  tiles,
  onConfirmLanding,
  onBackToMenu,
}) => {
  const [selectedTileId, setSelectedTileId] = useState<string>('5,5');
  const [campaignType, setCampaignType] = useState<CampaignType>('SYMBIOSIS');

  // Map viewport settings for landing page
  const [mapSettings] = useState<MapSettings>({
    showYields: false,
    showResources: true,
    showGrid: true,
    showFogOfWar: false,
    showFreshWater: false,
    showAppealHeatmap: false,
    showTerritoryBorders: false,
    viewMode: '3D_ISOMETRIC',
    cameraPitch: 45,
    cameraYaw: 0,
    zoom: 1.1,
    panX: 0,
    panY: 0,
  });

  const selectedTile = tiles.find((t) => t.id === selectedTileId) || tiles[0];

  const handleCanvasClick = () => {
    civAudio.playComicClick();
    // Basic tile selector simulation for landing preview
    const targetTile = tiles.find((t) => t.terrain !== 'OCEAN' && t.terrain !== 'MOUNTAIN');
    if (targetTile) {
      setSelectedTileId(targetTile.id);
    }
  };

  const handleLandingConfirm = () => {
    civAudio.playSporeBurst();
    onConfirmLanding(selectedTileId, campaignType);
  };

  return (
    <div className="relative w-full h-full min-h-[600px] bg-[#00D4FF] text-slate-950 flex flex-col select-none overflow-hidden font-sans">
      {/* Background Manga Image Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-multiply overflow-hidden">
        <img
          src={sporeMangaBg}
          alt="Manga BG"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Comic Halftone Dot Pattern */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />

      {/* Top Navigation Header Row */}
      <div className="relative z-20 flex items-center justify-between p-3 sm:p-4 bg-white border-b-4 border-black shadow-[0_4px_0_#000]">
        <button
          onClick={() => {
            civAudio.playComicClick();
            onBackToMenu();
          }}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-yellow-200 text-black border-3 border-black text-xs font-black shadow-[3px_3px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer active:translate-x-0 active:translate-y-0"
        >
          <ArrowLeft className="w-4 h-4 text-black" />
          <span>返回主页</span>
        </button>

        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-2 bg-[#FFE600] border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
            <Compass className="w-4 h-4 text-black" />
            <span className="text-black font-black text-sm sm:text-base">
              选择世界落点 ?!
            </span>
          </div>
          <span className="text-[10px] text-black font-extrabold mt-0.5">
            为觉醒菌落寻找首个基质六边形格
          </span>
        </div>

        <div className="hidden sm:block text-xs bg-black text-[#00D4FF] px-2.5 py-1 rounded-lg border border-black font-mono font-bold">
          [ MAP 16×12 ]
        </div>
      </div>

      {/* Main Landscape Container (横屏双栏沉浸式布局) */}
      <div className="relative z-10 flex-1 flex flex-col md:flex-row w-full overflow-hidden">
        {/* Left / Center Main Area: Full-Height Interactive Hexagon Map Viewport */}
        <div className="relative flex-1 bg-[#05131a] overflow-hidden border-b-4 md:border-b-0 md:border-r-4 border-black flex flex-col">
          {/* Floating Manga Speech Badge Quick Preset Selector */}
          <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 bg-white/95 border-3 border-black p-2.5 rounded-2xl shadow-[5px_5px_0px_#000]">
            <span className="font-black text-xs text-black flex items-center space-x-1">
              <Radio className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
              <span>推荐降落点预设:</span>
            </span>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  civAudio.playComicClick();
                  setSelectedTileId('5,5');
                }}
                className={`px-3 py-1 rounded-xl text-xs font-black border-2 border-black transition-all cursor-pointer ${
                  selectedTileId === '5,5'
                    ? 'bg-[#FFE600] text-black shadow-[2px_2px_0px_#000] scale-105'
                    : 'bg-slate-100 hover:bg-yellow-100 text-black'
                }`}
              >
                🌱 温带树林 (5,5)
              </button>

              <button
                onClick={() => {
                  civAudio.playComicClick();
                  setSelectedTileId('3,2');
                }}
                className={`px-3 py-1 rounded-xl text-xs font-black border-2 border-black transition-all cursor-pointer ${
                  selectedTileId === '3,2'
                    ? 'bg-[#FF0055] text-white shadow-[2px_2px_0px_#000] scale-105'
                    : 'bg-slate-100 hover:bg-pink-100 text-black'
                }`}
              >
                🏙️ 近城平原 (3,2)
              </button>
            </div>
          </div>

          <canvas
            onClick={handleCanvasClick}
            ref={(canvas) => {
              if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                  canvas.width = canvas.parentElement?.clientWidth || 600;
                  canvas.height = canvas.parentElement?.clientHeight || 600;
                  renderSporeMap(
                    ctx,
                    tiles,
                    selectedTileId,
                    null,
                    mapSettings,
                    canvas.width,
                    canvas.height,
                    Date.now()
                  );
                }
              }
            }}
            className="w-full h-full cursor-pointer flex-1"
          />
        </div>

        {/* Right Sidebar: Tactical Inspector & Landing Configuration Panel (横屏右侧战术面板) */}
        <div className="w-full md:w-80 lg:w-96 bg-white flex flex-col justify-between p-4 space-y-4 overflow-y-auto z-20 shadow-[-6px_0_0_#000] border-t-4 md:border-t-0 border-black">
          <div className="space-y-4">
            {/* Selected Tile Information Card */}
            <div className="bg-[#FFE600]/30 border-3 border-black rounded-2xl p-3.5 space-y-3 shadow-[4px_4px_0px_#000]">
              <div className="flex items-center justify-between border-b-2 border-black pb-2">
                <span className="font-black text-black text-sm flex items-center space-x-2">
                  <Sprout className="w-5 h-5 text-emerald-600 fill-emerald-600" />
                  <span>候选落点坐标 ({selectedTile.q}, {selectedTile.r})</span>
                </span>
                <span className="text-xs bg-[#FF0055] text-white border-2 border-black px-2.5 py-0.5 rounded-full font-black shadow-[2px_2px_0px_#000]">
                  适生率 92%
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 text-xs font-black text-black">
                <div className="flex items-center justify-between bg-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
                  <span className="flex items-center space-x-1.5">
                    <Mountain className="w-4 h-4 text-amber-600" />
                    <span>地形特征</span>
                  </span>
                  <span className="text-pink-600 font-mono">{selectedTile.terrain}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center space-x-1.5 bg-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
                    <Thermometer className="w-4 h-4 text-rose-600" />
                    <span>{selectedTile.temperature}°C</span>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
                    <Droplets className="w-4 h-4 text-cyan-600" />
                    <span>湿度 {selectedTile.humidity}%</span>
                  </div>
                </div>
              </div>

              <div className="p-2 bg-white rounded-xl border-2 border-black text-xs text-black font-extrabold space-y-1">
                <div>基质特质: <span className="bg-amber-100 px-1.5 py-0.5 rounded border border-black">{selectedTile.substrate}</span></div>
                {selectedTile.plantCommunity && (
                  <div className="text-emerald-800">原主植物: {selectedTile.plantCommunity.name}</div>
                )}
              </div>
            </div>

            {/* Campaign Goal Mode Selector */}
            <div className="space-y-2">
              <span className="text-xs font-black text-black flex items-center space-x-1">
                <Zap className="w-3.5 h-3.5 text-pink-600 fill-pink-600" />
                <span>选择战役设定形态:</span>
              </span>

              <div className="grid grid-cols-1 gap-2">
                <button
                  onClick={() => {
                    civAudio.playComicClick();
                    setCampaignType('SYMBIOSIS');
                  }}
                  className={`p-2.5 rounded-2xl border-3 border-black text-left flex items-center justify-between transition-all cursor-pointer ${
                    campaignType === 'SYMBIOSIS'
                      ? 'bg-emerald-300 text-black shadow-[4px_4px_0px_#000] scale-[1.02]'
                      : 'bg-slate-100 hover:bg-emerald-100 text-black'
                  }`}
                >
                  <div>
                    <div className="font-black text-xs">🌱 共生形态 (SYMBIOSIS)</div>
                    <div className="text-[10px] font-bold text-black/80">与原主共享网络·温和扩张</div>
                  </div>
                  {campaignType === 'SYMBIOSIS' && <Check className="w-5 h-5 text-emerald-950 font-black" />}
                </button>

                <button
                  onClick={() => {
                    civAudio.playComicClick();
                    setCampaignType('DOMINANCE');
                  }}
                  className={`p-2.5 rounded-2xl border-3 border-black text-left flex items-center justify-between transition-all cursor-pointer ${
                    campaignType === 'DOMINANCE'
                      ? 'bg-purple-300 text-black shadow-[4px_4px_0px_#000] scale-[1.02]'
                      : 'bg-slate-100 hover:bg-purple-100 text-black'
                  }`}
                >
                  <div>
                    <div className="font-black text-xs">⚡ 支配形态 (DOMINANCE)</div>
                    <div className="text-[10px] font-bold text-black/80">控制宿主神经·渗透城市</div>
                  </div>
                  {campaignType === 'DOMINANCE' && <Check className="w-5 h-5 text-purple-950 font-black" />}
                </button>

                <button
                  onClick={() => {
                    civAudio.playComicClick();
                    setCampaignType('EXTINCTION');
                  }}
                  className={`p-2.5 rounded-2xl border-3 border-black text-left flex items-center justify-between transition-all cursor-pointer ${
                    campaignType === 'EXTINCTION'
                      ? 'bg-rose-300 text-black shadow-[4px_4px_0px_#000] scale-[1.02]'
                      : 'bg-slate-100 hover:bg-rose-100 text-black'
                  }`}
                >
                  <div>
                    <div className="font-black text-xs">☣️ 灭绝形态 (EXTINCTION)</div>
                    <div className="text-[10px] font-bold text-black/80">全面生态分解·几丁同化</div>
                  </div>
                  {campaignType === 'EXTINCTION' && <Check className="w-5 h-5 text-rose-950 font-black" />}
                </button>
              </div>
            </div>
          </div>

          {/* Confirm Landing Action Button */}
          <button
            onClick={handleLandingConfirm}
            className="w-full py-3.5 rounded-2xl bg-[#FFE600] hover:bg-[#fff066] text-black border-4 border-black font-black text-sm sm:text-base shadow-[5px_5px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center space-x-2 active:translate-x-0 active:translate-y-0 mt-2"
          >
            <Sprout className="w-5 h-5 fill-black" />
            <span>确认落点并觉醒 (+3 DNA)</span>
            <Sparkles className="w-4 h-4 text-pink-600 animate-spin" />
          </button>
        </div>
      </div>
    </div>
  );
};
