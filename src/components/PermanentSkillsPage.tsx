/**
 * Permanent Skills & Cross-Campaign Upgrades Page (永久技能页)
 * High-Impact Anime/Manga Comic Pop Upgrade Hub
 */

import React from 'react';
import { ShieldCheck, Sparkles, Zap, ArrowLeft, ArrowUpCircle } from 'lucide-react';
import { GlobalPlayerState } from '../types/spore';
import { civAudio } from '../utils/CivAudioFx';

import sporeMangaBg from '../assets/images/spore_manga_bg_1785056682364.jpg';

interface PermanentSkillsPageProps {
  playerState: GlobalPlayerState;
  onUpgradeSpeedupMemory: () => void;
  onBackToCampaign: () => void;
}

export const PermanentSkillsPage: React.FC<PermanentSkillsPageProps> = ({
  playerState,
  onUpgradeSpeedupMemory,
  onBackToCampaign,
}) => {
  const currentLv = playerState.speedupMemoryLevel;
  const upgradeCost = currentLv * 50; // Cost formula in legacy spores
  const canAfford = playerState.legacySpores >= upgradeCost && currentLv < 20;

  return (
    <div className="relative w-full h-full min-h-[600px] bg-[#00D4FF] text-slate-950 flex flex-col justify-between p-4 select-none overflow-hidden font-sans">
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

      {/* Header */}
      <div className="relative z-20 flex items-center justify-between pb-3 bg-white border-4 border-black p-3 rounded-2xl shadow-[5px_5px_0px_#000]">
        <button
          onClick={() => {
            civAudio.playComicClick();
            onBackToCampaign();
          }}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-yellow-200 text-black border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer active:translate-x-0 active:translate-y-0"
        >
          <ArrowLeft className="w-4 h-4 text-black" />
          <span>返回地图</span>
        </button>

        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-2 bg-[#FFE600] border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
            <ShieldCheck className="w-4 h-4 text-black" />
            <span className="text-black font-black text-sm">
              局外永久提升 ?!
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-1 bg-[#FF0055] text-white px-3 py-1 rounded-full border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>孢子: {playerState.legacySpores}</span>
        </div>
      </div>

      {/* Permanent Trait List Area */}
      <div className="relative z-20 my-auto space-y-4 max-w-sm mx-auto w-full">
        {/* Core Trait 1: Speedup Memory */}
        <div className="p-4 rounded-3xl bg-white border-4 border-black space-y-3 shadow-[8px_8px_0px_#000]">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2.5 rounded-2xl bg-[#FFE600] border-2 border-black shadow-[2px_2px_0px_#000]">
                <Zap className="w-6 h-6 text-black fill-black" />
              </div>
              <div>
                <h3 className="font-black text-base text-black">加速记忆 (Speedup Memory)</h3>
                <p className="text-xs text-black/80 font-extrabold">提升单次长按加速效果</p>
              </div>
            </div>

            <span className="text-xs font-black font-mono text-white bg-[#FF0055] px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">
              Lv.{currentLv} / 20
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-100 border-2 border-black space-y-1 text-xs text-black font-extrabold shadow-[2px_2px_0px_#000]">
            <p>当前单次点击效果: <span className="text-pink-600 font-black font-mono text-sm">-{currentLv}s</span></p>
            {currentLv < 20 ? (
              <p>下一等级效果: <span className="text-emerald-600 font-black font-mono text-sm">-{currentLv + 1}s</span></p>
            ) : (
              <p className="text-emerald-600 font-black">已达最大加速等级 (Lv.20)</p>
            )}
          </div>

          {currentLv < 20 && (
            <button
              onClick={() => {
                civAudio.playSporeBurst();
                onUpgradeSpeedupMemory();
              }}
              disabled={!canAfford}
              className={`w-full py-3.5 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer border-3 border-black active:translate-x-0 active:translate-y-0 ${
                canAfford
                  ? 'bg-[#FFE600] hover:bg-yellow-300 text-black shadow-[4px_4px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5'
                  : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
              }`}
            >
              <ArrowUpCircle className="w-5 h-5 text-black" />
              <span>升级加速记忆 (需 {upgradeCost} 传承孢子)</span>
            </button>
          )}
        </div>

        {/* Global Trait 2: Initial Genetic Memory */}
        <div className="p-4 rounded-3xl bg-white border-4 border-black flex items-center justify-between text-xs text-black shadow-[6px_6px_0px_#000]">
          <div>
            <p className="font-black text-sm text-black">初始遗传表达 (Spore Awakening)</p>
            <p className="text-xs text-black/80 font-extrabold">开局默认赠予 3 点 DNA 能量</p>
          </div>
          <span className="text-xs bg-[#00D4FF] text-black border-2 border-black px-3 py-1 rounded-full font-black shadow-[2px_2px_0px_#000]">
            已生效
          </span>
        </div>
      </div>

      {/* Footer Note */}
      <div className="relative z-20 text-center text-xs text-black font-black bg-white/90 border-2 border-black p-2 rounded-xl shadow-[3px_3px_0px_#000] max-w-sm mx-auto">
        永久技能效果将在所有新局战役中全局继承。
      </div>
    </div>
  );
};
