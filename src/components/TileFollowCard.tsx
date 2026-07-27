/**
 * Compact Tile Follow Card (地块跟随卡片)
 * High-Impact Anime/Manga Comic Pop Tile Card
 */

import React from 'react';
import { X, Sprout, Info, ShieldAlert, Zap, ArrowRight } from 'lucide-react';
import { SporeTileData } from '../types/spore';
import { ScreenPoint } from '../utils/hexMath';
import { civAudio } from '../utils/CivAudioFx';

interface TileFollowCardProps {
  tile: SporeTileData | null;
  screenPos: ScreenPoint | null;
  viewportSize: { width: number; height: number };
  isDragging: boolean;
  onClose: () => void;
  onOpenDetails: () => void;
  onExpandToTile: (tileId: string) => void;
  onAssimilateTile: (tileId: string) => void;
}

export const TileFollowCard: React.FC<TileFollowCardProps> = ({
  tile,
  screenPos,
  viewportSize,
  isDragging,
  onClose,
  onOpenDetails,
  onExpandToTile,
  onAssimilateTile,
}) => {
  if (!tile || !screenPos) return null;

  // Viewport clamping math
  const cardWidth = Math.min(250, viewportSize.width - 24);
  const isNearTop = screenPos.y < 220;
  const isNearLeft = screenPos.x < cardWidth / 2 + 16;
  const isNearRight = screenPos.x > viewportSize.width - cardWidth / 2 - 16;

  let xTranslate = '-50%';
  if (isNearLeft) xTranslate = '0%';
  if (isNearRight) xTranslate = '-100%';

  let yTranslate = '-100%';
  let yOffset = -14;
  if (isNearTop) {
    yTranslate = '0%';
    yOffset = 14;
  }

  let clampedX = screenPos.x;
  if (isNearLeft) clampedX = Math.max(12, screenPos.x - 12);
  if (isNearRight) clampedX = Math.min(viewportSize.width - 12, screenPos.x + 12);

  const clampedY = Math.max(12, Math.min(viewportSize.height - 12, screenPos.y));

  const getFungalStatusBadge = (tile: SporeTileData) => {
    if (tile.isColonyNexus) {
      return (
        <span className="text-[10px] bg-[#FF0055] text-white border border-black px-2 py-0.5 rounded-full font-black shadow-[1.5px_1.5px_0px_#000] flex items-center space-x-0.5">
          <span>🧬 菌落中枢 (产出 +{tile.colonyNexusInfo?.dnaYieldPerTurn || 2} DNA)</span>
        </span>
      );
    }
    switch (tile.fungalStatus) {
      case 'rooted':
        return <span className="text-[10px] bg-purple-600 text-white border border-black px-2 py-0.5 rounded-full font-black shadow-[1.5px_1.5px_0px_#000]">已扎根控制</span>;
      case 'newborn':
        return <span className="text-[10px] bg-[#00D4FF] text-black border border-black px-2 py-0.5 rounded-full font-black shadow-[1.5px_1.5px_0px_#000]">新生菌落 ({tile.coverage}%)</span>;
      case 'dormant':
        return <span className="text-[10px] bg-slate-200 text-black border border-black px-2 py-0.5 rounded-full font-black">休眠状态</span>;
      case 'surveyed':
        return <span className="text-[10px] bg-[#FFE600] text-black border border-black px-2 py-0.5 rounded-full font-black shadow-[1.5px_1.5px_0px_#000]">已侦察待扩张</span>;
      default:
        return <span className="text-[10px] bg-slate-100 text-slate-500 border border-slate-300 px-2 py-0.5 rounded">未感知区域</span>;
    }
  };

  return (
    <>
      {/* Target Anchor Ring directly over tile */}
      <div
        className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 transition-opacity duration-150 ${
          isDragging ? 'opacity-20' : 'opacity-100'
        }`}
        style={{ left: screenPos.x, top: screenPos.y }}
      >
        <div className="w-10 h-10 rounded-full border-3 border-pink-500 bg-pink-500/20 animate-ping" />
        <div className="w-4 h-4 -mt-7 -ml-2 rounded-full border-2 border-black bg-[#FFE600] shadow-[2px_2px_0px_#000]" />
      </div>

      {/* Floating Compact Anime Manga Follow Card */}
      <div
        className={`absolute z-40 w-[calc(100vw-32px)] max-w-[250px] bg-white text-black border-3 border-black rounded-2xl shadow-[6px_6px_0px_#000] flex flex-col overflow-hidden transition-all duration-200 select-none font-sans ${
          isDragging ? 'opacity-20 pointer-events-none scale-95' : 'opacity-100 scale-100'
        }`}
        style={{
          left: clampedX,
          top: clampedY + yOffset,
          transform: `translate(${xTranslate}, ${yTranslate})`,
        }}
      >
        {/* Card Header */}
        <div className="p-2 border-b-2 border-black bg-[#FFE600] flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            <Sprout className="w-4 h-4 text-black fill-black" />
            <span className="font-black text-xs text-black truncate">
              地格 ({tile.q}, {tile.r}) · {tile.terrain}
            </span>
          </div>

          <button
            onClick={() => {
              civAudio.playComicClick();
              onClose();
            }}
            className="p-1 rounded-lg bg-white hover:bg-red-100 text-black border border-black shadow-[1px_1px_0px_#000] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card Body & Status Summary */}
        <div className="p-2.5 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-black">菌落状态:</span>
            {getFungalStatusBadge(tile)}
          </div>

          {/* Environmental Summary */}
          <div className="bg-slate-50 p-2 rounded-xl border-2 border-black space-y-1 text-[11px] text-black font-extrabold shadow-[2px_2px_0px_#000]">
            <p>基质: <span className="bg-white px-1.5 py-0.5 rounded border border-black">{tile.substrate}</span></p>
            <p>气候: <span className="text-black">{tile.temperature}°C · 湿度 {tile.humidity}%</span></p>
            {tile.removalTroop && (
              <p className="text-red-600 font-black flex items-center space-x-1 pt-0.5">
                <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                <span>受【{tile.removalTroop.name}】清剿中</span>
              </p>
            )}
            {tile.isCityCenter && tile.cityThreat && (
              <p className="text-purple-700 font-black pt-0.5">
                人类城市: {tile.cityThreat.name} (驻军 {tile.cityThreat.garrison})
              </p>
            )}
          </div>

          {/* Main Action Buttons */}
          <div className="flex items-center space-x-1.5 pt-1">
            {tile.fungalStatus === 'rooted' ? (
              <button
                onClick={() => {
                  civAudio.playSporeBurst();
                  onAssimilateTile(tile.id);
                }}
                className="flex-1 py-2 px-2 rounded-xl bg-[#FF0055] hover:bg-pink-600 text-white font-black text-xs flex items-center justify-center space-x-1 cursor-pointer border-2 border-black shadow-[2.5px_2.5px_0px_#000] active:translate-x-0 active:translate-y-0"
              >
                <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                <span>直接同化</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  civAudio.playSporeBurst();
                  onExpandToTile(tile.id);
                }}
                className="flex-1 py-2 px-2 rounded-xl bg-[#FFE600] hover:bg-yellow-300 text-black font-black text-xs flex items-center justify-center space-x-1 cursor-pointer border-2 border-black shadow-[2.5px_2.5px_0px_#000] active:translate-x-0 active:translate-y-0"
              >
                <ArrowRight className="w-3.5 h-3.5 text-black" />
                <span>向此格扩张</span>
              </button>
            )}

            <button
              onClick={() => {
                civAudio.playComicClick();
                onOpenDetails();
              }}
              className="py-2 px-2.5 rounded-xl bg-white hover:bg-slate-100 text-black border-2 border-black font-black text-xs flex items-center space-x-1 cursor-pointer shadow-[2.5px_2.5px_0px_#000] active:translate-x-0 active:translate-y-0"
            >
              <Info className="w-3.5 h-3.5 text-black" />
              <span>详情</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
