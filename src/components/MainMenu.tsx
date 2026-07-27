/**
 * Main Menu Screen (主界面)
 * High-Impact Anime/Manga Cyber-Tactical Title Screen
 * Inspired by landscape comic poster aesthetics with high contrast, speech bubbles, and pop design.
 */

import React, { useState, useEffect } from 'react';
import {
  Play,
  Sparkles,
  Trash2,
  LogOut,
  Gift,
  ShieldAlert,
  CheckCircle2,
  Volume2,
  VolumeX,
  Dna,
  Zap,
  Info,
  X,
  Compass,
  Radio,
  Flame
} from 'lucide-react';
import { GlobalPlayerState } from '../types/spore';
import { civAudio } from '../utils/CivAudioFx';

import sporeKeyVisual from '../assets/images/spore_key_visual_1785056668961.jpg';
import sporeMangaBg from '../assets/images/spore_manga_bg_1785056682364.jpg';

interface MainMenuProps {
  playerState: GlobalPlayerState;
  onStartNewGame: () => void;
  onContinueGame: () => void;
  onOpenDailySupply: () => void;
  onDeleteArchive: () => void;
  onExitGame: () => void;
}

interface FloatingSpore {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  label: string;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  playerState,
  onStartNewGame,
  onContinueGame,
  onOpenDailySupply,
  onDeleteArchive,
  onExitGame,
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showModeGuide, setShowModeGuide] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Floating Spore DNA Bubbles interactive mini-game on homepage
  const [spores, setSpores] = useState<FloatingSpore[]>([]);
  const [popCount, setPopCount] = useState(0);

  const hasActiveCampaign = !!playerState.activeCampaign;

  // Initialize interactive floating spores
  useEffect(() => {
    const initialSpores: FloatingSpore[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      size: 24 + Math.floor(Math.random() * 20),
      speedY: 0.15 + Math.random() * 0.25,
      label: ['DNA', '孢子', '菌丝', '蜂巢', '觉醒'][i % 5],
    }));
    setSpores(initialSpores);

    const interval = setInterval(() => {
      setSpores((prev) =>
        prev.map((s) => ({
          ...s,
          y: s.y <= -10 ? 105 : s.y - s.speedY,
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handlePopSpore = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioEnabled) {
      civAudio.playSporeBurst();
    }
    setPopCount((c) => c + 1);
    setSpores((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              y: 105,
              x: 10 + Math.random() * 80,
            }
          : s
      )
    );
  };

  const handleButtonClick = (action: () => void) => {
    if (audioEnabled) {
      civAudio.playComicClick();
    }
    action();
  };

  return (
    <div className="relative w-full h-full min-h-[620px] bg-[#00D4FF] text-slate-950 flex flex-col justify-between p-4 sm:p-6 select-none overflow-hidden font-sans">
      {/* Background Manga Image & Speedlines Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-25 mix-blend-multiply overflow-hidden">
        <img
          src={sporeMangaBg}
          alt="Manga Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Comic Halftone Overlay & Diagonal Speed Lines */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/20 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Sparkle Stars and Interactive Spore DNA Nodes */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-8 left-12 text-white text-3xl animate-bounce drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          ✨
        </div>
        <div className="absolute top-1/3 left-1/2 text-yellow-300 text-2xl animate-pulse drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          ✨
        </div>
        <div className="absolute bottom-16 left-1/4 text-pink-400 text-3xl animate-spin drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          ✳️
        </div>
      </div>

      {/* Interactive Floating DNA Spore Particles */}
      {spores.map((spore) => (
        <button
          key={spore.id}
          onClick={(e) => handlePopSpore(spore.id, e)}
          style={{ left: `${spore.x}%`, top: `${spore.y}%` }}
          className="absolute z-20 cursor-pointer -translate-x-1/2 -translate-y-1/2 bg-white/95 border-2 border-black rounded-full px-2 py-1 shadow-[3px_3px_0px_#000] hover:scale-125 transition-transform flex items-center space-x-1 active:scale-90"
        >
          <Dna className="w-3.5 h-3.5 text-pink-600 animate-spin" />
          <span className="text-[10px] font-black text-black tracking-tight">{spore.label}</span>
        </button>
      ))}

      {/* Top Header Row: Brand Title Banner & Quick Stats */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 w-full">
        {/* Sub-Header Tag */}
        <div className="inline-flex items-center space-x-2 bg-white border-3 border-black px-3.5 py-1.5 rounded-full shadow-[4px_4px_0px_#000]">
          <Sparkles className="w-4 h-4 text-pink-600 animate-pulse" />
          <span className="text-xs font-black tracking-wider text-black">
            六边形真菌战役 · 生态置换模拟器
          </span>
        </div>

        {/* Audio Toggle & Pop Count Trophy */}
        <div className="flex items-center space-x-3">
          {popCount > 0 && (
            <div className="bg-[#FFE600] border-2 border-black px-2.5 py-1 rounded-full text-xs font-black shadow-[2px_2px_0px_#000] flex items-center space-x-1 animate-bounce">
              <span>🧬 已吸收孢子:</span>
              <span className="text-pink-600 font-mono text-sm">{popCount}</span>
            </div>
          )}

          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="bg-white border-2 border-black p-2 rounded-full shadow-[3px_3px_0px_#000] hover:bg-yellow-200 cursor-pointer transition-transform active:scale-95"
            title={audioEnabled ? '静音' : '开启音效'}
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 text-black" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>
        </div>
      </div>

      {/* Main Widescreen Center Section (Landscape Poster Grid) */}
      <div className="relative z-20 my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full max-w-7xl mx-auto py-2">
        {/* Left Column: Angled Manga Key Art Poster (Takes 5 cols) */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
          {/* Angled Poster Outer Container */}
          <div className="relative transform -rotate-3 sm:-rotate-6 hover:rotate-0 transition-transform duration-300 group">
            {/* Background Ink Drop Shadow Card */}
            <div className="absolute inset-0 bg-black rounded-2xl transform translate-x-3 translate-y-3" />

            {/* Main Poster Card */}
            <div className="relative bg-white border-4 border-black rounded-2xl p-2.5 shadow-[8px_8px_0px_#000] overflow-hidden max-w-sm sm:max-w-md">
              {/* Image Frame */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-black">
                <img
                  src={sporeKeyVisual}
                  alt="Spore Surge Cover Art"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlaid Manga Speech Bubbles */}
                {/* Bubble 1: Top Right */}
                <div className="absolute top-2 right-2 bg-[#FF0055] text-white border-2 border-black px-3 py-1 rounded-2xl text-xs font-black shadow-[3px_3px_0px_#000] transform rotate-3 animate-pulse">
                  现在觉醒！
                </div>

                {/* Bubble 2: Bottom Left */}
                <div className="absolute bottom-2 left-2 bg-[#FFE600] text-black border-2 border-black px-3 py-1 rounded-2xl text-xs font-black shadow-[3px_3px_0px_#000] transform -rotate-2">
                  一定爆赚！🧬
                </div>

                {/* Center Badge Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-8 flex items-end justify-between">
                  <span className="text-xs font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                    # 局内进化 · 无限同化
                  </span>
                  <span className="text-[10px] bg-white text-black font-black px-1.5 py-0.5 rounded border border-black">
                    SPORE HIVE
                  </span>
                </div>
              </div>

              {/* Poster Sub-Banner */}
              <div className="mt-2.5 flex items-center justify-between text-xs font-black px-1">
                <span className="text-black flex items-center space-x-1">
                  <Zap className="w-3.5 h-3.5 text-pink-600 fill-pink-600" />
                  <span>正六边形网格</span>
                </span>
                <span className="text-pink-600 font-mono tracking-tight">
                  [ 16 × 12 CAMPAIGN ]
                </span>
              </div>
            </div>
          </div>

          {/* Vertical Kanji Banner - Iconic Japanese Comic Design Accent */}
          <div className="hidden xl:flex flex-col items-center justify-center bg-white border-4 border-black px-3 py-6 rounded-2xl shadow-[6px_6px_0px_#000] absolute -left-12 top-1/2 -translate-y-1/2 transform -rotate-6 z-30">
            <span className="text-2xl font-black tracking-widest text-black [writing-mode:vertical-rl]">
              觉醒真菌
            </span>
            <div className="w-6 h-1 bg-pink-600 my-2" />
            <span className="text-sm font-black text-pink-600 [writing-mode:vertical-rl]">
              简单！
            </span>
          </div>
        </div>

        {/* Center / Right Column: High-Impact Typography & Action Menu (Takes 7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          {/* Main Title Group with Massive Manga Punctuation */}
          <div className="relative">
            {/* Giant Background Punctuation "?!" Marks */}
            <div className="absolute -top-10 left-20 sm:left-40 text-8xl sm:text-9xl font-black text-white opacity-40 select-none pointer-events-none drop-shadow-[0_4px_0_#000]">
              ?!
            </div>

            {/* Main Title Text */}
            <div className="relative z-10 flex flex-col">
              <div className="flex items-baseline space-x-2">
                <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-wider text-white drop-shadow-[5px_5px_0px_#000] stroke-black">
                  菌 潮
                </h1>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#FFE600] drop-shadow-[3px_3px_0px_#000]">
                  ?!
                </span>
              </div>

              {/* Subtitle Banner */}
              <div className="mt-1 inline-flex items-center space-x-2 bg-black text-[#00D4FF] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-black shadow-[4px_4px_0px_#fff] w-fit">
                <Compass className="w-4 h-4 text-[#FFE600]" />
                <span>SPORE SURGE: ECOLOGICAL DOMINANCE</span>
              </div>
            </div>
          </div>

          {/* Action Menu Buttons Group */}
          <div className="space-y-3.5 max-w-md w-full">
            {/* Primary Action Button: Start / Continue */}
            {hasActiveCampaign ? (
              <button
                onClick={() => handleButtonClick(onContinueGame)}
                className="w-full py-4 px-6 rounded-2xl bg-[#FFE600] hover:bg-[#fff066] text-black border-4 border-black font-black text-lg shadow-[6px_6px_0px_#000] hover:translate-x-1 hover:-translate-y-1 transition-all cursor-pointer flex items-center justify-between active:translate-x-0 active:translate-y-0"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-black text-yellow-300 flex items-center justify-center border-2 border-black">
                    <Play className="w-6 h-6 fill-yellow-300 ml-0.5" />
                  </div>
                  <div className="text-left">
                    <div className="text-base font-black">继续战役</div>
                    <div className="text-[11px] font-bold text-black/70">
                      恢复上次进度的蜂巢网络
                    </div>
                  </div>
                </div>
                <span className="bg-black text-white text-xs font-black px-2.5 py-1 rounded-lg border border-black">
                  进行中
                </span>
              </button>
            ) : (
              <button
                onClick={() => handleButtonClick(onStartNewGame)}
                className="w-full py-4 px-6 rounded-2xl bg-[#FF0055] hover:bg-[#ff3377] text-white border-4 border-black font-black text-lg shadow-[6px_6px_0px_#000] hover:translate-x-1 hover:-translate-y-1 transition-all cursor-pointer flex items-center justify-between active:translate-x-0 active:translate-y-0"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center border-2 border-black">
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </div>
                  <div className="text-left">
                    <div className="text-base font-black text-white">开启新战役</div>
                    <div className="text-[11px] font-bold text-white/80">
                      选择落地点 · 展开 16×12 战役大地图
                    </div>
                  </div>
                </div>
                <span className="bg-[#FFE600] text-black text-xs font-black px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_#000]">
                  立即觉醒!
                </span>
              </button>
            )}

            {/* Seven-Day Supply Card */}
            <button
              onClick={() => handleButtonClick(onOpenDailySupply)}
              className="w-full py-3.5 px-5 rounded-2xl bg-white hover:bg-yellow-50 border-4 border-black text-black font-bold text-sm shadow-[5px_5px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-between active:translate-x-0 active:translate-y-0"
            >
              <div className="flex items-center space-x-3">
                <Gift className="w-5 h-5 text-purple-600" />
                <span className="font-black text-sm">七日基因补给</span>
              </div>
              <span className="text-xs bg-[#FF0055] text-white px-2.5 py-0.5 rounded-full font-black border border-black shadow-[1.5px_1.5px_0px_#000] flex items-center space-x-1">
                <span>可领取</span>
                <Sparkles className="w-3 h-3" />
              </span>
            </button>

            {/* Campaign Mode Guide Drawer Toggle */}
            <button
              onClick={() => handleButtonClick(() => setShowModeGuide(true))}
              className="w-full py-3 px-5 rounded-2xl bg-[#002233] hover:bg-[#00334d] border-3 border-black text-white font-bold text-xs shadow-[4px_4px_0px_#000] transition-all cursor-pointer flex items-center justify-between active:translate-x-0 active:translate-y-0"
            >
              <div className="flex items-center space-x-2">
                <Info className="w-4 h-4 text-[#00D4FF]" />
                <span className="font-black">战役形态图鉴 (共生 · 支配 · 灭绝)</span>
              </div>
              <span className="text-[10px] text-[#00D4FF] font-mono">速览 &gt;</span>
            </button>

            {/* Secondary Action Controls Row */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              {/* Delete Save Button */}
              <button
                onClick={() => handleButtonClick(() => setShowDeleteConfirm(true))}
                className="py-2.5 px-3 rounded-xl bg-red-100 hover:bg-red-200 border-3 border-black text-red-950 font-black text-xs shadow-[3px_3px_0px_#000] transition-all cursor-pointer flex items-center justify-center space-x-1.5 active:translate-x-0 active:translate-y-0"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-600" />
                <span>删除存档</span>
              </button>

              {/* Exit Game Button */}
              <button
                onClick={() => handleButtonClick(() => setShowExitConfirm(true))}
                className="py-2.5 px-3 rounded-xl bg-amber-100 hover:bg-amber-200 border-3 border-black text-amber-950 font-black text-xs shadow-[3px_3px_0px_#000] transition-all cursor-pointer flex items-center justify-center space-x-1.5 active:translate-x-0 active:translate-y-0"
              >
                <LogOut className="w-3.5 h-3.5 text-amber-700" />
                <span>退出游戏</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ticker Stats Bar */}
      <div className="relative z-20 w-full max-w-7xl mx-auto mt-2">
        <div className="bg-black text-white border-3 border-black rounded-2xl px-4 py-2.5 shadow-[5px_5px_0px_#fff] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-yellow-300 font-bold">
              <Dna className="w-4 h-4 text-yellow-300 animate-spin" />
              <span>传承孢子:</span>
              <span className="bg-yellow-400 text-black px-2 py-0.5 rounded font-black text-sm">
                {playerState.legacySpores}
              </span>
            </span>

            <span className="flex items-center space-x-1.5 text-cyan-300 font-bold">
              <Zap className="w-4 h-4 text-cyan-300" />
              <span>永久加速记忆:</span>
              <span className="bg-cyan-400 text-black px-2 py-0.5 rounded font-black text-sm">
                Lv.{playerState.speedupMemoryLevel}
              </span>
              <span className="text-[10px] text-slate-300 hidden sm:inline">
                (-{playerState.speedupMemoryLevel}s / 次)
              </span>
            </span>
          </div>

          <div className="text-[11px] text-slate-400 font-sans">
            v1.0.0 · 菌潮: 觉醒
          </div>
        </div>
      </div>

      {/* Campaign Modes Guide Drawer Modal */}
      {showModeGuide && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white border-4 border-black rounded-3xl p-6 shadow-[10px_10px_0px_#000] relative space-y-4">
            <button
              onClick={() => setShowModeGuide(false)}
              className="absolute top-4 right-4 p-1.5 bg-slate-100 hover:bg-slate-200 border-2 border-black rounded-full cursor-pointer"
            >
              <X className="w-5 h-5 text-black" />
            </button>

            <div className="flex items-center space-x-2 text-black font-black text-xl border-b-3 border-black pb-3">
              <Radio className="w-6 h-6 text-pink-600" />
              <span>战役三大形态图鉴</span>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              {/* Mode 1: Symbiosis */}
              <div className="p-3 bg-emerald-50 border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] space-y-1">
                <div className="flex items-center justify-between font-black text-emerald-900 text-sm">
                  <span className="flex items-center space-x-1.5">
                    <span>🌱 共生形态 (SYMBIOSIS)</span>
                  </span>
                  <span className="bg-emerald-200 px-2 py-0.5 rounded text-[10px] text-emerald-900">
                    和平探索
                  </span>
                </div>
                <p className="text-emerald-950 font-medium">
                  与宿主植物及动物建立共生网络，不破坏原主生机，主要通过自然扩散与养分交换拓展网络。
                </p>
              </div>

              {/* Mode 2: Dominance */}
              <div className="p-3 bg-amber-50 border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] space-y-1">
                <div className="flex items-center justify-between font-black text-amber-900 text-sm">
                  <span className="flex items-center space-x-1.5">
                    <span>⚡ 支配形态 (DOMINANCE)</span>
                  </span>
                  <span className="bg-amber-200 px-2 py-0.5 rounded text-[10px] text-amber-900">
                    精神接管
                  </span>
                </div>
                <p className="text-amber-950 font-medium">
                  释放低频神经递质与感知产物，降低人类城市清除警戒，逐步接管研究所并同化哨站。
                </p>
              </div>

              {/* Mode 3: Extinction */}
              <div className="p-3 bg-rose-50 border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] space-y-1">
                <div className="flex items-center justify-between font-black text-rose-900 text-sm">
                  <span className="flex items-center space-x-1.5">
                    <span>☣️ 灭绝形态 (EXTINCTION)</span>
                  </span>
                  <span className="bg-rose-200 px-2 py-0.5 rounded text-[10px] text-rose-900">
                    彻底清场
                  </span>
                </div>
                <p className="text-rose-950 font-medium">
                  极致强化的外消化分解能力，将所有非菌落生物与城市强行转化为几丁质与养分。
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowModeGuide(false)}
              className="w-full py-2.5 rounded-xl bg-black hover:bg-slate-800 text-white font-black text-xs cursor-pointer shadow-[3px_3px_0px_#000]"
            >
              明白并返回
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white border-4 border-black rounded-3xl p-6 shadow-[10px_10px_0px_#000] text-black space-y-4">
            <div className="flex items-center space-x-2 text-red-600 font-black text-lg border-b-2 border-black pb-2">
              <ShieldAlert className="w-6 h-6" />
              <span>确认彻底清除存档？</span>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed font-bold">
              警告：此操作将彻底清空当前战役进度、传承孢子余额、加速等级以及七日签到数据！
            </p>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-black text-xs text-black font-black cursor-pointer shadow-[2px_2px_0px_#000]"
              >
                取消
              </button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onDeleteArchive();
                }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs text-white font-black cursor-pointer border-2 border-black shadow-[3px_3px_0px_#000]"
              >
                确认清空
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white border-4 border-black rounded-3xl p-6 shadow-[10px_10px_0px_#000] text-black space-y-4">
            <div className="flex items-center space-x-2 text-emerald-700 font-black text-lg border-b-2 border-black pb-2">
              <CheckCircle2 className="w-6 h-6" />
              <span>战役进度已自动写入</span>
            </div>
            <p className="text-xs text-slate-800 leading-relaxed font-bold">
              战役状态及永久数据已保存至浏览器 LocalStorage，您可以随时恢复探索。
            </p>
            <button
              onClick={() => {
                setShowExitConfirm(false);
                onExitGame();
              }}
              className="w-full py-2.5 rounded-xl bg-[#FFE600] hover:bg-yellow-300 text-black border-2 border-black font-black text-xs cursor-pointer shadow-[3px_3px_0px_#000]"
            >
              确定并返回
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
