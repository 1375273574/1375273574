/**
 * Campaign Settlement Screen (战役结算页)
 * High-Impact Anime/Manga Cyber-Tactical Victory Screen
 */

import React from 'react';
import { Trophy, Sparkles, MapPin, Building2, RotateCcw } from 'lucide-react';
import { CampaignState } from '../types/spore';
import { civAudio } from '../utils/CivAudioFx';

import sporeMangaBg from '../assets/images/spore_manga_bg_1785056682364.jpg';

interface SettlementScreenProps {
  campaign: CampaignState;
  earnedSpores: number;
  onReturnToMainMenu: () => void;
}

export const SettlementScreen: React.FC<SettlementScreenProps> = ({
  campaign,
  earnedSpores,
  onReturnToMainMenu,
}) => {
  return (
    <div className="relative w-full h-full min-h-[600px] bg-[#FFE600] text-slate-950 flex flex-col items-center justify-between p-6 select-none overflow-hidden font-sans">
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

      {/* Settlement Header */}
      <div className="relative z-20 pt-8 text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-[#FF0055] text-white border-3 border-black px-4 py-1.5 rounded-full text-xs font-black shadow-[3px_3px_0px_#000]">
          <Trophy className="w-4 h-4 text-yellow-300" />
          <span>战役阶段达成结算 ?!</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-black tracking-wider drop-shadow-sm">
          {campaign.campaignType === 'SYMBIOSIS' ? '【共生契约完成】' : '【支配战役胜利】'}
        </h2>
        <p className="text-xs sm:text-sm text-black font-extrabold max-w-sm bg-white/90 border-2 border-black p-2 rounded-xl shadow-[3px_3px_0px_#000]">
          菌群已成功在六边形生态网中建立主导共生关系
        </p>
      </div>

      {/* Summary Metrics Grid */}
      <div className="relative z-20 w-full max-w-sm space-y-3 bg-white border-4 border-black p-5 rounded-3xl shadow-[10px_10px_0px_#000]">
        <div className="flex items-center justify-between p-3 rounded-2xl bg-cyan-100 border-2 border-black shadow-[2px_2px_0px_#000]">
          <span className="flex items-center space-x-2 text-xs font-black text-black">
            <MapPin className="w-4 h-4 text-black" />
            <span>地图覆盖率</span>
          </span>
          <span className="text-base font-black font-mono text-black">{campaign.coveragePercentage}%</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-purple-100 border-2 border-black shadow-[2px_2px_0px_#000]">
          <span className="flex items-center space-x-2 text-xs font-black text-black">
            <Building2 className="w-4 h-4 text-black" />
            <span>人类城市同化数</span>
          </span>
          <span className="text-base font-black font-mono text-black">{campaign.citiesAssimilated} / 3</span>
        </div>

        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFE600] border-3 border-black shadow-[3px_3px_0px_#000]">
          <span className="flex items-center space-x-2 text-xs font-black text-black">
            <Sparkles className="w-5 h-5 text-black animate-spin" />
            <span>获得【传承孢子】</span>
          </span>
          <span className="text-xl font-black font-mono text-black">+{earnedSpores}</span>
        </div>
      </div>

      {/* Return Button */}
      <div className="relative z-20 pb-6 w-full max-w-sm">
        <button
          onClick={() => {
            civAudio.playComicClick();
            onReturnToMainMenu();
          }}
          className="w-full py-4 rounded-2xl bg-[#FF0055] hover:bg-pink-600 text-white font-black text-base shadow-[6px_6px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center space-x-2 border-4 border-black active:translate-x-0 active:translate-y-0"
        >
          <RotateCcw className="w-5 h-5 text-white" />
          <span>确认并返回主界面</span>
        </button>
      </div>
    </div>
  );
};
