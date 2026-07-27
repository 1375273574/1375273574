/**
 * Fixed Bottom Navigation Bar & Single-Hand Hotzone Speedup Control
 * High-Impact Anime/Manga Cyber-Tactical Action Bar
 */

import React, { useRef, useState } from 'react';
import { Map, Dna, ShieldCheck, Zap } from 'lucide-react';
import { AppScreen } from '../types/spore';
import { civAudio } from '../utils/CivAudioFx';

interface CampaignBottomNavProps {
  currentScreen: AppScreen;
  onSelectScreen: (screen: AppScreen) => void;
  speedupMemoryLevel: number;
  activeTaskName: string | null;
  activeTaskRemainingSeconds: number | null;
  onTriggerSpeedup: () => void;
}

export const CampaignBottomNav: React.FC<CampaignBottomNavProps> = ({
  currentScreen,
  onSelectScreen,
  speedupMemoryLevel,
  activeTaskName,
  activeTaskRemainingSeconds,
  onTriggerSpeedup,
}) => {
  const [isPressingSpeedup, setIsPressingSpeedup] = useState(false);
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);
  const intervalTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Speedup Press Handlers (Short Tap + Long Press <= 5 triggers/sec)
  const startSpeedupPress = () => {
    civAudio.playSporeBurst();
    setIsPressingSpeedup(true);
    onTriggerSpeedup(); // Instant first tap

    // Delay 0.25s then continuous speedup
    holdTimerRef.current = setTimeout(() => {
      intervalTimerRef.current = setInterval(() => {
        onTriggerSpeedup();
      }, 200); // 5 times/sec max
    }, 250);
  };

  const endSpeedupPress = () => {
    setIsPressingSpeedup(false);
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (intervalTimerRef.current) clearInterval(intervalTimerRef.current);
  };

  return (
    <div className="fixed bottom-3 left-0 right-0 z-40 flex flex-col items-center pointer-events-none select-none font-sans px-3">
      {/* Single-Hand Hotzone Speedup Control Button Floating Above Bottom Nav */}
      <div className="pointer-events-auto mb-2 w-full max-w-md flex flex-col items-center">
        {activeTaskName && activeTaskRemainingSeconds !== null && (
          <div className="w-full mb-1.5 bg-white border-3 border-black rounded-xl px-3 py-1 flex items-center justify-between text-xs text-black shadow-[3px_3px_0px_#000]">
            <span className="truncate font-black text-black">{activeTaskName}</span>
            <span className="font-mono font-black text-pink-600 ml-2 bg-pink-100 px-2 py-0.5 rounded border border-black">
              剩余 {Math.ceil(activeTaskRemainingSeconds)}s
            </span>
          </div>
        )}

        <button
          onMouseDown={startSpeedupPress}
          onMouseUp={endSpeedupPress}
          onMouseLeave={endSpeedupPress}
          onTouchStart={startSpeedupPress}
          onTouchEnd={endSpeedupPress}
          disabled={!activeTaskName}
          className={`w-full py-2.5 px-4 rounded-2xl border-3 border-black flex items-center justify-center space-x-2 font-black text-xs sm:text-sm shadow-[4px_4px_0px_#000] transition-all cursor-pointer active:translate-x-0 active:translate-y-0 ${
            !activeTaskName
              ? 'bg-slate-200 border-black text-slate-400 cursor-not-allowed shadow-[2px_2px_0px_#000]'
              : isPressingSpeedup
              ? 'bg-[#FFE600] text-black scale-98 shadow-[1px_1px_0px_#000]'
              : 'bg-[#FF0055] hover:bg-[#ff3377] text-white hover:-translate-y-0.5'
          }`}
        >
          <Zap className={`w-4 h-4 ${isPressingSpeedup ? 'text-black fill-black' : 'text-yellow-300 fill-yellow-300 animate-bounce'}`} />
          <span>
            {activeTaskName ? `长按/点击加速 ( -${speedupMemoryLevel}s )` : '当前无进行中研究'}
          </span>
        </button>
      </div>

      {/* Floating Compact Landscape Navigation Dock */}
      <div className="pointer-events-auto w-full max-w-md bg-white border-3 border-black p-1.5 rounded-2xl flex items-center justify-around text-black shadow-[5px_5px_0px_#000]">
        {/* Campaign Map Item */}
        <button
          onClick={() => {
            civAudio.playComicClick();
            onSelectScreen('CAMPAIGN');
          }}
          className={`flex-1 mx-1 py-1.5 flex items-center justify-center space-x-1.5 rounded-xl border-2 border-black transition-all cursor-pointer ${
            currentScreen === 'CAMPAIGN'
              ? 'bg-[#FFE600] text-black font-black shadow-[2px_2px_0px_#000] scale-102'
              : 'bg-slate-100 hover:bg-yellow-100 text-black font-bold'
          }`}
        >
          <Map className="w-4 h-4 text-black" />
          <span className="text-xs tracking-tight">战役</span>
        </button>

        {/* Skill Tree Item */}
        <button
          onClick={() => {
            civAudio.playComicClick();
            onSelectScreen('SKILL_TREE');
          }}
          className={`flex-1 mx-1 py-1.5 flex items-center justify-center space-x-1.5 rounded-xl border-2 border-black transition-all cursor-pointer ${
            currentScreen === 'SKILL_TREE'
              ? 'bg-[#FF0055] text-white font-black shadow-[2px_2px_0px_#000] scale-102'
              : 'bg-slate-100 hover:bg-pink-100 text-black font-bold'
          }`}
        >
          <Dna className="w-4 h-4" />
          <span className="text-xs tracking-tight">技能树</span>
        </button>

        {/* Permanent Skills Item */}
        <button
          onClick={() => {
            civAudio.playComicClick();
            onSelectScreen('PERMANENT_SKILLS');
          }}
          className={`flex-1 mx-1 py-1.5 flex items-center justify-center space-x-1.5 rounded-xl border-2 border-black transition-all cursor-pointer ${
            currentScreen === 'PERMANENT_SKILLS'
              ? 'bg-[#00D4FF] text-black font-black shadow-[2px_2px_0px_#000] scale-102'
              : 'bg-slate-100 hover:bg-cyan-100 text-black font-bold'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-black" />
          <span className="text-xs tracking-tight">局外提升</span>
        </button>
      </div>
    </div>
  );
};
