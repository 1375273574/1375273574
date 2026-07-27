/**
 * Honeycomb Skill Tree Canvas (技能页 - 蜂巢网络)
 * High-Impact Anime/Manga Comic Pop Honeycomb Canvas
 */

import React, { useState } from 'react';
import { Dna, Lock, CheckCircle2, Zap, ArrowLeft, Sparkles } from 'lucide-react';
import { SkillNode, CampaignState } from '../types/spore';
import { civAudio } from '../utils/CivAudioFx';

interface SkillTreeCanvasProps {
  skills: SkillNode[];
  campaign: CampaignState;
  speedupMemoryLevel: number;
  onStartResearch: (nodeId: string) => void;
  onTriggerSpeedup: () => void;
  onBackToCampaign: () => void;
}

export const SkillTreeCanvas: React.FC<SkillTreeCanvasProps> = ({
  skills,
  campaign,
  speedupMemoryLevel,
  onStartResearch,
  onTriggerSpeedup,
  onBackToCampaign,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ext_digest');
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const selectedNode = skills.find((s) => s.id === selectedNodeId) || skills[1];

  // Drag pan canvas handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  // Check node availability
  const isParentCompleted = (node: SkillNode) => {
    if (!node.parentId) return true;
    const parent = skills.find((s) => s.id === node.parentId);
    return parent ? parent.unlocked : false;
  };

  const canResearch = (node: SkillNode) => {
    if (node.unlocked) return false;
    if (campaign.activeResearchNodeId) return false; // single research task
    return isParentCompleted(node) && campaign.dnaPoints >= node.dnaCost;
  };

  return (
    <div className="relative w-full h-full min-h-[600px] bg-[#00D4FF] text-slate-950 flex flex-col select-none overflow-hidden font-sans">
      {/* Top Header */}
      <div className="relative z-20 flex items-center justify-between p-3 sm:p-4 bg-white border-b-4 border-black shadow-[0_4px_0_#000]">
        <button
          onClick={() => {
            civAudio.playComicClick();
            onBackToCampaign();
          }}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-yellow-200 border-3 border-black text-xs font-black shadow-[3px_3px_0px_#000] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer active:translate-x-0 active:translate-y-0 text-black"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回地图</span>
        </button>

        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-1.5 bg-[#FF0055] text-white border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000]">
            <Dna className="w-4 h-4 text-white animate-spin" />
            <span className="font-black text-sm sm:text-base">
              蜂巢进化网络 ?!
            </span>
          </div>
          <span className="text-[10px] text-black font-extrabold mt-0.5">
            拖动画布 · 沿着基因蓝图解锁高阶能力
          </span>
        </div>

        <div className="flex items-center space-x-1 bg-[#FFE600] text-black border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_#000] text-xs font-black">
          <Dna className="w-3.5 h-3.5" />
          <span>DNA: <span className="font-mono text-sm">{campaign.dnaPoints}</span></span>
        </div>
      </div>

      {/* Honeycomb Canvas Area */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="relative flex-1 w-full bg-[#05131a] overflow-hidden cursor-grab active:cursor-grabbing border-y-4 border-black"
      >
        {/* Halftone grid background */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

        <div
          className="absolute left-1/2 top-1/2 transition-transform duration-75"
          style={{ transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))` }}
        >
          {/* SVG Connection Lines between parent and child nodes */}
          <svg className="absolute -inset-[500px] w-[1000px] h-[1000px] pointer-events-none z-0">
            {skills.map((node) => {
              if (!node.parentId) return null;
              const parent = skills.find((s) => s.id === node.parentId);
              if (!parent) return null;

              // Convert honeycomb axial to pixel layout
              const px1 = 500 + parent.hq * 110 + (parent.hr * 55);
              const py1 = 500 + parent.hr * 95;
              const px2 = 500 + node.hq * 110 + (node.hr * 55);
              const py2 = 500 + node.hr * 95;

              const isCompleted = node.unlocked && parent.unlocked;

              return (
                <line
                  key={`line_${node.id}`}
                  x1={px1}
                  y1={py1}
                  x2={px2}
                  y2={py2}
                  stroke={isCompleted ? '#FF0055' : parent.unlocked ? '#FFE600' : '#475569'}
                  strokeWidth={isCompleted ? 5 : 3}
                  strokeDasharray={isCompleted ? 'none' : '6 6'}
                />
              );
            })}
          </svg>

          {/* Render Honeycomb Hex Nodes */}
          {skills.map((node) => {
            const nx = node.hq * 110 + (node.hr * 55);
            const ny = node.hr * 95;
            const isSelected = node.id === selectedNodeId;
            const isResearching = campaign.activeResearchNodeId === node.id;
            const parentDone = isParentCompleted(node);

            let hexBg = 'bg-slate-200 border-slate-400 text-slate-500';
            if (node.unlocked) {
              hexBg = 'bg-[#FF0055] border-black text-white shadow-[4px_4px_0px_#000]';
            } else if (isResearching) {
              hexBg = 'bg-[#FFE600] border-black text-black animate-pulse shadow-[4px_4px_0px_#000]';
            } else if (parentDone) {
              hexBg = 'bg-white border-black text-black hover:bg-yellow-100 shadow-[3px_3px_0px_#000]';
            }

            return (
              <div
                key={node.id}
                onClick={(e) => {
                  e.stopPropagation();
                  civAudio.playComicClick();
                  setSelectedNodeId(node.id);
                }}
                className={`absolute w-22 h-24 -ml-11 -mt-12 flex flex-col items-center justify-center p-1.5 rounded-2xl border-3 transition-all cursor-pointer z-10 ${hexBg} ${
                  isSelected ? 'scale-115 ring-4 ring-black z-20 shadow-[6px_6px_0px_#000]' : ''
                }`}
                style={{ left: nx, top: ny }}
              >
                <span className="text-2xl">{node.icon}</span>
                <span className="text-xs font-black truncate max-w-[72px] text-center mt-0.5">
                  {node.name}
                </span>

                {/* Status Indicator Badge */}
                {node.unlocked ? (
                  <CheckCircle2 className="w-4 h-4 text-white bg-black rounded-full absolute top-1 right-1" />
                ) : isResearching ? (
                  <Sparkles className="w-4 h-4 text-black animate-spin absolute top-1 right-1" />
                ) : !parentDone ? (
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute top-1 right-1" />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details & Action Drawer */}
      <div className="relative z-20 bg-white border-t-4 border-black p-4 space-y-3 shadow-[0_-6px_0_#000] text-black">
        <div className="flex items-center justify-between border-b-2 border-black pb-2 gap-2">
          <div className="flex items-center space-x-2.5">
            <span className="text-3xl bg-[#FFE600] p-1.5 rounded-2xl border-2 border-black shadow-[2px_2px_0px_#000]">{selectedNode.icon}</span>
            <div>
              <h4 className="font-black text-base text-black">{selectedNode.name}</h4>
              <p className="text-xs text-black/80 font-extrabold">
                阶层: Lv.{selectedNode.level} · 成本: <span className="text-pink-600 font-mono">{selectedNode.dnaCost} DNA</span> · 时长: {selectedNode.baseTimeSeconds}s
              </p>
            </div>
          </div>

          {selectedNode.unlocked ? (
            <span className="text-xs bg-[#FF0055] text-white border-2 border-black px-3 py-1 rounded-full font-black shadow-[2px_2px_0px_#000]">
              已研究完毕
            </span>
          ) : campaign.activeResearchNodeId === selectedNode.id ? (
            <button
              onClick={() => {
                civAudio.playSporeBurst();
                onTriggerSpeedup();
              }}
              className="py-2 px-3.5 rounded-2xl bg-[#FFE600] hover:bg-yellow-300 text-black border-2 border-black font-black text-xs flex items-center space-x-1 cursor-pointer shadow-[3px_3px_0px_#000] active:translate-x-0 active:translate-y-0"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span>加速 (-{speedupMemoryLevel}s)</span>
            </button>
          ) : (
            <button
              onClick={() => {
                civAudio.playSporeBurst();
                onStartResearch(selectedNode.id);
              }}
              disabled={!canResearch(selectedNode)}
              className={`py-2 px-4 rounded-2xl font-black text-xs flex items-center space-x-1.5 transition-all cursor-pointer border-3 border-black ${
                canResearch(selectedNode)
                  ? 'bg-[#FFE600] hover:bg-yellow-300 text-black shadow-[4px_4px_0px_#000] active:translate-x-0 active:translate-y-0'
                  : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
              }`}
            >
              <Dna className="w-4 h-4" />
              <span>开始研究 ({selectedNode.dnaCost} DNA)</span>
            </button>
          )}
        </div>

        <p className="text-xs text-black font-extrabold leading-relaxed">
          {selectedNode.description}
        </p>

        <div className="p-2.5 rounded-xl bg-slate-100 border-2 border-black text-xs text-black font-black shadow-[2px_2px_0px_#000]">
          能力作用: <span className="text-pink-600 font-extrabold">{selectedNode.effectText}</span>
        </div>
      </div>
    </div>
  );
};
