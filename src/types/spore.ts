/**
 * Fungal Surge (菌潮) Type Definitions
 * Based on 菌潮_Maker制作规范.md, 菌潮_技能设计.md, and 菌潮_游戏机制设计.md
 */

import { TerrainType, FeatureType, ResourceType } from './civ';

export type AppScreen =
  | 'MAIN_MENU'          // 主界面
  | 'WORLD_LANDING'      // 世界落点选择
  | 'CAMPAIGN'           // 战役主界面
  | 'SKILL_TREE'         // 技能 (蜂巢网络)
  | 'PERMANENT_SKILLS'   // 永久技能 (局外提升)
  | 'DAILY_SUPPLY'       // 七日补给
  | 'SETTLEMENT';        // 战役结算

export type CampaignType = 'SYMBIOSIS' | 'DOMINANCE' | 'EXTINCTION'; // 共生 | 支配 | 灭绝

export type FungalStatus = 'unseen' | 'surveyed' | 'newborn' | 'rooted' | 'dormant';

export interface PlantCommunity {
  name: string;
  discovered: 'unknown' | 'genus' | 'family';
  biomass: number; // 1-100
  role: string;    // e.g. "固着供氧, 根系基质"
}

export interface AnimalCommunity {
  name: string;
  discovered: 'unknown' | 'genus' | 'family';
  population: number;
  route: string;   // e.g. "迁徙宿主, 孢子携带"
}

export interface LocalFungi {
  name: string;
  trait: string;   // e.g. "低温保水菌丝"
  status: 'competing' | 'assimilated';
}

export interface ExtremeFungi {
  name: string;
  trait: string;   // e.g. "抗强酸基质"
  resistance: string;
}

export interface CityThreat {
  name: string;
  alertLevel: number;      // 0 - 100%
  garrison: number;        // e.g. 500
  spawnProgress: number;   // 0 - 100% (next removal troop spawn)
  instituteProject?: string; // Current anti-fungal project
  instituteProgress?: number;// 0 - 100%
}

export interface RemovalTroop {
  id: string;
  name: string;
  strength: number;
  sourceCity: string;
  targetQ: number;
  targetR: number;
  currentQ: number;
  currentR: number;
  moveTimerSeconds: number; // Next action timer
}

export interface ColonyNexusInfo {
  name: string;
  level: number;           // 1-5
  dnaYieldPerTurn: number; // e.g. 2 DNA / turn
  hyphaeRange: number;     // e.g. 2 hexes
  sclerotiaBiomass: number;// 0-100% 菌核储能
  fruitingBodyCount: number; // 子实体株数
  assimilatedHostType?: string; // e.g. "城市宿主" | "森林植物群" | "古生菌核"
}

export interface SporeTileData {
  q: number;
  r: number;
  id: string; // `${q},${r}`
  terrain: TerrainType;
  isHill: boolean;
  feature: FeatureType;
  resource: ResourceType;
  fungalStatus: FungalStatus;
  coverage: number; // 0 - 100%

  // Colony Nexus (菌落中枢 - 真菌城市的正六边形复合生态器官)
  isColonyNexus?: boolean;
  colonyNexusInfo?: ColonyNexusInfo;
  
  // Communities
  plantCommunity?: PlantCommunity;
  animalCommunity?: AnimalCommunity;
  localFungi?: LocalFungi;
  extremeFungi?: ExtremeFungi;

  // Human Threat
  isCityCenter?: boolean;
  cityThreat?: CityThreat;
  removalTroop?: RemovalTroop;

  // Environment Pressures
  temperature: number; // -20 to 50
  humidity: number;    // 0 - 100%
  substrate: string;   // e.g. "腐殖土壤", "干燥沙层", "深海矿物"
}

export interface SkillNode {
  id: string;
  name: string;
  level: 0 | 1 | 2 | 3 | 4 | 5;
  parentId: string | null;
  hq: number; // Honeycomb Canvas axial q
  hr: number; // Honeycomb Canvas axial r
  dnaCost: number; // Lv1=1, Lv2=5, Lv3=25, Lv4=125, Lv5=625
  baseTimeSeconds: number; // Lv1=30, Lv2=150, Lv3=750, Lv4=3750, Lv5=18750
  description: string;
  category: 'core' | 'digest' | 'fruiting' | 'metabolism' | 'symbiosis' | 'dominance' | 'extinction';
  unlocked: boolean;
  icon: string;
  effectText: string;
}

export interface CampaignState {
  id: string;
  campaignType: CampaignType;
  phaseName: string; // "落地生根", "生存发展", "蜂巢扩散", "定向同化"
  currentGoal: string;
  tiles: SporeTileData[];
  landingTileId: string;
  dnaPoints: number; // Starts at 3 DNA
  skillTree: SkillNode[];
  activeResearchNodeId: string | null;
  researchRemainingSeconds: number | null;
  citiesAssimilated: number;
  coveragePercentage: number;
  turnNumber: number;
  isCompleted?: boolean;
  isVictory?: boolean;
}

export interface GlobalPlayerState {
  legacySpores: number; // 传承孢子
  speedupMemoryLevel: number; // Lv 1 - 20 (reduces 1s to 20s per click)
  highestSpeedupLevel: number;
  dailySignInDays: boolean[]; // Array of 7 booleans
  lastSignInDate: string;
  dailySupply: {
    currentDay: number;
    lastClaimDate: string;
    hasClaimedToday: boolean;
  };
  activeCampaign: CampaignState | null;
}
