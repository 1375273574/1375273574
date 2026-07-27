/**
 * Campaign Top Header Bar (战役顶栏)
 * High-Impact Anime/Manga Cyber-Tactical Header
 */

import React from 'react';
import { Sparkles, Dna, Compass, ArrowLeft, Radio } from 'lucide-react';
import { CampaignState } from '../types/spore';
import { civAudio } from '../utils/CivAudioFx';

interface CampaignHeaderProps {
  campaign: CampaignState;
  legacySpores: number;
  onReturnToMainMenu: () => void;
}

export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  campaign,
  legacySpores,
  onReturnToMainMenu,
}) => {
  const getCampaignBadge = (type: CampaignState['campaignType']) => {
    switch (type) {
      case 'SYMBIOSIS':
        return { name: '🌱 共生战役', bg: 'bg-emerald-300 text-black' };
      case 'DOMINANCE':
        return { name: '⚡ 支配战役', bg: 'bg-purple-300 text-black' };
      case 'EXTINCTION':
        return { name: '☣️ 灭绝战役', bg: 'bg-rose-300 text-black' };
    }
  };

  const badge = getCampaignBadge(campaign.campaignType);

  return (
    <div className="w-full bg-white border-b-4 border-black px-3 py-2 text-black flex flex-col space-y-1.5 shadow-[0_4px_0_#000] select-none z-30 font-sans">
      {/* Top Status Line */}
      <div className="flex items-center justify-between gap-2">
        {/* Left: Back to Menu */}
        <button
          onClick={() => {
            civAudio.playComicClick();
            onReturnToMainMenu();
          }}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-white hover:bg-yellow-200 border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer active:translate-x-0 active:translate-y-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>主页</span>
        </button>

        {/* Center: DNA & Legacy Spores */}
        <div className="flex items-center space-x-2 text-xs font-black">
          <div className="flex items-center space-x-1 bg-[#FF0055] text-white px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">
            <Dna className="w-3.5 h-3.5 animate-spin" />
            <span>DNA: <span className="font-mono text-sm font-black">{campaign.dnaPoints}</span></span>
          </div>

          <div className="flex items-center space-x-1 bg-[#FFE600] text-black px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>孢子: <span className="font-mono text-sm font-black">{legacySpores}</span></span>
          </div>
        </div>

        {/* Right: Campaign Type Badge */}
        <div className={`hidden sm:flex items-center space-x-1 text-xs px-2.5 py-1 rounded-full border-2 border-black font-black shadow-[2px_2px_0px_#000] ${badge.bg}`}>
          <span>{badge.name}</span>
        </div>
      </div>

      {/* Bottom Goal / Phase Banner */}
      <div className="flex items-center justify-between text-xs bg-[#00D4FF]/20 px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
        <span className="flex items-center space-x-1 font-black text-black shrink-0">
          <Radio className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
          <span>【阶段: {campaign.phaseName}】</span>
        </span>
        <span className="text-black font-extrabold truncate ml-2">
          {campaign.currentGoal}
        </span>
      </div>
    </div>
  );
};
