/**
 * Daily Supply 7-Day Rewards Screen (七日补给)
 * High-Impact Anime/Manga Comic Pop Supply Box
 */

import React from 'react';
import { X, Gift, Sparkles, CheckCircle2 } from 'lucide-react';
import { civAudio } from '../utils/CivAudioFx';

interface DailySupplyModalProps {
  currentDay: number;
  hasClaimedToday: boolean;
  onClaimReward: () => void;
  onClose: () => void;
}

export const DailySupplyModal: React.FC<DailySupplyModalProps> = ({
  currentDay,
  hasClaimedToday,
  onClaimReward,
  onClose,
}) => {
  const days = [
    { day: 1, reward: 100, label: '100 孢子' },
    { day: 2, reward: 150, label: '150 孢子' },
    { day: 3, reward: 200, label: '200 孢子' },
    { day: 4, reward: 250, label: '250 孢子' },
    { day: 5, reward: 300, label: '300 孢子' },
    { day: 6, reward: 400, label: '400 孢子' },
    { day: 7, reward: 800, label: '800 孢子 (豪华大礼)' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-none font-sans">
      <div className="w-full max-w-sm bg-white border-4 border-black rounded-3xl p-5 shadow-[10px_10px_0px_#000] text-black space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-black pb-3 bg-[#FFE600] -mx-5 -mt-5 p-4 rounded-t-2xl">
          <div className="flex items-center space-x-2">
            <Gift className="w-6 h-6 text-black fill-black" />
            <h3 className="font-black text-lg text-black">七日菌核补给 ?!</h3>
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

        {/* 7 Day Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
          {days.map((d) => {
            const isPast = d.day < currentDay || (d.day === currentDay && hasClaimedToday);
            const isToday = d.day === currentDay && !hasClaimedToday;

            return (
              <div
                key={d.day}
                className={`p-3 rounded-2xl border-2 border-black flex flex-col items-center text-center space-y-1 relative transition-all ${
                  isToday
                    ? 'bg-[#FF0055] text-white shadow-[4px_4px_0px_#000] scale-105 z-10'
                    : isPast
                    ? 'bg-slate-200 text-slate-500 opacity-70'
                    : 'bg-slate-50 text-black shadow-[2px_2px_0px_#000]'
                }`}
              >
                <span className="text-[10px] font-black uppercase">第 {d.day} 天</span>
                <Sparkles className={`w-5 h-5 ${isToday ? 'text-yellow-300 animate-bounce' : 'text-pink-600'}`} />
                <span className="text-xs font-black font-mono">{d.label}</span>

                {isPast && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 bg-white rounded-full absolute top-1 right-1" />
                )}
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            civAudio.playSporeBurst();
            onClaimReward();
          }}
          disabled={hasClaimedToday}
          className={`w-full py-3.5 rounded-2xl font-black text-sm transition-all cursor-pointer border-3 border-black active:translate-x-0 active:translate-y-0 ${
            !hasClaimedToday
              ? 'bg-[#FFE600] hover:bg-yellow-300 text-black shadow-[5px_5px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5'
              : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
          }`}
        >
          {hasClaimedToday ? '今日补给已领取' : '立即领取今日补给 (+孢子)'}
        </button>
      </div>
    </div>
  );
};
